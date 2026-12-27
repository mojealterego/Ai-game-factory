import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateMcpCatalog } from "./validate-gf001-mcp-catalog.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fixture = JSON.parse(readFileSync(path.join(ROOT, "config", "gf001-mcp-server-catalog.json"), "utf8"));

test("accepts the audited multi-domain MCP catalogue", () => {
  const result = validateMcpCatalog(fixture);
  assert.deepEqual(result.errors, []);
  assert.equal(result.stats.entries, fixture.servers.length);
  assert.equal(result.stats.installed, 0);
  assert.equal(result.stats.runtimeVerified, 0);
  assert.equal(result.stats.activeStage, "GF-001");
});

test("rejects duplicate server IDs", () => {
  const data = structuredClone(fixture);
  data.servers.push(structuredClone(data.servers[0]));
  data.summary.totalEntries += 1;
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("Duplicate server ID")));
});

test("rejects stale summary counts", () => {
  const data = structuredClone(fixture);
  data.summary.totalEntries += 1;
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("summary.totalEntries")));
});

test("rejects a roadmap stage change", () => {
  const data = structuredClone(fixture);
  data.activeStage = "GF-002";
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("only active stage")));
});

test("rejects a false installation claim", () => {
  const data = structuredClone(fixture);
  data.servers[0].installationState = "INSTALLED";
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("must not claim installation")));
});

test("rejects a false runtime verification claim", () => {
  const data = structuredClone(fixture);
  data.servers[0].runtimeVerification = "PASS";
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("must not claim runtime verification")));
});

test("rejects server records without source evidence", () => {
  const data = structuredClone(fixture);
  data.servers[0].evidence = [];
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("at least one source evidence")));
});

test("keeps Epic native Unreal MCP experimental and loopback-only", () => {
  const data = structuredClone(fixture);
  const epic = data.servers.find(server => server.id === "unreal-epic-native");
  epic.defaultEndpoint = "http://0.0.0.0:8000/mcp";
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("loopback-only")));
});

test("keeps Blender Lab MCP quarantined due to unguarded code execution", () => {
  const data = structuredClone(fixture);
  data.servers.find(server => server.id === "blender-lab-official").decision = "PRIMARY_CANDIDATE";
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("must remain quarantined")));
});

test("keeps Cocos MCP quarantined while repository license is unknown", () => {
  const data = structuredClone(fixture);
  data.servers.find(server => server.id === "cocos-creator-mcp").decision = "APPROVED_FOR_DISCOVERY";
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("must remain quarantined")));
});

test("keeps deprecated Unity AI Assistant MCP unavailable for new projects", () => {
  const data = structuredClone(fixture);
  data.servers.find(server => server.id === "unity-ai-assistant-embedded").decision = "PRIMARY_CANDIDATE";
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("deprecated Unity AI Assistant")));
});

test("keeps the shared GameDev host distinct from engine adapters", () => {
  const data = structuredClone(fixture);
  data.servers.find(server => server.id === "gamedev-mcp-server-shared").engine = ["Unity"];
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("one shared host")));
});

test("requires exactly one authorized mutating connector per editor session", () => {
  const data = structuredClone(fixture);
  data.integrationPolicy.oneMutatorPerSession = false;
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("one mutating connector")));
});

test("requires official registry and DCC catalog as dynamic discovery sources", () => {
  const data = structuredClone(fixture);
  assert.ok(data.discoverySources.some(source => source.id === "official-mcp-registry"));
  assert.ok(data.discoverySources.some(source => source.id === "dcc-mcp-host-catalog"));
  assert.deepEqual(validateMcpCatalog(data).errors, []);
});

test("rejects automatic installation from dynamic discovery", () => {
  const data = structuredClone(fixture);
  data.discoverySources.find(source => source.id === "official-mcp-registry").autoInstall = true;
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("must never auto-install")));
});

test("rejects official registry records without cursor pagination and preview disclosure", () => {
  const data = structuredClone(fixture);
  const registry = data.discoverySources.find(source => source.id === "official-mcp-registry");
  registry.pagination = "page number pagination";
  registry.limitations = registry.limitations.filter(item => !/preview/i.test(item));
  const errors = validateMcpCatalog(data).errors;
  assert.ok(errors.some(error => error.includes("cursor pagination")));
  assert.ok(errors.some(error => error.includes("disclose preview status")));
});

test("rejects discovery evidence links without HTTPS source provenance", () => {
  const data = structuredClone(fixture);
  data.discoverySources.find(source => source.id === "dcc-mcp-host-catalog").evidence[0].url = "http://example.invalid";
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("all source links must be HTTPS")));
});

test("rejects inconsistent discovery source summary count", () => {
  const data = structuredClone(fixture);
  data.summary.discoverySources += 1;
  assert.ok(validateMcpCatalog(data).errors.some(error => error.includes("summary.discoverySources")));
});
