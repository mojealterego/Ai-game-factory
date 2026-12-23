# GF-001 — audyt Agent Skills i zunifikowanej architektury

**Status:** GF-001 pozostaje jedynym aktywnym etapem. Dokument jest artefaktem audytu, nie deklaracją wdrożenia.  
**Repozytorium:** mojealterego/Ai-game-factory · **branch:** main  
**Audytowany commit:** 2acfeed9899f07512f3e05d651abadee8e0b2693  
**Data:** 2026-12-24

## 1. Tożsamość i integralność archiwum

Źródło: awesome-gamedev-agent-skills-main.zip

| Kontrola | Wynik |
|---|---:|
| SHA-256 | 95d4f43b7ea6c08a63bfb1bfd1efe34c1396d37584ab6f0d2996c161e8668496 |
| Rozmiar ZIP | 6 315 097 B |
| Zawartość rozpakowana | 8 169 465 B |
| Wpisy ZIP (z katalogami) | 584 |
| Zwykłe pliki | 355 |
| Symlinki | 0 |
| Skills katalogowe | 82 |
| Oddzielny router | 1 |
| SKILL.md łącznie | 83 |

| Kategoria | Liczba |
|---|---:|
| disciplines | 16 |
| ebitengine | 1 |
| genres | 9 |
| godot | 16 |
| other-engines | 12 |
| unity | 9 |
| unreal | 6 |
| web-engines | 7 |
| workflows | 6 |
| **Razem** | **82** |

Statyczna kontrola potwierdziła dla 82 katalogowych plików SKILL.md dokładnie pola frontmatter name i description, a name odpowiada katalogowi. Router jest oddzielnym plikiem i nie wchodzi do liczby 82. Pełny spis slugów i kategorii znajduje się w config/gf001-agent-skills-inventory.json.

## 2. Przejrzana zawartość i ograniczenia

Bezpośrednio przejrzano README, router/SKILL.md, docs/SKILL-FORMAT.md, docs/VERSION-SUPPORT.md, docs/COMPATIBILITY.md, evals/README.md, evals/RESULTS.md, LICENSE i NOTICE.

Wnioski ze źródła:
- skill jest folderem z SKILL.md, polami name/description oraz opcjonalnymi references, scripts, assets i metadanymi klienta;
- router wykrywa silnik i zadanie; istniejący projekt zachowuje silnik i przypiętą wersję, o ile użytkownik nie zleci migracji;
- routing może łączyć instrukcję silnika z dyscypliną oraz — gdy jest to użyteczne — gatunkiem lub workflow;
- progressive disclosure ładuje metadane do wyboru, treść wybranego skilla przy aktywacji, a referencje dopiero na żądanie;
- skill nie nadaje uprawnień. Host decyduje o dostępnych narzędziach; brakującego narzędzia nie wolno wymyślać ani instalować po cichu;
- dane wersji są datowane i wymagają sprawdzenia względem metadanych projektu oraz aktualnej dokumentacji pierwotnej;
- wyniki model-judged z archiwum nie są testami integracyjnymi AGF, testami edytora ani dowodem jakości produktu.

README deklaruje 82 skills dla 12 ekosystemów silnikowych/runtime. To odrębne od dziewięciu kategorii katalogowych. VERSION-SUPPORT podaje baseline'y zweryfikowane przez autorów 2026-12-16; nie traktujemy ich jako niezależnie potwierdzonej kompatybilności AGF.

**Zakres przeglądu:** inwentaryzacja ZIP i analiza wybranych plików, nie pełny audyt semantyczny, supply-chain lub bezpieczeństwa 355 plików. Nie uruchomiono skryptów ani evals z archiwum, nie wykonano npx skills add i nie instalowano treści do Androida ani AGENTS.md.

## 3. Licencja

Archiwum zawiera Apache License 2.0 oraz NOTICE z atrybucją: awesome-gamedev-agent-skills, copyright 2026 Abhishek Barali i contributors. Redystrybucja lub pochodna musi zachować odpowiednie informacje licencyjne i NOTICE oraz oznaczać zmodyfikowane pliki zgodnie z Apache-2.0. Licencja główna nie potwierdza praw do wszystkich możliwych zewnętrznych assetów, przykładów i zależności — ich pochodzenie wymaga osobnej kontroli.

Decyzja GF-001: zachować ZIP jako przypięte źródło audytowe. Nie kopiować całej biblioteki do Factory Core ani aplikacji Android na etapie audytu.

## 4. Stan istniejącego repozytorium

Sprawdzone pliki na commicie 2acfeed9899f07512f3e05d651abadee8e0b2693:

| Plik | Potwierdzony zakres | Wniosek |
|---|---|---|
| packages/factory-core/src/agent-registry.ts | Rejestr A00–A61, capabilities i permissions | Częściowa podstawa, nie Skills Registry |
| packages/factory-core/src/agents.ts | Typy definicji agenta i uprawnień | Metadane istnieją, egzekwowanie niepotwierdzone |
| packages/factory-core/src/agent-runtime.ts | Grafowy runtime, executory, logi i evidence | Brak dowodu dynamicznego discovery i progressive loading skills |
| packages/factory-core/src/no-code-agent-builder.ts | Definicje i walidacja grafów | Nie jest dynamicznym routerem |
| packages/factory-core/src/engine-adapter.ts | Kontrakty bootstrap/execute/build i capabilities | Brak selektora koszt/jakość/latencja |
| packages/factory-core/src/engine-registry.ts | 12 identyfikatorów silników i definicje projektów | Rejestr istnieje, Multi-Tier selector nie |
| packages/factory-core/src/engine-project-generator.ts | Generowanie plików startowych | Nie dowodzi wykonania edytora ani buildu |
| config/capability-matrix.json | Statyczna macierz capability i silników | Brak wersjonowanej macierzy skill ↔ silnik |
| Android MainActivity.kt | Kod UI | Pełna ścieżka UI → Factory Core/backend nie jest potwierdzona |

W audytowanym drzewie nie znaleziono katalogu skills ani dynamicznego routera. Jest to ustalenie dla tego snapshotu.

## 5. Integracja w AGF-UA

AI GAME FACTORY pozostaje jedną platformą. Biblioteka należy do warstwy Agent Skills & Capability Registry, nie jest kolejnym silnikiem, drugim Agent OS ani nowym orchestrator-em.

Docelowa pętla:

    Android Control Client
      → API Gateway + Governance
      → Context Plane
      → Multi-Tier Engine Fabric
      → Agent Skills Router
      → Agent Harness + LangGraph/Temporal
      → Sandbox + Engine/Media Workers
      → Artifact Registry + VCS
      → Context update + Android progress/preview

### 5.1 Skills Router

Router najpierw wykrywa silnik i przypiętą wersję z projektu/lockfile. Istniejący projekt zachowuje silnik, jeśli nie ma jawnego żądania migracji. Następnie klasyfikuje zadanie i wybiera najmniejszy użyteczny zestaw: silnik + dyscyplina + ewentualnie gatunek/workflow. Brak dopasowania lub niezgodna wersja mają zwracać jawne NoMatchingSkill albo UnsupportedVersion, a nie wymyśloną integrację.

Każde uruchomienie zapisuje skill ID, wersję, digest źródła, silnik/wersję, uzasadnienie wyboru i użyte referencje. Progressive disclosure ogranicza ilość kontekstu i ryzyko nieaktualnych instrukcji.

### 5.2 Harness i granica zaufania

Skill jest niezaufaną treścią, nie źródłem uprawnień. Nie może przyznać dostępu do sieci, sekretów, systemu plików, publikacji, mutacji silnika ani instalacji pluginów. Każde wywołanie narzędzia przechodzi typowaną walidację, scope tenant/project, politykę, limity, timeout, idempotency key, approval gate i redacted audit. Skrypty z pakietu wymagają oddzielnej kontroli pochodzenia i sandboxa z limitami zasobów/egress.

### 5.3 Multi-Tier Engine Fabric

Godot 4 local/worker, UE 5.9 Wasm i UE 5.9 Cloud Pixel Streaming 2 są niezależnymi kandydatami, a nie obowiązkowym łańcuchem eskalacji. Najpierw odrzuca się profile niezgodne z platformą, wymaganymi funkcjami, jakością, licencją i bezpieczeństwem. Dopiero spośród zgodnych minimalizuje się koszt przy zadanych ograniczeniach jakości i opóźnienia:

    e* = argmin Cost(e), dla e ∈ E_eligible
    Quality(e) ≥ Q_min, Latency(e) ≤ L_max

Decyzja zapisuje profil, policy version, powód, estymaty, dowody kompatybilności i odrzucone alternatywy. Sam ID silnika, generator projektu lub plan komend nie jest dowodem buildu. UE Wasm pozostaje targetem eksperymentalnym/warunkowym. Cloud PS2 wymaga Session Broker/Streaming Router z autoryzacją i lifecycle sesji.

### 5.4 Android, streaming i Context Plane

Android jest klientem kontroli, zatwierdzeń, wyników i podglądu; nie pobiera się zdalnego DEX/JAR/SO. Skill files są danymi. DataChannel używa własnego wersjonowanego protokołu aplikacyjnego z walidacją, limitami, ACK i deduplikacją, a nie kontraktu opartego na stałej liczbie handlerów. Context Plane przechowuje stan domenowy i historię temporalną; workflow checkpoint nie jest pamięcią kanoniczną. Artefakty zachowują stable IDs, revision, URI, SHA-256 i provenance.

## 6. Traceability

Maszynowa macierz zawiera 11 nowych rekordów AGFS/AGF:
- pochodzenie i manifest skills;
- wykrywanie, routing oraz progressive disclosure;
- Harness, sandbox skryptów i evals;
- decyzja Multi-Tier Engine Fabric;
- cienki klient Android;
- temporal Context Plane.

Powiązania wskazują istniejące etapy GF bez zmiany ich kolejności. Częściowe podstawy agent/engine są oznaczone IMPLEMENTED/PARTIAL; brakujące funkcje pozostają SPECIFIED lub BLOCKED. Żaden rekord nie ma statusu TESTED ani INTEGRATED.

## 7. Bramy przed produkcyjną integracją

1. Przypiąć upstream commit/release i ponawiać kontrolę SHA, ścieżek, LICENSE i NOTICE.
2. Sprawdzić metadane, referencje, skrypty, assety, linki i zależności przed dystrybucją.
3. Zbudować macierz skill/version/engine/platform; nieznana kompatybilność ma kończyć się odmową.
4. Dodać deterministyczne testy routingu, wersji, projektu mieszanego i braku dopasowania.
5. Przetestować prompt injection, scope escalation, secret leakage i nieautoryzowany network/publish.
6. Zatwierdzone skrypty uruchamiać wyłącznie w sandboxie z limitami.
7. Benchmarkować profile silników na tych samych projektach, zapisując koszt, latencję, jakość i pamięć.
8. Potwierdzić realny Android → Gateway → Harness → worker → artifact → Android round-trip.

## 8. Status GF-001

Dokumentacja i sidecar manifest włączają nowy materiał do audytu. Nie wdrożono Skills Registry, routera, progressive loadera, kompletnego egzekwowania Harness, Context Plane, Multi-Tier selector ani Cloud PS2. GF-001 pozostaje otwarty; GF-002 nie został rozpoczęty.
