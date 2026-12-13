# Limpezimea

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** pełny (brak żądań sieciowych; EPUB jest generowany lokalnie)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Powieść science fiction autorstwa Alexandru-Ionuța Chiuțy, wydanie do czytania w jednym pliku HTML, w ośmiu językach (RO · EN · FR · IT · ES · PT · DE · HU).

**Działająca aplikacja:** https://chiuta.github.io/Limpezimea/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

*Limpezimea* to powieść science fiction (opis na stronie: staw w górach Retezat, który pożera dźwięk, porządek i pamięć). Plik `index.html` zawiera pełny tekst po rumuńsku oraz tłumaczenia na angielski, francuski, włoski, hiszpański, portugalski, niemiecki i węgierski, a także aparat krytyczny (kronika, „Tăul Mut”, studium). Według noty w kolofonie aparat krytyczny został napisany z pomocą sztucznej inteligencji (Claude). Aplikacja podaje 43 359 słów, około 241 minut czytania.

## Funkcje

- Przełączanie między 8 językami (przyciski RO / EN / FR / IT / ES / PT / DE / HU; powieść, kronika, „Tăul Mut” i studium krytyczne istnieją we wszystkich 8 językach); możliwość wyświetlania kilku języków równolegle (przycisk „Liczba języków”).
- **Wydanie równoległe (2.0.0):** wybierz dwa języki i język głosu; akapity stoją obok swoich odpowiedników (naprzemiennie na wąskich ekranach), para jest podświetlona, a stuknięcie przypina ją do słuchania w dowolnym z języków (klawisz `E`, przycisk spisu treści lub paleta poleceń). Tekst literacki pozostaje nietknięty.
- Spis treści według części i rozdziałów, nawigacja strzałkami, paleta poleceń.
- Motywy: ciemny, jasny, sepia, „staw”; rozmiar tekstu w 5 krokach (A− / A+).
- Wyszukiwanie pełnotekstowe (lista wyników z kontekstem, skok do wystąpienia; jeśli termin nie występuje w aktywnym języku, przyciski przełączające na języki, w których występuje), konkordancja, słownik „nieprzekładalnych” słów, minimapa, tryb skupienia.
- Zakładki i osobiste notatki (z eksportem marginaliów).
- Cytat do wycięcia, tekstura „ziarna” nad tekstem, generatywny pejzaż dźwiękowy (Web Audio), automatyczne przewijanie, „Słuchaj” (synteza mowy przeglądarki).
- Bramka antyspoilerowa przed aparatem krytycznym („bramka”), z zapamiętywaniem odblokowania.
- Wsparcie dostępności: link „Przejdź do tekstu”, region na żywo ARIA, uwzględnianie preferencji ograniczenia ruchu.

## Instrukcja użytkownika

1. Otwórz stronę; wybierz język przyciskami RO … HU (klawisze `1`–`8` wybierają język; `Shift` lub `Ctrl`/`Cmd` + kliknięcie, albo długie naciśnięcie, przełącza wyświetlanie równoległe).
2. Otwórz „Spis treści”, aby przejść do rozdziału. `←` / `→` lub `k` / `j` przechodzą do poprzedniego/następnego rozdziału; `Home`, `End`, `PageUp`, `PageDown` przewijają.
3. `/` otwiera wyszukiwanie; `Ctrl+K` / `Cmd+K` otwiera paletę poleceń; `Esc` zamyka panele.
4. `B` dodaje/usuwa zakładkę w bieżącym miejscu; `N` dodaje notatkę; `F` uruchamia tryb skupienia; `P` zmienia liczbę wyświetlanych języków.
5. Przycisk motywu przełącza kolejne motywy; A− / A+ zmieniają rozmiar tekstu (kliknięcie „2/5” przywraca domyślny).
6. Przyciski na dolnym pasku: Polecenia, Nieprzekładalne (słownik), Konkordancja, Tryb skupienia, Minimapa, Pole dźwięku, Ziarno, Odtwarzaj (automatyczne przewijanie), Słuchaj.
7. Pozycja czytania, zakładki i notatki są zachowywane automatycznie w przeglądarce.

## Prywatność i sieć

- Aplikacja nie wykonuje żadnych wywołań sieciowych (brak `fetch`, CDN ani zasobów zewnętrznych); kolofon głosi „bez śledzenia, bez kont”.
- **Pamięć lokalna (`localStorage`, klucze z prefiksem `limp.`):** język, motyw, rozmiar tekstu, pozycja czytania, zakładki, notatki, preferencje (skupienie, minimapa, ziarno, głośność dźwięku, prędkość przewijania), stan odblokowania aparatu krytycznego.
- „Słuchaj” korzysta z syntezy mowy przeglądarki/systemu; jej działanie od nich zależy.

## Uruchamianie lokalne / offline

Pobierz `index.html` (około 2,6 MB) i otwórz go w przeglądarce; nie wymaga internetu.

## Licencja

MIT — zobacz plik LICENSE

## Audyt

10.10.2026: sprawdzono w przeglądarce (0 błędów JS, 0 żądań sieciowych; pamięć tylko `limp.*` w localStorage). Poprawiono kontrast zablokowanych pozycji w spisie treści. Tekst literacki i tłumaczenia (w tym te wykonane z pomocą sztucznej inteligencji) nie zostały w tym audycie zredaktorsko sprawdzone. (Polityka CSP została dodana 11.10.2026, zob. Historia.)

## O książce i eksport EPUB (2.1.0, 27.10.2026)

- **„O książce”** (przycisk w spisie treści i w palecie poleceń, 8 języków): krótki przegląd napisany na podstawie opisu repozytorium i początku tekstu (nie wymyśla fabuły i niczego nie zdradza), **fragment** (pierwsze 3 akapity rozdziału 1, wzięte z tekstu na stronie, w bieżącym języku) oraz **czas czytania** obliczony dla bieżącego języka (przy 180 słowach/minutę, w tym samym tempie co w aplikacji; rumuński ≈ 241 min). Przegląd w językach innych niż ro/en jest tłumaczony maszynowo i nie jest częścią opublikowanej powieści.
- **Eksport EPUB** (bieżący język; bez aparatu krytycznego), generowany w przeglądarce bez zależności i bez sieci (ręcznie napisany nieskompresowany ZIP). Sprawdzono strukturalnie (poprawny ZIP, `mimetype` pierwszy i nieskompresowany, poprawnie sformowany XML, 25 rozdziałów + 4 części w spisie treści) dla ro/en/hu; **nie sprawdzono za pomocą epubcheck ani na fizycznym czytniku**.
- Tekst literacki i tłumaczenia nie zostały zmienione.
## EPUB 2.2.0: okładka i aparat krytyczny (27.10.2026)

- **Okładka typograficzna** w EPUB: SVG generowany w przeglądarce (tytuł, autor, stylizowane słupki fali dźwiękowej), zadeklarowany jako `cover-image` i jako pierwsza strona. To **okładka typograficzna, a nie ilustracja**; bez zewnętrznych czcionek ani obrazów.
- **EPUB z aparatem krytycznym** (osobny przycisk, oznaczony „spoilery”): po powieści dodaje stronę z ostrzeżeniem o spoilerach (tekst bramki samej aplikacji), recenzję, opowiadanie „Niema sadzawka” i studium krytyczne, w bieżącym języku, z tekstu na stronie. Domyślny EPUB pozostaje bez aparatu.
- Sprawdzono strukturalnie (przechowywany ZIP, `mimetype` pierwszy, poprawnie sformowany XML, spójny manifest/spine, tekst aparatu równy tekstowi na stronie) dla ro/en/hu za pomocą `tests/epub.test.mjs`; **nie sprawdzono za pomocą epubcheck ani na fizycznym czytniku**. Nowe etykiety w 8 językach; fr/it/es/pt/de/hu to tłumaczenia maszynowe.
- **Jeszcze niezaimplementowane:** długi synopsis / opis rozdział po rozdziale (brak zweryfikowanego źródła w repozytorium poza samym tekstem); ilustrowana okładka.


## Historia / Dziennik zmian

### 2.2.0 — 27.10.2026 (poprzednia: 2.1.0)

- EPUB: typograficzna okładka SVG; drugi przycisk dla EPUB z aparatem krytycznym (spoilery). Tekst literacki bez zmian.

### 2.1.0 — 27.10.2026 (poprzednia: 2.0.0)

- Nowość: „O książce” (przegląd, fragment, czas czytania) i lokalny eksport EPUB. Tekst literacki bez zmian.

### 1.2.10 — 23.10.2026

- Manifest: opis wymieniał siedem języków (bez HU); teraz wymienia wszystkie osiem. Nowy test metadanych.

### 1.2.9 — 23.10.2026

- Pamięć: klucze mają teraz prefiks aplikacji (`limpezimea.*`); istniejące dane są automatycznie migrowane przy uruchomieniu ze starych kluczy (`limp.*`), a starsze kopie zapasowe `.fff.json` nadal można importować (fff-kit 1.2.0).
- Okna dialogowe: natywne okna `alert`/`confirm`/`prompt` zastąpiono dostępnymi, przetłumaczonymi oknami `FFF.dialog` (klawiatura, pułapka fokusu, Escape) o tym samym działaniu (fff-kit 1.2.0).

### 1.2.7 — 22.10.2026

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu. Cele dotykowe/tekst poprawione w aplikacji.

### 1.2.6 — 22.10.2026

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

- 1.2.2 — 19.10.2026: wydanie węgierskie jest kompletne: powieść (25 rozdziałów), kronika (38 pozycji), opowiadanie „Tăul Mut” (22) i studium krytyczne (31) zostały przetłumaczone na węgierski, dzięki czemu cała zawartość istnieje we wszystkich 8 językach (wcześniej węgierski pokazywał tekst angielski). Tekst węgierski został napisany z pomocą sztucznej inteligencji, bez węgierskiego sprawdzania pisowni, i **wymaga korekty przez rodzimego użytkownika języka**; imiona postaci są zgodne z wydaniem angielskim (Ellie, Andrew, Serena, Theodore, Matthew, Mary, Roland, Anna). Plik ma teraz około 3 MB.
- 1.2.1 — 19.10.2026: przyciski rozmiaru tekstu (A− / A+) na pasku narzędzi były puste, a ich etykiety dostępności istniały tylko w RO/EN; teraz pokazują A− i A+ oraz mają etykiety w 8 językach.

- 1.1.0 — 14.10.2026: kopia zapasowa i oznaczanie danych (fff-kit).

- 1.0.0 — 12.10.2026: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (pierwsza numerowana wersja; w kolofonie w stopce, z etykietami w 7 językach).

Runda 7:
- **Naprawiono (odtworzono przed, zweryfikowano po):** po wybraniu języka (np. EN) i naciśnięciu przycisku „Wyświetlane języki”, aby dodać drugi język, interfejs (komunikaty stanu, takie jak „Dodano zakładkę”, `lang` w `<html>`, wyszukiwanie w aktywnym języku) przełączał się na rumuński, ponieważ RO jest zawsze pierwszy w kolejności kolumn. Język wybrany przez czytelnika pozostaje teraz głównym także w trybie porównawczym (kolejność kolumn nie zmieniła się) i jest zachowywany po przeładowaniu. Skróty CSP przeliczone ponownie; axe-core = 0 naruszeń przy 1280 i 360 px.
- Tekst literacki i tłumaczenia nie zostały zmienione; rozmiar pliku (~2,6 MB) wynika z tekstu w siedmiu językach, a nie z osadzonych zasobów, więc nie można go zmniejszyć bez utraty treści.

Runda 6:
- Wyszukiwanie: lista wyników z kontekstem (pierwsze 100, kliknięcie = skok do wystąpienia) oraz, przy 0 wyników w aktywnym języku, przyciski przełączające bezpośrednio na język, w którym termin występuje; przewijanie uwzględnia wysokość panelu. Skróty CSP przeliczone ponownie.
- Wyszukiwanie tekstu: gdy w aktywnym języku nie ma wyników, pasek pokazuje teraz, w jakich innych językach termin występuje (np. „0 · RO: 70, DE: 30” dla „tău” po francusku), zamiast zwykłego „0”.
- Dostępność: okładka, pasek postępu i pasek narzędzi znajdują się teraz w punktach orientacyjnych ARIA; axe-core = 0 naruszeń (w tym `region`) przy 1280 i 360 px.
- Dodano politykę CSP (`<meta>`: skrypty tylko według skrótu, `connect-src 'none'`).
- Tekst literacki i tłumaczenia nie zostały zmienione.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Podsumowanie

Limpezimea to powieść science fiction autorstwa Alexandru-Ionuța Chiuțy, spakowana jako wydanie do czytania offline w jednym pliku HTML, w ośmiu językach (RO, EN, FR, IT, ES, PT, DE, HU), z aparatem krytycznym częściowo napisanym z pomocą sztucznej inteligencji (Claude). Funkcje: języki równoległe, motywy, wyszukiwanie, zakładki i notatki, pejzaż dźwiękowy, tryb skupienia. Brak żądań sieciowych; preferencje są przechowywane w localStorage (`limp.*`). Licencja MIT.

### 1.2.5 — 22.10.2026
- Urządzenia mobilne: wszystkie podpisy i przyciski interfejsu, które miały mniej niż 12 px (około 45 reguł: pasek narzędzi, spis treści, czasy rozdziałów, przyciski języków, przypisy, toast), mają teraz co najmniej 12 px; link „zacznij czytać” ma większy obszar dotyku. Kontrolki rozmiaru tekstu dla czytelnika (A−/A+) już istniały.

### 1.2.4 — 22.10.2026
- Pozostałe angielskie lub dwujęzyczne etykiety (postęp, reset, motyw, spis treści, okładka, bramka aparatu krytycznego, narzędzia) są teraz przetłumaczone na wszystkie 8 języków i aktualizują się przy zmianie języka.

### 1.2.3 — 22.10.2026
- Etykiety dostępności (postęp czytania, pauza, przyciski zamykania) oraz polecenie „Czytaj po rumuńsku” są teraz przetłumaczone na wszystkie języki.

