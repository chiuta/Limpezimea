# Limpezimea

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne (žiadne sieťové požiadavky; EPUB sa generuje lokálne)

Jazyky rozhrania: **rumunčina, angličtina, francúzština, taliančina, španielčina, portugalčina (PT), nemčina, maďarčina**

Vedecko-fantastický román Alexandru-Ionuț Chiuță, čitateľské vydanie v jedinom súbore HTML, v ôsmich jazykoch (RO · EN · FR · IT · ES · PT · DE · HU).

**Živá aplikácia:** https://chiuta.github.io/Limpezimea/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

*Limpezimea* je vedecko-fantastický román (opis na stránke: horské jazero v pohorí Retezat, ktoré pohlcuje zvuk, poriadok a pamäť). Súbor `index.html` obsahuje celý text v rumunčine a preklady do angličtiny, francúzštiny, taliančiny, španielčiny, portugalčiny, nemčiny a maďarčiny, ako aj kritický aparát (kronika, „Tăul Mut“, štúdia). Podľa poznámky v kolofóne bol kritický aparát napísaný s pomocou umelej inteligencie (Claude). Aplikácia uvádza 43 359 slov, približne 241 minút čítania.

## Funkcie

- Prepínanie medzi 8 jazykmi (tlačidlá RO / EN / FR / IT / ES / PT / DE / HU; román, kronika, „Tăul Mut“ a kritická štúdia existujú vo všetkých 8 jazykoch); možnosť zobraziť viac jazykov paralelne (tlačidlo „Počet jazykov“).
- **Paralelné vydanie (2.0.0):** vyberte dva jazyky a jazyk hlasu; odseky stoja vedľa svojich protikladov (na úzkych obrazovkách sa striedajú), dvojica je zvýraznená a ťuknutie ju pripne, aby ste ju mohli počúvať v oboch jazykoch (kláves `E`, tlačidlo obsahu alebo paleta príkazov). Literárny text zostáva nedotknutý.
- Obsah podľa častí a kapitol, navigácia šípkami, paleta príkazov.
- Témy: tmavá, svetlá, sépia, „jazero“; veľkosť textu v 5 krokoch (A− / A+).
- Fulltextové vyhľadávanie (zoznam výsledkov s kontextom, skok na výskyt; ak sa výraz v aktívnom jazyku nevyskytuje, tlačidlá na prepnutie do jazykov, v ktorých sa nachádza), konkordancia, slovník „neprekladateľných“ pojmov, minimapa, režim sústredenia.
- Záložky a osobné poznámky (s exportom marginálií).
- Vystrihnuteľný citát, textúra „zrna“ nad textom, generatívna zvuková kulisa (Web Audio), automatické posúvanie, „Počúvať“ (hlasová syntéza prehliadača).
- Ochrana pred spoilermi pred kritickým aparátom („brána“), odomknutie sa pamätá.
- Podpora prístupnosti: odkaz „Preskočiť na text“, živá oblasť ARIA, rešpektovanie nastavenia zníženého pohybu.

## Používateľská príručka

1. Otvorte stránku; jazyk vyberte tlačidlami RO … HU (klávesy `1`–`8` vyberajú jazyk; `Shift` alebo `Ctrl`/`Cmd` + kliknutie, prípadne dlhé stlačenie, prepína paralelné zobrazenie).
2. Otvorením „Obsahu“ môžete preskočiť na kapitolu. `←` / `→` alebo `k` / `j` prechádzajú na predchádzajúcu/nasledujúcu kapitolu; `Home`, `End`, `PageUp`, `PageDown` posúvajú.
3. `/` otvorí vyhľadávanie; `Ctrl+K` / `Cmd+K` otvorí paletu príkazov; `Esc` zatvorí panely.
4. `B` pridá/odstráni záložku na aktuálnej pozícii; `N` pridá poznámku; `F` spustí režim sústredenia; `P` mení počet zobrazených jazykov.
5. Tlačidlo témy cyklicky prepína témy; A− / A+ menia veľkosť textu (kliknutie na „2/5“ ju obnoví).
6. Tlačidlá v dolnej lište: Príkazy, Neprekladateľné (slovník), Konkordancia, Režim sústredenia, Minimapa, Zvukové pole, Zrno, Prehrať (automatické posúvanie), Počúvať.
7. Pozícia čítania, záložky a poznámky sa automaticky ukladajú v prehliadači.

## Súkromie a sieť

- Aplikácia nevykonáva žiadne sieťové volania (žiadne `fetch`, CDN ani externé zdroje); kolofón uvádza „bez sledovania, bez účtov“.
- **Lokálne úložisko (`localStorage`, kľúče s predponou `limp.`):** jazyk, téma, veľkosť textu, pozícia čítania, záložky, poznámky, nastavenia (sústredenie, minimapa, zrno, hlasitosť zvuku, rýchlosť posúvania), stav odomknutia kritického aparátu.
- „Počúvať“ využíva hlasovú syntézu prehliadača/systému; jej správanie od nich závisí.

## Lokálne spustenie / offline

Stiahnite si `index.html` (približne 2,6 MB) a otvorte ho v prehliadači; internet nie je potrebný.

## Licencia

MIT — pozri súbor LICENSE

## Audit

2026-10-10: skontrolované v prehliadači (0 chýb JS, 0 sieťových požiadaviek; úložisko iba `limp.*` v localStorage). Opravený kontrast zamknutých položiek v obsahu. Literárny text a preklady (vrátane tých s pomocou umelej inteligencie) neboli v tomto audite redakčne revidované. (Politika CSP bola pridaná 2026-10-11, pozri História.)

## O knihe a export do EPUB (2.1.0, 2026-10-27)

- **„O knihe“** (tlačidlo v obsahu a v palete príkazov, 8 jazykov): krátky prehľad napísaný z opisu repozitára a začiatku textu (nevymýšľa dej a neprezrádza spoilery), **ukážka** (prvé 3 odseky kapitoly 1, prevzaté z textu na stránke, v aktuálnom jazyku) a **čas čítania** vypočítaný pre aktuálny jazyk (180 slov za minútu, rovnaké tempo ako v aplikácii; rumunčina ≈ 241 min). Prehľad v iných jazykoch než ro/en je strojovo preložený a nie je súčasťou publikovaného románu.
- **Export do EPUB** (aktuálny jazyk; bez kritického aparátu), generovaný v prehliadači bez závislostí a bez siete (ručne napísaný nekomprimovaný ZIP). Štrukturálne overené (platný ZIP, `mimetype` prvý a nekomprimovaný, korektne tvarovaný XML, 25 kapitol + 4 časti v obsahu) pre ro/en/hu; **neoverené pomocou epubcheck ani na fyzickej čítačke**.
- Literárny text a preklady neboli zmenené.
## EPUB 2.2.0: obálka a kritický aparát (2026-10-27)

- **Typografická obálka** v EPUB: SVG generované v prehliadači (názov, autor, štylizované stĺpce zvukovej vlny), deklarované ako `cover-image` a ako prvá strana. Ide o **typografickú obálku, nie ilustráciu**; žiadne externé písma ani obrázky.
- **EPUB s kritickým aparátom** (samostatné tlačidlo, označené „spoilery“): po románe pridáva stranu s upozornením na spoilery (vlastný text „brány“ aplikácie), recenziu, poviedku „Nemé jazero“ a kritickú štúdiu, v aktuálnom jazyku, z textu na stránke. Predvolený EPUB zostáva bez aparátu.
- Štrukturálne overené (nekomprimovaný ZIP, `mimetype` prvý, korektne tvarovaný XML, manifest/spine konzistentné, text aparátu sa rovná textu stránky) pre ro/en/hu pomocou `tests/epub.test.mjs`; **neoverené pomocou epubcheck ani na fyzickej čítačke**. Nové popisky v 8 jazykoch; fr/it/es/pt/de/hu sú strojové preklady.
- **Stále neimplementované:** dlhý synopsis / opis kapitolu po kapitole (v repozitári okrem samotného textu nie je overený zdroj); ilustrovaná obálka.


## História / Zoznam zmien

### 2.2.0 — 2026-10-27 (predchádzajúca: 2.1.0)

- EPUB: typografická SVG obálka; druhé tlačidlo pre EPUB s kritickým aparátom (spoilery). Literárny text nezmenený.

### 2.1.0 — 2026-10-27 (predchádzajúca: 2.0.0)

- Nové: „O knihe“ (prehľad, ukážka, čas čítania) a lokálny export do EPUB. Literárny text nezmenený.

### 1.2.10 — 2026-10-23

- Manifest: opis uvádzal sedem jazykov (bez HU); teraz uvádza všetkých osem. Nový test metadát.

### 1.2.9 — 2026-10-23

- Úložisko: kľúče teraz nesú predponu aplikácie (`limpezimea.*`); existujúce údaje sa pri spustení automaticky migrujú zo starých kľúčov (`limp.*`) a staršie zálohy `.fff.json` sa stále importujú (fff-kit 1.2.0).
- Dialógy: natívne okná `alert`/`confirm`/`prompt` boli nahradené prístupnými, preloženými dialógmi `FFF.dialog` (klávesnica, zachytenie fokusu, Escape) s rovnakým správaním (fff-kit 1.2.0).

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu. Dotykové plochy/text opravené v aplikácii.

### 1.2.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

- 1.2.2 — 2026-10-19: maďarské vydanie je kompletné: román (25 kapitol), kronika (38 položiek), poviedka „Tăul Mut“ (22) a kritická štúdia (31) sú preložené do maďarčiny, takže celý obsah existuje vo všetkých 8 jazykoch (predtým maďarčina zobrazovala anglický text). Maďarský text bol napísaný s pomocou umelej inteligencie, bez maďarskej kontroly pravopisu, a **potrebuje korektúru rodeným hovorcom**; mená postáv sledujú anglické vydanie (Ellie, Andrew, Serena, Theodore, Matthew, Mary, Roland, Anna). Súbor má teraz približne 3 MB.
- 1.2.1 — 2026-10-19: tlačidlá veľkosti textu (A− / A+) v paneli nástrojov boli prázdne a ich popisky pre prístupnosť existovali iba v RO/EN; teraz zobrazujú A− a A+ a majú popisky v 8 jazykoch.

- 1.1.0 — 2026-10-14: Zálohovanie a označovanie údajov (fff-kit).

- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (prvá číslovaná verzia; v kolofóne v pätičke, popisky v 7 jazykoch).

Kolo 7:
- **Opravené (reprodukované predtým, overené potom):** zvolili ste jazyk (napr. EN), stlačili ste tlačidlo „Zobrazené jazyky“, aby ste pridali druhý jazyk, a rozhranie (stavové správy ako „Záložka pridaná“, `lang` na `<html>`, vyhľadávanie v aktívnom jazyku) sa prepolo na rumunčinu, pretože RO je v poradí stĺpcov vždy prvá. Jazyk zvolený čitateľom teraz zostáva hlavným aj v porovnávacom režime (poradie stĺpcov sa nezmenilo) a uchováva sa pri opätovnom načítaní. Haše CSP boli prepočítané; axe-core = 0 porušení pri 1280 a 360 px.
- Literárny text a preklady neboli zmenené; veľkosť súboru (~2,6 MB) pochádza z textu v siedmich jazykoch, nie z vložených zdrojov, takže ju nemožno zmenšiť bez straty obsahu.

Kolo 6:
- Vyhľadávanie: zoznam výsledkov s kontextom (prvých 100, kliknutie = skok na výskyt) a pri 0 výsledkoch v aktívnom jazyku tlačidlá, ktoré priamo prepnú do jazyka, v ktorom sa výraz nachádza; posúvanie zohľadňuje výšku panela. Haše CSP boli prepočítané.
- Vyhľadávanie v texte: ak v aktívnom jazyku nie sú výsledky, lišta teraz zobrazí, v ktorých iných jazykoch sa výraz vyskytuje (napr. „0 · RO: 70, DE: 30“ pre „tău“ vo francúzštine), namiesto obyčajnej „0“.
- Prístupnosť: obálka, ukazovateľ priebehu a panel nástrojov sú teraz v orientačných bodoch ARIA; axe-core = 0 porušení (vrátane `region`) pri 1280 a 360 px.
- Pridaná politika CSP (`<meta>`: skripty iba podľa haša, `connect-src 'none'`).
- Literárny text a preklady neboli zmenené.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Zhrnutie

Limpezimea je vedecko-fantastický román Alexandru-Ionuț Chiuță, zabalený ako offline čitateľské vydanie v jedinom súbore HTML, v ôsmich jazykoch (RO, EN, FR, IT, ES, PT, DE, HU), s kritickým aparátom čiastočne napísaným s pomocou umelej inteligencie (Claude). Funkcie: paralelné jazyky, témy, vyhľadávanie, záložky a poznámky, zvuková kulisa, režim sústredenia. Žiadne sieťové požiadavky; nastavenia sa ukladajú v localStorage (`limp.*`). Licencia MIT.

### 1.2.5 — 2026-10-22
- Mobil: všetky popisky a tlačidlá rozhrania pod 12 px (približne 45 pravidiel: panel nástrojov, obsah, časy kapitol, jazykové tlačidlá, poznámky pod čiarou, oznámenie) sú teraz aspoň 12 px; odkaz „začať čítať“ má väčšiu dotykovú plochu. Ovládacie prvky veľkosti textu pre čitateľa (A−/A+) už existovali.

### 1.2.4 — 2026-10-22
- Zostávajúce anglické alebo dvojjazyčné popisky (priebeh, reset, téma, obsah, obálka, brána kritického aparátu, nástroje) sú teraz preložené do všetkých 8 jazykov a aktualizujú sa pri zmene jazyka.

### 1.2.3 — 2026-10-22
- Popisky prístupnosti (priebeh čítania, pauza, tlačidlá zatvorenia) a príkaz „Čítať v rumunčine“ sú teraz preložené do všetkých jazykov.

