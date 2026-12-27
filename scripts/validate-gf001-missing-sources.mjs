import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MANIFEST = path.join(ROOT, "config", "gf001-missing-sources.json");
const SHA256 = /^[a-f0-9]{64}$/;
const CRITICAL = new Set([
  "MISS-GAME-PDF",
  "MISS-AI-GAME-FACTORY-BLUEPRINT",
  "MISS-OGB-V11",
  "MISS-OCG-V11",
  "MISS-GLS-GQP"
]);

function record(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function text(value) {
  return typeof value === "string" && value.trim().length > 0;
}

export function validateMissingSources(data, options = {}) {
  const errors = [];
  const fail = message => errors.push(message);
  if (!record(data)) return { errors: ["Missing source manifest must be an object."], stats: {} };
  if (data.schemaVersion !== 1) fail("schemaVersion must equal 1.");
  if (data.repository !== "mojealterego/Ai-game-factory" || data.branch !== "main") fail("Missing source registry must target AI Game Factory main.");
  if (data.activeStage !== "GF-001") fail("GF-001 must remain the only active stage.");
  if (!text(data.reviewedAt)) fail("reviewedAt is required.");
  if (!record(data.primaryMatrix)) fail("primaryMatrix metadata is required.");
  else {
    if (data.primaryMatrix.path !== "config/gf001-traceability.json") fail("primaryMatrix must point to the canonical traceability matrix.");
    for (const key of ["sourceCount", "pageCount", "requirementCount"]) {
      if (!Number.isSafeInteger(data.primaryMatrix[key]) || data.primaryMatrix[key] <= 0) fail("primaryMatrix." + key + " must be a positive integer.");
    }
    if (!text(data.primaryMatrix.coverageScope)) fail("primaryMatrix.coverageScope must state the limits of page coverage.");
  }
  if (!record(data.inventoryMethod) || data.inventoryMethod.noInventedMetadata !== true ||
      !text(data.inventoryMethod.exactMatchRule) || !Array.isArray(data.inventoryMethod.locations)) {
    fail("Inventory method must record exact-match policy and no-invented-metadata control.");
  }
  if (!Array.isArray(data.sources) || data.sources.length === 0) fail("sources must be a non-empty array.");

  let matrix = options.matrix ?? null;
  if (matrix === null && record(data.primaryMatrix) && text(data.primaryMatrix.path)) {
    try {
      matrix = JSON.parse(readFileSync(path.resolve(ROOT, data.primaryMatrix.path), "utf8"));
    } catch (error) {
      fail("Unable to load primary traceability matrix: " + String(error));
    }
  }
  if (!record(matrix)) {
    fail("A valid primary traceability matrix is required for cross-checking.");
  } else {
    const sourceCount = Array.isArray(matrix.sources) ? matrix.sources.length : -1;
    const pageCount = Array.isArray(matrix.sources) ? matrix.sources.reduce((total, source) => total + (Number.isSafeInteger(source?.pageCount) ? source.pageCount : 0), 0) : -1;
    const requirementCount = Array.isArray(matrix.requirements) ? matrix.requirements.length : -1;
    if (sourceCount !== data.primaryMatrix.sourceCount) fail("primaryMatrix.sourceCount does not match the live traceability matrix.");
    if (pageCount !== data.primaryMatrix.pageCount) fail("primaryMatrix.pageCount does not match the live traceability matrix.");
    if (requirementCount !== data.primaryMatrix.requirementCount) fail("primaryMatrix.requirementCount does not match the live traceability matrix.");
    if (matrix.branch !== "main" || matrix.activeStage !== "GF-001") fail("The primary traceability matrix must remain on main with GF-001 active.");
    const primarySourceIds = new Set((matrix.sources ?? []).map(source => source.id));
    for (const source of data.sources ?? []) {
      for (const relatedId of source?.relatedSourceIds ?? []) {
        if (!primarySourceIds.has(relatedId)) fail(source.id + ": relatedSourceId is not in the primary matrix: " + relatedId + ".");
      }
    }
  }

  const ids = new Set();
  const byId = new Map();
  for (const source of data.sources ?? []) {
    if (!record(source)) {
      fail("Each missing source must be an object.");
      continue;
    }
    if (!text(source.id) || !/^MISS-[A-Z0-9-]+$/.test(source.id)) fail("Each source requires a stable MISS- identifier.");
    if (ids.has(source.id)) fail("Duplicate missing source id: " + source.id + ".");
    ids.add(source.id);
    byId.set(source.id, source);
    if (!text(source.title)) fail(source.id + ": title is required.");
    if (!text(source.declaredIn)) fail(source.id + ": declaredIn must locate the source in ROADMAP or register.");
    if (!(source.declaredPageCount === null || (Number.isSafeInteger(source.declaredPageCount) && source.declaredPageCount > 0))) {
      fail(source.id + ": declaredPageCount must be null or a positive integer.");
    }
    if (!(source.declaredSha256 === null || SHA256.test(source.declaredSha256))) fail(source.id + ": declaredSha256 must be null or lowercase SHA-256.");
    if (!text(source.format)) fail(source.id + ": format is required.");
    if (source.status !== "NOT_RECOVERED") fail(source.id + ": source must remain NOT_RECOVERED until exact bytes are located and verified.");
    if (!text(source.searchResult)) fail(source.id + ": search result and scope must be documented.");
    if (!Array.isArray(source.relatedSourceIds)) fail(source.id + ": relatedSourceIds must be an array.");
    if (source.relatedSourceIds.some(id => typeof id !== "string" || !id.trim())) fail(source.id + ": relatedSourceIds contains an invalid entry.");
    if (!text(source.impact)) fail(source.id + ": impact of missing source must be documented.");
    if (!text(source.requiredAction)) fail(source.id + ": recovery/waiver action is required.");
    if (source.successorRelationship !== undefined && !text(source.successorRelationship)) fail(source.id + ": successorRelationship must be a non-empty explanation.");
    if (source.aliases !== undefined && (!Array.isArray(source.aliases) || source.aliases.some(alias => !text(alias)))) {
      fail(source.id + ": aliases must contain non-empty source names.");
    }
  }

  for (const id of CRITICAL) {
    if (!ids.has(id)) fail("Critical missing source is not registered: " + id + ".");
    else if (byId.get(id).status !== "NOT_RECOVERED") fail("Critical missing source cannot be silently closed: " + id + ".");
  }

  if (!record(data.summary)) fail("summary is required.");
  else {
    if (data.summary.missingExactSources !== ids.size) fail("summary.missingExactSources must equal source count.");
    if (!Array.isArray(data.summary.criticalMissing)) fail("summary.criticalMissing must be an array.");
    else {
      for (const id of data.summary.criticalMissing) {
        if (!CRITICAL.has(id) || !ids.has(id)) fail("summary.criticalMissing contains an unknown/non-critical id: " + id + ".");
      }
      if ([...CRITICAL].some(id => !data.summary.criticalMissing.includes(id))) fail("summary.criticalMissing must preserve all critical source gaps.");
    }
    if (data.summary.status !== "OPEN_INPUT_GAPS") fail("summary status must remain OPEN_INPUT_GAPS until missing critical inputs are recovered or waived.");
  }

  return {
    errors,
    stats: {
      missingSources: ids.size,
      criticalMissing: [...CRITICAL].filter(id => ids.has(id)).length,
      primarySourcePages: data.primaryMatrix?.pageCount ?? null,
      activeStage: data.activeStage
    }
  };
}

export function runValidation() {
  const manifest = JSON.parse(readFileSync(MANIFEST, "utf8"));
  const result = validateMissingSources(manifest);
  console.log("GF-001 missing source registry");
  console.log(JSON.stringify(result.stats, null, 2));
  if (result.errors.length) {
    for (const error of result.errors) console.error("ERROR:", error);
    process.exitCode = 1;
    return result;
  }
  console.log("PASS: missing source register is complete and no exact source is falsely marked recovered.");
  return result;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) runValidation();
