# GF-001 — Unity-MCP / AI Game Developer assessment

**Reviewed:** 2026-12-27  
**Upstream:** [IvanMurzak/Unity-MCP](https://github.com/IvanMurzak/Unity-MCP) (registry URL: [mcp/IvanMurzak/Unity-MCP](https://github.com/mcp/IvanMurzak/Unity-MCP))  
**Observed package:** `com.ivanmurzak.unity.mcp` **2.2.1**, released 2026-12-26  
**Disposition:** `REFERENCE_REVIEWED` → `OPTIONAL_EXTERNAL_EDITOR_ADAPTER`  
**GF status:** GF-001 remains active. No later GF stage is started.

## 1. What the upstream project provides

The repository publishes a Unity package, a CLI (`unity-mcp-cli`) and optional extension packages. The package manifest observed on `main` declares:

- package: `com.ivanmurzak.unity.mcp`;
- version: `2.2.1`;
- minimum Unity: `2022.3`;
- host platforms documented as Windows, macOS and Linux;
- CLI requirement: Node.js `22.14+`;
- declared package dependencies: `com.unity.test-framework` 1.1.33 and `com.unity.modules.uielements` 1.0.0.

The upstream installation guide also requires the Unity project path not to contain spaces. Verify this against the exact release used by the build worker.

The Editor integration exposes a compact RQL surface:

| Capability | Upstream interface | AGF treatment |
|---|---|---|
| Inspect Editor, scenes, objects, assets and settings | `rql-query` | Read-only scoped commands |
| Modify scenes, GameObjects, assets and Editor state | `rql-mutate` | Approval-gated mutations |
| Discover schemas, types and allowed calls | `rql-schema` | Schema discovery; no implicit permission |
| Run C# in the Editor | `csharp-exec` | High-risk capability; disabled by default |
| Run EditMode/PlayMode tests | `tests-run` | Dedicated test job with retained result artifacts |
| Capture previews | `screenshot-isolated` and optional screenshot tools | Read-only result artifact with project/revision provenance |
| Package and Asset Store operations | `package-*`, `assetstore-*` | Separate install/import approval |

The current tool documentation states that RQL replaced many pre-1.0 one-tool-per-action IDs. AGF must use the current RQL contract and must not build new integrations against retired identifiers such as legacy scene/GameObject/asset tool IDs. Optional packages extend the available tool surface; each extension must be version-pinned and reviewed separately.

## 2. Server topology and transports

The upstream architecture is:

`AI agent ⇄ GameDev-MCP-Server ⇄ Unity plugin (Editor or opted-in game runtime)`.

- The Unity plugin communicates with the shared server using SignalR.
- The MCP client connects to that server using `stdio` or `streamableHttp`.
- **Custom/local mode** can run a local server, defaulting to loopback; the documentation identifies this as the offline/air-gapped option.
- **Cloud mode** uses `https://ai-game.dev/mcp` and requires upstream sign-in.
- The server is a separate `GameDev-MCP-Server` project, not source code owned by this Unity plugin repository.

Do not mistake installing the Unity package for installing or registering the AGF adapter. They are separate lifecycle steps.

## 3. License and supply-chain review

The Unity plugin repository declares **Apache-2.0**. Its README separately states that **RQL** and **Code-Exec** are licensed under **PolyForm Shield 1.0.0**. These components must not be collapsed into one Apache-2.0 license record.

The shared GameDev-MCP-Server and optional extension packages are separate supply-chain components. Their exact release, license, dependency tree and hashes must be reviewed before redistribution or deployment. This GF-001 review does not grant permission to vendor binaries, models or extension packages.

**Decision:** do not copy the full upstream repository into Factory Core and do not redistribute binaries as part of the AGF application. Integrate through a narrow adapter to the user's separately installed Unity Editor/package.

## 4. Security findings and required AGF controls

The upstream README documents three authentication modes: `none`, `token` and `oauth`. In local mode the server binds to `127.0.0.1` by default, but `none` allows any process on the same machine that can reach the port to call Editor-level tools. The plugin includes powerful mutation and C# execution functions.

AGF integration requirements:

1. Use local Custom mode with token authentication on shared or untrusted machines. Do not expose the server on `0.0.0.0` or a public interface by default.
2. Keep tokens in a secret store on the worker host. Never send them to Android, browser code, project assets, source control or model prompts.
3. Put the MCP client behind `UnityMcpEngineAdapter` and the Governance Control Plane. Agents must not connect directly to an unrestricted Editor server.
4. Define AGF capability scopes: `unity.read`, `unity.mutate`, `unity.execute_csharp`, `unity.package.install`, `unity.tests.run`, `unity.screenshot`. Deny C# execution, package installation, asset deletion and broad project mutations unless the job policy explicitly grants them.
5. Apply project/tenant binding, typed inputs, path allowlists, payload/result size limits, timeouts, cost limits, approval gates and redacted audit events.
6. Serialize mutating operations per Unity Editor/project session. Do not blindly retry `rql-mutate` or C# execution after a timeout; first read back and reconcile the Editor state.
7. Cloud relay is opt-in only after privacy review and user consent: upstream documentation states that technical events are logged and error details may contain project-content fragments.
8. Keep `UNITY_MCP_RUNTIME` disabled in player builds by default. Player runtime control is a separate security surface and requires its own threat model and release approval.
9. Set `UNITY_MCP_DISABLE=1` in ordinary CI test steps that should not initialize MCP. Create a separate explicitly enabled job for MCP integration tests.

## 5. AGF integration design

Unity-MCP is an **external editor bridge**, not Factory Core and not a replacement for the canonical Game IR.

```text
Factory Core / Agent Orchestrator
          |
          v
Governance Control Plane
  - tenant + project scope
  - tool capability allowlist
  - approval + budget + audit
          |
          v
UnityMcpEngineAdapter
  - version/capability handshake
  - RQL schema discovery
  - typed command mapping
  - timeout + cancellation
  - result normalization
          |
          v
MCP client transport (stdio or streamableHttp)
          |
          v
GameDev-MCP-Server
          |
       SignalR
          |
          v
Unity Editor + com.ivanmurzak.unity.mcp
          |
          v
Unity project / editor artifacts
```

The adapter must map upstream operations into AGF contracts rather than expose arbitrary RQL or raw C# to every agent. Suggested initial capability groups:

- **Read:** inspect project/editor version, scene hierarchy, GameObjects, components, asset metadata, Console and test inventory.
- **Preview:** isolated screenshots and scene captures, linked to `project_id`, `revision_id` and content hashes.
- **Mutation:** scene/object/component/prefab/material changes using approved typed operations only.
- **Build/QA:** compile and EditMode/PlayMode test execution as separately authorized jobs; retain logs and structured test results.
- **Privileged:** raw C# execution, package installation, Asset Store import, broad file mutation and runtime game control remain disabled until separately approved.

Every job must carry the canonical AGF `project_id`, `job_id`, `trace_id`, `idempotency_key` and target Unity version. A timeout is not proof of failure; reconcile Editor state before retrying writes. Test results are evidence artifacts, not just status text in the MCP response.

## 6. Installation path (not executed)

For a Unity project that meets the prerequisites, upstream documents these alternatives:

```bash
# OpenUPM package installation
openupm add com.ivanmurzak.unity.mcp

# Or use the official CLI (Node.js 22.14+)
npm install -g unity-mcp-cli
unity-mcp-cli install-plugin ./MyUnityProject
```

Then open the Unity project, choose **Window → AI Game Dev**, select Custom/local mode, enable token authorization, and configure the intended MCP client. The CLI can also generate MCP configuration. Pin the exact package/CLI release in AGF manifests before production use.

This audit did **not** run these commands or install the package. No Unity project path or target Editor was supplied, and MagicPath's external-agent API quota is currently exhausted; therefore no live Editor session was configured by this task.

## 7. CI and test strategy

The upstream project provides `UNITY_MCP_DISABLE=1` to skip MCP initialization for ordinary CI tests. It is not automatically disabled merely because Unity runs in batch mode. AGF should split the jobs:

- **Unity compile/EditMode/PlayMode baseline:** `UNITY_MCP_DISABLE=1`; validates the game project without MCP startup.
- **MCP adapter conformance:** separate isolated worker, explicitly enabled MCP plugin and token mode; validates handshake, schema discovery, allowlisted read operations, approved mutation, timeouts, reconnect and error normalization.
- **Security tests:** unauthorized token, foreign origin, cross-project ID, path traversal, tool-not-allowlisted, oversized input/output, prompt-injection content in assets/logs, replayed mutation and worker crash.
- **Evidence tests:** every passing test has Unity version, package version, tool ID, project revision, trace ID and captured result artifact.

No test in these groups has been run by this static repository assessment.

## 8. GF traceability and current status

| Requirement group | Mapping | Status after this review |
|---|---|---|
| Engine editor integration | `AGF-ENGINE-001`, `AGF-ENGINE-002` | SOURCE_REVIEWED; not installed or integrated |
| Agent workflow/tool execution | `AGFS-003`, `AGFS-005`, `AGFS-006` | SOURCE_REVIEWED; adapter implementation pending |
| Governance and tool boundaries | `AGF-CONTROL-001` | ARCHITECTURE_REQUIREMENT; enforcement not proven |

**GF-001 remains W TOKU.** This source review establishes an integration candidate and its constraints. It does not establish an implemented adapter, a connected Unity Editor, an executed build, passing Unity tests or production readiness. GF-002 remains inactive.


## 9. Cinemachine extension (27.12.2026)

**Official extension package:** `com.ivanmurzak.unity.mcp.cinemachine`  
**Latest observed extension manifest:** `2.1.16`  
**License:** MIT (separate from the core plugin license).  
**Required packages:** `com.ivanmurzak.unity.mcp@2.2.1` and `com.unity.cinemachine@3.1.6`; minimum Unity is 2022.3.

The extension provides RQL integration for virtual cameras, CinemachineBrain, Follow/LookAt targets, priority, lens, Body/Aim, noise, default blends and component inspection/mutation. In Unity-MCP 1.0+ it is an RQL module, not a separate set of standalone MCP tools; use `rql-query` and `rql-mutate` with the Cinemachine RQL source.

Verified installation command from upstream:
```bash
unity-mcp-cli install-extension com.ivanmurzak.unity.mcp.cinemachine <UNITY_PROJECT_PATH>
```

The sample `./MyUnityProject` is a path argument, not a project created by this command. The target must already be a valid Unity project. This environment has no such directory or project mount, and the AI Game Factory repository contains project-generation templates rather than an editable Unity project. Therefore the command was **not executed**. The extension is registered as an optional dependency and mapped to Cinematic/Camera/Timeline workflows; installation, Editor compilation and tool runtime remain NOT_TESTED.
