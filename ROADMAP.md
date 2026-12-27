# AI GAME FACTORY — główna roadmapa realizacyjna

**Repozytorium:** `mojealterego/Ai-game-factory`  
**Gałąź:** `main`  
**Status:** roadmapa utworzona na podstawie dostarczonych materiałów; nie jest raportem ukończenia implementacji.  
**Zasada:** dokładnie jeden aktywny etap. Kolejny etap rozpoczyna się dopiero po implementacji, testach i dowodach etapu poprzedniego.  
**APK/AAB:** końcowy etap dostawy, nie wczesny demonstrator.

## 1. Mandat i granice produktu

AI GAME FACTORY jest jedną platformą produkcyjną, która prowadzi od researchu i ideacji do grywalnego projektu, cinematiców, testów i rzeczywistych artefaktów. Jej nadrzędnym serwerem katalogowania, wiedzy, integracji i orkiestracji jest **Game Mind Server**: globalny, rozszerzalny rejestr silników, narzędzi, aplikacji, wtyczek, modeli, SDK, API, bibliotek, usług i historycznych technologii tworzenia gier oraz aplikacji. Zakres obejmuje ChatGPT/Codex i światowe ekosystemy poza nimi. Android jest mobilnym Control Center; ciężkie zadania wykonują lokalne lub zdalne workery zależnie od capability, licencji, kosztu i dostępnych zasobów.

Produkt ma trzy współpracujące powierzchnie:
1. **Factory Core** — projekty, Game DNA, kontrakty, zadania, artefakty, audyt, polityki.
2. **Production Studio** — research, design, narrative, assety, audio, animacja, cinematic, silniki, playtest i QA.
3. **Control Center** — Android/web, approvals, podgląd, zlecanie i odbiór pracy.

Nie budujemy kopii Unity, Unreal, Godot, Ludo, Rosebud, Fable, Quantic Dream ani Tripo. Implementujemy własne, interoperacyjne procesy i adaptery do legalnie dostępnych narzędzi/usług. Wzorce produktowe nie oznaczają dostępu do zamkniętego kodu ani technologii.

## 2. Źródła i sposób interpretacji

### 2.1 Materiały tej partii

- `GAME.PDF` — zakres funkcjonalny AI GAME FACTORY, 18 stron.
- `Game Engine .pdf` — pipeline assetów, 3D, audio, modeli, knowledge hub, Git, Build Center, QA, no-code i Android Control Center.
- `AI_GAME_FACTORY_Dokumentacja_Inzynieryjno_Wdrozeniowa_v1.0.pdf` — blueprint wdrożeniowy, 24 strony.
- Dwie kopie `AI_GAME_FACTORY_Dokumentacja_Inzynieryjno_Wdrozeniowa_v1.0-1/-2.pdf` — identyczne SHA-256 jak dokument bazowy; nie stanowią nowych źródeł.
- `Kompleksowa analiza branży film game.pdf` — taksonomia filmów, animacji, ekip filmowych, virtual production, cutscenek i światów AAA.
- `OMEGA_ARCHITECT_ARGON_OMEGA_STUDIO_GAME.md` — osobna dyrektywa dla OMEGA Studio Ultimate, IDE, Android Runtime i agentów.
- `MONSTRUM_GAME_V22_RECONSTRUCTED.md` — opis ograniczonego, formalnego zestawu operatorów teorii gier i dowodów testowych.
- `PICSART WAN 3.0 GAME WORLDS CHALLENGE_ OFFICIAL CONTEST RULES - Picsart.mht` — regulamin konkursu i przykładowe wymagania praw/IP.

- `docs/GAME_MIND_SERVER_GLOBAL_UNIVERSE.md` — nadrzędny mandat Game Mind Server: globalny rejestr silników, narzędzi, aplikacji, pluginów ChatGPT/Codex, repozytoriów, SDK, API, modeli, archiwów i historycznych technologii; model GTR, discovery connectors, adapter fabric, evidence gates i metryki pokrycia.
- `01_OMEGA_Game_Builder_Android_v1.1.pdf` — 28 stron, natywny Android Game Builder, UGDL, Pro/No/Hybrid, silniki i lokalny Build Factory.
- `02_OMEGA_Cinematic_Game_Builder_Android_v1.1.pdf` — 35 stron, CNDL, Narrative Causality Engine, cinematic runtime, mocap, dubbing i CineMatrix.
- `OMEGA_02_GAME_STUDIO_GLS_GQP.pdf` — 594 strony, 16 dokumentów archiwalnych; deklaracje GLS/GQP wymagają niezależnej reprodukcji.
- `MONSTRUM_GAME_V22_RECONSTRUCTED.md` — jawny, ograniczony model skończonych gier; status rekonstrukcji i granice testów zachowane.
- `IMANDRAX_FINITE_GAMES_20261126.md` — checker Nash, enumerator czystych równowag i solver zero-sum 2×2; COMPUTED_EXACT / NOT_FORMALLY_PROVED.
- `MakingGames.pdf` — Al Sweigart, Python/Pygame; CC BY-NC-SA 3.0 US, nie używać kodu/przykładów w komercyjnych pochodnych bez odrębnej zgody/licencji.
- Cztery warianty `Poszukiwanie Najlepszego Game Buildera AI*.pdf` — różne SHA-256 i długości; raporty rynkowe do deduplikacji semantycznej i weryfikacji dostawców, nie jako źródło potwierdzonych API/cen/statystyk.
- Szczegółowa ekstrakcja wymagań i macierz identyfikatorów tej partii: `docs/SOURCE_REGISTER_OMEGA_GAME_STUDIO.md`.
- `Przełomowy Game Builder 2027.pdf` — 21 stron; OMEGA-GENESIS 2027 / NS-WGC, ECS/PCG, formalne QA, model .oxg, Edge-first, modele multimodalne, wieloagentowe studio, mobile IDE, WebGPU/WASI, CI/CD, D2C i compliance; liczby, benchmarki i deklaracje prawne traktować jako twierdzenia źródłowe wymagające osobnej weryfikacji.
- `Architektura Nowego Silnika AI 2027.pdf` — analiza silników i kierunków 2027 oraz propozycja Aetheris Engine (Rust/ECS/transaction log/RQL/wgpu/3DGS/MCP/agents/editor); deklaracje rynkowe i wersje wymagają weryfikacji, a kod z PDF nie jest dowodem implementacji.
- `Struktura Game Builder Studio PRO (1).pdf` — modułowa aplikacja Android, hybrydowy on-device/companion-cloud, wieloagentowe studio, flowchart/cinematic/audio/dubbing/viewport/exporter, wzorce Quantic Dream, Android native i testy bezpieczeństwa.
- `Architektura Game Builder Studio PRO (2).pdf` — 19 stron: hybrydowe Studio Android + Godot/Filament/Unreal, Tier 1–4, LangGraph/CrewAI/MCP, durable checkpoints/HITL, Room/offline queue, OpenUSD/glTF, generowanie i retopologia 3D, polski dubbing/TTS/Audio2Face, SFX/spatial audio, haptyka, koszty GPU/API oraz bramki Android 16 KB, FGS, licencji i Google Play. Wersje, ceny, terminy i warunki dostawców pozostają twierdzeniami źródłowymi do weryfikacji.
- `Analiza autorskich technologii Quantic Dream i uni...PDF` — analiza MCP/CLI/headless/CI-CD i udokumentowanych wzorców narracji, performance capture, kamery oraz renderingu; nie stanowi licencji na zamknięte technologie ani dane.
- `Raport: Architektura, Optymalizacja i Wybór Najlepszych Narzędzi AI Game Builder w 2026 Roku.pdf` — 11 stron: porównanie Rosebud AI, Revolt AI, World Labs/Marble, Makko AI i Reblin; TTG i koszty lokalne/chmurowe; ryzyka IP/UGC; benchmarkowanie modeli; wzorce projektowe; koncepcja ApexForge dla Unreal (narracja/questy, Memento saves, world generation, editor automation, cinematic, dubbing/lip-sync i telemetria). Dostawcy, wersje, ceny, TTG, wyniki benchmarków i twierdzenia rynkowe są hipotezami wymagającymi aktualnej weryfikacji i reprodukcji.
- `Architektura Game Builder Studio PRO (3).pdf` — 28 stron: Android Studio monorepo i control-plane/cloud-compute-plane, profile 2D/Indie-AA/AAA, gRPC/Protobuf + WebRTC, pamięć/termika, Room/offline queue, LiteRT, Oboe, Luau sandbox, Godot/Filament, UIDT/VCS, LangGraph+Temporal+A2A, MCP Actions Runtime, Firecracker, dubbing/lip-sync, Sequencer/MRG, audio, asset pipeline, AIBOM i budżetowanie. Wersje AGP/Kotlin/NDK/SDK, dostępność API Android 16/17, daty, ceny i deklaracje wydajności są wymaganiami do weryfikacji, nie gotowymi decyzjami.
- `Przełomowy Game Builder 2027.pdf` — 21 stron: OMEGA-GENESIS/NS-WGC, deterministyczny ECS/PCG, formalne QA grafów i softlocków, pipeline fotografia→świat 3D, WebGPU/WASI, wieloagentowe role i HITL, otwarty stos multimodalny, kartridż offline .oxg, provenance/C2PA, D2C, compliance i plan 2027. Twierdzenia rynkowe, koszty, KPI, statusy licencji/modeli i interpretacje prawa wymagają weryfikacji; dowody formalne muszą ujawniać zakres i wynik UNKNOWN.
- `Uniwersalny Game Builder Wszystkich Silników.pdf` — 28 stron: OMNI-FORGE i fuzja sześciu ekosystemów/repozytoriów, one-owner-per-job, License Fusion Firewall, Omni-IR, pięciowarstwowa matryca silników, retro/legacy/NDA/BYOL, zero-shot meta-adapters, Tree-sitter/libclang, adaptive MCP 0/1/2, progressive disclosure, Git Worktrees, append-only session journal, zero-copy viewport, WebGL/WebRTC, VFX/motion i embodied playtesting. Deklaracje skuteczności, zakres obsługi, statusy repozytoriów i licencje trzeba sprawdzić w kodzie i źródłach.

- `IvanMurzak/Unity-MCP` — oficjalny Unity Editor bridge (`com.ivanmurzak.unity.mcp` 2.2.1 obserwowany 2026-12-27), RQL/MCP/CLI, testy EditMode/PlayMode; wymaga Unity 2022.3+, Node.js 22.14+ dla CLI. Licencje rozdzielone: plugin Apache-2.0, RQL i Code-Exec PolyForm Shield 1.0.0. Opcjonalne Cinemachine extension `com.ivanmurzak.unity.mcp.cinemachine` 2.1.16 (MIT) wymaga core 2.2.1 i `com.unity.cinemachine` 3.1.6. Pełny audyt i ograniczenia: `docs/GF-001-UNITY-MCP-ASSESSMENT.md`; rekord źródła: `config/gf001-unity-mcp-source.json`.
- Kuratorowany katalog ekosystemu MCP Unity/Unreal/Godot, DCC, audio, materiałów, level design i 2D assetów: `config/gf001-mcp-server-catalog.json` (30 wpisów z ośmiu domen + 4 dynamiczne źródła discovery: MCP Registry v0.1, DCC-MCP catalog, upstream GitHub i katalogi community; nie jest to wyczerpujący indeks świata). Discovery ma `autoInstall=false`, wymaga cursor pagination i osobnej kwalifikacji każdego serwera. Raport: `docs/GF-001-MCP-ECOSYSTEM-ASSESSMENT.md`; walidator/testy: `scripts/validate-gf001-mcp-catalog.mjs` i `scripts/validate-gf001-mcp-catalog.test.mjs`.
- Główna macierz GF-001: `config/gf001-traceability.json` — 13 odzyskanych źródeł PDF, 391/391 stron, 104 grupy wymagań; 126/126 historycznych ID sprawdzonych względem source register. Rejestr 16 dokładnych źródeł nieodzyskanych: `config/gf001-missing-sources.json` / `docs/GF-001-MISSING-SOURCES-REGISTER.md`; 5 z nich jest krytycznych dla pełnego odbioru.

### 2.2 Klasy dowodów

- **SOURCE_REQUIREMENT** — wymaganie zapisane w materiale.
- **ARCHITECTURE_PROPOSAL** — proponowana architektura; wymaga ADR i implementacji.
- **IMPLEMENTED** — kod istnieje w repozytorium.
- **TESTED** — test uruchomiono i wynik ma dowód.
- **INTEGRATED** — potwierdzona współpraca z rzeczywistym adapterem.
- **PRODUCTION_READY** — spełnione bramki wydania i operacyjności.

Nie wolno zamieniać specyfikacji, README, makiety ani deklaracji dostawcy w dowód działającej funkcji.

## 3. Docelowa architektura

### 3.1 Bounded contexts

- Identity & Policy: tenant, użytkownik, role, capability token, approvals.
- Project & Game DNA: projekt, GDD, manifest, target, rewizje.
- Research & Ideation: źródła, mechaniki, referencje, warianty, oceny.
- Workflow & Agent OS: typed DAG, job state, checkpoint, replay, DLQ.
- Narrative & World: canon, timeline, postacie, relacje, wybory, konsekwencje.
- Game Systems: mechaniki, ekonomia, AI NPC, symulacje.
- Asset & Media: 2D, 3D, tekstury, materiały, VFX, audio, wideo, lineage.
- Model & Provider Registry: modele, capability, licencje, koszt, routing.
- Engine & Build: adaptery, toolchain, build manifests, artifacts.
- Cinematic & Film Production: scenariusz, plan, kamera, performance capture, montaż, postprodukcja.
- QA & Release: walidacje, playtest, regresja, atestacje i bramki wydania.
- Knowledge Hub: źródła, dowody, indeksy, tagi i powiązania z projektami.

Każdy kontekst ma właściciela danych i własne kontrakty. Integracja odbywa się przez wersjonowane API/eventy, nie przez współdzielenie przypadkowych tabel.

### 3.2 Kontrakty i trwałość

Minimalne kontrakty: `GameDNA`, `GDD`, `WorldManifest`, `NarrativeGraph`, `AgentManifest`, `AssetRequest`, `AssetRecord`, `EngineCapabilities`, `BuildManifest`, `QAReport`, `ReleaseAttestation`.

Wspólny envelope zdarzeń: `schema_version`, `event_id`, `tenant_id`, `project_id`, `job_id`, `trace_id`, `event_type`, `payload_sha256`. Sekrety i PII nie mogą trafiać do payloadów ani logów.

Workflow: durable queue, transactional outbox, lease + fencing token, idempotency key, retry z jitterem, limity prób/kosztów, checkpoint, pause/resume, cancellation, DLQ i append-only audit. At-least-once delivery nie może prowadzić do podwójnego obciążenia ani duplikacji artefaktów.

## 4. Roadmapa realizacyjna

### GF-001 — Audyt repozytorium i requirement traceability **AKTYWNY**
- Zinwentaryzować istniejące pliki, moduły, testy, workflow, zależności i rzeczywiste entrypointy.
- Zmapować każde wymaganie GAME.PDF i blueprintu do ID, źródła/strony, modułu, pliku, testu i dowodu.
- Zidentyfikować duplikaty dokumentów, sprzeczności, brakujące wymagania i istniejące implementacje.
- Dodać statusy: SPECIFIED, IMPLEMENTED, TESTED, INTEGRATED, BLOCKED, DEFERRED.
- Nie oznaczać żadnej funkcji jako gotowej wyłącznie na podstawie dokumentacji.

- Rozszerzyć traceability o źródła: „Architektura Nowego Silnika AI 2027.pdf”, „Struktura Game Builder Studio PRO (1).pdf” i „Analiza autorskich technologii Quantic Dream i uni...PDF”. Każdy wymóg przypisać do istniejącego GF, modułu, kontraktu, pliku, testu i dowodu; wymagania Aetheris/Studio nie tworzą osobnego etapu.
- Zweryfikować obecność lub brak: czterech warstw Aetheris (core/render/agent/editor), Game IR round-trip, transaction log, RQL, MCP stdio, mobilnego Studio, flowchart DAG, cinematic timeline, dubbing/lip-sync, audio, viewport i eksporterów.
- Sprawdzić adaptery silników oraz rzeczywiste narzędzia headless/CLI/MCP; deklaracja adaptera nie wystarcza bez wykonania procesu i artefaktu.
- Zmapować źródła MCP per engine i domena produkcyjna; rozróżnić vendor-native, aktywne third-party, community, deprecated i eksperymentalne. Wymagać exact release/version, transport, host requirements, per-package licensing, tool surface, security, source links i evidence.
- Wdrożyć centralny MCP Integration Registry/Capability Router za Governance: discovery search → describe/schema → scope authorization → call; dynamiczny katalog nie jest uprawnieniem. Zapewnić tenant/project/editor session binding, one-mutator-per-session, lease/fencing, typed tools, idempotency, timeout reconciliation i redacted audit.
- Katalogować shared hosts/aggregators (np. GameDev-MCP-Server, DCC-MCP Core) odrębnie od engine adapters; nie dublować ich jako niezależnych serwerów dla każdego silnika.
- Dla Unity uwzględnić oficjalny Unity CLI MCP jako nowy route i oznaczyć embedded AI Assistant MCP jako deprecated; dla Unreal native UE 5.9 MCP zachować Experimental, loopback-only i brak auth; community alternatives pozostają alternatywami, nie współbieżnymi mutatorami.
- Dla Unity-MCP zmapować bieżące RQL (`rql-query`, `rql-mutate`, `rql-schema`), C# execution, test runner, screenshoty, CLI, transporty i tryby local/cloud; rozdzielić licencję pluginu od RQL/Code-Exec oraz shared server/extensions.
- Dla rozszerzenia Cinemachine zarejestrować oddzielny UPM package, licencję MIT, zależność na core 2.2.1 i Cinemachine 3.1.6 oraz mapowanie operacji camera/Brain/targets/lens/Body/Aim/noise/blends do istniejącego Cinematic/Camera workflow. Komendę `unity-mcp-cli install-extension ... <UNITY_PROJECT_PATH>` potwierdzono w upstream; instalacja czeka na rzeczywistą ścieżkę projektu Unity.
- Zdefiniować w audycie `UnityMcpEngineAdapter` za Governance: typed scopes, token auth, serializacja mutacji per Editor, read-back po timeout, opt-in cloud, wyłączony domyślnie C# execution i `UNITY_MCP_RUNTIME`; nie instalować ani nie uruchamiać źródła bez wybranego projektu Unity i bramek supply-chain.
- W macierzy dowodów oddzielić deklaracje PDF, propozycje architektury, kod, uruchomione testy, integrację i gotowość produkcyjną.

- Dodać źródło `Architektura Game Builder Studio PRO (2).pdf` (19 stron) do macierzy wymagań i deduplikacji semantycznej; oddzielić deklaracje dostawców, proponowane wersje bibliotek, ceny i ograniczenia licencyjne od faktów potwierdzonych w repozytorium.
- Zinwentaryzować istniejące moduły Android i ustalić jeden kanoniczny projekt; porównać je z proponowanym monorepo (app/core/feature/native/orchestrator/schemas/templates/ci), bez tworzenia drugiej aplikacji ani dublowania Factory Core.
- Zmapować wszystkie obszary dokumentu: Tier 1–4, Godot/Filament/Unreal, LangGraph/CrewAI/MCP, Room/offline queue, OpenUSD/glTF, 3D retopology, dubbing/voice consent, Audio2Face, Wwise/FMOD/MetaSounds, haptics, Android 16 KB/FGS, GPU workers, cost budgets i release checks.

- Dodać raport „Architektura, Optymalizacja i Wybór Najlepszych Narzędzi AI Game Builder w 2026 Roku” (11 stron) do requirement traceability. Rozdzielić: (a) udokumentowane możliwości produktu, (b) twierdzenia dostawców, (c) hipotezy raportu, (d) wymagania architektoniczne możliwe do wdrożenia niezależnie od dostawcy.
- Zweryfikować dostępność, oficjalne API/SDK, eksport źródeł, lokalne wykonanie, licencje komercyjne, politykę treningu na danych, retencję, ceny i limity dla Rosebud AI, Revolt AI, World Labs/Marble, Makko AI, Reblin oraz wskazanych narzędzi Unreal. Nie zakładać, że nazwa produktu lub opis raportu oznacza działające API.
- Dodać macierz benchmarków TTG, jakości kodu, poprawności integracji, kosztu, pamięci i prywatności; wartości z raportu (m.in. czasy 3–10 s i 25 s–2 min, 87% adopcji, ceny API i wyniki modeli) oznaczyć UNVERIFIED do czasu reprodukowalnego pomiaru.
- Sprawdzić istniejące zapisy logiki, wzorców projektowych, save system, telemetry i editor adapters; mapować luki do istniejących GF, bez tworzenia osobnego produktu ApexForge.


- Nowa partia źródeł: trzy dokumenty Architektura Game Builder Studio PRO (3), Przełomowy Game Builder 2027 i Uniwersalny Game Builder Wszystkich Silników. Deduplikować ich wymagania z wcześniejszymi PDF-ami OMEGA/Studio/Aetheris/ApexForge; nie tworzyć równoległego produktu ani nowych etapów GF.
- Macierz przypisania wymagań (mapowanie jest częścią aktywnego audytu GF-001; nie oznacza implementacji):
  - **GF-002 / Game IR i kontrakty:** wspólny Omni-IR to nazwa koncepcji, nie drugi IR; zachować jeden kanoniczny Game IR z typed ECS entities/components, deterministic event/state model, PCG seeds, world-cell manifests, physics/collision/navmesh references, VFX Effect Tree, audio/haptics graphs, WIT/WASI component manifests, engine capabilities, asset provenance/AIBOM i .oxg cartridge manifest. Ustalić stabilne IDs, schema versions, migrations, deterministic serialization i cross-target round-trip. .oxg jest kandydatem na format eksportowy, nie nowym źródłem prawdy.
  - **GF-003 / trwałość:** append-only JSONL event/session journal z wersjonowaniem, session fork/replay, checkpointy, recovery, idempotent activities, outbox, lease/fencing i Git patch journal. Duże payloady WAV/GLB/UASSET nie mogą być przenoszone w stanie workflow; używać URI + SHA-256 i limitów rozmiaru. Testować crash/restart, duplikaty, konflikty i odtwarzanie.
  - **GF-004 / agent OS:** dynamiczna alokacja ról zależna od skali projektu i mikrozadania; ograniczać równoległość (wartość „maks. 6” z PDF jako hipoteza profilu, nie twardy limit globalny). Supervisor + specjaliści, A2A do delegacji agent-agent, MCP do narzędzi, typed capability seams, plugin unload/rollback, approval HITL i append-only SIEM. Jedna odpowiedzialność/właściciel na zadanie; progressive disclosure ładuje tylko skills/narzędzia potrzebne dla wykrytej wersji silnika.
  - **GF-005 / research & catalog:** 5 klas integracji silników (nowoczesne, retro/fantasy, klasyczne/source ports, zamknięte/NDA, neural/world models) jako taksonomia capability/availability/licensing. Katalog rozróżnia: native adapter, official MCP/CLI, generic file/AST, isolated process, BYOL-only, research-only, unsupported/unknown. Nie obiecywać obsługi „wszystkich silników” ani nie tworzyć adaptera bez legalnego SDK/toolchainu i smoke tests.
  - **GF-006–008 / narrative, gameplay, compiler:** deterministyczny ECS + PCG + typed gameplay state; quest/dialogue/cutscene graphs; formal reachability/softlock checks; game compilation from Game IR to native targets/WASM. Solvery SMT/BFS/Lean mogą dowodzić wyłącznie określonych, skończonych modeli przy jawnych założeniach i limitach; UNKNOWN, timeout, unsupported constructs lub brak dowodu nie mogą być PASS. World Models służą ideacji/źródłu geometrii, nie zastępują deterministycznej symulacji runtime.
  - **GF-009 / adapter fabric:** adaptive control modes: (0) direct file/AST + headless CLI dla tekstowych projektów; (1) oficjalne CLI/MCP dla edytorów z obsługą producenta; (2) głęboki typed bridge/RQL/hot reload/shared texture dla binarnych scen, Blueprintów, kompilacji i playtestów. Dobór zależy od formatów i możliwości, a nie od jednej globalnej reguły MCP. Meta-adapter pipeline: fingerprint projektu i wersji → AST/header indexing (Tree-sitter/libclang) → propozycja capability/schema → wygenerowany adapter/skill/test harness → sandbox smoke tests → human approval → registry. Zero-shot oznacza automatyczne wygenerowanie kandydata, nigdy automatyczne uznanie pełnej kompatybilności. Dla konsol nowej generacji tylko BYOL, zatwierdzone SDK/devkits, NDA i certyfikacja; bez fałszywego „one-click export”.
  - **GF-010–012 / media, assety i światy:** fotografia/tekst/wideo → depth/camera reconstruction → mesh cleanup/retopo/UV/PBR → LOD/collision/NavMesh → streaming world cells/HLOD/PCG. 3DGS jest preview/background albo odrębnym asset type; nie zastępuje geometrii interaktywnej, kolizji, cieni ani NavMesh. Dodać walidacje osi, skali, topology, KTX2/ASTC/ETC2, Meshopt/Draco, draw calls, frame time, RSS/VRAM i world streaming. Wymagać stable seeds i delta journal dla stanów dynamicznych.
  - **GF-013 / audio:** zunifikowany potok TTS/voice direction → phonetic normalization/forced alignment → viseme/blendshape animation → mix/master → runtime middleware. Oddzielić 2D/15-viseme od 3D/ARKit blendshape paths; normalizacja PL liczb/skrótów, A/V sync, loudness/clipping, HRTF/occlusion i adaptive music tests. Oboe real-time callback bez alokacji, blokad, I/O, JNI i logowania. Każdy głos/klon/muzyka wymaga zgody i licencji na konkretny cel/region/okres.
  - **GF-014–015 / modele, pamięć, VCS:** model/provider allowlist na dokładną rewizję/hash/licencję i warunki komercyjne/terytorialne; lokalny Edge-first inference dla runtime, cloud burst dla ciężkiego authoring/build. VCS wybierany per format i skala: Git dla tekstu/kodu, cloud VCS/Perforce dla dużych binarnych assetów, klient mobilny pobiera metadata i selektywne chunki; żadnego pełnego JGit LFS na Androidzie bez wykazania bezpieczeństwa pamięci. Resumable UIDT/WorkManager fallback, chunk hashes, quotas, cancel i recovery.
  - **GF-020 / QA:** reprodukowalne GameBench: stały corpus/seed/prompt/toolchain/hardware, wersje modeli/skills, próby, confidence intervals, task success, regression, hallucinated APIs, security, TTG p50/p95/p99, tool calls, tokens, cost, RAM/VRAM, FPS/frame time. Agentic visual playtesting może dostarczać scenariusze i zrzuty, ale wynik zalicza tylko powtarzalny test runtime z dowodami. Formal QA, headless builds, collision/NavMesh, save/load, offline, A/V, accessibility i performance.
  - **GF-021 / security & IP:** License Fusion Firewall: permissive core oddzielony od GPL/AGPL/niekomercyjnych/nieznanych komponentów; copyleft uruchamiać jako odizolowany proces/IPC tylko po ocenie obowiązków licencyjnych, a nie przez linkowanie do rdzenia. Weryfikować LICENSE/SPDX/dependencies/assets/model weights/data/voice/music i notice obligations. Tool schemas podpisane i przypięte, serwer MCP z izolowanymi token scopes, dual-model sanitization, SSRF/metadata egress block, Firecracker (lub równie silna izolacja) dla nieufnego kodu, secret proxy, human approval i niezmienny SIEM. Air-gap dla kodu NDA; brak dekompilacji/rekonstrukcji binariów bez uprawnień.
  - **GF-022 / Android & web control plane:** trzy profile wykonawcze 2D local / Indie-AA hybrid / AAA cloud, ale automatyczne przełączanie tylko na podstawie capability i budżetów. Android pozostaje control plane; Room jako offline source of truth/outbox, gRPC/Protobuf dla sterowania, WebRTC/DTLS/SRTP dla niskolatencyjnego viewportu. Memory/thermal manager, onTrimMemory, ADPF/SystemHealth (API gating), NPU→GPU→CPU fallback, Luau sandbox, Godot embedding, Filament asset preview, Oboe, adaptive Compose UI, 16 KB ELF audit i FGS/UIDT zgodne z rzeczywistym target SDK. Każda nazwa API i wersja wymaga sprawdzenia przed użyciem.
  - **GF-023 / cloud workers:** Temporal durable workflows (lub istniejący runtime z równoważnymi gwarancjami), LangGraph typed graph, A2A, MCP Actions Runtime, Firecracker sandbox, GPU pool autoscaling/KEDA, spot/preemptible checkpoint resume, EU region/data residency, egress accounting, BFF/token broker i per-project cost caps. W stanie workflow wyłącznie referencje do dużych artefaktów. Oddzielić interactive GPU streaming od batch rendering.
  - **GF-024 / release & distribution:** .oxg jako propozycja offline-first cartridge: versioned manifest, WASM/WIT modules, opcjonalne natywne slices per ABI, assets, deterministic seeds, save schema/migrations, license/provenance ledger, cryptographic signatures/hashes, C2PA metadata, rollback i no-DRM where rights allow. Nie zakładać, że format automatycznie rozwiązuje preservation, prawa autorskie lub polityki sklepów. Rozdzielić eksport WebGPU/WASM, Android, desktop i konsole. D2C/marketplace, split przychodów i KPI pozostają decyzjami biznesowymi do osobnego zatwierdzenia, nie kryteriami technicznego PASS.
- **Fuzja repozytoriów:** OMNI-FORGE, OMEGA-GENESIS, Game Builder Studio PRO i dotychczasowe moduły Aetheris/ApexForge są koncepcjami/źródłami wymagań integrowanymi jako capability w jednej AI GAME FACTORY. Nie tworzyć drugiego Factory Core, drugiego Game IR, drugiego Agent OS, osobnego kompilatora ani równoległego roadmapu.
- **Wymóg audytu źródeł OMNI-FORGE:** przed reuse sprawdzić konkretne repozytoria źródłowe, commit SHA, LICENSE/SPDX, zależności, skrypty build/test i zakres praw. Dane z PDF (liczby agentów/skills, 98,7%, 46,8%, liczba narzędzi MCP, liczby wywołań/koszty, benchmarki modeli i obsługiwane silniki) są UNVERIFIED do reprodukcji.
- **Ograniczenia i bezpieczne założenia:** „wszystkie silniki w historii” jest celem katalogu i meta-adapterów, nie gwarancją natywnej obsługi; silniki zamknięte, zaginione, NDA i platformy konsolowe mogą być BYOL, ISOLATED, RESEARCH_ONLY lub UNSUPPORTED. World Models nie są deterministycznym silnikiem; formal verification nie daje ogólnego dowodu dla dowolnej gry; Edge-first nie jest zerowym kosztem (energia, pamięć, pobranie wag i support); .oxg wymaga parser hardening, podpisów, sandboxa, save migration i zgodności prawnej.

**Odbiór:** kompletna macierz wymagań, audyt drzewa repozytorium i raport różnic; testy walidatora macierzy.


#### GF-001 — wyniki bieżącego audytu i artefakty dowodowe (23.12.2026)

- Dodano raport audytu: `docs/GF-001-AUDIT.md`.
- Uzupełniono audyt o docs/GF-001-AGENT-SKILLS-ASSESSMENT.md i config/gf001-agent-skills-inventory.json: inwentaryzacja awesome-gamedev-agent-skills-main.zip (82 skills + 1 router, 9 kategorii, SHA-256), 11 rekordów wymagań AGFS/AGF oraz mapowanie wyłącznie do istniejących etapów.
- Zunifikowana architektura AGF-UA uwzględnia Agent Skills & Capability Registry, Harness/Context Plane i Multi-Tier Engine Fabric. Godot 4, UE 5.9 Wasm i UE 5.9 Cloud PS2 są niezależnymi kandydatami po bramkach zgodności, nie sztywną sekwencją.
- GF-001 pozostaje W TOKU. Archiwum nie zostało zainstalowane ani wykonane; router skills, progressive loader i selektor tierów pozostają wymaganiami, nie wdrożeniem.
- Dodano cztery kolejne źródła ZIP do GF-001: everything-game-dev-code, GameFactory-3A, opengame/OpenMotion i serverless-gaming-agent. Inwentaryzacja, SHA-256, części multipart, licencje, zakres przeglądu i decyzje integracyjne: `config/gf001-source-archives.json` oraz `docs/GF-001-EXTERNAL-ARCHIVES-ASSESSMENT.md`.
- Dwa archiwa multipart są bajtowo identyczne z pełnymi ZIP-ami; wszystkie cztery pełne archiwa przeszły CRC; 0 symlinków i 0 niebezpiecznych ścieżek. Kod i zależności nie były instalowane ani wykonywane.
- Wnioski przypisano do istniejących wymagań skills, Harness, engine adapters, MCP governance, project lifecycle i asset pipeline. Nie utworzono nowego etapu i nie skopiowano obcych monorepo do Factory Core.
- Jedna macierz `config/gf001-traceability.json` obejmuje **7 ponownie odczytanych PDF-ów i 144/144 stron**: GBSP3 (28), OGEN2027 (21), OMNIFORGE (28), MOBNOCODE (16), MOBOMEGA (19), GBSP1 (13), GBSP2 (19). Wymagania są pogrupowane w 66 semantycznych rekordów; pokrycie stron nie oznacza atomizacji każdego zdania.
- W tej samej macierzy zindeksowano wszystkie **126 historycznych ID** z `docs/SOURCE_REGISTER_OMEGA_GAME_STUDIO.md`; walidacja w pamięci potwierdziła zgodność ID/treści/linii etapów GF 126/126. **121/126** powiązano z 66 istniejącymi grupami macierzy (263 relacje), 5 zachowano jako odrębne domeny specjalistyczne. 42 powiązania są wstępne, bo PDF źródłowy był niedostępny do ponownego odczytu. Stary rejestr zachował locator strony dla 45 pozycji, a 81 nie ma locator-a — tych numerów nie dopowiadamy.
- Dla 126 historycznych pozycji status audytu implementacji pozostaje `PENDING_IMPLEMENTATION_EVIDENCE`; sam indeks i relacja semantyczna nie oznaczają, że kod/test został zaliczony. Część oryginalnych, starszych PDF-ów jest niedostępna w bieżącym wyszukiwaniu i wymaga ponownego pozyskania do page-level mapping.
- Dodano/rozszerzono walidator `scripts/validate-gf001-traceability.mjs`, 22 testów łącznie: 17 `scripts/validate-gf001-traceability.test.mjs` + 5 `scripts/typescript-test-loader.test.mjs`, skrypty npm `validate:gf001` / `test:gf001` oraz workflow `.github/workflows/gf001-traceability.yml`. Walidator sprawdza zarówno macierz stron, jak i zgodność każdego legacy ID z dokładnym wierszem rejestru.
- Status 66 grup z 7 PDF-ów: 15 BLOCKED, 43 IMPLEMENTED/PARTIAL, 8 SPECIFIED. Każda grupa ma wskazane pliki/testy albo jawny brak implementacji; brak statusów TESTED/INTEGRATED bez dowodu rzeczywistego wykonania i integracji.
- Kontrola drzewa potwierdziła 294/294 ścieżki plików/testów i zero rozbieżności w macierzy. Lokalny Node 22.16 uruchomił cztery pliki walidatora/loadera zgodne z blob SHA na `main`: **22/22 testy PASS**. `npm run validate:gf001` przeszło na fixture; pełny manifest przeszedł osobną kontrolę in-memory, ale nie został uruchomiony CLI w pełnym checkout.
- Dodano `npm run test:factory-core`, runner dla wszystkich 17 istniejących `*.test.ts` Factory Core oraz krok typecheck + test runner w `factory-core-ci.yml`. Pięć asynchronicznych modułów testowych zmieniono na top-level `await`. Runner przeszedł fixture czterech modułów (4/4), a test negatywny potwierdził wykrycie opóźnionego wyjątku. Pełne 17 modułów produktu pozostają nieuruchomione. GitHub Actions na ostatnich pushach kończy job bez kroków (`steps=[]`/`steps=null`) i bez logów; pełny `npm run validate:gf001` na produkcyjnej macierzy również pozostaje do uruchomienia.
- Ustalenia krytyczne pozostają: dwa projekty Android Gradle, brak udowodnionej integracji UI → Factory Core/backend, pamięciowe checkpointy/kolejki/journal, brak potwierdzonego Temporal/A2A, produkcyjnego MCP runtime, kanonicznego Game IR, solverów formalnych, pełnych adapterów silnikowych i runtime'u `.oxg`.
- Ceny, koszty, SDK/API, daty polityk sklepów, licencje i deklaracje benchmarków w PDF-ach są twierdzeniami źródłowymi do osobnej weryfikacji.
- Inwentaryzacja snapshotu: 171 plików; 72 `packages/factory-core/src`, 8 `packages/adapters`, 17 modułów `*.test.ts`, 6 workflowów Actions i 39 dokumentów w `docs/`. Repo zawiera dwa odrębne projekty Android Gradle.


- Checklista `AGENTS.md`: `main`, jedno aktywne GF-001, brak GF-002, 144/144 dostępnych stron, 126/126 legacy ID i 294/294 referencje plików/testów — PASS; pełny CLI manifestu, 17 testów Factory Core, działające Actions, odzyskanie brakujących źródeł i potwierdzenie 42 wstępnych relacji — OPEN.
#### GF-001 — Unity-MCP / AI Game Developer (27.12.2026)

- Dodano `config/gf001-unity-mcp-source.json` oraz `docs/GF-001-UNITY-MCP-ASSESSMENT.md`; oceniono README, manifest pakietu, changelog, dokumentację instalacji, bieżące MCP tools, serwer i wyłączenie w CI.
- Zaobserwowano `com.ivanmurzak.unity.mcp` 2.2.1 z 2026-12-26, Unity 2022.3+, CLI Node.js 22.14+; upstream opisuje Windows/macOS/Linux i wymóg ścieżki projektu bez spacji.
- Decyzja: opcjonalny zewnętrzny Unity Editor bridge przez `UnityMcpEngineAdapter`, nie vendoring całego repo i nie część Factory Core. Wymaga Governance scopes, token auth, allowlist, approvals, serializacji mutacji oraz kontroli retry.
- Licencje: plugin Apache-2.0; RQL i Code-Exec PolyForm Shield 1.0.0; GameDev-MCP-Server i optional extensions wymagają osobnego audytu. Cloud relay opt-in; `UNITY_MCP_RUNTIME` wyłączony domyślnie; zwykłe CI używa `UNITY_MCP_DISABLE=1`.
- **Źródło jest statycznie przejrzane, nie zainstalowane ani wykonane.** Nie wykonano instalacji pakietu, testów Unity, połączenia MCP, buildu, SBOM ani audytu całego źródła i zależności.
- Uzupełniono `docs/AI-GAME-FACTORY-ARCHITECTURE.md`; nie uruchomiono GF-002.
- Cinemachine extension 2.1.16 zarejestrowany w `config/gf001-unity-mcp-source.json`; package manifest i README sprawdzone. Nie uruchomiono CLI, nie zmieniono `Packages/manifest.json` żadnego projektu, nie otwarto Unity Editor i nie wykonano kompilacji/testów. `./MyUnityProject` jest ścieżką przykładową, a nie wykrytym katalogiem.

- **Status GF-001: W TOKU.** Nie rozpoczynać GF-002.
#### GF-001 — MCP ecosystem inventory (27.12.2026)

- Dodano `config/gf001-mcp-server-catalog.json`: 30 kuratorowanych wpisów z ośmiu domen. Dodatkowe wpisy obejmują Funplay Unity/Godot/Cocos, Loomle Unreal, HybridIndie Godot, TomasLucasUTN Godot Bridge i GameFork remote MCP. Katalog rozdziela oficjalne rozwiązania Unity/Unreal/Roblox/Blender, aktywne third-party, community adapters, shared hosts/aggregators i narzędzia DCC/audio/level-design/2D.
- Dodano `docs/GF-001-MCP-ECOSYSTEM-ASSESSMENT.md` i rozszerzono `docs/AI-GAME-FACTORY-ARCHITECTURE.md` o MCP Integration Fabric: registry, capability routing, Governance, per-session lease/fencing i normalizację artefaktów.
- Unity: oficjalny Unity CLI MCP zastępuje zdeprecjonowany MCP z `com.unity.ai.assistant`; IvanMurzak Unity-MCP jest odrębnym aktywnym third-party adapterem. DCC Buddy Unity pozostaje alternatywą.
- Unreal: Epic native UE 5.9 MCP oznaczony Experimental, bez auth i loopback-only; IvanMurzak Unreal-MCP, DCC Buddy Unreal i cutehusky UE5 MCP są alternatywnymi bridge'ami. Nie mogą równocześnie mutować jednej sesji edytora.
- Godot: IvanMurzak, Sods2, Coding-Solo, HybridIndie, Funplay i TomasLucasUTN to niezależne adaptery o różnej dojrzałości i innym bridge/toolset model. Funplay ma również Unity (0.8.2, MIT) oraz Cocos (0.8.2, MIT; execute_javascript, research-only). PlayCanvas i Roblox Studio mają własne ścieżki; community Cocos bez LICENSE pozostaje w kwarantannie.
- Unreal: oprócz Epic native, IvanMurzak, DCC Buddy i cutehusky dodano Loomle 0.7.16 (MIT) z SAL structured editor interface i uprzywilejowanym Python fallback.
- GameFork remote MCP ujęty jako zewnętrzna usługa Streamable HTTP/OAuth 2.1 do publikowania/forkowania browser games; nie jest lokalnym serwerem edytora.
- Narzędzia produkcyjne: DCC-MCP Core/Buddy, Blender Lab MCP, Substance MCP, Wwise-MCP, TiledMCP Pro i Aseprite MCP. DCC-MCP raportuje 51 host adapters w upstream README; dynamiczny katalog ma własne per-adapter policies i nie jest dowodem 51 wdrożeń produkcyjnych.
- Katalog waliduje unikalność ID, evidence, statusy instalacji/runtime, licencje i kluczowe ograniczenia bezpieczeństwa: Epic UE auth/loopback, Blender Lab quarantine, Cocos license quarantine, deprecated Unity Assistant, code-execution server risk oraz one-mutator-per-session. Dodatkowe community serwery są jawnie oznaczone jako SECONDARY_CANDIDATE/RESEARCH_ONLY.
- Zaktualizowano `package.json` o `validate:gf001:mcp` / `test:gf001:mcp` oraz zintegrowano walidator i testy z `validate:gf001` / `test:gf001`. Walidator obejmuje też discovery sources i odrzuca `autoInstall=true`.
- **Źródła są przejrzane statycznie.** Nie instalowano pakietów, nie uruchamiano serwerów, nie podłączano edytorów, nie wykonywano MCP calls, builds, SBOM ani E2E. Wszystkie rekordy pozostają `NOT_INSTALLED` i `NOT_TESTED`; integracja runtime nie jest deklarowana.
- **Status GF-001: W TOKU.** Nie rozpoczynać GF-002.

### GF-001 — aktualna konsolidacja traceability i źródeł brakujących (27.12.2026)

- Zaktualizowano `docs/GF-001-AUDIT.md`: bieżący stan zastępuje historyczny snapshot 7 PDF/144 stron z 23.12.2026.
- Główna macierz ma **13 źródeł / 391 stron / 104 grupy wymagań**. Wszystkie strony 13 odzyskanych źródeł są przypisane do grup w `config/gf001-traceability.json`.
- Dla historycznego rejestru `docs/SOURCE_REGISTER_OMEGA_GAME_STUDIO.md` potwierdzono **126/126** identyfikatorów, wierszy, tekstów, etapów i locator fields. Wszystkie 126 mają jawne decyzje mapowania (120 relacji przekrojowych, 5 distinct, 1 source-claim-only); nie pozostały mapowania opisane jako preliminary. 81/126 historycznych wpisów nie miało locatora strony już w oryginalnym rejestrze — nie rekonstruować go wstecz.
- OMEGA MASTER v27 jest osobnym źródłem 135-stronicowym. OVG-001..017 są przypięte do `sourceId=OMEGAV27`, a wszystkie 135 stron są pokryte.
- OMEGA MASTER v26.0 II/III i NewGPT Pro v26.1 są zarejestrowane w `docs/GF-001-OMEGA-V26-RELATED-SOURCES.md` jako późniejsze, konsolidowane źródła następcze. Potwierdzają część relacji semantycznych OGB/OCG, ale nie są identycznymi ani formalnie zatwierdzonymi zamiennikami v1.1 lub GLS/GQP.
- Utworzono `config/gf001-missing-sources.json` i `docs/GF-001-MISSING-SOURCES-REGISTER.md`: **16 dokładnych źródeł pozostaje NOT_RECOVERED**, w tym 5 krytycznych: `GAME.PDF`, `AI_GAME_FACTORY_Dokumentacja_Inzynieryjno_Wdrozeniowa_v1.0.pdf`, OGB v1.1, OCG v1.1 i 594-stronicowy `OMEGA_02_GAME_STUDIO_GLS_GQP.pdf`. Rejestr zawiera także Game Engine, film-game, OMEGA ARGON, Picsart MHT, MONSTRUM, ImandraX, MakingGames i raporty rynku (0)–(3).
- Oryginały OGB/OCG v1.1 nie zostały odzyskane. v26/v27/NewGPT Pro v26.1 to wyłącznie referencje następcze; ich SHA/page locators nie mogą zastępować historycznych hashy/stron v1.1. Analogicznie v26/v27 nie zastępują 594-stronicowego archiwum GLS/GQP.
- Dla rejestru braków dodano `scripts/validate-gf001-missing-sources.mjs` oraz testy `scripts/validate-gf001-missing-sources.test.mjs`. Walidator odczytuje na żywo macierz główną i sprawdza zgodność source/page/requirement counts oraz poprawność relacji successor-source.
- Test live-matrix w `scripts/validate-gf001-traceability.test.mjs` sprawdza 13 źródeł, 391 stron, 104 grupy, 126 legacy IDs, pełne page mapping i przypięcie 17 OVG records do OMEGAV27.
- Zintegrowano missing-source validator i testy z `npm run validate:gf001` / `npm run test:gf001`; workflow `gf001-traceability.yml` został uproszczony i ma identyczne ścieżki push/PR.
- **Nie wykonano testów Node w lokalnym checkout.** Git clone nadal nie może rozwiązać `github.com`; wcześniejsze Actions nie przydzielały runnera (`runner_id=0`, `steps=[]`). Nowy workflow musi zakończyć testy z kodem 0; statyczna walidacja w pamięci nie jest równoważna PASS.
- **GF-001 status: W TOKU. Nie rozpoczynać GF-002.** Braki źródłowe, nieustalone dwa Gradle roots i nieuruchomione testy pozostają otwartymi pozycjami odbioru.
### GF-002 — Factory Core i kontrakty
- Typowane modele domenowe, wersjonowanie schematów i migracje.
- Project/Game DNA/GDD, artefact references, content-addressed hashes.
- Tenant/project isolation i audyt.
- JSON Schema 2020-12 lub Protobuf; testy kompatybilności wstecznej.
- Zasada, że GDD jest dokumentem redakcyjnym, a Game DNA maszynowo walidowanym manifestem.

- Game IR pozostaje jedynym kanonicznym modelem projektu; rozszerzyć go o typowane encje ECS, sceny, komponenty, materiały, splaty, animacje, zdarzenia, narracyjne zmienne stanu, timeline, shot/camera tracks i manifesty eksportu.
- Dodać wersjonowane kontrakty `SceneManifest`, `NarrativeGraph`, `PerformanceManifest`, `CameraTimeline`, `AudioTrackManifest`, `ModelPackManifest` i `EngineCapabilityManifest`; zachować identyfikatory oraz semantykę w round-trip serializacji.
- Rejestr zasobów przechowuje hash kryptograficzny, źródło, licencję, zgodę, wersję, parametry i lineage; FNV-1a z projektu Aetheris może być wyłącznie szybkim kluczem/cache, nigdy zabezpieczeniem integralności.

- Rozszerzyć wersjonowane schematy współdzielone Android/Python o `ProjectManifest`, `ChapterScript`, `CharacterBible`, `AudioEventManifest`, `LegalConsentRecord`, `AgentJobState`, `AssetProvenance` i `TierProfile`; generować/utrzymywać typy z jednego źródła schematu, testować Kotlin↔Python round-trip i migracje.
- Tier profile (1–4) jest typowaną konfiguracją capabilities/budżetów/targetów: Tier 1–2 mogą wskazywać Godot/Filament, Tier 3–4 Unreal/remote GPU, ale profil nie oznacza dostępności ani licencji danego toolchainu.
- Manifest postaci i głosu oddziela dane fabularne od danych biometrycznych/wizerunkowych; zgody, zakres, cel, region, czas obowiązywania i wycofanie są osobnym rekordem z kontrolą dostępu.

- Rozszerzyć Game IR o typowane definicje `GameplayState`, `StateTransition`, `GameplayEvent`, `QuestDefinition`, `DialogueNode`, `InventoryDefinition`, `WeaponDefinition`, `DifficultyProfile`, `SaveSchema` i `TelemetryEventSchema`; wszystkie encje otrzymują stable ID, wersję, walidację referencji i migracje.
- Definicje broni, przeciwników, przedmiotów i interakcji przechowywać jako dane/komponenty, a nie hard-coded instrukcje switch/case. Fabryki obiektów mają być typed factories z rejestrem konstruktorów i capability validation; nie dopuszczać dowolnego reflection/eval.
- Save schema przechowuje wyłącznie stabilne identyfikatory i serializowalny stan progresji (np. quest ID, odblokowane zdolności, inventory, transform/checkpoint), a nie surowe instancje całego świata. Wersjonowanie i migracje muszą być jawne.

**Odbiór:** contract tests, migracje, deterministyczne round-trip serialization.

### GF-003 — Job Runtime i orkiestracja
- Trwała kolejka, scheduler, DAG executor, leases, heartbeats, outbox.
- Idempotencja, retry, pause/resume, cancellation, checkpoint/recovery i DLQ.
- Budżety czasu, tokenów, CPU/RAM/GPU i kosztu zewnętrznego.
- Symulacje awarii workera, opóźnień, duplikacji, reorder i utraty komunikatów.

- Dziennik transakcji Aetheris dla edycji sceny/undo-redo jest lokalnym mechanizmem edytora, a nie zamiennikiem durable queue, outbox, lease/fencing, checkpointów i recovery Factory Core.
- Operacje lokalne i Companion/Cloud Bridge używają idempotency key, wersji artefaktu, konflikt detection, retry z jitterem, checkpointu, cancellation i jawnego statusu offline/queued/running/failed/recovered.
- Symulować rozłączenie telefonu, restart workera, przerwanie transferu modelu/assetu, brak miejsca, duplikat joba, konflikt edycji i powrót sieci; nie wolno zgubić zaakceptowanych zmian.

- Produkcyjne grafy agentowe muszą używać trwałego checkpointera i magazynu stanu, nie przykładowego `MemorySaver`; przechowywać checkpoint przed/po kosztownym kroku, wersję grafu, idempotency key, budżet, region, stan approvals i referencje artefaktów.
- Operacje 3D, dubbing, SFX, bake i build mają bramkę HITL przed poniesieniem kosztu lub modyfikacją projektu; odmowa kończy gałąź bez uruchamiania downstream jobs. Wznowienie musi być możliwe po restarcie procesu.
- Generowanie 3D/audio może działać równolegle wyłącznie w niezależnych, limitowanych jobach; kontrolować concurrency, provider rate limits, retry budget, koszty, cancellation i cleanup osieroconych zasobów.
- Długie zadania mobilne nie mogą polegać na nieograniczonym Foreground Service; transfery i prace w tle mają trwałą kolejkę, resumable chunks, checksum, backoff i odzyskiwanie po timeout.

- Dla edycji przez agentów dodać patch journal i Rewind: każdy patch ma bazową rewizję, payload hash, autora/agent ID, zakres plików, walidację i odwracalny inverse patch. Cofnięcie nie może kasować cudzych późniejszych zmian; wykrywać konflikty i wymagać merge/approval.
- Zapisy stanu gry i postępu produkcji muszą być atomowe: snapshot + journal, checksum, fsync/transaction semantics właściwe dla storage, recovery po crashu i testy migracji. Operacje save/load są idempotentne i odporne na duplikaty.

**Odbiór:** testy crash/restart, exactly-once effect przy at-least-once delivery, brak utraty zaakceptowanych jobów.

### GF-004 — Agent OS A00–A61 i No-Code Agent Builder
- Agent manifests: rola, capability, tools, scopes, wersja, budżet, timeout, retries.
- Typed DAG editor/compiler, walidacja portów i typów, jawne limity pętli.
- Capability tokens związane z tenant/project/job/path/expiry.
- Pause/resume, approvals, wersjonowanie grafu, replay i inspekcja dowodów.
- Role agentów: Director, Planner, Research, Narrative, Systems, Code, Art, Audio, Engine, QA, Security, Repair i Release.
- Żaden agent nie może sam nadać sobie uprawnień, zatwierdzić publikacji ani ominąć policy engine.

- Włączyć role z materiałów Studio/Aetheris jako profile agentów w jednym Agent OS: Planner, SceneArchitect, ShaderEngineer, QaAuditor, Narrative & Flowchart, Camera/Cutscene, Dubbing/Lip-Sync, Audio/SFX, Asset, Export i Policy. Role nie tworzą osobnego orkiestratora ani niezależnego systemu uprawnień.
- Narzędzia agentów mają typowane schematy, allowlist, capability scopes, limity kontekstu/pamięci/kosztu, timeout, retry, idempotency key, audyt i approval gate. Zakaz `eval`, arbitralnych poleceń powłoki oraz automatycznego przyznawania uprawnień.
- MCP JSON-RPC 2.0 jest adapterem narzędziowym: walidacja request/response, limity wiadomości, błędy protokołu, izolacja stdout/stderr, timeouty, kontrola pochodzenia i brak sekretów w logach.

- Zastosować rozdział odpowiedzialności: LangGraph (lub równoważny typed state graph) zarządza stanem, checkpointami, routingiem i interrupt/HITL; CrewAI (lub adapter ról) może grupować specjalistów wewnątrz kontrolowanego węzła. Nie tworzyć dwóch konkurencyjnych schedulerów.
- Zdefiniować zespoły: Narrative/GDD & QTE; 3D/retopology; Character/Animation/Lip-Sync; Polish Dubbing; SFX/Music; Engine/Build; QA/Release/License. Każdy ma typed input/output, ograniczone narzędzia, region policy, koszt/timeout i raport dowodów.
- Agent nie może sam potwierdzić zgody na głos, licencji assetu, budżetu, eksportu ani destrukcyjnej zmiany sceny. Approval jest podpisanym zdarzeniem użytkownika przypisanym do wersji joba i payload hash.

- Agent coding ma działać w pętli plan → typed patch → static checks → unit/integration tests → engine validation → preview/playtest → evidence report. Model nie może oznaczyć zadania jako zakończonego na podstawie samego wygenerowania kodu.
- Wymusić architektoniczne polityki generowania: małe moduły, separację danych od logiki, dependency inversion, SOLID/Open-Closed, typed events, ograniczone zależności i testowalność. Agent wybiera wzorzec z katalogu zatwierdzonych rozwiązań i uzasadnia go; nie narzuca wzorca bez kontekstu.
- Dostęp do terminala/editor automation jest przez izolowane, typowane narzędzia z allowlist, ograniczeniem katalogu roboczego, timeoutem, limitem zasobów, audytem i approval dla operacji destrukcyjnych. Rewind/Git są mechanizmem odzyskiwania, nie substytutem testów.

**Odbiór:** contract, policy, concurrency, prompt-injection i adversarial tests.

### GF-005 — Research Lab, Reference & Ideation
- Baza gatunków, mechanik, referencyjnych gier, wzorców i źródeł.
- Batch ideation według theme, genre, mechanic, platform, perspective, art style i constraints.
- Warianty, mieszanie mechanik/gatunków, scoring i wybór.
- Research z cytowanymi źródłami, datą, confidence i prawami użycia.
- Eksport do GDD i Game DNA.

- Rozszerzyć research scoring o perspektywę kamery, styl artystyczny, sterowanie/game feel, docelową platformę, rozmiar zespołu, dostęp do kodu źródłowego, wymagania multiplayer i model dystrybucji. Brak danych wejściowych ma być jawnie oznaczony jako unknown, nie zgadywany.
- Katalogować AI Game Buildery według kategorii: web-native prototyping, natywne/hybrydowe IDE, spatial/world generation, 2D sprite/animation, mobile-first i engine-native agent. Wyniki porównania muszą zawierać datę weryfikacji i źródła.

**Odbiór:** odtwarzalne zestawy idei, traceability źródeł i testy zgodności ograniczeń.

### GF-006 — Story World & Narrative Runtime
- World Bible, geography, history, politics, culture, factions i world rules.
- Character Bible: identity, personality, memory, goals, relations, secrets, arc.
- Main/side/dynamic/emergent events, canon, timeline, consequences i player choices.
- Branching graph, ending resolver, QTE, timed decisions, investigations i playable characters.
- Deterministyczny silnik stanu; LLM może tworzyć tekst w granicach kanonu, ale nie jest źródłem prawdy o stanie gry.
- Reachability, dead-end, continuity, replay i localization validation.

- Rozszerzyć NarrativeGraph o duże DAG-i rozgałęzień, zmienne stanu, wybory jawne/ukryte, konsekwencje odroczone, warunki QTE i wiele zakończeń; wartości liczbowe z materiałów są przykładami referencyjnymi, nie twardym limitem ani kryterium ukończenia.
- Narrative Agent wykonuje reachability, wykrywanie ślepych uliczek, nieosiągalnych zakończeń, cykli, sprzeczności kanonu i regresji ścieżek; `UNKNOWN`/timeout nie jest PASS.

- Narracja jako kod: typed quest/dialogue graph z warunkami, zmiennymi, eventami, wymaganiami, nagrodami i konsekwencjami. Walidować reachability, brakujące referencje, cykle, softlocki, niewykonalne warunki i spójność kanonu.
- Questy i dialogi eksportować do adapterów silnika jako dane/asset definitions; nie generować bezpośrednio niekontrolowanych skryptów. Zmiany agenta muszą przejść diff, walidację i playtest ścieżek.

**Odbiór:** seed + event log daje ten sam state hash; wymagane zakończenia osiągalne; brak niezamierzonych soft-locków.

### GF-007 — Cinematic Interactive Drama Framework
- Flowchart fabuły, wybory, konsekwencje natychmiastowe i odroczone.
- Relacje i los postaci, przełączanie perspektyw, moral dilemmas.
- Camera Director, shot list, sequencer, environmental storytelling i cinematic replay.
- Performance manifest wiążący dialog, emocje, voice, facial/body animation.
- Adaptery do Sequencer/Timeline w silnikach, bez kopiowania zamkniętych rozwiązań.

- Włączyć neutralny workflow cinematic: shot list, wirtualna kamera, lens metadata, focus/depth-of-field, timeline, sequencer, montaż, continuity oraz eksport ścieżek kamery do docelowych formatów/adapters.
- Performance capture łączy timecode, voice/dialogue, body/face animation, emocje i retargeting przez wersjonowany `scene_perf_manifest`; mapowanie ARKit 52 blendshapes jest adapterem, nie wymogiem dla wszystkich rigów.
- QTE obsługuje profile wejścia (wieloprzyciskowe, pojedynczy przycisk, gest/tilt), accessibility, fail-forward i testy ścieżek; nie kopiować zamkniętych narzędzi ani danych Quantic Dream.

- Dodać cinematic production pipeline: Character Bible → performance manifest → voice/dialogue → phoneme/timecode alignment → face/body animation → retargeting → cutscene timeline → render/QA. Synchronizacja obejmuje klatki, timecode, sample rate, język i wersję postaci.
- QTE i sensoryczne sygnały mają profile dostępności: remap input, hold-instead-of-tap, regulacja intensywności haptyki, opcja wyłączenia, brak obowiązkowego gestu/żyroskopu; logika rozgrywki musi pozostać poprawna bez wibratora.
- Projekt referencyjny „Człowiek Roku / Cieszyn Noir” traktować jako vertical slice i fixture walidacyjny (4 akty/70 rozdziałów/>50 profili według źródła), a nie jako automatycznie zatwierdzoną treść ani limit produktu. Oddzielić szablon od prywatnych danych i zapewnić redakcję/zgody.

- Rozszerzyć reżyserię o timeline zdarzeń gameplay/cinematic, triggerowane sekwencje, shot/camera tracks i synchronizację z quest state. Project Avalanche i Narrative Pro z raportu są wyłącznie nazwami kandydatów/adapters do weryfikacji, nie wymaganymi zależnościami.
- Weryfikować przejście cinematic ↔ gameplay, pomijanie/przerywanie scen, save/load w checkpointach, lokalizację dialogów i synchronizację audio/animacji.

**Odbiór:** testy ścieżek, kamer, synchronizacji i continuity; demonstrator interaktywnego dramatu.

### GF-008 — AI Game Builder & Game Compiler
- Prompt → Game Spec → Game DNA → System Design → code/assets/world → playable project.
- Kanoniczny Game IR i kompilatory do obsługiwanych engine adapters.
- Generowanie projektu z szablonu, patch-based iteration i diff.
- Kompilacja tylko dla zadeklarowanych capability; brak udawanego eksportu.
- Reproducible project snapshots i możliwość odzyskania projektu.

- Game Builder Studio PRO jest mobilnym i desktopowym authoring experience nad Factory Core: Project Hub/Game Wizard, profile Indie/AA/AAA, no-code/hybrid authoring, Flowchart Editor, Scene Viewport, Agent Studio i Exporter.
- Pipeline: brief → GDD/Game DNA → kanoniczny Game IR → narrative/scene/audio/assets → walidacja → preview → QA → adapter eksportu. Zmiany są patch-based, wersjonowane i odwracalne.
- Profile Indie/AA/AAA wybierają jawne budżety zasobów, agentów, jakości i testów; nie deklarują produkcyjnego AAA bez rzeczywistego toolchainu, rendererów, audio, licencji i build farm.

- Game Builder Studio PRO dostarcza dashboard Tier 1–4, Project Hub, AI Director, narrative flowchart, asset/character creator, dubbing lab, cutscene sequencer, SFX/music lab, settings architect i build/deploy. Moduły są powierzchniami jednego produktu, współdzielą Game IR, policy, jobs i asset registry.
- Tier 1: proste 2D; Tier 2: mobilne 3D; Tier 3: narracyjne AA; Tier 4: interaktywny dramat AAA. Profile sterują silnikiem, asset budgets, jakością, audio, cutscenes, platformą i trybem compute; nie stanowią deklaracji jakości AAA.
- Szablon projektu referencyjnego jest fixture end-to-end: manifest GDD, rozdziały/akty, character bible, QTE, menu/settings, post-game/DLC, audio events i build profile. Wszystkie dane testowe muszą być jawnie oznaczone jako sample i posiadać prawa do użycia.

- Włączyć workflow „ApexForge” jako zestaw funkcji w istniejącym AI Game Builder: brief fabularny → GDD/Game DNA → quest/dialogue graph → gameplay systems → scene/world plan → asset requests → engine patches → build/preview → QA. Nie tworzyć oddzielnej aplikacji ani drugiego kompilatora.
- Dodać iteracyjny Vibe Coding z ograniczeniem do Game IR i patch-based changes. Każdy prompt jest wejściem do planowania; rezultat musi być kompilowalnym, testowalnym artefaktem. Live reload jest optymalizacją adaptera, a nie gwarantowanym zachowaniem każdego silnika.
- Definiować TTG jako pomiar od przyjęcia żądania do działającej, zweryfikowanej mechaniki w preview, z osobnymi etapami planowania, generowania, transferu, kompilacji, testów i uruchomienia. Raportować p50/p95/p99, cache-hit, błędy i koszt.

**Odbiór:** E2E od opisu do uruchamialnego prototypu w jednym wspieranym silniku.

### GF-009 — Engine Adapter Fabric
- Wspólny kontrakt: capabilities, validate_project, generate_project, import_assets, apply_scene_patch, run_tests, build.
- Godot jako pierwszy kompletny tor referencyjny do Android.
- Następnie Unity, Unreal, Cocos i Custom, każdy z osobnym toolchain i testami.
- Deklaracje wersji, targetów, formatów, headless support, narzędzi, wymagań sprzętowych i licencji.
- MCP/API adaptery do usług zewnętrznych (np. Ludo) tylko po sprawdzeniu dostępności i kontraktów.

- Aetheris Engine (Rust workspace: `aetheris-core`, `aetheris-render`, `aetheris-agent`, `aetheris-editor`) jest kandydatem na eksperymentalny adapter/backend, a nie nowym Factory Core ani konkurencyjnym Game IR.
- Kontrakt adaptera obejmuje capability discovery, walidację, import/export Game IR, scene patch, uruchomienie testów i build. Każdy silnik (Godot, Unity, Unreal, Aetheris i pozostałe) ma osobne wersjonowane narzędzia, licencje i contract suite.
- Integracje MCP/CLI/headless muszą wykonać rzeczywistą operację w izolowanym workspace i zwrócić artefakt/raport; nie wolno raportować sukcesu na podstawie samego wywołania adaptera.
- 3D Gaussian Splatting jest formatem/ścieżką prezentacji, a nie zamiennikiem geometrii kolizyjnej, NavMesh, rigów czy materiałów fizycznych. Renderer demonstracyjny nie jest pełnym PBR/ray-tracing AAA.

- Godot Android Library/embedding jest lokalnym torem Tier 1–2; Google Filament to lekki podgląd PBR glTF 2.0, nie silnik gry; Unreal Engine jest ciężkim torem Tier 3–4 wykonywanym na BYOL/remote GPU. Adapter musi ujawniać rozróżnienie preview/runtime/build.
- Adapter Unreal MCP/HTTP i Blender MCP działają przez localhost lub uwierzytelniony, izolowany tunel; domyślnie brak publicznego bindu. Weryfikować dostępność narzędzi dla dokładnej wersji UE, trybu headless, testów PIE i wejścia gracza; brak funkcji zwraca typed unsupported, nie PASS.
- Pipeline 3D: generator → walidacja → retopology/cleanup → UV → PBR textures → LOD/collision → OpenUSD jako authoring/exchange → glTF 2.0/GLB jako mobile preview. Quadify/QuadRemesher i dostawcy generatorów są opcjonalnymi adapterami, nie wymaganymi zależnościami.

- Dodać Engine Adapter capabilities dla hot reload/live coding, editor scripting, headless build, source export, debugger, profiler, asset import i save APIs. Adapter ma zwracać typed `UNSUPPORTED`/`FAILED`, nigdy fikcyjny sukces.
- Unreal Engine 5 jest jednym z targetów Tier 3–4 przez legalny BYOL/editor/runner. Automatyzacja edytora (Blueprint, Behavior Trees, Sequencer, Narrative Pro lub alternatywy) musi korzystać z oficjalnych API/pluginów, ograniczonego RPC/MCP lub skryptów zatwierdzonych dla konkretnej wersji; zakaz surowego T3D injection/niekontrolowanego wstrzykiwania tekstu.
- World Labs/Marble Gaussian Splats mogą być importowanym formatem środowiska/preview, ale wymagane są walidacja skali, kolizji, nawigacji, streaming i konwersja do siatek tam, gdzie gra wymaga interakcji. Splaty nie zastępują colliderów/NavMesh.

**Odbiór:** contract suite per adapter, brak fałszywego PASS dla nieobsługiwanej capability.

### GF-010 — Asset Factory 2D
- Concept → Reference → Generation → Variation → Selection → Editing → Optimization → Metadata → Validation → Import.
- Concept art, postacie, środowiska, props, pojazdy, bronie, UI, ikony, sprites, tła, tekstury, materiały, VFX i grafiki promocyjne.
- Batch jobs, wersje, porównania, selekcja, edycja i lineage.
- Asset manifest z licencją, providerem, modelem, prompt revision, checksum i prawami komercyjnymi.

- Asset requests uwzględniają tier, target resolution, format, provenance, provider/model revision, koszt maksymalny, licencję komercyjną/terytorialną, moderation i human review; batch generation ma jawny limit prób i kosztu odrzuconych wariantów.

- Dla sprite sheetów 2D dodać temporal consistency checks: stały rozmiar klatek, pivot/anchor, silhouette, palette/style profile, kierunek ruchu, frame ordering i metadata manifest. Generowanie klatek musi wykrywać dryf postaci i niespójne klatki; Makko AI pozostaje opcjonalnym adapterem do sprawdzenia.

**Odbiór:** importowalne assety z metadanymi i walidacją formatu/licencji.

### GF-011 — 3D Asset Factory
- Text/image/multi-view/concept → mesh → segmentation → retopology → UV → textures/PBR → rigging → animation.
- LOD0–LOD3, collision, polygon/texture/material/draw-call budgets.
- Quality/performance checks i eksport GLB, FBX, OBJ, USD oraz adaptery silników.
- Round-trip test: materiały, UV, tekstury, animacje, kolizje i transformacje.
- Confidence/quality metrics; nie obiecywać geometrii bez ground truth.

- Rozszerzyć pipeline o glTF 2.0/GLB, OpenUSD i formaty wymiany silników; kontrolować PBR metallic-roughness, ORM (R=AO, G=Roughness, B=Metallic), UV, rig, blendshapes, LOD, collision i VRAM.
- Historyczne budżety tekstur/VRAM cytowane w źródłach są profilami referencyjnymi, nie współczesnymi limitami sprzętowymi; obowiązują pomiary na targetach i konfigurowalne budżety.

- Walidacja mesh przed importem: non-manifold, normals, topology, UV overlap, texel density, material slots, triangle/vertex budget, skeleton/weights, blendshape compatibility, LOD chain, collision proxy i rozmiar tekstur. Retopology nie może bezwarunkowo ufać deklarowanemu procentowi quadów dostawcy.
- Wspólny przepływ authoring OpenUSD oraz mobilny preview glTF/GLB z kompresją; round-trip zachowuje transformacje, materiały, tekstury, rig, animacje i metadane. Filament nie kompiluje shaderów dowolnego dostawcy w runtime; materiały są prekompilowane i wersjonowane.

- World generation z tekstu/obrazu/wideo wymaga pipeline depth/camera/geometry → mesh cleanup → topology/normals/UV/materials → LOD/collision/NavMesh → import. Gaussian Splats zachować jako osobny typ assetu; nie oznaczać ich jako gotowej geometrii kolizyjnej.
- Retopology i asset generation muszą zachować provenance, licencję, źródłowe obrazy i prawa do materiału. Automatyczny wynik wymaga walidacji geometrii i budżetów platformy.

**Odbiór:** referencyjne assety, raporty metryk, testy importu/eksportu i profili Android/PC.

### GF-012 — World & Environment Production
- Terrain/biome/vegetation/water/atmosphere/lighting pipelines.
- Geospatial/DEM/photogrammetry/point-cloud import z proweniencją i kontrolą licencji.
- Open-world partitioning, LOD/HLOD, streaming clusters, collision budgets.
- Historical reconstruction i Sci-Fi procedural environments jako rozszerzenia.
- Confidence maps i walidacja wobec ground truth.

- Scene Viewport i pipeline środowiskowy obsługują hierarchię scen, inspektor, kamerę, oświetlenie fotometryczne, materiały PBR, streaming i profile jakości; splaty 3DGS pozostają osobnym typem zasobu z własną walidacją.

- Filament viewport: osobny render surface i lifecycle; obsługa PBR glTF, HDR/wide-gamut tylko po capability detection, offline compiled materials, scene selection, inspector i budżety GPU. Render loop nie może blokować Compose/UI.

- Generowanie przestrzeni (w tym Marble lub równoważne World Models) traktować jako opcjonalny upstream environment provider. Wymagać manifestu world cells, bounds, scale, coordinate system, streaming chunks, collision/navigation representation i testów ciągłości przestrzennej.

**Odbiór:** powtarzalne sceny testowe, raport błędu rekonstrukcji i budżetów.

### GF-013 — Audio, Voice, Dubbing & Localization
- Music, soundtrack, ambient, SFX, footsteps, UI/cinematic sounds.
- TTS, voice generation, dubbing, lip-sync, dialogue timing i multilingual tracks.
- Provider routing według capability, licencji, consent, kosztu i latency.
- Audio timeline i synchronizacja z animacją/cutscenką.
- Prawa do głosu, zgody aktorów, voice-cloning policy i provenance.

- Studio dostarcza SFX/Audio Studio, niskolatencyjny preview, miks/dialogue buses, routing zdarzeń do middleware i ścieżki lokalizacji.
- Dubbing/Lip-Sync wiąże dialog, timecode, phoneme timing, akcent, voice track i facial blendshapes; consent, prawa do głosu i provenance są obowiązkowe.

- Polish TTS normalization konwertuje liczebniki, kwoty, daty, skróty i adresy do jawnej postaci wymowy; zachowuje oryginalny tekst i zapisuje normalized text jako osobny, wersjonowany artefakt. Testy obejmują odmianę, waluty, daty, skróty, interpunkcję i liczby graniczne.
- Dubbing pipeline: skrypt → normalizacja PL → provider TTS → kontrola długości/intonacji → WAV → alignment/timecode → Audio2Face lub inny adapter lip-sync → eksport ścieżki. TTS/voice cloning wymaga ważnej, zakresowej zgody; zgoda wycofana blokuje nowe generacje i uruchamia politykę retencji/usunięcia.
- Routing TTS: provider cloud vs lokalne Chatterbox/Qwen3-TTS wybierany po licencji, języku, jakości, latency, RAM/VRAM, prywatności i koszcie. XTTS-v2/CPML i inne niekomercyjne modele są blokowane w komercyjnych buildach, chyba że udokumentowana licencja właściwa dla konkretnej wersji stanowi inaczej.
- SFX/music: adaptery Stable Audio, Wwise, FMOD, MetaSounds i Steam Audio; obsługiwać SoundBank, RTPC, HRTF/binaural, occlusion/portals oraz procedural DSP. Dostawca wycofywany/nieobsługiwany musi zostać odłączony przed terminem, po weryfikacji oficjalnego statusu API.

- Dubbing/lip-sync: dialog line IDs ↔ speaker/voice ID ↔ locale ↔ audio take ↔ phoneme/viseme timing ↔ facial animation track. Przechowywać sample rate, timebase, duration, loudness i wersję głosu; testować A/V sync i brak driftu.
- ElevenLabs lub inny TTS/voice provider jest opcjonalnym adapterem. Wymagać jawnej zgody na klonowanie/odtworzenie głosu, praw do nagrania, purpose/territory/duration, revocation i audytu; brak zgody blokuje generację głosu podobnego do konkretnej osoby.

**Odbiór:** synchronizacja timecode, poprawne licencje/zgody i testy jakości audio.

### GF-014 — AI Model Factory & Hugging Face Hub
- Cloud providers, OpenAI-compatible endpoints, generative media providers i local models.
- Model registry: architecture, quantization, size, context, RAM/VRAM, checksum, license, source, version, compatibility.
- Search → Model Card → Files → Compatibility → License → Quantization → Download → Verify → Import → Register → Activate.
- Resume, checksum, quarantine, deactivate/delete, storage quotas.
- GGUF dla kompatybilnych modeli językowych; nie traktować GGUF jako uniwersalnego formatu image/video/audio.
- Provider router: policy/licensing/privacy/capability/quality przed cost/latency; circuit breaker i fallback.

- Local model runtime (np. llama.cpp/LiteRT-LM) i remote providers są wybierane przez capability router według RAM/VRAM, ABI, platformy, licencji, prywatności, jakości i budżetu; konkretne modele/kwantyzacje z PDF są przykładami, nie domyślną gwarancją wsparcia.
- Pakiety wag modeli są oddzielone od wykonywalnych bibliotek natywnych; GGUF/ONNX i inne pliki modeli traktować jako niezaufane wejście, z checksum, limitami, kwarantanną i walidacją.

- Model/provider registry przechowuje exact model revision, weights hash, license text/version, commercial/territorial constraints, voice/face restrictions, data residency, provider terms, price timestamp i allowed purposes. Nie wystarcza sama nazwa modelu ani etykieta „open source”.
- Region policy jest wykonywana przed pobraniem i generowaniem; przykładowe blokady modeli (np. Hunyuan3D) z dokumentu traktować jako źródłową propozycję do potwierdzenia aktualną licencją i warunkami dostawcy, nie jako globalną prawdę zakodowaną na stałe.

- Model router porównuje modele chmurowe i lokalne według zadania (reasoning/code/vision/audio), jakości na wewnętrznym benchmarku, latencji, RAM/VRAM, poboru energii, prywatności, licencji, kosztu i dostępności. Preferować lokalny backend dla danych poufnych, jeśli model spełnia próg jakości.
- Lokalne modele coder (np. rodziny Qwen Coder wskazane w raporcie) są kandydatami do kwalifikacji, nie zatwierdzonymi zwycięzcami. Przypiąć dokładną rewizję, hash wag, kwantyzację, licencję kodu/wag/danych i testy na docelowym sprzęcie.
- Router musi mieć fallback, circuit breaker, limity kosztu i tokenów, timeout, cache, cancellation i jawne ostrzeżenie o przesyłaniu danych do chmury. Nie deklarować „unlimited local” bez pomiaru zasobów.

**Odbiór:** testy integralności, licencji, routingu, timeoutów i awarii providerów.

### GF-015 — Game Knowledge Hub & Git Workspace
- Knowledge: public docs, engine docs, API references, patterns, optimization, platform rules i project knowledge.
- Source tracking, evidence, tags, notes, confidence, version i project links.
- Git snapshots, commits, patch/diff, PR, issue, release tags i synchronizacja.
- Generated code/assets zawsze powiązane z wejściem, modelem/providerem i wersją.
- Nie wykonywać force-push ani automatycznego merge do chronionej gałęzi bez polityki.

- Knowledge Base dla wzorców narracyjnych/cinematic/engine przechowuje źródło, datę, wersję, confidence, licencję i zakres praw. Dane o Quantic Dream służą wyłącznie jako udokumentowane wzorce funkcjonalne; nie kopiować zamkniętego kodu, narzędzi, assetów ani danych aktorów.
- Wersjonowane pipeline templates dla Unity/Unreal/Godot, Interchange/OpenUSD/glTF i audio middleware wymagają pinowania wersji oraz weryfikacji licencji i zgodności przy każdym buildzie.

- Zarejestrować źródła techniczne i operacyjne dostawców z datą pozyskania, wersją API, URL, warunkami, licencją i confidence. Cenniki 3D/TTS/SFX/GPU z PDF są szacunkami z IV kw. 2026, nie cenami aktualnymi ani gwarantowanymi.

- Git workspace obsługuje checkpointy agentów, branchless patch stack lub krótkotrwałe rewizje, diff, revert i conflict-aware rewind. Współbieżne zmiany nie mogą być cofane przez reset całego repozytorium; każda operacja ma zakres i bazowy commit.
- Rejestr dostawców AI Game Builder przechowuje oficjalny URL, wersję/API, datę sprawdzenia, pricing snapshot, limity, komercyjne prawa do outputu, input retention/training policy, export format i wyniki testu adaptera.

**Odbiór:** odtworzenie projektu ze snapshotu, audyt proweniencji i testy konfliktów synchronizacji.

### GF-016 — Film & Animation Production Studio
- Taksonomia produkcji: film fabularny, serial, dokument, dziecięce/familijne, animacja 2D/3D, stop-motion, hybryda, interaktywne i immersyjne.
- Wieloosiowa klasyfikacja gatunków, odbiorców, formatu, techniki, stylu i ratingu; gatunek nie jest kategorią wiekową.
- Production planning: producent, reżyseria, scenariusz, casting, lokacje, DoP/camera, DIT/data wrangling, lighting/grip, scenografia, kostium, make-up, aktorzy, stunt, dźwięk, montaż, VFX, color, mastering i dystrybucja.
- Role/crew, call sheets, shooting schedule, shot lists, budgets, breakdowns, continuity, asset tracking i approvals.
- Dziecięce treści: workflow age-appropriate i review bezpieczeństwa treści; klasyfikacja produkcyjna nie zastępuje wymogów prawnych.

- Dla sekwencji filmowych i gier zachować oddzielne modele czasu: timeline liniowy dla filmu i warunkowy graf dla gameplay. Udostępnić wspólne stable IDs dla postaci, scen, props i źródeł mediów, bez utożsamiania eksportu filmu z grywalnym buildem.

**Odbiór:** demonstrator planu produkcyjnego filmu/odcinka z rolami, harmonogramem, budżetem i continuity report.

### GF-017 — Virtual Production & Performance Capture
- Virtual camera, previs, techvis, scout, stage plan i LED volume workflows.
- Motion/performance capture: body, face, voice, retargeting i calibration.
- Timecode, genlock/sync, camera tracking, lens metadata, color pipeline i asset handoff.
- Integracja z Unreal/Unity i formatami wymiany.
- Consent, rights, actor data security i retention.

- Rozszerzyć capture o wspólny timecode dla obrazu, dźwięku, body/face, kalibrację, cleanup, retargeting i mapowanie blendshapes; dane aktorów mają consent, role-based access, retencję i audit trail.

- Performance capture i dubbing wymagają mapowania aktor/postać, take, timecode, audio sample clock, facial/body rig, retarget profile i consent reference. Każdy take ma provenance i status review.

**Odbiór:** testowy pipeline od capture/recording do zsynchronizowanej sceny silnika.

### GF-018 — Cinematic Postproduction & Delivery
- Editorial timeline, conform, compositing, VFX, color grading, sound design/mix, subtitles, dubbing, mastering.
- Wersjonowanie cutów, review comments, approvals, media relinking i proxy/original workflow.
- Interchange formats i kontrola metadanych/timecode.
- Różne targety: cutscene realtime, pre-rendered cinematic, film/serial i social promo.

- Timeline i sekwencer wspierają wersjonowanie cutów, shot/camera tracks, audio/dialogue, napisy, dubbing, review i eksport metadanych/timecode do docelowego pipeline.

- Postprodukcja musi zachować synchronizację obrazu, dialogu, fonemów/visemów, animacji i napisów po zmianie frame rate, sample rate lub locale. Dodaj walidator driftu oraz raport rozbieżności dla każdej ścieżki.

**Odbiór:** kompletna próbna sekwencja z obrazem, dźwiękiem, napisami, metadanymi i raportem QC.

### GF-019 — Monstrum Game Theory & Simulation Adapter
- Włączyć jako ograniczony moduł badawczy: skończone, jawne, dwuosobowe, naprzemienne, deterministyczne gry o sumie zerowej z pełną informacją.
- Alpha-beta, MCTS UCT z seedem i limitami, oraz racjonalne sprawdzanie równowag 2×2.
- Walidacja grafu: cykle, współdzielone/w nieosiągalne węzły, krawędzie, wypłaty, limity rozmiaru/głębokości.
- MCTS jest heurystyczny i nie gwarantuje optimum. Rozwiązanie 2×2 nie jest solverem ogólnych gier wieloosobowych ani wielkich macierzy.
- Moduł nie ma uprawnień do uruchamiania kodu, autoryzacji ani modyfikacji produkcyjnych danych gry.

**Odbiór:** testy domenowe i property-based; integracja z Game Systems tylko przez jawny, ograniczony kontrakt.

### GF-020 — QA, Synthetic Playtest & Self-Healing
- Static analysis, code/asset validation, dependency/security/license checks.
- Gameplay bots, seeded simulation, soak/load, crash, memory/CPU/GPU, frame pacing i thermal.
- Narrative consistency, continuity, localization, accessibility i device testing.
- Self-healing tworzy patch w izolowanym workspace, generuje test reprodukujący błąd i uruchamia pełną regresję.
- Ograniczona liczba prób; rollback do znanego artefaktu; brak samodzielnego merge/publish.

- Dodać testy round-trip Game IR, ECS determinism, transaction recovery, RQL parser/fuzz, MCP JSON-RPC, DAG reachability, QTE paths, cinematic continuity, audio/lip-sync timing, PBR/ORM validation i rzeczywistego eksportu silnika.
- Renderer/engine testy obejmują budżety frame time/RAM/VRAM, device loss, shader compile, awarie GPU, deterministyczne seedy i fault injection; symulacje muszą mieć twarde asercje i raporty.

- Android QA: testy na emulatorach/urządzeniach 16 KB, ELF LOAD alignment wszystkich bibliotek własnych i vendorowych, APK/AAB alignment, install/upgrade/rollback, JNI lifecycle, FGS timeout, WorkManager resume i ograniczenia sieci/baterii.
- Agent graph QA: checkpoint/restart, interrupted HITL, approval rejection, duplicate event, parallel provider failure, partial asset output, retry exhaustion, budget exhaustion i graph version migration. Weryfikować brak ponownego naliczenia kosztu po replay.
- Media QA: mesh/UV/LOD/PBR, lip-sync/timecode, polski TTS normalization, audio peak/loudness/clipping, HRTF fallback, haptics unsupported, accessibility settings i synchronizacja cutscene.
- Performance: 60 FPS / 16,66 ms jest targetem wyłącznie dla zdefiniowanego profilu i urządzenia; mierzyć median/p95/p99 frame time, 1% low, CPU/GPU, RAM/VRAM, termikę i energię. Nie przyjmować pojedynczego średniego FPS jako dowodu.
- Koszt E2E raportować jako rzeczywisty koszt per job/asset/minuta audio/GPU-hour wraz z próbami, odrzutami, storage, LLM tokens, podatkami i opłatami licencyjnymi; kalkulacje źródłowe nie są kryterium PASS.

- Benchmark suite modeli i agentów: zadania z rzeczywistych zmian w repozytorium, kompilacji, naprawy błędów, generowania mechaniki, refaktoryzacji i testów. Mierzyć pass rate, regresje, halucynowane API, security findings, TTG, tokeny, koszt, p50/p95/p99 i zużycie pamięci. HumanEval/GPQA z raportu nie zastępują benchmarku zadań Game Factory.
- Benchmark dostawców i modeli musi mieć stały dataset, seed, wersję promptów/toolchain, hardware profile, liczbę prób, confidence intervals i surowe logi z redakcją sekretów. Raportowane w PDF wartości HumanEval, GPQA, hallucination rate i kosztów są UNVERIFIED; nie używać ich do automatycznego routingu.
- Testy gameplay obejmują object pooling i lifecycle, event-driven Observer zamiast niepotrzebnego per-frame polling, state machines dla stanów postaci, typed factories dla obiektów, Memento/save migration i deterministic replay. Wzorce są dobierane według profilu silnika i mierzone pod kątem GC, frame time, pamięci i złożoności.
- Dynamic difficulty/telemetry: zbierać tylko zatwierdzone, minimalne zdarzenia (zone completion time, accuracy, deaths/failure causes, resource usage) z pseudonimizacją i opt-out; tuning przeciwników działa w kontrolowanych granicach, z fairness/accessibility checks, replay i możliwością wyłączenia. Bez telemetry nie zmieniać trudności w sposób nieprzewidywalny.
- Dodać symulacje TTG dla web hot-reload i native compile, z kontrolą opóźnień, awarii kompilatora, transferu, cache i restartów; nie przyjmować czasów z raportu jako SLA.

**Odbiór:** raporty z dowodami, brak regresji w holdout suite, replay i fault-injection tests.

### GF-021 — Security, IP, Consent & Governance
- RBAC/ABAC, least privilege, tenant/project isolation, secret manager, backend-only provider keys.
- Asset/model/code provenance, source/license registry, SBOM/AIBOM i generated-content metadata.
- Prompt injection, SSRF, command injection, path traversal, zip bomb, symlink, TOCTOU, race conditions i egress controls.
- Consent i prawa do wizerunku/głosu/performance capture; PII minimization i retention.
- Approval gates dla uploadu zewnętrznego, kosztów, licencji niepewnych, merge i publikacji.
- Nie deklarować „100% bezpieczne komercyjnie”; raportować ryzyko, źródła i status praw.

- Dla RQL/MCP/agent tools: parser bez eval, schema validation, limity wejść/wyjść, allowlist, sandbox, scopes, egress policy, redakcja logów, secret scanning i testy prompt injection/command injection/path traversal/zip bomb/TOCTOU/race.
- Dla materiałów Quantic Dream i performance capture: tylko legalnie dostępne informacje i własne/udostępnione za zgodą dane; prawa do wizerunku/głosu, consent, retencja, dostęp i audyt muszą być jawne.

- Schemat `LegalConsentRecord` musi obejmować osobę/podmiot udzielający zgody, osobę/voice identity, cel, zakres (clone/TTS/training/distribution), terytorium, kanały, okres, dowód, wersję formularza, timestamp, status wycofania i retencję; szyfrowanie i RBAC. Brak zgody lub niejednoznaczność = blokada.
- Przed użyciem generatora sprawdzić licencję konkretnej wersji/modelu, commercial use, output rights, region bans, attribution, watermarking, training/data rights i sublicensing. Region/plan może się zmieniać; policy engine ma wersjonowane reguły i testy.
- UE/UK/region-specific policy blokuje generację/eksport naruszający licencje lub warunki; blokada nie może opierać się wyłącznie na nazwie dostawcy. Zachować powód decyzji i źródło warunku.
- MCP: localhost-only default, token scopes, allowlisted toolsets, request size/time limits, schema validation, no arbitrary filesystem/command access, approval before destructive scene mutation, audit logs with secret/PII redaction.
- Weryfikować wymogi AI Act, oznaczanie treści syntetycznych, C2PA/watermarking, privacy i Google Play na podstawie oficjalnych tekstów i dat; PDF nie jest samodzielnym źródłem wiążącej interpretacji prawa.

- IP/data governance dla zewnętrznych builderów: rozróżniać prawa do inputów, outputów, modeli, promptów, kodu i assetów; rejestrować warunki komercyjne, retencję, trening na danych, sublicencje, terytorium i procedurę usunięcia. Poufne GDD/kod/asset nie mogą trafiać do providera bez jawnej polityki i zgody.
- Ochrona przed slopware/manipulacją recenzjami: zakaz generowania fałszywych ocen, recenzji, kont i engagement; pipeline release ma przechowywać prawdziwe provenance i disclosures wymagane przez platformę.
- Editor automation i build scripts: walidować ścieżki, argumenty, typy i rozmiary; zakaz shell interpolation z promptów; sandboxować procesy i blokować SSRF/path traversal/zip bombs/symlink attacks. T3D injection i dowolne komendy edytora są zabronione bez parsera/allowlist.

**Odbiór:** negative tests, secret scans, license gate tests, tenant isolation i audit evidence.

### GF-022 — Android Control Center & Web Workspace
- Android natywny jako centrum dowodzenia Factory API, Agent Runtime, Project Workspace, Cloud Workers, Model Registry i Build Farm.
- Project dashboard, War Room, approvals, graph editor, scene/asset inspector, logs, traces, QA i artifact downloads.
- Offline-first: lokalna baza, kolejka poleceń, synchronizacja, konflikty i resumable uploads.
- On-device inference tylko po resource lease; thermal/memory/Doze/lifecycle constraints.
- Ciężkie 3D, wideo i buildy kierowane do workerów; DeX/tablet/desktop layouts.
- Web workspace jako pełna powierzchnia produkcyjna.

- Włączyć Game Builder Studio PRO jako modularną aplikację Android (Project Hub, Agent Studio, Flowchart Editor, Cinematic Studio, Dubbing/Lip-Sync, SFX/Audio, Scene Viewport, Exporter, Policy & Safety, Knowledge Base) korzystającą ze wspólnych kontraktów Factory Core.
- Warstwa natywna C/C++: kontrola 16 KB ELF/ZIP alignment, dynamicznego page size, ABI, JNI lifetime/threading i bezpiecznego ładowania modeli; NDK/AGP/SDK dobierać jako przetestowany zestaw, nie kopiować bezwarunkowo numerów wersji z PDF.
- Stany UI Idle/Loading/Success/Empty/Error, trwały autosave, offline-first, wznowienie pobrań przez WorkManager/UIDT, obsługa braku miejsca/RAM, thermal throttling i conflict resolution.

- Kanoniczna aplikacja modułowa: `app`, `core-designsystem`, `core-model`, `core-network`, `core-database`, `core-rendering`, `core-audio`, `core-haptics`, `core-godot-embed`, `feature-*`, `native`; mapować do istniejącego Android repo i nie skopiować drzewa przykładowego 1:1.
- Room przechowuje projekty, rewizje, job queue, checkpointy, asset metadata, approvals i sync cursor. DAO transakcyjne, schema migrations, WAL, crash recovery i encrypted fields; pliki ciężkie poza bazą, content-addressed z checksum.
- UI Compose obejmuje dashboard/tier selector, AI Director, narrative flowchart, asset3D/character creator, dubbing lab, cutscene sequencer, SFX/music, settings/accessibility i build/deploy. Każda funkcja ma Idle/Loading/Success/Empty/Error, cancel/retry, empty/error state i dostępność.
- Filament i Godot embedding są capability-gated; natywny C++/JNI ma RAII, RegisterNatives, jawny ownership/lifetime/thread affinity i testy race/crash. Nie dołączać równolegle pełnego Unreal runtime do APK.
- Haptics: VibrationEffect/Composition/waveform z capability detection i fallback; brak urządzenia, brak amplitude control lub brak wspieranych primitives nie może crashować ani blokować gry. Intensywność i możliwość wyłączenia są ustawieniami dostępności.
- Android build stack (AGP/Kotlin/Compose/NDK/Filament/Godot) pinować jako kompatybilny zestaw w version catalog po odtworzeniu builda; wersje z PDF są propozycją, nie prawdą do bezrefleksyjnego skopiowania.
- 16 KB: NDK r28+ preferowany, audyt wszystkich .so i ELF alignment; starszy toolchain tylko z jawnie sprawdzonymi flagami linkera. Test na systemie 16 KB, nie tylko grep logów.
- Foreground Services: implementować właściwe onTimeout dla używanego API i typów; prace długotrwałe przenieść do WorkManager/UIDT zgodnie z bieżącą dokumentacją Android. Nie zakładać, że dowolny job WorkManager może działać bez limitu.

**Odbiór:** testy offline/reconnect, lifecycle, conflict resolution, thermal/memory simulation i accessibility.

### GF-023 — Cloud Workers & Build Farm
- Engine-specific isolated workers, quotas, queue, cancellation, cleanup i network egress policy.
- Toolchain lock, source SHA, plugin/SDK versions, build manifest, reproducible build.
- BYOL/license binding i audyt legalności hostowanych buildów.
- Cache, retry, idempotency, artifact store, signing integration i cost estimates.
- Android APK/AAB, Web, Windows, Linux i inne platformy tylko dla adapterów z potwierdzonym wsparciem.

- Ciężkie zadania (np. zaawansowane facial animation, bake oświetlenia, duże buildy) kierować przez Companion Bridge/Cloud Worker; telefon pozostaje lokalnym centrum sterowania, a routing uwzględnia capability, licencję, koszt, prywatność i dostępność.
- Eksportery korzystają z kontraktowych paczek OpenUSD/glTF/Interchange i pinned toolchains; BYOL i izolowane workery nie mogą przechowywać długowiecznych sekretów w logach ani artefaktach.

- Remote GPU orchestrator przyjmuje typed job manifest: tier, region, provider, GPU capability, max cost, timeout, data sensitivity, artifact destinations i approval reference; worker jest ephemeral, izolowany i odtwarzalny.
- Build UE headless UAT/Android ASTC i bake zasobów uruchamiać na BYOL runnerze z kontrolą licencji; upload/download ma chunking, checksum, retry, quota, cancellation i provenance. Nie zakładać, że aplikacja Android może lokalnie zbudować pełny projekt UE AAA.
- Kosztorys przed uruchomieniem pokazuje widełki i założenia; po wykonaniu raportuje faktyczny koszt. Wymaga potwierdzenia użytkownika po przekroczeniu progu i ponownej akceptacji po zmianie zakresu.

- Remote Unreal/engine workers: typed build job z engine version, plugin manifest, project revision, target platform, hardware class, max cost, timeout, cache key i artifact checksums. BYOL i izolacja tenantów są obowiązkowe; brak licencji/toolchain kończy job jako BLOCKED/UNSUPPORTED, nie SUCCEEDED.
- Porównywać całkowity koszt chmury z lokalnym compute: amortyzacja sprzętu, energia, chłodzenie, aktualizacje, awarie, czas dewelopera, API, transfer i storage. ROI (np. „zwrot po 4 miesiącach”) nie jest faktem bez danych konkretnego profilu i okresu.

**Odbiór:** build rzeczywistego projektu, instalacja/test urządzenia, worker fault tests i provenance artefaktu.

### GF-024 — Release, Store Compliance & Final APK/AAB **OSTATNI ETAP**
- Pełny pipeline: Validate → Generate → Compile → Test → Package → Sign → Artifact.
- Realny plik APK/AAB, checksum, podpis, SBOM/AIBOM, source SHA i raporty.
- Install/update/uninstall/rollback, staged rollout, canary i release health gates.
- Sekrety podpisywania poza repozytorium i logami.
- APK/AAB dopiero po ukończeniu wymaganych etapów i bramek.

- Finalny APK/AAB oraz produkcyjne paczki eksportowe przechodzą testy 16 KB, podpisy, SBOM, licencje, model/asset provenance, instalację/aktualizację/rollback i test offline.

- Końcowa bramka: 16 KB compatibility wszystkich natywnych zależności, FGS timeout tests, target SDK/permissions, Data Safety/privacy, consent, licencje modeli/assetów/audio, C2PA/watermarking gdy wymagane, SBOM, podpis, install/upgrade/rollback i test offline.
- Dla aplikacji i eksportowanych gier osobno generować release attestations; sukces builda nie oznacza automatycznie zaliczenia QA, licencji ani publikacji w sklepie.

- Release gates dla gier generowanych przez AI obejmują provenance/attribution, prawa do kodu/assetów/głosów, polityki treści, disclosure AI tam, gdzie wymagane, autentyczność telemetrii i zakaz sztucznych recenzji/engagement.
- Finalny build Unreal/Unity/Godot musi mieć dowód otwarcia w docelowym edytorze, kompilacji, uruchomienia, save/load, offline smoke test, podpis, SBOM, licencje i raport QA. Eksport plików źródłowych bez zbudowanej gry nie jest ukończonym wydaniem.

**Odbiór:** odtwarzalny podpisany artefakt, potwierdzona instalacja/aktualizacja i sprawdzony rollback.

## 5. Integracja z innymi repozytoriami

Repozytoria pozostają niezależnymi projektami z własnymi roadmapami i licencjami. AI GAME FACTORY korzysta z nich przez wersjonowane adaptery/API, a nie przez kopiowanie całych kodów:
- `ai-game-builder` / AETHER-FORGE — kandydat na zewnętrzną warstwę orkiestracji/engine fabric; integracja dopiero po audycie kontraktów.
- `Omega-Studio` — osobne IDE/runtime; może dostarczać narzędzia deweloperskie i Android execution, ale nie jest automatycznie częścią Factory.
- `OMEGA-MCP-Server`, `GameDev-MCP-Server`, Unity/Godot/Unreal MCP — transport/adapters, nie Factory Core.
- Knowledge & Projects, OCAF, Omnitemporal Memory i inne repozytoria — integracja przez jawne adaptery i zakresy uprawnień.

Nie scalać roadmap różnych repozytoriów i nie zmieniać ich kodu bez osobnego zadania.

## 6. Dodatkowe wymagania z regulaminu Picsart WAN 3.0 Game Worlds Challenge

Regulamin zapisany w MHT dotyczy konkretnego konkursu z okresem zgłoszeń 19.11.2026–02.12.2026 UTC, który jest już zakończony względem daty niniejszego audytu. Nie jest to aktywne zadanie konkursowe ani ogólna licencja Picsart.

Wnioski produktowe:
- w media pipeline przechowywać provider, model/version, primary-generation tool, timestamp i lineage;
- rozdzielać prawa autorskie twórcy od licencji udzielanych platformie/konkursowi;
- przed wysłaniem prac do konkursu lub zewnętrznej platformy pokazywać zakres licencji: terytorium, czas, sublicencja, modyfikacje, użycie promocyjne i wynagrodzenie;
- walidować oryginalność, third-party IP, prawa do wizerunku/głosu i zgodność content policy;
- przechowywać kopię regulaminu z datą, źródłem i checksum;
- nie zakładać, że użycie narzędzia generatywnego daje automatyczne prawa do komercyjnego wykorzystania.

## 7. Wnioski techniczne i korekty założeń

1. **Android nie jest lokalną Build Farm dla AAA.** Jest Control Center i może wykonywać wybrane zadania edge/local; ciężkie kompilacje i renderowanie wymagają zgodnych workerów.
2. **Nie każdy model GGUF obsługuje każdy typ generowania.** Registry musi sprawdzać architekturę i runtime.
3. **Nie każdy silnik może być uruchomiony na Androidzie.** Wymagana jest deklaracja lokalnego/remote capability.
4. **Nie każda funkcja dostawcy jest dostępna przez API/MCP.** Adapter musi zwracać typed unsupported capability.
5. **MCTS nie jest dowodem optymalnej strategii.** Wynik zależy od limitu iteracji i seed.
6. **Filmowa taksonomia nie jest zamkniętym katalogiem gatunków.** Klasyfikacja ma wiele osi i musi być rozszerzalna.
7. **Regulamin konkursu nie jest ogólną licencją na zasoby.** Każde źródło ma własne warunki.
8. **„Self-healing” nie może samodzielnie publikować.** Naprawa musi mieć reproducer, testy, diff i bramki uprawnień.
9. **SLO, FPS, polygon budgets i RAM limits są profilami pomiarowymi, nie uniwersalnymi liczbami.**
10. **Nie deklarować produkcyjności na podstawie specyfikacji.** Każdy etap wymaga kodu, testów i artefaktu dowodowego.

## 8. Aktywna kolejność

- Aktywny: **GF-001 — Audyt repozytorium i requirement traceability**.
- Następny: GF-002 — Factory Core i kontrakty.
- APK/AAB: GF-024 — ostatni etap.
- Nie rozpoczynać równolegle kolejnych etapów.
- Nowe materiały dopisywać do rejestru źródeł i macierzy wymagań przed rozszerzeniem zakresu.
- Przed kodowaniem sprawdzać tę roadmapę i AGENTS.md; nie usuwać istniejących plików, nie omijać testów i nie deklarować statusów bez dowodów.
## 9. Game Mind Server — nadrzędny zakres globalny

- Game Mind Server jest centralnym rejestrem i warstwą integracyjną całego światowego ekosystemu tworzenia gier i aplikacji, nie tylko MCP i nie tylko naszych repozytoriów.
- Obejmuje komercyjne, open-source, darmowe, płatne, archiwalne, porzucone, historyczne, badawcze i eksperymentalne technologie, jeśli można ustalić ich źródło i warunki legalnego dostępu.
- Obejmuje silniki, frameworki, IDE, DCC, narzędzia assetów, audio/wideo, animację, VFX, worldbuilding, AI, backend, multiplayer, QA, build, dystrybucję, LiveOps, edukację i tworzenie aplikacji.
- Obejmuje katalog ChatGPT/Codex Apps, Plugins, Skills, MCP, templates i community integrations. Stan katalogu jest zmienny i zależny od planu/workspace; snapshot musi zawierać datę i dostępność, a nie być traktowany jako kompletna lista wieczna.
- Kanoniczny rekord GTR oraz statusy DISCOVERED → VERIFIED_SOURCE → LICENSE_REVIEWED → INSTALL_VERIFIED → EXECUTION_VERIFIED → CONTRACT_TESTED → INTEGRATED → PRODUCTION_QUALIFIED są obowiązkowe. Wpis katalogowy nie oznacza działającej integracji.
- MCP jest jednym z adapterów obok API, SDK, CLI, IPC, pluginów, formatów plików i automatyzacji GUI.
- Zakres, katalog domen, seed list, ChatGPT plugin snapshot, schemat GTR, architektura i testy opisano w `docs/GAME_MIND_SERVER_GLOBAL_UNIVERSE.md`.
- GF-001 musi objąć audytem cały powyższy zakres. Nie przechodzić do GF-002 przed zmapowaniem wymagań i istniejącego stanu repozytorium.


## 10. Wymagania z nowych materiałów: Quantic Dream, MCP/CI-CD, film i animacja

### 10.1 Źródła dodane do GF-001

- `Analiza autorskich technologii Quantic Dream i uniwersalnych architektur.pdf` — 11 stron; SHA-256 `ffaf8ad223cbc0fe458e07a46ca8c18ea032a7abab6b0479835c17ca09f5db9e`.
- `01_BADANIE_FILM_ANIMACJA_QUANTIC_DREAM_ODZYSKANY-2.pdf` — 8 stron; SHA-256 `9a13c3c624475d623fc07561db01e8879c523902bc7ca8f8b7d5ea03590092e2`.

Wymagania są SPECIFIED. Materiały nie dowodzą, że AI GAME FACTORY ma już te funkcje. Opisy zamkniętego silnika Quantic Dream traktujemy jako studium wymagań i wzorców jakości, a nie specyfikację możliwą do skopiowania ani dowód dostępu do kodu źródłowego.

### 10.2 QD/MCP/CI-CD — wymagania do istniejących etapów

- **GF-004 / GF-009:** dodać standardowy interfejs narzędziowy dla agentów: discovery, typed tools/resources, walidacja schematów, capabilities, wersjonowanie, timeout, cancellation, audyt i kontrola uprawnień. MCP jest jednym z adapterów obok gRPC/API/CLI/IPC; nie zastępuje automatycznie gRPC w komunikacji usługowej.
- **GF-009:** adaptery silników muszą deklarować operacje MCP/API/CLI, wersje hosta i pluginu, wymagania kompilatora/SDK, system operacyjny, tryb headless/GUI, ograniczenia display server oraz obsługiwane targety. Brak capability ma zwracać typed unsupported/degraded result.
- **GF-009 / GF-023:** Godot, Unity i Unreal muszą mieć odrębne, wersjonowane profile workerów i toolchainów. Headless build/test ma być domyślną ścieżką CI, jeżeli silnik i zadanie ją wspierają; zadania wymagające GUI muszą jawnie deklarować X11/Wayland/renderer/display dependencies.
- **GF-023:** obrazy Docker/OCI, lockfile narzędzi, pinning wersji, cache, izolacja, limity CPU/RAM/GPU, sieć egress, podpisane manifesty buildów oraz raporty JUnit XML. TeamCity/Kotlin DSL i GitHub Actions są przykładami providerów CI, nie wymaganymi zależnościami produktu.
- **GF-023:** oddzielić worker wykonujący kompilację od magazynu artefaktów. Object storage (np. S3-compatible) służy do przechowywania wyników; nie jest sam w sobie środowiskiem obliczeniowym ani hostem dla silnika.
- **GF-020 / GF-023:** testy jednostkowe/integracyjne silników, raporty JUnit XML, czytelne grupowanie logów, build provenance, retry tylko dla błędów przejściowych i brak fałszywego sukcesu bez rzeczywistego procesu/artefaktu.
- **GF-021:** OAuth device authorization dla narzędzi zdalnych, krótkotrwałe tokeny o ograniczonym scope, bez sekretów w logach; tryb lokalny/custom server musi być możliwy bez obowiązkowej chmury.
- **GF-009:** Unreal adapter ma obsługiwać model sidecar/plugin jako wariant integracji, z kontrolą zgodności binarnej edytora, kompilatora C++, Node/.NET toolchain i wersji pluginu. Nie zakładać kompatybilności „bez limitu wersji”; wymaga ona testów dla każdej wspieranej kombinacji.
- **GF-020 / GF-023:** dla buildów renderujących lub automatyzacji GUI wykrywać wymagania X11/Wayland i dostępność GPU/display. Nie zakładać, że automatyzacja okien dialogowych działa w headless workerze.
- **GF-009 / GF-012:** renderer i pipeline materiałów mają uwzględniać PBR, fizyczne oświetlenie, shadery, volumetrics i profile jakości. Vulkan jest opcjonalnym backendem renderingu/portowania, dobieranym według platformy, sterownika i testów; nie narzucać go wszystkim adapterom.
- **GF-020 / GF-023:** profile wydajności muszą mierzyć CPU/GPU, VRAM/RAM, frame pacing, streaming, shader compilation, draw calls i jakość obrazu na określonych urządzeniach. Historyczne parametry Detroit: Become Human nie są uniwersalnymi progami Factory.

### 10.3 Quantic Dream — wzorce animacji, performance capture i jakości AAA

- **GF-007 / GF-017:** wspólny performance pipeline dla body motion, facial capture, voice i timecode; procedury ROM (Range of Motion), kalibracja, synchronizacja, identyfikacja aktora i wersji take.
- **GF-017:** cleanup danych capture: wykrywanie okluzji, marker loss, jitter, błędów kalibracji i brakujących próbek; narzędzia korekty z historią zmian i możliwością ręcznego review.
- **GF-017 / GF-018:** retargeting do rigów, facial blendshapes/deformation curves, eye gaze/blink, lip-sync i continuity validation. Interpolacja brakujących klatek ma być jawnie oznaczona jako estymacja; nie może nadpisywać surowego źródła.
- **GF-011 / GF-017:** cloth, hair, secondary motion i deformacje postaci jako osobne, profilowane systemy symulacji z budżetami i fallbackiem.
- **GF-007 / GF-018:** cinematic runtime musi spinać subtelne zachowania aktorskie, kamerę, światło, dialog, audio i logikę wyborów w jednym deterministycznym timeline/scene graph, z osobnym modelem czasu dla rozgałęzień gry.
- **GF-009 / GF-020:** renderer i portowanie platformowe wymagają testów obrazu, zgodności shaderów, pamięci i wydajności; testy Vulkan/DirectX/Metal/OpenGL (tam gdzie wspierane) są porównywane na tych samych scenach referencyjnych.
- **GF-015 / GF-021:** zachować provenance sesji capture, źródłowych take'ów, praw do wizerunku/głosu, zgód, retencji i każdego wygenerowanego/zmodyfikowanego klipu.
- **GF-016:** wzorce produkcji narracyjnej AAA obejmują reżyserię, narrative design, aktorstwo, technical animation, tools engineering i QA; role są modelowane jako konfigurowalne kompetencje, a nie sztywna hierarchia organizacyjna.
- **GF-007 / GF-020:** system wyborów i narracji musi testować osiągalność, ciągłość emocjonalną, zgodność kanonu i poprawne przejścia między scenami. Nie zakładać, że autorski silnik Quantic Dream jest dostępny do integracji.

### 10.4 Film i animacja — rozszerzenie GF-016 do GF-018

- **GF-016 — taksonomia i preprodukcja:** obsłużyć film fabularny, serial/odcinek, dokument, animację dziecięcą, familijną i dla dorosłych, komedię, fantasy, przygodę, edukację, zwierzęcą/antropomorficzną, musical, mystery, superbohaterską, świąteczną, dramat, horror/thriller, sci-fi/cyberpunk, eksperymentalną i dokumentalno-animowaną. Klasyfikacja ma wiele osi: gatunek, format, technika, odbiorca, rating i ton; nie wolno utożsamiać gatunku z ratingiem.
- **GF-016:** preprodukcja obejmuje koncepcję, scenariusz, breakdown, budżet, harmonogram, casting, lokacje, storyboard, shot list, animatic, style bible, projekty postaci/środowiska/rekwizytów i approvals.
- **GF-016:** model zespołu ma wspierać role: producent/executive producer, production manager, reżyser/creative director, scenarzysta/narrative designer, storyboard artist, art director, operator/virtual camera, animator/technical animator, modeler, rigger, texture artist, sound designer, composer, VFX/CFX, editor, colorist, DIT/data wrangler, mastering i konsultant merytoryczny/pedagogiczny. Role mogą być łączone w małych zespołach.
- **GF-016 / GF-017:** animacja 2D/3D i stop-motion wymagają odrębnych pipeline profiles: storyboard/animatic, modelowanie, rigging, keyframe, mocap, layout, lighting, rendering i review. Nie zakładać, że jeden workflow pasuje do wszystkich technik.
- **GF-017:** virtual camera, layout, blocking, lens/camera metadata, lighting plan i previs/techvis są wersjonowanymi artefaktami.
- **GF-018:** postprodukcja obejmuje editorial, montaż, compositing, VFX, motion graphics, color grading, sound design, Foley, ADR/dubbing, miks/mastering, napisy, kodowanie i QC.
- **GF-018:** osobne deliverables dla filmu/renderu offline, realtime cutscene i sekwencji odtwarzanej w grze. Eksport MP4 nie jest eksportem gry ani dowodem integracji cutscenki z runtime.
- **GF-013 / GF-018:** audio pipeline obsługuje nagrania dialogów, voice takes, muzykę, ambience, SFX, Foley, stem tracks, sample rate, timecode, loudness, dubbing, synchronizację i formaty docelowe.
- **GF-010 / GF-011 / GF-018:** VFX/CFX obejmuje cząsteczki, wodę, ogień, dym, włosy, ubrania, compositing i render passes; assety i cache muszą mieć wersje, zależności i budżety.
- **GF-016 / GF-021:** treści dziecięce otrzymują jawny target age, content warnings i opcjonalny pedagogical review workflow; dla materiałów 18+ wymagane są age-gating i polityki platformy. Wiek odbiorcy nie może być automatycznie wywnioskowany wyłącznie z gatunku.
- **GF-020:** QC ma walidować obraz/dźwięk, frame rate, resolution, aspect ratio, color space, clipping/loudness, missing media, subtitle timing, continuity, render errors i zgodność dostawy.

### 10.5 Pipeline'y źródłowe i bramki akceptacji

- Film animowany: Concept/Script → Storyboard/Animatic → Animation → Frame Rendering → Editing/Compositing → Color/VFX → Audio → Encoding/Distribution.
- Animacja dziecięca: Educational/age review → Script/Storyboard → Character & Environment Design → 2D/3D Animation → Rendering → Editing → Color/Effects → Voice/Music → Delivery.
- Cutscenka: In-game Concept/Script → Storyboard/Animatic → Motion Capture → Cleanup/Retargeting → Engine Integration → Voice/Audio → VFX/Lighting/Debugging → Build.
- Każdy etap pipeline'u ma wejściowy manifest, wyjściowy artefakt, wersję narzędzia, ownera, status, checksum, prawa i testy walidacyjne.
- Źródłowe diagramy pipeline'ów i hierarchii zespołów znajdują się w PDF nr 2 na stronach 7–8; tabela porównania narzędzi i faz na stronie 7; tabela ról na stronach 5–6.
- Tabela integracji MCP/CI dla Unity/Godot/Unreal znajduje się w PDF nr 1 na stronie 3; architektura Unreal sidecar i wymagania środowiskowe na stronie 4; performance capture i cleanup na stronach 5–6; Vulkan i portowanie na stronie 7; podział pracowni na stronie 9.

### 10.6 Ograniczenia i weryfikacja twierdzeń

- Wersje narzędzi i obrazy Docker wymienione w PDF-ach są przykładami z materiału źródłowego, nie automatycznym wyborem aktualnego toolchainu. Przed implementacją trzeba sprawdzić oficjalne źródło, licencję, wsparcie i kompatybilność.
- Twierdzenia o prywatnym silniku, procesach i wewnętrznych narzędziach Quantic Dream nie są traktowane jako kompletna dokumentacja techniczna. Implementujemy własne kontrakty i otwarte interchange formats.
- Nazwy narzędzi (np. Maya, Blender, MotionBuilder, Faceware, Vicon, FMOD, Wwise, Pro Tools, DaVinci Resolve, TeamCity, Butler, unreal-mcp-cli, unity-mcp i cli-anything) trafiają do katalogu kandydatów Game Mind Server z oddzielną weryfikacją dostępności, licencji, API i testów.
- PDF nr 1 zawiera uproszczenie dotyczące uruchamiania Godot na S3: S3/object storage nie jest compute runnerem. Build musi odbywać się na workerze; artefakty mogą być następnie wysyłane do object storage.
- Nie oznaczać żadnego wymagania z tej sekcji jako IMPLEMENTED/TESTED/INTEGRATED bez wskazania konkretnego pliku, testu i dowodu wykonania.


## 11. OMEGA-GENESIS 2027 — neuro-symboliczny kompilator światów gier

### 11.1. Status i decyzja architektoniczna

OMEGA-GENESIS 2027 jest nową, nadrzędną specyfikacją docelową dla istniejących etapów GF-002–GF-024, a nie osobnym repozytorium ani dowodem implementacji. Jej zasadnicza idea: modele neuronowe pomagają interpretować wizję, generować warianty i przygotowywać zasoby; deterministyczna warstwa symboliczna, kompilator i runtime pozostają źródłem prawdy o regułach, fizyce, stanie świata, zapisach i konsekwencjach.

Docelowy przepływ NS-WGC:
1. Wejście: tekst, fotografia, dokument, referencje, graf, audio lub asset.
2. Interpretacja i mapowanie do typowanego Game IR / Scene Graph / Game DNA.
3. Walidacja schematów, praw, capability, budżetów zasobów i niezmienników.
4. Generowanie patchy ECS/PCG, kodu, scen i zasobów przez wyspecjalizowane adaptery.
5. Formalne sprawdzenie własności modelu świata i grafów narracyjnych.
6. Kompilacja w odpowiednim backendzie i uruchomienie testów na workerze lub urządzeniu.
7. Pakowanie artefaktów w wersjonowany kartridż .oxg i osobne paczki platformowe.

AI nie ma generować klatek wideo zamiast rzeczywistej symulacji gry. W runtime stan gry musi być jawny, zapisywalny, odtwarzalny i możliwy do zdebugowania.

### 11.2. Mapowanie do etapów GF

- **GF-002:** wersjonowany Game IR/NS-WGC IR, typowane kontrakty ECS, PCG, komponentów świata, manifestu .oxg, targetów i dowodów formalnych.
- **GF-003:** deterministyczny journal zdarzeń i delt świata, checkpointy, replay, idempotentne zapisy oraz odzyskiwanie offline.
- **GF-004:** rejestr ról agentowych, dynamiczne przydzielanie ról do zadań DAG, limity współbieżności, jawne uprawnienia oraz blokady zatwierdzania przez człowieka.
- **GF-006:** deterministyczny model stanu świata, NPC, relacji, konsekwencji, zapisów i osiągalności zakończeń.
- **GF-007:** 16-typowa taksonomia cutscenek jako cel źródłowy, obsługa wersjonowanych scen, wyborów, QTE, camera director, dialogów i synchronizacji.
- **GF-008:** kompilator neuro-symboliczny: tekst/fotografia → Game Spec → Game IR → ECS/PCG/asset requests → projekt gry; generowanie patch-based zamiast bezwarunkowego nadpisywania projektu.
- **GF-009:** backendy natywne C++20 i Vulkan oraz przenośne WebAssembly/WASI i WebGPU; WebGL 2 jako fallback przeglądarkowy tam, gdzie jest wspierany. Każdy backend deklaruje wersję, platformę, capability i ograniczenia.
- **GF-010:** spójność stylu 2D, multi-reference LookDev, warianty, tekstury i edycja obrazu; model FLUX.2 Klein 4B jest kandydatem źródłowym do weryfikacji licencji i wymagań sprzętowych.
- **GF-011:** rekonstrukcja głębi/pozycji kamery z fotografii, rekonstrukcja siatek PBR, retopologia, UV, materiały, kolizje i walidacja importu; DA3 Small/Base oraz TRELLIS.2 są kandydatami do weryfikacji, nie zatwierdzonymi zależnościami.
- **GF-012:** world genotype, deterministyczne komórki PCG, asynchroniczny streaming, HLOD, NavMesh, proxy colliders, zapis zniszczeń/pogody/frakcji w delcie świata. Gaussian Splats mogą być używane jako preview lub tło, jeśli testy potwierdzą ograniczenia cieni, kolizji i dynamicznego oświetlenia.
- **GF-013:** phonetic normalizer, wielojęzyczny TTS/dubbing, voice takes, lip-sync, adaptive music stems, spatial audio, HRTF, okluzja, Foley i pomiary loudness.
- **GF-014:** allowlist modeli i wag, hash każdej wersji, karta licencji, terytorium, komercyjne prawa użycia, zależności, dataset/provenance, RAM/VRAM, runtime i zgodność ABI. Wydawniczy profil komercyjny ma domyślnie dopuszczać tylko wersje, których licencje i ograniczenia zostały jawnie zatwierdzone; wymaganie MIT/Apache z PDF jest profilem polityki projektu, a nie dowodem, że sama licencja modelu rozstrzyga prawa do danych, zależności i wyników.
- **GF-015:** każdy wygenerowany artefakt łączy się z commitem, źródłem, prompt/revision, modelem, wersją narzędzia, osobą zatwierdzającą, hashem i prawami. Fork World tworzy oddzielną, odtwarzalną rewizję.
- **GF-016 / GF-017 / GF-018:** rejestr kompetencji produkcyjnych, virtual camera, performance capture, animacja, audio, postprodukcja i workflow cutscenek z osobnymi artefaktami oraz prawami do wizerunku i głosu.
- **GF-019:** adaptery formalne/solverowe służą do sprawdzania ograniczonych modeli rozgrywki. Wynik heurystyczny MCTS nie jest dowodem formalnym.
- **GF-020:** formal checks, graph analysis, property-based tests, seeded playtests, crash/soak, A/V sync, NavMesh/collision validation, frame pacing, memory, thermal, performance and reproducibility reports.
- **GF-021:** Human-in-the-Loop Locks, provenance, licencje, AI disclosure, filtrowanie treści, zgłaszanie treści AI, age rating, child safeguarding, podpisy i prawa do materiałów.
- **GF-022:** mobilne Studio/IDE w Clean Architecture, Jetpack Compose, izolowany viewport, oddzielony render loop, Android NDK/JNI/Vulkan, zarządzanie pamięcią i optional App Builder jako osobna powierzchnia nad wspólnym Factory Core. Android XR pozostaje profilem opcjonalnym.
- **GF-023:** build farm dla zadań przekraczających realny budżet RAM/VRAM/termiczny urządzenia; wersjonowane obrazy workerów, lock toolchain, cache, testy headless i signed build provenance.
- **GF-024:** końcowy release obejmuje podpisane APK/AAB, Web/WASI buildy oraz .oxg; później może obejmować D2C Cartridge Hub. Format .oxg nie zastępuje wymaganego APK/AAB, a jego specyfikacja i testy mogą powstawać wcześniej, lecz produkcyjne wydanie pozostaje na końcu.

### 11.3. Neuro-symboliczny runtime, formalne gwarancje i ograniczenia

- Kanonicznym źródłem prawdy jest typed Game IR, nie swobodny tekst promptu ani stan pamięci LLM.
- ECS oddziela encje, komponenty i systemy; PCG musi używać jawnych seedów, wersji algorytmu i deterministycznej kolejności operacji.
- Powtarzalność wymaga uwzględnienia źródeł niedeterminizmu: kolejności wątków, float/FP mode, fizyki, RNG, czasu, sieci, platformowych API i kolejności ładowania assetów. Testy deterministyczne muszą określać platformę i tolerancje.
- Dla skończonych grafów stanów można sprawdzać osiągalność, stany bez wyjścia, zakończenia i niezmienniki przez BFS/DFS/SMT/model checking. Dla światów nieograniczonych potrzebne są abstrakcje, ograniczenia zakresu lub dowody indukcyjne; nie wolno obiecywać uniwersalnego dowodu braku softlocków dla dowolnej gry.
- Warunek „każdy osiągalny stan ma ścieżkę do zakończenia” jest słabszy niż gwarancja, że każde zachowanie gracza i systemu zachowuje możliwość ukończenia. Specyfikacja musi rozróżniać wybory opcjonalne, pułapki zamierzone, stany terminalne, pętle i rzeczywiste softlocki; w razie potrzeby wymagać progress/ranking condition lub silniejszego warunku dla wszystkich legalnych przejść.
- Raport formalny zawiera model wejściowy, granice eksploracji, solver/version, seed, ograniczenia, wynik SAT/UNSAT/UNKNOWN, certyfikat lub ślad, hash IR i reproducer. Timeout/UNKNOWN nie może być raportowany jako PASS.
- Deklaracje 0 softlocks i 0 unreachable states są warunkami akceptacji dla zadeklarowanego modelu oraz zakresu testu, nie absolutną gwarancją dla każdego możliwego zachowania poza modelem.

### 11.4. Kartridż OXG — Sovereign Open Game Cartridge

Docelowy .oxg jest wersjonowanym, przenośnym kontenerem gry, który nie wymaga połączenia z serwerem producenta do uruchomienia podstawowej rozgrywki. Wymagane sekcje logiczne:
1. Runtime: WASM/WIT dla przenośnej logiki i modów oraz opcjonalne natywne warianty per ABI/platforma dla obciążeń, których nie obsługuje wspólny runtime.
2. World package: Game IR snapshot, seed i wersja PCG, manifest poziomów, glTF/GLB, tekstury, materiały, proxy colliders, NavMesh, stany/zdarzenia, grafy narracji/cutscenek, audio stems i dependencies.
3. Local AI manifest: identyfikator, hash, licencja i wymagania lekkiego modelu runtime. Jeżeli model jest wymagany do krytycznej funkcji offline, jego wagi muszą być zawarte w pakiecie lub w dostarczonym offline dependency pack; jeśli model jest opcjonalny, wymagany jest deterministyczny fallback.
4. Provenance Ledger: source/commit IDs, hashes, C2PA manifest, narzędzia i wersje, wkład człowieka, użycie modeli AI, decyzje zatwierdzające i relacje do forków.
5. Capability/security manifest: uprawnienia, zależności, target ABI, wymagania zasobów, wejścia/wyjścia, sandbox policy i lista dozwolonych rozszerzeń.

Wymagania odbioru .oxg:
- deterministyczne pakowanie i rozpakowanie; round-trip bez utraty assetów/metadanych;
- integralność kryptograficzna każdej sekcji, podpis wydawcy i weryfikacja łańcucha pochodzenia;
- bezpieczny parser odporny na path traversal, zip bomb, symlink/TOCTOU i złośliwe moduły;
- runtime offline po instalacji, bez obowiązkowego konta, DRM check-in ani zewnętrznego API;
- jawne warianty ARM64, x86-64, WebAssembly i innych deklarowanych targetów; natywny binarny moduł nie jest automatycznie przenośny między ISA/systemami;
- sandbox i capability allowlist dla natywnych modułów oraz modów; „bez DRM” nie oznacza „bez weryfikacji integralności” ani „bezpieczeństwa bez ograniczeń”;
- aktualizacja/rollback i kompatybilność wersji, save migration, export/import zapisów oraz możliwość zachowania gry po wyłączeniu usługi hubu;
- Fork World: nowy manifest dziedziczy lineage źródła, ale każda zmiana ma własny commit/hash/rights status.

SHA3-256 i C2PA wskazane w źródle są kandydatami do profilu integralności/proweniencji. Docelowy algorytm, wersję standardu C2PA, format podpisów, klucze, rotację i interoperacyjność trzeba zatwierdzić w ADR oraz testach zgodności. Provenance pomaga dokumentować autorstwo i proces, ale sam nie rozstrzyga praw autorskich.

### 11.5. Edge-first i budżety zasobów

- Rozdzielić profile: Creator/Editor, Model Router, Preview/Simulation i Player Runtime. Nie zakładać, że modele potrzebne do tworzenia są ładowane podczas gry.
- Model source budgets z dokumentu dla Galaxy S24 Ultra (12 GB RAM): Tier 0 ok. 2 766 MB; Tier 1 ok. 2 766–4 342 MB; Tier 2 ok. 5 625 MB; Tier 3 Playtime .oxg ok. 4 342 MB; Tier 3 Router/Coding ok. 6 078 MB. Są to założenia projektowe źródła, nie pomiary urządzenia ani gwarantowane limity systemowe.
- Pomiary muszą obejmować RSS/PSS/VmHWM, native heap, GPU memory, model weights, KV cache, texture residency, shader cache, IO buffers, temperaturę, throttling i procesy systemowe.
- Próg 6 451 MB RSS, 60 FPS/16,67 ms oraz 1 200 draw calls z PDF jest punktem startowym profilu S24 Ultra; wartości należy konfigurować per urządzenie/renderer/scena i sprawdzać w testach rzeczywistych oraz symulacyjnych.
- Creator Mode stosuje sekwencyjne ładowanie modeli i memory leases; Playtime Mode utrzymuje minimalny runtime i opcjonalny lekki model NPC. Priorytety, cancellation, checkpoint, cache eviction i reakcja na onTrimMemory są obowiązkowe.
- Ciężkie modele/operacje 3D i buildy przekraczające budżety urządzenia są delegowane do workerów; nie wolno deklarować, że dowolny 4B model generatywny uruchomi się interaktywnie na każdym smartfonie.
- Zdjęcie → grywalny poziom w 30 s to stretch KPI źródłowe do zmierzenia w określonym urządzeniu, rozdzielczości, modelu, liczbie assetów i trybie online/offline, a nie obietnica produktu.

### 11.6. Modele, licencje i multimodalny pipeline

PDF wymienia kandydatów do stosu, których nie wolno automatycznie uznać za zatwierdzone zależności:

| Rodzina / narzędzie | Licencja lub ograniczenie podane w źródle | Decyzja dla Factory |
|---|---|---|
| Depth Anything 3 Small/Base | Apache 2.0 | Kandydat po weryfikacji wag, kodu, danych i zależności |
| Depth Anything 3 Giant/Nested | CC BY-NC 4.0 | Blokada w komercyjnej ścieżce wydawniczej |
| FLUX.2 Klein 4B | Apache 2.0 | Kandydat po weryfikacji konkretnego checkpointu i dependency chain |
| FLUX.2 9B/Dev | NCL według PDF | Blokada w komercyjnej ścieżce wydawniczej |
| Hunyuan3D 2.1 | Tencent Community License z wyłączeniami terytorialnymi opisanymi w PDF | Nie włączać do europejskiej ścieżki komercyjnej bez odrębnej, potwierdzonej zgody |
| Microsoft TRELLIS.2 | MIT według PDF | Kandydat; sprawdzić pełny upstream, wymagania sprzętowe i komponenty pomocnicze |
| ACE-Step 1.5 | MIT według PDF | Kandydat do generacji muzyki |
| MusicGen Large | CC BY-NC 4.0 według PDF | Blokada w komercyjnej ścieżce wydawniczej |
| Kokoro-82M / Qwen3-TTS | Apache 2.0 według PDF | Kandydaci do TTS; weryfikacja konkretnego modelu i głosów |
| Chatterbox / Audio2Face | MIT według PDF | Kandydaci; weryfikacja kodu, wag, watermarking i praw do głosu/twarzy |
| Valve Steam Audio | Apache 2.0 według PDF | Kandydat do spatial audio i HRTF |

Model registry ma rozdzielać licencje kodu, wag, datasetów, głosów, pluginów, rendererów, komponentów pomocniczych oraz praw do outputu. Każdy rekord obejmuje upstream URL, commit/model revision, SHA-256, license text, territory, commercial-use flag, redistribution rights, attribution, model card, dependency SBOM, consent i datę weryfikacji. Nieznana/niejednoznaczna licencja oznacza quarantine, a nie domyślną zgodę.

Docelowe profile pipeline:
- 2D: FLUX.2 Klein lub inny zatwierdzony model → multi-reference LookDev → selekcja/edycja → tekstury/atlasy → import.
- Foto/video → 3D: depth/camera reconstruction → geometry confidence → mesh/heightfield → PBR/UV/retopo → proxy collider → NavMesh → scene validation.
- Splatting: tylko jako preview/distant background dopóki testy nie wykażą jakości cieni, kolizji i dynamic lighting.
- Audio: phonetic normalization → TTS/voice takes → dialogue timing → lip-sync/facial animation → adaptive music stems → spatial audio/HRTF/occlusion → loudness/QC.
- Docelowy punkt pomiaru -14 LUFS z PDF nie może być jedyną miarą dla wszystkich mediów/dystrybucji; profil loudness, true peak, stems i target platform muszą być jawne.

### 11.7. Agent Studio, 175 ról i ludzka kontrola

- Utworzyć rejestr ról produkcyjnych z kompetencjami, narzędziami, uprawnieniami, wejściami/wyjściami, budżetem i kryteriami akceptacji.
- Dokument deklaruje docelowy katalog 175+ ról, ale nie dostarcza pełnej, znormalizowanej listy 175 definicji. Nie deklarować kompletności tego katalogu przed opracowaniem wszystkich wpisów.
- Role aktywować dynamicznie na grafie DAG; źródłowy limit to maksymalnie 6 aktywnych agentów na węzeł zadania, do potwierdzenia pomiarami jakości, pamięci i throughput.
- Połączyć agentów przez niezależne review, typowane raporty i provenance. BFT/konsensus rozproszony jest opcjonalny dla wielowęzłowych domen awarii i nie powinien być wymagany dla lokalnego, pojedynczego procesu.
- Człowiek zachowuje veto nad kierunkiem artystycznym, finalną fabułą/kanonem, logo, kluczową postacią, okładką, motywem przewodnim, decyzjami finansowymi, licencjami, publikacją i decyzjami dotyczącymi bezpieczeństwa dzieci.
- Child Safeguarding Lead / wyznaczony reviewer musi mieć prawo zatrzymania publikacji; aprobata AI nie zastępuje zgody człowieka.
- Źródło wymienia 16 typów cutscenek, ale podaje z nazwy 12: Pre-rendered, In-engine, Real-time, Interactive, Branching, QTE, Dialogue, Motion/Performance Capture, Procedural, Dynamic Camera, Multi-character, Ending. Brakujących czterech nie dopowiadamy; wymagają definicji i walidacji.

### 11.8. Mobile Studio, platformy i CI/CD

- Android Studio/IDE: modułowa Clean Architecture; Jetpack Compose dla UI, osobny render surface i render loop, Android NDK/C++20, JNI/Vulkan, RAII, memory pressure handling, onTrimMemory, profilowanie frame pacing i termiki.
- Oddzielić UI, domenę, model-service, render-preview i build-worker przez wersjonowane IPC, backpressure i identyfikatory zasobów.
- Godziny pracy urządzenia i jego budżet termiczny muszą być uwzględnione; ciężki compile/render nie może blokować UI.
- Web export: WebGPU jako preferowany renderer, WebGL 2 fallback po capability detection; nie zakładać uniwersalnego pokrycia przeglądarek bez testów wersji/device matrix.
- WASI/WIT: używać dla przenośnej logiki i bezpiecznych komponentów; natywna fizyka/rendering pozostaje oddzielnym backendem, dopóki toolchain i obsługa wielowątkowości nie zostaną potwierdzone.
- GitHub Actions/Build Farm: AST/IR validation → formal checks → headless gameplay/collision/economy tests → platform build → package/sign → artifact attestations. Koszty runnerów i limity bezpłatnych minut są dynamiczne i muszą pochodzić z aktualnego cennika, a nie stałych liczb z PDF.
- Android XR/OpenXR/SceneCore jest opcjonalnym profilem eksportowym po przejściu testów capability; priorytetem pozostają Android phone, PC/handheld i Web.

### 11.9. Compliance, dystrybucja i ekonomika

- Compliance-by-design: rejestr obowiązków per kraj, platforma, typ treści, data wejścia w życie, owner, test i dowód; interpretacje Art. 50/5 AI Act, Steamworks, Google Play i Apple wymagają aktualnego sprawdzenia oficjalnych dokumentów przed publikacją.
- Informacja o NPC/AI, zgłaszanie treści, filtry wejścia/wyjścia, age rating, moderation, provenance i watermarking muszą być projektowane jako funkcje systemowe; C2PA/watermark nie zastępuje pełnej zgodności prawnej.
- Steam disclosure ma być generowane z rzeczywistego inventory treści i działania AI; nie zakładać automatycznie, że „AI-generated code / human art” zawsze zwalnia z ujawnienia.
- iOS: oddzielne ścieżki dla WebGPU/PWA, dystrybucji alternatywnej w UE i natywnych buildów; żadna natywna aplikacja nie może pobierać i uruchamiać dowolnego kodu bez spełnienia polityk platformy.
- „Stop Killing Games”/zachowanie gier: eksport zapisów, dokumentacja zależności, offline runtime, możliwość uruchomienia bez serwera hubu i procedura end-of-life dla usług.
- D2C Cartridge Hub: konfigurowalne 5% platform fee i modelowe 3% PSP są założeniami źródła, a nie gwarantowaną stawką operatora. Umowa settlement musi określić podstawę brutto/netto, VAT/podatki, chargebacks, refunds, FX, opłaty PSP, fraud reserves, payout timing i role merchant-of-record. „92% dla twórcy” można raportować tylko z jawnie zdefiniowaną podstawą rozliczenia.
- Open-core / 0% engine royalty jest celem licencyjnym projektu, który musi być spójny z wybranymi licencjami kodu, modeli, assetów i zależności.
- Market-size, GDC/Bain/Newzoo, Steam shares, ceny runnerów, H100 cost, 99,62–99,90% savings i przychody per MAU są twierdzeniami/obliczeniami z materiału; nie są acceptance criteria ani zweryfikowanymi faktami repozytorium.

### 11.10. KPI i plan z dokumentu — status celów, nie zobowiązań

| Horyzont źródłowy | Zakres | KPI przytoczone w PDF | Status w Factory |
|---|---|---|---|
| Q1 2027 | Audyt Omega-X, Tier 0–1, spec .oxg, WebGPU/WebGL | foto→3D ≤30 s, runtime ≤4,5 GB, 100% testów formalnych w zakresie modelu | PROPOSED TARGET / UNVERIFIED |
| Q2 2027 | Audio, 16 cutscenek, CI/CD, Fork World beta | 3 game jamy, remiks conversion ≥8%, compliance checks | PROPOSED TARGET / UNVERIFIED |
| Q3 2027 | Open World Tier 2/3, D2C, App Builder, MCP | 60 FPS na wskazanych urządzeniach, ≤$0,015/MAU/mies., 500 .oxg titles | PROPOSED TARGET / UNVERIFIED |
| Q4 2027 | Enterprise/Co-Dev, XR optional, flagship .oxg | 250 000 twórców, 2 mln MAU, D30 ≥35% | PROPOSED BUSINESS TARGET / UNVERIFIED |

Terminy Q1–Q4 2027 są harmonogramem zaproponowanym w materiale, a nie potwierdzonym planem wykonawczym. Nie zmieniają aktywnego etapu. Przed przyjęciem KPI należy utworzyć definicję metryki, metodę pomiaru, sample size, urządzenie/profil, koszt, źródło telemetrii i warunek zaliczenia.

### 11.11. Macierz identyfikatorów i bramki

Pełna macierz OGX-001–OGX-028, źródła stron i statusy znajduje się w SOURCE_REGISTER_OMEGA_GAME_STUDIO.md w sekcji 13. Wszystkie wymagania z tej specyfikacji otrzymują status SPECIFIED lub PROPOSED TARGET. Nie oznaczają IMPLEMENTED, TESTED, INTEGRATED ani PRODUCTION_READY.

Bramki:
- Nie rozpoczynać implementacji NS-WGC/.oxg jako osobnego etapu przed zakończeniem aktywnego GF-001.
- GF-001 musi zmapować każde OGX ID do istniejącego kodu/testu lub jawnej luki.
- GF-002–GF-024 realizują wymagania w przypisanych etapach; nie tworzyć równoległego, konkurencyjnego Factory Core.
- GF-024 pozostaje ostatnim etapem dostawy APK/AAB i produkcyjnego .oxg.


## 12. Rozszerzenie mobilne: No-Code Studio + OMEGA-X Runtime

**Źródła:** `Mobilny Silnik No-Code na Androida.pdf` (16 stron) oraz `Mobilny Kreator Gier OMEGA-X.pdf` (19 stron).  
**Status wszystkich wymagań z tej sekcji:** SPECIFIED / ARCHITECTURE_PROPOSAL; brak automatycznego uznania za IMPLEMENTED lub TESTED.  
**Zasada integracji:** jeden produkt i jeden Factory Core. No-Code Studio jest mobilną powierzchnią authoringową; OMEGA-X jest opcjonalnym, modułowym runtime/compute backendem. JSON IR/Game IR pozostaje neutralnym kontraktem wymiany. Nie tworzyć drugiego, konkurencyjnego systemu projektów, agentów, kolejki ani rejestru assetów.

### 12.1. Docelowy podział produktu

1. **Android Creator Studio:** natywna aplikacja Kotlin/Jetpack Compose, obsługa telefonu, tabletu, składaka, klawiatury/myszy i trybu desktopowego.
2. **No-Code Authoring:** Game Wizard, Mind Map, node graph, Smart Assets, inspector, timeline, console, asset browser i edytor 2D/3D.
3. **Canonical Game IR:** wersjonowany, typowany i niezależny od silnika model scen, encji, komponentów ECS, logiki, fizyki, UI, ekonomii, narracji, reklam, zakupów i zasobów. Walidacja JSON Schema/AST; migracje i kompatybilność.
4. **Sandbox Preview Runtime:** wbudowany, prekompilowany interpreter deklaratywnego IR; izolacja projektu i marketplace; brak pobierania/uruchamiania niezatwierdzonego DEX/.so.
5. **OMEGA-X Mobile Runtime:** natywny C++23/NDK, Vulkan 1.4 z fallback GLES 3.2, asset pipeline KTX2/ASTC, opcjonalne lokalne AI oraz sensoryczny/zero-copy bridge.
6. **Engine Exporters:** Unity 6 i Unreal Engine 5.9 jako docelowe eksportery; kolejne silniki przez Engine Adapter Fabric. Eksport ma tworzyć edytowalny projekt źródłowy, nie tylko binarną paczkę.
7. **Build Gateway / BYOL:** kompilacja przez konto/repozytorium/runner użytkownika albo jego własną infrastrukturę. Zdalny worker jest adapterem, a nie warunkiem działania lokalnego edytora.
8. **Release & Monetization:** opcjonalne moduły reklam, CMP/consent, IAP, multiplayer i dystrybucji; wyłączone domyślnie, dopóki konfiguracja prawna, polityki platformy i testy nie przejdą bramek.

### 12.2. No-Code i wspólny Game IR

- Game Wizard tworzy projekt z archetypu (np. runner, platformer 2D, shooter 3D, puzzle), platformy, stylu i ograniczeń.
- Mind Map 2.0 wizualizuje sceny, przepływ, stany, zdarzenia i przejścia; node graph ma typowane porty, walidację połączeń, jawne pętle i limity wykonania.
- Smart Assets mogą proponować komponenty (fizyka, kolizja, interakcje, animacje, zachowania), ale każda zmiana jest widocznym patchem do zatwierdzenia/cofnięcia.
- Tryby Pro-Code, No-Code i Hybrid współdzielą ten sam IR; ręczny kod trafia do jawnych rozszerzeń/adapterów, a nie do nieograniczonego eval.
- IR obejmuje sceny, encje, komponenty/systemy ECS, input, fizykę, UI, audio, ekonomię, NPC, narrację, analytics hooks, ads/IAP intents, multiplayer intents i platform targets.
- Każdy element ma stable ID, schema version, source/provenance, capability requirements i walidację referencji.
- Patch-based editing, undo/redo, diff, snapshots, merge i migracje są wymagane. Konflikty nie mogą bezgłośnie nadpisywać zmian.
- Preview interpretuje wyłącznie dozwolony podzbiór IR i capability allowlist; nieobsługiwane funkcje zwracają typed error albo jawnie zatwierdzoną degradację.

**Odbiór:** testy round-trip IR, migracji, deterministycznego serializowania, graph validation, patch/undo, konfliktów i izolacji preview; kompletna przykładowa gra 2D oraz 3D działająca offline w Sandbox.

### 12.3. Android Studio UX i urządzenia

- Responsywne profile Pocket, Tablet/Studio i Desktop; adaptacja do okien, orientacji, insets, fold/unfold, klawiatury, myszy, gamepada i zewnętrznego ekranu.
- Oddzielne panele: viewport, hierarchia sceny, inspector, node graph, timeline, asset browser, AI copilot, logi i build status.
- Osobny render surface/render loop; UI nie może czekać na kompilację shaderów, import assetów, inferencję ani build.
- Auto-save, wersjonowane snapshoty, odzyskiwanie po ubiciu procesu i lokalna baza danych; offline-first z kolejką synchronizacji, idempotencją i rozwiązywaniem konfliktów.
- Kontrolowane uprawnienia SAF/Storage Access Framework; jawny eksport/import projektu i brak dostępu do plików poza sandboxem bez zgody.
- Android Desktop/DeX i API funkcje nowszych wersji są capability-detected; nie zakładać, że funkcja dostępna na jednym urządzeniu istnieje na wszystkich.

**Odbiór:** E2E na telefonie, tablecie/składaku i desktopowym trybie okienkowym; testy procesu ubitego w trakcie zapisu, offline, synchronizacji, input devices i zmian konfiguracji.

### 12.4. OMEGA-X Mobile Runtime — moduły techniczne

- **Native Core:** C++23/NDK, CMake, JNI z RegisterNatives, RAII, ABI arm64-v8a; x86_64 wyłącznie dla emulatora/hosta, jeśli pipeline to potwierdzi.
- **Memory & Page Allocator:** dynamiczny rozmiar strony przez sysconf(_SC_PAGESIZE), obsługa 16 KB, wyrównanie struktur SIMD/cache, kontrolowane zwalnianie dużych buforów i testy fragmentacji.
- **Render Backend:** Vulkan 1.4/SPIR-V, shader compilation, descriptor pools, dynamic UBO offsets, KTX2/Basis Universal, ASTC/ETC2, glTF/GLB/Meshopt; fallback GLES 3.2 po wykryciu capability.
- **GPU Advanced Features:** ray query, mesh shading, cooperative matrix, Host Image Copy i wavefront geometry są opcjonalnymi capability. Żaden efekt nie może być wymagany na GPU, które go nie obsługuje.
- **Input/Sensory:** touch, gestures, IMU, camera i gamepad; AHardwareBuffer/direct buffers/SPSC tylko tam, gdzie ownership, lifetime, fences i backpressure są poprawnie określone.
- **Thermal & Scheduling:** ADPF PerformanceHint Sessions i Thermal API; ograniczanie jakości, shader baking, AI i background jobs na podstawie pomiarów, a nie założonej klasy SoC.
- **Telemetry:** Perfetto, frame pacing, FPS/1% low, CPU/GPU duration, GPU memory, RSS/PSS, IO, battery/thermal headroom i crash traces; logi bez sekretów/PII.
- **Mobile Simulation:** OMEGA-Sim/DES/Roofline jako symulator i narzędzie planowania; wyniki symulacji nie zastępują benchmarków na urządzeniach.
- **Remote Compute:** opcjonalny RPC do stacji roboczej dla ciężkiego bake/render/inference; szyfrowanie, uwierzytelnienie, limity kosztów, retry, cancellation i lokalny fallback.

**Ważne rozdzielenie:** T-MAC/BitNet, TurboQuant, HiRadix, XGrammar-2, MADDNESS, DejaVu/PowerInfer, Winograd i PTX→Vulkan są kandydatami/komponentami badawczymi. Każdy wymaga osobnego ADR, audytu licencji, testu poprawności numerycznej, pomiaru RAM/energii/latencji i porównania z baseline. Deklarowane w PDF przyspieszenia i procenty nie są kryteriami PASS bez reprodukcji.

### 12.5. AI hybrydowe i generowanie zasobów

- Local AI: LiteRT/ML Kit/AICore/Gemini Nano lub kwalifikowane modele lokalne, z capability detection, cold-start handling, memory leases, cancellation i fallback.
- RAG lokalny: dokumentacja węzłów, API i projektu indeksowana z wersją źródła, licencją i hashami.
- Model router wybiera backend według prywatności, licencji, capability, RAM/VRAM, termiki, jakości, kosztu i latency; praca deterministyczna nie może zależeć od swobodnego wyniku LLM.
- Cloud Asset Forge: generowanie modeli 3D, tekstur i audio przez adaptery dostawców; jawny koszt przed uruchomieniem, limity, retry i provenance.
- Każdy asset przechowuje źródło, model/provider, revision, prompt/parametry, hash, licencję, consent i status review.
- Fallback manualny/local jest dostępny przy braku sieci, niedostępności modelu lub przekroczeniu budżetu.

**Odbiór:** testy offline/online, provider unavailable/busy, limity pamięci, licencje, reprodukowalność metadanych i import assetów do co najmniej jednego adaptera.

### 12.6. Eksport silników, Cloud Forge i licencje

- **Unity 6:** generowanie czystego projektu C#, profilu URP/Built-in, SpriteAtlas, opcjonalnego DOTS/ECS/Burst i ustawień Android; wymagane uruchomienie Unity Editor/build toolchain w środowisku użytkownika.
- **Unreal Engine 5.9:** eksport projektu, Blueprint/C++ mappings i Project Stripping tylko po potwierdzeniu konkretnej wersji, toolchain, EULA i legalnej dystrybucji forka.
- **BYOL:** użytkownik łączy własne repozytorium, konto licencyjne i runner. Factory przechowuje wyłącznie krótkotrwałe, minimalne tokeny w secret store; nie loguje ich i nie współdzieli licencji między tenantami.
- **Cloud Forge:** workflow jako kod, przypięte obrazy/wersje toolchain, izolacja runnera, SBOM, cache, artefact attestation, podpis i retencja.
- **Hosted UE build/SaaS:** blokada wdrożenia do czasu weryfikacji pełnego tekstu odpowiedniej EULA (w tym Sekcji 18) i opinii prawnej. Nie opierać decyzji licencyjnej na streszczeniu z PDF.
- **Google Play DCL:** Sandbox Preview pozostaje deklaratywnym interpreterem; nie pobiera ani nie uruchamia dowolnego DEX/.so. Rozszerzenia natywne wymagają osobnego procesu dystrybucji i zatwierdzonego modelu platformowego.
- **APK/AAB:** podpisywanie, manifest, ABI splits, shrink/strip, SBOM, dependency/license scan, Data Safety, test instalacji/aktualizacji/rollback. Końcowy etap GF-024 pozostaje bez zmian.

**Odbiór:** dla każdego eksportera test golden project, otwarcie w docelowym edytorze, build, instalacja, uruchomienie offline, zapis/odczyt i dowód pochodzenia artefaktu.

### 12.7. Monetyzacja, multiplayer i dystrybucja

- Opcjonalne node packs: AdMob/AppLovin mediation, rewarded/interstitial/banner, UMP/CMP, consent signals, opt-out i app-ads.txt.
- In-app purchases i sklepy: Play Billing; weryfikacja zakupów po stronie zaufanego backendu, idempotencja, obsługa pending/refund/chargeback i restore.
- Dla treści dziecięcych: wyłączanie niezgodnych SDK/targetowania, ograniczenie danych i odrębna polityka bezpieczeństwa.
- Multiplayer jako adapter: Lobby, Matchmaking, Relay, Leaderboards, Friends, CCD lub alternatywne usługi; limity, SLA i ceny sprawdzane z aktualnych źródeł.
- Deep links i QR zastępują stare przepływy Instant Apps; link otwiera sandboxowy preview, nie zaufany kod.
- Freemium/Pro unlock/AI credits/BYOL to propozycje modelu biznesowego, nie zatwierdzona polityka cenowa. Każdy koszt API/runnera musi mieć aktualny cennik, limit i mechanizm budżetu.

**Odbiór:** sandboxowe testy reklam/IAP/multiplayer, zgód, zakupów pending/refund, offline i polityk dziecięcych; brak uruchomienia integracji bez jawnej konfiguracji użytkownika.

### 12.8. Bramy zgodności, bezpieczeństwa i wydajności

- **Android compatibility:** compile/target SDK, AGP/Gradle/NDK i Billing version wybierane jako zweryfikowany zestaw; liczby API 36/37, daty i wymagania z PDF należy potwierdzić w oficjalnych dokumentach przed wdrożeniem.
- **16 KB pages:** sprawdzenie ELF LOAD alignment wszystkich bibliotek własnych i vendorowych, test na emulatorze/urządzeniu z 16 KB page size, brak hard-coded PAGE_SIZE.
- **Thermal soak:** minimum 30-minutowe sesje na kilku klasach urządzeń; raport median/p95/p99 frame time, 1% low, RAM/GPU memory, temperatury, energii i throttlingu.
- **GPU matrix:** Adreno/Mali/Xclipse oraz fallback GLES; testy shader compile, device loss, memory pressure i unsupported extensions.
- **Native correctness:** testy referencyjne LUT/quantization, tolerancji numerycznej, SPSC race/lifetime, alokatora i JNI; testy fuzz parserów i asset archives.
- **Security:** sandbox, capability allowlist, path traversal, zip bomb, symlink/TOCTOU, deserialization, plugin supply-chain, SSRF, token leakage, tenant isolation i prompt injection.
- **Store compliance:** DCL, foreground service, permissions, privacy/consent, child safety, signing, Data Safety i deweloper verification; każdy release ma checklistę z datą i dowodem.
- **Performance gates:** brak regresji UI, render loop i preview; pomiary na realnych urządzeniach. Symulator jest uzupełnieniem, nie dowodem wydajności.

### 12.9. Mapowanie do istniejącej kolejności GF

| Etap GF | Rozszerzenie |
|---|---|
| GF-001 | Inwentaryzacja istniejącego Android UI, dwóch katalogów Android, adapterów, IR i testów; traceability wszystkich MOB/OMX IDs; sprawdzenie zależności i licencji |
| GF-002 | Wersjonowany Game IR/JSON IR, ECS schemas, scene/node/asset/build manifests, migrations, capability contracts |
| GF-003 | Offline journal, autosave, sync queue, idempotency, checkpoint/recovery, remote build jobs i artefact lifecycle |
| GF-004 | Game Wizard agents, AI Copilot, node graph compiler, scopes/approvals, koszt/thermal budgets |
| GF-008 | Prompt/voice/photo-to-game pipeline, IR compiler, no-code/hybrid authoring i patch-based generation |
| GF-009 | Android preview/runtime oraz adaptery Unity/Unreal/Godot; capability matrix i typed fallback |
| GF-010–013 | Smart Assets, 2D/3D, glTF/KTX2, audio/SFX/music/voice i localization |
| GF-014–015 | Local/cloud model registry, RAG, provider router, source/provenance, Git/BYOL workspace |
| GF-020–021 | Sandbox, fuzzing, DCL/licensing/privacy, thermal/GPU/performance QA, signing/release governance |
| GF-022 | Natywny Android Creator Studio, Compose, JNI/NDK, OMEGA-X runtime, sensory, adaptive layouts |
| GF-023 | Local/remote build workers, Cloud Forge, cache, pinned toolchains, BYOL i remote compute |
| GF-024 | Ostateczny podpisany APK/AAB oraz finalne buildy platformowe; etap pozostaje ostatni |

Nie dodawać równoległego etapu mobilnego, który omija istniejące GF. Wymagania mobilne są rozszerzeniami przypisanymi do istniejących etapów; GF-001 pozostaje aktywny, a GF-024 ostatnim etapem dostawy.

### 12.10. Kryteria produktu mobilnego — definicja ukończenia

1. Utworzyć na Androidzie co najmniej jedną kompletną grę 2D i jedną 3D bez pisania kodu.
2. Edytować tę samą grę w trybie No-Code i Hybrid bez utraty danych/ID.
3. Uruchomić oba projekty w izolowanym preview offline; testy nie mogą wykonywać dowolnego kodu natywnego.
4. Wyeksportować edytowalny projekt do co najmniej jednego silnika przez rzeczywisty adapter i zbudować go w legalnym środowisku BYOL.
5. Zainstalować dwie gry jako oddzielne aplikacje, uruchomić offline, zapisać/odtworzyć postęp i wykonać aktualizację bez utraty zapisów.
6. Potwierdzić 16 KB compatibility, podpisy, SBOM, licencje, bezpieczeństwo, wydajność i termikę na urządzeniach referencyjnych.
7. Przejść testy awarii: brak sieci, brak miejsca, brak RAM, throttling, crash w trakcie zapisu/builda, niedostępny provider, błędny asset i konflikt synchronizacji.

Każde kryterium ma status SPECIFIED, dopóki nie istnieje kod, uruchomiony test i zachowany dowód. Cele FPS, czasy generacji, rozmiary APK, koszty API i procentowe przyspieszenia z PDF pozostają targetami do pomiaru, nie gwarancjami.
