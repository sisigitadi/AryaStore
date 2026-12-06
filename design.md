# Sistem Desain Visual & Token Desain: AryaStore

> **Panduan Resmi Sistem Desain Antarmuka (Design System & Tokens v3.2)**  
> Estetika: **Monochrome Gallery, Linktree Charcoal (`#333333`) & Streetwear Editorial (Evilfact-inspired)**  
> Dials: **ENERGY 2 / RHYTHM 2 / MOTION 2**  
> Kepatuhan Standar: **RetroBOT Core v3.2 & antislop Core Filter**

---

## BAGIAN A: STRATEGI & ANATOMI KONVERSI MONOCHROME GALLERY

### 1. Karakter Visual & Filosofi Produk
Platform **AryaStore v3.2** mengusung estetika **Monochrome Gallery** bergaya streetwear editorial kontemporer yang dipadukan dengan gerbang awal **Linktree Landing Page (`#linktree-view` pada `/`)** berlatar matte `#333333`. Antarmuka etalase menempatkan fotografi busana beresolusi tinggi sebagai pusat perhatian di atas kanvas putih bersih (`#FFFFFF`), dibingkai oleh permukaan abu netral lembut (`#F5F5F5`), teks hitam pekat (`#000000`), aksen arang gelap (`#1C1C1C`), dan tombol aksi utama abu solid (`#5E5D5D`). Seluruh etalase toko (`?view=home`), gerbang tautan (`/`), dan Konsol Admin RBAC 12-tab menggunakan satu sistem token visual terpadu agar pengalaman operasional internal dan pengalaman belanja pelanggan konsisten tanpa celah visual.

Prinsip panduan visual:
- **Gerbang Tautan Bio Matte (`#333333`)**: Halaman root `/` menampilkan kolom terpusat `max-w-screen-sm` dengan foto profil lingkaran (`48px` desktop / `64px` `<=1263px`), tombol pil garis putih (`min-h-[56px]`, `rounded-full`, `hover:brightness-90`), video profil 16:9 opsional, deretan ikon sosial, dan dock bawah putih mengambang (`max-w-[480px]`, `rounded-t-2xl`, `shadow-card`) berisi 3 thumbnail bundle (`BND-001`..`BND-003`) + tombol masuk Beranda (`?view=home`).
- **Kanvas Galeri Monokrom**: Latar utama `#FFFFFF` dengan permukaan sekunder `#F5F5F5` untuk sidebar filter, bingkai foto produk rasio 4:5, bilah ringkasan keranjang, serta header tabel konsol admin. Identitas `logo.svg` & `favicon.svg` menggunakan gaya tipografi Archivo bold italic monokrom (`#000000`, `#1C1C1C`, `#FFFFFF`).
- **Tipografi Streetwear Kontras Tinggi**: Perpaduan `Archivo` (ALL-CAPS, tegas, bold/italic untuk wordmark, judul produk, navigasi, dan tajuk seksi) dengan `Plus Jakarta Sans` (`tabular-nums` untuk harga, kode SKU, formulir, dan teks bacaan).
- **Tujuan Tunggal Setiap Warna**: Palet monokrom menahan distraksi agar foto pakaian menonjol. Warna merah `#B91C1C` hanya muncul untuk status `SOLD OUT` atau bahaya, sedangkan hijau `#166534` dan kuning `#854D0E` hanya digunakan pada lencana semantik status pesanan/stok.
- **Disiplin Radius & Geometri**: Lencana persentase diskon menggunakan sudut tajam `0px`, kartu produk (`.shadow-card`) dan jendela modal menggunakan `8px` (`rounded-lg`), tombol CTA primer (`Buy`, `Add to Cart`, `Buy It Now`, FAB `#quick-account-fab`, `#floating-wa-cs-btn`) menggunakan `12px` (`rounded-xl`), sedangkan tombol tautan Linktree dan titik swatch warna menggunakan `rounded-full`.

### 2. Kalibrasi Dial Desain (Dials Calibration)

| Parameter Dial | Level | Karakteristik & Penerapan Konkret |
|---|---|---|
| **ENERGY** | **2 (Subtle & Restrained)** | Nuansa galeri modern yang tenang, kontras tajam hitam-putih, dan bebas dari gradasi warna mencolok. Daya tarik berakar pada fotografi busana 4:5, tipografi ALL-CAPS `Archivo`, dan penanda promo terstruktur. |
| **RHYTHM** | **2 (Balanced Pacing)** | Irama tata letak teratur berbasis kelipatan 8px: 2 kolom di ponsel, 3 kolom di tablet/desktop dengan sidebar, dan 4 kolom di desktop penuh, serta tabel admin yang lapang. |
| **MOTION** | **2 (Expressive & Purposeful)** | Animasi transisi responsif dan terukur (durasi 150ms hingga 250ms, kurva `cubic-bezier(0.2, 0, 0, 1)`): hover card lift (`-3px`), crossfade foto kedua pada hover kartu produk, smooth image zoom (`105%`), slide-in drawer keranjang dan navigasi, pop lencana keranjang/wishlist, scroll reveal via `IntersectionObserver`, dan feedback tekan `active:scale-95`. Menghormati `@media (prefers-reduced-motion: reduce)`. |

---

## BAGIAN B: SISTEM TOKEN VISUAL & ATURAN ANTI-AI

### 1. Palet Warna Resmi Monochrome Gallery (WCAG AA Verified)

Sistem warna v3.0 mengunci seluruh kombinasi teks dan latar belakang agar memenuhi standar aksesibilitas **WCAG 2.1 Level AA** (minimal rasio 4.5:1 untuk teks normal, 3.0:1 untuk teks besar dan batas komponen):

```
[#FFFFFF] Canvas, Product Cards & Modals
 ├── [#F5F5F5] Subtle Surface (Filter Sidebar, 4:5 Image Frame, Cart Summary Bar, Admin Table Headers)
 ├── [#E5E5E5] Hairline Divider & In Stock Neutral Chip (#1C1C1C text -> 13.53:1)
 ├── [#737373] Strikethrough Price & Subtle Border (#737373 on #FFFFFF -> 4.74:1)
 ├── [#525252] Muted Text & Active Sale Price (#525252 on #FFFFFF -> 7.81:1)
 ├── [#5E5D5D] Primary CTA Button (#FFFFFF text -> 6.56:1) | Hover: [#404040] (10.37:1)
 ├── [#333333] Linktree Matte Canvas (#FFFFFF text & outline pills -> 12.63:1)
 ├── [#1C1C1C] Charcoal Nav, Headings, Dark Surface (Footer, Conditional Flash Sale Strip, Sharp % Badge, Active Dark Tabs -> 17.04:1 on #FFFFFF)
 └── [#000000] Primary Ink & Focus Outline (21.00:1 on #FFFFFF)
```

#### Spesifikasi Nilai Hex Warna & Kunci Kontras (WCAG AA Lock):
- **Kanvas & Kartu Utama (`--bg-canvas` / `--bg-card`)**: `#FFFFFF` (Pure White).
- **Permukaan Lembut (`--bg-subtle`)**: `#F5F5F5` (Neutral 100). Digunakan pada sidebar filter kiri, latar bingkai gambar produk, bilah total keranjang menempel (*sticky total bar*), dan header tabel admin.
- **Permukaan Gelap (`--bg-dark`)**: `#1C1C1C` (Deep Charcoal). Digunakan pada footer 4 kolom, bilah pengumuman flash sale kondisional di bagian paling atas, lencana persentase diskon bersudut tajam `0px`, dan tab gelap aktif.
- **Tinta Utama (`--text-primary`)**: `#000000` (Pure Black). Rasio kontras **21.00:1** terhadap `#FFFFFF`.
- **Teks Navigasi & Tajuk (`--text-charcoal`)**: `#1C1C1C`. Rasio kontras **17.04:1** terhadap `#FFFFFF`.
- **Tombol CTA Primer (`--btn-primary`)**: `#5E5D5D` dengan teks `#FFFFFF` (rasio **6.56:1**). Keadaan hover `#404040` dengan teks `#FFFFFF` (rasio **10.37:1**). Diterapkan pada CTA utama konversi tinggi (`Add to Cart` di Quick-Buy, `Buy It Now`, tombol simpan aksi utama).
- **Teks Sekunder & Harga Diskon (`--text-muted`)**: `#525252` di atas `#FFFFFF` (rasio **7.81:1**).
- **Harga Coret & Garis Tepi Halus (`--text-strike` / `--border-subtle`)**: `#737373` di atas `#FFFFFF` (rasio **4.74:1**).
- **Lencana In Stock & Chip Netral (`--chip-neutral`)**: Latar `#E5E5E5` dengan teks `#1C1C1C` (rasio **13.53:1**).
- **Teks & Tautan Sekunder di Footer Gelap**: `#D4D4D4` (rasio **11.50:1** di atas `#1C1C1C`) dan `#A3A3A3` (rasio **6.76:1** di atas `#1C1C1C`).
- **Status Bahaya & Sold Out (`--status-soldout`)**: `#B91C1C` (rasio **6.47:1** di atas `#FFFFFF`, atau latar `#B91C1C` dengan teks putih `#FFFFFF`).
- **Lencana Status Semantik (Order, Return, Stok, Log)**:
  - **Sukses (`--status-success`)**: Teks `#166534` di atas latar `#DCFCE7`.
  - **Peringatan (`--status-warning`)**: Teks `#854D0E` di atas latar `#FEF9C3`.
  - **Bahaya / Dibatalkan (`--status-danger`)**: Teks `#991B1B` di atas latar `#FEE2E2`.

### 2. Sistem Tipografi (Typography Hierarchy)

Perpaduan dua keluarga font Google Fonts:
```
Display, Wordmark, Navigasi & Judul Produk (ALL-CAPS): 'Archivo', system-ui, sans-serif (weights: 500, 600, 700, 800; italic 700, 800)
Teks Isi, Label UI, Formulir & Angka Tabel: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif (weights: 400, 500, 600, 700; font-variant-numeric: tabular-nums)
```

#### Skala Ukuran Tipografi:
- **Wordmark Brand (`ARYASTORE`)**: `Archivo`, italic 800, uppercase, tracking rapat.
- **Display Hero Title**: `Archivo`, 700/800, uppercase, `text-3xl sm:text-5xl tracking-tight leading-tight` di atas gradient scrim gelap pada carousel.
- **Section & Modal Heading**: `Archivo`, 700, uppercase, `tracking-wide text-xl sm:text-2xl` (`#1C1C1C` / `#000000`).
- **Navigasi Header & Tab Katalog**: `Archivo`, 600/700, uppercase, `text-xs tracking-wider`.
- **Judul Kartu Produk**: `Archivo`, 700, uppercase, `text-xs sm:text-sm tracking-wide text-[#000000]`.
- **Body Regular**: `Plus Jakarta Sans`, 400/500, `text-sm text-[#1C1C1C] leading-relaxed` (14px).
- **Harga, SKU & Nomor Resi**: `Plus Jakarta Sans`, `tabular-nums`, harga aktif `#525252` atau `#000000`, harga coret `line-through text-[#737373]`.
- **Micro Label / Badge**: `Plus Jakarta Sans`, 600/700, `text-[11px] uppercase tracking-wider`.

> **Kepatuhan Aturan antislop R-02**: Seluruh teks antarmuka, salinan promosi, deskripsi produk, dan kebijakan toko dilarang keras menggunakan tanda pisah panjang (*em dash* / U+2014). Gunakan tanda titik dua (`:`), tanda koma (`,`), atau tanda kurung (`()`).

### 3. Geometri Sudut, Aksesibilitas & Ergonomi Mobile
- **Radius Sudut Terkontrol**:
  - **0px (`rounded-none`)**: Lencana persentase diskon (`-21%`) dan lencana `SOLD OUT` di sudut kanan atas foto kartu produk.
  - **8px (`rounded-lg`)**: Kartu produk (`.shadow-card`), kontainer modal, kartu bundle, dan panel admin.
  - **12px (`rounded-xl`)**: Seluruh tombol CTA primer (`Buy`, `Add to Cart`, `Buy It Now`, tombol simpan konversi) serta FAB pojok kiri bawah (`#quick-account-fab`).
  - **Lingkaran (`rounded-full`)**: Khusus untuk titik swatch warna produk (*color swatch dots*), ikon media sosial di footer gelap, dan lencana angka kecil pada ikon wishlist/keranjang.
- **Indikator Fokus Keyboard**: Wajib menerapkan `outline: 2px solid #000000; outline-offset: 2px;` pada `:focus-visible` untuk seluruh elemen interaktif.
- **Target Sentuh Minimum 44x44px**: Tombol navigasi mobile (`Menu`), ikon header (Search, Wishlist, Cart, Account), Prev/Next carousel hero, tombol wishlist hati di kartu produk, chip ukuran `XS`-`5XL`, tombol `Buy`, stepper kuantitas, dan tombol penutup modal wajib memenuhi luas area sentuh minimal 44x44 piksel.
- **Pencegahan Auto-Zoom iOS Safari**: Input, textarea, dan select pada viewport `< 640px` menggunakan `font-size: 16px !important; touch-action: manipulation;`.

---

## BAGIAN C: ARSITEKTUR KOMPONEN STOREFRONT, LINKTREE & ADMIN v3.2

### 0. Dual-View Routing & Linktree Landing Page (`#linktree-view`)
- **Rute Root (`/`)**: Secara bawaan menampilkan `#linktree-view` berlatar matte `#333333` (`max-w-screen-sm`, `pb-52` jarak aman untuk dock bawah), foto profil `.profile-picture` (`48px` desktop / `64px` `<=1263px`), judul & bio 1 baris, iframe YouTube 16:9 opsional, tombol pil garis putih (`min-h-[56px]`, `rounded-full`, `hover:brightness-90`, subjudul opsional + ikon kanan `32px`), deretan ikon sosial, dan **Bottom Dock Putih Mengambang** (`max-w-[480px]`, `rounded-t-2xl`, `shadow-card`) berisi 3 thumbnail kotak bundle (`BND-001`..`BND-003`) + 1 ubin ikon Home menuju `?view=home`.
- **Bypass Route**: `?view=home`, `#home`, `?product=`, `?bundle=`, `?event=`, atau `?admin=1` langsung membuka Beranda Storefront, modal item terkait, atau modal Login Admin (pintu masuk Admin PWA).

### 1. Header Bertingkat & Overlay Global (`#main-header`)
- **Conditional Slim Flash Sale Strip (`#top-announcement-bar`)**: Latar `#1C1C1C` teks `#FFFFFF`, menampilkan judul promo berjalan dan hitung mundur hanya saat ada kampanye aktif (`CampaignsAndBundles`), dan tersembunyi bersih saat tidak ada promo aktif.
- **Desktop Sticky 2-Row White Header (`#FFFFFF`, hairline border `#E5E5E5`)**:
  - *Baris 1*: Wordmark `ARYASTORE` (terhubung ke `BRAND_NAME`) di posisi tengah; deretan utilitas kanan berisi pemicu Locale Modal (`[ID · IDR ▾]`), ikon Pencarian (`#open-search-btn`), ikon Wishlist beserta lencana angka, ikon Tas Belanja beserta lencana angka, dan ikon Akun/Admin.
  - *Baris 2*: Navigasi utama `Archivo` uppercase (`NEW ARRIVAL`, `BUNDLES & SET`, `COLLECTIONS ▾`, `DISCOUNT`, `SIZE GUIDE`, `TRACK ORDER`). Menu `COLLECTIONS ▾` membuka popover dropdown interaktif (hover, klik, serta keyboard accessible) berisi kategori (`Outerwear`, `Tops`, `Bottoms`, `Footwear`, `Accessories`) dan koleksi (`Best Seller`, `Limited Edition`).
- **Mobile Header (`56px`) & `#mobile-nav-drawer`**: Tombol berlabel `Menu` dan wordmark di sisi kiri; ikon Search, Wishlist, Cart, dan Account di sisi kanan; `#mobile-nav-drawer` memuat akordeon `Collections` yang dapat dilipat serta kontrol pengalih bahasa/valas.
- **Search Overlay (`#search-overlay`)**: Overlay layar penuh lebar dengan kotak input pencarian langsung, tag **Popular Search Terms** yang diturunkan dari kategori/badge katalog nyata, hasil pencarian produk instan, dan strip **Recently Viewed** persisten (`localStorage`).
- **Locale Modal (`#locale-modal`)**: Memilih wilayah pengiriman (*Deliver Region*), bahasa (`ID` / `EN`), dan 8 mata uang (`IDR`, `USD`, `EUR`, `SGD`, `MYR`, `JPY`, `GBP`, `AUD`) dengan tombol `Save`.

### 2. Full-Bleed Hero Campaign Carousel (`#hero-carousel-section`)
- Dirender dinamis dari `HERO_SLIDES_JSON` (fallback ke `HERO_IMAGE_URL` dan `HERO_TITLE` jika JSON kosong).
- Tinggi responsif tanpa jebakan `100vh`: `min-h-[340px] sm:min-h-[500px] lg:min-h-[600px]`.
- Lapisan gradient scrim gelap di belakang teks putih agar rasio kontras tetap minimal 4.5:1 di atas foto apa pun.
- Kontrol navigasi Prev/Next (`>= 44x44px`), indikator titik slide, jeda otomatis saat hover atau fokus keyboard, serta perutean aksi CTA (`tab:all`, `tab:discount`, `tab:bundles`, `category:...`, `modal:size-guide`).

### 3. Tabbed Catalog, 3-State Filter Sidebar & Product Cards (`#katalog-section`)
- **Tab Katalog & Sortir**: Tab `ALL PRODUCTS` | `DISCOUNT` | `BUNDLES` dengan garis bawah aktif `#000000`, bersanding dengan dropdown Sortir 8 opsi di sisi kanan (`featured`, `newest`, `oldest`, `popular`, `price_asc`, `price_desc`, `name_asc`, `name_desc`).
- **Tata Letak Filter 3-Keadaan**:
  - *Mobile (`< 640px`)*: Bilah terpadu `Filter | Sort` yang membuka `#mobile-filter-drawer`, grid katalog 2 kolom.
  - *Tablet (`640px - 1023px`)*: Grid 3 kolom dengan tombol pembuka drawer filter.
  - *Desktop (`>= 1024px`)*: Sidebar filter kiri `240px` berlatar `#F5F5F5` yang dapat dilipat (*collapsible*) bersanding dengan grid 3 atau 4 kolom.
- **Panel Akordeon Filter**: Pencarian kata kunci, Tipe Produk (`All` / `Discount`), Ketersediaan (`All` / `In Stock`), Kategori, Rentang Harga Min/Maks + slider, dan pill ukuran (`XS`-`5XL`), dilengkapi tombol `Apply` dan `Reset`.
- **Paginasi Progresif**: Menampilkan 12 item awal dengan tombol `View More` (`+12` item per klik).
- **Anatomi Kartu Produk (`.shadow-card`, `rounded-lg`)**:
  - Bingkai foto rasio `4/5` berlatar `#F5F5F5` dengan efek **same-item hover detail swap** (menampilkan `hover_image_url` item yang sama jika diunggah, atau crossfade ke close-up detail zoom `1.42x` dari foto aktif beserta micro-label `DETAIL`; ikut terbarukan saat swatch warna diklik).
  - Sudut kanan atas: lencana diskon `%` tajam `0px` (`#1C1C1C`) bila `compare_at_price > base_price`, atau `SOLD OUT` (`#B91C1C`).
  - Sudut kanan bawah bingkai foto: tombol Wishlist hati berarea sentuh `44x44px`.
  - Di bawah foto: titik swatch warna interaktif, pill ukuran cepat dapat diklik (`XS`-`5XL`, `39`-`44`, `S-M`/`L-XL`/`One Size` -> membuka Quick-Buy dengan ukuran terpilih), judul produk ALL-CAPS `Archivo`, harga coret `compare_at_price` (`#737373`) + harga pembanding marketplace opsional + harga aktif (`#525252`), serta baris tombol aksi: tombol outlined `Beli` / `Buy` (`rounded-xl`, `min-h-[44px]`) berdampingan dengan ikon tombol **Tanya CS via WhatsApp** `44x44px`.
- **Active Filter Chips (`#active-filter-pills`)**: Bilah tag filter aktif dapat dilepas 1-klik di atas grid produk.
- **Showoff Kolaborasi Event (`#collab-events-section` & `#collab-event-modal`)**: Seksi editorial asimetris 12 kolom antara Katalog dan Trust Bar lengkap dengan strip arsip acara dan modal lookbook yang terdaftar di `MODAL_ESC_REGISTRY` LIFO.

### 4. Quick-Buy, PDP Terpadu, Added-to-Cart, Cart Drawer, FAB & Footer
- **Quick-Buy Modal (`#quick-buy-modal`)**: Header produk dapat diklik untuk membuka PDP penuh, swatch warna dengan ganti foto langsung, pill ukuran `XS`-`5XL`, stepper kuantitas berbasis stok riil, dan tombol `#5E5D5D` `Add to Cart`.
- **Product Detail Modal (`#product-detail-modal`)**: Penampil utama rasio 4:5 dilengkapi **auto-zoom mengikuti kursor (`2.25x`)** saat mouse hover (+ tap-to-zoom di perangkat sentuh), panah galeri `<`/`>` (`ArrowLeft`/`ArrowRight`) & deretan thumbnail, lencana `Tersedia` / `In Stock` atau `Stok Habis` / `Sold Out`, judul ALL-CAPS, harga coret + harga aktif + tombol Wishlist, blok **Spesifikasi Material & Detail** (`<dl>` 2 kolom), blok berbatas kiri gelap **"PERHATIKAN SEBELUM ORDER :"** (diambil dinamis dari `ORDER_NOTICE_TEXT`/`_EN`), pemilih warna & ukuran + tautan `Panduan Ukuran` (termasuk tab Alas Kaki EU 38-46) + **Fit Finder** interaktif, stepper kuantitas terkunci stok, dua tombol bertumpuk `Add to Cart` dan `Buy It Now`, tombol terpisah **Tanya CS via WhatsApp** (dengan popover pilihan agen CS jika >1 CS aktif), **Delivery Estimator Box** (dapat dilipat di mobile), QR/Barcode (dapat dilipat di mobile), tautan Marketplace resmi, karusel rekomendasi, strip **Baru Saja Dilihat**, serta **Sticky Mobile Buy Bar**.
- **Added-to-Cart Confirmation Modal (`#added-to-cart-modal`)**: Muncul saat `Add to Cart` ditekan; menampilkan pratinjau item, penghematan harga, jumlah total tas, serta tombol `Lihat Tas Belanja` / `View Cart` dan `Beli Sekarang` / `Buy It Now`.
- **Monochrome Cart Drawer (`#cart-drawer`)**: Lencana hemat garis putus-putus, chip **1-klik kode promo aktif** (`#cart-available-coupons` dari `getPublicCoupons()`, mendukung `BOGO`, `CHANNEL_EXCLUSIVE`, `SOCIAL_FOLLOW` dengan input handle sosial media, dan `FREE_SHIPPING`), formulir alamat lengkap **38 Provinsi Indonesia** (domestik) / wilayah internasional dengan progresif mobile step, opsi **Pengiriman Jastip** dengan rincian tarif + 3 mode pembayaran (`FULL_PREPAID`, `DP_50`, `SPLIT_RUNNER`) + catatan perjalanan, tombol `Move to wishlist`, `Hapus`, stepper pill kuantitas, bilah total menempel `#F5F5F5`, serta modal/banner konfirmasi **WhatsApp Anti-Popup-Blocker** (tombol `<a>` langsung ke `wa.me` + salin invoice).
- **Floating Action Buttons (`#quick-account-fab` & `#floating-wa-cs-btn`)**: `#quick-account-fab` (`44x44px`, pojok kiri bawah, `#1C1C1C`, `rounded-xl`) untuk `#order-tracker-modal` dan `#floating-wa-cs-btn` (pojok kanan bawah, `min-h-[44px]`, `rounded-xl`) untuk Tanya CS di Beranda; keduanya otomatis bergeser naik di atas `#cookie-consent-banner` ketika banner cookie terlihat.
- **4-Column Dark Footer (`#1C1C1C`)**:
  - *Kolom 1*: Wordmark `ARYASTORE`, tautan halus `Bio Links` (`/`), deskripsi atelier (`FOOTER_ABOUT_TEXT`), dan alamat studio (`ATELIER_ADDRESS`).
  - *Kolom 2*: Tautan `Terms & Conditions` (`terms`, `privacy`, `shipping`, `refund`) yang membuka `#policy-modal` berisi kebijakan dwibahasa dinamis.
  - *Kolom 3*: Lencana metode pembayaran monokrom dan tautan Marketplace resmi.
  - *Kolom 4*: Ikon media sosial bulat putih, kartu QR Website dengan unduh PNG, tombol `Cookie Settings`, serta hak cipta `&copy; 2026 sigitadi.id`.
- **Dual QR + Code128 Hangtag (`@media print`)**: Dipertahankan utuh ukuran `50mm x 90mm` dengan kelas cetak terisolasi `body.printing-hangtag`, `body.printing-kpi-report`, dan `body.printing-infographic` agar cetak tidak pernah menghasilkan halaman kosong.

### 5. Konsol Admin RBAC 12-Tab Terpadu, Multi-Akun & Admin PWA (Monochrome Gallery)
Seluruh `#admin-view` dan jendela modal admin (`#admin-product-modal`, `#admin-variant-modal`, `#admin-bundle-modal`, `#admin-collab-modal`, `#admin-shipping-modal`, `#admin-kpi-export-modal`, `#hangtag-modal`) diselaraskan dengan token `#FFFFFF`, `#F5F5F5`, `#1C1C1C`, `#E5E5E5`, `Archivo`, dan `Plus Jakarta Sans`:
- **Admin PWA & Keamanan Login (`#admin-login-modal`)**: Tombol `Install Aplikasi Admin` (`beforeinstallprompt` + panduan iOS Safari) tampil eksklusif di header `#admin-view` dan `#admin-login-modal`. Daftar bocoran PIN publik ditiadakan dari `#admin-login-modal`.
- **Tab 1 (`#admin-panel-overview`)**: KPI & grafik SVG Provinsi (menghapus duplikasi funnel yang dipusatkan di Tab 9), serta tombol `Unduh Laporan KPI` -> `#admin-kpi-export-modal` **khusus Super Admin ONLY** (6 format: XLSX/SheetJS dengan fallback SpreadsheetML `.xls`, CSV, Google Sheets, MD, PDF, JSON).
- **Tab 2 (`#admin-product-modal`)**: Input `Harga Coret / Asli (IDR)`, `Harga Pembanding Marketplace`, pengunggah **Foto Hover / Sudut Kedua**, bidang **Spesifikasi Material**, serta editor **OG Title / Desc / Image + Live Share Preview Card**.
- **Tab 5 (`#admin-panel-coupons`)**: Mendukung konfigurasi aturan promo `PERCENT`, `FIXED`, `BOGO`, `CHANNEL_EXCLUSIVE`, `SOCIAL_FOLLOW`, dan `FREE_SHIPPING`.
- **Tab 7 (`#admin-panel-bundles`)**: Manajemen Flash Sale, 3+ Paket Bundle, serta **Collaboration Events CRUD (`#admin-collab-modal`)** beserta unggah galeri ke Google Drive.
- **Tab 8 (`#admin-panel-content`)**: Hero Carousel Slide Manager (`HERO_SLIDES_JSON`), bidang Hero fallback lama terlipat rapi di dalam `<details>`, template `WA_CS_*`, `ORDER_NOTICE_TEXT`, dan Trust Bar.
- **Tab 9 (`#admin-panel-analytics`)**: Tabel peringkat **Geographical Province Analytics** (38 provinsi), corong konversi 4 tahap, dan atribusi UTM.
- **Tab 11 (`#admin-panel-settings`, Super Admin ONLY)**: Editor **Multi-Akun Store Manager & Customer Service** (Super Admin terkunci 1 akun, validasi PIN unik), **Linktree Bio-Link Manager**, **Jastip Config Editor**, **Main OG Preview Editor + Live Card Simulator**, serta form terstruktur Marketplace/Social.
- **Tab 12 (`#admin-panel-infographics`)**: Terbuka untuk **semua 3 peran** dengan cakupan tampilan ketat sesuai peran (`?scope=cs`, `?scope=manager`, `?scope=all`).

---

## BAGIAN D: CHECKLIST KEPATUHAN DELIVERY GATE (ANTISLOP AUDIT v3.2)

- [x] **Blok 1 (Eliminasi AI Slop Klise)**:
  - Bebas 100% dari tanda pisah panjang (*em dash* / U+2014) di seluruh teks antarmuka, deskripsi produk, kebijakan, dan dokumentasi.
  - Bebas dari testimoni palsu, statistik buatan, tombol mati, atau placeholder `// TODO`.
  - Bebas dari gradasi neon biru-ungu atau dekorasi emoji berlebihan pada tombol.
- [x] **Blok 2 (Uji Tujuan Visual / Purpose-Gated Styles)**:
  - Warna `#5E5D5D` hanya untuk tombol aksi konversi utama (`Buy It Now`, `Add to Cart` Quick-Buy, aksi primer), `#B91C1C` hanya untuk `SOLD OUT` atau bahaya, `#1C1C1C` hanya untuk struktur kontras tinggi dan lencana diskon tajam `0px`.
  - Lapisan scrim gelap pada carousel hero menjaga keterbacaan teks putih minimal 4.5:1 di segala foto.
- [x] **Blok 3 (Kesesuaian Dial)**:
  - **ENERGY 2**: Estetika galeri monokrom yang tegas, tenang, dan berpusat pada fotografi produk.
  - **RHYTHM 2**: Spasi kelipatan 8px teratur pada sidebar filter, grid katalog, kartu bundle, dan tabel admin.
  - **MOTION 2**: Hover lift `-3px`, second-image hover crossfade, zoom `105%`, scroll reveal via `IntersectionObserver`, pop lencana keranjang/wishlist, slide drawer, serta patuh pada `prefers-reduced-motion`.
- [x] **Blok 4 (Standar Keahlian Kriya / Craftsmanship Locks)**:
  - Seluruh kombinasi warna lolos audit WCAG AA (minimal 4.5:1 teks normal, termasuk `#737373` pada `#FFFFFF` sebesar 4.74:1 dan `#525252` pada `#FFFFFF` sebesar 7.81:1).
  - Global `MODAL_ESC_REGISTRY` LIFO mencakup seluruh modal dan drawer termasuk `#collab-event-modal`, `#admin-collab-modal`, dan `#admin-kpi-export-modal` dengan `document.activeElement.blur()`.
  - Target sentuh mobile minimal 44x44px dan input mobile `16px` bebas auto-zoom iOS Safari.
  - Nomor invoice, SKU, dan resi menggunakan `tabular-nums` tanpa terpotong elipsis.
