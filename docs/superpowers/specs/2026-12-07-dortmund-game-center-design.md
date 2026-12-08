# Dortmund Game Center — Sayt dizayn spesifikasiyası

**Tarix:** 2026-12-07 · **Status:** dizayn mərhələsi (texnologiya hələ seçilməyib — qəsdən)
**Maket:** `design/mockup/index.html` · **Loqo:** `assets/brand/logo.svg`

---

## 1. Məqsəd

"Dortmund Game Center and Lounge" üçün sayt: PlayStation klubu + lounge + mətbəx, Bakıda 3 filial.
Ziyarətçi saytda: menyuya, kampaniyalara, matç yayımlarına, filial ünvanlarına, şəkil/videolara baxır və **rezervasiya istəyi** göndərir (ödəniş yoxdur).
Klubun işçiləri **admin paneldən** saytın bütün məzmununu proqramçısız idarə edir.

**Uğur meyarı:** müştəri telefonda 1 dəqiqədən az vaxtda rezervasiya istəyi göndərə bilir; admin heç bir məzmun dəyişikliyi üçün proqramçıya müraciət etmir.

## 2. Əsas qərarlar

| Mövzu | Qərar |
|---|---|
| Dillər | Azərbaycan (əsas) + rus. URL: `/az/...`, `/ru/...` |
| Filiallar | 3: Bakıxanov, Əhmədli, Xalqlar dostluğu |
| Filiala görə fərqli | Qiymətlər (zal/VIP saatlıq), konsollar, otaqlar |
| Menyu | Ümumi; hər məhsul/set istəyə görə yalnız müəyyən filiallara aid edilə bilər |
| Kampaniyalar | Ümumi; istəyə görə filiala bağlana bilər |
| Rezervasiya | İstək formu, ödənişsiz. Müştəri **Zal / VIP** seçir, konkret otağı admin təyin edir |
| Rezervasiya bildirişi | Yoxdur — yalnız admin paneldə görünür |
| Rezervasiyanı açıb-bağlama | Ümumi açar + hər filial üçün ayrıca açar |
| Adminlər | Şifrə ilə giriş, çox admin, **hamısı bərabər hüquqlu** (admin əlavə/silmə daxil) |
| Matçlar | Ayrıca bölmə (bax §5.4) |
| Texnologiya | **Hələ seçilməyib** — dizayn təsdiqindən sonra |

## 3. Vizual sistem

Mənbə: Instagram (@dortmundgamecenter) brend dili **əsasdır**; menu-in.com menyusundakı foto üslubu saxlanılır.

### 3.1 Rənglər — balanslı palitra (2026-12-08)
Sahibkarın istəyi iki addımda: əvvəl "göz yormasın" (neon yumşaldıldı), sonra "sönük olmasın" (canlılıq qaytarıldı). Nəticə: **canlı, amma neon deyil**. **Loqonun öz 4 rəngi dəyişmir.**

| Token | Dəyər | İstifadə | Kontrast |
|---|---|---|---|
| `--bg` | `#170B2E` | Səhifə fonu (tünd bənövşəyi) | |
| `--bg-2` | `#1D1038` | Footer, ikinci fon, sahələr | |
| `--surface` | `#261650` | Kartlar | |
| `--surface-2` | `#321E63` | Seçilmiş vəziyyətlər | |
| `--brand` | `#440281` | Yalnız loqo fonu | |
| `--glow` | `#9A6CF0` | Bənövşəyi vurğu, gradient | |
| `--cyan` | `#3CC8F0` | Linklər, info ikonları, "PS" nişanı | 9.5:1 |
| `--magenta` | `#D0289A` | **Əsas CTA düymələri** | ağ yazı 4.72:1 (AA ✓) |
| `--red` | `#F04452` | "Növbəti matç", xəta | |
| `--green` | `#45D46A` | "Açıqdır", uğur | |
| `--yellow` | `#F5C842` | Kampaniya nişanları, "dəqiqləşdirilir" | |
| `--text / --muted / --faint` | `#F6F3FB / #B3A3D6 / #8F80B4` | Mətn səviyyələri | 17.0 / 7.0 / ≥4.5 :1 |

Qayda: 4 simvol rəngi **az və məqsədli** işlənir (nişan, ikon, ayırıcı); geniş səthlər tünd bənövşəyi qalır. Parıltılar zəif (göz yormasın). Bütün mətn WCAG AA (≥4.5:1) keçir.

### 3.2 Şriftlər
- **Başlıqlar:** Oswald 600–700, BÖYÜK HƏRF. (Anton loqoya uyğundur, amma kiril yoxdur → rus versiyası üçün Oswald.)
- **Mətn:** Montserrat 400–700. (Poppins-də kiril yoxdur.)
- **Loqo:** Anton — yalnız SVG daxilində kontur kimi; sayta şrift kimi yüklənmir.
- `<html lang="az">` / `lang="ru"` mütləqdir: BÖYÜK HƏRF çevrilməsi `i→İ` düzgün işləsin (menu-in.com-dakı "İSTI IçKILəR" xətası təkrarlanmasın). Brend adları (`PlayStation`) `lang="en"` ilə işarələnir.
- Qiymətlərdə `₼` işarəsi Montserrat ilə yazılır (Oswald-da `₼` yoxdur).

### 3.3 Loqo
- `assets/brand/logo.svg` — ağ yazı, şəffaf fon (tünd fonda əsas versiya)
- `assets/brand/logo-dark-text.svg` — açıq fon üçün
- `assets/brand/logo-mark.svg` — yalnız 4 simvol (favicon, avatar)
- Orijinal rastr: `assets/brand/logo-original-1254.webp`. SVG orijinalla piksel səviyyəsində yoxlanılıb.

### 3.4 Komponent üslubu
Künc radiusu 12–24px, kartlarda incə ağ xətt (9% şəffaflıq), CTA-lar tam dairəvi (pill) və maqenta parıltılı, neon PS simvolları dekor kimi, `prefers-reduced-motion` dəstəklənir. Telefonda aşağıda sabit "Zəng / Rezervasiya et" paneli.

### 3.5 Boşluqlar
Bölmələr arası vahid ritm: kompüterdə **56px**, telefonda **40px** (`--sec`). Qonşu bölmələr boşluğu ikiqat etmir. Bölmə başlığı ilə məzmun arası 20px.

### 3.6 Hüquqi məhdudiyyət
Saytda **BVB/Borussia loqosu** və **futbolçu fotoları** istifadə olunmur (üçüncü tərəf əmtəə nişanı və foto hüquqları). Matç kartları komanda adları + öz dizaynımızla qurulur.

## 4. Sayt xəritəsi (ictimai hissə)

| Səhifə | Məzmun |
|---|---|
| **Ana səhifə** = **vitrin** (hər bölmədən qısa baxış + "hamısına bax" linki; tam məzmun ayrıca səhifələrdə) — `design/mockup/index.html` | Tam ekran **video hero** (header videonun üstündə şəffaf, sürüşdürəndə tündləşir; "Oyna. İzlə. Dadını çıxar."), videonun altına minən **növbəti matç kartı** + geri sayım, iki böyük "qapı" **Oyna** (zal/VIP → filiallar) / **Ye-iç** (→ menyu), 4 PS seti (telefonda sürüşən karusel), **"Bu həftə"** (seçilmiş kampaniya + 3 yaxın matç), filiallar sətir kimi (zəng / WhatsApp / xəritə), 6 şəkillik qalereya zolağı, **FAQ** (admin idarə edir), footer; kompüterdə hero-dan sonra aşağıda üzən "Yer rezerv et", telefonda alt panel.<br>**2026-12-08 qərarı:** iki variant A/B test edildi, istifadəçi **B-ni seçdi** (matç kartı A-dan götürüldü). İlham: The Devonshire Soho, The George London.<br>**Hero video qaydaları** (`hero-video.js`): səssiz, dövrə vurur, `playsinline`; əvvəl poster görünür, fayl yalnız JS ilə yüklənir; "az animasiya" və data-qənaət rejimində video yox, poster; dayandır/oynat düyməsi (WCAG 2.2.2); ekrandan çıxanda dayanır. Hədəf: 1280×720, ≤3–4 MB, 8–15 s. İndiki `_img/hero/hero-sample.mp4` müvəqqətidir (menyu fotolarından, 1.6 MB) — real zal çəkilişi SMM-dən gələcək. |
| **Menyu** (maket: `design/mockup/menu.html`) | Qruplar: **PlayStation setləri → Mətbəx → İçkilər** (sıra admindən). Masaüstündə yapışqan yan menyu, telefonda yapışqan kateqoriya düymələri (aktiv kateqoriya scroll ilə izlənir). Ani axtarış (ə/e, ş/s fərqinə həssas deyil; nəticə vurğulanır; boş nəticədə təkliflər). Filial seçimi (filiala aid olmayan məhsullar gizlənir). Set kartlarında "PS 2 saat" nişanı; müddəti bilinməyən setdə sarı xəbərdarlıq. Təsvir kəsilmir. Məhsula toxunanda detal pəncərəsi (telefonda aşağıdan açılan panel): böyük şəkil, tərkib, PS/saat/Zal-VIP faktları, setlər üçün **"Bu setlə rezervasiya et"**. Paylaşıla bilən linklər: `?q=burger`, `?open=<məhsul>` |
| **Kampaniyalar** (maket: `design/mockup/kampaniyalar.html`) | Yuxarıda admin tərəfindən **seçilmiş** kampaniya (böyük kart: şəkil, şərt kartları — nə vaxt / harada / zona / daxildir, "Rezerv et" + əlaqəli keçid). Aşağıda tablar **İndi aktiv / Tezliklə** (sayları ilə) + filial filtri, rəng kodlu kartlar (loqo simvolu su nişanı kimi). Nişanlar: bitməyə ≤3 gün qalıbsa "Son N gün", başlamayıbsa "20 dekabrdan". Karta toxunanda detal pəncərəsi (telefonda aşağıdan): nə vaxt, müddət, harada, zona, şərtlər, "Rezerv et" (tək filiallıdırsa filial seçilmiş). Müddəti bitən avtomatik gizlənir. Sonda Instagram zolağı |
| **Matçlar** (maket: `design/mockup/matclar.html`) | Yuxarıda **növbəti matç** kartı: komandalar, liqa, Bakı vaxtı, saniyəli geri sayım, yayımlanan filiallar, "Təqvimə əlavə et" (.ics, 2 saat əvvəl xatırlatma), "Yer ayırt" (forma tarix + matçdan ~15 dəq əvvəlki yarım saat + matç adı ilə dolur; tək filialdırsa filial da). Aşağıda tarixə görə qruplanmış siyahı ("Sabah", "Şənbə, 12 dekabr"), filial filtri, boş vəziyyət. Klub emblemləri yoxdur — öz neytral nişanımız (qısa ad + rəng). Komanda adları öz dilində böyük hərflə yazılır (LIVERPOOL, BEŞİKTAŞ). Matç başlayandan 3 saat sonra avtomatik gizlənir |
| **Filiallar** (maket: `design/mockup/filiallar.html`) | Hər filial üçün böyük kart: şəkil, ad, rezervasiya statusu, ünvan + nişanə, iş saatları, telefon, konsollar; düymələr: zəng, WhatsApp, xəritə, "Filiala bax", "Rezerv et". Rezervasiyası bağlı filialda izah qeydi göstərilir, "Rezerv et" gizlənir |
| **Filial səhifəsi** `/filiallar/{filial}` (maket: `design/mockup/filial.html?f=…`) | Bir şablon, bütün filiallar üçün. Böyük şəkilli hero + breadcrumb, sürətli düymələr paneli (Zəng / WhatsApp / Yol tarifi / **Bu filialda rezerv et** → forma filial seçilmiş açılır), məlumat kartları (iş saatları, konsollar, Zal və VIP saatlıq qiymət), otaq kartları (ad, Zal/VIP, tutum, saatlıq qiymət, şəkil), filialın qalereya zolağı, xəritə (Google Maps) + "necə gəlmək olar", digər filiallar, yekun CTA. Rezervasiya bağlıdırsa: sarı bildiriş + telefon, telefonda alt panel "Zəng et"-ə çevrilir. Bilinməyən filial linki üçün "Filial tapılmadı" ekranı |
| **Qalereya** (maket: `design/mockup/qalereya.html`) | Filtrlər: Hamısı / Şəkillər / Videolar (sayları ilə) + filial düymələri; `?filial=…` linki ilə filial seçilmiş açılır (filial səhifəsindən keçid). Müxtəlif ölçülü şəbəkə (enli/hündür kartlar). Ümumi (filiala bağlı olmayan) materiallar, məs. yeməklər, hər filialda görünür. Tam ekran baxış: oxlar, klaviatura ←/→/Esc, telefonda barmaqla sürüşdürmə, "3 / 24" sayğacı, miniatür zolağı. Videolarda müddət nişanı. Boş filial üçün "Hələ material yoxdur". Sonda Instagram zolağı + rezervasiya CTA |
| **Rezervasiya** | Addımlı forma (§5.3) |

## 5. Funksionallıq

### 5.1 Admin panel — tam məzmun idarəsi (əsas tələb)
**Prinsip:** saytda görünən **hər şey** admin paneldən **əlavə edilə, dəyişdirilə, silinə və gizlədilə** bilər — proqramçı olmadan. Heç bir məzmun koda yazılmır.

| Bölmə | Admin nə edə bilir |
|---|---|
| **Menyu kateqoriyaları** | Yeni kateqoriya yaratmaq (məs. "Qəlyan", "Pizza"), adı (AZ/RU), ikon şəkli, sıra (sürüklə-burax), gizlət/göstər, silmək |
| **Menyu məhsulları** | Yeni məhsul, ad (AZ/RU), təsvir (AZ/RU), qiymət, şəkil yükləmə, kateqoriya, sıra, "mövcud deyil" (müvəqqəti gizlət), hansı filiallarda olduğu, silmək |
| **Setlər** | Yeni set yaratmaq; tərkib (mətn, AZ/RU), qiymət, şəkil, **PS müddəti** (məs. 2 saat / limitsiz), nəfər sayı, keçərlilik saatları (məs. 13:00–19:00), **zal və VIP üçün ayrıca qiymət** (istəyə bağlı), filiallar, silmək |
| **Kampaniyalar** | Başlıq, mətn, şəkil, nişan rəngi, başlama/bitmə tarixi, filiallar, sıra, silmək |
| **Matçlar** | Komandalar, liqa, tarix/saat, hansı filiallarda yayım, şəkil (istəyə bağlı), silmək |
| **Filiallar** | Ad, ünvan, xəritə linki/koordinat, telefon, WhatsApp, iş saatları, konsollar, zal/VIP saatlıq qiymət, şəkillər, **rezervasiya açıq/bağlı** |
| **Otaqlar** | Filial üzrə: ad (England, Belgium…), tip (Zal/VIP), tutum (məs. 5–8), saatlıq qiymət, şəkillər, aktiv/deaktiv |
| **Qalereya** | Şəkil/video yükləmə, filiala bağlama, sıra, silmək |
| **Rezervasiyalar** | Siyahı (filial, tarix, status filtri), status dəyişmə, otaq təyin etmə, admin qeydi |
| **Ümumi ayarlar** | Ümumi rezervasiya açarı, hero mətni, sosial linklər, əlaqə məlumatları |
| **Adminlər** | Admin əlavə et / sil / şifrə sıfırla |

Ümumi qaydalar:
- Hər mətn sahəsi iki dillidir (AZ məcburi, RU boş qalarsa AZ göstərilir).
- Silmə təsdiq pəncərəsi ilə olur. Menyu məhsulları üçün "gizlət" silməyə alternativ kimi təklif olunur.
- Yüklənən şəkillər avtomatik veb üçün kiçildilir; orijinal saxlanılır.
- Dəyişikliklər saytda dərhal görünür.

**Admin maketi** (`design/mockup/admin/`, ortaq: `admin.css`, `admin.js` — sol menyu, toast, təsdiq pəncərəsi; `data.js` — nümunə rezervasiyalar bu günə nisbətən):
- `giris.html` — istifadəçi adı + şifrə (göstər/gizlət), "bu cihazda yadda saxla", səhv/blok vəziyyətləri (`?xeta=1`, `?blok=1`); şifrəni başqa admin sıfırlayır (hamı bərabər hüquqlu).
- `index.html` — **Rezervasiyalar**: yuxarıda açarlar (ümumi + hər filial, §5.2 məntiqi, bağlayanda təsdiq soruşur); 4 göstərici (cavab gözləyən, bu gün təsdiqlənən, bu gün gözlənilən nəfər, rədd/gəlmədi); status tabları + tarix + filial filtri + axtarış (ad/telefon/kod, bütün statuslarda); siyahı günlərə qruplanır (bu gün → gələcək → keçmiş), **nəfər sayı iri**, cavabsız 30 dəq-dən çox gözləyən qırmızı. Rezervasiya səhifəsi: müştərinin qeydi, zəng / WhatsApp (statusa uyğun hazır mesajla), **otaq seçimi** (Zal → Ümumi zal avtomatik; VIP-də otaq seçilmədən təsdiq olmur; eyni vaxtda tutulmuş otaq xəbərdarlığı), Təsdiqlə / Rədd et (səbəb seçimi) → Gəldi / Gəlmədi, statusu geri qaytarmaq, admin qeydi (müştəri görmür), tarixçə (kim, nə vaxt). "Əl ilə əlavə et" — telefonla/yerində gələn rezervasiya. Demo: `?ac=DGC-4838`, `?yeni=1`, `?bagli=1`.
- `menyu.html` — **Menyu redaktoru**: solda kateqoriyalar (sürüklə-burax ilə sıra, gizli kateqoriya üstündən xətt), sağda seçilmiş kateqoriyanın məhsulları; vəziyyət tabları (Satışda / Bitib / Gizli / RU-suz) + bütün menyuda axtarış (ə→e kimi hərfləri nəzərə almır). Sətirdə: sürüklə, şəkil, ad + təsvir, "RU yoxdur" nişanı, PS müddəti, **qiymət — üstünə basıb yerində dəyişmək** (Enter), vəziyyət seçimi, redaktə, "⋯" (Yuxarı/Aşağı — toxunma ekranı üçün, kopyala, sil). Dəyişikliklərdən sonra 6 saniyəlik **"Geri al"**. Redaktor paneli: ad və təsvir AZ/RU tabları (RU boşdursa sarı nöqtə), qiymət, kateqoriya (köçürmə), şəkil yükləmə (avtomatik kiçildilir), PS seti sahələri (müddət: 1/2/3 saat, limitsiz, yoxdur, "?"; nəfər; keçərli saatlar; Zal/VIP qiyməti), filiallar, vəziyyət (Satışda / Bitib — görünür, "hazırda yoxdur" / Gizli), **saytdakı kartın canlı önizləməsi**. Silmə: məhsulda "Gizlət" alternativi; dolu kateqoriyada "məhsulları köçür və sil" / "gizlət" / "hamısını sil". Demo: `?kat=<slug>`, `?ac=<id>`, `?yeni=1`, `?yenikat=1`.
- `kampaniyalar.html` — **Kampaniyalar**: sətirlər (rəng/simvol və ya şəkil, nişan, başlıq, "nümunə"/"RU yoxdur" nişanları), **"Nə vaxt" mətni avtomatik** yaranır (məs. "Hər gün · 13:00 – 19:00", "1 – 10 dekabr", "31 yanvara qədər · Həftə içi"), status tarixlərdən avtomatik: Aktiv (son 3 gündə "son N gün") / Tezliklə ("… -dan") / Bitib (saytdan gizlənir) / Gizli (qaralama); ulduz = ana səhifədə göstərilən **tək** kampaniya; sürüklə-burax sıra; filial filtri. Redaktə səhifəsi: başlıq, nişan, mətn, şərtlər (AZ/RU), rəng (5) + simvol (4) və ya şəkil, Daimi / Tarixlə, həftə günləri (Hər gün / Həftə içi / Həftəsonu düymələri), saat aralığı, zona, filiallar, düymə (Rezerv et / Setlərə bax / yox), saytdakı kartın canlı önizləməsi.
- `matclar.html` — **Matçlar**: tablar Gələcək / Keçmiş, günlərə qruplanır; ən yaxın matç "Ana səhifədə" nişanlı; keçmişlər "saytdan gizlənib". **Komandalar** bölməsi: qısa ad + rəng nişanı (klub loqosu yüklənmir — hüquqi), adın yazılışı (az/en/tr — LIVERPOOL, BEŞİKTAŞ düzgün böyük hərf). Matç səhifəsi: ev sahibi/qonaq (kitabxanadan seçim; yeni komanda yazılanda qısa ad və rəng sahəsi açılır, saxlayanda kitabxanaya düşür), yerini dəyiş düyməsi, liqa, tarix + saat (Bakı vaxtı), filiallar; önizləmə (ana səhifə kartı) və "Avtomatik" qaydalar ("Yer ayırt" formanı ~15 dəq əvvələ yuvarlaqlaşdırılmış saatla açır, 3 saat sonra gizlənir, ən yaxın matç ana səhifədə). Keçmiş vaxt seçiləndə xəbərdarlıq. "Kopyala (növbəti həftə)".
- **Bütün yaratma/redaktə ekranları ayrıca səhifə kimi açılır** (istifadəçi qərarı, 2026-12-08 — modal/yan panel yox): öz ünvanı (`?mehsul=`, `?kateqoriya=`, `?kampaniya=`, `?mac=`, `?komanda=`, `?ac=`, `?yeni=1`), "Bölmə › Ad" yolu + geri düyməsi, brauzerin geri/irəli düymələri işləyir; solda forma, sağda status/önizləmə/silmə; telefonda aşağıda sabit düymələr; yadda saxlanmamış dəyişiklik varsa çıxanda xəbərdarlıq (avtomatik saxlanan sahələr istisna); Ctrl+S saxlayır. Rezervasiya detalı və "Əl ilə əlavə et" də səhifədir. Kiçik təsdiqlər (silinsin? gizlədilsin?) dialoq olaraq qalır.
- `qalereya.html` — **Qalereya**: şəbəkə (sürüklə-burax sıra), tablar Hamısı / Şəkillər / Videolar / Gizli + filial filtri ("Ümumi" = filialsız, hər filialda görünür); **ulduz = ana səhifə zolağı (6-ya qədər)**; "Seç" rejimi — toplu gizlət / göstər / filiala köçür / sil (Geri al ilə). Yükləmə səhifəsi (`?yukle=1`): fayl at və ya seç (çox fayl), hər fayla başlıq + filial, növ yoxlaması (video ≤60 MB), "Dərhal göstər / Gizli saxla". Material səhifəsi (`?media=`): böyük önizləmə, faylı dəyiş, başlıq AZ/RU + başlığın dili (England → ENGLAND), növ, harada görünür (Ümumi / filial), şəbəkədə ölçü (Adi / Enli / Hündür / Böyük), fayl məlumatı.
- `faq.html` — **FAQ**: sıralı siyahı (sürüklə, Yuxarı/Aşağı), sətirdə göstər/gizlət açarı, "RU yoxdur" nişanı, 8-dən çox sualda xəbərdarlıq. Sual səhifəsi (`?sual=`): sual + cavab AZ/RU, cavabda **qalın** və saytın səhifəsinə link düymələri, ana səhifə akkordeonunun önizləməsi. Bölmənin mətni (`?bolme=metn`): kiçik başlıq, başlıq, mətn, WhatsApp düyməsi hansı filialın nömrəsi ilə.
- `filiallar.html` — **Filiallar**: kartlar (şəkil, ünvan, telefon, saatlar, qiymətlər), **rezervasiya açarı dərhal işləyir** (bağlayanda təsdiq), çatışmayan məlumat siyahısı, sıra, "Saytda gizlət"; rezervasiyası olan filial silinmir (gizlətmək təklif olunur). Filial səhifəsi (`?filial=`): ad AZ/RU + saytdakı ünvan (avtomatik), ünvan, nişanə, Google Maps linki, telefon / WhatsApp, **iş saatları** (gün-gün, bağlı gün, "+1 gün", "Bazar ertəsini hamısına köçür", "Hələ məlum deyil"; saytdakı mətn avtomatik: "B.e.–C. 12:00–02:00 · B. bağlı"), konsollar, **otaqlar** siyahısı (sıra, aktiv açarı), şəkillər (əsas şəkil seçimi); Zal/VIP qiymətləri **otaqlardan avtomatik** hesablanır. Sağda kartın önizləməsi + "Doldurulub" yoxlama siyahısı. Otaq səhifəsi (`?otaq=`, yol: Filiallar › Filial › Otaq): ad + dil, Zal/VIP, tutum (min–maks), saatlıq qiymət, konsollar, qısa təsvir, şəkillər, Aktiv/Deaktiv, yaxın rezervasiyalar; rezervasiyası olan otaq silinmir (deaktiv təklif olunur).
- `ayarlar.html` — **Ayarlar** (bir səhifə, sağda bölmə naviqasiyası): ümumi rezervasiya açarı (dərhal) + filialların vəziyyəti, forma bağlı / göndərildi mətnləri, forma qaydaları (ən çox nəfər, neçə gün qabağa, ən az qabaqcadan); ana səhifə başlığı (`*sarı hissə*`), alt mətn, üzən düymə yazısı, hero video yükləmə; telefonda "Zəng et" düyməsinin nömrəsi, sosial linklər; Google başlığı/təsviri (simvol sayğacı + axtarış nəticəsi önizləməsi), paylaşım şəkli; rusca versiya açarı + tərcümə irəliləyişi.
- `adminler.html` — **Adminlər**: siyahı (Aktiv / Bloklanıb — 5 səhv şifrə / Hələ daxil olmayıb), son giriş, son əməliyyatlar jurnalı (kim nə etdi). Yeni admin (`?admin=yeni`): ad, istifadəçi adı (avtomatik, boş/tutulub yoxlaması), **müvəqqəti şifrə** (yenilə, kopyala) + hazır mesaj. Admin səhifəsi: şifrəni sıfırla (yeni müvəqqəti şifrə yalnız bir dəfə göstərilir, bütün cihazlardan çıxır), blokdan çıxar, daxil olduğu cihazlar + "hamısından çıxart", sil (özünü və sonuncu admini silmək olmaz). Öz profilində (`?admin=admin1`, sol aşağıdakı addan) şifrəni dəyiş (güc göstəricisi).

### 5.2 Rezervasiyanı açıb-bağlama
- **Ümumi açar** bağlıdırsa → bütün filiallarda forma bağlıdır.
- Ümumi açıqdırsa → hər filial öz açarına görə.
- Ümumi açar yenidən açılanda filiallar əvvəlki vəziyyətinə qayıdır.
- Bağlı filial formada boz görünür + "Bu filialda rezervasiya müvəqqəti qəbul edilmir — zəng edin: …".

### 5.3 Rezervasiya forması
Addımlar: **1** Filial → **2** Zal / VIP → **3** Nəfər sayı (**məcburi**, önə çıxarılmış) → **4** Tarix + saat (filialın iş saatları daxilində, keçmiş vaxt yox) → **5** Müddət (1 / 2 / 3 / 3+ saat) → **6** Set (istəyə bağlı; seçilən saat set keçərlilik saatından kənardırsa xəbərdarlıq) → **7** Ad + telefon (+994 formatı, məcburi) → **8** Qeyd (istəyə bağlı).

**Maket:** `design/mockup/rezervasiya.html`. 4 ekran: **1 Harada** (filial + Zal/VIP) → **2 Nə vaxt** (nəfər +/−, tarix düymələri "Bu gün/Sabah/…/Başqa", 30 dəqiqəlik saat düymələri — keçmiş saatlar bağlı, müddət) → **3 Set** (istəyə bağlı, "Setsiz" default; saat 13–19 xaricindədirsə xəbərdarlıq) → **4 Əlaqə** (ad, +994 maskalı telefon, qeyd, "Dəyiş" linkli xülasə). Hər addımda doğrulama (səhv sahəyə sürüşdürür, izah mətni). Kompüterdə sağda canlı "Sənin rezervasiyan" kartı; telefonda "Geri / Davam et" aşağıda sabitdir. VIP + 8 nəfərdən çox olduqda ipucu. Bağlı filial seçilə bilmir ("zəng et"). Ümumi açar bağlıdırsa forma əvəzinə filial telefonları göstərilir.
Əvvəlcədən doldurma linkləri: `?filial=…` (filial səhifəsi), `?tarix=…&saat=…&mac=…` (matç kartı), `?set=<id>` (menyu pəncərəsi).

Göndərildikdən sonra: təsdiq ekranı — "İstəyiniz qəbul edildi, filial sizinlə əlaqə saxlayacaq" + filialın telefonu və WhatsApp düyməsi.

Statuslar (admin): **Yeni → Təsdiqləndi / Rədd edildi → Gəldi / Gəlmədi**. Admin siyahısında nəfər sayı iri şriftlə göstərilir; admin otaq təyin edir.

Spam qoruması: eyni telefondan qısa müddətdə təkrar göndərmə limiti + görünməz bot yoxlaması.

### 5.4 Matçlar
Admin matç əlavə edir → ana səhifədə ən yaxın matç kartı (geri sayım ilə) + "Yer ayırt" düyməsi rezervasiya formunu həmin tarix/saatla doldurulmuş açır. Matç başlama vaxtından ~3 saat sonra avtomatik gizlənir.

## 6. Məzmun mənbələri

| Material | Yer | Vəziyyət |
|---|---|---|
| Menyu mətni (12 kateqoriya, 117 məhsul) | `docs/content/menu-az.md` | Hazır (AZ). RU tərcümə lazımdır |
| Menyu şəkilləri (orijinal 960×960) | `assets/menu/` + `manifest.json` | Hazır — ilk yükləmədə admin bazasına avtomatik köçürüləcək |
| Loqo (SVG) | `assets/brand/` | Hazır |
| Otaq / filial / zal şəkilləri, videolar | Hələlik **brend illüstrasiyaları** (`design/mockup/_img/art/*.svg`: zal, vip, 5 bayraqlı VIP otaq, bar, matç gecəsi, fasad) — boş görünməsin deyə; `.placeholder[data-art]` ilə | **SMM agentliyindən (@owhelagency) orijinallar istənəcək**, gələndə illüstrasiyaları əvəz edəcək |
| Bakıxanov filialının ünvanı | — | **Gözlənilir** |
| Zal saatlıq qiymətləri, iş saatları | — | **Gözlənilir** (admin paneldən də daxil edilə bilər) |
| Pivə 3/6/9 setlərində PS müddəti | — | **Dəqiqləşdirilməlidir** (menyuda yazılmayıb) |

## 7. Əhatə xaricində (indiki mərhələ)
Onlayn ödəniş, müştəri hesabları/loyallıq, Telegram/WhatsApp bildirişləri, rollara görə admin icazələri. Lazım olarsa sonra əlavə olunur.

## 8. Növbəti addımlar
1. Maketin təsdiqi / düzəlişləri (ana səhifə).
2. Qalan ekranların maketi: menyu, filial səhifəsi, rezervasiya forması (mobil), admin panel əsas ekranları.
3. Texnologiya seçimi.
4. İcra planı.
