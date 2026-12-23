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
