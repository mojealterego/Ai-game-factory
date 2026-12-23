import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateAgentSkillsInventory } from "./validate-gf001-agent-skills.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const fixture = JSON.parse(readFileSync(path.join(HERE, "..", "config", "gf001-agent-skills-inventory.json"), "utf8"));
const existing = new Set(fixture.repositoryEvidence.map(item => item.path));
const options = { exists: candidate => existing.has(candidate) };

test("accepts the source archive inventory and repository evidence", () => {
  const result = validateAgentSkillsInventory(fixture, options);
  assert.deepEqual(result.errors, []);
  assert.equal(result.stats.skills, 82);
  assert.equal(result.stats.categories, 9);
  assert.equal(result.stats.requirements, 11);
});

test("rejects a malformed source archive digest", () => {
  const data = structuredClone(fixture);
  data.sourceArchive.sha256 = "invalid";
  assert.ok(validateAgentSkillsInventory(data, options).errors.some(error => error.includes("sha256")));
});

test("rejects category totals that do not equal the catalog count", () => {
  const data = structuredClone(fixture);
  data.sourceArchive.categories.godot.pop();
  assert.ok(validateAgentSkillsInventory(data, options).errors.some(error => error.includes("Category skill total")));
});

test("rejects duplicate skill identities", () => {
  const data = structuredClone(fixture);
  data.sourceArchive.categories.godot.push(data.sourceArchive.categories.godot[0]);
  assert.ok(validateAgentSkillsInventory(data, options).errors.some(error => error.includes("Duplicate skill ID")));
});

test("rejects unsafe repository evidence paths", () => {
  const data = structuredClone(fixture);
  data.repositoryEvidence[0].path = "../outside.ts";
  assert.ok(validateAgentSkillsInventory(data, options).errors.some(error => error.includes("invalid path")));
});

test("rejects missing repository evidence files", () => {
  const data = structuredClone(fixture);
  data.repositoryEvidence[0].path = "packages/factory-core/src/not-present.ts";
  assert.ok(validateAgentSkillsInventory(data, options).errors.some(error => error.includes("does not exist")));
});

test("rejects TESTED claims without execution evidence", () => {
  const data = structuredClone(fixture);
  data.requirements[0].status = "TESTED";
  data.requirements[0].coverage = "PARTIAL";
  assert.ok(validateAgentSkillsInventory(data, options).errors.some(error => error.includes("TESTED/INTEGRATED")));
});

test("keeps GF-001 as the only active roadmap stage", () => {
  const data = structuredClone(fixture);
  data.activeStage = "GF-002";
  assert.ok(validateAgentSkillsInventory(data, options).errors.some(error => error.includes("only active stage")));
});
