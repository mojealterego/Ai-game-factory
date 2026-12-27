# GF-001 — raport audytu repozytorium i traceability

**Stan:** AUDYT W TOKU — GF-001 pozostaje aktywny  
**Repozytorium:** `mojealterego/Ai-game-factory`  
**Gałąź:** `main`  
**Data bieżącej konsolidacji:** 2026-12-27

## Bieżący stan skonsolidowany GF-001 (27.12.2026)

| Obszar | Aktualny wynik | Interpretacja |
|---|---:|---|
| Główna macierz PDF | **13 źródeł / 391 stron** | Wszystkie strony tych odzyskanych źródeł mają co najmniej jedno powiązanie do wymagań |
| Grupy wymagań | **104** | Unikalne semantyczne grupy z plikami/testami lub jawnie opisanymi lukami |
| Statusy | **24 BLOCKED / 66 IMPLEMENTED-PARTIAL / 14 SPECIFIED** | Żadna grupa nie ma statusu TESTED ani INTEGRATED |
| Historyczny register | **126/126** | Wszystkie ID, teksty, linie, etapy i oryginalne locator fields zgodne z `SOURCE_REGISTER_OMEGA_GAME_STUDIO.md` |
| Decyzje mapowania legacy | **120 CROSS_CUTTING_RELATED / 5 DISTINCT_REQUIREMENT / 1 SOURCE_CLAIM_ONLY** | Brak mapowań opisanych jako provisional; nie oznacza to odzyskania pierwotnych PDF-ów |
| Locator strony w starym rejestrze | **45 zachowanych / 81 niezachowanych** | Dla 81 pozycji nie odtwarzano numerów stron z pamięci ani z następczych dokumentów |
| Brakujące dokładne źródła | **16**, w tym 5 krytycznych | Rejestr i walidator: `config/gf001-missing-sources.json` |
| MCP ecosystem | **30 wpisów / 4 źródła discovery** | Katalog i architektura; zero serwerów zainstalowanych/runtime-verified |
| Testy w macierzy | **0 EXECUTED** | Referencje plików testowych nie są dowodem uruchomienia |
| Android projekty | **2 Gradle roots** | Canonical root i odpowiedzialność pakietów nie zostały ustalone |

### Pokrycie 13 odzyskanych PDF-ów

| Źródło | Strony | Pokrycie |
|---|---:|---:|
| GBSP3 | 28 | 28/28 |
| OGEN2027 | 21 | 21/21 |
| OMNIFORGE | 28 | 28/28 |
| MOBNOCODE | 16 | 16/16 |
| MOBOMEGA | 19 | 19/19 |
| GBSP1 | 13 | 13/13 |
| GBSP2 | 19 | 19/19 |
| AETHERIS2027 | 65 | 65/65 |
| QDENGINE | 11 | 11/11 |
| FILMANIM | 8 | 8/8 |
| BUILDER6 | 17 | 17/17 |
| BUILDER7 | 11 | 11/11 |
| OMEGAV27 | 135 | 135/135 |
| **Razem** | **391** | **391/391** |

Pełne pokrycie 391 stron dotyczy wyłącznie powyższych 13 odzyskanych źródeł. Nie jest deklaracją, że wszystkie historycznie wskazane materiały zostały odnalezione lub przeczytane. Szczegóły brakujących wejść: `docs/GF-001-MISSING-SOURCES-REGISTER.md`.

### Najważniejsze luki blokujące pełne zamknięcie

1. **Brak dokładnego GAME.PDF** oraz blueprintu `AI_GAME_FACTORY_Dokumentacja_Inzynieryjno_Wdrozeniowa_v1.0.pdf`. Oba są wprost wymienione w §2.1 roadmapy; successor PDFs nie odtwarzają dokładnej oryginalnej treści i page locators.
2. **Brak dokładnych źródeł OGB/OCG v1.1 i 594-stronicowego GLS/GQP.** OMEGA MASTER v26.0/v27 i NewGPT Pro v26.1 potwierdzają częściowe relacje semantyczne, ale nie są bajtowo identycznymi ani formalnie zatwierdzonymi zamiennikami.
3. **Pozostałe historyczne materiały** obejmują Game Engine, Kompleksowa analiza film-game, OMEGA ARGON directive, Picsart MHT, MONSTRUM, ImandraX, MakingGames i raporty rynku (0)–(3).
4. **Dwa Gradle roots:** `android-native/` i `apps/android-native/` mają odrębne konfiguracje/identyfikatory. Repo nie zawiera uzgodnionego, maszynowo walidowanego canonical product root.
5. **Brak rzeczywistych natywnych artefaktów Aetheris/OMEGA:** brak Rust `.rs`/Cargo workspace i brak C/C++/CMake build w AGF tree. Nie deklarować natywnego silnika jako wdrożonego.
6. **Testy nie zostały uruchomione.** Lokalny clone nie jest dostępny z powodu DNS do github.com; GitHub Actions w poprzednich przebiegach kończył job bez przydzielenia runnera (`runner_id=0`, `steps=[]`). Nowy workflow ma uruchamiać pełną macierz i rejestr braków, ale PASS nie będzie uznany bez rzeczywistego wykonania.

### Walidacja

- `config/gf001-traceability.json`: 13 źródeł, 391 stron, 104 grupy wymagań, 126 legacy entries.
- `config/gf001-missing-sources.json`: 16 brakujących dokładnych wejść; pięć krytycznych pozostaje `NOT_RECOVERED`.
- `scripts/validate-gf001-traceability.mjs`: kontrola page coverage, referencji plików/testów i historycznego register.
- `scripts/validate-gf001-missing-sources.mjs`: kontrola braków i zgodności liczników z live primary matrix.
- Testy obu walidatorów są podłączone do `test:gf001`; nie wykonano ich w tym środowisku.

\n**Stan snapshotu i szczegółowy audyt historyczny:**  
**Repozytorium:** `mojealterego/Ai-game-factory`  
**Gałąź:** `main`  
**Snapshot kodu objęty audytem:** `26b3f9068d51c1819a1eeb3c8f097b0590fce67f`  
**Data audytu:** 2026-12-23

## 2. Historyczny snapshot pierwszego audytu (23.12.2026; stan superseded)

W tej sesji odczytano siedem dokumentów PDF, których oryginalne pliki były dostępne w materiałach rozmowy:

| Źródło | Strony | Pokrycie strony → wymaganie |
|---|---:|---:|
| Architektura Game Builder Studio PRO (3).pdf | 28 | 28/28 |
| Przełomowy Game Builder 2027.pdf | 21 | 21/21 |
| Uniwersalny Game Builder Wszystkich Silników.pdf | 28 | 28/28 |
| Mobilny Silnik No-Code na Androida.pdf | 16 | 16/16 |
| Mobilny Kreator Gier OMEGA-X.pdf | 19 | 19/19 |
| Struktura Game Builder Studio PRO (1).pdf | 13 | 13/13 |
| Architektura Game Builder Studio PRO (2).pdf | 19 | 19/19 |
| **Razem** | **144** | **144/144** |

Wymagania tych dokumentów zapisano w jednej maszynowej macierzy jako **66 semantycznych grup**: GBSP3 (15), OGEN2027 (13), OMNIFORGE (20), MOBNOCODE (5), MOBOMEGA (4), GBSP1 (4), GBSP2 (5). Zakres stron jest kontrolowany przez walidator; jedna strona może wspierać więcej niż jedną grupę, gdy dokument łączy kilka tematów.

To jest pełne pokrycie stron **siedmiu dostępnych PDF-ów**, nie twierdzenie o atomizacji każdego zdania lub o odczytaniu wszystkich plików historycznych z całego rejestru.

## 2. Historyczny rejestr — 126 identyfikatorów

Odtworzono maszynowy indeks wszystkich **126 wierszy wymagań** z `docs/SOURCE_REGISTER_OMEGA_GAME_STUDIO.md`. Walidator porównuje każdy wpis z oryginalnym wierszem i numerem linii rejestru, weryfikuje zachowanie opisu, etapu GF, źródła i oryginalnego statusu oraz sprawdza, czy wszystkie ID z rejestru mają odpowiednik w JSON.

| Kontrola historycznego rejestru | Wynik |
|---|---:|
| Wiersze wymagań zindeksowane i sprawdzone z rejestrem | 126/126 |
| Przypisane do istniejących grup macierzy | 121/126 |
| Odrębne wymagania specjalistyczne | 5/126 |
| Relacje legacy → istniejąca grupa | 263 |
| Powiązania wstępne z powodu niedostępnego PDF | 42 |
| Wpisy z zachowanym locator-em strony źródłowej | 45/126 |
| Wpisy bez locator-a strony w starym rejestrze | 81/126 |
| Wpisy z audytem implementacji/testów oczekującym | 126/126 |

Dla 121 historycznych pozycji powiązania do obecnej macierzy mają status relacji przekrojowej, a nie twierdzenia o identyczności wszystkich szczegółów. 42 z tych powiązań są wstępne, ponieważ oryginalny PDF nie był dostępny do ponownego odczytu. Pięć pozycji (GLS/GQP, MONSTRUM, ImandraX i edukacyjny Pygame) zachowano jako odrębne wymagania; nie wciskano ich na siłę do ogólnej architektury. Wiersz MARKET-001 jest wyłącznie powiązany z grupami weryfikacji twierdzeń źródłowych.

Ważne ograniczenie: indeks 126 pozycji nie oznacza jeszcze pełnego sprawdzenia kodu i testów dla wszystkich tych wymagań. Dla 81 wierszy stary rejestr nie zachował numeru strony PDF; nie wolno dopowiadać tych numerów. Oryginały części historycznych PDF-ów (m.in. duży pakiet GLS/GQP, OMEGA Game Builder/Cinematic, raporty rynku i Aetheris) nie były dostępne w bieżącym wyszukiwaniu plików, dlatego ich pełne ponowne odczytanie i page-level mapping pozostają otwarte. Odtworzone cztery starsze PDF-y (67 stron) są już włączone do głównej macierzy.

Macierz maszynowa: `config/gf001-traceability.json`. Walidator: `scripts/validate-gf001-traceability.mjs`.

## 3. Status dowodowy 66 grup z siedmiu PDF-ów

| Status | Liczba | Interpretacja |
|---|---:|---|
| BLOCKED | 15 | Brak implementacji lub brak zależności/artefaktu koniecznego do potwierdzenia |
| IMPLEMENTED | 43 | Istnieją powiązane elementy kodu; zakres wszystkich tych rekordów pozostaje PARTIAL |
| SPECIFIED | 8 | Wymaganie/hipoteza jest zapisane, bez potwierdzonej implementacji |

Nie nadano statusu TESTED ani INTEGRATED. Kod kontraktu, plan, makieta UI, starter projektu lub adapter delegujący zadanie nie stanowią dowodu wykonania funkcji w działającym edytorze/runtime.

Macierz zawiera **294 odwołania**: 225 do plików implementacyjnych i 69 do testów; wszystkie ścieżki istnieją w aktualnym drzewie repozytorium. Wszystkie 66 grup zostały sprawdzone pod kątem przypisanych kodu/testów lub jawnego braku. 43 grupy mają jedynie częściowe pokrycie kodowe; 23 nie mają implementacji (`BLOCKED` albo `SPECIFIED`).

## 4. Inwentaryzacja repozytorium i checklista AGENTS.md

Snapshot drzewa `main` objęty kontrolą: 171 plików, 72 pliki w `packages/factory-core/src`, 8 plików `packages/adapters`, 17 modułów testowych TypeScript Factory Core, 6 workflowów Actions i 39 plików `docs/`. Repo zawiera dwa oddzielne projekty Android Gradle.

| Kryterium audytu GF-001 | Wynik |
|---|---|
| Praca na `main` | PASS — repozytorium i snapshot potwierdzone |
| Pierwsza nieukończona pozycja jako jedyna aktywna | PASS — GF-001 |
| Brak rozpoczęcia GF-002 | PASS — status nadal W TOKU |
| Dostępne źródła PDF z page-level mapping | PASS — 7/7 dostępnych, 144/144 stron |
| Historyczne ID zachowane i porównane z rejestrem | PASS — 126/126 |
| Wszystkie wymagania mają klasyfikację implementacji, dowód i blokery | PASS dla 66 grup nowej macierzy |
| Wszystkie referencje plików/testów istnieją | PASS — 294/294 |
| Walidator/testy macierzy | PASS — 22/22 testy lokalne |
| CLI na pełnym produkcyjnym manifeście | OPEN — brak lokalnego checkout; walidacja in-memory bez rozbieżności |
| Wszystkie 17 testów Factory Core | OPEN — runner i CI dodane, pełny run nie wykonany |
| CI z rzeczywistymi krokami i logami | OPEN — Actions zakończyło joby bez kroków |
| Odzyskanie historycznych PDF-ów i brakujących locatorów | OPEN — 81 wpisów bez locatorów, źródła części PDF-ów niedostępne |
| Potwierdzenie 42 wstępnych relacji semantycznych | OPEN — wymaga oryginalnych PDF-ów |
| Końcowe kryteria GF-001 | OPEN — etap nie jest ukończony |
## 4. Najważniejsze ustalenia w kodzie

### Istniejące częściowe podstawy
- Factory Core zawiera typowane kontrakty projektów, Game DNA, narrację/wybory/QTE, pipeline planowania assetów 3D, kontrakty audio, rejestr agentów i adapterów, kontrolę licencji/proweniencji oraz podstawowe QA.
- Repo zawiera testy dla części narracji, assetów 3D, bezpieczeństwa, adaptera Unity, build center, QA, modeli, integracji GitHub i innych.
- Unity adapter bez podłączonego edytora/mostka nie dowodzi rzeczywistej edycji projektu. Plan assetu albo kontrakt providera nie dowodzi, że narzędzie zewnętrzne wykonało operację i zapisało artefakt.

### Krytyczne luki / różnice względem źródeł
1. W repo występują dwa niezależne projekty Android Gradle: `apps/android-native` i `android-native`, z różnymi namespace/applicationId. Workflow build wskazuje `apps/android-native`; nie ma dowodu, że drugi katalog jest częścią jednego kanonicznego builda.
2. Android Control Center jest demonstracyjnym UI zarządzającym lokalnym stanem ekranu. Nie znaleziono pełnej ścieżki UI → Factory Core → backend.
3. Brakuje opisanego 37-modułowego Gradle monorepo, katalogu wersji/Gradle wrappera oraz kontraktów Protobuf z części źródeł.
4. Nie potwierdzono trwałego workflow Temporal/A2A, produkcyjnego MCP Actions Runtime, podpisywania schematów narzędzi, Firecracker sandboxa ani append-only trwałego journalu sesji. Obecne checkpointy/kolejki/logi są pamięciowe.
5. Nie znaleziono kanonicznego wersjonowanego Game IR z round-trip, kompilatora neuro-symbolicznego, solverów Z3/TLA+/Lean ani wykonawczego modelu softlock proof.
6. Brak runtime'u kartridża `.oxg`, parsera/pakera, WASI/WIT hosta, migracji zapisów i weryfikatora podpisów/C2PA.
7. Brak dowodów na pełną matrycę pięciu klas silników, retro toolchain/libretro, generator meta-adapterów Tree-sitter/libclang, RQL/typed deep bridge lub zero-copy/shared-texture/WebRTC runtime.
8. Wymagania Oboe C++, Audio2Face/Rhubarb/Cue workers, OpenUSD/Sequencer/Movie Render Graph i natywne Android memory/thermal controllers pozostają niepotwierdzone w kodzie.
9. Brakuje automatycznego audytu 16 KB ELF wszystkich bibliotek, benchmarków urządzeniowych oraz pomiarów p50/p95/p99 i reprodukowalnych raportów GameBench.
10. Źródłowe deklaracje dotyczące cen, modeli, licencji, KPI, wymogów sklepów, API i przepisów prawnych nie zostały automatycznie uznane za prawdę. Każde wymaga osobnego sprawdzenia daty, warunków i źródła pierwotnego.

## 5. Walidator, testy i CI

Dodano:
- `npm run validate:gf001` — walidację zakresów stron, duplikatów, referencji plików/testów, bezpieczeństwa ścieżek, dozwolonych etapów GF oraz zgodności 126 historycznych wpisów z konkretnymi liniami rejestru;
- `npm run test:gf001` — 22 testy Node.js `node:test` sprawdzające walidator i loader TypeScript, w tym testy historycznych ID, linii źródłowych, mapowania semantycznego, mapowania etapów i bezpiecznych ścieżek;
- `.github/workflows/gf001-traceability.yml` — workflow uruchamiający powyższe komendy na zmianach GF-001.

**Wynik weryfikacji danych w tej sesji:** niezależna kontrola drzewa i rejestru: 144/144 stron, 126/126 ID historycznych, zero rozbieżności tekstu/linii/etapów, 294/294 ścieżki kodu/testów istnieją, zero nieprawidłowych powiązań. Jest to walidacja danych oparta na pobranych treściach, niezależna od uruchomienia skryptu na pełnym repo.

**Wykonanie testów walidatora i loadera:** uruchomiono wspólnie **22/22 PASS** na Node 22.16.0 (`node --test scripts/validate-gf001-traceability.test.mjs scripts/typescript-test-loader.test.mjs`). Wszystkie cztery użyte pliki lokalne były identyczne z wersjami na `main`, potwierdzone Git blob SHA: validator `214d6d959eeb4c2c32fb6af3cb366fc9b56bc52c`, validator tests `9ac1a56f22780cde1c1d0cbc87d5625a8933167e`, loader `3f8cbebda37a1e57da95bbb8657d6d35626b13a0`, loader tests `b48fba67de7fdfac248ef617b8d294ea75311b70`. Testy obejmują fixture i kontrakty walidatora, nie pełny produkt Factory Core.

`npm run validate:gf001` przeszło na lokalnym zestawie fixture. Produkcyjny manifest został niezależnie przeanalizowany in-memory względem drzewa i rejestru, ale CLI walidatora nie uruchomiono na tym pełnym JSON, ponieważ lokalny checkout repo blokował DNS. GitHub Actions dla ostatnich pushy zwracał joby zakończone bez kroków (`steps=[]`/`steps=null`) i bez logów; nie jest to wynik testów kodu.

W repo jest 17 modułów `*.test.ts` Factory Core. Dodano `scripts/run-factory-core-tests.mjs` oraz `npm run test:factory-core`, a workflow `.github/workflows/factory-core-ci.yml` wykonuje teraz typecheck i ten runner. Sam runner uruchomiono na deterministycznym fixture czterech modułów (4/4). Dodatkowy test negatywny potwierdził, że opóźniony błąd asynchroniczny po top-level `await` jest wykrywany i kończy runner kodem 1. W pięciu istniejących modułach Factory Core zmieniono wywołania funkcji asynchronicznych na top-level `await`, aby `import()` nie kończył się przed testem. Nadal **nie uruchomiono 17 rzeczywistych modułów Factory Core**: GitHub Actions nie wykonał żadnego kroku, a lokalny checkout repo jest niedostępny z powodu DNS. Nie wolno więc ogłaszać pełnego pokrycia testami produktu.

## 6. Zasady statusów

- Dokument/diagram/specyfikacja = SPECIFIED, nie IMPLEMENTED.
- Kod kontraktu, plan albo mock = najwyżej IMPLEMENTED/PARTIAL.
- TESTED wymaga uruchomionego testu i zachowanego wyniku.
- INTEGRATED wymaga działającego połączenia komponentów i dowodu end-to-end.
- UNKNOWN, timeout, brak środowiska lub brak źródła nie mogą być interpretowane jako PASS.
- Każde twierdzenie dostawcy/benchmark/licencji wymaga źródła, daty weryfikacji i reprodukowalnego dowodu przed użyciem do decyzji produkcyjnej.

## 7. Decyzja GF-001

**GF-001 NIE JEST UKOŃCZONY.** 144/144 stron siedmiu dostępnych PDF-ów jest przypisanych do 66 grup. 126/126 historycznych ID jest zindeksowanych; 121 ma relacje do grup, z czego 42 relacje są wstępne, a 81 wpisów nie ma numeru strony w rejestrze. Nadal otwarte są: ponowne pozyskanie i odczyt niedostępnych PDF-ów, potwierdzenie wstępnych relacji, pełny CLI walidatora na produkcyjnym manifeście, wykonanie 17 modułów testowych Factory Core, działający run CI oraz formalna końcowa kontrola wszystkich warunków `AGENTS.md`.

**Nie rozpoczynać GF-002.** Aktywny pozostaje wyłącznie GF-001.

## 8. Polecenia lokalne

```bash
npm run validate:gf001
npm run test:gf001
```


## 9. Uzupełnienie audytu — Agent Skills i AGF-UA (24.12.2026)

Do GF-001 dodano osobną ewidencję archiwum, bez wciskania ZIP do page-based manifestu PDF:

- źródło: awesome-gamedev-agent-skills-main.zip;
- SHA-256: 95d4f43b7ea6c08a63bfb1bfd1efe34c1396d37584ab6f0d2996c161e8668496;
- 355 plików, 584 wpisy ZIP, 0 symlinków;
- 82 katalogowe skills + 1 router (83 pliki SKILL.md), 9 kategorii;
- statyczna kontrola frontmatter: 82/82 zgodne;
- licencja Apache-2.0 i NOTICE; dystrybucja wymaga zachowania atrybucji i osobnej kontroli pochodzenia zasobów.

Przejrzano README, router, standard formatu skills, kompatybilność, baseline'y wersji, evals/README, evals/RESULTS, LICENSE i NOTICE. To nie jest pełny przegląd semantyczny/bezpieczeństwa wszystkich 355 plików; skrypty i evals z ZIP nie zostały uruchomione.

Repo zawiera rejestr agentów A00–A61, grafowy runtime, typy permissions oraz rejestr 12 silników. Nie znaleziono jednak dedykowanego skills catalog/routera, progressive loadera, wersjonowanej macierzy skill↔engine ani selektora Multi-Tier. Metadane permissions są częściową podstawą, ale egzekwowanie autoryzacji na każdym wywołaniu narzędzia nie jest dowiedzione. Android UI istnieje, lecz pełny round-trip do backendu pozostaje niepotwierdzony.

Dodano 11 rekordów wymagań do config/gf001-agent-skills-inventory.json. Godot 4, UE 5.9 Wasm i UE 5.9 Cloud Pixel Streaming 2 są niezależnymi kandydatami: najpierw twarde bramki platformy, funkcji, jakości, licencji i bezpieczeństwa, potem minimalizacja kosztu pod ograniczeniami latencji/jakości. Nie jest to sztywny łańcuch migracji silnika. Skills są danymi/instrukcjami, nie uprawnieniami; wykonanie narzędzi i skryptów pozostaje za Harness i sandboxem. Android nie może przyjmować zdalnego wykonywalnego DEX/JAR/SO.

Nowy walidator ewidencji ma 8 testów Node.js node:test; lokalne uruchomienie na Node 22.16.0: 8/8 PASS. Są to testy walidatora z kontrolowanym fixture ścieżek, a nie testy całego produktu ani dowód działania routingu. Nie uruchomiono pełnego npm run validate:gf001 na checkout całego repo i nie uruchomiono ponownie 17 testów Factory Core.

Pliki źródłowe i wyniki: docs/GF-001-AGENT-SKILLS-ASSESSMENT.md, config/gf001-agent-skills-inventory.json, scripts/validate-gf001-agent-skills.mjs i scripts/validate-gf001-agent-skills.test.mjs. Status GF-001 pozostaje W TOKU; nie rozpoczynać GF-002.


## 10. Uzupełnienie audytu — kolejne archiwa Game Dev (24.12.2026)

Przeanalizowano cztery nowe archiwa: everything-game-dev-code, GameFactory-3A, opengame oraz serverless-gaming-agent. Dwa archiwa multipart porównano bajt po bajcie z odpowiadającymi im pełnymi ZIP-ami. Wszystkie cztery pełne ZIP-y przeszły kontrolę CRC; nie wykryto symlinków ani ścieżek absolutnych/parent traversal. Sumy SHA-256, rozmiary, liczby wpisów i części zapisano w `config/gf001-source-archives.json`.

### Wyniki źródeł

- **everything-game-dev-code (MIT):** wieloharnessowy scaffold z rules/agents/commands/skills/contexts/hooks/manifests/schemas, progressive disclosure, engine isolation, workflow ownership i provenance/cost controls. Zidentyfikowano 109 plików SKILL.md. Wzorce do adaptacji; nie tworzyć drugiego systemu agentów/skills.
- **GameFactory-3A (Apache-2.0):** konkretne granice models → operators → pipeline, oddzielne run/eval, GPU-free stub harness, per-project artifact paths i adaptery UE5/Blender/Unity/Godot/three.js. 195 plików modeli, 136 operatorów, 472 pliki adapterów, 33 pliki testów Python, 2 pliki harness. Kandydat na wzorce kontraktów i conformance, nie automatycznie kod do vendoringu.
- **opengame (root Apache-2.0, licencje vendorowane osobno):** rozbudowany wspólny ekosystem OpenMotion/OpenGame z Studio, gateway, services, DB, MCP, workers, templates, skills i desktop. Root package name to openmotion. Udokumentowano Read/Write/Admin scopes, OAuth scopes, requestId, expectedVersionId, conflict merge, versioned project files, preview i publish approval. 377 SKILL.md w całym archiwum nie oznacza 377 game skills: 8 w skills/, 8 w skills-v2/, 332 w library. Nie kopiować monorepo ani biblioteki mediów.
- **serverless-gaming-agent (ISC deklarowane w package metadata):** mały Spin/WASI demo z Ollama i dwoma narzędziami dice/coin. Brak testów; package test script kończy się błędem no test specified; logger serializuje exception. Wyłącznie ograniczony wzorzec workloadu WASI.

Statyczna kontrola `.env.development` w OpenGame wykazała jedną zmienną APP_TEMPLATE_ENV i brak nie-placeholderowych przypisań nazwanych API_KEY/TOKEN/SECRET/PASSWORD. Wartość nie została ujawniona ani przeniesiona.

### Decyzja architektoniczna

Źródła mapują się do istniejących wymagań AGFS/AGF-ENGINE/AGF-CONTROL i nie tworzą nowego etapu:
- Everything Game Dev Code → format skills, progressive disclosure, engine isolation i workflow contracts.
- GameFactory-3A → model/operator/runner/eval, adapter contracts i GPU-free conformance.
- OpenGame → project lifecycle, MCP governance, optimistic concurrency, idempotency, preview, playtest i publish approval.
- serverless-gaming-agent → ograniczony przykład WASI; nie produkcyjny agent.

Żadnego repozytorium nie zainstalowano, nie wykonano, nie zbudowano ani nie połączono z usługami zewnętrznymi. Root license nie zastępuje kontroli licencji plików vendorowanych, modeli, fontów, mediów i poszczególnych skills. Szczegóły: `docs/GF-001-EXTERNAL-ARCHIVES-ASSESSMENT.md`.

Nowy walidator sprawdza spójność metadanych, SHA-256, sumy rozmiarów części, flagi CRC/safety i jawne granice audytu. Testy walidatora zostały dodane, ale nie są deklarowane jako wykonane; GitHub Actions w tym repo nadal nie przydziela runnerów (runner_id=0, brak steps/logs).


## 11. MCP ecosystem audit — Unity, Unreal and adjacent production tools (27.12.2026)

Added a curated multi-domain registry in `config/gf001-mcp-server-catalog.json` and the detailed assessment in `docs/GF-001-MCP-ECOSYSTEM-ASSESSMENT.md`. The current snapshot contains **30 unique MCP entries** across game engines, DCC, material authoring, audio authoring, level design, 2D asset authoring and shared MCP hosting.

### Engine/editor coverage

- **Unity:** official Unity CLI MCP is the current vendor route; embedded `com.unity.ai.assistant` MCP is deprecated. Third-party routes include IvanMurzak Unity-MCP, Funplay Unity, DCC Buddy Unity. One mutating route owns one Editor session.
- **Unreal:** Epic native UE 5.9 MCP is Experimental, loopback-only, without authentication, with Streamable HTTP/SSE; additional routes are IvanMurzak Unreal-MCP, DCC Buddy Unreal, cutehusky UE5 MCP and Loomle SAL-based Unreal integration. Do not run these as concurrent writers on one Editor.
- **Godot:** IvanMurzak, Sods2, Coding-Solo, HybridIndie, Funplay and TomasLucasUTN provide independent server/addon/bridge models with different capabilities and test claims.
- **Other engines/platforms:** PlayCanvas Editor MCP, Roblox Studio built-in MCP, Cocos Creator alternatives (including a community package without a discovered root LICENSE and a separate MIT-licensed Funplay package), plus GameFork remote MCP for hosted browser-game publishing/forking.

### Adjacent tools

The registry includes DCC-MCP Core/DCC Buddy (host discovery and per-adapter routing), official Blender Lab MCP, Substance Painter/Designer/Sampler, Wwise-MCP, TiledMCP Pro and Aseprite MCP. DCC-MCP reports 51 host adapters upstream; catalogue membership and install policy are distinct, and the number is not proof of 51 integrated systems. Blender Lab is quarantined because its official warning says LLM-generated code runs without protective guards. Wwise remains experimental. Substance and Aseprite require separately licensed desktop applications. GameFork is a hosted OAuth 2.1 service, not a local Editor bridge.

### Architecture and controls

The unified MCP Integration Fabric is mapped in `docs/AI-GAME-FACTORY-ARCHITECTURE.md`: source registry → capability discovery → Governance authorization → MCP Session Broker → typed Engine/DCC Adapter → Artifact/QA evidence.

Required controls:
- single mutating connector per Editor session;
- project/tenant/session binding, lease and fencing token;
- progressive search → describe/schema → scope authorization → call;
- worker-side secrets and no Android/browser token exposure;
- scoped C#/Python/Luau/JavaScript execution, install, import, delete and publish;
- no public unauthenticated endpoints; Epic UE 5.9 native MCP remains loopback-only;
- read-back and state reconciliation before retry after a timed-out mutation;
- per-adapter release, artifact hash, license, privacy, dependency and host-version review.

### Dynamic discovery

The registry now also tracks four discovery sources: official MCP Registry v0.1 (cursor-paginated REST metadata), DCC-MCP host catalog, upstream GitHub maintainer/vendor organizations and community directories (MCP Skull, MCP.so, AgentSidekick and curated GitHub lists). Discovery metadata is cached and source-linked; it is not an install instruction. All sources require `autoInstall=false`, and the official registry's preview status/no uptime or durability guarantee are recorded. The registry metadata does not host packages or certify their safety.

### Validation state

Added `scripts/validate-gf001-mcp-catalog.mjs` and `scripts/validate-gf001-mcp-catalog.test.mjs`; wired them into `validate:gf001`, `test:gf001` and `.github/workflows/gf001-traceability.yml`.

A static read-back in this session confirmed:
- JSON manifest parses;
- 30 entries / 30 unique IDs / matching summary count;
- all catalog records remain `NOT_INSTALLED` and `NOT_TESTED`;
- key safety rules for Epic loopback/no-auth, Blender quarantine, Cocos license quarantine, deprecated Unity Assistant and one-mutator-per-session are preserved;
- the workflow includes the catalog, validator, tests and report;
- exactly one active roadmap stage remains GF-001.

**Execution limitations:** GitHub Actions run 52115328824 failed before any step: job `traceability`, `runner_id=0`, `steps=[]`, no runner name. A local Git clone also failed because the execution environment could not resolve `github.com`. Therefore the Node validator and 18 new node:test cases were not executed here. The static consistency checks above are not a substitute for running those tests. No MCP server was installed, launched or connected to an editor; no production integration or E2E is claimed.

**GF-001 remains active. GF-002 remains inactive.**
