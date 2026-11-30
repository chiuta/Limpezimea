# Limpezimea

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plene (neniuj retaj petoj; la EPUB estas generata loke)

Lingvoj de la interfaco: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Sciencfikcia romano de Alexandru-Ionuț Chiuță, legeldono en unu sola HTML-dosiero, en ok lingvoj (RO · EN · FR · IT · ES · PT · DE · HU).

**Aplikaĵo rete:** https://chiuta.github.io/Limpezimea/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

*Limpezimea* estas sciencfikcia romano (la priskribo en la paĝo: monta lago en la Retezat-montaro, kiu manĝas sonon, ordon kaj memoron). La dosiero `index.html` enhavas la plenan tekston en la rumana kaj tradukojn en la anglan, francan, italan, hispanan, portugalan, germanan kaj hungaran, plus kritikan aparaton (kroniko, "Tăul Mut", studo). Laŭ la noto en la kolofono, la kritika aparato estis verkita kun helpo de artefarita inteligento (Claude). La aplikaĵo raportas 43,359 vortojn, proksimume 241 minutojn da legado.

## Funkcioj

- Ŝanĝo inter la 8 lingvoj (butonoj RO / EN / FR / IT / ES / PT / DE / HU; la romano, la kroniko, "Tăul Mut" kaj la kritika studo ekzistas en ĉiuj 8 lingvoj); opcio por montri plurajn lingvojn paralele (butono "Nombro de lingvoj").
- **Paralela eldono (2.0.0):** elektu du lingvojn kaj la lingvon de la voĉo; alineoj staras flank-al-flanke kun siaj ekvivalentoj (intermiksite sur mallarĝaj ekranoj), la paro estas emfazata, kaj tuŝo fiksas ĝin por aŭskulti en ambaŭ lingvoj (klavo `E`, butono de la enhavo aŭ komandpaletro). La literatura teksto restas netuŝita.
- Enhavtabelo laŭ partoj kaj ĉapitroj, navigado per sagoklavoj, komandpaletro.
- Temoj: malluma, luma, sepia, "lago"; teksta grandeco en 5 ŝtupoj (A− / A+).
- Plenteksta serĉo (listo de rezultoj kun kunteksto, salto al la trovo; se la termino ne aperas en la aktiva lingvo, butonoj por ŝanĝi al la lingvoj, kie ĝi aperas), konkordanco, glosaro de "netradukeblaĵoj", minimapo, fokusa reĝimo.
- Legosignoj kaj personaj notoj (kun eksporto de la marĝenaĵoj).
- Detranĉebla citaĵo, "greneca" teksturo super la teksto, generativa sonpejzaĝo (Web Audio), aŭtomata rulumado, "Aŭskulti" (la parolsintezo de la retumilo).
- Kontraŭ-spoila pordego antaŭ la kritika aparato ("pordego"), kun memorata malŝloso.
- Subteno de alirebleco: ligilo "Salti al la teksto", ARIA-live-regiono, respekto de la prefero pri malpliigita movo.

## Uzogvidilo

1. Malfermu la paĝon; elektu la lingvon per la butonoj RO … HU (la klavoj `1`–`8` elektas la lingvon; `Shift` aŭ `Ctrl`/`Cmd` + klako, aŭ longa premo, ŝaltas/malŝaltas la paralelan montron).
2. Malfermu "Enhavo" por salti al ĉapitro. `←` / `→` aŭ `k` / `j` iras al la antaŭa/sekva ĉapitro; `Home`, `End`, `PageUp`, `PageDown` rulumas.
3. `/` malfermas la serĉon; `Ctrl+K` / `Cmd+K` malfermas la komandpaletron; `Esc` fermas la panelojn.
4. `B` aldonas/forigas legosignon ĉe la nuna pozicio; `N` aldonas noton; `F` startigas la fokusan reĝimon; `P` ŝanĝas la nombron de montrataj lingvoj.
5. La butono de temo ciklas tra la temoj; A− / A+ ŝanĝas la tekstan grandecon (klako sur "2/5" restarigas ĝin).
6. La butonoj en la suba breto: Komandoj, Netradukeblaĵoj (glosaro), Konkordanco, Fokusa reĝimo, Minimapo, Sonkampo, Grenoj, Ludi (aŭtomata rulumado), Aŭskulti.
7. La legopozicio, legosignoj kaj notoj estas konservataj aŭtomate en la retumilo.

## Privateco kaj reto

- La aplikaĵo faras neniujn retajn vokojn (neniu `fetch`, CDN-oj aŭ eksteraj rimedoj); la kolofono deklaras "neniu spurado, neniuj kontoj".
- **Loka stokado (`localStorage`, ŝlosiloj kun prefikso `limp.`):** lingvo, temo, teksta grandeco, legopozicio, legosignoj, notoj, preferoj (fokuso, minimapo, grenoj, sonvolumo, rulumrapido), la malŝlosa stato de la kritika aparato.
- "Aŭskulti" uzas la parolsintezon de la retumilo/sistemo; ĝia konduto dependas de tiuj.

## Loka / senreta uzo

Elŝutu `index.html` (ĉirkaŭ 2.6 MB) kaj malfermu ĝin en retumilo; ĝi ne bezonas interreton.

## Licenco

MIT — vidu la dosieron LICENSE

## Revizio

2026-10-10: kontrolite en la retumilo (0 JS-eraroj, 0 retaj petoj; stokado nur `limp.*` en localStorage). Korektita la kontrasto de la ŝlositaj eroj en la enhavtabelo. La literatura teksto kaj la tradukoj (inkluzive de tiuj kun helpo de AI) ne estis redakte reviziitaj en ĉi tiu revizio. (La CSP-politiko estis aldonita la 2026-10-11, vidu Historio.)

## Pri la libro kaj EPUB-eksporto (2.1.0, 2026-10-27)

- **"Pri la libro"** (butono en la enhavo kaj en la komandpaletro, 8 lingvoj): mallonga superrigardo verkita surbaze de la priskribo de la deponejo kaj la komenco de la teksto (ĝi ne inventas intrigon kaj ne donas spoilaĵojn), **eltiraĵo** (la unuaj 3 alineoj de ĉapitro 1, prenitaj el la teksto en la paĝo, en la nuna lingvo) kaj la **legotempo** kalkulita por la nuna lingvo (je 180 vortoj/minuto, la sama rapideco kiel en la aplikaĵo; rumane ≈ 241 min). La superrigardo en aliaj lingvoj ol ro/en estas maŝine tradukita kaj ne estas parto de la eldonita romano.
- **EPUB-eksporto** (nuna lingvo; sen la kritika aparato), generita en la retumilo sen dependaĵoj kaj sen reto (mane verkita nekunpremita ZIP). Struktura kontrolo (valida ZIP, `mimetype` unua kaj nekunpremita, bone formita XML, 25 ĉapitroj + 4 partoj en la enhavo) por ro/en/hu; **ne kontrolita per epubcheck nek en fizika legilo**.
- La literatura teksto kaj la tradukoj ne estis modifitaj.
## EPUB 2.2.0: kovrilo kaj kritika aparato (2026-10-27)

- **Tipografia kovrilo** en la EPUB: SVG generita en la retumilo (titolo, aŭtoro, stiligitaj sonondaj strioj), deklarita kiel `cover-image` kaj kiel unua paĝo. Ĝi estas **tipografia kovrilo, ne ilustraĵo**; neniuj eksteraj tiparoj aŭ bildoj.
- **EPUB kun kritika aparato** (aparta butono, markita "spoilaĵoj"): post la romano ĝi aldonas la paĝon pri averto de spoilaĵoj (la propra pordega teksto de la aplikaĵo), la recenzon, la rakonton "La Muta Lago" kaj la kritikan studon, en la nuna lingvo, el la teksto en la paĝo. La defaŭlta EPUB restas sen la aparato.
- Struktura kontrolo (stokita ZIP, `mimetype` unua, bone formita XML, manifesto/spine koheraj, teksto de la aparato egala al la paĝa teksto) por ro/en/hu per `tests/epub.test.mjs`; **ne kontrolita per epubcheck nek en fizika legilo**. Novaj etikedoj en 8 lingvoj; fr/it/es/pt/de/hu estas maŝinaj tradukoj.
- **Ankoraŭ ne realigite:** longa sinoptiko / ĉapitro-post-ĉapitra priskribo (neniu kontrolita fonto en la deponejo krom la teksto mem); ilustrita kovrilo.


## Historio / Ŝanĝoprotokolo

### 2.2.0 — 2026-10-27 (antaŭa: 2.1.0)

- EPUB: tipografia SVG-kovrilo; dua butono por EPUB kun la kritika aparato (spoilaĵoj). Literatura teksto neŝanĝita.

### 2.1.0 — 2026-10-27 (antaŭa: 2.0.0)

- Nova: "Pri la libro" (superrigardo, eltiraĵo, legotempo) kaj loka EPUB-eksporto. Literatura teksto neŝanĝita.

### 1.2.10 — 2026-10-23

- Manifesto: la priskribo listigis sep lingvojn (sen HU); nun ĝi listigas ĉiujn ok. Nova testo de metadatenoj.

### 1.2.9 — 2026-10-23

- Stokado: la ŝlosiloj nun portas la prefikson de la aplikaĵo (`limpezimea.*`); ekzistantaj datenoj estas aŭtomate migrataj ĉe starto el la malnova(j) ŝlosilo(j) (`limp.*`), kaj pli malnovaj sekurkopioj `.fff.json` ankoraŭ importiĝas (fff-kit 1.2.0).
- Dialogoj: la denaskaj skatoloj `alert`/`confirm`/`prompt` estis anstataŭigitaj per alireblaj, tradukitaj dialogoj `FFF.dialog` (klavaro, fokusa kaptilo, Escape) kun sama konduto (fff-kit 1.2.0).

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco. Tuŝceloj/teksto korektitaj en la aplikaĵo.

### 1.2.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600,000 iteracioj, protekto kontraŭ clickjacking.

- 1.2.2 — 2026-10-19: la hungara eldono estas kompleta: la romano (25 ĉapitroj), la kroniko (38 eroj), la rakonto "Tăul Mut" (22) kaj la kritika studo (31) estas tradukitaj al la hungara, tiel ke la tuta enhavo ekzistas en ĉiuj 8 lingvoj (antaŭe la hungara montris la anglan tekston). La hungara teksto estis verkita kun helpo de AI, sen hungara literumilo, kaj **bezonas kontrollegadon de denaska parolanto**; la nomoj de la roluloj sekvas la anglan eldonon (Ellie, Andrew, Serena, Theodore, Matthew, Mary, Roland, Anna). La dosiero nun grandas ĉirkaŭ 3 MB.
- 1.2.1 — 2026-10-19: la butonoj de teksta grandeco (A− / A+) en la ilbreto estis malplenaj kaj iliaj alireblecaj etikedoj ekzistis nur en RO/EN; nun ili montras A− kaj A+ kaj havas etikedojn en 8 lingvoj.

- 1.1.0 — 2026-10-14: Sekurkopio kaj etikedado de datenoj (fff-kit).

- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (unua numerita versio; en la kolofono de la piedlinio, etikedita en 7 lingvoj).

Rondo 7:
- **Korektita (reprodukte antaŭe, kontrolite poste):** vi elektis lingvon (ekz. EN), premis la butonon "Montrataj lingvoj" por aldoni duan lingvon, kaj la interfaco (statmesaĝoj kiel "Legosigno aldonita", `lang` sur `<html>`, serĉo en la aktiva lingvo) ŝanĝiĝis al la rumana, ĉar RO ĉiam estas unua en la ordo de la kolumnoj. La lingvo elektita de la leganto nun restas la ĉefa ankaŭ en komparreĝimo (la ordo de la kolumnoj ne ŝanĝiĝis) kaj estas konservata post reŝargo. CSP-haŝoj rekalkulitaj; axe-core = 0 malobservoj ĉe 1280 kaj 360 px.
- La literatura teksto kaj la tradukoj ne estis modifitaj; la dosiergrando (~2.6 MB) venas de la teksto en sep lingvoj, ne de enigitaj rimedoj, do ĝi ne povas esti reduktita sen perdi enhavon.

Rondo 6:
- Serĉo: listo de rezultoj kun kunteksto (la unuaj 100, klako = salto al la trovo) kaj, ĉe 0 rezultoj en la aktiva lingvo, butonoj kiuj rekte ŝanĝas al la lingvo, kie la termino aperas; la rulumado konsideras la altecon de la panelo. CSP-haŝoj rekalkulitaj.
- Teksta serĉo: kiam ne estas rezultoj en la aktiva lingvo, la breto nun montras en kiuj aliaj lingvoj la termino aperas (ekz. "0 · RO: 70, DE: 30" por "tău" en la franca), anstataŭ simpla "0".
- Alirebleco: la kovrilo, la progresostrio kaj la ilbreto nun estas en ARIA-orientpunktoj; axe-core = 0 malobservoj (inkluzive de `region`) ĉe 1280 kaj 360 px.
- Aldonita CSP-politiko (`<meta>`: skriptoj nur per haŝo, `connect-src 'none'`).
- La literatura teksto kaj la tradukoj ne estis modifitaj.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Resumo

Limpezimea estas sciencfikcia romano de Alexandru-Ionuț Chiuță, pakita kiel senreta legeldono en unu sola HTML-dosiero, en ok lingvoj (RO, EN, FR, IT, ES, PT, DE, HU), kun kritika aparato parte verkita kun helpo de AI (Claude). Funkcioj: paralelaj lingvoj, temoj, serĉo, legosignoj kaj notoj, sonpejzaĝo, fokusa reĝimo. Neniuj retaj petoj; preferoj estas konservataj en localStorage (`limp.*`). Licenco MIT.

### 1.2.5 — 2026-10-22
- Poŝtelefone: ĉiuj interfacaj etikedoj kaj butonoj sub 12 px (ĉirkaŭ 45 reguloj: ilbreto, enhavtabelo, ĉapitraj tempoj, lingvobutonoj, piednotoj, toast) nun estas almenaŭ 12 px; la ligilo "komenci legadon" havas pli grandan tuŝareon. La kontroliloj de teksta grandeco de la leganto (A−/A+) jam ekzistis.

### 1.2.4 — 2026-10-22
- La restintaj anglaj aŭ dulingvaj etikedoj (progreso, restarigo, temo, enhavo, kovrilo, pordego de la kritika aparato, iloj) nun estas tradukitaj en ĉiujn 8 lingvojn kaj ĝisdatiĝas kiam la lingvo ŝanĝiĝas.

### 1.2.3 — 2026-10-22
- La alireblecaj etikedoj (legoprogreso, paŭzo, fermobutonoj) kaj la komando "Legi en la rumana" nun estas tradukitaj en ĉiujn lingvojn.
