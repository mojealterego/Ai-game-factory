# GF-001 — audyt kolejnych archiwów Game Dev

**Repozytorium:** `mojealterego/Ai-game-factory` · **branch:** `main`  
**Snapshot repozytorium:** `7b47ccf01c57c1943835c5f5d1ed99baaa02bc20`  
**Aktywny etap:** GF-001 — audyt i requirement traceability  
**Status:** materiał zmapowany; brak instalacji, wykonania i integracji kodu zewnętrznego.

## 1. Integralność archiwów

Przesłano cztery kompletne archiwa, w tym dwa zestawy podzielone na części.

| Archiwum | ZIP bytes | Pliki | Wpisy ZIP | SHA-256 |
|---|---:|---:|---:|---|
| everything-game-dev-code | 103 059 751 | 1 358 | 1 665 | `e5636554d61fa8c94ef0ef347734c9a938f6152d4ce27ba715df372563fe9814` |
| GameFactory-3A | 3 361 754 | 1 274 | 1 723 | `8e8f1266567270b8264c27a1ecd13960b6f5d3e842714180fa55577cdd4be7c2` |
| opengame | 218 899 989 | 23 447 | 27 907 | `55db54afda07150d589c683da21a415e415bb978de2d2045b0b625b2b3836940` |
| serverless-gaming-agent | 54 483 | 15 | 21 | `b5171653c45d7d0a54346edc89986953de38515b38b7b83ebd7c7d5ba3154953` |

Wyniki kontroli:
- wszystkie cztery kompletne ZIP-y przeszły `ZipFile.testzip()` bez uszkodzonych wpisów;
- `everything-game-dev-code`: część 01 (90 000 000 B) + część 02 (13 059 751 B) jest bajtowo identyczna z pełnym ZIP-em;
- `opengame`: części 01/02/03 (90 000 000 B + 90 000 000 B + 38 899 989 B) są bajtowo identyczne z pełnym ZIP-em;
- brak symlinków i ścieżek absolutnych lub zawierających segment `..`;
- nie rozpakowywano archiwów do systemu, nie instalowano zależności i nie wykonywano kodu.

Pełne sumy kontrolne części i metadane zapisano w `config/gf001-source-archives.json`.

## 2. Analiza źródeł

### 2.1 everything-game-dev-code

Licencja główna: MIT. Repozytorium jest wieloharnessowym szkieletem pracy nad grą, a nie silnikiem ani runtime'em gry.

Zidentyfikowane warstwy:
- `rules/` — wspólne i silnikowe zasady;
- `agents/`, `commands/`, `skills/`, `contexts/` — role, wejścia workflow, procedury i kontekst fazy;
- `hooks/`, `manifests/`, `schemas/` — automatyzacja i walidacja konfiguracji;
- `docs/orchestration/` — mapy agentów, handoffy i kolejność workflow;
- adaptery dla Claude Code, Codex, Cursor, OpenCode, Kiro, Grok Build i Kilo.

Inwentaryzacja wykazała 109 plików `SKILL.md`, 10 plików kontekstu, 44 wpisy katalogu agents i 68 wpisów katalogu commands (liczby wpisów katalogów obejmują pliki pomocnicze). README deklaruje 43 agentów, 67 komend i 115 reguł — są to deklaracje upstream, nie możliwości AGF.

Najbardziej użyteczne wzorce:
1. progressive disclosure dla umiejętności;
2. engine isolation — instrukcje Unity/Unreal/Godot/Web nie mieszają się w jednym przebiegu;
3. jawne ownership, deliverables, quality bar i ścieżka walidacji;
4. generowane artefakty i walidatory zapobiegające driftowi;
5. rejestr providerów assetów, jawna zgoda na koszt i sidecar provenance.

Nie kopiować całego scaffolda. W AGF istnieją już własne rejestry agentów, engine adapters i roadmapa; potrzebna jest zgodność kontraktów, nie drugi system źródła prawdy.

### 2.2 GameFactory-3A

Licencja główna: Apache-2.0.

Inwentaryzacja: 195 plików modeli, 136 plików operatorów, 472 pliki adapterów silnikowych, 13 plików `SKILL.md`, 33 pliki testów Python i 2 pliki GPU-free harness.

Najważniejsza architektura:

```text
models/  →  operators/  →  pipeline/
  model       task logic     runner + evaluation
```

Zależności mają kierunek w dół; modele nie znają operatorów ani pipeline. Wstrzyknięcie modeli do operatora odbywa się w jednym miejscu — `make_operator()`. `run.py` generuje, a `eval.py` ocenia istniejące artefakty bez uruchamiania generacji. Ścieżki artefaktów mają jeden punkt prawdy.

Pipeline obejmuje obrazy/T-pose, obiekty i sceny 3D, ruch, audio, CG video oraz generowanie mechanik i UI. Adaptery obejmują Unreal Engine 5, Blender, Unity, Godot 4 i three.js; dokumentacja opisuje CLI, klientów Python i MCP stdio do tworzenia projektu, importu, budowania, uruchamiania i playtestów.

Warto przenieść do ADR i kontraktów AGF:
- granicę Model Provider → Operator → Job Runner;
- rozdział generate/evaluate;
- stabilny klucz artefaktu i per-project output layout;
- CPU-only stub harness przed integracją GPU/edytora;
- backward compatibility kontraktów operatorów.

Nie kopiować bezpośrednio całych modeli, wag, operatorów ani adapterów. Każdy provider i asset wymaga kontroli licencji, kosztu, provenance i zgodności platformy.

### 2.3 opengame / OpenMotion

Licencja root: Apache-2.0; w bibliotece znajdują się dodatkowe pliki LICENSE i vendorowane zasoby, które wymagają odrębnej kontroli.

To rozbudowany kod produktu: Studio, gateway, usługi, routes, DB, MCP, workery, szablony, desktop i biblioteki mediów. Root `package.json` nazywa pakiet `openmotion` w wersji 0.0.1, a `AGENTS.md` określa repo jako OpenMotion; README opisuje OpenGame Game Studio. To jeden wspólny ekosystem, nie czysty, odseparowany moduł OpenGame.

Inwentaryzacja:
- 86 plików w `src/services`, 25 w `src/routes`, 53 w `src/db`, 12 w `src/mcp`;
- 160 plików gateway, 4 428 plików Studio, 5 984 pliki katalogu gier i 492 pliki w katalogu tests;
- 377 plików `SKILL.md` w całym archiwum, ale tylko 8 w katalogu głównym `skills/`, 8 w `skills-v2/`, 332 w bibliotece. Nie wolno przedstawiać wszystkich 377 jako umiejętności game-agent.

Najbardziej wartościowe kontrakty udokumentowane w repo:
- zakresy Read/Write/Admin i OAuth scopes;
- jawny `requestId` do idempotentnego retry;
- `expectedVersionId` do optimistic concurrency i wykrywania konfliktów;
- odczyt wersji i plików przed edycją, a po konflikcie ponowne pobranie i merge;
- zapis wersji jest odrębny od publikacji;
- publikacja wymaga jawnego działania/approval;
- rozdzielenie Studio, MCP, gateway, domain services i workerów;
- wersjonowany protokół MCP oraz profile kompatybilności.

To dobry materiał referencyjny dla Factory Core API, Session/Job lifecycle, Artifact Versioning, MCP Governance i Preview/Publish flow. Nie przenosić całego backendu, UI ani katalogu 404 MB do AGF. Wymagałoby to drugiego systemu prawdy, dublowania domeny i przejęcia dużej powierzchni zależności.

Plik `.env.development` zawiera jedną zmienną `APP_TEMPLATE_ENV`; statyczna kontrola nie wykazała nie-placeholderowych przypisań nazwanych API_KEY/TOKEN/SECRET/PASSWORD. Nie ujawniam ani nie kopiuję wartości pliku.

### 2.4 serverless-gaming-agent

Licencja ISC jest deklarowana w `agent/package.json`; w archiwum nie ma root LICENSE.

To minimalny przykład Fermyon Spin/WASI: `POST /play`, Ollama-compatible endpoint i dwa narzędzia — rzut kością oraz rzut monetą. Manifest ogranicza outbound host do skonfigurowanego endpointu i oznacza API key jako secret.

Ograniczenia:
- skrypt testowy kończy się błędem `no test specified`;
- brak testów;
- obsługa wyjątku zapisuje serializowany obiekt błędu do logu;
- brak domenowego workflow budowania lub testowania gry.

Wniosek: zachować wyłącznie jako mały przykład izolowanego workloadu WASI. Nie używać jako fundamentu agenta produkcyjnego.

## 3. Zunifikowanie z AGF-UA

Źródła uzupełniają różne warstwy, ale właścicielem domeny nadal pozostaje Factory Core:

| Warstwa AGF-UA | Wzorzec źródłowy | Decyzja |
|---|---|---|
| Skills & Harness | Everything Game Dev Code | Adaptować format/routing/progressive disclosure; zachować jeden rejestr AGF |
| Asset Generation | GameFactory-3A | Adaptować model/operator/runner/eval i GPU-free conformance |
| Engine Fabric | GameFactory-3A + OpenGame | Ujednolicić kontrakt adaptera i capability evidence; silniki są kandydatami, nie łańcuchem |
| Studio / Project Lifecycle | OpenGame | Adaptować optimistic concurrency, idempotency, preview i publish approval |
| MCP / Governance | OpenGame + Everything | Jeden policy-enforced tool gateway; skill nie nadaje uprawnień |
| Serverless Execution | serverless-gaming-agent | Ograniczony wzorzec WASI; brak dowodu produkcyjnej gotowości |

Docelowa pętla:

```text
Android Control Client
  → Gateway + Governance
  → Context Plane
  → Skills Router + Agent Harness
  → Job Orchestrator
  → Sandbox / Asset Operators / Engine Adapters
  → Artifact Registry + Versioned Project Store
  → Preview / Playtest / Approval
  → Android progress + result
```

Dodatkowa reguła silników: Godot, UE Wasm, UE Cloud PS2, Unity i web/three.js nie są automatycznym łańcuchem eskalacji. Kandydat musi przejść twarde bramki platformy, funkcji, licencji, jakości i bezpieczeństwa; dopiero potem można optymalizować koszt/latencję. Blender jest narzędziem DCC/pipeline, a nie równoważnym runtime'em docelowym.

## 4. Ryzyka i warunki dalszej integracji

1. **Licencje:** MIT/Apache-2.0/ISC na poziomie repo nie zwalniają z kontroli vendored assets, modeli, wag, fontów, muzyki, video i skill-level licenses.
2. **Supply chain:** nie uruchamiać skryptów, instalatorów ani build hooks z archiwów przed przeglądem źródeł, lockfile, lifecycle scripts i egress.
3. **MCP:** przełożyć scope Read/Write/Admin i optimistic concurrency na własne typowane kontrakty; nie kopiować nazw narzędzi bez zgodności semantycznej.
4. **Idempotency:** retry z tym samym requestId tylko dla tego samego payloadu; mutacje wymagają idempotency store i jawnej obsługi konfliktu.
5. **Artefakty:** każda generacja musi zapisać provider/model/version/prompt/seed/request ID, license status i digest.
6. **Koszt:** estymacja i potwierdzenie przed płatną generacją; limit budżetu egzekwowany poza agentem.
7. **Wykonanie:** GPU-free stubs testują kontrakt, ale nie dowodzą jakości modelu, poprawności importu do silnika ani działającej gry.
8. **Wielkość:** nie kopiować monorepo OpenGame ani próbek mediów do Factory Core; archiwa referencyjne zachować jako zewnętrzne źródła z SHA.

## 5. Status GF-001

Wyniki i sumy kontrolne są zapisane w `config/gf001-source-archives.json`. Walidator manifestu i testy strukturalne dodano do komend GF-001. Nie wykonano instalacji, buildów, runtime, E2E ani testów GPU/engine tych źródeł. Żadna funkcja z tych archiwów nie została oznaczona jako wdrożona w AI Game Factory.

**GF-001 pozostaje aktywny. GF-002 nie został rozpoczęty.**
