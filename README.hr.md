# Limpezimea

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 22. 11. 2026.

**Status:** stabilna · **Izvan mreže:** potpuno (nema mrežnih zahtjeva; EPUB se generira lokalno)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Znanstvenofantastični roman Alexandru-Ionuța Chiuțe, čitateljsko izdanje u jednoj HTML datoteci, na osam jezika (RO · EN · FR · IT · ES · PT · DE · HU).

**Aplikacija uživo:** https://chiuta.github.io/Limpezimea/

![Snimka zaslona](screenshot.en.png)

## Što je to

*Limpezimea* je znanstvenofantastični roman (opis na stranici: jezerce u planini Retezat koje proždire zvuk, red i sjećanje). Datoteka `index.html` sadrži cjelovit tekst na rumunjskom i prijevode na engleski, francuski, talijanski, španjolski, portugalski, njemački i mađarski, uz kritički aparat (kronika, „Tăul Mut”, studija). Prema napomeni u kolofonu, kritički aparat napisan je uz pomoć umjetne inteligencije (Claude). Aplikacija prikazuje 43 359 riječi, otprilike 241 minutu čitanja.

## Značajke

- Prebacivanje između 8 jezika (gumbi RO / EN / FR / IT / ES / PT / DE / HU; roman, kronika, „Tăul Mut” i kritička studija postoje na svih 8 jezika); mogućnost istodobnog prikaza više jezika (gumb „Broj jezika”).
- **Paralelno izdanje (2.0.0):** odaberite dva jezika i jezik glasa; odlomci stoje jedan uz drugi sa svojim parnjacima (naizmjenično na uskim zaslonima), par je istaknut, a dodir ga učvršćuje radi slušanja na bilo kojem jeziku (tipka `E`, gumb sadržaja ili paleta naredbi). Književni tekst ostaje nepromijenjen.
- Sadržaj po dijelovima i poglavljima, navigacija tipkama sa strelicama, paleta naredbi.
- Teme: tamna, svijetla, sepija, „jezerce”; veličina teksta u 5 koraka (A− / A+).
- Pretraživanje cijelog teksta (popis rezultata s kontekstom, skok na pojavu; ako se pojam ne pojavljuje u aktivnom jeziku, gumbi za prebacivanje na jezike u kojima se pojavljuje), konkordancija, rječnik „neprevedivih” riječi, minikarta, način fokusa.
- Zabilješke i osobne bilješke (s izvozom marginalija).
- Citat koji se može izrezati, tekstura „zrna” preko teksta, generativni zvučni krajolik (Web Audio), automatsko pomicanje, „Slušaj” (govorna sinteza preglednika).
- Zaštita od spoilera ispred kritičkog aparata („vrata”), uz zapamćeno otključavanje.
- Podrška za pristupačnost: poveznica „Preskoči na tekst”, ARIA živa regija, poštovanje postavke smanjenog kretanja.

## Korisnički vodič

1. Otvorite stranicu; jezik odaberite gumbima RO … HU (tipke `1`–`8` biraju jezik; `Shift` ili `Ctrl`/`Cmd` + klik, odnosno dugi pritisak, uključuje paralelni prikaz).
2. Otvorite „Sadržaj” za skok na poglavlje. `←` / `→` ili `k` / `j` vode na prethodno/sljedeće poglavlje; `Home`, `End`, `PageUp`, `PageDown` pomiču tekst.
3. `/` otvara pretraživanje; `Ctrl+K` / `Cmd+K` otvara paletu naredbi; `Esc` zatvara ploče.
4. `B` dodaje/uklanja zabilješku na trenutnom mjestu; `N` dodaje bilješku; `F` pokreće način fokusa; `P` mijenja broj prikazanih jezika.
5. Gumb teme kruži kroz teme; A− / A+ mijenjaju veličinu teksta (klik na „2/5” vraća je na zadano).
6. Gumbi u donjoj traci: Naredbe, Neprevedivo (rječnik), Konkordancija, Način fokusa, Minikarta, Zvučno polje, Zrno, Reprodukcija (automatsko pomicanje), Slušaj.
7. Položaj čitanja, zabilješke i bilješke automatski se čuvaju u pregledniku.

## Privatnost i mreža

- Aplikacija ne upućuje mrežne pozive (nema `fetch`, CDN-ova ni vanjskih resursa); kolofon navodi „bez praćenja, bez računa”.
- **Lokalna pohrana (`localStorage`, ključevi s prefiksom `limp.`):** jezik, tema, veličina teksta, položaj čitanja, zabilješke, bilješke, postavke (fokus, minikarta, zrno, glasnoća zvuka, brzina pomicanja), stanje otključavanja kritičkog aparata.
- „Slušaj” koristi govornu sintezu preglednika/sustava; njezino ponašanje ovisi o njima.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` (oko 2,6 MB) i otvorite ga u pregledniku; internet nije potreban.

## Licenca

MIT — vidi datoteku LICENSE

## Revizija

10. 10. 2026.: provjereno u pregledniku (0 JS pogrešaka, 0 mrežnih zahtjeva; pohrana samo `limp.*` u localStorageu). Ispravljen kontrast zaključanih stavki u sadržaju. Književni tekst i prijevodi (uključujući one uz pomoć umjetne inteligencije) nisu urednički pregledani u ovoj reviziji. (CSP politika dodana je 11. 10. 2026., vidi Povijest.)

## O knjizi i izvoz u EPUB (2.1.0, 27. 10. 2026.)

- **„O knjizi”** (gumb u sadržaju i u paleti naredbi, 8 jezika): kratak pregled sastavljen prema opisu repozitorija i početku teksta (ne izmišlja radnju i ne otkriva ništa), **ulomak** (prva 3 odlomka 1. poglavlja, preuzeta iz teksta na stranici, na trenutnom jeziku) i **vrijeme čitanja** izračunato za trenutni jezik (180 riječi/minuti, istim tempom kao u aplikaciji; rumunjski ≈ 241 min). Pregled na jezicima koji nisu ro/en strojno je preveden i nije dio objavljenog romana.
- **Izvoz u EPUB** (trenutni jezik; bez kritičkog aparata), generiran u pregledniku bez ovisnosti i bez mreže (ručno napisan nekomprimirani ZIP). Strukturno provjereno (valjan ZIP, `mimetype` prvi i nekomprimiran, ispravno oblikovan XML, 25 poglavlja + 4 dijela u sadržaju) za ro/en/hu; **nije provjereno pomoću epubchecka niti na fizičkom čitaču**.
- Književni tekst i prijevodi nisu mijenjani.
## EPUB 2.2.0: naslovnica i kritički aparat (27. 10. 2026.)

- **Tipografska naslovnica** u EPUB-u: SVG generiran u pregledniku (naslov, autor, stilizirani stupci zvučnog vala), deklariran kao `cover-image` i kao prva stranica. To je **tipografska naslovnica, a ne ilustracija**; bez vanjskih fontova ili slika.
- **EPUB s kritičkim aparatom** (zaseban gumb, označen „spoileri”): nakon romana dodaje stranicu s upozorenjem o spoilerima (tekst vrata same aplikacije), osvrt, priču „Nijemo jezerce” i kritičku studiju, na trenutnom jeziku, iz teksta na stranici. Zadani EPUB ostaje bez aparata.
- Strukturno provjereno (pohranjeni ZIP, `mimetype` prvi, ispravno oblikovan XML, usklađeni manifest/spine, tekst aparata jednak tekstu na stranici) za ro/en/hu pomoću `tests/epub.test.mjs`; **nije provjereno pomoću epubchecka niti na fizičkom čitaču**. Nove oznake na 8 jezika; fr/it/es/pt/de/hu strojni su prijevodi.
- **Još nije implementirano:** dugi sinopsis / opis po poglavljima (nema provjerenog izvora u repozitoriju osim samog teksta); ilustrirana naslovnica.


## Povijest / dnevnik promjena

### 2.2.0 — 27. 10. 2026. (prethodna: 2.1.0)

- EPUB: tipografska SVG naslovnica; drugi gumb za EPUB s kritičkim aparatom (spoileri). Književni tekst nepromijenjen.

### 2.1.0 — 27. 10. 2026. (prethodna: 2.0.0)

- Novo: „O knjizi” (pregled, ulomak, vrijeme čitanja) i lokalni izvoz u EPUB. Književni tekst nepromijenjen.

### 1.2.10 — 23. 10. 2026.

- Manifest: opis je navodio sedam jezika (bez HU); sada navodi svih osam. Novi test metapodataka.

### 1.2.9 — 23. 10. 2026.

- Pohrana: ključevi sada nose prefiks aplikacije (`limpezimea.*`); postojeći se podaci automatski migriraju pri pokretanju sa starih ključeva (`limp.*`), a starije sigurnosne kopije `.fff.json` i dalje se uvoze (fff-kit 1.2.0).
- Dijalozi: izvorni okviri `alert`/`confirm`/`prompt` zamijenjeni su pristupačnim, prevedenim dijalozima `FFF.dialog` (tipkovnica, zamka fokusa, Escape) s istim ponašanjem (fff-kit 1.2.0).

### 1.2.7 — 22. 10. 2026.

fff-kit 1.1.4: ciljevi dodira i najmanja veličina teksta. Ciljevi dodira/tekst ispravljeni u aplikaciji.

### 1.2.6 — 22. 10. 2026.

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

- 1.2.2 — 19. 10. 2026.: mađarsko izdanje je dovršeno: roman (25 poglavlja), kronika (38 stavki), priča „Tăul Mut” (22) i kritička studija (31) prevedeni su na mađarski, tako da cjelokupan sadržaj postoji na svih 8 jezika (prije je mađarski prikazivao engleski tekst). Mađarski tekst napisan je uz pomoć umjetne inteligencije, bez mađarskog provjernika pravopisa, i **treba lekturu izvornog govornika**; imena likova prate englesko izdanje (Ellie, Andrew, Serena, Theodore, Matthew, Mary, Roland, Anna). Datoteka sada ima oko 3 MB.
- 1.2.1 — 19. 10. 2026.: gumbi za veličinu teksta (A− / A+) na alatnoj traci bili su prazni, a njihove pristupačne oznake postojale su samo na RO/EN; sada prikazuju A− i A+ te imaju oznake na 8 jezika.

- 1.1.0 — 14. 10. 2026.: sigurnosna kopija i označavanje podataka (fff-kit).

- 1.0.0 — 12. 10. 2026.: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji (prva numerirana verzija; u kolofonu u podnožju, s oznakama na 7 jezika).

Krug 7:
- **Ispravljeno (reproducirano prije, provjereno poslije):** odabrali ste jezik (npr. EN), pritisnuli gumb „Prikazani jezici” da dodate drugi jezik, a sučelje (statusne poruke poput „Zabilješka dodana”, `lang` na `<html>`, pretraživanje u aktivnom jeziku) prebacilo se na rumunjski, jer je RO uvijek prvi u redoslijedu stupaca. Jezik koji je odabrao čitatelj sada ostaje glavni i u usporednom načinu (redoslijed stupaca nije se promijenio) te se čuva pri ponovnom učitavanju. CSP hashevi ponovno izračunati; axe-core = 0 povreda pri 1280 i 360 px.
- Književni tekst i prijevodi nisu mijenjani; veličina datoteke (~2,6 MB) potječe od teksta na sedam jezika, a ne od ugrađenih resursa, pa se ne može smanjiti bez gubitka sadržaja.

Krug 6:
- Pretraživanje: popis rezultata s kontekstom (prvih 100, klik = skok na pojavu) i, pri 0 rezultata u aktivnom jeziku, gumbi koji izravno prebacuju na jezik u kojem se pojam pojavljuje; pomicanje uzima u obzir visinu ploče. CSP hashevi ponovno izračunati.
- Pretraživanje teksta: kada nema rezultata u aktivnom jeziku, traka sada prikazuje na kojim se drugim jezicima pojam pojavljuje (npr. „0 · RO: 70, DE: 30” za „tău” na francuskom), umjesto običnog „0”.
- Pristupačnost: naslovnica, traka napretka i alatna traka sada su u ARIA orijentirima; axe-core = 0 povreda (uključujući `region`) pri 1280 i 360 px.
- Dodana CSP politika (`<meta>`: skripte samo po hashu, `connect-src 'none'`).
- Književni tekst i prijevodi nisu mijenjani.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Sažetak

Limpezimea je znanstvenofantastični roman Alexandru-Ionuța Chiuțe, upakiran kao čitateljsko izdanje izvan mreže u jednoj HTML datoteci, na osam jezika (RO, EN, FR, IT, ES, PT, DE, HU), s kritičkim aparatom djelomično napisanim uz pomoć umjetne inteligencije (Claude). Značajke: paralelni jezici, teme, pretraživanje, zabilješke i bilješke, zvučni krajolik, način fokusa. Bez mrežnih zahtjeva; postavke se čuvaju u localStorageu (`limp.*`). Licenca MIT.

### 1.2.5 — 22. 10. 2026.
- Mobilni uređaji: svi natpisi i gumbi sučelja koji su bili ispod 12 px (oko 45 pravila: alatna traka, sadržaj, vremena poglavlja, gumbi jezika, fusnote, toast) sada su najmanje 12 px; poveznica „započni čitanje” ima veću površinu dodira. Kontrole veličine teksta za čitatelja (A−/A+) već su postojale.

### 1.2.4 — 22. 10. 2026.
- Preostale engleske ili dvojezične oznake (napredak, ponovno postavljanje, tema, sadržaj, naslovnica, vrata kritičkog aparata, alati) sada su prevedene na svih 8 jezika i ažuriraju se pri promjeni jezika.

### 1.2.3 — 22. 10. 2026.
- Oznake pristupačnosti (napredak čitanja, pauza, gumbi za zatvaranje) i naredba „Čitaj na rumunjskom” sada su prevedene na sve jezike.

