# Limpezimea

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiune:** 2.3.4 · **Ultima actualizare:** 2026-11-30

**Stare:** stabil · **Offline:** complet (nicio cerere de rețea; EPUB-ul se generează local)

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Roman SF de Alexandru-Ionuț Chiuță, ediție de lectură într-un singur fișier HTML, în opt limbi (RO · EN · FR · IT · ES · PT · DE · HU).

**Live:** https://chiuta.github.io/Limpezimea/

![Captura de ecran](screenshot.ro.png)

## Ce este

*Limpezimea* este un roman SF (descrierea din pagină: un tău din Retezat care mănâncă sunetul, ordinea și amintirea). Fișierul `index.html` conține textul complet în română și traduceri în engleză, franceză, italiană, spaniolă, portugheză, germană și maghiară, plus un aparat critic (cronică, „Tăul Mut", studiu). Conform notei din colofon, aparatul critic a fost scris cu asistență AI (Claude). Aplicația indică 43.359 de cuvinte, aproximativ 241 de minute de lectură.

## Funcții

- Comutare între cele 8 limbi (butoane RO / EN / FR / IT / ES / PT / DE / HU; romanul, cronica, „Tăul Mut” și studiul critic există în toate cele 8 limbi); opțiune pentru afișarea mai multor limbi în paralel (butonul „Număr de limbi").
- **Ediție paralelă (2.0.0):** alegi două limbi (stânga / dreapta) și limba vocii; paragrafele se citesc alăturate, fiecare lângă perechea lui (pe ecran îngust, alternat: RO, EN, RO, EN…). Atingi un paragraf ca să-i fixezi perechea și să-l asculți în oricare din cele două limbi (opțional, continuu); perechea e evidențiată la trecerea cursorului. Tasta `E`, butonul din cuprins sau paleta de comenzi. Textul literar nu este modificat.
- Cuprins pe părți și capitole, navigare cu săgeți, paletă de comenzi.
- Teme: întunecată, luminoasă, sepia, „tău"; mărimea textului pe 5 trepte (A− / A+).
- Căutare în text (listă de rezultate cu context, salt la apariție; dacă termenul nu apare în limba activă, butoane de comutare către limbile unde apare), concordanță, glosar de „intraductibile", minimap, mod focus.
- Semne de carte și note personale (cu export al marginaliilor).
- Citat decupabil, textură de „grăunte" peste text, peisaj sonor generativ (Web Audio), derulare automată, „Ascultă" (sinteză vocală a browserului).
- Poartă anti-spoiler înaintea aparatului critic („gate"), cu deblocare memorată.
- Atașare la accesibilitate: link „Sari la text", regiune ARIA live, respectarea preferinței pentru mișcare redusă.

## Manual de utilizare

1. Deschideți pagina; alegeți limba din butoanele RO … HU (tastele `1`–`8` aleg limba; `Shift` sau `Ctrl`/`Cmd` + clic, sau apăsare lungă, comută afișarea paralelă).
2. Deschideți „Cuprins" pentru a sări la un capitol. `←` / `→` sau `k` / `j` trec la capitolul anterior/următor; `Home`, `End`, `PageUp`, `PageDown` derulează.
3. `/` deschide căutarea; `Ctrl+K` / `Cmd+K` deschide paleta de comenzi; `Esc` închide panourile.
4. `B` adaugă/scoate un semn de carte la poziția curentă; `N` adaugă o notă; `F` pornește modul focus; `P` schimbă numărul de limbi afișate.
5. Butonul de temă ciclează temele; A− / A+ schimbă mărimea textului (clic pe „2/5" o resetează).
6. Butoanele din bara de jos: Comenzi, Intraductibile (glosar), Concordanță, Mod focus, Minimap, Câmp sonor, Grăunte, Redare (derulare automată), Ascultă.
7. Poziția de citire, semnele și notele se păstrează automat în browser.

## Confidențialitate și rețea

- Aplicația nu face apeluri de rețea (fără `fetch`, CDN-uri sau resurse externe); colofonul afirmă „fără urmărire, fără conturi".
- **Stocare locală (`localStorage`, chei cu prefixul `limp.`):** limba, tema, mărimea textului, poziția de citire, semne de carte, note, preferințe (focus, minimap, grăunte, volum sunet, viteză derulare), starea de deblocare a aparatului critic.
- „Ascultă" folosește sinteza vocală a browserului/sistemului; comportamentul depinde de acestea.

## Rulare locală / offline

Descărcați `index.html` (circa 2,6 MB) și deschideți-l în browser; nu necesită internet.

## Licență

Apache-2.0 — vezi fișierul LICENSE

## Audit

2026-10-10: verificat în browser (0 erori JS, 0 cereri de rețea; stocare doar `limp.*` în localStorage). Corectat contrastul intrărilor blocate din cuprins. Textul literar și traducerile (inclusiv cele asistate de AI) nu au fost revizuite editorial în acest audit. (Politica CSP a fost adăugată la 2026-10-11, vezi Istoric.)

## Despre carte și export EPUB (2.1.0, 2026-10-27)

- **„Despre carte”** (buton în cuprins și în paleta de comenzi, 8 limbi): prezentare scurtă scrisă din descrierea și din începutul textului din depozit (nu inventează intriga și nu dă spoilere), **fragment** (primele 3 paragrafe din capitolul 1, luate din textul din pagină, în limba curentă) și **timp de lectură** calculat pe limba curentă (la 180 cuvinte/minut, același ritm ca în aplicație; română ≈ 241 min). Prezentarea în afara ro/en este tradusă automat și nu face parte din romanul publicat.
- **Export EPUB** (limba curentă; fără aparatul critic), generat în browser, fără dependențe și fără rețea (arhivă ZIP fără compresie scrisă de mână). Verificat structural (ZIP valid, `mimetype` primul și necomprimat, XML bine format, 25 capitole + 4 părți în cuprins) pentru ro/en/hu; **nu a fost verificat cu epubcheck și nici pe un cititor fizic**.
- Textul literar și traducerile nu au fost modificate.
## EPUB 2.2.0: copertă și aparat critic (2026-10-27)

- **Copertă tipografică** în EPUB: un SVG generat în browser (titlu, autor, bare stilizate de undă sonoră), declarat ca `cover-image` și ca prima pagină. Este o **copertă tipografică, nu o ilustrație**; fără fonturi sau imagini externe.
- **EPUB cu aparat critic** (buton separat, marcat „spoilere”): după roman adaugă pagina cu avertismentul de spoilere (textul porții din aplicație), cronica, povestirea „Tăul Mut” și studiul critic, în limba curentă, din textul din pagină. EPUB-ul implicit rămâne fără aparat.
- Verificat structural (ZIP fără compresie, `mimetype` primul, XML bine format, manifest/spine coerente, textul aparatului egal cu cel din pagină) pentru ro/en/hu cu `tests/epub.test.mjs`; **nu a fost verificat cu epubcheck sau pe un cititor fizic**. Etichete noi în 8 limbi; fr/it/es/pt/de/hu sunt traduceri automate.
- **Rămân neimplementate:** sinopsis lung / descriere pe capitole (fără sursă verificată în depozit în afara textului însuși); copertă ilustrată.


## Istoric / Changelog

### 2.2.0 — 2026-10-27 (anterior: 2.1.0)

- EPUB: copertă tipografică SVG; al doilea buton pentru EPUB cu aparat critic (spoilere). Textul literar nemodificat.

### 2.1.0 — 2026-10-27 (anterior: 2.0.0)

- Nou: „Despre carte” (prezentare, fragment, timp de lectură) și export EPUB local. Textul literar nemodificat.

### 2.0.0 — 2026-10-26

- Nou: **ediția paralelă** (două limbi paragraf cu paragraf, aranjare pe coloane sau alternată, perechea paragrafului evidențiată, ascultare în limba aleasă). Test nou: `tests/paralel.test.mjs`. Textul literar și traducerile nu au fost modificate.

### 1.2.10 — 2026-10-23

- Manifest: descrierea enumera șapte limbi (fără HU); acum le enumeră pe toate opt. Test nou de metadate.

### 1.2.9 — 2026-10-23

- Stocare: cheile poartă acum prefixul aplicației (`limpezimea.*`); datele existente se mută automat la pornire din cheile vechi (`limp.*`), iar copiile `.fff.json` mai vechi se importă în continuare (fff-kit 1.2.0).
- Dialoguri: casetele native `alert`/`confirm`/`prompt` au fost înlocuite cu dialoguri `FFF.dialog` accesibile și traduse (tastatură, capcană de focus, Escape), cu același comportament (fff-kit 1.2.0).

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: ținte tactile și text minim. Ținte tactile/text corectate în aplicație.

### 1.2.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 600 000 iterații, protecție anti-clickjacking.

- 1.2.2 — 2026-10-19: ediția în maghiară este completă: romanul (25 de capitole), cronica (38 de elemente), povestirea „Tăul Mut” (22) și studiul critic (31) sunt traduse în maghiară, deci tot conținutul există în toate cele 8 limbi (înainte, în maghiară se afișa textul în engleză). Textul maghiar a fost scris cu asistență AI, fără corector ortografic maghiar, și **necesită corectură de către un vorbitor nativ**; numele personajelor urmează ediția engleză (Ellie, Andrew, Serena, Theodore, Matthew, Mary, Roland, Anna). Fișierul are acum circa 3 MB.
- 1.2.1 — 2026-10-19: butoanele pentru mărimea textului (A− / A+) din bara de unelte erau goale și etichetele lor accesibile existau doar în RO/EN; acum afișează A− și A+ și au etichete în 8 limbi.

- 1.1.0 — 2026-10-14: Copie de rezervă și etichetare date (fff-kit).

- 1.0.0 — 2026-10-12: versiunea și data ultimei actualizări sunt afișate în aplicație (prima versiune numerotată; în colofonul din subsol, cu etichetă în cele 7 limbi).

Runda 7:
- **Corectat (reprodus înainte, verificat după):** alegeai o limbă (ex. EN), apăsai butonul „Limbi afișate” ca să adaugi o a doua limbă, iar interfața (mesajele de stare precum „Semn adăugat”, `lang` pe `<html>`, căutarea în limba activă) trecea pe română, pentru că RO este mereu prima în ordinea coloanelor. Limba aleasă de cititor rămâne acum cea principală și în modul comparativ (ordinea coloanelor nu s-a schimbat) și este păstrată la reîncărcare. Hash-urile CSP recalculate; axe-core = 0 violări la 1280 și 360 px.
- Textul literar și traducerile nu au fost modificate; mărimea fișierului (~2,6 MB) este dată de textul în șapte limbi, nu de resurse încorporate, deci nu se poate reduce fără a pierde conținut.

Runda 6:
- Căutare: listă de rezultate cu context (primele 100, clic = salt la apariție) și, la 0 rezultate în limba activă, butoane care comută direct în limba unde termenul apare; derularea ține cont de înălțimea panoului. Hash-urile CSP recalculate.
- Căutarea în text: când nu există rezultate în limba activă, bara arată acum în ce alte limbi apare termenul (de ex. „0 · RO: 70, DE: 30” pentru „tău” în franceză), în loc de un simplu „0”.
- Accesibilitate: coperta, bara de progres și bara de unelte sunt acum în repere ARIA; axe-core = 0 violări (inclusiv `region`) la 1280 și 360 px.
- Adăugată politică CSP (`<meta>`: scripturi doar pe bază de hash, `connect-src 'none'`).
- Textul literar și traducerile nu au fost modificate.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Contact: alexio@trom.tf

## Rezumat

Limpezimea este un roman științifico-fantastic de Alexandru-Ionuț Chiuță, ambalat ca ediție de lectură offline într-un singur fișier HTML, în opt limbi (RO, EN, FR, IT, ES, PT, DE, HU), cu un aparat critic scris parțial cu asistență AI (Claude). Funcții: limbi paralele, teme, căutare, semne de carte și notițe, peisaj sonor, mod de concentrare. Fără cereri de rețea; preferințele se păstrează în localStorage (`limp.*`). Licență Apache-2.0.

### 1.2.5 — 2026-10-22
- Mobil: toate legendele și butoanele din interfață care aveau sub 12 px (aproximativ 45 de reguli: bară de instrumente, cuprins, durate de capitole, butoane de limbă, note, notificare) au acum minimum 12 px; linkul „începe lectura” are o zonă de atingere mai mare. Controalele de mărime a textului (A−/A+) existau deja.

### 1.2.4 — 2026-10-22
- Etichetele rămase în engleză sau bilingve (progres, resetare, temă, cuprins, copertă, accesul la aparatul critic, unelte) sunt acum traduse în toate cele 8 limbi și se actualizează la schimbarea limbii.

### 1.2.3 — 2026-10-22
- Etichetele de accesibilitate (progres lectură, pauză, butoanele de închidere) și comanda „Citește în română” sunt traduse în toate limbile.

