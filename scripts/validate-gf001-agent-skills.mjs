import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MANIFEST = path.join(ROOT, "config", "gf001-agent-skills-inventory.json");
const SHA256 = /^[a-f0-9]{64}$/;
const GIT_SHA = /^[a-f0-9]{40}$/;
const STAGES = /^GF-(00[1-9]|01[0-9]|02[0-4])$/;
const STATUSES = new Set(["SPECIFIED", "IMPLEMENTED", "TESTED", "INTEGRATED", "BLOCKED", "DEFERRED"]);
const COVERAGE = new Set(["NONE", "PARTIAL", "COMPLETE"]);

function record(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function safePath(value) {
  if (typeof value !== "string" || !value || value.startsWith("/") || value.includes("\\") || /^[A-Za-z]:/.test(value)) return false;
  return value.split("/").every(part => part && part !== "." && part !== "..");
}

export function validateAgentSkillsInventory(data, options = {}) {
  const errors = [];
  const exists = options.exists ?? (candidate => existsSync(path.resolve(options.root ?? ROOT, candidate)));
  const fail = message => errors.push(message);
  if (!record(data)) return { errors: ["Manifest must be an object."], stats: {} };
  if (data.schemaVersion !== 1) fail("schemaVersion must be 1.");
  if (data.repository !== "mojealterego/Ai-game-factory" || data.branch !== "main") fail("Audit target must be mojealterego/Ai-game-factory on main.");
  if (data.activeStage !== "GF-001") fail("GF-001 must remain the only active stage.");
  if (!GIT_SHA.test(data.auditedCommit ?? "")) fail("auditedCommit must be a full Git SHA.");

  const source = data.sourceArchive;
  if (!record(source)) fail("sourceArchive metadata is required.");
  else {
    if (!String(source.fileName ?? "").endsWith(".zip")) fail("sourceArchive.fileName must identify a ZIP file.");
    if (!SHA256.test(source.sha256 ?? "")) fail("sourceArchive.sha256 must be a lowercase SHA-256 digest.");
    for (const key of ["compressedBytes", "uncompressedBytes", "zipEntriesIncludingDirectories", "regularFiles", "symlinks", "catalogSkills", "routerSkills", "skillMarkdownFiles", "frontmatterValidCatalogSkills"]) {
      if (!Number.isInteger(source[key]) || source[key] < 0) fail(`sourceArchive.${key} must be a non-negative integer.`);
    }
    if (source.symlinks !== 0) fail("Archive contains symlinks and requires a separate extraction review.");
    if (source.routerSkills !== 1) fail("Exactly one separate router skill is expected.");
    if (source.skillMarkdownFiles !== source.catalogSkills + source.routerSkills) fail("skillMarkdownFiles must equal catalogSkills + routerSkills.");
    if (source.frontmatterValidCatalogSkills !== source.catalogSkills) fail("Not all catalog skills passed frontmatter inventory.");
    if (source.license !== "Apache-2.0" || source.noticeFile !== "NOTICE") fail("Apache-2.0 LICENSE and NOTICE must be recorded.");
    if (!record(source.categories)) fail("sourceArchive.categories must be an object of category-to-slug arrays.");
    let total = 0;
    const skillIds = new Set();
    for (const [category, slugs] of Object.entries(source.categories ?? {})) {
      if (!/^[a-z0-9-]+$/.test(category) || !Array.isArray(slugs)) {
        fail(`Invalid skill category ${category}.`);
        continue;
      }
      for (const slug of slugs) {
        total += 1;
        if (typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(`Invalid skill slug in ${category}.`);
        const id = `${category}/${slug}`;
        if (skillIds.has(id)) fail(`Duplicate skill ID ${id}.`);
        skillIds.add(id);
      }
    }
    if (total !== source.catalogSkills) fail("Category skill total does not equal catalogSkills.");
    if (!Array.isArray(source.reviewedFiles) || source.reviewedFiles.length === 0 || source.reviewedFiles.some(file => !safePath(file))) fail("reviewedFiles must contain safe archive-relative paths.");
    if (typeof source.reviewLimit !== "string" || !source.reviewLimit.trim()) fail("reviewLimit must state what was not reviewed.");
  }

  if (!Array.isArray(data.repositoryEvidence)) fail("repositoryEvidence must be an array.");
  else {
    const seenPaths = new Set();
    for (const item of data.repositoryEvidence) {
      if (!record(item) || !safePath(item.path)) {
        fail("Repository evidence contains an invalid path.");
        continue;
      }
      if (seenPaths.has(item.path)) fail(`Duplicate repository evidence path ${item.path}.`);
      seenPaths.add(item.path);
      if (!GIT_SHA.test(item.blobSha ?? "")) fail(`Invalid Git blob SHA for ${item.path}.`);
      if (typeof item.finding !== "string" || !item.finding.trim()) fail(`Missing audit finding for ${item.path}.`);
      if (!exists(item.path)) fail(`Repository evidence file does not exist: ${item.path}.`);
    }
  }

  if (!Array.isArray(data.requirements) || data.requirements.length === 0) fail("requirements must be a non-empty array.");
  const ids = new Set();
  const statusCounts = {};
  for (const req of data.requirements ?? []) {
    if (!record(req)) {
      fail("Each requirement must be an object.");
      continue;
    }
    if (typeof req.id !== "string" || !/^[A-Z][A-Z0-9-]+$/.test(req.id)) fail("Every requirement needs a stable uppercase ID.");
    if (ids.has(req.id)) fail(`Duplicate requirement ID ${req.id}.`);
    ids.add(req.id);
    if (!Array.isArray(req.stages) || req.stages.length === 0 || req.stages.some(stage => !STAGES.test(stage))) fail(`${req.id}: invalid roadmap stage mapping.`);
    if (typeof req.requirement !== "string" || !req.requirement.trim()) fail(`${req.id}: requirement text is missing.`);
    if (!STATUSES.has(req.status)) fail(`${req.id}: invalid evidence status.`);
    if (!COVERAGE.has(req.coverage)) fail(`${req.id}: invalid implementation coverage.`);
    if (typeof req.evidence !== "string" || !req.evidence.trim()) fail(`${req.id}: evidence explanation is missing.`);
    if (!Array.isArray(req.gaps)) fail(`${req.id}: gaps must be an array.`);
    if (req.status === "SPECIFIED" && req.coverage !== "NONE") fail(`${req.id}: SPECIFIED cannot claim implementation coverage.`);
    if (["IMPLEMENTED", "TESTED", "INTEGRATED"].includes(req.status)) {
      if (req.coverage === "NONE") fail(`${req.id}: implemented status requires observed coverage.`);
      if (!Array.isArray(req.evidencePaths) || req.evidencePaths.length === 0) fail(`${req.id}: implemented status requires file evidence.`);
    }
    if (["TESTED", "INTEGRATED"].includes(req.status)) fail(`${req.id}: do not use TESTED/INTEGRATED without execution evidence and test references.`);
    for (const candidate of req.evidencePaths ?? []) {
      if (!safePath(candidate)) fail(`${req.id}: unsafe evidence path ${String(candidate)}.`);
      else if (!exists(candidate)) fail(`${req.id}: evidence file does not exist: ${candidate}.`);
    }
    statusCounts[req.status] = (statusCounts[req.status] ?? 0) + 1;
  }
  for (const limitation of data.limitations ?? []) if (typeof limitation !== "string" || !limitation.trim()) fail("Each limitation must be a non-empty string.");
  return { errors, stats: { skills: source ? source.catalogSkills : 0, categories: source ? Object.keys(source.categories ?? {}).length : 0, requirements: ids.size, evidenceFiles: data.repositoryEvidence?.length ?? 0, statusCounts } };
}

export function runValidation() {
  const data = JSON.parse(readFileSync(MANIFEST, "utf8"));
  const result = validateAgentSkillsInventory(data);
  console.log("GF-001 Agent Skills archive inventory");
  console.log(JSON.stringify({ ...result.stats, archiveSha256: data.sourceArchive?.sha256 }, null, 2));
  for (const error of result.errors) console.error(`ERROR ${error}`);
  if (result.errors.length) return false;
  console.log("PASS: Agent Skills inventory and traceability data are structurally valid.");
  return true;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!runValidation()) process.exitCode = 1;
}
