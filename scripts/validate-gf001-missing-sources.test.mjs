import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateMissingSources } from "./validate-gf001-missing-sources.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fixture = JSON.parse(readFileSync(path.join(ROOT, "config", "gf001-missing-sources.json"), "utf8"));

test("accepts the exact missing source registry and critical gaps", () => {
  const result = validateMissingSources(fixture);
  assert.deepEqual(result.errors, []);
  assert.equal(result.stats.missingSources, 16);
  assert.equal(result.stats.criticalMissing, 5);
  assert.equal(result.stats.primarySourcePages, 391);
});

test("rejects a fabricated recovery status", () => {
  const data = structuredClone(fixture);
  data.sources[0].status = "RECOVERED";
  assert.ok(validateMissingSources(data).errors.some(error => error.includes("must remain NOT_RECOVERED")));
});

test("rejects duplicate missing source identifiers", () => {
  const data = structuredClone(fixture);
  data.sources.push(structuredClone(data.sources[0]));
  data.summary.missingExactSources += 1;
  assert.ok(validateMissingSources(data).errors.some(error => error.includes("Duplicate missing source id")));
});

test("rejects a missing critical source from the registry", () => {
  const data = structuredClone(fixture);
  data.sources = data.sources.filter(source => source.id !== "MISS-GAME-PDF");
  data.summary.missingExactSources -= 1;
  data.summary.criticalMissing = data.summary.criticalMissing.filter(id => id !== "MISS-GAME-PDF");
  assert.ok(validateMissingSources(data).errors.some(error => error.includes("Critical missing source is not registered")));
});

test("rejects a successor document being presented without relationship explanation", () => {
  const data = structuredClone(fixture);
  data.sources.find(source => source.id === "MISS-OGB-V11").successorRelationship = "";
  assert.ok(validateMissingSources(data).errors.some(error => error.includes("successorRelationship")));
});

test("rejects an incorrect declared source digest", () => {
  const data = structuredClone(fixture);
  data.sources.find(source => source.id === "MISS-GLS-GQP").declaredSha256 = "not-a-sha";
  assert.ok(validateMissingSources(data).errors.some(error => error.includes("declaredSha256")));
});

test("rejects inconsistent missing-source summary counts", () => {
  const data = structuredClone(fixture);
  data.summary.missingExactSources += 1;
  assert.ok(validateMissingSources(data).errors.some(error => error.includes("summary.missingExactSources")));
});

test("rejects an active roadmap stage change", () => {
  const data = structuredClone(fixture);
  data.activeStage = "GF-002";
  assert.ok(validateMissingSources(data).errors.some(error => error.includes("only active stage")));
});


test("rejects primary source/page/requirement counts that diverge from the live matrix", () => {
  const data = structuredClone(fixture);
  const matrix = JSON.parse(readFileSync(path.join(ROOT, "config", "gf001-traceability.json"), "utf8"));
  matrix.requirements.pop();
  assert.ok(validateMissingSources(data, { matrix }).errors.some(error => error.includes("primaryMatrix.requirementCount")));
});

test("rejects missing-source relations to unknown primary source IDs", () => {
  const data = structuredClone(fixture);
  data.sources.find(source => source.id === "MISS-OGB-V11").relatedSourceIds.push("UNKNOWN-SOURCE");
  assert.ok(validateMissingSources(data).errors.some(error => error.includes("relatedSourceId is not in the primary matrix")));
});

test("accepts only the live GF-001 matrix revision and page coverage counts", () => {
  const data = structuredClone(fixture);
  const result = validateMissingSources(data);
  assert.deepEqual(result.errors, []);
  assert.equal(result.stats.primarySourcePages, 391);
  assert.equal(result.stats.activeStage, "GF-001");
});
