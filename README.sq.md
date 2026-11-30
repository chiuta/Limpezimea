# Limpezimea

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** plotësisht (pa kërkesa rrjeti; EPUB gjenerohet lokalisht)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një roman shkencor-fantastik nga Alexandru-Ionuț Chiuță, një botim leximi në një skedar të vetëm HTML, në tetë gjuhë (RO · EN · FR · IT · ES · PT · DE · HU).

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/Limpezimea/

![Pamja e ekranit](screenshot.en.png)

## Çfarë është

*Limpezimea* është një roman shkencor-fantastik (përshkrimi në faqe: një liqen malor në Malet Retezat që ha tingullin, rendin dhe kujtesën). Skedari `index.html` përmban tekstin e plotë në rumanisht dhe përkthimet në anglisht, frëngjisht, italisht, spanjisht, portugalisht, gjermanisht dhe hungarisht, plus një aparat kritik (kronikë, "Tăul Mut", studim). Sipas shënimit në kolofon, aparati kritik është shkruar me ndihmën e IA-së (Claude). Aplikacioni raporton 43,359 fjalë, rreth 241 minuta lexim.

## Veçoritë

- Ndërrimi mes 8 gjuhëve (butonat RO / EN / FR / IT / ES / PT / DE / HU; romani, kronika, "Tăul Mut" dhe studimi kritik ekzistojnë në të 8 gjuhët); një opsion për të shfaqur disa gjuhë paralelisht (butoni "Numri i gjuhëve").
- **Botim paralel (2.0.0):** zgjidhni dy gjuhë dhe gjuhën e zërit; paragrafët vendosen krah për krah me përkatësit e tyre (të ndërthurur në ekrane të ngushta), çifti theksohet dhe një prekje e fikson çiftin për ta dëgjuar në cilëndo gjuhë (tasti `E`, butoni i përmbajtjes ose paleta e komandave). Teksti letrar mbetet i paprekur.
- Tabela e përmbajtjes sipas pjesëve dhe kapitujve, navigim me shigjeta, paleta e komandave.
- Tema: e errët, e çelët, seppia, "liqeni"; madhësia e tekstit në 5 hapa (A− / A+).
- Kërkim në tekstin e plotë (listë rezultatesh me kontekst, kalim te paraqitja; nëse termi nuk shfaqet në gjuhën aktive, butona për të kaluar te gjuhët ku shfaqet), konkordancë, fjalor i "të papërkthyeshmeve", minihartë, mënyra e përqendrimit.
- Faqeshënues dhe shënime personale (me eksport të margjinalive).
- Citat i prerë, teksturë "kokrrizore" mbi tekst, peizazh tingullor gjenerues (Web Audio), lëvizje automatike, "Dëgjo" (sinteza e të folurit e shfletuesit).
- Portë kundër spoilerëve para aparatit kritik ("porta"), me çblokimin të kujtuar.
- Mbështetje për aksesueshmërinë: lidhje "Kalo te teksti", zonë ARIA live, respektim i preferencës për lëvizje të reduktuar.

## Udhëzues përdorimi

1. Hapni faqen; zgjidhni gjuhën me butonat RO … HU (tastet `1`–`8` zgjedhin gjuhën; `Shift` ose `Ctrl`/`Cmd` + klikim, ose shtypje e gjatë, aktivizon/çaktivizon shfaqjen paralele).
2. Hapni "Përmbajtja" për të kaluar te një kapitull. `←` / `→` ose `k` / `j` shkojnë te kapitulli i mëparshëm/tjetër; `Home`, `End`, `PageUp`, `PageDown` lëvizin faqen.
3. `/` hap kërkimin; `Ctrl+K` / `Cmd+K` hap paletën e komandave; `Esc` mbyll panelet.
4. `B` shton/heq një faqeshënues në pozicionin aktual; `N` shton një shënim; `F` nis mënyrën e përqendrimit; `P` ndryshon numrin e gjuhëve të shfaqura.
5. Butoni i temës kalon ciklikisht nëpër tema; A− / A+ ndryshojnë madhësinë e tekstit (klikimi mbi "2/5" e rivendos).
6. Butonat në shiritin e poshtëm: Komandat, Të papërkthyeshmet (fjalori), Konkordanca, Mënyra e përqendrimit, Minihartë, Fusha tingullore, Kokrrizat, Luaj (lëvizje automatike), Dëgjo.
7. Pozicioni i leximit, faqeshënuesit dhe shënimet ruhen automatikisht në shfletues.

## Privatësia dhe rrjeti

- Aplikacioni nuk bën asnjë thirrje rrjeti (pa `fetch`, CDN ose burime të jashtme); kolofoni deklaron "pa gjurmim, pa llogari".
- **Ruajtja lokale (`localStorage`, çelësa me parashtesën `limp.`):** gjuha, tema, madhësia e tekstit, pozicioni i leximit, faqeshënuesit, shënimet, preferencat (përqendrimi, minihartë, kokrrizat, volumi i tingullit, shpejtësia e lëvizjes), gjendja e çblokimit të aparatit kritik.
- "Dëgjo" përdor sintezën e të folurit të shfletuesit/sistemit; sjellja e saj varet nga këto.

## Ekzekutimi lokalisht / jashtë linje

Shkarkoni `index.html` (rreth 2.6 MB) dhe hapeni në një shfletues; nuk kërkon internet.

## Licenca

MIT — shihni skedarin LICENSE

## Auditimi

2026-10-10: kontrolluar në shfletues (0 gabime JS, 0 kërkesa rrjeti; ruajtje vetëm `limp.*` në localStorage). U korrigjua kontrasti i hyrjeve të kyçura në tabelën e përmbajtjes. Teksti letrar dhe përkthimet (përfshirë ato me ndihmën e IA-së) nuk u rishikuan redaksionalisht në këtë auditim. (Politika CSP u shtua më 2026-10-11, shihni Historiku.)

## Rreth librit dhe eksporti EPUB (2.1.0, 2026-10-27)

- **"Rreth librit"** (buton në përmbajtje dhe në paletën e komandave, 8 gjuhë): një pasqyrë e shkurtër e shkruar nga përshkrimi i depozitës dhe fillimi i tekstit (nuk shpik komplot dhe nuk jep spoilerë), një **fragment** (3 paragrafët e parë të kapitullit 1, marrë nga teksti në faqe, në gjuhën aktuale) dhe **koha e leximit** e llogaritur për gjuhën aktuale (me 180 fjalë/minutë, i njëjti ritëm si në aplikacion; rumanisht ≈ 241 min). Pasqyra në gjuhët e tjera përveç ro/en është përkthyer automatikisht dhe nuk është pjesë e romanit të botuar.
- **Eksporti EPUB** (gjuha aktuale; pa aparatin kritik), gjeneruar në shfletues pa varësi dhe pa rrjet (një ZIP i pakompresuar i shkruar me dorë). Kontrolluar strukturalisht (ZIP i vlefshëm, `mimetype` i pari dhe i pakompresuar, XML i mirëformuar, 25 kapituj + 4 pjesë në përmbajtje) për ro/en/hu; **nuk është kontrolluar me epubcheck ose në një lexues fizik**.
- Teksti letrar dhe përkthimet nuk u ndryshuan.
## EPUB 2.2.0: kopertina dhe aparati kritik (2026-10-27)

- **Kopertinë tipografike** në EPUB: një SVG i gjeneruar në shfletues (titulli, autori, shirita të stilizuar valësh tingulli), e deklaruar si `cover-image` dhe si faqja e parë. Është një **kopertinë tipografike, jo ilustrim**; pa shkronja ose imazhe të jashtme.
- **EPUB me aparat kritik** (buton i veçantë, i shënuar "spoilerë"): pas romanit shton faqen e paralajmërimit për spoilerë (teksti i portës së vetë aplikacionit), recensionin, tregimin "Liqeni i Heshtur" dhe studimin kritik, në gjuhën aktuale, nga teksti në faqe. EPUB-i i parazgjedhur mbetet pa aparat.
- Kontrolluar strukturalisht (ZIP i ruajtur, `mimetype` i pari, XML i mirëformuar, manifesti/spine konsistent, teksti i aparatit i barabartë me tekstin e faqes) për ro/en/hu me `tests/epub.test.mjs`; **nuk është kontrolluar me epubcheck ose në një lexues fizik**. Etiketa të reja në 8 gjuhë; fr/it/es/pt/de/hu janë përkthime automatike.
- **Ende të pazbatuara:** një sinopsis i gjatë / përshkrim kapitull pas kapitulli (pa burim të verifikuar në depozitë përveç vetë tekstit); një kopertinë e ilustruar.


## Historiku / Regjistri i ndryshimeve

### 2.2.0 — 2026-10-27 (e mëparshme: 2.1.0)

- EPUB: kopertinë tipografike SVG; buton i dytë për një EPUB me aparatin kritik (spoilerë). Teksti letrar i pandryshuar.

### 2.1.0 — 2026-10-27 (e mëparshme: 2.0.0)

- E re: "Rreth librit" (pasqyrë, fragment, koha e leximit) dhe eksport lokal EPUB. Teksti letrar i pandryshuar.

### 1.2.10 — 2026-10-23

- Manifesti: përshkrimi listonte shtatë gjuhë (pa HU); tani i liston të gjitha tetë. Test i ri për metadatat.

### 1.2.9 — 2026-10-23

- Ruajtja: çelësat tani mbajnë parashtesën e aplikacionit (`limpezimea.*`); të dhënat ekzistuese migrohen automatikisht në nisje nga çelësat e vjetër (`limp.*`), dhe kopjet rezervë më të vjetra `.fff.json` importohen ende (fff-kit 1.2.0).
- Dialogët: kutitë native `alert`/`confirm`/`prompt` u zëvendësuan me dialogë `FFF.dialog` të aksesueshëm dhe të përkthyer (tastierë, kurth fokusi, Escape) me të njëjtin sjellje (fff-kit 1.2.0).

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit. Objektivat/teksti u korrigjuan në aplikacion.

### 1.2.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600,000 përsëritje, mbrojtje kundër clickjacking.

- 1.2.2 — 2026-10-19: botimi hungarez është i plotë: romani (25 kapituj), kronika (38 hyrje), tregimi "Tăul Mut" (22) dhe studimi kritik (31) janë përkthyer në hungarisht, kështu që i gjithë përmbajtja ekziston në të 8 gjuhët (më parë hungarishtja shfaqte tekstin anglisht). Teksti hungarez u shkrua me ndihmën e IA-së, pa korrektor drejtshkrimor hungarez dhe **ka nevojë për korrigjim nga një folës amtar**; emrat e personazheve ndjekin botimin anglisht (Ellie, Andrew, Serena, Theodore, Matthew, Mary, Roland, Anna). Skedari tani është rreth 3 MB.
- 1.2.1 — 2026-10-19: butonat e madhësisë së tekstit (A− / A+) në shiritin e veglave ishin bosh dhe etiketat e tyre të aksesueshmërisë ekzistonin vetëm në RO/EN; tani shfaqin A− dhe A+ dhe kanë etiketa në 8 gjuhë.

- 1.1.0 — 2026-10-14: Kopje rezervë dhe etiketim i të dhënave (fff-kit).

- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion (versioni i parë i numëruar; në kolofonin e fundit, me etiketa në 7 gjuhë).

Raundi 7:
- **Korrigjuar (riprodhuar përpara, verifikuar pas):** zgjidhnit një gjuhë (p.sh. EN), shtypnit butonin "Gjuhët e shfaqura" për të shtuar një gjuhë të dytë, dhe ndërfaqja (mesazhet e statusit si "Faqeshënuesi u shtua", `lang` në `<html>`, kërkimi në gjuhën aktive) kalonte në rumanisht, sepse RO është gjithmonë i pari në rendin e kolonave. Gjuha e zgjedhur nga lexuesi tani mbetet kryesore edhe në mënyrën krahasuese (rendi i kolonave nuk ndryshoi) dhe ruhet pas rifreskimit. Hashet CSP u rillogaritën; axe-core = 0 shkelje në 1280 dhe 360 px.
- Teksti letrar dhe përkthimet nuk u ndryshuan; madhësia e skedarit (~2.6 MB) vjen nga teksti në shtatë gjuhë, jo nga burime të ngulitura, prandaj nuk mund të zvogëlohet pa humbur përmbajtje.

Raundi 6:
- Kërkimi: lista e rezultateve me kontekst (100 të parat, klikimi = kalim te paraqitja) dhe, kur nuk ka rezultate në gjuhën aktive, butona që kalojnë drejtpërdrejt te gjuha ku termi shfaqet; lëvizja merr parasysh lartësinë e panelit. Hashet CSP u rillogaritën.
- Kërkimi në tekst: kur nuk ka rezultate në gjuhën aktive, shiriti tani tregon në cilat gjuhë të tjera shfaqet termi (p.sh. "0 · RO: 70, DE: 30" për "tău" në frëngjisht), në vend të një "0" të thjeshtë.
- Aksesueshmëria: kopertina, shiriti i progresit dhe shiriti i veglave janë tani në pika orientuese ARIA; axe-core = 0 shkelje (përfshirë `region`) në 1280 dhe 360 px.
- U shtua një politikë CSP (`<meta>`: skriptet vetëm me hash, `connect-src 'none'`).
- Teksti letrar dhe përkthimet nuk u ndryshuan.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Përmbledhje

Limpezimea është një roman shkencor-fantastik nga Alexandru-Ionuț Chiuță, i paketuar si një botim leximi jashtë linje në një skedar të vetëm HTML, në tetë gjuhë (RO, EN, FR, IT, ES, PT, DE, HU), me një aparat kritik të shkruar pjesërisht me ndihmën e IA-së (Claude). Veçori: gjuhë paralele, tema, kërkim, faqeshënues dhe shënime, peizazh tingullor, mënyra e përqendrimit. Pa kërkesa rrjeti; preferencat ruhen në localStorage (`limp.*`). Licenca MIT.

### 1.2.5 — 2026-10-22
- Celular: të gjitha etiketat dhe butonat e ndërfaqes që ishin nën 12 px (rreth 45 rregulla: shiriti i veglave, tabela e përmbajtjes, kohët e kapitujve, butonat e gjuhëve, shënimet e fundit, toast) janë tani të paktën 12 px; lidhja "fillo leximin" ka një zonë prekjeje më të madhe. Kontrollet e madhësisë së tekstit të lexuesit (A−/A+) ishin tashmë të pranishme.

### 1.2.4 — 2026-10-22
- Etiketat e mbetura në anglisht ose dygjuhëshe (progresi, rivendosja, tema, përmbajtja, kopertina, porta e aparatit kritik, veglat) janë tani të përkthyera në të 8 gjuhët dhe përditësohen kur ndryshon gjuha.

### 1.2.3 — 2026-10-22
- Etiketat e aksesueshmërisë (progresi i leximit, pauza, butonat e mbylljes) dhe komanda "Lexo në rumanisht" janë tani të përkthyera në të gjitha gjuhët.
