# Rejestr źródeł i ekstrakcja wymagań — paczka OMEGA Game Studio

**Repozytorium:** `mojealterego/Ai-game-factory`  
**Gałąź:** `main`  
**Zakres:** GF-001 — audyt źródeł i requirement traceability  
**Status:** analiza dokumentów wykonana; wymagania zapisane jako SPECIFIED, nie jako implementacja.

## 1. Inwentarz paczki i integralność

| Źródło | Zakres | SHA-256 | Ocena |
|---|---|---|---|
| `01_OMEGA_Game_Builder_Android_v1.1.pdf` | 28 stron, natywny Android Game Builder, UGDL, edytor, engine adapters, APK | `c451065afa877c7f6a3eb973ebd72fa8cb16fc327ef9b0ca3b9d6e58a813e4a9` | SPECIFIED |
| `02_OMEGA_Cinematic_Game_Builder_Android_v1.1.pdf` | 35 stron, CNDL, cinematic drama, runtime, kamera, mocap, audio, CineMatrix | `7847a801182cc1f4f0f26af40a0bc5dcbef5fdcdacd520bdc619e7ba711abf7f` | SPECIFIED |
| `OMEGA_02_GAME_STUDIO_GLS_GQP.pdf` | 594 stron, 16 dokumentów źródłowych, GLS/GQP, silnik zunifikowany, OCAF i inne architektury | `04584be8385fc28da9d0e9291fdeeec8b00545d58d6843f5a7f2cf7cb27125a8` | ARCHIVE / CLAIMS UNVERIFIED |
| `MONSTRUM_GAME_V22_RECONSTRUCTED.md` | jawne skończone gry, alpha-beta, MCTS UCT, ograniczenia | `c50afc24e389be9b92dac69eb4fed125b02854bf` (wartość deklarowana w pliku źródłowym) | RECONSTRUCTED / LIMITED |
| `IMANDRAX_FINITE_GAMES_20261126.md` | checker Nash, enumerator czystych równowag, solver zero-sum 2×2 | SHA pliku źródłowego nie został tu utrwalony | COMPUTED_EXACT / NOT_FORMALLY_PROVED |
| `MakingGames.pdf` | 365 stron, edukacyjne gry Python/Pygame i przykłady | `da538577ef5be12f10fdaf4e2cc8f6fed1eb2826ff8181a8d094911fc9d9ef18` | LEARNING SOURCE / LICENSE RESTRICTED |
| `Poszukiwanie Najlepszego Game Buildera AI.pdf` | raport porównawczy narzędzi, 18 stron | `5deb0025abbaa5c6b70209581d715ca421e91e9794c5802132dfa95486ecb371` | RESEARCH / VERIFY CLAIMS |
| `Poszukiwanie Najlepszego Game Buildera AI (1).pdf` | raport porównawczy, 17 stron | `4485445047f221784c22f4da919f2149e2a95726303cde375781eb7f353a12de` | RESEARCH / VERIFY CLAIMS |
| `Poszukiwanie Najlepszego Game Buildera AI (2).pdf` | raport porównawczy, 11 stron | `5dceb9fe4bf161b3bcd08921106c0ea5f8513d54bf83c746a3da46b2d2cbea94` | RESEARCH / VERIFY CLAIMS |
| `Poszukiwanie Najlepszego Game Buildera AI (3).pdf` | raport porównawczy, 18 stron | `14961259a5f56ba91025991d48d7b83057fa982e73c461a9efa0b77d515c14` | RESEARCH / VERIFY CLAIMS |

Cztery raporty porównawcze AI Game Builder mają różne rozmiary i SHA-256. Nie są kopiami identycznymi bajt w bajt. Wymagają deduplikacji semantycznej, porównania różnic i weryfikacji twierdzeń, a nie odrzucenia jako duplikatów.

## 2. Wymagania architektoniczne z OMEGA Game Builder v1.1

### GB — niezależny Android Game Builder

1. Natywne dotykowe IDE Android ARM64, local-first, bez obowiązkowego konta i chmury.
2. Pro-Code, No-Code i Hybrid pracują na wspólnej reprezentacji UGDL.
3. Text-to-Game przekształca opis w GDD, graf i zadania produkcyjne; ręczny tryb działania bez LLM pozostaje dostępny.
4. Wejścia: tekst, dokumenty, grafy, kod, zdjęcia, audio, modele 3D i referencje.
5. Wyjścia: edytowalny projekt, grywalny preview, źródła i oddzielny podpisany APK.
6. 2D, 2.5D, 3D; gatunki i perspektywy jako profile danych, nie oddzielne aplikacje.
7. UI Android: Compose; viewport 2D/3D w osobnym surface; grafy, inspector, timeline, console, build dashboard.
8. Core Rust dla schema, graph, compiler, asset validator, scheduler, provenance i journal; adaptery platformy Android dla SAF, Keystore, PackageInstaller, telemetry, audio i camera.
9. Rozdzielone procesy UI/core, model-service, render-preview i build-worker; kontrolowana komunikacja IPC, backpressure i identyfikatory zasobów zamiast kopiowania dużych payloadów.
10. Preview działa w izolacji i nie wykonuje dowolnego kodu w UID kreatora.
11. Engine adapters tłumaczą UGDL do natywnych scen, materiałów, skryptów i ustawień. CapabilityMatrix określa obsługiwane targety, hosty, renderery, języki, pluginy i ograniczenia.
12. Nieobsługiwana capability ma zwrócić typed error lub jawnie zaakceptowaną degradację — nigdy fikcyjny sukces.

**Główne kryterium produktu z tomu I:** utworzyć dwie różne gry na urządzeniu, zainstalować jako odrębne pakiety, uruchomić offline i aktualizować bez utraty zapisów. To kryterium pozostaje SPECIFIED do czasu wykonania testu na urządzeniu.

## 3. Wymagania z OMEGA Cinematic Game Builder v1.1

### CD — cinematic interactive drama

1. Osobny, wyspecjalizowany kreator używający wspólnego Factory Core i UGDL oraz języka CNDL.
2. CNDL obejmuje akty, rozdziały, sceny, obsadę, lokacje, fakty, relacje, dowody, dialogi, beaty, wybory, QTE, ujęcia, timeline i zakończenia.
3. Kanon i warunki są typowanym AST; bez arbitralnego eval i bez możliwości nieautoryzowanej zmiany zablokowanego kanonu.
4. Narrative Causality Engine przechowuje deterministyczny stan, przyczynowość, konsekwencje i reachability.
5. Runtime jest prawdziwą grą 3D z kontrolą gracza, eksploracją, kamerą i animacją, a nie liniowym filmem z przyciskami.
6. QTE, dialog, wybory, replay, save i różne konsekwencje są elementami runtime.
7. Camera Director, shot list, Sequencer/Timeline, blocking, światło, focus, exposure i jawne metryczne osie.
8. Performance capture oddziela body, face i voice; wymagane identity/continuity, zgody i prawa do materiału aktora.
9. Dubbing PL, voice takes, timecode, audio cues, lip-sync i synchronizacja.
10. Film i gra mogą dzielić identyfikatory aktorów, kamer i triggerów, ale timeline filmu jest liniowy, a graf gry warunkowy.
11. Eksport MP4 nie jest eksportem gry. APK musi zawierać działającą rozgrywkę, zapis i interakcję.
12. Film-to-game / Book-to-AAA wymaga source map, offsets, confidence, review konfliktów kanonu, CNDL, reachable-state report, runtime event trace i niezależnego APK.

**Kryterium odbioru z tomu II:** niezależna gra z co najmniej trzema scenami, przejściem eksploracyjnym, dialogiem, QTE, zapisem i różnymi konsekwencjami.

## 4. CineMatrix / Media Fabric / Omniverse — wspólne wymagania

- Creative Scene Graph z postaciami, lokacjami, props, kamerą, światłem, referencjami, rights_ref, timeline i zależnościami.
- Hierarchia produkcyjna: film → akt → sekwencja → scena → ujęcie → beat → micro-beat.
- ScenePlan i ShotSpec z stable IDs, start_tick, duration_ticks, camera/lens/focus/exposure/light, blocking, actor action, wardrobe, environment, state transitions, audio cues, continuity constraints, rights i quality policy.
- Czas i współrzędne muszą mieć jawne jednostki; czasy reprezentowane deterministycznie.
- Wspólny typed Media DAG dla NLE, VFX, CGI, koloru, dźwięku i AI; przeliczanie tylko zmienionego podgrafu.
- Wersjonowane timeline, source media, proxy/original, PTS, sample rate, stems, color space i synchronizacja.
- Lokalny deterministyczny renderer i import klipów są niezależną ścieżką od generacji dyfuzyjnej.
- Zewnętrzny Render Gateway (np. ComfyUI) jest opcjonalnym adapterem/workerem, nie wymogiem podstawowego działania.
- Android CineMatrix: Compose, Room/SQLite, Media3/MediaCodec, Rust orchestration, JNI/NDK i opcjonalne zdalne render workery; nie przenosić automatycznie WinUI/XAML/MSIX/EF Core.
- Unified Memory Lease Broker ma arbitrować RAM/VRAM i czas procesora/GPU, z priorytetami, rezerwacjami, limitami, cancellation i checkpointami.
- Dual-GGUF jest profilem współbieżności dwóch kwalifikowanych modeli, a nie gwarancją, że dowolne dwa modele zmieszczą się w pamięci telefonu.
- Temporal consistency i bank tożsamości obejmują wersje postaci, twarzy, głosu, ubioru, lokacji i propsów oraz ich digesty.
- Adapter musi raportować utratę kontroli/nieobsługiwane parametry, nie symulować dokładności, której backend nie zapewnia.

## 5. GLS/GQP i OMEGA-X — status integracji

Archiwum 594 stron zawiera 16 dokumentów, w tym GLS, GQP-AI, zunifikowany silnik, GeoDepth, TGAI, OCAF i dwa tomy Game Builder. Materiały deklarują m.in. 29-modułową architekturę Python, geodezyjną syntezę terenu, grafy/topologię, otwarte światy, historyczne rekonstrukcje, Sci-Fi, strumieniowanie i eksport do silników.

Wymagania do dalszego audytu:
- odtworzyć rzeczywisty manifest modułów i import graph;
- ustalić, które algorytmy mają standardowe matematyczne definicje, a które są autorskimi hipotezami;
- zweryfikować każdy benchmark i deklarowany wynik na niezależnych danych;
- oddzielić WGS84/DEM/photogrammetry i standardową geometrię od deklaracji o GQP, C60, rozmaitościach i operatorach;
- przeprowadzić testy numeryczne, własnościowe i porównawcze z referencyjnymi pipeline'ami GIS/terrain;
- wpiąć GLS jako opcjonalny World/Environment Adapter dopiero po przejściu kontraktów.

Nie wolno traktować deklaracji typu „0 ms”, „centymetrowa dokładność”, „AAA export”, „100% coverage” ani wyników z archiwum jako potwierdzonych bez reprodukowalnych testów i danych wejściowych. Sam fakt, że dokument zawiera kod lub tabelę wyników, nie potwierdza, że repozytorium, środowisko i testy istnieją w aktualnym stanie.

## 6. Teoria gier — granice modułów

### MONSTRUM v22A

- Skończone, jawne, dwuosobowe, naprzemienne, deterministyczne gry o sumie zerowej z pełną informacją.
- Walidacja grafu, limity 4096 węzłów, 64 dzieci i głębokości 64.
- Alpha-beta zwraca ruch, payoff i liczbę odwiedzonych węzłów.
- MCTS UCT jest heurystyczny, seeded, ograniczony do 20 000 iteracji i nie gwarantuje optimum.
- Nie daje uprawnień, nie wykonuje kodu i nie jest ogólnym solverem wszystkich gier.
- 22 testy w izolowanym katalogu przeszły; pełna regresja hosta, integracja i produkcja nie zostały potwierdzone.

### ImandraX finite games

- Checker Nash i enumerator czystych równowag dla macierzy do 16×16.
- Solver zero-sum dokładnie 2×2, arytmetyka wymierna z limitem 2048 bitów.
- Checker ocenia oczekiwane wypłaty, najlepsze odpowiedzi i regret; enumerator czystych równowag nie wylicza wszystkich równowag mieszanych.
- Status COMPUTED_EXACT / NOT_FORMALLY_PROVED; pełny ImandraX OPEN.
- Nie rozszerzać tych funkcji do wieloosobowych gier lub dowolnych macierzy bez odrębnej specyfikacji i dowodów.

Integracja z Factory: oba silniki pozostają osobnymi adapterami Game Systems/Simulation. Wynik solvera nie może bezpośrednio zmieniać ekonomii gry, RNG ani stanu produkcyjnego bez walidowanego kontraktu.

## 7. Materiał edukacyjny i licencja

`Making Games with Python & Pygame` autorstwa Al Sweigart jest opublikowane na CC BY-NC-SA 3.0 US. Wymaga:
- atrybucji;
- niekomercyjnego wykorzystania;
- ShareAlike dla utworów zależnych.

Factory może użyć książki jako materiału edukacyjnego i źródła inspiracji dla niezależnych ćwiczeń. Nie kopiować kodu/przykładów do komercyjnego produktu ani nie tworzyć komercyjnych pochodnych bez odrębnego pozwolenia/licencji. Każdy importowany fragment kodu musi przejść provenance i license gate.

## 8. Raporty rynku AI Game Builder — zasady weryfikacji

Cztery raporty są różnymi wariantami, nie identycznymi kopiami. Zawierają porównania platform i twierdzenia o możliwościach/udziale rynku. Są materiałem badawczym, nie źródłem prawdy o aktualnych funkcjach i API.

Dla każdego wskazanego dostawcy należy utrwalić: oficjalny URL, datę weryfikacji, dostępność produktu, API/SDK, eksport źródeł, ograniczenia, ceny/limity, licencję komercyjną, politykę danych i test adaptera. Wartości rynkowe i procenty bez oryginalnego badania/metodologii otrzymują status UNVERIFIED.

## 9. Macierz traceability dla tej paczki

| ID | Wymaganie | Obszar roadmapy | Status dowodowy |
|---|---|---|---|
| OGB-001 | Android-first local-first Game Builder | GF-022, GF-008 | SPECIFIED |
| OGB-002 | UGDL wspólny dla Pro/No/Hybrid | GF-002, GF-008 | SPECIFIED |
| OGB-003 | Isolated preview i podział procesów | GF-021, GF-022, GF-023 | SPECIFIED |
| OGB-004 | CapabilityMatrix i typed degradation | GF-009 | SPECIFIED |
| OGB-005 | Offline native build acceptance | GF-023, GF-024 | SPECIFIED |
| OCG-001 | CNDL i Narrative Causality Engine | GF-006, GF-007 | SPECIFIED |
| OCG-002 | ScenePlan/ShotSpec i Camera Director | GF-007, GF-016, GF-017 | SPECIFIED |
| OCG-003 | Performance capture, dubbing, lip-sync | GF-013, GF-017, GF-018 | SPECIFIED |
| OCG-004 | CineMatrix shared Media Fabric | GF-010–GF-018 | SPECIFIED |
| OCG-005 | Book-to-game source map and branching | GF-006–GF-008 | SPECIFIED |
| GLS-001 | Geospatial/terrain/open-world adapter | GF-012 | ARCHITECTURE_PROPOSAL |
| GLS-002 | GQP topology/geodesic claims | GF-012, GF-019 | UNVERIFIED |
| GAME-TH-001 | MONSTRUM finite-game adapter | GF-019 | LIMITED / ISOLATED TESTS |
| GAME-TH-002 | ImandraX finite-game adapter | GF-019 | COMPUTED_EXACT / NOT_FORMALLY_PROVED |
| EDU-001 | Pygame educational examples | GF-005 / Knowledge Hub | LICENSE RESTRICTED |
| MARKET-001 | External AI builder comparison | GF-005, GF-009, GF-014 | RESEARCH / UNVERIFIED |

## 10. Decyzje i nierozstrzygnięte kwestie

1. Game Builder i Cinematic Game Builder powinny być dwiema powierzchniami produktu nad wspólnym Factory Core, a nie dwiema kopiami orkiestracji, pamięci, provider registry i Build Factory.
2. UGDL jest językiem projektu gry; CNDL jest wyspecjalizowaną warstwą narracyjną, mapowaną do wspólnego IR/SceneGraph.
3. Filmowy timeline i interaktywny graf narracyjny pozostają różnymi modelami wykonawczymi.
4. Media DAG, Creative Scene Graph, Asset Graph i Narrative Graph mają mieć jawne relacje/adaptery; nie sklejać ich w jeden nieokreślony graf.
5. Android-first oznacza natywny edytor i lokalne workflow, ale nie obiecuje pełnego renderowania AAA, kompilacji każdego silnika ani dowolnego modelu na telefonie.
6. Zero-budget oznacza brak obowiązkowych płatnych usług; nie oznacza zerowych kosztów energii, pamięci, licencji, storage ani pracy.
7. APK/AAB pozostaje końcowym etapem dostawy, zgodnie z kolejnością użytkownika.
8. OMEGA Studio/GLS/GQP, MONSTRUM i ImandraX nie są automatycznie włączone jako działające zależności. Każdy wymaga audytu repozytorium, licencji, kontraktu i testów.
9. Nie zmieniono statusu żadnej funkcji na IMPLEMENTED/TESTED/INTEGRATED/PRODUCTION_READY na podstawie samych dokumentów.

## 11. Następny krok GF-001

Włączyć wszystkie identyfikatory z tej macierzy do pełnej macierzy repozytorium i sprawdzić, czy istniejące pliki/kod/testy je realizują. Następnie wykazać luki i konflikty z wcześniejszymi wymaganiami. Nie rozpoczynać GF-002 ani nie oznaczać GF-001 jako zakończonego bez audytu repozytorium i testowalnej macierzy.


## 12. Nowe źródła: Quantic Dream, MCP/CI-CD, film i animacja

### 12.1 Inwentarz i integralność

| Źródło | Zakres | SHA-256 | Status |
|---|---|---|---|
| `Analiza autorskich technologii Quantic Dream i uniwersalnych architektur.pdf` | 11 stron; MCP, CI/CD, Godot/Unity/Unreal, historia i wzorce technologiczne Quantic Dream, performance capture, Vulkan, rozproszone zespoły | `ffaf8ad223cbc0fe458e07a46ca8c18ea032a7abab6b0479835c17ca09f5db9e` | SOURCE_REQUIREMENT / RESEARCH |
| `01_BADANIE_FILM_ANIMACJA_QUANTIC_DREAM_ODZYSKANY-2.pdf` | 8 stron; gatunki animacji, role filmowe, fazy produkcji, animacja 2D/3D, cutscenki, diagramy pipeline i zespołów | `9a13c3c624475d623fc07561db01e8879c523902bc7ca8f8b7d5ea03590092e2` | SOURCE_REQUIREMENT / RESEARCH |

### 12.2 Ekstrakcja wymagań — QD/MCP/CI-CD

- MCP zapewnia warstwę narzędziową zrozumiałą dla agentów; gRPC nadal pozostaje użytecznym transportem usługowym. Wymagany jest adapter/bridge, a nie założenie o całkowitym zastąpieniu gRPC.
- Integracje silnikowe: unity-mcp, unreal-mcp-cli/Unreal-MCP, cli-anything-godot i lokalny/custom MCP server — kandydaci do weryfikacji, nie zatwierdzone zależności.
- Godot: headless CLI, kontenery OCI/Docker, profile GDScript i C#/.NET, testy GdUnit/WAT/GUT i raporty JUnit XML.
- Unity: headless CLI i API edytora; automatyzacja scen, hierarchii i assetów przez adapter.
- Unreal: plugin edytora + sidecar, kompilacja C++, Node.js CLI, ewentualny .NET SDK dla komponentów mostu; kontrola zgodności binarnej pluginu z edytorem.
- CI/CD: Configuration-as-Code, build chains, izolowane worker images, toolchain pinning, test reports, cache, artifact upload i deployment.
- OAuth device flow i lokalny/custom server; tokeny krótkotrwałe i ograniczone scope.
- Wymagania display server (X11/Wayland) i GPU muszą być deklarowane dla zadań GUI; headless worker nie może udawać GUI.
- Przykładowe wersje/obrazy z dokumentu (np. Godot CI 4.2.1, Node 20.19/22.12) wymagają ponownej weryfikacji przed użyciem.
- Wzorzec portowania Detroit na Vulkan uzasadnia testowalne backendy renderowania i optymalizację, ale nie dowodzi, że Factory powinno wymuszać Vulkan.

### 12.3 Ekstrakcja wymagań — performance capture i technologia AAA

- Performance capture łączy body, face i voice z synchronizacją/timecode.
- ROM (Range of Motion) stanowi zestaw danych referencyjnych dla zakresów ekspresji twarzy.
- Capture cleanup musi obsługiwać okluzję, jitter, utratę markerów, błędy kalibracji i brakujące próbki.
- Retargeting, rigging, deformacje twarzy, eye gaze, mruganie, lip-sync, cloth/hair/secondary motion są osobnymi operacjami pipeline.
- Surowe dane muszą pozostać niezmienione; korekty i estymacje są przechowywane jako wersjonowane pochodne.
- Rendering PBR, fizyczne oświetlenie, shadery, volumetrics i backendy graficzne wymagają testów porównawczych oraz budżetów per platforma.
- Wewnętrzny silnik Quantic Dream jest zamkniętym przykładem. Nie zakładać dostępu do jego kodu, API, assetów ani dokładnej architektury.
- Organizacja Paryż/Montreal jest przykładem rozdzielenia odpowiedzialności artystycznej/capture i multiplayer/technologii; Factory modeluje kompetencje i ownership, a nie kopiuje niepotwierdzonych szczegółów organizacyjnych.

### 12.4 Ekstrakcja wymagań — film, animacja i cutscenki

- Kategorie: fantasy/baśń, przygoda, komedia, edukacja, antropomorficzne, science-fiction, musical, mystery, superbohaterskie, sezonowe; dla dorosłych także satyra, dramat psychologiczny, horror/thriller, cyberpunk, romans/erotyka, eksperymentalne i dokumentalno-animowane.
- Klasyfikacja jest wieloosiowa i nie może utożsamiać gatunku z wiekiem/ratingiem.
- Fazy: preprodukcja, produkcja, postprodukcja i dystrybucja.
- Role: producent, production manager, reżyser/creative director, scenarzysta, storyboard artist, art director, operator/layout, sound designer, composer, animator, technical animator, background artist, modeler, VFX/CFX, editor, colorist, sound postproduction i executive producer.
- Dodatkowe role: pedagogical consultant i child-audience researcher dla odpowiednich produkcji.
- Animacja 2D/3D: storyboard, animatic, character/environment design, modelowanie, rigging, keyframe, lighting, rendering i montaż.
- Cutscenki: scenariusz w kontekście gry, storyboard/animatic, mocap body/face, retargeting, engine integration, audio, VFX/lighting/debugging i final build.
- Narzędzia wymienione w źródle: Celtx/Final Draft, Toon Boom, Adobe Animate, Blender, Maya, MotionBuilder, 3ds Max, Unreal/Unity Sequencer, Logic/Pro Tools/Audacity, FMOD/Wwise, Premiere/After Effects/DaVinci Resolve, render farm.
- Narzędzia są przykładami z raportu; ich obecność w katalogu nie oznacza zakupu, licencji, integracji ani aktualnego wsparcia.

### 12.5 Macierz traceability

| ID | Wymaganie | Etap | Źródło | Status |
|---|---|---|---|---|
| QD-MCP-001 | MCP tools/resources i typed capability contract | GF-004, GF-009 | PDF 1, s. 2 | SPECIFIED |
| QD-CI-002 | Headless engine workers i profile Godot/Unity/Unreal | GF-009, GF-023 | PDF 1, s. 2–4 | SPECIFIED |
| QD-CI-003 | OCI workers, toolchain pinning, Configuration-as-Code, JUnit XML | GF-020, GF-023 | PDF 1, s. 2–3 | SPECIFIED |
| QD-SEC-004 | OAuth device flow, local/custom server i scope tokenów | GF-021 | PDF 1, s. 4 | SPECIFIED |
| QD-UE-005 | Unreal sidecar/plugin i kompatybilność binarna | GF-009 | PDF 1, s. 3–4 | SPECIFIED |
| QD-ANIM-006 | Body/face/voice performance capture, ROM i timecode | GF-017 | PDF 1, s. 5–6 | SPECIFIED |
| QD-ANIM-007 | Capture cleanup, okluzja, jitter, marker loss i kalibracja | GF-017 | PDF 1, s. 5–6 | SPECIFIED |
| QD-RENDER-008 | PBR, oświetlenie, Vulkan i testy portowania | GF-009, GF-020 | PDF 1, s. 6–7 | SPECIFIED |
| QD-ORG-009 | Rozdzielenie ownership art/capture i multiplayer/tech | GF-016, GF-023 | PDF 1, s. 9 | RESEARCH |
| FILM-001 | Wieloosiowa taksonomia film/animacja i rating | GF-016 | PDF 2, s. 1–3 | SPECIFIED |
| FILM-002 | Role i odpowiedzialności zespołów produkcyjnych | GF-016 | PDF 2, s. 3–6 | SPECIFIED |
| FILM-003 | Preproduction/production/postproduction pipeline | GF-016–GF-018 | PDF 2, s. 6–8 | SPECIFIED |
| FILM-004 | 2D/3D animation, rigging, keyframe i rendering | GF-016–GF-018 | PDF 2, s. 4, 6–8 | SPECIFIED |
| FILM-005 | Cutscene pipeline z mocap, retargeting i engine integration | GF-007, GF-017, GF-018 | PDF 2, s. 5–8 | SPECIFIED |
| FILM-006 | Audio postproduction, dubbing, Foley, mix/master | GF-013, GF-018 | PDF 2, s. 4–8 | SPECIFIED |
| FILM-007 | VFX/CFX, compositing, color grading i QC | GF-018, GF-020 | PDF 2, s. 4–8 | SPECIFIED |
| FILM-008 | Wiek odbiorcy, pedagogical review i content suitability | GF-016, GF-021 | PDF 2, s. 1–3, 5 | SPECIFIED |

### 12.6 Analiza diagramów i tabel z PDF

- PDF 1, strona 3: tabela porównuje Unity/unity-mcp, Godot/cli-anything-godot oraz Unreal/unreal-mcp-cli, wraz z profilami CI/CD i językami. W roadmapie odwzorowano ją jako trzy oddzielne profile adapterów, a nie jeden generyczny worker.
- PDF 2, strony 5–6: tabela mapuje role filmu tradycyjnego, animacji dziecięcej i cutscenek; posłużyła do rozszerzenia modelu ról/kompetencji.
- PDF 2, strona 7: tabela zestawia narzędzia według faz produkcji; została odwzorowana jako kandydaci do katalogu narzędzi i profile pipeline.
- PDF 2, strony 7–8: diagramy pokazują osobny pipeline filmu animowanego, animacji dziecięcej, cutscenki i strukturę zespołu. Zachowujemy te pipeline'y jako odrębne workflow profiles.

## 13. OMEGA-GENESIS 2027 — ekstrakcja źródła i macierz OGX

### 13.1. Inwentarz i integralność

| Źródło | Zakres | SHA-256 | Status |
|---|---|---|---|
| Przełomowy Game Builder 2027.pdf | 21 stron; OMEGA-GENESIS 2027, NS-WGC, Omega-X-Evolution metadata, licencje modeli, Edge-first, ECS/PCG, formal QA, WebGPU/WASI, agent studio, audio, mobile IDE, .oxg, D2C i compliance | fa5e29ccfd0370bc2ee41b46de8e33ee225a12fb693ab5838577707c178f403f | SOURCE_REQUIREMENT / ARCHITECTURE_PROPOSAL / MARKET RESEARCH |

Dokument opisuje wizję docelową i przytacza aktualizowane dane rynkowe, koszty, parametry urządzeń, licencje oraz interpretacje prawne. Nie jest raportem implementacji ani niezależnym dowodem działania wymienionych technologii. Wszystkie wymagania architektoniczne otrzymują SPECIFIED; mierzalne KPI otrzymują PROPOSED TARGET / UNVERIFIED; twierdzenia zewnętrzne pozostają SOURCE CLAIM / UNVERIFIED do czasu weryfikacji.

### 13.2. Główna koncepcja NS-WGC

- Rozdzielenie neuronowej interpretacji/generacji od symbolicznego, deterministycznego modelu gry.
- Wejścia: tekst, fotografia, dokument, grafy, kod, audio, modele 3D i referencje.
- Przepływ: wejście → interpretacja → typed Game IR / Game DNA → walidacja → ECS/PCG/assets → formal checks → engine compilation → QA → package.
- Reguły, stan świata, zapisy, fizyka i konsekwencje są reprezentowane jawnie, a nie przechowywane wyłącznie w kontekście modelu.
- Wymagania deterministyczności obejmują seed/version PCG, kolejność zdarzeń, wersje systemów, zasady numeryczne, wersje physics/runtime i platform-specific tolerances.
- Źródło proponuje C++20/Vulkan dla natywnej ścieżki Android/PC oraz WebAssembly/WASI 0.3 i WebGPU dla przenośnej ścieżki przeglądarkowej.
- Formalne sprawdzenie grafu jest warunkowe względem modelu, ograniczeń i własności, które zdefiniowano. Nie stanowi automatycznego dowodu poprawności każdej dowolnej gry.

### 13.3. Rejestr modułów Omega-X-Evolution — granica audytu

Źródło identyfikuje sześć grup ścieżek na podstawie metadanych archiwum Omega-X-Evolution--main.zip:
1. Silnik ewolucyjny/synteza: engine.py, runtime.py, architecture_synthesis.py, optimization.py, shinka/cli/run.py.
2. Jądra dowodowe/IR: proof_kernel.py, lean_native.py, rsi_ir_guard.py, safety_synthesis.py, lrat.py, BFT_LEMMAS_V36.smt2.
3. Rój/BFT: swarm.py, bft.py, bft_transport.py, cluster.py, federation.py, mesh.py.
4. Natywny LLM/pamięć: native_llama.py, llm_plasticity.py, graph_memory.py, semantic_memory.py, providers.py.
5. WASM/native: ontos-ae-v1.wit, gateway Go, ontos_l10_q16.c, hardware RTL.
6. Energia/telemetria/dryf: ontos_v71_energy_pareto.py, ontos_observability.py, constitutional_drift.py, reward_order.py.

PDF jawnie stwierdza, że dla tych elementów dostępny był tylko spis 849 wpisów archiwum z rozmiarami i metadanymi, bez treści kodu oraz sygnatur API. Dlatego:
- żadnego z tych modułów nie uznajemy na podstawie PDF za zintegrowany ani działający;
- przed adapterem wymagane są pełny checkout/repo source, dependency audit, API inspection, license review, tests i security review;
- wymienione skrypty verify_hardening.py, verify_bft_lemmas.py, verify_native_lean.py i verify_ontos_l10.py są nazwami z materiału; ich obecność i wyniki muszą zostać sprawdzone w rzeczywistym repozytorium;
- WIT, Go, C, Python, RTL i modele pamięci pozostają osobnymi granicami integracyjnymi; nie zakładać jednego wspólnego runtime;
- BFT ma sens tylko dla zdefiniowanego rozproszonego fault modelu. Lokalny rój agentów powinien używać niezależnego review/weryfikacji bez kosztu konsensusu BFT, dopóki nie istnieje wielowęzłowa domena awarii.

### 13.4. Licencje modeli — twierdzenia źródła, nie zatwierdzenie

| Model / komponent | Licencja lub ograniczenie podane w PDF | Status i wymagane działanie |
|---|---|---|
| Depth Anything 3 Small/Base | Apache 2.0 | Kandydat; sprawdzić konkretny checkpoint, repo, wagi, dataset i zależności |
| Depth Anything 3 Giant/Nested | CC BY-NC 4.0 | Wykluczyć z komercyjnego pipeline |
| FLUX.2 Klein 4B | Apache 2.0 | Kandydat; sprawdzić exact revision, wagi i dependency chain |
| FLUX.2 9B/Dev | FLUX NCL | Wykluczyć z komercyjnego pipeline, o ile nie ma odrębnej licencji |
| Hunyuan3D 2.1 | Tencent Community License z wykluczeniami terytorialnymi opisanymi w PDF | Nie używać na rynku UE na podstawie samego raportu; potrzebna ocena dokładnego tekstu licencji |
| Microsoft TRELLIS.2 | MIT według PDF | Kandydat; sprawdzić wszystkie komponenty pomocnicze, zwłaszcza renderer i redystrybucję |
| ACE-Step 1.5 | MIT według PDF | Kandydat; sprawdzić wagi, dane, kod i warunki output |
| MusicGen Large | CC BY-NC 4.0 według PDF | Wykluczyć z komercyjnego pipeline |
| Kokoro-82M / Qwen3-TTS | Apache 2.0 według PDF | Kandydaci; weryfikować model/checkpoint i licencję głosów |
| Chatterbox / NVIDIA Audio2Face | MIT według PDF | Kandydaci; weryfikować kod, wagi, watermark, prawa do głosu/twarzy i zależności |
| Valve Steam Audio | Apache 2.0 według PDF | Kandydat; sprawdzić aktualną licencję SDK i integracji |

Polityka produkcyjna ma być oparta o licencję konkretnej wersji modelu i wszystkich zależności, a nie samą nazwę rodziny. Rejestr musi przechowywać: upstream URL, commit/model revision, SHA-256, license text, territory, commercial-use, redistribution, attribution, dataset/source, dependency SBOM, consent, model card, wymagania sprzętowe i date-verified. Niejasne/niezweryfikowane licencje oznaczają QUARANTINED. Domyślna allowlist MIT/Apache jest polityką wskazaną w PDF, ale nie przesądza o prawach do danych, wizerunku, głosu, outputu i komponentów trzecich.

### 13.5. Edge, urządzenia i tier model

Źródłowe profile dla Galaxy S24 Ultra (12 GB RAM) są założeniami modelowymi:
- Tier 0: około 2 766 MB.
- Tier 1: około 2 766–4 342 MB.
- Tier 2: około 5 625 MB.
- Tier 3 Playtime .oxg: około 4 342 MB.
- Tier 3 Router/Coding: około 6 078 MB.
- Źródło wskazuje też około 6 451 MB jako modelowy pułap pamięci użytkownika.

Wartości nie są wynikami testów Factory ani uniwersalnymi limitami Androida. Wymagane pomiary: RSS/PSS/VmHWM, native heap, GPU memory, weights, KV cache, texture residency, shader cache, IO buffers, temperatura, thermal throttling i procesy systemowe. Oddzielić Creator/Editor od Player Runtime, użyć sekwencyjnego ładowania modeli i memory leases. Każdy budżet musi być profilowany na dokładnym urządzeniu/OS/rendererze i zestawie assetów.

Źródło wskazuje cztery poziomy produkcji:
- Tier 0 — Arcade/2D/Jam, 2–3 role;
- Tier 1 — Indie 3D, 6–12 ról;
- Tier 2 — AA Narrative/Cutscene, 20–45 ról;
- Tier 3 — AAA/Open World, katalog 175+ ról, do 6 aktywnych agentów na węzeł DAG.

Liczby są docelową taksonomią i hipotezą orkiestracji, a nie dowodem, że rejestr 175 ról lub mechanizm aktywacji istnieje.

### 13.6. Formalne sprawdzanie i deterministyczność

PDF przytacza własność grafu: każdy stan osiągalny ma ścieżkę do zakończenia i wszystkie zadeklarowane węzły są osiągalne ze startu. Macierz testów musi rozróżniać:
- unreachable node;
- reachable dead-end / softlock;
- intentional terminal state;
- player choice that sacrifices one ending;
- cycles and infinite loops;
- nondeterministic transition;
- environment event or external input;
- solver timeout / unknown.

Warunek istnienia przynajmniej jednej ścieżki do zakończenia nie dowodzi, że wszystkie możliwe wybory gracza prowadzą do ukończenia lub pozostawiają możliwość odzyskania. Dla gier z wyborami potrzebna jest jawna polityka: existence, universal safety, recoverability lub bounded completion. Dla finite model: BFS/DFS/SMT, certificate/trace, hash IR, seed i solver version. Dla nieograniczonego świata: jawne abstrakcje, granice oraz proof obligations. UNKNOWN/timeouts nie są PASS.

### 13.7. 2D/fotografia → 3D/open world

- LookDev i spójność obrazu: multi-reference generation/edit, style sheet, identity references, texture and material extraction.
- Rekonstrukcja przestrzenna: fotografia/wideo → depth/camera pose → geometry/confidence → mesh/heightfield.
- Interaktywna geometria: retopology/UV/PBR/LOD/collision/NavMesh.
- 3D Gaussian Splatting: w źródle dopuszczony jako szybki preview lub dalekie tło, a nie domyślny zamiennik interaktywnej siatki.
- TRELLIS.2 wymieniony jako kandydat do wysokiej jakości siatek PBR; twierdzenia o rozdzielczości 1536³ i czasie H100 są benchmarkami źródłowymi do reprodukcji, nie gwarantowanymi parametrami.
- Open World: deterministyczne komórki PCG, World Partition, HLOD, streaming asynchroniczny, proxy collider, NavMesh i zapis zmian w delta journal.

### 13.8. Runtime, standardy i targety

- Natywne: C++20/ECS/Vulkan; adaptery platformowe muszą deklarować ABI, GPU API, wymagania sterownika, toolchain, threading i feature level.
- Web: WebGPU z capability detection oraz WebGL 2 fallback; coverage procentowy z PDF wymaga aktualnego, własnego device/browser test matrix.
- WASI/WIT: kandydat do przenośnej logiki, pluginów/modów i komponentów; wersja WASI 0.3 oraz async/thread support muszą zostać sprawdzone wobec rzeczywistego toolchainu i hostów.
- Vulkan nie jest formatem kodu ani backendem obowiązkowym dla wszystkich urządzeń; pozostaje jedną z możliwości renderer backend.
- App Store/iOS: osobne ścieżki dla web/PWA, dystrybucji alternatywnej i natywnych buildów; nie ładować dowolnego kodu do wykonania bez zgodności z aktualnymi zasadami platformy.
- Android XR/OpenXR/SceneCore pozostaje opcjonalnym target profilem, a nie krytyczną ścieżką MVP.

### 13.9. Agent studio i człowiek

- Rejestr 175+ ról docelowych nie jest w PDF wypisany w kompletnym katalogu. Wymagana normalizacja roli, kompetencji, capability, uprawnień, wejść/wyjść, budżetów i akceptacji.
- DAG aktywuje tylko role właściwe dla zadania; limit 6 agentów na węzeł jest źródłowym targetem do pomiaru.
- BFT/consensus pozostaje opcjonalną techniką dla dystrybucji i fault domains, nie warunkiem dla pojedynczego urządzenia.
- Human veto obejmuje reżyserię i decyzje artystyczne, finalną fabułę/kanon, logo, bohatera, okładkę, motyw, pieniądze, licencje, publikację i bezpieczeństwo dzieci.
- Child Safeguarding Lead / human reviewer ma możliwość zatrzymania publikacji; AI nie zatwierdza samodzielnie treści dziecięcych.
- PDF mówi o 16 typach cutscenek, lecz jawnie wymienia tylko 12: Pre-rendered, In-engine, Real-time, Interactive, Branching, QTE, Dialogue, Motion/Performance Capture, Procedural, Dynamic Camera, Multi-character, Ending. Brakujących czterech nazw ani definicji nie uzupełniamy bez kolejnego źródła/ADR.

### 13.10. Audio, dubbing, muzyka i spatial audio

Komponenty wymienione w PDF jako kandydaci: Kokoro-82M, Qwen3-TTS, Chatterbox, NVIDIA Audio2Face, ACE-Step 1.5 i Valve Steam Audio. Pipeline: phonetic normalization → TTS/voice takes → timecode/dialogue timing → lip-sync/facial animation → adaptive stems → spatial audio/HRTF/occlusion → loudness/QC.

Wymagane testy: błędy wymowy liczb/skró­tów, języki PL/EN i pozostałe zadeklarowane; voice consent and identity; audio/video synchronization; sample rate/timecode; clipping/true peak/loudness; HRTF/occlusion; fallback CPU/GPU; licencje wag, głosów i pluginów. -14 LUFS z PDF jest profilem referencyjnym do weryfikacji, nie uniwersalną regułą wszystkich platform i formatów.

### 13.11. .oxg i Provenance Ledger

Wymagane sekcje logiczne:
1. Runtime: WASM/WIT plus jawne native slices per ABI/platform.
2. World package: seeds, versioned PCG, GLB, materials, collision, NavMesh, narrative/cutscene graphs, audio stems and dependencies.
3. Local AI manifest: exact model ID/hash/license/resource needs; wymagane modele runtime muszą być zawarte w kontenerze lub offline dependency pack, a model opcjonalny musi mieć deterministyczny fallback.
4. Provenance: Git commits, hashes, C2PA manifest, narzędzia/model revisions, log ludzkich edycji i approvals.
5. Capability/security manifest: permissions, sandbox, extensions, ABI, resource requirements and dependencies.

Wymagania: deterministic package/unpackage roundtrip, section hashes, signed publisher manifest, safe parser, path traversal/zip bomb/symlink/TOCTOU tests, offline runtime, save export/import, upgrade/rollback, end-of-life support, fork lineage. Native slices są zależne od platformy/ISA i nie czynią kontenera pojedynczym uniwersalnym binarium.

SHA3-256 i C2PA v2.4 są propozycją źródła. Trzeba sprawdzić oficjalne wersje standardów, profile interoperacyjności, algorytmy podpisu i klucze. Provenance Ledger dokumentuje pochodzenie; nie stanowi samodzielnego rozstrzygnięcia praw autorskich.

### 13.12. Compliance, kanały sprzedaży i model ekonomiczny

- EU AI Act, prawa autorskie, Steamworks, Google Play i Apple są przedstawione w PDF jako stan na XII 2026. Każda interpretacja artykułów, terminów, wyjątków, kar i wytycznych musi być weryfikowana w aktualnym oficjalnym źródle przed wydaniem.
- AI disclosure, report button, input/output filters, age rating, watermark/provenance, content moderation i child safety są wymaganiami projektowymi.
- Nie zakładać, że kod wygenerowany przez AI i art stworzony przez człowieka automatycznie zwalniają z disclosure na Steam; decyzja zależy od aktualnych pytań i treści faktycznie widocznych dla gracza.
- iOS paths: WebGPU/PWA, alternatywna dystrybucja w UE i natywny skompilowany build; App Store Review i DMA nie mogą być wyprowadzane wyłącznie z tego opracowania.
- .oxg ma umożliwiać offline run, save export/import, dokumentację zależności i uruchomienie po wyłączeniu usługi hubu.
- 5% platform fee + modelowe 3% PSP = 92% pozostałej kwoty w uproszczonej arytmetyce źródła. Nie jest to gwarantowany przychód netto twórcy. Umowa musi określić VAT, podatki, refunds, chargebacks, FX, PSP fees, fraud reserves, payout timing i merchant-of-record.
- 0% engine royalty jest docelową decyzją licencyjną; wymaga audytu licencji wszystkich modułów, rozszerzeń, modeli, assetów i zależności.
- 99,62%–99,90% savings, $0 runtime inference, $0,009/MAU, koszt GPU/H100, Actions pricing i średni revenue per player są obliczeniami z przyjętymi założeniami; nie mogą być zapisane jako wynik pomiaru ani SLA.

### 13.13. Analiza tabel, ilustracji i diagramów według stron

- Strony 2–4: tabela udziału twórcy na Roblox/UEFN/mobile/Steam/Epic/D2C oraz tabela porównująca silniki i World Models. Dane rynkowe są źródłowymi twierdzeniami; roadmapa przejmuje architektoniczne problemy (offline, determinism, portability), nie liczby jako fakty.
- Strony 5–7: tabela sześciu grup modułów Omega-X-Evolution, licencje wybranych modeli i zasady podziału edge/worker. Kluczowy wniosek: metadane archiwum nie zastępują inspekcji kodu.
- Strony 8–9: opis ECS/PCG, formal graph checks, photo-to-3D, mesh/NavMesh i WebGPU/WASI; odwzorowano w GF-008, GF-009, GF-011, GF-012 i GF-020.
- Strony 10–12: tabela tierów/aktywnej liczby ról, sekcje Human-in-the-Loop, audio stack, Android Studio i budowa .oxg.
- Strony 14–16: macierz AI Act/Steam/Google Play/Apple/IP oraz checklist QA; prawne interpretacje wymagają oficjalnego potwierdzenia.
- Strona 17: harmonogram Q1–Q4 2027 i KPI; zapisano jako targety do decyzji i pomiaru, nie zatwierdzone zobowiązania.

### 13.14. Macierz OGX-001–OGX-028

| ID | Wymaganie | Etap GF | Źródło | Status |
|---|---|---|---|---|
| OGX-001 | NS-WGC: oddzielenie neuronowej interpretacji od symbolicznego runtime | GF-008 | s. 1, 8–9 | SPECIFIED |
| OGX-002 | Typowany Game IR, ECS, PCG, deterministyczne seed/version | GF-002, GF-008, GF-012 | s. 8–9 | SPECIFIED |
| OGX-003 | Formal checks grafów narracji i stanów gry | GF-006, GF-007, GF-020 | s. 8–9, 16 | SPECIFIED |
| OGX-004 | Definicje softlock/reachability, proof trace i ograniczenia solvera | GF-006, GF-020 | s. 8–9 | SPECIFIED |
| OGX-005 | Fotografia/wideo → depth/camera/geometry → grywalny poziom | GF-010, GF-011 | s. 9 | SPECIFIED |
| OGX-006 | Mesh PBR, colliders, NavMesh; ograniczona rola 3DGS | GF-011, GF-012 | s. 9 | SPECIFIED |
| OGX-007 | Open World: PCG cells, streaming, HLOD, delta journal | GF-003, GF-012 | s. 9 | SPECIFIED |
| OGX-008 | .oxg container, wersjonowanie, offline, save/restore | GF-002, GF-003, GF-024 | s. 12–13 | SPECIFIED |
| OGX-009 | WASI/WIT portable components and mods | GF-009 | s. 9, 12 | SPECIFIED |
| OGX-010 | Native C++20/Vulkan backend per platform | GF-009, GF-023 | s. 1, 9, 11–12 | SPECIFIED |
| OGX-011 | WebGPU + WebGL 2 fallback and browser capability matrix | GF-009, GF-024 | s. 9, 17 | SPECIFIED |
| OGX-012 | Edge-first creator/player memory profiles | GF-014, GF-022, GF-023 | s. 7, 10–11 | PROPOSED TARGET |
| OGX-013 | Model/weight license allowlist, hashes and territory checks | GF-014, GF-021 | s. 6–7 | SPECIFIED |
| OGX-014 | Dynamic role registry 175+ and max 6 active agents/node | GF-004, GF-016 | s. 10–11 | PROPOSED TARGET |
| OGX-015 | Human veto and Child Safeguarding Lead | GF-004, GF-021 | s. 10–11, 16 | SPECIFIED |
| OGX-016 | TTS, dubbing, phonetic normalization, Audio2Face, stems, spatial audio | GF-013, GF-017, GF-018 | s. 11–12 | SPECIFIED |
| OGX-017 | A/V sync, HRTF/occlusion and loudness QA | GF-013, GF-020 | s. 11, 16 | SPECIFIED |
| OGX-018 | Android modular IDE, Compose, NDK/Vulkan and optional App Builder | GF-022 | s. 11–12 | SPECIFIED |
| OGX-019 | Worker CI/CD: formal checks, headless QA, multi-target builds | GF-020, GF-023 | s. 7, 12 | SPECIFIED |
| OGX-020 | Git/C2PA/provenance ledger and artifact integrity | GF-015, GF-021, GF-024 | s. 12, 14–16 | SPECIFIED |
| OGX-021 | Creator D2C marketplace and settlement model | GF-024 | s. 2–3, 13–14 | PROPOSED TARGET |
| OGX-022 | Fork World and lineage-preserving remix | GF-015, GF-024 | s. 12–13 | SPECIFIED |
| OGX-023 | AI Act, Steam, Google Play, Apple and child content gates | GF-021, GF-024 | s. 14–16 | SOURCE CLAIM / VERIFY |
| OGX-024 | iOS Web/PWA, DMA alternative and native build tracks | GF-009, GF-024 | s. 1, 14–16 | SOURCE CLAIM / VERIFY |
| OGX-025 | Optional Android XR/OpenXR export | GF-009, GF-022, GF-024 | s. 11, 17 | PROPOSED TARGET |
| OGX-026 | Tier 0–3 profiles, memory/FPS/draw-call performance budgets | GF-020, GF-022 | s. 8, 10, 17 | PROPOSED TARGET |
| OGX-027 | Offline preservation, save portability and end-of-life operation | GF-003, GF-021, GF-024 | s. 1, 4, 12–13 | SPECIFIED |
| OGX-028 | Edge-first TCO, 92% creator share and 2027 business KPIs | GF-005, GF-023, GF-024 | s. 2–4, 13–17 | BUSINESS HYPOTHESIS |

### 13.15. Otwarte luki w samym materiale

1. Materiał deklaruje 16 typów cutscenek, ale podaje z nazwy tylko 12; cztery typy pozostają nieokreślone.
2. Materiał deklaruje rejestr 175+ ról, ale nie zawiera pełnego słownika 175 ról.
3. Nie ma pełnej specyfikacji binarnej .oxg: header, index, compression, alignment, signature envelope, streaming, patch format, schema migrations i compatibility matrix wymagają osobnego projektu.
4. Nie ma pełnych dowodów formalnych dla całej klasy gier; opisana własność grafu musi mieć precyzyjny model transition semantics.
5. Brak kodu Omega-X w źródle uniemożliwia wnioskowanie o rzeczywistej integracji, API i testach.
6. Lista modeli nie dostarcza dla wszystkich dokładnych commit IDs, checksumów wag, dataset licenses i pełnych dependency licenses.
7. Brak wiarygodnych pomiarów runtime na S24 Ultra i na urządzeniach referencyjnych dla poszczególnych tierów.
8. Nie określono pełnej procedury podpisywania, kluczy wydawcy, rotacji, odzyskiwania i weryfikacji C2PA/Provenance.
9. Nie wykazano, że koszty/udziały D2C są stałe; PSP, podatki, fraud, chargebacks i merchant-of-record mogą zmieniać wypłatę.
10. Dane rynkowe i prawne są snapshotem raportu i muszą być aktualizowane przed decyzją biznesową lub publikacją.

### 13.16. Zasada integracji z główną roadmapą

Wszystkie OGX IDs należą do istniejących etapów GF-002–GF-024. Nie tworzą nowego Factory Core i nie zmieniają kolejności etapów. GF-001 ma najpierw sprawdzić obecne pliki, testy i kontrakty wobec tych identyfikatorów. Każdy status IMPLEMENTED/TESTED/INTEGRATED wymaga konkretnego pliku, uruchomionego testu i dowodu. GF-024 pozostaje ostatnim etapem dostawy APK/AAB oraz produkcyjnego .oxg.


## 10. Mobilny No-Code Studio i OMEGA-X Mobile Runtime

### 10.1. Źródła i status

| Źródło | Zakres | Status |
|---|---|---|
| `Mobilny Silnik No-Code na Androida.pdf` | 16 stron; Android-first no-code, Game Wizard, Mind Map, Smart Assets, JSON IR, Sandbox, Unity/Unreal export, BYOL, AI, monetyzacja i multiplayer | SOURCE_REQUIREMENT / ARCHITECTURE_PROPOSAL |
| `Mobilny Kreator Gier OMEGA-X.pdf` | 19 stron; OMEGA-X Mobile Studio, C++23, Vulkan, pamięć 16 KB, ADPF, AI runtime, asset pipeline, on-device build i remote workstation | SOURCE_REQUIREMENT / ARCHITECTURE_PROPOSAL |

Oba dokumenty opisują jeden spójny kierunek produktu. Pierwszy definiuje warstwę authoringową No-Code i model dystrybucji; drugi rozwija natywny runtime, obliczenia, grafikę i profilowanie. Nie są podstawą do utworzenia dwóch niezależnych Factory Core.

### 10.2. Macierz traceability

| ID | Wymaganie | Etap GF | Status dowodowy |
|---|---|---|---|
| MOB-001 | Natywne Android Creator Studio Kotlin/Compose, profile phone/tablet/desktop | GF-022 | SPECIFIED |
| MOB-002 | Game Wizard i archetypy startowe | GF-008, GF-022 | SPECIFIED |
| MOB-003 | Mind Map 2.0, node graph z typowanymi portami i walidacją | GF-004, GF-008 | SPECIFIED |
| MOB-004 | Smart Assets z bezpiecznym przypisywaniem komponentów i patch/undo | GF-008, GF-010, GF-011 | SPECIFIED |
| MOB-005 | Wspólny, wersjonowany JSON/Game IR dla No-Code/Pro/Hybrid | GF-002, GF-008 | SPECIFIED |
| MOB-006 | Izolowany, prekompilowany Sandbox Preview Runtime | GF-009, GF-021 | SPECIFIED |
| MOB-007 | Offline-first, autosave, snapshot, sync queue i konflikt resolution | GF-002, GF-003, GF-015 | SPECIFIED |
| MOB-008 | Edytowalny eksport do Unity 6 i Unreal Engine 5.9 przez BYOL | GF-009, GF-023 | SPECIFIED |
| MOB-009 | Unity URP/Built-in, SpriteAtlas, DOTS/Burst jako opcjonalne profile | GF-009, GF-023 | SPECIFIED |
| MOB-010 | Unreal Blueprint/C++ export i Project Stripping | GF-009, GF-023 | SPECIFIED |
| MOB-011 | DCL-safe preview; brak pobierania/uruchamiania dowolnych DEX/.so | GF-021, GF-022 | SPECIFIED |
| MOB-012 | Local AI, RAG, LiteRT/ML Kit/AICore, fallback i budżety pamięci | GF-014, GF-022 | SPECIFIED |
| MOB-013 | Chmurowe generowanie 3D/audio z licencją, provenance i kosztorysem | GF-011, GF-013, GF-014 | SPECIFIED |
| MOB-014 | ADPF, Thermal API, adaptive quality i performance hints | GF-020, GF-022 | SPECIFIED |
| MOB-015 | Vulkan 1.4/SPIR-V, GLES fallback, shader pipeline | GF-009, GF-022 | SPECIFIED |
| MOB-016 | KTX2/Basis/ASTC, glTF/GLB/Meshopt i asset import | GF-011, GF-022 | SPECIFIED |
| MOB-017 | JNI/NDK, AHardwareBuffer/SPSC i sensoryczny input | GF-022 | SPECIFIED |
| MOB-018 | Dynamic page size, 16 KB ELF alignment i native allocator | GF-021, GF-022, GF-024 | SPECIFIED |
| MOB-019 | Perfetto, frame pacing, GPU memory, RSS/PSS i thermal telemetry | GF-020, GF-022 | SPECIFIED |
| MOB-020 | OMEGA-Sim/DES/Roofline jako symulator skalibrowany benchmarkami | GF-020, GF-022 | SPECIFIED |
| MOB-021 | LiteRT/T-MAC/BitNet/TurboQuant/HiRadix/XGrammar/MADDNESS/DejaVu jako kwalifikowane moduły | GF-014, GF-022 | PROPOSED / VERIFY |
| MOB-022 | Opcjonalny Remote Workstation Compute przez bezpieczne RPC | GF-023 | SPECIFIED |
| MOB-023 | On-device APK/AAB builder i podpisywanie | GF-024 | SPECIFIED |
| MOB-024 | AppLovin MAX/AdMob, UMP/CMP, consent i app-ads.txt | GF-021, GF-024 | SPECIFIED |
| MOB-025 | Play Billing, IAP, pending/refund/restore i backend verification | GF-021, GF-024 | SPECIFIED |
| MOB-026 | Multiplayer adaptery, Lobby/Relay/Matchmaking/CCD | GF-009, GF-023 | SPECIFIED |
| MOB-027 | Deep links/QR do uruchamiania prototypu w sandboxie | GF-022, GF-024 | SPECIFIED |
| MOB-028 | BYOL, Cloud Forge, izolowane runner-y i kosztorys buildów | GF-015, GF-023 | SPECIFIED |
| MOB-029 | Unity/Unreal EULA, hosted build legal gate i DCL compliance | GF-021, GF-023, GF-024 | SPECIFIED / LEGAL REVIEW |
| MOB-030 | Testy 2D/3D offline, osobne pakiety, save migration i update | GF-020, GF-024 | ACCEPTANCE CRITERIA |

### 10.3. Zastrzeżenia i weryfikacja

- Daty, wersje API/SDK, wymagania Google Play, Android 17/API 37, 16 KB page-size deadlines, Billing Library i nowe warunki EULA są twierdzeniami źródłowymi. Przed implementacją należy potwierdzić je w oficjalnych dokumentach, zapisać URL, datę sprawdzenia i wersję.
- Wymagania Vulkan extensions, SME2, NPU delegates, GPU features i SoC capabilities są opcjonalne; runtime musi wykrywać capability i mieć fallback.
- Deklaracje wydajności, oszczędności RAM/VRAM, kosztów API, termiki i FPS są hipotezami/targetami. Wymagają reprodukowalnego benchmarku na urządzeniach.
- T-MAC/BitNet/TurboQuant/HiRadix/XGrammar-2/MADDNESS/DejaVu/PowerInfer/Winograd/PTX→Vulkan nie są zatwierdzonymi zależnościami bez ADR, licencji, testów i porównania z baseline.
- Nie wolno uruchamiać hostowanego SaaS build dla UE ani dystrybuować forka UE na podstawie streszczenia EULA; wymagana jest weryfikacja pełnego tekstu i review prawne.
- BYOL oznacza, że użytkownik zachowuje własną licencję, konto i runner. Factory nie może współdzielić credentials, licencji ani wyników między tenantami.
- Model reklamowy, ceny Pro, kredyty AI i koszty runnerów są propozycją biznesową, nie zatwierdzonym cennikiem.
- Wszystkie MOB-001–MOB-030 pozostają SPECIFIED/PROPOSED do czasu implementacji, testów i dowodów. Sam dokument, diagram, benchmark producenta lub symulacja nie oznacza statusu IMPLEMENTED/TESTED/INTEGRATED.



## 11. Aetheris Engine i Game Builder Studio PRO — rejestr wymagań

**Źródła:** `Architektura Nowego Silnika AI 2027.pdf` (65 stron), `Struktura Game Builder Studio PRO (1).pdf` (13 stron), `Analiza autorskich technologii Quantic Dream i uni...PDF` (11 stron). Status poniższych pozycji: SPECIFIED / ARCHITECTURE_PROPOSAL, chyba że wskazano inaczej.

### 11.1. Aetheris Engine

| ID | Wymaganie | Etap GF | Status |
|---|---|---|---|
| AET-001 | Rust workspace z crate core/render/agent/editor i jedną binarką edytora | GF-009, GF-022 | PROPOSED |
| AET-002 | Deterministyczny ECS, typed entities/components i serializacja sceny | GF-002, GF-009 | SPECIFIED |
| AET-003 | Hashowanie zasobów i stanu; FNV tylko dla cache, SHA-256 dla integralności | GF-015, GF-021 | SPECIFIED |
| AET-004 | Transakcyjny journal, snapshot, undo/redo, recovery i konflikt detection | GF-003, GF-008 | SPECIFIED |
| AET-005 | RQL z gramatyką, parserem typowanym, limitami i bez eval | GF-004, GF-009 | SPECIFIED |
| AET-006 | Renderer wgpu/WGSL, camera, scene graph, GPU telemetry | GF-009, GF-020 | PROPOSED |
| AET-007 | 3D Gaussian Splatting jako odrębna ścieżka preview/background | GF-011, GF-012 | PROPOSED |
| AET-008 | Agent roles Planner/SceneArchitect/ShaderEngineer/QaAuditor przez wspólny Agent OS | GF-004 | SPECIFIED |
| AET-009 | MCP JSON-RPC 2.0 stdio z allowlist, scopes, limits i bezpiecznym loggingiem | GF-004, GF-021 | SPECIFIED |
| AET-010 | Bezpieczny tool registry z typowanymi input/output, timeout i idempotencją | GF-004 | SPECIFIED |
| AET-011 | Integracja Aetheris przez Engine Adapter Fabric, bez konkurencyjnego Game IR | GF-002, GF-009 | SPECIFIED |
| AET-012 | Testy ECS/RQL/transaction/MCP, fuzz, fault injection i concurrency | GF-020 | ACCEPTANCE |
| AET-013 | PBR/RT/physics produkcyjne jako osobne bramki, nie deklaracja prototypu | GF-009, GF-020 | ACCEPTANCE |
| AET-014 | Kompatybilność wersji Rust/wgpu/egui/tokio/rmcp z lockfile i CI | GF-009, GF-023 | ACCEPTANCE |
| AET-015 | Round-trip import/export Game IR bez utraty semantyki | GF-002, GF-009 | ACCEPTANCE |

### 11.2. Game Builder Studio PRO

| ID | Wymaganie | Etap GF | Status |
|---|---|---|---|
| GBS-001 | Android Project Hub i Game Wizard z profilami Indie/AA/AAA | GF-008, GF-022 | SPECIFIED |
| GBS-002 | Agent Studio: czat, role, status, approvals, MCP i historia | GF-004, GF-022 | SPECIFIED |
| GBS-003 | Branching Flowchart Editor: DAG, persistent state, QTE, ending resolver | GF-006, GF-007 | SPECIFIED |
| GBS-004 | Cinematic Studio: timeline, virtual camera, shot list i sequencer | GF-007, GF-017, GF-018 | SPECIFIED |
| GBS-005 | Dubbing/Lip-Sync: dialog tracks, fonemy, blendshapes i lokalizacja | GF-013, GF-017, GF-018 | SPECIFIED |
| GBS-006 | SFX/Audio Studio z niską latencją, miksowaniem i spatial audio | GF-013, GF-018 | SPECIFIED |
| GBS-007 | Scene Viewport glTF/GLB, PBR preview, inspector i asset budgets | GF-011, GF-022 | SPECIFIED |
| GBS-008 | Exporter z oddzielnymi adapterami Godot/Unity/Unreal i legal gates | GF-009, GF-021, GF-023 | SPECIFIED |
| GBS-009 | Policy & Safety: provenance, licencje, report, approvals i child safety | GF-021 | SPECIFIED |
| GBS-010 | Knowledge Base z wersjonowaniem i proweniencją | GF-015 | SPECIFIED |
| GBS-011 | Profile Indie/AA/AAA sterują budżetem zasobów, rolami i pipeline | GF-004, GF-020, GF-022 | PROPOSED |
| GBS-012 | Android NDK/JNI, 16 KB ELF/ZIP alignment i dynamic page size | GF-021, GF-022, GF-024 | ACCEPTANCE |
| GBS-013 | WorkManager/UIDT dla dużych pobrań, resume/cancel i storage errors | GF-003, GF-022 | SPECIFIED |
| GBS-014 | Android Keystore + Tink/DataStore lub zatwierdzony secure storage | GF-021, GF-022 | PROPOSED |
| GBS-015 | GGUF untrusted-input validation, checksums, quarantine i parser isolation | GF-014, GF-021 | SPECIFIED |
| GBS-016 | AI packs rozdzielają wagi od kodu wykonywalnego i bibliotek natywnych | GF-014, GF-021, GF-024 | SPECIFIED |
| GBS-017 | Prompt/content safety, report dialog, audit tests i reviewer access | GF-021, GF-024 | SPECIFIED |
| GBS-018 | Quantic Dream-inspired narrative/camera/performance capture patterns | GF-006, GF-007, GF-017 | REFERENCE ONLY |
| GBS-019 | Consent, access control, retention i provenance dla voice/face/body capture | GF-017, GF-021 | SPECIFIED |
| GBS-020 | End-to-end mobile flow create→preview→QA→real engine export | GF-008, GF-020, GF-022, GF-023 | ACCEPTANCE |

### 11.3. Ograniczenia źródeł

1. Aetheris w PDF jest projektem referencyjnym v0.1. Sam kod w dokumencie nie dowodzi obecności, kompilacji ani jakości w repozytorium AI Game Factory.
2. FNV-1a nie jest kryptograficznym mechanizmem integralności. Nie używać go do podpisów, bezpieczeństwa ani trust decisions.
3. MCP, RQL i agent tools wymagają testów bezpieczeństwa; zakaz eval nie zastępuje sandboxa, capability modelu i kontroli uprawnień.
4. Prosty renderer z prymitywami i splatami nie jest pełnym silnikiem AAA; PBR, fizyka, kolizje, NavMesh, streaming i platform support wymagają osobnych dowodów.
5. Game Builder Studio PRO zawiera rozbudowaną strukturę modułów i przykładowe konfiguracje. Wersje API/SDK, ceny, limity, licencje, statusy bibliotek i terminy polityk sklepów są twierdzeniami źródłowymi do weryfikacji.
6. Wzorce Quantic Dream służą wyłącznie jako analiza funkcjonalna. Nie kopiować kodu, danych, materiałów, nazw chronionych ani niepublicznych technologii.
7. Wymagania GBS częściowo pokrywają się z MOB-001–MOB-030 i OGX-001–OGX-028. Wspólne wymagania mają być implementowane raz, w istniejących bounded contexts.
8. Wszystkie identyfikatory AET/GBS pozostają SPECIFIED/PROPOSED/ACCEPTANCE; brak dowodów implementacji i testów w tej aktualizacji.

### 11.4. Mapowanie do etapów GF

- GF-002: Game IR, ECS, transakcje i kompatybilność serializacji.
- GF-003: trwałość transakcji, pobieranie/wznawianie, kolejka i recovery.
- GF-004: agent registry, RQL tools, MCP i policy scopes.
- GF-006–008: branching narrative, cinematic flow i Game Wizard/compiler.
- GF-009: Aetheris jako adapter silnika, renderer i formaty wymiany.
- GF-011–013: viewport, 3D, audio, dubbing i lip-sync.
- GF-015: knowledge/provenance/asset lineage.
- GF-017–018: performance capture, virtual camera i postprodukcja.
- GF-020–021: testy, bezpieczeństwo, zgody, licencje i AI safety.
- GF-022–023: Android Studio, NDK, build worker i profile sprzętowe.
- GF-024: końcowy podpisany APK/AAB i dystrybucja.
