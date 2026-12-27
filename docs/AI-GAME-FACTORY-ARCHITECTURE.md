# AI GAME FACTORY — Unified Architecture

AI GAME FACTORY jest jednym systemem produkcyjnym. Ludo, Rosebud, Fable i Quantic Dream są źródłami publicznie udokumentowanych wzorców oraz — tam, gdzie istnieją oficjalne interfejsy — adapterów zewnętrznych. Jedynym właścicielem lifecycle projektu jest Factory Core.

## Kanoniczny lifecycle

~~~text
IDEA
 ↓
RESEARCH
 ↓
GAME IDEATION
 ↓
GAME DNA
 ↓
GDD
 ↓
WORLD / CHARACTERS / STORY
 ↓
MECHANICS
 ↓
SYSTEMS
 ↓
CODE
 ↓
ASSETS
 ↓
AUDIO
 ↓
ANIMATION
 ↓
CINEMATICS
 ↓
PLAYABLE PROTOTYPE
 ↓
AI PLAYTEST
 ↓
QA
 ↓
OPTIMIZATION
 ↓
BUILD
 ↓
APK / AAB
 ↓
RELEASE
~~~

Ten lifecycle jest zapisany jako AI_GAME_FACTORY_PIPELINE.

## Cztery domeny inteligencji

1. Research Intelligence — badanie, referencje i ideacja.
2. Creation Intelligence — kompilacja gry, systemów, kodu i projektu.
3. Story World Intelligence — świat, postacie, pamięć, relacje, zdarzenia i stan narracyjny.
4. Cinematic Drama Intelligence — rozgałęzienia, konsekwencje, QTE, investigation, kamera, continuity i endings.

Nie są to cztery niezależne generatory. Wszystkie produkują i konsumują artefakty tego samego Factory Project.

## Artifact continuity

Każdy etap zachowuje ten sam projectId. Przepływ jest następujący:

~~~text
IDEA
 → RESEARCH
 → GAME IDEATION
 → SELECTED IDEA
 → GDD
 → GAME DNA
 → GAME BUILDER PLAN
 → STORY WORLD
 → MECHANICS / SYSTEMS
 → CODE / ASSETS / AUDIO / ANIMATION
 → CINEMATICS
 → PLAYABLE PROTOTYPE
 → AI PLAYTEST
 → QA
 → OPTIMIZATION
 → BUILD
 → RELEASE
~~~

Factory nie uznaje wygenerowania pojedynczego pliku za ukończenie projektu.

## Ludo API / MCP

ludo-api-mcp-adapter.ts definiuje oficjalny punkt integracji dla dwóch transportów: API oraz MCP.

Adapter jest transport-agnostyczny. Klucz API, sekret MCP i sesja dostawcy nie trafiają do klienta Android ani do kodu domenowego.

Obsługiwane publicznie udokumentowane kategorie obejmują m.in. game research, game ideation, project workflows, sprites, animation, icons, UI, textures, music, sound/SFX, 3D, video i concept art.

Rzeczywiste wywołanie sieciowe jest odpowiedzialnością LudoTransportAdapter. Dzięki temu Factory może użyć REST API albo MCP bez zmiany pipeline.

## Engine Adapter System

Factory Core nie jest zależny od jednego silnika. Projekt przechodzi przez EngineAdapter.

Obsługiwane identyfikatory:
- Unreal
- Unity
- Godot
- Cocos
- Defold
- Stride
- MonoGame
- Bevy
- O3DE
- HTML5
- Ren'Py
- custom

Integracja Unity MCP może zostać podłączona jako adapter/editor bridge. Nie staje się częścią Factory Core.

#### Cinemachine extension

Optional package `com.ivanmurzak.unity.mcp.cinemachine@2.1.16` (MIT) requires core plugin `com.ivanmurzak.unity.mcp@2.2.1`, Unity 2022.3+, and `com.unity.cinemachine@3.1.6`. It extends the existing Unity adapter with RQL access to virtual cameras, CinemachineBrain, Follow/LookAt targets, camera priority, lens, Body/Aim pipeline, noise, blends and component configuration. It is an RQL module (queried/mutated through `rql-query` / `rql-mutate`), not a new independent MCP endpoint family. Source and manifest hashes are recorded in `config/gf001-unity-mcp-source.json`.

Install only into an existing Unity project after confirming its actual path:
```bash
unity-mcp-cli install-extension com.ivanmurzak.unity.mcp.cinemachine <UNITY_PROJECT_PATH>
```
The sample path `./MyUnityProject` is not a generated project. The command has not been run by this architecture update.

### Oficjalny Unity-MCP — zewnętrzny adapter edytora

Repozytorium: [IvanMurzak/Unity-MCP](https://github.com/IvanMurzak/Unity-MCP). Oceniona na `main` wersja pakietu `com.ivanmurzak.unity.mcp` to **2.2.1** (2026-12-26); minimum Unity 2022.3. To wersja zaobserwowana podczas przeglądu, nie przypięta jeszcze wersja produkcyjna. Rejestr i ocena: `config/gf001-unity-mcp-source.json`, `docs/GF-001-UNITY-MCP-ASSESSMENT.md`.

- Adapter `UnityMcpEngineAdapter` działa za istniejącym `EngineAdapter` i Governance Control Plane. Nie vendoringować pełnego repo i nie łączyć bezpośrednio agentów z serwerem edytora.
- Aktualny interfejs upstream: `rql-query`, `rql-mutate`, `rql-schema`, `csharp-exec`, `tests-run`, screenshoty i narzędzia pakietów. Nie używać wycofanych identyfikatorów przed RQL.
- Transport klient→serwer: `stdio` lub `streamableHttp`; plugin→GameDev-MCP-Server: SignalR. Serwer jest osobnym komponentem upstream.
- Wymagane scopes: `unity.read`, `unity.mutate`, `unity.execute_csharp`, `unity.package.install`, `unity.tests.run`, `unity.screenshot`. C# execution, package install, Asset Store import i szerokie mutacje pozostają domyślnie zablokowane.
- Mutacje edytora są serializowane per projekt/sesję Unity. Po timeout nie ponawiać w ciemno `rql-mutate` ani C#; najpierw odczytać stan i uzgodnić rezultat.
- Preferowany profil prywatności: Custom/local + token, loopback; nie wystawiać serwera publicznie. Cloud relay jest opt-in po ocenie prywatności, ponieważ logi błędów mogą zawierać fragmenty danych projektu.
- `UNITY_MCP_RUNTIME` pozostaje wyłączony w buildach Player. Standardowe CI bez testowania MCP uruchamia Unity z `UNITY_MCP_DISABLE=1`; dedykowany job MCP jest osobny.
- Licencja pluginu: Apache-2.0; RQL i Code-Exec: PolyForm Shield 1.0.0. Serwer i extensions wymagają odrębnej kontroli licencji oraz SBOM.

Instalacja upstream (nie wykonana przez ten audyt): `openupm add com.ivanmurzak.unity.mcp` albo `unity-mcp-cli install-plugin <project>` (Node.js 22.14+). Przed instalacją do projektu użytkownika wymagane są wybrany projekt Unity, zgodna wersja edytora i przypięty release.

## MCP Integration Fabric — katalog wielosilnikowy i narzędziowy

AI Game Factory nie posiada osobnych, niekontrolowanych połączeń MCP dla każdego agenta. Wszystkie serwery zewnętrzne przechodzą przez jeden rejestr i bramę Governance.

### Rejestr i klasy serwerów

Kanoniczny katalog GF-001: `config/gf001-mcp-server-catalog.json`; raport źródeł: `docs/GF-001-MCP-ECOSYSTEM-ASSESSMENT.md`. Katalog ma 30 kuratorowanych wpisów z ośmiu domen: GAME_ENGINE, DCC_3D, MATERIAL_AUTHORING, AUDIO_AUTHORING, LEVEL_DESIGN, 2D_ASSET_AUTHORING, RUNTIME_QA i SHARED_MCP_HOST. To migawka odkrytych źródeł, nie deklaracja, że cały świat publicznych serwerów został wyczerpany.

Dynamic discovery:

- Oficjalny MCP Registry v0.1: `https://registry.modelcontextprotocol.io/v0.1/servers`, paginated by opaque cursor; read-only metadata and per-server version detail.
- DCC-MCP Core catalog: dynamic host-adapter metadata with per-entry installation policy.
- Vendor/maintainer GitHub repositories and community directories (MCP Skull, MCP.so, AgentSidekick, curated lists) are secondary discovery inputs only.
- Each sync stores the source registry, version/tag, commit/blob hash, discovered date and normalized evidence. Registry metadata does not prove that the binary exists, the license is correct, a package is safe or a server can connect.
- Discovery records must carry `autoInstall=false`. A separate reviewed approval changes the status to installable; no server is installed because it appeared in an index.
- Official MCP Registry is currently a preview and does not guarantee uptime/data durability. Persist a local snapshot and tolerate outages.

Rozróżniamy:
- **Official vendor** — Unity CLI MCP, Unreal native MCP, Roblox Studio MCP, Blender Lab MCP.
- **Official/third-party editor bridge** — Unity-MCP, Unreal-MCP i Godot-MCP od IvanMurzak.
- **Community adapter** — Sods2 Godot, DCC Buddy, PlayCanvas, Cocos, UE5 MCP i podobne.
- **Shared host / aggregator** — GameDev-MCP-Server oraz DCC-MCP Core. Nie są dodatkowymi adapterami silnika.
- **Production tool MCP** — Substance, Wwise, Tiled, Aseprite.

### Routing i ownership

1. Fingerprint projektu: engine ID, wersja, target platform, workspace path, aktywny Editor instance, plugin/adapter set.
2. Hard gates przed optymalizacją: supported engine version, host runtime, license/territory, privacy, capability, security class i install availability.
3. Dla każdej sesji wybierz dokładnie jednego mutating adaptera. Inne źródła mogą być read-only tylko wtedy, gdy ich API i session model to gwarantują.
4. MCP discovery działa progresywnie: search → describe/schema → Governance authorization → call. Nie wyświetlać wszystkich narzędzi i schematów w każdym kontekście agenta.
5. Adapter mapuje upstream tool ID/RQL do typowanych operacji AGF; raw RQL/C#/Python/Luau nie jest ogólną capability dla agentów.
6. Rezultat normalizować do Artefact/QA/Editor state z `project_id`, `job_id`, `session_id`, `editor_instance_id`, `revision_id`, `trace_id`, `idempotency_key` i provenance.
7. Mutacje są serializowane per editor; każde lease ma fencing token. Po timeout wykonaj read-back i reconciliation przed retry. Nie powtarzaj w ciemno operacji destrukcyjnych ani skryptów.

### Preferencje per silnik

- **Unity:** nowy vendor-supported route to `unity mcp` z Unity CLI; stary MCP z `com.unity.ai.assistant` jest deprecated. IvanMurzak Unity-MCP jest niezależnym, aktywnym third-party adapterem, nie oficjalnym serwerem Unity. DCC Buddy Unity jest alternatywną ścieżką, nie drugim writerem.
- **Unreal:** UE 5.9 native MCP jest Experimental, loopback-only, bez auth i używa Streamable HTTP/SSE; nie wystawiać poza loopback. IvanMurzak Unreal-MCP i DCC Buddy Unreal są alternatywnymi bridge'ami. Wybór native/third-party następuje per projekt/wersja/test acceptance; nie łączyć ich jako konkurencyjnych mutatorów.
- **Godot:** IvanMurzak Godot-MCP jest kandydatem z rodziny wspólnego GameDev-MCP-Server. Sods2 Godot MCP oferuje niezależny live editor bridge i test harness; Coding-Solo jest węższym rozwiązaniem. HybridIndie Godot Editor MCP ma osobny addon/bridge i narzędzia odkrywane toolsetami; Funplay Godot jest inną wtyczką edytora, a TomasLucasUTN oferuje kolejną ścieżkę live-tree/debugger. Są alternatywami do testów, nie równoległymi writerami.
- **PlayCanvas/Roblox/Cocos:** odrębne engine adapters. Roblox Studio MCP wiąże się z konkretnym `studio_id`; community Cocos MCP bez LICENSE root pozostaje quarantined, natomiast Funplay Cocos (MIT) pozostaje research-only z uwagi na `execute_javascript` w Editor/browser context.
- **DCC:** DCC-MCP Core służy do discovery/gateway dla wielu hostów, lecz każda pozycja katalogu wymaga oddzielnej kwalifikacji licencji, pakietu i instalacji. Blender Lab MCP pozostaje quarantined, ponieważ LLM-generated code wykonuje się bez guardów.
- **Audio/materials/2D/level design/browser publishing:** Substance Painter/Designer/Sampler, Wwise, Aseprite i Tiled są osobnymi domenami. Wwise pozostaje experimental; Adobe/Aseprite wymagają osobnych licencji aplikacji. GameFork to zdalny OAuth-protected hosted MCP dla publikowania/forkowania browser games, nie lokalny editor bridge.

### Bezpieczeństwo i prywatność

- Wszystkie poświadczenia i tokeny MCP przechowywać w worker-side secret store; nigdy w Android/browser bundle, promptach, assets ani repo.
- MCP klient ma działać za Gateway/worker, nie bezpośrednio z dowolnego modelu.
- Scope per call: `engine.read`, `engine.mutate`, `engine.execute_code`, `engine.tests.run`, `engine.build`, `engine.assets.import`, `dcc.read`, `dcc.mutate`, `audio.read`, `audio.mutate`.
- C#/Python/Luau execution, install package, delete, import Asset Store i inne działania uprzywilejowane wymagają jawnego approval i odrębnego scope.
- Nie wystawiać unauthenticated MCP do sieci; Epic native UE 5.9 ma brak auth i musi pozostać loopback-only.
- Nie ufać repozytorium pluginu jako pełnej licencji wszystkich jego zależności/weights/assets. Każdy extension/adapter ma oddzielny supply-chain/license record.
- Android tylko jako Control Center; serwery MCP uruchamiane przy odpowiednim edytorze/workerze.

### Status audytowy

Katalog i raport są dowodem SOURCE_REVIEWED/ARCHITECTURE_REQUIREMENT, nie dowodem instalacji lub integracji. Aktualny katalog: 23 wpisy, 0 zainstalowanych, 0 runtime-verified. Walidator pilnuje tych statusów, reguły one-mutator-per-session, kwarantanny Blender/Cocos oraz deprecated Unity Assistant. Integracja rzeczywistych adapterów pozostaje przypisana do kolejnych etapów GF według istniejącej roadmapy; GF-002 nie został uruchomiony.

## Wspólne warstwy

Jeden lifecycle wykorzystuje wspólne usługi:
- Game DNA
- AI Agent OS A00–A61
- Engine Adapter System
- Asset Factory
- 3D Pipeline
- Audio/Dubbing
- GGUF / Local Models
- Hugging Face
- Provider Router
- Game Knowledge Hub
- GitHub
- Cloud Workspace
- Build Center
- QA
- Security/IP
- No-Code Agent Builder
- Story Generator
- Cinematic Narrative Studio
- Android Control Center

## Release gate

Release zależy od Build i QA.

QA pozostaje evidence-driven. Aktualny kontrakt zawiera 16 rodzin kontroli:
- static analysis
- code validation
- asset validation
- dependency checks
- performance
- memory
- crashes
- gameplay tests
- narrative consistency
- continuity
- localization
- accessibility
- security
- license/IP
- device testing
- regression tests

Kontrakt nie oznacza, że wszystkie workery zostały uruchomione. Release wymaga rzeczywistych wyników i dowodów.

## Granica implementacji

Zaimplementowano:
- nadrzędny 19-etapowy lifecycle,
- zależności etapów,
- cztery domeny inteligencji pod Factory Core,
- ciągłość projectId i artefaktów,
- Research → Ideation → GDD → Game DNA → Game Builder,
- wejście Story World do wspólnego projektu,
- wspólny kontrakt Asset/3D/Audio/Cinematic/QA,
- adapter Ludo API/MCP.

Nie deklaruję jako wykonane bez runtime evidence:
- rzeczywistych wywołań Ludo API/MCP,
- produkcyjnych cloud workers,
- rzeczywistych buildów silników,
- wygenerowanego w tym commicie APK/AAB,
- testów urządzeniowych,
- produkcyjnego secret managera.

## Publiczne źródła

Aktualne publiczne materiały Ludo.ai dokumentują API/MCP oraz generatory i integracje agentowe. Unity dokumentuje MCP jako most pomiędzy klientem AI a Unity Editor.

https://ludo.ai/docs/api-mcp
https://ludo.ai/blog/introducing-ludo-ai-api-mcp-integration
https://ludo.ai/tools/game-asset-mcp-server
https://docs.unity3d.com/Packages/com.unity.ai.assistant@2.0/manual/unity-mcp-overview.html

## 3D Asset Factory

The shared asset layer now includes the complete game-ready 3D Asset Factory: text/image/multiview/concept input, Smart Mesh, high detail, segmentation, retopology, polygon optimization, UV, AI texture, PBR materials, auto rig, animation, LOD0-LOD3, collision, quality/performance/provenance gates and GLB/FBX/OBJ/USD plus engine export targets.

The Asset Optimization Agent selects mobile/web/PC/console/VR/custom profiles before engine import. Its output includes polygon budget, texture resolution, LOD budgets, collision policy, material complexity, draw-call budget and target memory.

Tripo is integrated through an adapter contract for its asynchronous API v3 operations. The Factory remains provider-agnostic and does not expose provider credentials to Android clients.


## Unity Engine Adapter

Unity is integrated as a first-class Engine Adapter, not as a copied implementation. The adapter exposes project-aware context, scene/GameObject/component/package/script/prefab/material/animation/terrain inspection, Assistant/Code Agent/Scene Agent delegation, Unity Generators, MCP, AI Gateway, Sentis runtime boundaries and Build Adapter delegation.

Asset generation remains engine-neutral through AssetRequest -> AssetRouter. Unity-native generators are one route alongside Tripo, OpenAI, Gemini, Stability, Replicate, Fal, Hugging Face, Local GGUF and custom providers.

A live Unity operation requires an actual Unity 6+ environment and applicable Unity packages/access. The Factory records delegated/queued work until a real Unity worker/editor returns execution evidence.


## Unified Architecture target — AGF-UA

AGF-UA pozostaje jedną platformą i jednym Factory Core. Docelowy przepływ:

    Android Control Client
      → API Gateway + Governance
      → Context Plane
      → Multi-Tier Engine Fabric
      → Agent Skills Router
      → Agent Harness + LangGraph/Temporal
      → Sandbox + Engine/Media Workers
      → Artifact Registry + VCS
      → Context update + Android progress/preview

### Odpowiedzialność warstw

- **Android Control:** interfejs projektu, podgląd, przesyłanie zadań, zgody i wyniki; bez sekretów produkcyjnych oraz bez zdalnego wykonywania kodu.
- **Governance Control Plane:** tożsamość, tenant/project scopes, polityki, budżety, approval gates i autoryzacja każdego narzędzia.
- **Context Plane:** fakty projektu, relacje, temporal history, pochodzenie skills, decyzje silnika i lineage artefaktów; checkpoint workflow nie jest pamięcią domenową.
- **Agent Skills Layer:** rejestr, kompatybilność, routing i progressive disclosure; treści skills są niezaufanym wejściem, nie uprawnieniami.
- **Orchestration Plane:** LangGraph/Temporal koordynuje zadania, retry, pause/resume i recovery, ale nie omija Governance.
- **Execution/Media Fabric:** izolowane skrypty, workerzy silników, edytory, buildy, 2D/3D, animacja, audio i cinematics.
- **Data/Artifact Plane:** Postgres jobs/outbox, graph/vector stores, object storage, manifesty, VCS i immutable hashes.
- **Trust/Observability:** redacted logs, traces, metryki, evals, audyt i pochodzenie supply-chain.

### Agent Skills Router

Router wykrywa projektowy silnik i przypiętą wersję przed klasyfikacją zadania. Zachowuje istniejący silnik, jeśli użytkownik nie zleci migracji. Wybiera minimalny zestaw engine + discipline + opcjonalnie genre/workflow. Treść ładuje progresywnie: metadane do wyboru, SKILL.md przy aktywacji, referencje na żądanie. Brak dopasowania albo nieobsługiwana wersja zwracają typed error zamiast wymyślonej capability. Każde użycie zapisuje skill/version/source digest/route reason.

### Multi-Tier Engine Fabric

Godot 4 local/worker, UE 5.9 Wasm i UE 5.9 Cloud Pixel Streaming 2 są niezależnymi profilami wykonania, a nie obowiązkową sekwencją eskalacji. Najpierw obowiązują bramki zgodności platformy, capability, jakości, licencji i bezpieczeństwa. Dopiero dla zbioru kandydatów zgodnych system minimalizuje koszt przy ograniczeniach jakości i latencji. Decyzja zawiera policy version, wybrany profil, estymaty, dowody kompatybilności i odrzucone warianty. UE Wasm jest targetem warunkowym/eksperymentalnym; Cloud PS2 wymaga Session Broker/Streaming Router z autoryzacją i obsługą lifecycle. Generator projektu lub plan komend nie stanowi dowodu zbudowanej gry.

### Trust boundary i streaming

Skill text, project files, asset metadata, logs i wyniki narzędzi są danymi, nie instrukcjami autoryzacyjnymi. Każde narzędzie wymaga typed schema, scope, timeout, idempotency key, budżetu, approval i redacted audit. Skrypty wymagają provenance review i sandboxa z limitami zasobów oraz egress. Android nie pobiera zdalnego DEX/JAR/SO. Pixel Streaming DataChannel używa własnego wersjonowanego schematu aplikacyjnego z walidacją, limitami payloadu, ACK i deduplikacją; nie wiąże klienta z liczbą wewnętrznych handlerów.

### Status audytowy

W repo istnieją częściowe podstawy agent/engine (A00–A61, graph runtime, 12 engine IDs). Nie znaleziono dedykowanego Skills Router/loadera, politycznego selektora tierów ani dowodu pełnego Android→backend round-trip. Produkcyjny temporal Context Plane i Cloud PS2 lifecycle również pozostają niezweryfikowane. Ta sekcja opisuje cel architektoniczny i stan z audytowanego snapshotu; nie ogłasza implementacji.


## Source integration notes — Game Dev archives

New GF-001 sources add complementary patterns, not new platform roots:

- **Workflow/Skills:** everything-game-dev-code provides layered rules, agents, commands, skills, contexts, hooks, manifests, schemas, progressive disclosure and strict engine isolation. Adapt its conventions into the existing AGF registries; do not add a second agent framework.
- **Asset/Engine execution:** GameFactory-3A documents a downward-only models → operators → pipeline dependency direction, explicit model injection, separate generation/evaluation, canonical artifact paths, CPU-only contract harnesses and adapters for UE5, Blender, Unity, Godot and three.js. Map these patterns to the existing AGF Engine/Asset contracts.
- **Studio lifecycle and MCP:** OpenGame/OpenMotion documents project/version operations, Read/Write/Admin scopes, OAuth scopes, stable request IDs, optimistic concurrency via expectedVersionId, conflict reconciliation, preview and explicit publish approval. Treat these as candidate contract patterns; do not duplicate the OpenMotion/OpenGame application or its cloud backend.
- **WASI execution:** serverless-gaming-agent is a small Spin/Ollama dice-and-coin demonstration with no tests; it is not a production game agent or a complete sandbox implementation.

The engine registry may consider Unity and web/three.js alongside Godot and Unreal where platform/capability evidence supports them. Blender is a DCC/pipeline tool, not a peer runtime tier. Godot, UE Wasm, UE Cloud PS2, Unity and web are independent eligible profiles; filter by hard compatibility/license/security gates before cost/latency optimization.

All four archives are reference-only. Their code, model weights, media, scripts, dependencies and build hooks have not been installed or executed. Repository-level licenses do not establish redistribution rights for every bundled asset or model. See `docs/GF-001-EXTERNAL-ARCHIVES-ASSESSMENT.md` and `config/gf001-source-archives.json`.
