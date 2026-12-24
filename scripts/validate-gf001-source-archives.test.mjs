import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateSourceArchives } from "./validate-gf001-source-archives.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const fixture = JSON.parse(readFileSync(path.join(HERE, "..", "config", "gf001-source-archives.json"), "utf8"));

test("accepts the four source archive records and exact multipart assembly", () => {
  const result = validateSourceArchives(fixture);
  assert.deepEqual(result.errors, []);
  assert.equal(result.stats.bundles, 4);
  assert.equal(result.stats.totalRegularFiles, 26094);
  assert.equal(result.stats.multipartBundles, 2);
});

test("rejects malformed archive digest", () => {
  const data = structuredClone(fixture);
  data.sourceBundles[0].sha256 = "bad";
  assert.ok(validateSourceArchives(data).errors.some(error => error.includes("SHA-256")));
});

test("rejects inconsistent ZIP entry totals", () => {
  const data = structuredClone(fixture);
  data.sourceBundles[0].regularFiles += 1;
  assert.ok(validateSourceArchives(data).errors.some(error => error.includes("entry count")));
});

test("rejects multipart byte totals that differ from the complete archive", () => {
  const data = structuredClone(fixture);
  data.sourceBundles[0].parts[0].bytes -= 1;
  assert.ok(validateSourceArchives(data).errors.some(error => error.includes("part sizes")));
});

test("rejects multipart sets without byte-exact verification", () => {
  const data = structuredClone(fixture);
  data.sourceBundles[2].partAssembly = "NOT_APPLICABLE";
  assert.ok(validateSourceArchives(data).errors.some(error => error.includes("BYTE_EXACT")));
});

test("rejects symlinks and unsafe archive paths", () => {
  const data = structuredClone(fixture);
  data.sourceBundles[1].symlinks = 1;
  data.sourceBundles[1].unsafePaths = 1;
  assert.ok(validateSourceArchives(data).errors.some(error => error.includes("symlinks")));
  assert.ok(validateSourceArchives(data).errors.some(error => error.includes("unsafe archive paths")));
});

test("rejects traversal in reviewed archive paths", () => {
  const data = structuredClone(fixture);
  data.sourceBundles[0].reviewedFiles[0] = "../README.md";
  assert.ok(validateSourceArchives(data).errors.some(error => error.includes("reviewedFiles")));
});

test("rejects accidental active-stage changes", () => {
  const data = structuredClone(fixture);
  data.activeStage = "GF-002";
  assert.ok(validateSourceArchives(data).errors.some(error => error.includes("only active stage")));
});

test("rejects a claim that archives were executed or installed", () => {
  const data = structuredClone(fixture);
  data.globalChecks.execution = "EXECUTED";
  assert.ok(validateSourceArchives(data).errors.some(error => error.includes("not extracted, executed or installed")));
});
