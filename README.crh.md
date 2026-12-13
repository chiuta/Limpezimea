# Limpezimea

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tam (ağ soravları yoq; EPUB yerinde yaratıla)

Interfeys tilleri: **Rumınca, İngilizce, Fransızca, İtalyanca, İspanyolca, Portugalca (PT), Nemsçe, Macarca**

Alexandru-Ionuț Chiuță'nıñ bir ilim-hayal romanı; bir HTML dosyasında, sekiz tilde (RO · EN · FR · IT · ES · PT · DE · HU) oquv neşri.

**Canlı ilova:** https://chiuta.github.io/Limpezimea/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

*Limpezimea* bir ilim-hayal romanıdır (saifedeki tasvir: Retezat dağlarında sesni, tertipni ve hatırany yutqan bir köl). `index.html` dosyası metinniñ tamamını Rumınca ve İngilizce, Fransızca, İtalyanca, İspanyolca, Portugalca, Nemsçe ve Macarca tercimeleri ile, ayrıca bir tenkitli aparatnı (vaqialar yılnamesi, "Tăul Mut", tedqiqat) ihtiva ete. Kolofondaki nota köre tenkitli aparat suni zekâ yardımı ile (Claude) yazılğan. İlova 43.359 söz, taqriben 241 daqqalıq oqu vaqtını bildire.

## İmkânlar

- 8 til arasında deñiştirmek (RO / EN / FR / IT / ES / PT / DE / HU düymeleri; roman, yılname, "Tăul Mut" ve tenkitli tedqiqat 8 tilniñ episinde bar); birqaç tilni paralel köstermek içün bir saylav ("Til sayısı" düymesi).
- **Paralel neşir (2.0.0):** eki til ve seslendirme tilini saylañız; paragraflar qarşılıqları ile yan-yana tura (dar ekranlarda aralaşıq), cüft ayırıla ve basuv onı sabitleyip eki tilden birinde dinlemeñizge imkân bere (`E` tuşı, mündericeniñ düymesi yaki komanda paleti). Edebiy metinge tokunılmağan.
- Qısımlar ve babıarğa köre münderice, oq tuşları ile gezinüv, komanda paleti.
- Temalar: qara, açıq, sepiya, "köl"; metin ölçüsi 5 adımda (A− / A+).
- Tam metin izlev (bağlamlı netice cedveli, kelgen yerge atlav; termin faal tilde olmasa, kelgen tillerge keçmek içün düymeler), konkordans, "tercime olunmaycalar" luğatı, kiçik harita, odaq rejimi.
- Işaretler ve şahsiy notalar (kenar notalarını ihraç etüv ile).
- Kesilebilir alıntı, metin üzerinde "dane" dokusı, üretken ses ortamı (Web Audio), avtomatik aydırma, "Tıñla" (brauzerniñ nutuq sintezi).
- Tenkitli aparat evelinde spoyler bariyeri ("qapı"); açılğan hal ihtirar olunıla.
- Irişilebilirlik desteği: "Metinge keç" bağlantısı, ARIA canlı saha, azaltılğan areket tercihine hürmet.

## Qullanıcı rehberi

1. Saifeni açıñız; tilni RO … HU düymeleri ile saylañız (`1`–`8` tuşları tilni saylay; `Shift` yaki `Ctrl`/`Cmd` + basuv, yaki uzun basuv paralel köstermeni açıp-qapata).
2. Babğa atlamaq içün "Münderice"ni açıñız. `←` / `→` yaki `k` / `j` evelki/soñraki baba bara; `Home`, `End`, `PageUp`, `PageDown` aydıra.
3. `/` izlevni aça; `Ctrl+K` / `Cmd+K` komanda paletini aça; `Esc` panelleri qapata.
4. `B` cari yerge işaret qoşa/çıqara; `N` nota qoşa; `F` odaq rejimini başlata; `P` köstermelgen tillerniñ sayısını deñiştire.
5. Tema düymesi temalar arasında aylana; A− / A+ metin ölçüsini deñiştire ("2/5" üstüne basuv onı eski alğa qaytara).
6. Aşağı çubuqtaki düymeler: Komandalar, Tercime olunmaycalar (luğat), Konkordans, Odaq rejimi, Kiçik harita, Ses saası, Dane, Oynat (avtomatik aydırma), Tıñla.
7. Oqu yeri, işaretler ve notalar brauzerde avtomatik saqlana.

## Hususiyet ve ağ

- Ilova ağ çağırışları yapmay (`fetch`, CDN yaki haricî resurs yoq); kolofon "izlev yoq, hesap yoq" dey.
- **Yerli saqlav (`localStorage`, `limp.` ön ekli açarlar):** til, tema, metin ölçüsi, oqu yeri, işaretler, notalar, tercihler (odaq, kiçik harita, dane, ses kuçü, aydırma tezligi), tenkitli aparatnıñ açılğan hali.
- "Tıñla" brauzerniñ/sistemanıñ nutuq sintezini qullana; onıñ areketi olarğa bağlı.

## Yerinde / oflayn çalıştırmaq

`index.html` dosyasını indiriñiz (taqriben 2,6 MB) ve brauzerde açıñız; internet lâzim degil.

## Litsenziya

MIT — LICENSE dosyasına baqıñız

## Teftiş

2026-10-10: brauzerde teşkerildi (0 JS hatası, 0 ağ soravı; saqlav yalıñız localStorage'da `limp.*`). Mündericedeki qulflı yazılarnıñ kontrastı tüzetildi. Edebiy metin ve tercimeler (suni zekâ yardımı ile yapılğanları da) bu teftişte editorlıq nazardan közden keçirilmedi. (CSP siyaseti 2026-10-11 künü qoşuldı, Tarihçağa baqıñız.)

## Kitap aqqında ve EPUB ihracı (2.1.0, 2026-10-27)

- **"Kitap aqqında"** (mündericede ve komanda paletinde düyme, 8 til): deponıñ tasviri ve metinniñ başından yazılğan qısqa bir baqış (sücet uydurmay, spoyler bermey), bir **parça** (1-nci bapnıñ ilk 3 paragrafı, saifedeki metinden, cari tilde) ve cari til içün esaplanğan **oqu vaqtı** (daqqada 180 söz, ilova ile aynı tezlik; Rumınca ≈ 241 daq). ro/en haricindeki tillerdeki baqış maşina tercimesidir ve neşir etilgen romannıñ parçası degil.
- **EPUB ihracı** (cari til; tenkitli aparatsız), brauzerde bağlılıqsız ve ağsız yaratıla (qolnen yazılğan sıqıştırılmağan ZIP). ro/en/hu içün yapı cihetinden teşkerildi (muteber ZIP, `mimetype` birinci ve sıqıştırılmağan, doğru yapılğan XML, mündericede 25 bap + 4 qısım); **epubcheck ile yaki cismanî oquvcıda teşkerilmedi**.
- Edebiy metin ve tercimelerge tokunılmadı.
## EPUB 2.2.0: qapaq ve tenkitli aparat (2026-10-27)

- EPUB'da **tipografik qapaq**: brauzerde yaratılğan bir SVG (serlevha, müellif, üslüplengen ses dalğası çubuqları), `cover-image` olaraq ve birinci saife olaraq bildirilgen. Bu **tipografik qapaqtır, resim degil**; haricî şriftler yaki suretler yoq.
- **Tenkitli aparatlı EPUB** (ayrı düyme, "spoyler" işaretli): romandan soñ spoyler haberdarlıq saifesini (ilovanıñ öz qapı metni), tenkitni, "Lâl Köl" ikâyesini ve tenkitli tedqiqatnı, cari tilde, saifedeki metinden qoşa. Odatiy EPUB aparatsız qala.
- `tests/epub.test.mjs` ile ro/en/hu içün yapı cihetinden teşkerildi (sıqıştırılmağan ZIP, `mimetype` birinci, doğru yapılğan XML, manifest/spine uyuşqan, aparat metni saife metnine teñ); **epubcheck ile yaki cismanî oquvcıda teşkerilmedi**. 8 tilde yañı yaftalar; fr/it/es/pt/de/hu maşina tercimesidir.
- **Daa yapılmadı:** uzun bir hulâsa / bap-bap tasvir (metinniñ kendisinden maada depoda tasdıqlanğan menba yoq); resimli qapaq.


## Tarihça / Deñişiklikler yılnamesi

### 2.2.0 — 2026-10-27 (evelki: 2.1.0)

- EPUB: tipografik SVG qapaq; tenkitli aparatlı EPUB içün ekinci düyme (spoyler). Edebiy metin deñişmedi.

### 2.1.0 — 2026-10-27 (evelki: 2.0.0)

- Yañı: "Kitap aqqında" (baqış, parça, oqu vaqtı) ve yerli EPUB ihracı. Edebiy metin deñişmedi.

### 1.2.10 — 2026-10-23

- Manifest: tasvir yedi tilni sayğan edi (HU olmadan); endi sekizini de saya. Yañı meta-malümat sınavı.

### 1.2.9 — 2026-10-23

- Saqlav: açarlar endi ilovanıñ ön ekini (`limpezimea.*`) taşıy; bar olğan malümatlar başlanğanda eski açar(lar)dan (`limp.*`) avtomatik köçürile, eski `.fff.json` ihtiyat nusxaları da daa alına (fff-kit 1.2.0).
- Diyaloglar: yerli `alert`/`confirm`/`prompt` qutuları aynı areketli, irişilebilir, tercime etilgen `FFF.dialog` diyaloglarına deñiştirildi (klaviatura, odaq tuzağı, Escape) (fff-kit 1.2.0).

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: tokunuv maqsatları ve eñ az metin ölçüsi. Tokunuv maqsatları/metin ilovada tüzetildi.

### 1.2.6 — 2026-10-22

fff-kit 1.1.2: 600.000 tekrarlı PBKDF2, clickjacking'ge qarşı qorçalav.

- 1.2.2 — 2026-10-19: Macar neşri tamamlandı: roman (25 bap), yılname (38 madde), "Tăul Mut" ikâyesi (22) ve tenkitli tedqiqat (31) Macarcağa tercime etildi; boylece bütün münderice 8 tilde bar (evel Macarca İngilizce metnini köstere edi). Macar metni suni zekâ yardımı ile, Macarca imlâ teşkerüvisiz yazıldı ve **ana tili Macarca olğan biri tarafından közden keçirilmesi lâzim**; qaraman adları İngilizce neşirni taqip ete (Ellie, Andrew, Serena, Theodore, Matthew, Mary, Roland, Anna). Dosya endi taqriben 3 MB.
- 1.2.1 — 2026-10-19: alât çubuğındaki metin ölçüsi düymeleri (A− / A+) boş edi ve olarnıñ irişilebilir yaftaları yalıñız RO/EN'de bar edi; endi A− ve A+ köstere ve 8 tilde yaftaları bar.

- 1.1.0 — 2026-10-14: İhtiyat nusxası ve malümatnı yaftalav (fff-kit).

- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihı ilovada kösterile (ilk numaralı versiya; ayaq kolofonında, 7 tilde yaftalanğan).

7-nci devir:
- **Tüzetildi (evel tekrarlandı, soñra tasdıqlandı):** til saylağan ediñiz (meselâ EN), ekinci til qoşmaq içün "Köstermelgen tiller" düymesine basqan ediñiz ve interfeys (“İşaret qoşuldı” kibi vaziyet haberleri, `<html>` üzerinde `lang`, faal tilde izlev) Rumıncağa keçe edi, çünki sütun tertibinde RO daima birinci. Oquvcı saylağan til endi mukayeseli rejimde de asıl til olaraq qala (sütun tertibi deñişmedi) ve yañıdan yüklegende saqlana. CSP heşleri yañıdan esaplandı; axe-core = 1280 ve 360 px'te 0 bozuv.
- Edebiy metin ve tercimelerge tokunılmadı; dosya ölçüsi (~2,6 MB) ictimaî resurslardan degil, yedi tildeki metinden kele, bunıñ içün mündericeni yoq etmeden kiçiltilmey.

6-ncı devir:
- İzlev: bağlamlı netice cedveli (ilk 100, basuv = kelgen yerge atlav) ve faal tilde 0 netice olğanda, terminniñ kelgen tiline doğrudan keçiren düymeler; aydırma panel yüksekligini hesapqa ala. CSP heşleri yañıdan esaplandı.
- Metin izlevi: faal tilde netice olmasa, çubuq endi terminniñ başqa qaysı tillerde kelgenini köstere (meselâ Fransızcada "tău" içün "0 · RO: 70, DE: 30"), sade "0" yerine.
- Irişilebilirlik: qapaq, ilerleyiş çubuğı ve alât çubuğı endi ARIA işaret noqtalarında; axe-core = 1280 ve 360 px'te 0 bozuv (`region` da dail).
- CSP siyaseti qoşuldı (`<meta>`: skriptler yalıñız heş ile, `connect-src 'none'`).
- Edebiy metin ve tercimelerge tokunılmadı.

## Müellif

Alexio — Alexandru-Ionuț Chiuță. Alâqa: alexio@trom.tf

## Hulâsa

Limpezimea — Alexandru-Ionuț Chiuță'nıñ bir ilim-hayal romanı; bir HTML dosyasında oflayn oquv neşri olaraq, sekiz tilde (RO, EN, FR, IT, ES, PT, DE, HU), qısmen suni zekâ yardımı ile (Claude) yazılğan tenkitli aparat ile paketlengen. İmkânlar: paralel tiller, temalar, izlev, işaretler ve notalar, ses ortamı, odaq rejimi. Ağ soravları yoq; tercihler localStorage'da (`limp.*`) saqlana. MIT litsenziyası.

### 1.2.5 — 2026-10-22
- Mobil: 12 px'ten kiçik olğan bütün interfeys yazıları ve düymeleri (taqriben 45 qaide: alât çubuğı, münderice, bap vaqıtları, til düymeleri, dip notalar, haber) endi eñ az 12 px; "oquvğa başla" bağlantısınıñ tokunuv saası daa büyük. Oquvcınıñ metin ölçüsi idaresi (A−/A+) evelden bar edi.

### 1.2.4 — 2026-10-22
- Qalğan İngilizce yaki eki tilli yaftalar (ilerleyiş, sıfırla, tema, münderice, qapaq, tenkitli aparat qapısı, alâtlar) endi 8 tilniñ episine tercime etildi ve til deñişkende yañara.

### 1.2.3 — 2026-10-22
- Irişilebilirlik yaftaları (oqu ilerleyişi, toqtat, qapat düymeleri) ve "Rumınca oqu" komandası endi bütün tillerge tercime etildi.

