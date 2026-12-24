import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MANIFEST = path.join(ROOT, "config", "gf001-source-archives.json");
const SHA256 = /^[a-f0-9]{64}$/;
const GIT_SHA = /^[a-f0-9]{40}$/;
const SAFE_FILE = /^[A-Za-z0-9._/-]+$/;

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function safeFile(value) {
  return typeof value === "string" && SAFE_FILE.test(value) &&
    !value.startsWith("/") && !value.includes("\\") &&
    value.split("/").every(part => part && part !== "." && part !== "..");
}

export function validateSourceArchives(data) {
  const errors = [];
  const fail = message => errors.push(message);
  if (!isRecord(data)) return { errors: ["Manifest must be an object."], stats: {} };
  if (data.schemaVersion !== 1) fail("schemaVersion must be 1.");
  if (data.repository !== "mojealterego/Ai-game-factory" || data.branch !== "main") fail("Audit target must be AI Game Factory main.");
  if (data.activeStage !== "GF-001") fail("GF-001 must remain the only active stage.");
  if (!GIT_SHA.test(data.auditedRepositoryCommit ?? "")) fail("auditedRepositoryCommit must be a full Git SHA.");
  if (!Array.isArray(data.sourceBundles) || data.sourceBundles.length === 0) fail("sourceBundles must be a non-empty array.");

  const ids = new Set();
  const names = new Set();
  for (const bundle of data.sourceBundles ?? []) {
    if (!isRecord(bundle)) {
      fail("Each source bundle must be an object.");
      continue;
    }
    if (typeof bundle.id !== "string" || !/^[A-Z0-9-]+$/.test(bundle.id)) fail("Each source bundle needs a stable ID.");
    if (ids.has(bundle.id)) fail(`Duplicate source bundle ID ${bundle.id}.`);
    ids.add(bundle.id);
    if (!safeFile(bundle.fileName) || !bundle.fileName.endsWith(".zip")) fail(`${bundle.id}: invalid archive fileName.`);
    if (names.has(bundle.fileName)) fail(`Duplicate archive fileName ${bundle.fileName}.`);
    names.add(bundle.fileName);
    if (!SHA256.test(bundle.sha256 ?? "")) fail(`${bundle.id}: invalid SHA-256.`);
    for (const key of ["compressedBytes", "uncompressedBytes", "zipEntriesIncludingDirectories", "regularFiles", "directories", "symlinks", "unsafePaths"]) {
      if (!Number.isSafeInteger(bundle[key]) || bundle[key] < 0) fail(`${bundle.id}: ${key} must be a non-negative safe integer.`);
    }
    if (bundle.zipEntriesIncludingDirectories !== bundle.regularFiles + bundle.directories) fail(`${bundle.id}: ZIP entry count does not equal files plus directories.`);
    if (bundle.symlinks !== 0) fail(`${bundle.id}: symlinks require a separate extraction review.`);
    if (bundle.unsafePaths !== 0) fail(`${bundle.id}: unsafe archive paths were detected.`);
    if (typeof bundle.license !== "string" || !bundle.license.trim()) fail(`${bundle.id}: license declaration is missing.`);
    if (bundle.licenseFile !== null && !safeFile(bundle.licenseFile)) fail(`${bundle.id}: licenseFile path is unsafe.`);
    if (bundle.upstream !== null && (typeof bundle.upstream !== "string" || !/^https:\/\//.test(bundle.upstream))) fail(`${bundle.id}: upstream URL must be HTTPS when supplied.`);
    if (!["BYTE_EXACT", "NOT_APPLICABLE"].includes(bundle.partAssembly)) fail(`${bundle.id}: invalid partAssembly result.`);
    if (!Array.isArray(bundle.parts)) fail(`${bundle.id}: parts must be an array.`);
    else {
      let total = 0;
      const partNames = new Set();
      for (const part of bundle.parts) {
        if (!isRecord(part) || !safeFile(part.fileName) || !Number.isSafeInteger(part.bytes) || part.bytes <= 0 || !SHA256.test(part.sha256 ?? "")) {
          fail(`${bundle.id}: malformed archive part record.`);
          continue;
        }
        if (partNames.has(part.fileName)) fail(`${bundle.id}: duplicate archive part ${part.fileName}.`);
        partNames.add(part.fileName);
        total += part.bytes;
      }
      if (bundle.parts.length === 0 && bundle.partAssembly !== "NOT_APPLICABLE") fail(`${bundle.id}: unsplit archive must use NOT_APPLICABLE.`);
      if (bundle.parts.length > 0 && bundle.partAssembly !== "BYTE_EXACT") fail(`${bundle.id}: multipart archive requires BYTE_EXACT verification.`);
      if (bundle.parts.length > 0 && total !== bundle.compressedBytes) fail(`${bundle.id}: part sizes do not equal complete archive size.`);
    }
    if (!isRecord(bundle.inventory)) fail(`${bundle.id}: inventory is required.`);
    if (!Array.isArray(bundle.reviewedFiles) || bundle.reviewedFiles.length === 0 || bundle.reviewedFiles.some(file => !safeFile(file))) fail(`${bundle.id}: reviewedFiles must contain safe archive-relative paths.`);
    if (!Array.isArray(bundle.findings) || bundle.findings.length === 0 || bundle.findings.some(item => typeof item !== "string" || !item.trim())) fail(`${bundle.id}: findings must be non-empty strings.`);
    if (!Array.isArray(bundle.mappedRequirements) || bundle.mappedRequirements.some(id => typeof id !== "string" || !/^[A-Z][A-Z0-9-]+$/.test(id))) fail(`${bundle.id}: mappedRequirements must contain stable requirement IDs.`);
    if (!["REFERENCE_ONLY", "LIMITED_REFERENCE"].includes(bundle.disposition)) fail(`${bundle.id}: invalid integration disposition.`);
    if (typeof bundle.reviewLimit !== "string" || !bundle.reviewLimit.trim()) fail(`${bundle.id}: reviewLimit is required.`);
  }

  if (!isRecord(data.globalChecks)) fail("globalChecks is required.");
  else {
    if (data.globalChecks.zipCrcValidation !== "PASS for all four complete archives") fail("All complete archives must have passed ZIP CRC validation.");
    if (data.globalChecks.partConcatenation !== "BYTE_EXACT for both multipart archive sets") fail("Multipart archive assembly must be byte-exact.");
    if (data.globalChecks.symlinks !== 0 || data.globalChecks.unsafeArchivePaths !== 0) fail("Global archive safety checks did not pass.");
    if (data.globalChecks.extraction !== "NOT_PERFORMED" || data.globalChecks.execution !== "NOT_PERFORMED" || data.globalChecks.dependencyInstallation !== "NOT_PERFORMED") fail("Audit must disclose that archives were not extracted, executed or installed.");
  }
  if (!Array.isArray(data.integrationDecision) || data.integrationDecision.length === 0) fail("integrationDecision must be explicit.");
  return {
    errors,
    stats: {
      bundles: ids.size,
      totalRegularFiles: (data.sourceBundles ?? []).reduce((sum, item) => sum + (Number.isSafeInteger(item?.regularFiles) ? item.regularFiles : 0), 0),
      multipartBundles: (data.sourceBundles ?? []).filter(item => item?.parts?.length > 0).length,
      activeStage: data.activeStage
    }
  };
}

export function runValidation() {
  const data = JSON.parse(readFileSync(MANIFEST, "utf8"));
  const result = validateSourceArchives(data);
  console.log("GF-001 external source archive inventory");
  console.log(JSON.stringify(result.stats, null, 2));
  for (const error of result.errors) console.error(`ERROR ${error}`);
  if (result.errors.length) return false;
  console.log("PASS: source archive inventory, integrity metadata and audit boundaries are valid.");
  return true;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!runValidation()) process.exitCode = 1;
}
