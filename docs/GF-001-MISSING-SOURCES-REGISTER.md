# GF-001 — Rejestr brakujących i zastąpionych źródeł

**Data inwentaryzacji:** 2026-12-27  
**Repozytorium:** `mojealterego/Ai-game-factory`, gałąź `main`  
**Źródło deklaracji:** `ROADMAP.md` oraz `docs/SOURCE_REGISTER_OMEGA_GAME_STUDIO.md`  
**Rejestr maszynowy:** `config/gf001-missing-sources.json`  
**Walidator:** `scripts/validate-gf001-missing-sources.mjs`

## 1. Stan

- Macierz główna: **13 odzyskanych źródeł, 391/391 stron, 104 grupy wymagań**.
- Historyczny register: **126/126 identyfikatorów** porównanych z aktualnymi wierszami `SOURCE_REGISTER_OMEGA_GAME_STUDIO.md`; 0 prowizorycznych mapowań.
- Dodatkowe źródła deklarowane w roadmapie/rejestrze, których dokładnych plików nie udało się odzyskać: **16**.
- Źródła następcze OMEGA MASTER v26/v27 i NewGPT Pro v26.1 są osobnymi dokumentami o innych tytułach, wersjach, rozmiarach i hashach. Potwierdzają część relacji semantycznych, ale **nie zastępują automatycznie** oryginalnych plików.

Przeszukano: dostępne załączniki rozmowy, Library inventory (131 rekordów PDF/MD w dwóch stronach paginacji), wyszukiwanie dokładnych nazw/treści oraz drzewo plików repozytorium. „NOT_RECOVERED” oznacza brak dokładnego źródła w tych powierzchniach, nie twierdzenie, że plik nigdy nie istniał.

## 2. Braki krytyczne dla śladu wymagań

| ID | Dokładne źródło | Dane deklarowane w rejestrze | Następca / relacja | Wpływ |
|---|---|---|---|---|
| MISS-GAME-PDF | `GAME.PDF` | 18 stron, bez zachowanego SHA | Treść funkcjonalna częściowo powtarza się w GBSP3/OGEN2027/OMNIFORGE/OMEGA v27 | Nie można twierdzić, że wymagania GAME.PDF mają pełne page-level traceability |
| MISS-AI-GAME-FACTORY-BLUEPRINT | `AI_GAME_FACTORY_Dokumentacja_Inzynieryjno_Wdrozeniowa_v1.0.pdf` | 24 strony; roadmapa mówi, że kopie -1/-2 mają ten sam SHA co bazowy plik, ale hash nie został zachowany w tej tabeli | Późniejsze architektury częściowo rozwijają blueprint | Brak dokładnego wdrożeniowego źródła i jego historycznego śladu |
| MISS-OGB-V11 | `01_OMEGA_Game_Builder_Android_v1.1.pdf` | 28 stron; SHA `c451065afa877c7f6a3eb973ebd72fa8cb16fc327ef9b0ca3b9d6e58a813e4a9` | OMEGA MASTER v26.0 II/III, v27 i NewGPT Pro v26.1 zawierają późniejszą, skonsolidowaną treść Game Buildera | Oryginalny v1.1 nie jest odzyskany; successor mapping nie dowodzi identyczności ani wszystkich historycznych detali |
| MISS-OCG-V11 | `02_OMEGA_Cinematic_Game_Builder_Android_v1.1.pdf` | 35 stron; SHA `7847a801182cc1f4f0f26af40a0bc5dcbef5fdcdacd520bdc619e7ba711abf7f` | OMEGA MASTER v26.0 II/III, v27, NewGPT Pro v26.1 oraz mniejsze Film/Quantic reports | Oryginalny v1.1 nie jest odzyskany; nie ma podstaw do odtworzenia jego dokładnych locatorów stron |
| MISS-GLS-GQP | `OMEGA_02_GAME_STUDIO_GLS_GQP.pdf` | 594 strony, SHA `04584be8385fc28da9d0e9291fdeeec8b00545d58d6843f5a7f2cf7cb27125a8` | OMEGA v26/v27 mają część wspólnych architektur, lecz nie są 16-dokumentowym 594-stronicowym archiwum GLS/GQP | GLS/GQP, OCAF i archive-specific claims pozostają nieprzejrzane w oryginalnej formie |

## 3. Pozostałe źródła zadeklarowane w roadmapie/rejestrze

| ID | Źródło | Dane zachowane | Wpływ |
|---|---|---|---|
| MISS-GAME-ENGINE | `Game Engine .pdf` | Tytuł i opis zakresu; brak liczby stron/SHA | Brak precyzyjnego traceability dla pipeline assetów/3D/audio/Git/Build Center/QA |
| MISS-FILM-GAME-ANALYSIS | `Kompleksowa analiza branży film game.pdf` | Tytuł; brak liczby stron/SHA | Mniejszy PDF Film/Animation i QD report są powiązane tematycznie, nie są potwierdzonymi zamiennikami |
| MISS-OMEGA-ARGON-DIRECTIVE | `OMEGA_ARCHITECT_ARGON_OMEGA_STUDIO_GAME.md` | Tytuł i opis dyrektywy; brak SHA | Nie można odtworzyć pełnej hierarchii nadrzędnych dyrektyw OMEGA ARGON |
| MISS-PICSART-CONTEST | `PICSART WAN 3.0 GAME WORLDS CHALLENGE_ OFFICIAL CONTEST RULES - Picsart.mht` | Tytuł regulaminu MHT | Nie wolno wyprowadzać praw/IP lub zgody na wykorzystanie materiałów z samego streszczenia |
| MISS-MONSTRUM | `MONSTRUM_GAME_V22_RECONSTRUCTED.md` | Deklarowany SHA `c50afc24e389be9b92dac69eb4fed125b02854bf`; brak pliku | Opis ograniczeń jest w source register, ale kod/testy i założenia nie zostały ponownie przejrzane |
| MISS-IMANDRAX | `IMANDRAX_FINITE_GAMES_20261126.md` | Tytuł i skrót funkcji; brak zachowanego SHA | Nie można odtworzyć oryginalnego solvera/fixtures/formal assumptions |
| MISS-MAKINGGAMES | `MakingGames.pdf` | 365 stron; SHA `da538577ef5be12f10fdaf4e2cc8f6fed1eb2826ff8181a8d094911fc9d9ef18`; CC BY-NC-SA 3.0 US | Materiał edukacyjny i jego ograniczenia licencyjne wymagają odczytu oryginału; brak komercyjnego reuse bez odrębnej licencji |
| MISS-BUILDER-REPORT-0 | `Poszukiwanie Najlepszego Game Buildera AI.pdf` | 18 stron; SHA `5deb0025abbaa5c6b70209581d715ca421e91e9794c5802132dfa95486ecb371` | Warianty (6)/(7) nie zastępują udokumentowanej historii zmian/treści wersji bazowej |
| MISS-BUILDER-REPORT-1 | `Poszukiwanie Najlepszego Game Buildera AI (1).pdf` | 17 stron; SHA `4485445047f221784c22f4da919f2149e2a95726303cde375781eb7f353a12de` | Wersja (1) nieodzyskana |
| MISS-BUILDER-REPORT-2 | `Poszukiwanie Najlepszego Game Buildera AI (2).pdf` | 11 stron; SHA `5dceb9fe4bf161b3bcd08921106c0ea5f8513d54bf83c746a3da46b2d2cbea94` | Wersja (2) nieodzyskana |
| MISS-BUILDER-REPORT-3 | `Poszukiwanie Najlepszego Game Buildera AI (3).pdf` | 18 stron; SHA `14961259a5f56ba91025991d48d7b83057fa982e73c461a9efa0b77d515c14` | Wersja (3) nieodzyskana |

Cztery raporty porównawcze nie są identycznymi kopiami; różne SHA i długości muszą zostać zachowane. Dostępne wersje (6) i (7) zostały przejrzane jako osobne źródła w macierzy głównej.

## 4. Źródła następcze — co znaleziono

| Odzyskany dokument | Rozmiar | Rola | Czego nie wolno wnioskować |
|---|---:|---|---|
| `OMEGA_MASTER_V27_SPEC.pdf` | 135 stron | Następcza skonsolidowana specyfikacja, wymienia wcześniejsze Builder contracts | Nie jest oryginalnym OGB/OCG v1.1 |
| `Omega II.PDF` | 203 strony | OMEGA MASTER v26.0, monorepo i builder code references | Nie jest OGB/OCG v1.1 ani 594-stronicowym GLS/GQP |
| `Omega III.pdf` | 250 stron | OMEGA MASTER v26.0 rozszerzony o kolejne podsystemy | Nie dowodzi działania kodu w AI Game Factory |
| `Dokument bez nazwy (4).pdf` | 200 stron | NewGPT Pro v26.1, jawnie odwołuje się do OGB/OCG/App Builder contracts | Nie jest bajtowo identyczny z żadnym z brakujących plików |

V26/V27 są opisane osobno w:
- `docs/GF-001-OMEGA-V26-RELATED-SOURCES.md`
- `docs/GF-001-OMEGA-V27-SUPERSEDING-ASSESSMENT.md`

## 5. Kryterium zamknięcia braków

Każdy odzyskany plik wymaga:
1. exact filename, file identifier, byte size i SHA-256;
2. PDF page count / MHT/Markdown integrity check;
3. pełnego odczytu i page-by-page mapping do wymagań;
4. deduplikacji semantycznej wobec 13 źródeł w `config/gf001-traceability.json`;
5. oddzielenia SOURCE_REQUIREMENT, architecture proposal, code listing, observed code, executed test i integration proof;
6. update traceability manifest + source register + test evidence.

Alternatywnie użytkownik może formalnie zatwierdzić dokładnie nazwany dokument następczy jako zastępstwo. Taka decyzja musi być zapisana jako provenance/waiver, nie jako fałszywy hash lub oryginalny page locator.

**Status:** `OPEN_INPUT_GAPS`. Główna macierz 13/391/104 jest spójna, lecz nie stanowi kompletnego audytu wszystkich historycznie zadeklarowanych źródeł. GF-001 pozostaje aktywny.
