# GF-001 — MCP ecosystem inventory and integration assessment

**Reviewed:** 2026-12-27  
**Repository:** `mojealterego/Ai-game-factory`  
**Branch:** `main`  
**Active stage:** GF-001 only  
**Catalogue:** `config/gf001-mcp-server-catalog.json`  
**Validator:** `scripts/validate-gf001-mcp-catalog.mjs`

## 1. Decision

AI Game Factory will use one **MCP Integration Fabric** behind Governance Control Plane, with typed engine/DCC/audio/asset adapters. It will not install every server simultaneously and will not expose every discovered tool to every agent.

The catalogue currently contains **30 curated entries** across game engines, DCC, material authoring, audio, level design, 2D asset authoring and shared MCP hosting. This is a verified discovery snapshot, not an exhaustive count of all public MCP servers. The DCC-MCP upstream catalogue reports 51 host adapters; its dynamic catalog may change independently and includes records whose installation policy is discovery-only or unavailable.

No entry added in this audit has been installed or runtime-verified. Entries are marked `NOT_INSTALLED` and `NOT_TESTED` to prevent false production claims.

## 2. Game engine servers

| Engine | Candidate | Authority / maturity | Decision |
|---|---|---|---|
| Unity | Unity CLI MCP | Official Unity; supported CLI route | Primary candidate |
| Unity | IvanMurzak Unity-MCP 2.2.1 | Third-party; active | Primary alternative |
| Unity | DCC Buddy Unity | Community adapter; MIT | Secondary; do not co-own same Editor |
| Unity | Funplay MCP for Unity 0.8.2 | Community; MIT; Unity 2022.3+ | Secondary; high-risk execution tools scoped |
| Unity | Embedded AI Assistant MCP | Official Unity; deprecated | Reject for new projects |
| Unreal | Epic native MCP, UE 5.9 | Official; Experimental | Primary only for isolated UE 5.9 evaluation |
| Unreal | IvanMurzak Unreal-MCP | Third-party; active | Primary alternative |
| Unreal | DCC Buddy Unreal | Community adapter; MIT | Secondary |
| Unreal | cutehusky/ue5-mcp | Community; UE 5.7.1 tested upstream | Research only |
| Unreal | Loomle 0.7.16 | Community; MIT; SAL structured editor interface | Secondary; unrestricted Python fallback privileged |
| Godot | IvanMurzak Godot-MCP | Third-party; active | Primary candidate |
| Godot | Sods2/godot-mcp 1.3.0 | Community; MIT | Secondary candidate |
| Godot | Coding-Solo/godot-mcp 0.1.1 | Community; MIT | Research only |
| Godot | HybridIndie Godot Editor MCP 2026.12.12 | Community; MIT; Godot 4.4-4.8 | Secondary; 208 tools claim and live addon bridge |
| Godot | Funplay Godot MCP 0.10.1 | Community; MIT; Godot 4.2+ | Secondary; execute_code privileged |
| Godot | TomasLucasUTN Godot MCP Bridge | Community; MIT; Godot 4.5+ | Secondary; 231 tools claim upstream |
| Godot | rezaahmadn/godot-mcp-bridge | Community; reported Godot 4.6 | Research only; version and code review incomplete |
| PlayCanvas | @playcanvas/editor-mcp-server 0.8.0 | PlayCanvas organisation; MIT | Discovery-approved |
| Roblox Studio | Built-in Studio MCP | Official Roblox | Discovery-approved; session scope critical |
| Cocos Creator | cocos-mcp-server 1.0.0 | Community; LICENSE file not found | Quarantine |
| Cocos Creator | Funplay Cocos MCP 0.8.2 | Community; MIT; Creator 3.8+ | Research only; execute_javascript privileged |

### 2.1 Unity selection

Unity documentation marks the server embedded in `com.unity.ai.assistant` deprecated and points users to `unity mcp` in the Unity CLI. Keep this official route in the registry as the preferred vendor-supported route.

IvanMurzak Unity-MCP is a distinct third-party Editor plugin and remains a valuable alternative, especially for its RQL surface, CLI, testing and extension packages. It must not be described as the official Unity server. The existing source assessment remains in `docs/GF-001-UNITY-MCP-ASSESSMENT.md`.

The DCC Buddy Unity adapter is another alternative; it must not be installed as a second writer in the same Unity Editor session.

### 2.2 Unreal selection

UE 5.9 includes Epic's own native MCP route but Epic documents it as Experimental. It is local-only by default at `127.0.0.1:8000/mcp`, does not provide an authentication layer, supports Streamable HTTP/SSE (not stdio or WebSocket), and serializes calls on the game thread. Treat it as a tightly isolated preview integration, never a public endpoint.

IvanMurzak Unreal-MCP provides a separate third-party C++ plugin plus sidecar and CLI, sharing the GameDev-MCP-Server family with its Unity and Godot siblings. DCC Buddy Unreal and cutehusky UE5 MCP are alternative adapters, not additional endpoints to run against the same editor.

### 2.3 Godot selection

IvanMurzak Godot-MCP is the shared-host family candidate. Sods2's `godot-mcp` provides a different local Node.js server plus editor TCP bridge and documents unit, headless GDScript and true Editor bridge E2E test commands. HybridIndie Godot Editor MCP reports a larger, toolset-gated 208-tool surface and current 2026.12 release; Funplay Godot MCP is an embedded addon option. TomasLucasUTN is another live bridge with a 231-tool upstream claim. Coding-Solo is a simpler, narrower alternative. These options require separate conformance tests before choosing a default.

## 3. Shared server and DCC catalogues

### GameDev-MCP-Server

`IvanMurzak/GameDev-MCP-Server` is one shared MCP host for the IvanMurzak Unity, Godot and Unreal plugins. The editor plugins connect to it over SignalR; MCP clients use stdio or Streamable HTTP. It is a shared infrastructure dependency, not three separate engine-specific servers. Engine plugin versions and host protocol versions must be kept compatible.

### DCC-MCP Core / DCC Buddy

DCC-MCP Core provides Rust/Python infrastructure, MCP and REST, a gateway and per-host adapter discovery. Its catalog includes Blender, Maya, Houdini, 3ds Max, Photoshop, Nuke, ZBrush, Premiere, After Effects, Illustrator, GIMP, RenderDoc, Unity, Unreal, Godot and additional hosts.

Its README reports 51 host adapters; this is an upstream-maintained catalogue claim, not 51 AGF-tested production integrations. Catalog entries can have `not_available` installation policies or discovery-only status. Every adapter needs a separate review of package pin, installation SOP, runtime, license, host version and evidence. DCC-MCP Core's MIT license does not automatically grant the same license to every adapter.

### Blender Lab MCP

Blender's official Lab MCP is a separate add-on/server workflow and requires Blender 5.1+. Blender explicitly warns that LLM-generated code runs without protective guards. It is **quarantined** until isolated disposable-worker execution, egress denial, backup/rollback and a tool allowlist are implemented and verified. Do not enable on a workstation holding sensitive production data.

## 4. Production-tool servers

| Domain | Server | Status / constraint |
|---|---|---|
| Materials | Cavi Substance MCP | MIT; separate Painter, Designer and Sampler servers; Python 3.15+, uv, separately licensed Adobe apps |
| Audio authoring | Wwise-MCP | Apache-2.0; Wwise 2024.1+; explicitly experimental, research-only |
| Level design | TiledMCP Pro | MIT; Node 22.15+; sandbox, preview → approval → apply, revision guard |
| 2D art | Aseprite MCP | MIT; Python 3.10+ and licensed Aseprite 1.3+; workspace sandbox, but binary execution itself is not sandboxed |
| Browser game platform | GameFork Remote MCP | Remote Streamable HTTP + OAuth 2.1; hosted publish/fork flows; hosted service terms and data rights require separate review |

FMOD is not represented as a confirmed MCP server in this reviewed snapshot. Keep it as a discovery target and use only a separately verified official API/CLI adapter until a reliable MCP source is found.

## 5. Architecture

```text
Engine / DCC / Audio / Asset MCP servers
                  |
                  v
          MCP Integration Registry
  source + version + host + license + transport
  capabilities + installation policy + risk
                  |
                  v
          Capability Router
    fingerprint editor/project/version
    hard compatibility/license/security gates
    search -> describe -> typed tool selection
                  |
                  v
        Governance Control Plane
  tenant/project scopes + approvals + budget
  rate limits + idempotency + redacted audit
                  |
                  v
          MCP Session Broker
  endpoint/token secret reference + leases
  editor_instance_id + one mutator per session
                  |
                  v
          Engine / DCC Adapter
  schema translation + timeout + cancellation
  state reconciliation + result normalization
                  |
                  v
     Artifact Registry / QA / Project Memory
```

Canonical identifiers carried through each operation: `tenant_id`, `project_id`, `job_id`, `session_id`, `editor_instance_id`, `revision_id`, `trace_id`, `idempotency_key`.

A tool catalog is not authorization. Discovery only finds and describes tools. Governance must authorize every actual call with a scoped token and typed input schema.

## 6. Non-negotiable routing and safety rules

1. **One mutating MCP owner per editor session.** Never run Epic native Unreal MCP and IvanMurzak Unreal-MCP as concurrent writers against the same UE Editor. Apply the same rule to the Unity and Godot alternatives.
2. **Read-only and mutating calls are separate capabilities.** Suggested scopes: `engine.read`, `engine.mutate`, `engine.execute_code`, `engine.tests.run`, `engine.build`, `engine.assets.import`, `dcc.read`, `dcc.mutate`, `audio.read`, `audio.mutate`.
3. **No direct agent-to-loopback bypass.** A loopback MCP endpoint remains reachable by other processes on the worker host. Use a worker-side client, token/OS permissions, allowlists and process isolation.
4. **No public unauthenticated MCP.** In particular, do not expose Epic native UE 5.9 MCP beyond loopback; the server has no authentication.
5. **No blind retries for writes.** A timed-out mutation must first be reconciled by reading the editor/project state. Destructive calls require explicit approval.
6. **No raw code execution by default.** Python/C#/Luau execution is privileged. Blender Lab remains quarantined due to the unguarded execution warning.
7. **No unreviewed installation.** Pin versions and artifact hashes. Preserve all licenses and audit dependencies per server/extension; a parent catalogue license does not cover every adapter.
8. **No server installation in Android.** Android remains the Control Center. MCP servers run on the relevant workstation/editor/worker.
9. **Progressive discovery.** Search tool names/descriptions first, load one schema, invoke one scoped capability, persist results and provenance. Do not dump thousands of tool schemas into every agent context.
10. **Editor/session leases.** Lease and fencing token prevent two jobs from concurrently mutating one editor. Release on close, crash or expiry; recover by re-discovering editor state.

## 7. Source and supply-chain limits

This review inspected selected upstream READMEs, package manifests, licenses and official documentation. It did not download, build, install or execute any listed server. It did not perform a full dependency/SBOM, static code, malware or penetration audit for each upstream.

Specific review gaps are intentionally explicit:
- Blender Lab MCP: full source/installer and isolation review outstanding.
- Cocos MCP: no root LICENSE file found in the reviewed repository snapshot; do not redistribute or install until licensing is clear.
- DCC-MCP adapter families: each adapter is independently reviewed; DCC-MCP Core MIT does not inherit to its catalog.
- Wwise MCP: upstream labels experimental and not production-ready.
- FMOD MCP: no verified source found in this review pass.
- Community alternatives: source discovery does not prove runtime quality.
- Funplay Unity/Godot/Cocos and Loomle: selected package/README review only; execute_code/execute_javascript and Editor-wide mutation require a higher risk profile.
- HybridIndie and TomasLucasUTN Godot MCP: version and tool-count claims are upstream metadata; no AGF build, E2E or bridge smoke test was run.
- GameFork: remote SaaS OAuth endpoint is not a local editor adapter; hosted data, game ownership, retention and publish rights were not audited.

## 8. Dynamic discovery sources

The hand-reviewed 30-server snapshot is supplemented by four sources for ongoing discovery, stored under `discoverySources` in the same JSON catalog:

1. **Official MCP Registry v0.1** — read-only REST metadata at `https://registry.modelcontextprotocol.io/v0.1/servers`, cursor pagination, per-server version detail endpoints. Registry preview status, no uptime/durability guarantee, and metadata-only nature are retained as limitations.
2. **DCC-MCP host catalog** — upstream `dcc-mcp-catalog.yml` for current host adapters, each with independent install policy and host requirements.
3. **Upstream GitHub organisations** — vendor/maintainer repositories (Unity Technologies, Roblox, Epic documentation surfaces, IvanMurzak, FunplayAI, DCC-MCP) for source/release changes.
4. **Community discovery directories** — MCP Skull, MCP.so, AgentSidekick and curated GitHub lists. These are leads only; their ratings and counts are not copied as verified AGF facts.

Discovery is intentionally separated from activation. Each discovered result must go through canonical upstream verification, version/license/dependency review, security assessment, host compatibility and a recorded evidence reference. All discovery sources have `autoInstall=false`. The catalog is not a binary/package registry and does not download or execute artifacts.

## 9. Current status

- Catalogue: 30 entries, 8 production domains and 4 dynamic discovery sources.
- Installed: 0.
- Runtime-verified: 0.
- Primary candidates: Unity CLI, Ivan Unity-MCP, Epic native Unreal (Experimental), Ivan Unreal-MCP, Ivan Godot-MCP.
- Quarantined: Blender Lab MCP, Cocos MCP.
- Research-only: experimental Wwise and lower-maturity community alternatives.

**GF-001 remains active.** This inventory and architecture mapping do not complete GF-001 and do not start GF-002.
