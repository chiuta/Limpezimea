# Limpezimea

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam (ağ isteği yok; EPUB yerel olarak oluşturulur)

Arayüz dilleri: **Rumence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce (PT), Almanca, Macarca**

Alexandru-Ionuț Chiuță'nın bir bilimkurgu romanı; tek bir HTML dosyasında, sekiz dilde (RO · EN · FR · IT · ES · PT · DE · HU) bir okuma baskısı.

**Canlı uygulama:** https://chiuta.github.io/Limpezimea/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

*Limpezimea* bir bilimkurgu romanıdır (sayfadaki açıklama: Retezat Dağları'nda sesi, düzeni ve belleği yutan bir göl). `index.html` dosyası, metnin tamamını Rumence olarak ve İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca ve Macarca çevirileriyle birlikte, ayrıca bir eleştirel aygıtı (günlük, "Tăul Mut", inceleme) içerir. Kolofondaki nota göre eleştirel aygıt yapay zekâ desteğiyle (Claude) yazılmıştır. Uygulama 43.359 kelime, yaklaşık 241 dakikalık okuma süresi bildirmektedir.

## Özellikler

- 8 dil arasında geçiş (RO / EN / FR / IT / ES / PT / DE / HU düğmeleri; roman, günlük, "Tăul Mut" ve eleştirel inceleme 8 dilin hepsinde mevcuttur); birden çok dili paralel göstermek için bir seçenek ("Dil sayısı" düğmesi).
- **Paralel baskı (2.0.0):** iki dil ve seslendirme dilini seçin; paragraflar karşılıklarıyla yan yana durur (dar ekranlarda iç içe), çift vurgulanır ve dokunmak onu sabitleyerek iki dilden birinde dinlemenizi sağlar (`E` tuşu, içindekiler düğmesi veya komut paleti). Edebi metne dokunulmamıştır.
- Bölümlere ve kısımlara göre içindekiler, ok tuşlarıyla gezinme, komut paleti.
- Temalar: koyu, açık, sepya, "göl"; 5 adımda metin boyutu (A− / A+).
- Tam metin arama (bağlamlı sonuç listesi, geçtiği yere atlama; terim etkin dilde yoksa, geçtiği dillere geçmek için düğmeler), dizin (konkordans), "çevrilemezler" sözlüğü, mini harita, odak modu.
- Yer imleri ve kişisel notlar (kenar notlarının dışa aktarımıyla).
- Kesilebilir alıntı, metnin üzerinde "tane" dokusu, üretken ses ortamı (Web Audio), otomatik kaydırma, "Dinle" (tarayıcının konuşma sentezi).
- Eleştirel aygıtın önünde spoiler engeli ("kapı"); kilidin açılması hatırlanır.
- Erişilebilirlik desteği: "Metne geç" bağlantısı, ARIA canlı bölgesi, azaltılmış hareket tercihine saygı.

## Kullanım kılavuzu

1. Sayfayı açın; dili RO … HU düğmeleriyle seçin (`1`–`8` tuşları dili seçer; `Shift` veya `Ctrl`/`Cmd` + tıklama ya da uzun basma paralel görüntülemeyi açar/kapatır).
2. Bir bölüme atlamak için "İçindekiler"i açın. `←` / `→` veya `k` / `j` önceki/sonraki bölüme gider; `Home`, `End`, `PageUp`, `PageDown` kaydırır.
3. `/` aramayı açar; `Ctrl+K` / `Cmd+K` komut paletini açar; `Esc` panelleri kapatır.
4. `B` mevcut konuma yer imi ekler/kaldırır; `N` not ekler; `F` odak modunu başlatır; `P` gösterilen dil sayısını değiştirir.
5. Tema düğmesi temalar arasında döner; A− / A+ metin boyutunu değiştirir ("2/5"e tıklamak sıfırlar).
6. Alt çubuktaki düğmeler: Komutlar, Çevrilemezler (sözlük), Dizin, Odak modu, Mini harita, Ses alanı, Tane, Oynat (otomatik kaydırma), Dinle.
7. Okuma konumu, yer imleri ve notlar tarayıcıda otomatik olarak saklanır.

## Gizlilik ve ağ

- Uygulama hiçbir ağ çağrısı yapmaz (`fetch`, CDN veya harici kaynak yok); kolofon "izleme yok, hesap yok" der.
- **Yerel depolama (`localStorage`, `limp.` önekli anahtarlar):** dil, tema, metin boyutu, okuma konumu, yer imleri, notlar, tercihler (odak, mini harita, tane, ses düzeyi, kaydırma hızı), eleştirel aygıtın kilit açma durumu.
- "Dinle", tarayıcının/sistemin konuşma sentezini kullanır; davranışı bunlara bağlıdır.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin (yaklaşık 2,6 MB) ve bir tarayıcıda açın; internet gerektirmez.

## Lisans

MIT — LICENSE dosyasına bakın

## Denetim

2026-10-10: tarayıcıda kontrol edildi (0 JS hatası, 0 ağ isteği; depolama yalnızca localStorage içinde `limp.*`). İçindekilerdeki kilitli girdilerin kontrastı düzeltildi. Edebi metin ve çeviriler (yapay zekâ destekli olanlar dahil) bu denetimde editoryal olarak gözden geçirilmedi. (CSP politikası 2026-10-11'de eklendi, bkz. Geçmiş.)

## Kitap hakkında ve EPUB dışa aktarımı (2.1.0, 2026-10-27)

- **"Kitap hakkında"** (içindekilerde ve komut paletinde düğme, 8 dil): deponun açıklamasından ve metnin başlangıcından yazılmış kısa bir genel bakış (olay örgüsü uydurmaz, spoiler vermez), bir **alıntı** (1. bölümün ilk 3 paragrafı, sayfadaki metinden, geçerli dilde) ve geçerli dil için hesaplanan **okuma süresi** (dakikada 180 kelime, uygulamayla aynı hız; Rumence ≈ 241 dk). ro/en dışındaki dillerdeki genel bakış makine çevirisidir ve yayımlanmış romanın parçası değildir.
- **EPUB dışa aktarımı** (geçerli dil; eleştirel aygıt olmadan), tarayıcıda bağımlılıksız ve ağsız oluşturulur (elle yazılmış sıkıştırmasız bir ZIP). ro/en/hu için yapısal olarak denetlendi (geçerli ZIP, `mimetype` ilk ve sıkıştırmasız, iyi biçimlendirilmiş XML, içindekilerde 25 bölüm + 4 kısım); **epubcheck ile veya fiziksel bir okuyucuda denetlenmedi**.
- Edebi metin ve çeviriler değiştirilmedi.
## EPUB 2.2.0: kapak ve eleştirel aygıt (2026-10-27)

- EPUB'da **tipografik kapak**: tarayıcıda üretilen bir SVG (başlık, yazar, üslupla çizilmiş ses dalgası çubukları), `cover-image` olarak ve ilk sayfa olarak bildirilmiştir. Bu bir **tipografik kapaktır, illüstrasyon değildir**; harici yazı tipi veya görsel yoktur.
- **Eleştirel aygıtlı EPUB** (ayrı düğme, "spoiler" işaretli): romandan sonra spoiler uyarı sayfasını (uygulamanın kendi kapı metni), eleştiriyi, "Sessiz Göl" öyküsünü ve eleştirel incelemeyi, geçerli dilde, sayfadaki metinden ekler. Varsayılan EPUB aygıtsız kalır.
- `tests/epub.test.mjs` ile ro/en/hu için yapısal olarak denetlendi (sıkıştırmasız ZIP, `mimetype` ilk, iyi biçimlendirilmiş XML, manifest/spine tutarlı, aygıt metni sayfa metnine eşit); **epubcheck ile veya fiziksel bir okuyucuda denetlenmedi**. 8 dilde yeni etiketler; fr/it/es/pt/de/hu makine çevirisidir.
- **Hâlâ uygulanmadı:** uzun bir özet / bölüm bölüm anlatım (metnin kendisi dışında depoda doğrulanmış bir kaynak yok); resimli bir kapak.


## Geçmiş / Değişiklik günlüğü

### 2.2.0 — 2026-10-27 (önceki: 2.1.0)

- EPUB: tipografik SVG kapak; eleştirel aygıtlı EPUB için ikinci düğme (spoiler). Edebi metin değişmedi.

### 2.1.0 — 2026-10-27 (önceki: 2.0.0)

- Yeni: "Kitap hakkında" (genel bakış, alıntı, okuma süresi) ve yerel EPUB dışa aktarımı. Edebi metin değişmedi.

### 1.2.10 — 2026-10-23

- Manifest: açıklama yedi dili sıralıyordu (HU olmadan); artık sekizini de sıralıyor. Yeni üst veri testi.

### 1.2.9 — 2026-10-23

- Depolama: anahtarlar artık uygulama önekini (`limpezimea.*`) taşıyor; mevcut veriler açılışta eski anahtar(lar)dan (`limp.*`) otomatik olarak taşınır ve eski `.fff.json` yedekleri hâlâ içe aktarılır (fff-kit 1.2.0).
- Diyaloglar: yerel `alert`/`confirm`/`prompt` kutuları, aynı davranışla erişilebilir, çevrilmiş `FFF.dialog` diyaloglarıyla (klavye, odak tuzağı, Escape) değiştirildi (fff-kit 1.2.0).

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu. Dokunma hedefleri/metin uygulamada düzeltildi.

### 1.2.6 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama gaspı (clickjacking) koruması.

- 1.2.2 — 2026-10-19: Macarca baskı tamamlandı: roman (25 bölüm), günlük (38 madde), "Tăul Mut" öyküsü (22) ve eleştirel inceleme (31) Macarcaya çevrildi; böylece içeriğin tamamı 8 dilde mevcut (önceden Macarca İngilizce metni gösteriyordu). Macarca metin yapay zekâ desteğiyle, Macarca yazım denetimi olmadan yazıldı ve **anadili Macarca olan biri tarafından gözden geçirilmesi gerekiyor**; karakter adları İngilizce baskıyı izler (Ellie, Andrew, Serena, Theodore, Matthew, Mary, Roland, Anna). Dosya artık yaklaşık 3 MB.
- 1.2.1 — 2026-10-19: araç çubuğundaki metin boyutu düğmeleri (A− / A+) boştu ve erişilebilir etiketleri yalnızca RO/EN'de vardı; artık A− ve A+ gösteriyor ve 8 dilde etiketleri var.

- 1.1.0 — 2026-10-14: Yedekleme ve veri etiketleme (fff-kit).

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösteriliyor (ilk numaralı sürüm; alt bilgi kolofonunda, 7 dilde etiketlenmiş).

Tur 7:
- **Düzeltildi (önce yeniden üretildi, sonra doğrulandı):** bir dil seçtiniz (ör. EN), ikinci bir dil eklemek için "Gösterilen diller" düğmesine bastınız ve arayüz (“Yer imi eklendi” gibi durum iletileri, `<html>` üzerindeki `lang`, etkin dilde arama) Rumenceye döndü, çünkü sütun sırasında RO her zaman ilktir. Okurun seçtiği dil artık karşılaştırmalı kipte de ana dil olarak kalıyor (sütun sırası değişmedi) ve yeniden yüklemede korunuyor. CSP özetleri yeniden hesaplandı; axe-core = 1280 ve 360 px'te 0 ihlal.
- Edebi metin ve çeviriler değiştirilmedi; dosya boyutu (~2,6 MB) gömülü kaynaklardan değil yedi dildeki metinden gelir, bu yüzden içerik kaybetmeden küçültülemez.

Tur 6:
- Arama: bağlamlı sonuç listesi (ilk 100, tıklama = geçtiği yere atlama) ve etkin dilde 0 sonuç olduğunda, terimin geçtiği dile doğrudan geçiren düğmeler; kaydırma panel yüksekliğini hesaba katar. CSP özetleri yeniden hesaplandı.
- Metin araması: etkin dilde sonuç yoksa çubuk artık terimin hangi diğer dillerde geçtiğini gösteriyor (örn. Fransızcada "tău" için "0 · RO: 70, DE: 30"), düz bir "0" yerine.
- Erişilebilirlik: kapak, ilerleme çubuğu ve araç çubuğu artık ARIA işaret noktalarında; axe-core = 1280 ve 360 px'te 0 ihlal (`region` dahil).
- Bir CSP politikası eklendi (`<meta>`: betikler yalnızca özetle, `connect-src 'none'`).
- Edebi metin ve çeviriler değiştirilmedi.

## Yazar

Alexio — Alexandru-Ionuț Chiuță. İletişim: alexio@trom.tf

## Özet

Limpezimea, Alexandru-Ionuț Chiuță'nın bir bilimkurgu romanıdır; tek bir HTML dosyasında çevrimdışı bir okuma baskısı olarak, sekiz dilde (RO, EN, FR, IT, ES, PT, DE, HU), kısmen yapay zekâ desteğiyle (Claude) yazılmış bir eleştirel aygıtla paketlenmiştir. Özellikler: paralel diller, temalar, arama, yer imleri ve notlar, ses ortamı, odak modu. Ağ isteği yok; tercihler localStorage'da (`limp.*`) saklanır. MIT lisansı.

### 1.2.5 — 2026-10-22
- Mobil: 12 px'in altında olan tüm arayüz başlıkları ve düğmeleri (yaklaşık 45 kural: araç çubuğu, içindekiler, bölüm süreleri, dil düğmeleri, dipnotlar, bildirim) artık en az 12 px; "okumaya başla" bağlantısının dokunma alanı daha büyük. Okurun metin boyutu denetimleri (A−/A+) zaten mevcuttu.

### 1.2.4 — 2026-10-22
- Kalan İngilizce veya iki dilli etiketler (ilerleme, sıfırla, tema, içindekiler, kapak, eleştirel aygıt kapısı, araçlar) artık 8 dilin hepsine çevrildi ve dil değiştiğinde güncelleniyor.

### 1.2.3 — 2026-10-22
- Erişilebilirlik etiketleri (okuma ilerlemesi, duraklat, kapat düğmeleri) ve "Rumence oku" komutu artık tüm dillere çevrildi.

