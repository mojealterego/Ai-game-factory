import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MANIFEST_PATH = path.join(ROOT, "config", "gf001-mcp-server-catalog.json");
const URL_PATTERN = /^https:\/\//;
const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DOMAINS = new Set([
  "GAME_ENGINE",
  "DCC_3D",
  "MATERIAL_AUTHORING",
  "AUDIO_AUTHORING",
  "LEVEL_DESIGN",
  "2D_ASSET_AUTHORING",
  "RUNTIME_QA",
  "SHARED_MCP_HOST"
]);
const AUTHORITIES = new Set([
  "OFFICIAL_VENDOR",
  "OFFICIAL_VENDOR_LAB",
  "THIRD_PARTY_PLUGIN_AUTHOR",
  "COMMUNITY",
  "COMMUNITY_AGGREGATOR",
  "COMMUNITY_AGGREGATOR_ADAPTER",
  "VENDOR_ORG"
]);
const MATURITY = new Set([
  "OFFICIAL_SUPPORTED",
  "OFFICIAL_EXPERIMENTAL",
  "ACTIVE_THIRD_PARTY",
  "EXPERIMENTAL_THIRD_PARTY",
  "DEPRECATED"
]);
const DECISIONS = new Set([
  "PRIMARY_CANDIDATE",
  "SECONDARY_CANDIDATE",
  "RESEARCH_ONLY",
  "QUARANTINE_UNTIL_ISOLATED",
  "QUARANTINE_LICENSE_AND_SECURITY_REVIEW",
  "APPROVED_FOR_DISCOVERY",
  "DISCOVERY_ONLY_UNTIL_PER_ADAPTER_REVIEW",
  "UMBRELLA_DEPENDENCY",
  "DEPRECATED",
  "PRIMARY_CANDIDATE_FOR_DCC_DISCOVERY"
]);

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function nonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isStringArray(value) {
  return Array.isArray(value) && value.length > 0 && value.every(nonEmptyString);
}

function validateMcpCatalog(data) {
  const errors = [];
  const fail = message => errors.push(message);
  if (!isRecord(data)) return { errors: ["Manifest must be an object."], stats: {} };

  if (data.schemaVersion !== 1) fail("schemaVersion must be 1.");
  if (data.catalogId !== "AGF-MCP-ECOSYSTEM") fail("catalogId must be AGF-MCP-ECOSYSTEM.");
  if (data.repository !== "mojealterego/Ai-game-factory" || data.branch !== "main") fail("Catalog target must be AI Game Factory main.");
  if (data.activeStage !== "GF-001") fail("GF-001 must remain the only active stage.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.reviewedAt ?? "")) fail("reviewedAt must be an ISO calendar date.");
  if (!isRecord(data.scope) || data.scope.completeness !== "CURATED_DISCOVERY_NOT_EXHAUSTIVE") fail("Scope must clearly disclose curated, non-exhaustive discovery.");
  if (!Array.isArray(data.scope.coveredDomains) || data.scope.coveredDomains.some(domain => !DOMAINS.has(domain))) fail("scope.coveredDomains contains an unsupported domain.");
  if (!isRecord(data.integrationPolicy)) fail("integrationPolicy is required.");
  else {
    if (data.integrationPolicy.oneMutatorPerSession !== true) fail("Only one mutating connector may own an editor session.");
    if (!nonEmptyString(data.integrationPolicy.secretBoundary)) fail("Secret boundary must be documented.");
    if (!nonEmptyString(data.integrationPolicy.retryPolicy)) fail("Mutation retry policy must be documented.");
    if (!nonEmptyString(data.integrationPolicy.mobilePolicy)) fail("Mobile/editor process boundary must be documented.");
  }
  if (!Array.isArray(data.servers) || data.servers.length === 0) fail("servers must be a non-empty array.");

  const ids = new Set();
  const byId = new Map();
  for (const server of data.servers ?? []) {
    if (!isRecord(server)) {
      fail("Each server entry must be an object.");
      continue;
    }
    const id = server.id;
    if (!nonEmptyString(id) || !ID_PATTERN.test(id)) fail("Every server needs a stable kebab-case ID.");
    if (ids.has(id)) fail(`Duplicate server ID: ${id}.`);
    ids.add(id);
    byId.set(id, server);
    if (!nonEmptyString(server.name)) fail(`${id}: name is required.`);
    if (!DOMAINS.has(server.domain)) fail(`${id}: unsupported domain.`);
    if (!AUTHORITIES.has(server.authority)) fail(`${id}: unsupported authority classification.`);
    if (!MATURITY.has(server.maturity)) fail(`${id}: unsupported maturity status.`);
    if (!DECISIONS.has(server.decision)) fail(`${id}: unsupported integration decision.`);
    if (!(nonEmptyString(server.engine) || isStringArray(server.engine))) fail(`${id}: engine must be a non-empty string or string array.`);
    if (!nonEmptyString(server.repository) || !URL_PATTERN.test(server.repository)) fail(`${id}: repository must be HTTPS.`);
    if (!nonEmptyString(server.documentation) || !URL_PATTERN.test(server.documentation)) fail(`${id}: documentation must be HTTPS.`);
    if (!(server.version === null || nonEmptyString(server.version))) fail(`${id}: version must be a string or null.`);
    if (!isStringArray(server.transports)) fail(`${id}: transports must be a non-empty string array.`);
    if (!nonEmptyString(server.runtime)) fail(`${id}: runtime description is required.`);
    if (!isStringArray(server.capabilities)) fail(`${id}: capabilities must be a non-empty string array.`);
    if (!isStringArray(server.requirements)) fail(`${id}: requirements must be a non-empty string array.`);
    if (!isStringArray(server.security)) fail(`${id}: security notes are required.`);
    if (!isRecord(server.licensing)) fail(`${id}: licensing information is required.`);
    if (!nonEmptyString(server.reviewNotes?.[0]) || !Array.isArray(server.reviewNotes)) fail(`${id}: reviewNotes are required.`);
    if (!Array.isArray(server.evidence) || server.evidence.length === 0) fail(`${id}: at least one source evidence item is required.`);
    else {
      for (const item of server.evidence) {
        if (!isRecord(item) || !nonEmptyString(item.url) || !URL_PATTERN.test(item.url) || !nonEmptyString(item.source)) {
          fail(`${id}: malformed evidence item.`);
          continue;
        }
      }
    }
    if (server.installationState !== "NOT_INSTALLED") fail(`${id}: inventory updates must not claim installation.`);
    if (server.runtimeVerification !== "NOT_TESTED") fail(`${id}: inventory updates must not claim runtime verification.`);
    if (server.maturity === "DEPRECATED" && server.decision !== "DEPRECATED") fail(`${id}: deprecated server cannot be recommended.`);
    if (server.maturity === "EXPERIMENTAL_THIRD_PARTY" && server.decision !== "RESEARCH_ONLY") fail(`${id}: experimental third-party server must remain research-only.`);
  }

  if (!Array.isArray(data.discoverySources) || data.discoverySources.length < 2) {
    fail("discoverySources must include the official registry and at least one maintained adapter catalog.");
  } else {
    const sourceIds = new Set();
    for (const source of data.discoverySources) {
      if (!isRecord(source)) {
        fail("Each discovery source must be an object.");
        continue;
      }
      if (!nonEmptyString(source.id) || !ID_PATTERN.test(source.id)) fail("Each discovery source needs a stable kebab-case ID.");
      if (sourceIds.has(source.id)) fail(`Duplicate discovery source ID: ${source.id}.`);
      sourceIds.add(source.id);
      if (!nonEmptyString(source.authority)) fail(`${source.id}: authority is required.`);
      if (!nonEmptyString(source.type)) fail(`${source.id}: source type is required.`);
      if (!nonEmptyString(source.url) || !URL_PATTERN.test(source.url)) fail(`${source.id}: canonical source URL must be HTTPS.`);
      if (!nonEmptyString(source.refreshPolicy)) fail(`${source.id}: refresh policy is required.`);
      if (!nonEmptyString(source.coverage)) fail(`${source.id}: discovery coverage must be described.`);
      if (!Array.isArray(source.limitations) || source.limitations.length === 0 || source.limitations.some(item => !nonEmptyString(item))) {
        fail(`${source.id}: discovery limitations must be documented.`);
      }
      if (source.autoInstall !== false) fail(`${source.id}: discovery sources must never auto-install discovered servers.`);
      const sourceUrls = [
        source.url,
        source.listingEndpoint,
        source.detailPattern,
        source.rawUrl,
        ...(Array.isArray(source.urls) ? source.urls : []),
        ...(Array.isArray(source.evidence) ? source.evidence.map(item => item?.url) : [])
      ].filter(Boolean);
      if (sourceUrls.some(url => !nonEmptyString(url) || !URL_PATTERN.test(url))) {
        fail(`${source.id}: all source links must be HTTPS.`);
      }
      if (!Array.isArray(source.evidence) || source.evidence.length === 0 ||
          source.evidence.some(item => !isRecord(item) || !nonEmptyString(item.url) || !URL_PATTERN.test(item.url) || !nonEmptyString(item.source))) {
        fail(`${source.id}: discovery source must include verifiable evidence links.`);
      }
      if (source.id === "official-mcp-registry") {
        if (source.version !== "v0.1" || !nonEmptyString(source.pagination) || !/cursor/i.test(source.pagination)) {
          fail("Official MCP Registry source must document the stable v0.1 cursor pagination contract.");
        }
        if (!Array.isArray(source.limitations) || !source.limitations.some(item => /preview/i.test(item))) {
          fail("Official MCP Registry source must disclose preview status.");
        }
      }
    }
    for (const requiredSource of ["official-mcp-registry", "dcc-mcp-host-catalog"]) {
      if (!sourceIds.has(requiredSource)) fail(`Required dynamic discovery source is missing: ${requiredSource}.`);
    }
  }

  const epic = byId.get("unreal-epic-native");
  if (epic) {
    if (epic.maturity !== "OFFICIAL_EXPERIMENTAL") fail("Epic native Unreal MCP must remain marked Experimental.");
    if (epic.defaultEndpoint !== "http://127.0.0.1:8000/mcp") fail("Epic native Unreal MCP endpoint must remain loopback-only by default.");
    if (!epic.security.some(note => /no authentication/i.test(note))) fail("Epic native Unreal MCP must disclose absence of authentication.");
    if (!epic.security.some(note => /loopback/i.test(note))) fail("Epic native Unreal MCP must disclose loopback-only default.");
  }

  const blender = byId.get("blender-lab-official");
  if (blender) {
    if (!blender.decision.startsWith("QUARANTINE")) fail("Blender Lab MCP must remain quarantined pending isolated execution.");
    if (!blender.security.some(note => /without guards/i.test(note))) fail("Blender Lab MCP must retain the upstream unguarded-code warning.");
  }

  const cocos = byId.get("cocos-creator-mcp");
  if (cocos) {
    if (cocos.licensing?.repository !== "UNKNOWN_LICENSE_FILE_NOT_FOUND" || !cocos.decision.startsWith("QUARANTINE")) {
      fail("Cocos MCP must remain quarantined until its license is established.");
    }
  }

  const deprecatedUnity = byId.get("unity-ai-assistant-embedded");
  if (deprecatedUnity && (deprecatedUnity.maturity !== "DEPRECATED" || deprecatedUnity.decision !== "DEPRECATED")) {
    fail("Deprecated Unity AI Assistant MCP must not be selectable.");
  }

  const sharedHost = byId.get("gamedev-mcp-server-shared");
  if (sharedHost) {
    const engines = Array.isArray(sharedHost.engine) ? new Set(sharedHost.engine) : new Set([sharedHost.engine]);
    if (sharedHost.decision !== "UMBRELLA_DEPENDENCY" || !["Unity", "Godot", "Unreal"].every(engine => engines.has(engine))) {
      fail("GameDev-MCP-Server must remain one shared host for Unity, Godot and Unreal.");
    }
  }

  if (!isRecord(data.summary)) fail("summary is required.");
  else {
    if (data.summary.totalEntries !== ids.size) fail("summary.totalEntries must equal the unique server count.");
    if (data.summary.discoverySources !== (data.discoverySources ?? []).length) fail("summary.discoverySources must equal the discovery source count.");
    if (data.summary.installed !== 0) fail("This audit must disclose zero installed servers.");
    if (data.summary.runtimeVerified !== 0) fail("This audit must disclose zero runtime-verified servers.");
    if (!Array.isArray(data.summary.primaryCandidates)) fail("summary.primaryCandidates must be an array.");
    else {
      for (const candidate of data.summary.primaryCandidates) {
        if (!byId.has(candidate)) fail(`Primary candidate ${candidate} is missing from the server list.`);
        else if (!["PRIMARY_CANDIDATE", "PRIMARY_CANDIDATE_FOR_DCC_DISCOVERY"].includes(byId.get(candidate).decision)) {
          fail(`Primary candidate ${candidate} is not marked as a primary candidate.`);
        }
      }
    }
    if (!Array.isArray(data.summary.quarantined) || data.summary.quarantined.some(id => !byId.has(id))) fail("summary.quarantined must reference existing server IDs.");
  }

  return {
    errors,
    stats: {
      entries: ids.size,
      activeStage: data.activeStage,
      installed: (data.servers ?? []).filter(server => server?.installationState === "INSTALLED").length,
      runtimeVerified: (data.servers ?? []).filter(server => server?.runtimeVerification === "PASS").length,
      domains: [...new Set((data.servers ?? []).map(server => server?.domain).filter(Boolean))].sort()
    }
  };
}

function runValidation() {
  const data = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
  const result = validateMcpCatalog(data);
  console.log("GF-001 MCP ecosystem catalogue");
  console.log(JSON.stringify(result.stats, null, 2));
  if (result.errors.length) {
    for (const error of result.errors) console.error("ERROR:", error);
    process.exitCode = 1;
    return result;
  }
  console.log("PASS: MCP catalogue structure, source evidence and safety dispositions are valid.");
  return result;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) runValidation();

export { runValidation, validateMcpCatalog };
