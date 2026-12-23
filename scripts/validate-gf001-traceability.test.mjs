import test from "node:test";
import assert from "node:assert/strict";
import { validateTraceability } from "./validate-gf001-traceability.mjs";

const existing = new Set(["src/implemented.ts", "src/implemented.test.ts"]);
const exists = candidate => existing.has(candidate);
const validManifest = () => ({
  schemaVersion: 1,
  branch: "main",
  activeStage: "GF-001",
  auditedCommit: "0123456789abcdef0123456789abcdef01234567",
  sources: [
    { id: "PDF-A", title: "Source A.pdf", pageCount: 2, reviewedPageRanges: [[1, 2]] }
  ],
  requirements: [
    {
      id: "PDF-A-001", sourceId: "PDF-A", pages: [1], mappedStages: ["GF-001"],
      requirement: "Documented requirement with implementation evidence.",
      claimType: "ARCHITECTURE", status: "IMPLEMENTED", implementationCoverage: "PARTIAL",
      files: ["src/implemented.ts"], tests: ["src/implemented.test.ts"],
      testExecutionStatus: "NOT_EXECUTED", evidence: "Code exists; test has not been run.",
      blockers: []
    },
    {
      id: "PDF-A-002", sourceId: "PDF-A", pages: [2], mappedStages: ["GF-002"],
      requirement: "Documented requirement without implementation.",
      claimType: "ARCHITECTURE", status: "SPECIFIED", implementationCoverage: "NONE",
      files: [], tests: [], testExecutionStatus: "NOT_AVAILABLE",
      evidence: "No implementation is present.", blockers: ["Implementation is not part of this audit stage."]
    }
  ]
});

test("accepts a complete source-page matrix with truthful implementation status", () => {
  const result = validateTraceability(validManifest(), { exists });
  assert.deepEqual(result.errors, []);
  assert.equal(result.stats.sources, 1);
  assert.equal(result.stats.requirements, 2);
  assert.equal(result.stats.fileReferences, 1);
  assert.equal(result.stats.testReferences, 1);
});

test("rejects duplicate requirement identifiers", () => {
  const manifest = validManifest();
  manifest.requirements.push({ ...manifest.requirements[0] });
  const result = validateTraceability(manifest, { exists });
  assert.ok(result.errors.some(error => error.includes("Duplicate requirement id")));
});

test("rejects missing repository files", () => {
  const manifest = validManifest();
  manifest.requirements[0].files = ["src/not-present.ts"];
  const result = validateTraceability(manifest, { exists });
  assert.ok(result.errors.some(error => error.includes("referenced file does not exist")));
});

test("rejects uncovered source pages", () => {
  const manifest = validManifest();
  manifest.requirements[1].pages = [];
  const result = validateTraceability(manifest, { exists });
  assert.ok(result.errors.some(error => error.includes("pages absent from requirement/source-claim matrix: 2")));
});

test("rejects TESTED status without executed test evidence", () => {
  const manifest = validManifest();
  manifest.requirements[0].status = "TESTED";
  const result = validateTraceability(manifest, { exists });
  assert.ok(result.errors.some(error => error.includes("requires EXECUTED test evidence")));
});

test("rejects unsafe and escaping paths", () => {
  const manifest = validManifest();
  manifest.requirements[0].files = ["../outside.ts"];
  const result = validateTraceability(manifest, { exists });
  assert.ok(result.errors.some(error => error.includes("unsafe file path")));
});

test("rejects SPECIFIED status that claims implementation", () => {
  const manifest = validManifest();
  manifest.requirements[1].implementationCoverage = "PARTIAL";
  const result = validateTraceability(manifest, { exists });
  assert.ok(result.errors.some(error => error.includes("SPECIFIED status must not claim implementation coverage")));
});
