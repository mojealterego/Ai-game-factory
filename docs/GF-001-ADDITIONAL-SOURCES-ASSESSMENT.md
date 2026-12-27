# GF-001 — Ocena dodatkowych źródeł produkcyjnych i badań Game Builder

**Data audytu:** 2026-12-27  
**Źródła:** Quantic Dream / MCP / CI (11 stron), Film i animacja (8 stron), Game Builder Research 6 (17 stron), Game Builder Research 7 (11 stron).  
**Łącznie:** 47 stron przejrzanych; wymagania zmapowane do macierzy.

## 1. Quantic Dream engine, MCP i CI/CD — 11 stron

Raport łączy dwie klasy materiału: przykłady publicznych narzędzi/CI oraz historię i praktyki Quantic Dream. Nie należy utożsamiać publicznych wzorców z prywatnymi narzędziami QD.

**Wzorce możliwe do zastosowania w AGF:**
- wspólny MCP/tool adapter jako warstwa semantyczna nad API silnika; MCP i gRPC są komplementarne, nie wykluczają się;
- headless engine build/test w odizolowanych workerach;
- konteneryzowane toolchainy i pipeline-as-code;
- test runner z raportami maszynowymi i artefaktami dowodowymi;
- rozdzielenie editor bridge od server-side orchestration.

W repo AGF jest sześć GitHub Actions workflow, istnieją engine/build-worker interfaces i katalog 30 serwerów MCP. Nie znaleziono TeamCity Kotlin DSL, barichello Godot CI Docker images ani realnego Godot/Unreal Editor build w workerze. Katalog MCP nie stanowi dowodu, że serwer został uruchomiony.

**Quantic Dream:** PDF opisuje własny silnik, performance capture, ROM, face/body capture, cleanup, animację, portowanie, Paris/Montreal oraz projekty wydawnicze. Zasada audytu: publicznie opisane praktyki performance capture i cinematic production mogą być mapowane jako pipeline references. Wewnętrzne nazwy narzędzi, dokładny stos renderujący, wewnętrzna architektura silnika, lokalizacja repozytoriów i odpowiedzialność oddziałów pozostają niepotwierdzone, chyba że podano pierwotne źródło. Sam PDF podkreśla, że część wewnętrznych szczegółów nie jest publikowana.

Wersje i wymagania instalacyjne w sekcjach MCP/CLI są zależne od daty. Należy preferować bieżące źródła producenta i konkretne release manifesty (np. bieżący Unity CLI i aktualny unreal-mcp-cli), a nie kopiować do AGF historyczne Node/.NET/engine version pins z raportu.

## 2. Film, animacja i Quantic Dream — 8 stron

Raport dostarcza użytecznej mapy workflow:
- preprodukcja: scenariusz, storyboard, animatic, budżet, harmonogram, art direction;
- produkcja: layout/kamera, modelowanie/rigging, keyframe i performance capture, retargeting/cleanup, VFX;
- postprodukcja: montaż, compositing, grading, dubbing/ADR, Foley, muzyka i miks;
- cutscene integration: synchronizacja narracji i gameplay, import do silnika, debugging, final build.

Zidentyfikowane role: producent/cinematic producer, creative/cinematic director, narrative designer/writer, storyboard/concept artist, camera/layout, animator/technical animator, mocap team, VFX, sound designer, composer, editor i technical director.

Raport opisuje także age/target-audience considerations dla animacji dziecięcej. W AGF można przełożyć to na deklaratywne profilowanie odbiorcy, klasyfikację treści i review gate; nie jest to jednak automatyczny system klasyfikacji wiekowej ani rating ESRB/PEGI. Wymaga osobnego, sprawdzonego zestawu reguł i procesu akceptacji.

AGF ma branching narrative, scene/camera cue contracts, audio/dubbing stages i role-based agent primitives. Nie wykazano jednak rzeczywistego mocap capture/cleanup, retargeting, cinematic editor Sequencer/MRG, render farm, voice actor session management, final mix ani complete audiovisual cutscene E2E.

## 3. Poszukiwanie najlepszego Game Buildera AI (6) — 17 stron

Wnioski architektoniczne:
- wybór narzędzia rozpoczyna się od platformy, kamery, stylu, sterowania/game feel, zespołu i wymaganego poziomu dostępu do kodu;
- porównania Rosebud, Revolt, World Labs/Marble, Makko, Reblin, Autonomix, Unreal PCG, Motion Design, ElevenLabs i QA bots są kandydatami do kwalifikacji, a nie gotową listą integracji;
- rozdzielać cloud product, local tool, plugin, API, MCP, CLI i format eksportu; sam opis produktu nie dowodzi API lub prawa do komercyjnego użycia;
- TTG, token, koszty, local GPU ROI, adoption rates, benchmarki modeli i dane rynkowe muszą być oznaczone UNVERIFIED do czasu reprodukowalnych testów/primary sources;
- przykłady Object Pooling, Observer, State Machine i Factory są edukacyjnymi wzorcami, nie automatycznym dowodem jakości produktu ani gotowym systemem gry;
- QA bot/exploration i Unreal ML Agents mogą wspierać testowanie, ale zaliczenie wymaga powtarzalnego runtime evidence i mierzalnego wyniku.

Późniejsze strony proponują ApexForge i szereg agentowych obszarów (narrative/world, PCG, cinematic, voice, difficulty telemetry). W AGF należy je traktować jako wymagania cross-cutting przypisywane do istniejących GF. Nie tworzyć osobnego produktu ApexForge.

## 4. Poszukiwanie najlepszego Game Buildera AI (7) — 11 stron

Dodatkowe wnioski:
- Memento/SaveGame snapshot jest wzorcem checkpoint/recovery, ale prawdziwe save system wymaga versioned schema, migration, atomic writes, checksums, load validation i crash recovery;
- existing AGF `CheckpointsManager` przechowuje snapshots w `Map` procesu i jest tylko partial/in-memory implementation, a nie trwały SaveGame;
- Unreal Autonomix/T3D Injection, Blueprint editing, PCG, Motion Design, ElevenLabs/MetaHuman lip-sync i Data Logger/DDA są źródłami kandydatów; przed włączeniem konieczna kontrola upstream, exact version, license, security, API i E2E;
- telemetria trudności wymaga wersjonowanych eventów, prywatności, ograniczenia danych i eksperymentalnej walidacji. Prosty difficulty metric nie może zmieniać gry bez policy/approval.
- źródłowe wartości o liczbie narzędzi, benchmarkach modeli, ROI i komercyjnych prawach do outputów są twierdzeniami raportu, nie zatwierdzonymi faktami.

## 5. Deduplikacja i status

Te cztery źródła wzmacniają istniejące obszary: MCP/CI, engine adapters, research/capability registry, cinematic pipeline, audio, narrative, QA, save/checkpoint, privacy/IP i telemetry. Nie uzasadniają osobnego silnika, osobnego Game IR, odrębnego Agent OS ani nowej roadmapy produktu.

Dokumenty źródłowe i ich wszystkie strony zostały dodane do `config/gf001-traceability.json`. Twierdzenia o wewnętrznych technologiach QD, przyszłych wersjach i datach, narzędziach community, prawach komercyjnych, TTG, kosztach i wynikach LLM pozostają UNVERIFIED, dopóki nie istnieje niezależny dowód pierwszorzędny.
