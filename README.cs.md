# Limpezimea

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní · **Offline:** plně (žádné síťové požadavky; EPUB se generuje lokálně)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Sci-fi román Alexandru-Ionuțe Chiuțy, čtenářské vydání v jediném souboru HTML, v osmi jazycích (RO · EN · FR · IT · ES · PT · DE · HU).

**Živá aplikace:** https://chiuta.github.io/Limpezimea/

![Snímek obrazovky](screenshot.en.png)

## Co to je

*Limpezimea* je sci-fi román (popis na stránce: jezírko v pohoří Retezat, které požírá zvuk, řád a paměť). Soubor `index.html` obsahuje úplný text v rumunštině a překlady do angličtiny, francouzštiny, italštiny, španělštiny, portugalštiny, němčiny a maďarštiny, spolu s kritickým aparátem (kronika, „Tăul Mut“, studie). Podle poznámky v kolofonu byl kritický aparát napsán s pomocí umělé inteligence (Claude). Aplikace uvádí 43 359 slov, zhruba 241 minut čtení.

## Funkce

- Přepínání mezi 8 jazyky (tlačítka RO / EN / FR / IT / ES / PT / DE / HU; román, kronika, „Tăul Mut“ i kritická studie existují ve všech 8 jazycích); možnost zobrazit několik jazyků vedle sebe (tlačítko „Počet jazyků“).
- **Paralelní vydání (2.0.0):** vyberte dva jazyky a jazyk hlasu; odstavce stojí vedle svých protějšků (na úzkých obrazovkách prokládaně), dvojice je zvýrazněna a klepnutí ji připne k poslechu v kterémkoli jazyce (klávesa `E`, tlačítko obsahu nebo paleta příkazů). Literární text zůstává nedotčen.
- Obsah podle částí a kapitol, navigace šipkami, paleta příkazů.
- Motivy: tmavý, světlý, sépiový, „jezírko“; velikost textu v 5 krocích (A− / A+).
- Fulltextové vyhledávání (seznam výsledků s kontextem, skok na výskyt; pokud se výraz v aktivním jazyce nevyskytuje, tlačítka pro přepnutí do jazyků, kde se vyskytuje), konkordance, glosář „nepřeložitelných“ slov, minimapa, režim soustředění.
- Záložky a osobní poznámky (s exportem marginálií).
- Vystřihovatelný citát, textura „zrnění“ přes text, generativní zvuková scenérie (Web Audio), automatické posouvání, „Poslouchat“ (hlasová syntéza prohlížeče).
- Brána proti spoilerům před kritickým aparátem („brána“) s pamatováním odemčení.
- Podpora přístupnosti: odkaz „Přeskočit na text“, živá oblast ARIA, respektování předvolby omezeného pohybu.

## Uživatelská příručka

1. Otevřete stránku; jazyk zvolte tlačítky RO … HU (klávesy `1`–`8` volí jazyk; `Shift` nebo `Ctrl`/`Cmd` + klik, případně dlouhý stisk, přepíná paralelní zobrazení).
2. Otevřete „Obsah“ a přejděte na kapitolu. `←` / `→` nebo `k` / `j` přejdou na předchozí/další kapitolu; `Home`, `End`, `PageUp`, `PageDown` posouvají.
3. `/` otevře vyhledávání; `Ctrl+K` / `Cmd+K` otevře paletu příkazů; `Esc` zavře panely.
4. `B` přidá/odebere záložku na aktuální pozici; `N` přidá poznámku; `F` spustí režim soustředění; `P` změní počet zobrazených jazyků.
5. Tlačítko motivu přepíná mezi motivy; A− / A+ mění velikost textu (kliknutím na „2/5“ se vrátí výchozí).
6. Tlačítka ve spodní liště: Příkazy, Nepřeložitelné (glosář), Konkordance, Režim soustředění, Minimapa, Zvukové pole, Zrnění, Přehrát (automatické posouvání), Poslouchat.
7. Pozice čtení, záložky a poznámky se automaticky uchovávají v prohlížeči.

## Soukromí a síť

- Aplikace neprovádí žádná síťová volání (žádný `fetch`, CDN ani externí zdroje); kolofon uvádí „žádné sledování, žádné účty“.
- **Místní úložiště (`localStorage`, klíče s prefixem `limp.`):** jazyk, motiv, velikost textu, pozice čtení, záložky, poznámky, předvolby (soustředění, minimapa, zrnění, hlasitost zvuku, rychlost posouvání), stav odemčení kritického aparátu.
- „Poslouchat“ používá hlasovou syntézu prohlížeče/systému; její chování na nich závisí.

## Spuštění lokálně / offline

Stáhněte `index.html` (asi 2,6 MB) a otevřete jej v prohlížeči; internet nevyžaduje.

## Licence

MIT — viz soubor LICENSE

## Audit

10. 10. 2026: zkontrolováno v prohlížeči (0 chyb JS, 0 síťových požadavků; úložiště pouze `limp.*` v localStorage). Opraven kontrast zamčených položek v obsahu. Literární text a překlady (včetně těch s pomocí umělé inteligence) nebyly v tomto auditu redakčně kontrolovány. (Politika CSP byla přidána 11. 10. 2026, viz Historie.)

## O knize a export EPUB (2.1.0, 27. 10. 2026)

- **„O knize“** (tlačítko v obsahu a v paletě příkazů, 8 jazyků): stručný přehled sestavený z popisu repozitáře a začátku textu (nevymýšlí děj a neprozrazuje nic z něj), **ukázka** (první 3 odstavce kapitoly 1, převzaté z textu na stránce, v aktuálním jazyce) a **doba čtení** vypočtená pro aktuální jazyk (při 180 slovech/minutu, stejným tempem jako v aplikaci; rumunština ≈ 241 min). Přehled v jiných jazycích než ro/en je strojově přeložen a není součástí vydaného románu.
- **Export EPUB** (aktuální jazyk; bez kritického aparátu), generovaný v prohlížeči bez závislostí a bez sítě (ručně psaný nekomprimovaný ZIP). Strukturálně zkontrolováno (platný ZIP, `mimetype` první a nekomprimovaný, dobře utvořené XML, 25 kapitol + 4 části v obsahu) pro ro/en/hu; **nezkontrolováno pomocí epubcheck ani na fyzické čtečce**.
- Literární text a překlady nebyly změněny.
## EPUB 2.2.0: obálka a kritický aparát (27. 10. 2026)

- **Typografická obálka** v EPUB: SVG generované v prohlížeči (název, autor, stylizované sloupce zvukové vlny), deklarované jako `cover-image` a jako první stránka. Jde o **typografickou obálku, nikoli ilustraci**; žádné externí fonty ani obrázky.
- **EPUB s kritickým aparátem** (samostatné tlačítko, označené „spoilery“): za románem přidá stránku s varováním před spoilery (text brány samotné aplikace), recenzi, povídku „Němé jezírko“ a kritickou studii, v aktuálním jazyce, z textu na stránce. Výchozí EPUB zůstává bez aparátu.
- Strukturálně zkontrolováno (uložený ZIP, `mimetype` první, dobře utvořené XML, konzistentní manifest/spine, text aparátu shodný s textem na stránce) pro ro/en/hu pomocí `tests/epub.test.mjs`; **nezkontrolováno pomocí epubcheck ani na fyzické čtečce**. Nové popisky v 8 jazycích; fr/it/es/pt/de/hu jsou strojové překlady.
- **Dosud neimplementováno:** dlouhá synopse / popis po kapitolách (v repozitáři není ověřený zdroj kromě samotného textu); ilustrovaná obálka.


## Historie / Seznam změn

### 2.2.0 — 27. 10. 2026 (předchozí: 2.1.0)

- EPUB: typografická obálka SVG; druhé tlačítko pro EPUB s kritickým aparátem (spoilery). Literární text beze změny.

### 2.1.0 — 27. 10. 2026 (předchozí: 2.0.0)

- Nové: „O knize“ (přehled, ukázka, doba čtení) a lokální export EPUB. Literární text beze změny.

### 1.2.10 — 23. 10. 2026

- Manifest: popis uváděl sedm jazyků (bez HU); nyní uvádí všech osm. Nový test metadat.

### 1.2.9 — 23. 10. 2026

- Úložiště: klíče nyní nesou prefix aplikace (`limpezimea.*`); stávající data se při spuštění automaticky migrují ze starých klíčů (`limp.*`) a starší zálohy `.fff.json` lze dál importovat (fff-kit 1.2.0).
- Dialogy: nativní okna `alert`/`confirm`/`prompt` byla nahrazena přístupnými, přeloženými dialogy `FFF.dialog` (klávesnice, past na fokus, Escape) se stejným chováním (fff-kit 1.2.0).

### 1.2.7 — 22. 10. 2026

fff-kit 1.1.4: dotykové cíle a minimální velikost textu. Dotykové cíle/text opraveny v aplikaci.

### 1.2.6 — 22. 10. 2026

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

- 1.2.2 — 19. 10. 2026: maďarské vydání je kompletní: román (25 kapitol), kronika (38 položek), povídka „Tăul Mut“ (22) a kritická studie (31) jsou přeloženy do maďarštiny, takže veškerý obsah existuje ve všech 8 jazycích (dříve maďarština zobrazovala anglický text). Maďarský text byl napsán s pomocí umělé inteligence, bez maďarské kontroly pravopisu, a **potřebuje korekturu rodilým mluvčím**; jména postav se řídí anglickým vydáním (Ellie, Andrew, Serena, Theodore, Matthew, Mary, Roland, Anna). Soubor má nyní asi 3 MB.
- 1.2.1 — 19. 10. 2026: tlačítka velikosti textu (A− / A+) na panelu nástrojů byla prázdná a jejich popisky pro přístupnost existovaly jen v RO/EN; nyní zobrazují A− a A+ a mají popisky v 8 jazycích.

- 1.1.0 — 14. 10. 2026: záloha a označování dat (fff-kit).

- 1.0.0 — 12. 10. 2026: verze a datum poslední aktualizace se zobrazují v aplikaci (první číslovaná verze; v kolofonu v patičce, s popisky v 7 jazycích).

Kolo 7:
- **Opraveno (nejprve reprodukováno, poté ověřeno):** zvolili jste jazyk (např. EN), stiskli tlačítko „Zobrazené jazyky“ pro přidání druhého jazyka a rozhraní (stavové zprávy jako „Záložka přidána“, `lang` na `<html>`, vyhledávání v aktivním jazyce) se přepnulo do rumunštiny, protože RO je v pořadí sloupců vždy první. Jazyk zvolený čtenářem nyní zůstává hlavním i v srovnávacím režimu (pořadí sloupců se nezměnilo) a uchovává se po opětovném načtení. Hashe CSP přepočítány; axe-core = 0 porušení při 1280 a 360 px.
- Literární text a překlady nebyly změněny; velikost souboru (~2,6 MB) pochází z textu v sedmi jazycích, nikoli z vložených zdrojů, takže ji nelze snížit bez ztráty obsahu.

Kolo 6:
- Vyhledávání: seznam výsledků s kontextem (prvních 100, klik = skok na výskyt) a při 0 výsledcích v aktivním jazyce tlačítka, která přímo přepnou do jazyka, kde se výraz vyskytuje; posouvání bere v úvahu výšku panelu. Hashe CSP přepočítány.
- Vyhledávání v textu: pokud v aktivním jazyce nejsou žádné výsledky, lišta nyní ukazuje, ve kterých dalších jazycích se výraz vyskytuje (např. „0 · RO: 70, DE: 30“ pro „tău“ ve francouzštině), místo prosté „0“.
- Přístupnost: obálka, ukazatel průběhu a panel nástrojů jsou nyní v orientačních bodech ARIA; axe-core = 0 porušení (včetně `region`) při 1280 a 360 px.
- Přidána politika CSP (`<meta>`: skripty pouze podle hashe, `connect-src 'none'`).
- Literární text a překlady nebyly změněny.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Shrnutí

Limpezimea je sci-fi román Alexandru-Ionuțe Chiuțy, zabalený jako offline čtenářské vydání v jediném souboru HTML, v osmi jazycích (RO, EN, FR, IT, ES, PT, DE, HU), s kritickým aparátem částečně napsaným s pomocí umělé inteligence (Claude). Funkce: paralelní jazyky, motivy, vyhledávání, záložky a poznámky, zvuková scenérie, režim soustředění. Žádné síťové požadavky; předvolby se ukládají v localStorage (`limp.*`). Licence MIT.

### 1.2.5 — 22. 10. 2026
- Mobil: všechny popisky a tlačítka rozhraní, které měly méně než 12 px (asi 45 pravidel: panel nástrojů, obsah, časy kapitol, tlačítka jazyků, poznámky pod čarou, toast), mají nyní alespoň 12 px; odkaz „začít číst“ má větší dotykovou plochu. Ovládací prvky velikosti textu pro čtenáře (A−/A+) již existovaly.

### 1.2.4 — 22. 10. 2026
- Zbývající anglické nebo dvojjazyčné popisky (průběh, reset, motiv, obsah, obálka, brána kritického aparátu, nástroje) jsou nyní přeloženy do všech 8 jazyků a při změně jazyka se aktualizují.

### 1.2.3 — 22. 10. 2026
- Popisky pro přístupnost (průběh čtení, pauza, tlačítka zavření) a příkaz „Číst v rumunštině“ jsou nyní přeloženy do všech jazyků.

