# GF-001 — Ocena źródła Aetheris Engine 2027

**Źródło:** `Architektura Nowego Silnika AI 2027.pdf`  
**Zakres:** 65/65 stron przejrzanych  
**Klasa:** architektura referencyjna + przykładowy kod + twierdzenia rynkowe/techniczne  
**Werdykt audytu:** SPECIFICATION REVIEWED; Aetheris runtime NOT PRESENT IN REPOSITORY.

## 1. Co opisuje źródło

Raport proponuje pojedynczy Rust workspace z czterema crate'ami:
- `aetheris-core`: deterministyczne ECS, identyfikacja zasobów, transakcje/undo/redo i RQL;
- `aetheris-render`: kamera, renderowanie sceny/splatów, szacowanie NTC;
- `aetheris-agent`: rejestr narzędzi, planner czterech ról i MCP JSON-RPC stdio;
- `aetheris-editor`: egui/eframe, viewport, inspektor, log transakcji i chat.

Źródło zawiera też tabelę porównawczą silników i roadmapę technologiczną 2027. Wszystkie twierdzenia o przyszłych wersjach UE/Unity/Godot, DX Shader Model/LinAlg, wgpu, crate versions, datach premier, wydajności i benchmarkach są osobnymi source claims. Nie stają się faktami tylko dlatego, że występują w kodzie lub tabeli.

## 2. Kontrola obecności w AI Game Factory

Aktualny tree snapshot repo `main`:
- 185 plików regularnych w 232 wpisach drzewa;
- 0 plików `.rs`;
- 0 plików `Cargo.toml`;
- brak katalogu `aetheris-engine/` i czterech crate'ów z raportu.

Nie znaleziono więc źródła Aetheris, workspace, shader build, binarki, MCP servera Rust ani natywnego desktop editor. Nie ma podstaw, aby twierdzić, że Aetheris jest zaimplementowany lub kompilowalny w tym repozytorium.

Istnieją analogiczne, lecz niezamienne elementy AGF:
| Aetheris proposal | Istniejące AGF evidence | Ocena |
|---|---|---|
| ECS/typed state | `contracts.ts`, `state.ts`, `game-dna.ts` | Typed TypeScript domain data, nie Rust ECS runtime |
| Transaction journal / rollback | `checkpoints.ts`, `task-queue.ts`, approval contracts | In-memory checkpoint/task state; nie trwały append-only transaction journal Aetheris |
| RQL | MCP Integration Fabric i silnikowe adaptery z własnymi RQL upstream | Brak Aetheris RQL parser/interpreter |
| Render / 3DGS / NTC | `three-d-asset-factory.ts`, preview/asset contracts | Asset pipeline contracts; brak renderer GPU, NTC codec i 3DGS render runtime |
| Agent roles | `agent-runtime.ts`, agent registry, approvals | Agent workflow primitives; brak czterorolnego Aetheris planner runtime |
| MCP stdio | MCP catalogue / external adapters | Katalog i adapter contracts; brak Aetheris JSON-RPC stdio server |
| Editor / viewport / chat | `apps/android-native` Compose Control Center | Android control plane; brak egui desktop editor i live 3D viewport |

## 3. Wady i ryzyka referencyjnego kodu w PDF

Te uwagi dotyczą kodu tekstowo przedstawionego w PDF, nie plików źródłowych w AGF:

1. **FNV-1a 64-bit nie jest hashem kryptograficznym.** Nadaje się najwyżej do szybkiego, niekryptograficznego fingerprintu. Nie może zastąpić SHA-256/BLAKE3 dla integralności artefaktów, podpisów, provenance lub VCS.
2. **TransactionLog jest procesowy i pamięciowy.** Wzorzec kopiuje całe `World` do snapshotu, trzyma undo/redo/history w pamięci, nie zapisuje durable journal i nie dowodzi crash recovery, konfliktów ani atomic persistence.
3. **Nie wszystkie zmiany UI przechodzą przez transakcje.** Inspektor edytuje `World` przez mutable reference bez `TransactionLog::apply`; checkbox SCGI również zmienia stan bez wpisu do dziennika. To łamie deklarowaną zasadę „wszystkie zmiany przez transaction log” i sprawia, że Undo nie obejmuje wszystkich zmian.
4. **RQL jest prototypowym filtrem tekstowym.** Obsługuje kilka prefiksów i porównania substring; brak gramatyki, AST, typowania, walidacji schematu, limitów kosztu i autoryzacji selektorów.
5. **NTC/SPZ to estymator, nie kompresor.** Rozmiary i współczynniki są stałymi heurystykami; `linalg_shader_ready` jest wartością stałą. Brak encode/decode, danych porównawczych, quality metric, GPU kernel i testów round-trip.
6. **Viewport nie jest GPU rendererem 3D.** Kod buduje projekcje punktów i wielokątów na CPU, po czym rysuje przez `egui::Painter`. Shader WGSL jest przedstawiony jako plik, ale PDF nie wykazuje jego spięcia z pipeline wgpu, zasobami GPU, PBR, shadowing, depth buffer czy rzeczywistym 3DGS rendererem.
7. **MCP stdio przedstawiono jako minimalny JSON-RPC subset.** Kod obejmuje `initialize`, `ping`, `tools/list` i `tools/call`, lecz nie wykazuje kompletnego cyklu lifecycle/notification handling; w pętli odpowiedź jest wysyłana także dla komunikatów bez ID. Nie widać auth, project/tenant binding, scopes, schema hardening, tool pagination, cancellation, progress, resources/prompts ani conformance tests.
8. **Planner jest regułowym routerem po substringach**, a nie autonomicznym LLM/orchestrator. Cztery role są używane jako etykiety wykonawców; brak durable multi-agent scheduling, failure recovery, budget enforcement i niezależnej weryfikacji.
9. **Brak dowodu kompilacji.** Sam listing plików i komenda `cargo build --release` nie dowodzą, że importy, wersje eframe/egui, API i wszystkie crate'y kompilują się.

## 4. Jak wykorzystać projektowo bez dublowania systemu

Aetheris pozostaje **referencyjnym projektem/źródłem koncepcji**, a nie drugim silnikiem w repozytorium AI Game Factory. Przenosić można wyłącznie wymagania i wzorce, po odrębnej kwalifikacji:
- transakcyjny model operacji sceny i audyt mutacji do wspólnego Governance/Engine Adapter;
- kompaktowy typed query DSL jako opcjonalny język adaptera, bez raw eval;
- render worker przez istniejący Engine/Media Adapter i Artifact Registry;
- tool registry przez istniejący MCP Integration Fabric;
- edytor użytkownika przez istniejący Studio/Control Center, bez drugiego produktu/desktop hosta.
Nie kopiować całego przykładowego kodu ani nie tworzyć drugiego Game IR, Factory Core, Agent OS czy roadmapy.

## 5. Status śledzenia

Wymagania Aetheris zostały podzielone na: roadmap/source claims, core/transaction/query, render/3DGS/NTC, agent/MCP, editor/viewport/chat. Każda strona PDF ma przypisanie w `config/gf001-traceability.json`. Aetheris-specific native implementation pozostaje BLOCKED/NONE, ponieważ źródła nie znajdują się w repozytorium. To jest prawidłowy wynik audytu, a nie powód do fikcyjnego oznaczenia funkcji jako gotowej.
