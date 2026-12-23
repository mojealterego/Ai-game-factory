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
