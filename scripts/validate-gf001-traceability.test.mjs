import test from "node:test";
import assert from "node:assert/strict";
import { validateTraceability } from "./validate-gf001-traceability.mjs";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const registerFixture = [
  "| ID | Wymaganie | Etap | Status |",
  "|---|---|---|---|",
  "| OLD-001 | Legacy requirement | GF-002, GF-008 | SPECIFIED |"
].join("\n") + "\n";
const existing = new Set(["src/implemented.ts", "src/implemented.test.ts", "docs/SOURCE_REGISTER_OMEGA_GAME_STUDIO.md"]);
const exists = candidate => existing.has(candidate);
const readText = candidate => candidate === "docs/SOURCE_REGISTER_OMEGA_GAME_STUDIO.md" ? registerFixture : "";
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
  ],
  legacySourceRegister: {
    path: "docs/SOURCE_REGISTER_OMEGA_GAME_STUDIO.md",
    expectedCount: 1,
    entries: [{
      id: "OLD-001",
      requirement: "Legacy requirement",
      sourceBundle: ["legacy.pdf"],
      sourceRegisterStageText: "GF-002, GF-008",
      mappedStages: ["GF-002", "GF-008"],
      sourceLocator: null,
      sourceStatus: "SPECIFIED",
      sourcePageLocatorStatus: "NOT_PRESERVED_IN_REGISTER",
      registerPath: "docs/SOURCE_REGISTER_OMEGA_GAME_STUDIO.md",
      registerLine: 3,
      auditStatus: "PENDING_IMPLEMENTATION_EVIDENCE",
      relatedRequirementIds: ["PDF-A-001"],
      mappingDisposition: "CROSS_CUTTING_RELATED",
      mappingEvidence: "The short fixture description overlaps the primary fixture requirement; no implementation claim is made.",
      evidence: "Preserved legacy source-register row; implementation not audited."
    }]
  }
});

const validationOptions = { exists, readText };

test("accepts a complete source-page and legacy-register matrix", () => {
  const result = validateTraceability(validManifest(), validationOptions);
  assert.deepEqual(result.errors, []);
  assert.equal(result.stats.sources, 1);
  assert.equal(result.stats.requirements, 2);
  assert.equal(result.stats.fileReferences, 1);
  assert.equal(result.stats.testReferences, 1);
  assert.equal(result.stats.legacyRequirements, 1);
  assert.equal(result.stats.legacyPending, 1);
});

test("rejects duplicate primary requirement identifiers", () => {
  const manifest = validManifest();
  manifest.requirements.push({ ...manifest.requirements[0] });
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("Duplicate requirement id")));
});

test("rejects missing repository files", () => {
  const manifest = validManifest();
  manifest.requirements[0].files = ["src/not-present.ts"];
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("referenced file does not exist")));
});

test("rejects uncovered source pages", () => {
  const manifest = validManifest();
  manifest.requirements[1].pages = [];
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("pages absent from requirement/source-claim matrix: 2")));
});

test("rejects TESTED status without executed test evidence", () => {
  const manifest = validManifest();
  manifest.requirements[0].status = "TESTED";
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("requires EXECUTED test evidence")));
});

test("rejects unsafe and escaping paths", () => {
  const manifest = validManifest();
  manifest.requirements[0].files = ["../outside.ts"];
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("unsafe file path")));
});

test("rejects SPECIFIED status that claims implementation", () => {
  const manifest = validManifest();
  manifest.requirements[1].implementationCoverage = "PARTIAL";
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("SPECIFIED status must not claim implementation coverage")));
});

test("rejects a legacy requirement whose stored register line has changed", () => {
  const manifest = validManifest();
  manifest.legacySourceRegister.entries[0].registerLine = 99;
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("registerLine does not match source register line 3")));
});

test("rejects legacy entries missing from the source register", () => {
  const manifest = validManifest();
  manifest.legacySourceRegister.entries[0].id = "OLD-999";
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("ID is not present in the source register")));
});

test("rejects a legacy stage mapping that differs from the original row", () => {
  const manifest = validManifest();
  manifest.legacySourceRegister.entries[0].mappedStages = ["GF-002"];
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("mappedStages do not exactly match")));
});

test("rejects a legacy audit status without code, tests and execution evidence", () => {
  const manifest = validManifest();
  manifest.legacySourceRegister.entries[0].auditStatus = "AUDITED_WITH_EVIDENCE";
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("audited legacy entry requires implementation file references")));
});

test("rejects a single backslash in a repository path", () => {
  const manifest = validManifest();
  manifest.requirements[0].files = ["src" + String.fromCharCode(92) + "outside.ts"];
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("unsafe file path")));
});

test("rejects a legacy entry whose register path is not canonical", () => {
  const manifest = validManifest();
  manifest.legacySourceRegister.entries[0].registerPath = "docs/other.md";
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("registerPath must match")));
});

test("rejects an invalid legacy source page locator status", () => {
  const manifest = validManifest();
  manifest.legacySourceRegister.entries[0].sourcePageLocatorStatus = "PAGE_VERIFIED";
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("invalid sourcePageLocatorStatus")));
});

test("rejects a legacy requirement without an explicit mapping decision", () => {
  const manifest = validManifest();
  delete manifest.legacySourceRegister.entries[0].mappingDisposition;
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("invalid mappingDisposition")));
});

test("rejects a distinct requirement linked to another requirement group", () => {
  const manifest = validManifest();
  manifest.legacySourceRegister.entries[0].mappingDisposition = "DISTINCT_REQUIREMENT";
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("DISTINCT_REQUIREMENT cannot point")));
});

test("rejects an empty semantic mapping explanation", () => {
  const manifest = validManifest();
  manifest.legacySourceRegister.entries[0].mappingEvidence = " ";
  const result = validateTraceability(manifest, validationOptions);
  assert.ok(result.errors.some(error => error.includes("mappingEvidence is required")));
});


const REPOSITORY_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("validates the live 13-source production matrix and all 126 legacy register rows", () => {
  const manifestPath = path.join(REPOSITORY_ROOT, "config", "gf001-traceability.json");
  const matrix = JSON.parse(readFileSync(manifestPath, "utf8"));
  const result = validateTraceability(matrix, {
    root: REPOSITORY_ROOT,
    exists: candidate => existsSync(path.resolve(REPOSITORY_ROOT, candidate)),
    readText: candidate => readFileSync(path.resolve(REPOSITORY_ROOT, candidate), "utf8")
  });

  assert.deepEqual(result.errors, []);
  assert.equal(result.stats.sources, 13);
  assert.equal(result.stats.requirements, 104);
  assert.equal(result.stats.legacyRequirements, 126);
  assert.equal(result.stats.legacyPending, 126);
  assert.equal(matrix.sources.reduce((total, source) => total + source.pageCount, 0), 391);
  assert.equal(matrix.legacySourceRegister.expectedCount, 126);
  assert.equal(matrix.legacySourceRegister.entries.length, 126);

  for (const source of matrix.sources) {
    const pages = new Set(
      matrix.requirements
        .filter(requirement => requirement.sourceId === source.id)
        .flatMap(requirement => requirement.pages)
    );
    assert.equal(pages.size, source.pageCount, source.id + " must have complete source-page coverage");
    for (let page = 1; page <= source.pageCount; page += 1) {
      assert.ok(pages.has(page), source.id + " page " + page + " must be mapped");
    }
  }

  for (let index = 1; index <= 17; index += 1) {
    const requirement = matrix.requirements.find(item => item.id === "OVG-" + String(index).padStart(3, "0"));
    assert.ok(requirement, "OMEGA v27 requirement OVG-" + index + " must exist");
    assert.equal(requirement.sourceId, "OMEGAV27");
  }

  assert.equal(
    matrix.legacySourceRegister.entries.filter(entry => /preliminary relation/i.test(entry.mappingEvidence)).length,
    0
  );
});
