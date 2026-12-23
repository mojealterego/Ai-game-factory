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

**Odbiór:** kompletna macierz wymagań, audyt drzewa repozytorium i raport różnic; testy walidatora macierzy.

### GF-002 — Factory Core i kontrakty
- Typowane modele domenowe, wersjonowanie schematów i migracje.
- Project/Game DNA/GDD, artefact references, content-addressed hashes.
- Tenant/project isolation i audyt.
- JSON Schema 2020-12 lub Protobuf; testy kompatybilności wstecznej.
- Zasada, że GDD jest dokumentem redakcyjnym, a Game DNA maszynowo walidowanym manifestem.

**Odbiór:** contract tests, migracje, deterministyczne round-trip serialization.

### GF-003 — Job Runtime i orkiestracja
- Trwała kolejka, scheduler, DAG executor, leases, heartbeats, outbox.
- Idempotencja, retry, pause/resume, cancellation, checkpoint/recovery i DLQ.
- Budżety czasu, tokenów, CPU/RAM/GPU i kosztu zewnętrznego.
- Symulacje awarii workera, opóźnień, duplikacji, reorder i utraty komunikatów.

**Odbiór:** testy crash/restart, exactly-once effect przy at-least-once delivery, brak utraty zaakceptowanych jobów.

### GF-004 — Agent OS A00–A61 i No-Code Agent Builder
- Agent manifests: rola, capability, tools, scopes, wersja, budżet, timeout, retries.
- Typed DAG editor/compiler, walidacja portów i typów, jawne limity pętli.
- Capability tokens związane z tenant/project/job/path/expiry.
- Pause/resume, approvals, wersjonowanie grafu, replay i inspekcja dowodów.
- Role agentów: Director, Planner, Research, Narrative, Systems, Code, Art, Audio, Engine, QA, Security, Repair i Release.
- Żaden agent nie może sam nadać sobie uprawnień, zatwierdzić publikacji ani ominąć policy engine.

**Odbiór:** contract, policy, concurrency, prompt-injection i adversarial tests.

### GF-005 — Research Lab, Reference & Ideation
- Baza gatunków, mechanik, referencyjnych gier, wzorców i źródeł.
- Batch ideation według theme, genre, mechanic, platform, perspective, art style i constraints.
- Warianty, mieszanie mechanik/gatunków, scoring i wybór.
- Research z cytowanymi źródłami, datą, confidence i prawami użycia.
- Eksport do GDD i Game DNA.

**Odbiór:** odtwarzalne zestawy idei, traceability źródeł i testy zgodności ograniczeń.

### GF-006 — Story World & Narrative Runtime
- World Bible, geography, history, politics, culture, factions i world rules.
- Character Bible: identity, personality, memory, goals, relations, secrets, arc.
- Main/side/dynamic/emergent events, canon, timeline, consequences i player choices.
- Branching graph, ending resolver, QTE, timed decisions, investigations i playable characters.
- Deterministyczny silnik stanu; LLM może tworzyć tekst w granicach kanonu, ale nie jest źródłem prawdy o stanie gry.
- Reachability, dead-end, continuity, replay i localization validation.

**Odbiór:** seed + event log daje ten sam state hash; wymagane zakończenia osiągalne; brak niezamierzonych soft-locków.

### GF-007 — Cinematic Interactive Drama Framework
- Flowchart fabuły, wybory, konsekwencje natychmiastowe i odroczone.
- Relacje i los postaci, przełączanie perspektyw, moral dilemmas.
- Camera Director, shot list, sequencer, environmental storytelling i cinematic replay.
- Performance manifest wiążący dialog, emocje, voice, facial/body animation.
- Adaptery do Sequencer/Timeline w silnikach, bez kopiowania zamkniętych rozwiązań.

**Odbiór:** testy ścieżek, kamer, synchronizacji i continuity; demonstrator interaktywnego dramatu.

### GF-008 — AI Game Builder & Game Compiler
- Prompt → Game Spec → Game DNA → System Design → code/assets/world → playable project.
- Kanoniczny Game IR i kompilatory do obsługiwanych engine adapters.
- Generowanie projektu z szablonu, patch-based iteration i diff.
- Kompilacja tylko dla zadeklarowanych capability; brak udawanego eksportu.
- Reproducible project snapshots i możliwość odzyskania projektu.

**Odbiór:** E2E od opisu do uruchamialnego prototypu w jednym wspieranym silniku.

### GF-009 — Engine Adapter Fabric
- Wspólny kontrakt: capabilities, validate_project, generate_project, import_assets, apply_scene_patch, run_tests, build.
- Godot jako pierwszy kompletny tor referencyjny do Android.
- Następnie Unity, Unreal, Cocos i Custom, każdy z osobnym toolchain i testami.
- Deklaracje wersji, targetów, formatów, headless support, narzędzi, wymagań sprzętowych i licencji.
- MCP/API adaptery do usług zewnętrznych (np. Ludo) tylko po sprawdzeniu dostępności i kontraktów.

**Odbiór:** contract suite per adapter, brak fałszywego PASS dla nieobsługiwanej capability.

### GF-010 — Asset Factory 2D
- Concept → Reference → Generation → Variation → Selection → Editing → Optimization → Metadata → Validation → Import.
- Concept art, postacie, środowiska, props, pojazdy, bronie, UI, ikony, sprites, tła, tekstury, materiały, VFX i grafiki promocyjne.
- Batch jobs, wersje, porównania, selekcja, edycja i lineage.
- Asset manifest z licencją, providerem, modelem, prompt revision, checksum i prawami komercyjnymi.

**Odbiór:** importowalne assety z metadanymi i walidacją formatu/licencji.

### GF-011 — 3D Asset Factory
- Text/image/multi-view/concept → mesh → segmentation → retopology → UV → textures/PBR → rigging → animation.
- LOD0–LOD3, collision, polygon/texture/material/draw-call budgets.
- Quality/performance checks i eksport GLB, FBX, OBJ, USD oraz adaptery silników.
- Round-trip test: materiały, UV, tekstury, animacje, kolizje i transformacje.
- Confidence/quality metrics; nie obiecywać geometrii bez ground truth.

**Odbiór:** referencyjne assety, raporty metryk, testy importu/eksportu i profili Android/PC.

### GF-012 — World & Environment Production
- Terrain/biome/vegetation/water/atmosphere/lighting pipelines.
- Geospatial/DEM/photogrammetry/point-cloud import z proweniencją i kontrolą licencji.
- Open-world partitioning, LOD/HLOD, streaming clusters, collision budgets.
- Historical reconstruction i Sci-Fi procedural environments jako rozszerzenia.
- Confidence maps i walidacja wobec ground truth.

**Odbiór:** powtarzalne sceny testowe, raport błędu rekonstrukcji i budżetów.

### GF-013 — Audio, Voice, Dubbing & Localization
- Music, soundtrack, ambient, SFX, footsteps, UI/cinematic sounds.
- TTS, voice generation, dubbing, lip-sync, dialogue timing i multilingual tracks.
- Provider routing według capability, licencji, consent, kosztu i latency.
- Audio timeline i synchronizacja z animacją/cutscenką.
- Prawa do głosu, zgody aktorów, voice-cloning policy i provenance.

**Odbiór:** synchronizacja timecode, poprawne licencje/zgody i testy jakości audio.

### GF-014 — AI Model Factory & Hugging Face Hub
- Cloud providers, OpenAI-compatible endpoints, generative media providers i local models.
- Model registry: architecture, quantization, size, context, RAM/VRAM, checksum, license, source, version, compatibility.
- Search → Model Card → Files → Compatibility → License → Quantization → Download → Verify → Import → Register → Activate.
- Resume, checksum, quarantine, deactivate/delete, storage quotas.
- GGUF dla kompatybilnych modeli językowych; nie traktować GGUF jako uniwersalnego formatu image/video/audio.
- Provider router: policy/licensing/privacy/capability/quality przed cost/latency; circuit breaker i fallback.

**Odbiór:** testy integralności, licencji, routingu, timeoutów i awarii providerów.

### GF-015 — Game Knowledge Hub & Git Workspace
- Knowledge: public docs, engine docs, API references, patterns, optimization, platform rules i project knowledge.
- Source tracking, evidence, tags, notes, confidence, version i project links.
- Git snapshots, commits, patch/diff, PR, issue, release tags i synchronizacja.
- Generated code/assets zawsze powiązane z wejściem, modelem/providerem i wersją.
- Nie wykonywać force-push ani automatycznego merge do chronionej gałęzi bez polityki.

**Odbiór:** odtworzenie projektu ze snapshotu, audyt proweniencji i testy konfliktów synchronizacji.

### GF-016 — Film & Animation Production Studio
- Taksonomia produkcji: film fabularny, serial, dokument, dziecięce/familijne, animacja 2D/3D, stop-motion, hybryda, interaktywne i immersyjne.
- Wieloosiowa klasyfikacja gatunków, odbiorców, formatu, techniki, stylu i ratingu; gatunek nie jest kategorią wiekową.
- Production planning: producent, reżyseria, scenariusz, casting, lokacje, DoP/camera, DIT/data wrangling, lighting/grip, scenografia, kostium, make-up, aktorzy, stunt, dźwięk, montaż, VFX, color, mastering i dystrybucja.
- Role/crew, call sheets, shooting schedule, shot lists, budgets, breakdowns, continuity, asset tracking i approvals.
- Dziecięce treści: workflow age-appropriate i review bezpieczeństwa treści; klasyfikacja produkcyjna nie zastępuje wymogów prawnych.

**Odbiór:** demonstrator planu produkcyjnego filmu/odcinka z rolami, harmonogramem, budżetem i continuity report.

### GF-017 — Virtual Production & Performance Capture
- Virtual camera, previs, techvis, scout, stage plan i LED volume workflows.
- Motion/performance capture: body, face, voice, retargeting i calibration.
- Timecode, genlock/sync, camera tracking, lens metadata, color pipeline i asset handoff.
- Integracja z Unreal/Unity i formatami wymiany.
- Consent, rights, actor data security i retention.

**Odbiór:** testowy pipeline od capture/recording do zsynchronizowanej sceny silnika.

### GF-018 — Cinematic Postproduction & Delivery
- Editorial timeline, conform, compositing, VFX, color grading, sound design/mix, subtitles, dubbing, mastering.
- Wersjonowanie cutów, review comments, approvals, media relinking i proxy/original workflow.
- Interchange formats i kontrola metadanych/timecode.
- Różne targety: cutscene realtime, pre-rendered cinematic, film/serial i social promo.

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

**Odbiór:** raporty z dowodami, brak regresji w holdout suite, replay i fault-injection tests.

### GF-021 — Security, IP, Consent & Governance
- RBAC/ABAC, least privilege, tenant/project isolation, secret manager, backend-only provider keys.
- Asset/model/code provenance, source/license registry, SBOM/AIBOM i generated-content metadata.
- Prompt injection, SSRF, command injection, path traversal, zip bomb, symlink, TOCTOU, race conditions i egress controls.
- Consent i prawa do wizerunku/głosu/performance capture; PII minimization i retention.
- Approval gates dla uploadu zewnętrznego, kosztów, licencji niepewnych, merge i publikacji.
- Nie deklarować „100% bezpieczne komercyjnie”; raportować ryzyko, źródła i status praw.

**Odbiór:** negative tests, secret scans, license gate tests, tenant isolation i audit evidence.

### GF-022 — Android Control Center & Web Workspace
- Android natywny jako centrum dowodzenia Factory API, Agent Runtime, Project Workspace, Cloud Workers, Model Registry i Build Farm.
- Project dashboard, War Room, approvals, graph editor, scene/asset inspector, logs, traces, QA i artifact downloads.
- Offline-first: lokalna baza, kolejka poleceń, synchronizacja, konflikty i resumable uploads.
- On-device inference tylko po resource lease; thermal/memory/Doze/lifecycle constraints.
- Ciężkie 3D, wideo i buildy kierowane do workerów; DeX/tablet/desktop layouts.
- Web workspace jako pełna powierzchnia produkcyjna.

**Odbiór:** testy offline/reconnect, lifecycle, conflict resolution, thermal/memory simulation i accessibility.

### GF-023 — Cloud Workers & Build Farm
- Engine-specific isolated workers, quotas, queue, cancellation, cleanup i network egress policy.
- Toolchain lock, source SHA, plugin/SDK versions, build manifest, reproducible build.
- BYOL/license binding i audyt legalności hostowanych buildów.
- Cache, retry, idempotency, artifact store, signing integration i cost estimates.
- Android APK/AAB, Web, Windows, Linux i inne platformy tylko dla adapterów z potwierdzonym wsparciem.

**Odbiór:** build rzeczywistego projektu, instalacja/test urządzenia, worker fault tests i provenance artefaktu.

### GF-024 — Release, Store Compliance & Final APK/AAB **OSTATNI ETAP**
- Pełny pipeline: Validate → Generate → Compile → Test → Package → Sign → Artifact.
- Realny plik APK/AAB, checksum, podpis, SBOM/AIBOM, source SHA i raporty.
- Install/update/uninstall/rollback, staged rollout, canary i release health gates.
- Sekrety podpisywania poza repozytorium i logami.
- APK/AAB dopiero po ukończeniu wymaganych etapów i bramek.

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


## 14. Aetheris Engine + Game Builder Studio PRO — rozszerzenie architektury

**Źródła:** `Architektura Nowego Silnika AI 2027.pdf` (65 stron), `Struktura Game Builder Studio PRO (1).pdf` (13 stron) oraz uzupełniające wnioski z `Analiza autorskich technologii Quantic Dream i uni...PDF`.  
**Status:** SOURCE_REQUIREMENT / ARCHITECTURE_PROPOSAL. Żaden kod z PDF nie jest dowodem implementacji w tym repozytorium.  
**Zasada:** Aetheris jest kandydatem na eksperymentalny backend/adapter silnika, a Game Builder Studio PRO jest mobilną powierzchnią produktu nad istniejącym Factory Core. Nie tworzyć równoległego systemu projektów, kolejki, pamięci, agentów ani rejestru zasobów.

### 14.1. Aetheris Engine — granice modułów

Proponowany workspace Rust ma cztery crate'y:
- `aetheris-core`: deterministyczne typy matematyczne, ECS, identyfikacja zasobów, transakcyjny dziennik zmian, snapshoty, undo/redo i RQL.
- `aetheris-render`: kamera, render scene graph, backend `wgpu`, 3D Gaussian Splatting jako osobna ścieżka prezentacji, telemetria GPU/NTC i shader pipeline WGSL.
- `aetheris-agent`: typowane kontrakty narzędzi, Planner/SceneArchitect/ShaderEngineer/QaAuditor, bezpieczny router LLM oraz serwer MCP JSON-RPC 2.0 przez stdio.
- `aetheris-editor`: natywna aplikacja edytora, viewport, hierarchia sceny, inspector, transakcje, diagnostyka i chat.

**Integracja z GF:**
- GF-002: typy sceny, ECS i serializowane kontrakty muszą mapować się na kanoniczny Game IR; nie ustanawiać konkurencyjnego formatu projektu.
- GF-003: transaction log może dostarczać lokalny undo/redo, ale nie zastępuje durable job queue, outbox, lease ani recovery.
- GF-004: orkiestrator Aetheris jest adapterem wykonawczym Agent OS, nie osobnym systemem uprawnień.
- GF-009: Aetheris trafia do Engine Adapter Fabric jako eksperymentalny target dopiero po przejściu contract suite.
- GF-020: renderer, ECS, RQL i MCP wymagają testów deterministycznych, fuzzingu parserów, fault injection i testów wydajności.

### 14.2. Aetheris — korekty inżynieryjne wymagane przed uznaniem projektu za silnik

1. FNV-1a może służyć do szybkich hashy identyfikacyjnych/cache, ale nie do integralności, podpisu ani ochrony przed kolizjami przeciwnika. Artefakty i manifesty wymagają kryptograficznego SHA-256 lub zatwierdzonego następcy.
2. Transakcyjny dziennik musi definiować atomowość, izolację, konflikty, kolejność commitów, crash recovery, ograniczenia rozmiaru, wersję schematu i testy współbieżności. Samo undo/redo nie jest dowodem STM.
3. RQL musi mieć gramatykę, parser bez eval, limity głębokości/liczby wyników, typowanie, kontrolę zakresów i testy injection/fuzz.
4. MCP stdio musi oddzielać stdout protokołu od logów, walidować JSON-RPC, ograniczać rozmiary komunikatów, egzekwować allowlist narzędzi i capability scopes oraz nie przyjmować arbitralnych poleceń powłoki.
5. Agent Planner nie może wykonywać dowolnego kodu ani przyznawać sobie uprawnień. Każde narzędzie ma schemat wejścia/wyjścia, timeout, budżet, idempotency key i politykę zatwierdzeń.
6. Renderer z prostymi prymitywami/3DGS nie jest pełnym rendererem produkcyjnym PBR/RT. Należy rozdzielić demonstrator viewportu, renderer referencyjny i docelowy backend produkcyjny.
7. Gaussian Splatting nie zastępuje automatycznie geometrii kolizyjnej, NavMesh, animowalnych meshów ani materiałów fizycznych. Wymaga osobnego importu/konwersji i walidacji.
8. Nie przyjmować wersji wgpu, egui, tokio, rmcp ani dat premier z PDF bez pinowania rzeczywiście dostępnych wersji i uruchomienia build/test na repozytorium.

### 14.3. Game Builder Studio PRO — moduły produktu Android

Warstwa aplikacji ma być podzielona na funkcjonalne moduły, ale korzystać z jednego Factory Core:
- Project Hub / Game Wizard / profile Indie, AA Narrative i AAA Cinematic.
- Agent Studio: czat, statusy agentów, approvals, MCP tools i historia decyzji.
- Flowchart Editor: typowany DAG wyborów, zmienne stanu, warunki, QTE, zakończenia i walidator osiągalności.
- Cinematic Studio: timeline, Popcorn-style virtual camera, shot list, sequencer i preview.
- Dubbing & Lip-Sync: dialog tracks, lokalizacja, phoneme timing, voice consent i blendshape mapping.
- SFX/Audio Studio: bank efektów, routing audio, miks, spatial audio i podgląd o niskiej latencji.
- Scene Viewport: glTF 2.0/GLB, PBR preview, selekcja, inspektor i budżety zasobów.
- Exporter: Godot/Unity/Unreal przez oddzielne, wersjonowane adaptery i legal gates.
- Policy & Safety: licencje, provenance, AI content reporting, review i approvals.
- Knowledge Base: referencyjne materiały narracyjne/techniczne, z pochodzeniem i kontrolą wersji.

Wybór profilu Indie/AA/AAA steruje budżetem pamięci, liczbą agentów, jakością assetów, pipeline audio, targetami platform, zakresem testów i wymogami build farm. Profil nie może automatycznie kupować licencji ani włączać płatnych usług.

### 14.4. Referencje Quantic Dream — zakres bez kopiowania technologii

Wzorce z materiału mają być przełożone na neutralne funkcje:
- branching narrative: DAG, persistent state, widoczne i niewidoczne wybory, konsekwencje i testy ścieżek;
- performance capture: synchronizacja audio/wideo/body/face, cleanup danych, retargeting i mapowanie blendshape;
- cinematic camera: shot grammar, virtual camera, timeline, lens metadata i continuity;
- rendering: PBR metallic-roughness/ORM, fotometryczne jednostki światła, profile VRAM i skalowanie jakości;
- QTE: warianty wejść, fail-forward i testy osiągalności;
- lokalizacja: dialogi, akcenty, napisy, dubbing i synchronizacja lip-sync.

To są wzorce funkcjonalne, nie dostęp do zamkniętego silnika Quantic Dream, jego kodu, narzędzi, danych aktorów ani materiałów chronionych. Wszystkie dane performance capture wymagają zgód, ograniczeń dostępu, retencji i audytu.

### 14.5. Android, modele i bezpieczeństwo dostawy

- Natywne moduły C/C++ muszą mieć testy 16 KB ELF/ZIP alignment i sprawdzanie dynamicznego rozmiaru strony; nie hardkodować 4096.
- Długie pobieranie modeli/assetów realizować przez WorkManager/UIDT z obsługą przerwania, wznowienia, braku miejsca i ograniczeń czasu usług.
- Sekrety i dane wrażliwe przechowywać przez Android Keystore + zatwierdzoną bibliotekę kryptograficzną; nie dodawać nowych zależności wyłącznie na podstawie wersji podanych w PDF.
- AI packs muszą rozdzielać wagi modeli od wykonywalnego kodu i bibliotek natywnych zgodnie z regułami aktualnej platformy.
- GGUF traktować jako niezaufane wejście: limit rozmiaru, walidacja metadanych, checksum, allowlist źródeł, izolacja parsera i zakaz wykonywania szablonów/treści jako kodu.
- Raporty bezpieczeństwa AI obejmują testy promptów, filtry wejścia/wyjścia, raportowanie treści, testowe konta recenzenckie i audyt logów z redakcją danych.
- Target API, AGP, NDK, Google Play policies, foreground-service limits, limity asset packs oraz status bibliotek Android muszą być sprawdzone w oficjalnych źródłach w chwili wdrożenia.

### 14.6. Kryteria akceptacji rozszerzenia

1. Aetheris workspace kompiluje się w trybie release i przechodzi testy jednostkowe/integracyjne dla ECS, transakcji, RQL, MCP i narzędzi agentów.
2. Testy deterministyczne potwierdzają identyczny hash stanu dla identycznego wejścia/seed w zdefiniowanym środowisku.
3. Fault injection obejmuje przerwanie procesu podczas transakcji, uszkodzony snapshot, duplikat żądania, konflikt zapisu, timeout agenta i błędny komunikat MCP.
4. MCP przechodzi testy zgodności JSON-RPC, limitów, błędów, izolacji stdout/stderr i odmowy nieautoryzowanych narzędzi.
5. Aetheris może zaimportować/wyeksportować kanoniczny Game IR bez utraty ID, typów i semantyki; niezgodność jest raportowana, nie ignorowana.
6. Game Builder Studio PRO przeprowadza pełny przepływ projektu: utworzenie → graf narracji → scena → assety → preview → QA → eksport przez rzeczywisty adapter.
7. Android ma kompletne stany Idle/Loading/Success/Empty/Error, trwały autosave, wznowienie zadań, kontrolę pamięci i obsługę offline.
8. Profile Indie/AA/AAA mają osobne budżety i testy; nie deklarują wsparcia AAA bez działającego toolchainu, rendererów, audio i build farm.
9. Każdy model, asset, głos, plugin i zależność ma licencję, checksum, provenance oraz status dopuszczenia do komercyjnego wydania.
10. Wszystkie testy krytyczne uruchamia CI lokalnie; roadmapa może otrzymać status TESTED dopiero po zapisaniu raportu, komendy, wersji środowiska i wyniku.

### 14.7. Zasada kolejności

Wymagania AET i GBS są przypisane do GF-001–GF-024. Nie tworzą etapu równoległego i nie zmieniają kolejności. GF-001 ma najpierw sprawdzić, które kontrakty, moduły Android, narzędzia agentowe, adaptery i testy już istnieją. Żadna funkcja z tej sekcji nie otrzymuje statusu IMPLEMENTED/TESTED/INTEGRATED bez dowodów. GF-024 pozostaje ostatnim etapem dostawy APK/AAB.
