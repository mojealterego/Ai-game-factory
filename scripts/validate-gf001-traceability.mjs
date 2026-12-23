import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPOSITORY_ROOT = path.resolve(SCRIPT_DIR, "..");
const MANIFEST_PATH = path.join(REPOSITORY_ROOT, "config", "gf001-traceability.json");
const VALID_STATUSES = new Set(["SPECIFIED", "IMPLEMENTED", "TESTED", "INTEGRATED", "BLOCKED", "DEFERRED"]);
const VALID_COVERAGE = new Set(["NONE", "PARTIAL", "COMPLETE"]);
const VALID_TEST_EXECUTION = new Set(["NOT_AVAILABLE", "NOT_EXECUTED", "EXECUTED"]);

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function addError(errors, message) {
  errors.push(message);
}

function expandRanges(ranges, pageCount, label, errors) {
  const pages = new Set();
  if (!Array.isArray(ranges) || ranges.length === 0) {
    addError(errors, label + ": reviewedPageRanges must contain at least one [start, end] range.");
    return pages;
  }
  for (const range of ranges) {
    if (!Array.isArray(range) || range.length !== 2) {
      addError(errors, label + ": each page range must have exactly two integer values.");
      continue;
    }
    const [start, end] = range;
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < start || end > pageCount) {
      addError(errors, label + ": invalid page range " + JSON.stringify(range) + ".");
      continue;
    }
    for (let page = start; page <= end; page += 1) pages.add(page);
  }
  return pages;
}

function isSafeRepositoryPath(candidate) {
  if (typeof candidate !== "string" || candidate.length === 0 || candidate.includes("\\\\") || candidate.startsWith("/")) return false;
  const segments = candidate.split("/");
  return segments.every(segment => segment && segment !== "." && segment !== "..");
}

export function validateTraceability(manifest, options = {}) {
  const errors = [];
  const root = path.resolve(options.root ?? REPOSITORY_ROOT);
  const exists = options.exists ?? (candidate => existsSync(path.resolve(root, candidate)));

  if (!isRecord(manifest)) {
    return { errors: ["Manifest root must be a JSON object."], stats: { sources: 0, requirements: 0 } };
  }
  if (manifest.schemaVersion !== 1) addError(errors, "schemaVersion must equal 1.");
  if (manifest.branch !== "main") addError(errors, "GF-001 audit must target main.");
  if (manifest.activeStage !== "GF-001") addError(errors, "GF-001 must remain the only active audit stage.");
  if (typeof manifest.auditedCommit !== "string" || !/^[0-9a-f]{40}$/.test(manifest.auditedCommit)) {
    addError(errors, "auditedCommit must be a full 40-character Git commit SHA.");
  }
  if (!Array.isArray(manifest.sources) || manifest.sources.length === 0) addError(errors, "sources must be a non-empty array.");
  if (!Array.isArray(manifest.requirements) || manifest.requirements.length === 0) addError(errors, "requirements must be a non-empty array.");

  const sourceById = new Map();
  for (const source of manifest.sources ?? []) {
    if (!isRecord(source)) {
      addError(errors, "Each source must be an object.");
      continue;
    }
    if (typeof source.id !== "string" || !source.id.trim()) addError(errors, "Each source must have a non-empty id.");
    else if (sourceById.has(source.id)) addError(errors, "Duplicate source id: " + source.id);
    else sourceById.set(source.id, source);
    if (!Number.isInteger(source.pageCount) || source.pageCount < 1) {
      addError(errors, (source.id ?? "source") + ": pageCount must be a positive integer.");
      continue;
    }
    const reviewedPages = expandRanges(source.reviewedPageRanges, source.pageCount, source.id, errors);
    const missingReviewed = [];
    for (let page = 1; page <= source.pageCount; page += 1) if (!reviewedPages.has(page)) missingReviewed.push(page);
    if (missingReviewed.length) {
      addError(errors, source.id + ": unreviewed source pages: " + missingReviewed.join(", ") + ".");
    }
    if (typeof source.title !== "string" || !source.title.trim()) addError(errors, (source.id ?? "source") + ": title is required.");
  }

  const requirementIds = new Set();
  const requirementPagesBySource = new Map();
  const statusCounts = {};
  const perSourceCounts = {};
  let fileReferenceCount = 0;
  let testReferenceCount = 0;

  for (const requirement of manifest.requirements ?? []) {
    if (!isRecord(requirement)) {
      addError(errors, "Each requirement must be an object.");
      continue;
    }
    const id = requirement.id;
    if (typeof id !== "string" || !id.trim()) addError(errors, "Every requirement needs a non-empty id.");
    else if (requirementIds.has(id)) addError(errors, "Duplicate requirement id: " + id);
    else requirementIds.add(id);

    const source = sourceById.get(requirement.sourceId);
    if (!source) {
      addError(errors, (id ?? "requirement") + ": unknown sourceId " + String(requirement.sourceId) + ".");
    } else {
      if (!Array.isArray(requirement.pages) || requirement.pages.length === 0) {
        addError(errors, id + ": at least one source page is required.");
      } else {
        const sourcePages = requirementPagesBySource.get(requirement.sourceId) ?? new Set();
        for (const page of requirement.pages) {
          if (!Number.isInteger(page) || page < 1 || page > source.pageCount) {
            addError(errors, id + ": invalid source page " + String(page) + ".");
          } else sourcePages.add(page);
        }
        requirementPagesBySource.set(requirement.sourceId, sourcePages);
      }
    }

    if (typeof requirement.requirement !== "string" || !requirement.requirement.trim()) addError(errors, (id ?? "requirement") + ": requirement description is required.");
    if (!Array.isArray(requirement.mappedStages) || requirement.mappedStages.length === 0 ||
        requirement.mappedStages.some(stage => !/^GF-(00[1-9]|0[12][0-9]|024)$/.test(stage))) {
      addError(errors, (id ?? "requirement") + ": mappedStages must contain valid GF-001..GF-024 identifiers.");
    }
    if (!VALID_STATUSES.has(requirement.status)) addError(errors, (id ?? "requirement") + ": invalid status " + String(requirement.status) + ".");
    if (!VALID_COVERAGE.has(requirement.implementationCoverage)) addError(errors, (id ?? "requirement") + ": invalid implementationCoverage.");
    if (!VALID_TEST_EXECUTION.has(requirement.testExecutionStatus)) addError(errors, (id ?? "requirement") + ": invalid testExecutionStatus.");
    if (typeof requirement.evidence !== "string" || !requirement.evidence.trim()) addError(errors, (id ?? "requirement") + ": evidence note is required.");
    if (!Array.isArray(requirement.blockers)) addError(errors, (id ?? "requirement") + ": blockers must be an array.");

    statusCounts[requirement.status] = (statusCounts[requirement.status] ?? 0) + 1;
    perSourceCounts[requirement.sourceId] = (perSourceCounts[requirement.sourceId] ?? 0) + 1;

    for (const [kind, references] of [["file", requirement.files], ["test", requirement.tests]]) {
      if (!Array.isArray(references)) {
        addError(errors, (id ?? "requirement") + ": " + kind + " references must be an array.");
        continue;
      }
      const seenReferences = new Set();
      for (const candidate of references) {
        if (!isSafeRepositoryPath(candidate)) {
          addError(errors, (id ?? "requirement") + ": unsafe " + kind + " path " + String(candidate) + ".");
          continue;
        }
        if (seenReferences.has(candidate)) addError(errors, (id ?? "requirement") + ": duplicate " + kind + " path " + candidate + ".");
        seenReferences.add(candidate);
        if (!exists(candidate)) addError(errors, (id ?? "requirement") + ": referenced " + kind + " file does not exist: " + candidate + ".");
        if (kind === "test" && !/\.(test|spec)\.[cm]?[jt]sx?$/.test(candidate)) {
          addError(errors, (id ?? "requirement") + ": test path is not a recognized test file: " + candidate + ".");
        }
        if (kind === "file") fileReferenceCount += 1;
        else testReferenceCount += 1;
      }
    }

    if (["IMPLEMENTED", "TESTED", "INTEGRATED"].includes(requirement.status)) {
      if (requirement.implementationCoverage === "NONE") addError(errors, id + ": implemented status cannot have NONE implementationCoverage.");
      if (!Array.isArray(requirement.files) || requirement.files.length === 0) addError(errors, id + ": implemented status requires at least one source file.");
    }
    if (["TESTED", "INTEGRATED"].includes(requirement.status)) {
      if (!Array.isArray(requirement.tests) || requirement.tests.length === 0) addError(errors, id + ": tested/integrated status requires test files.");
      if (requirement.testExecutionStatus !== "EXECUTED") addError(errors, id + ": tested/integrated status requires EXECUTED test evidence.");
    }
    if (requirement.testExecutionStatus === "EXECUTED" && (!Array.isArray(requirement.tests) || requirement.tests.length === 0)) {
      addError(errors, id + ": executed test evidence requires at least one test file.");
    }
    if (requirement.status === "SPECIFIED" && requirement.implementationCoverage !== "NONE") {
      addError(errors, id + ": SPECIFIED status must not claim implementation coverage.");
    }
  }

  for (const source of manifest.sources ?? []) {
    const covered = requirementPagesBySource.get(source.id) ?? new Set();
    const missing = [];
    for (let page = 1; page <= source.pageCount; page += 1) if (!covered.has(page)) missing.push(page);
    if (missing.length) addError(errors, source.id + ": pages absent from requirement/source-claim matrix: " + missing.join(", ") + ".");
  }

  return {
    errors,
    stats: {
      sources: sourceById.size,
      requirements: requirementIds.size,
      statusCounts,
      perSourceCounts,
      fileReferences: fileReferenceCount,
      testReferences: testReferenceCount
    }
  };
}

export function runTraceabilityValidation() {
  const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
  const result = validateTraceability(manifest);
  const pageCoverage = (manifest.sources ?? []).map(source => ({
    source: source.id,
    coveredPages: new Set((manifest.requirements ?? []).filter(item => item.sourceId === source.id).flatMap(item => item.pages ?? [])).size,
    totalPages: source.pageCount
  }));
  console.log("GF-001 traceability validation");
  console.log(JSON.stringify({ ...result.stats, pageCoverage }, null, 2));
  if (result.errors.length) {
    for (const error of result.errors) console.error("ERROR " + error);
    return false;
  }
  console.log("PASS: structure, source-page coverage and repository references are valid.");
  return true;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!runTraceabilityValidation()) process.exitCode = 1;
}
