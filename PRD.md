# Product Requirements Document (PRD): AryaStore E-Commerce Engine

> **Spesifikasi Resmi Platform Global Fashion & Apparel E-Commerce Terpadu (Linktree, Storefront & RBAC Admin Console PWA)**  
> Versi Dokumen: **v3.2.0 (Linktree Dual-View Routing, Floating & Product WA CS, Jastip 3-Payment & 38-Province Checkout, Collab Events, Future Promos, Multi-Account RBAC, Province KPI & 6-Format Export, Admin PWA, SEO/GEO/llms.txt & Dynamic OG)**  
> Arsitektur Target: **Serverless Google Apps Script + Google Sheets Database**  
> Standar Kepatuhan: **RetroBOT Core v3.2 & antislop Filter**

---

## ZONA ATAS: SPESIFIKASI KEBUTUHAN PRODUK (BLUEPRINT v3.2)

### 1. Identitas & Ruang Lingkup Produk

#### 1.1 Profil Sistem & Brand

- **Nama Resmi Brand / Toko**: **AryaStore** (Modern Minimalist Fashion & Curated Apparel).
- **Domain Publikasi / Basis URL**: `https://sisigitadi.github.io/AryaStore/`
- **Identitas Visual v3.2**: **Monochrome Gallery** bergaya streetwear kontemporer (`#FFFFFF` kanvas galeri, `#F5F5F5` permukaan lembut, `#1C1C1C` footer/strip gelap/lencana tajam, `#5E5D5D` CTA primer, `Archivo` + `Plus Jakarta Sans`, Dials `ENERGY 2 / RHYTHM 2 / MOTION 2`) dipadukan dengan halaman gerbang **Linktree (`#linktree-view` pada `/`)** berlatar matte `#333333` dan identitas `logo.svg`/`favicon.svg` monokrom murni.
- **Tujuan Utama**: Menyediakan platform e-commerce fashion kurasi tingkat global dengan gerbang tautan bio (`/`), etalase toko Monochrome Gallery (`?view=home`), konsultasi WhatsApp CS mengambang & per produk, pengiriman kurir & **Jastip (3 metode pembayaran)** berbasis **38 provinsi Indonesia**, etalase **Kolaborasi Event**, mesin promo masa depan (**BOGO**, **Channel Exclusive**, **Social Follow**, **Free Shipping**), generator hangtag barcode, **Admin PWA**, SEO/GEO/`llms.txt` & injeksi OpenGraph server-side (`doGet(e)`), serta konsol operasional internal **12 tab berbasis multi-akun RBAC**.
- **Dukungan Bahasa Ganda (Bilingual i18n)**: Antarmuka mendukung penuh **Bahasa Indonesia (ID)** dan **Bahasa Inggris (EN)** yang dapat dialihkan secara instan melalui `#locale-modal` di header desktop maupun kontrol bahasa di `#mobile-nav-drawer`.

#### 1.2 Target Pengguna & Matriks Hak Akses (RBAC Berbasis PIN)

Sistem melayani dua segmen pengguna secara terpisah:

1. **Pelanggan Publik Global (Storefront Shoppers)**:
   - Menjelajahi katalog busana melalui Tab Katalog (`SEMUA PRODUK / ALL PRODUCTS` | `DISKON / DISCOUNT` | `PAKET / BUNDLES`), 8 opsi pengurutan (*Sort*), filter multi-atribut dengan chip filter aktif yang dapat dihapus cepat (`#active-filter-pills`), serta pill ukuran lengkap (`XS` hingga `5XL`, sepatu `EU 39`-`44`, aksesoris `S-M`/`L-XL`/`One Size`).
   - Melihat detail bahan pada saat hover kartu (foto sudut kedua item yang sama atau crop close-up `DETAIL`), mengganti warna via swatch, dan langsung menekan chip ukuran pada kartu untuk membuka Quick-Buy pada ukuran terpilih.
   - Menggunakan modal detail produk (`#product-detail-modal`) dengan **Auto-Zoom mengikuti kursor** (`scale(2.25)`), navigasi galeri `<`/`>` (`ArrowLeft`/`ArrowRight`), tabel **Spesifikasi Material & Detail**, daftar **"PERHATIKAN SEBELUM ORDER :"**, serta **Fit Finder** rekomendasi ukuran otomatis.
   - Mengklaim kode promo aktif via chip **1-klik** (`#cart-available-coupons`) di dalam laci keranjang, menghitung estimasi ongkir hibrida, melacak status pesanan via `#order-tracker-modal` / `#quick-account-fab`, dan menggunakan tab panduan ukuran terstruktur termasuk **Alas Kaki (EU 38-46)**.
2. **Tim Operasional Internal (Multi-Account RBAC Berbasis PIN)**:
   Autentikasi panel admin diamankan dengan PIN numerik unik (tanpa bocoran daftar PIN di `#admin-login-modal`) yang divalidasi di server (`STAFF_ACCOUNTS_JSON` + `PIN_SUPER_ADMIN`) dengan pencatatan nama operator terdaftar serta penguncian otomatis 30 menit tanpa aktivitas:
   - **Super Admin (Terkunci 1 Akun Utama, `PIN_SUPER_ADMIN`)**: Akses penuh seluruh 12 tab konsol termasuk multi-akun Store Manager & Customer Service, Linktree Bio-Link Manager, konfigurasi Jastip & OG utama, ekspor laporan KPI 6 format (`#admin-kpi-export-modal` & `exportDashboardToGoogleSheet`), Log Audit, Pengaturan API/Piksel/CSV, dan Tab 12 Pedoman lengkap (`?scope=all`).
   - **Store Manager (Multi-Akun di `STAFF_ACCOUNTS_JSON`)**: Akses operasional katalog, `compare_at_price`, harga pembanding marketplace & OG per produk, stok SKU, hangtag, pesanan & Jastip & resi, retur, kupon masa depan, Flash Sale/Bundle/Collab Events, CMS konten & template WA CS, analitik 38 provinsi/Funnel/UTM, serta Tab 12 Pedoman (`?scope=manager`, mencakup CS+SM). Data PII pelanggan individual dan pengaturan sensitif disanitasi/tersembunyi.
   - **Customer Service (Multi-Akun di `STAFF_ACCOUNTS_JSON` + Nomor WhatsApp Masing-Masing)**: Akses layanan purna jual (Ringkasan KPI tanpa angka omzet/finansial, Manajemen Pesanan & Verifikasi Bukti Transfer & Input Resi tanpa hak batal/ongkir manual, Antrean Retur, Direktori Pelanggan, serta Tab 12 Pedoman khusus CS `?scope=cs`). Nomor WhatsApp aktif CS tampil otomatis pada panel Tanya CS inline di dalam Modal Produk/Quick-Buy serta dialog konsultasi CS Halaman Utama.

---

### 2. Pilar Fitur Utama v2.0 - v3.0 & Strategi Storefront-Admin Terpadu

Platform mempertahankan 100% kapabilitas global v2.4.0 dan memperluasnya ke pengalaman galeri monokrom v3.0:

#### 2.1 Fitur 1: Multi-Currency (IDR, USD, SGD, MYR, EUR, AUD, GBP, JPY) & Locale Modal

- Mendukung 8 mata uang dunia dengan nilai tukar yang disinkronkan melalui `CURRENCY_RATES_JSON` di lembar kerja `Settings`.
- Pengaturan wilayah, bahasa, dan valuta terpusat pada `#locale-modal` (dipicu dari tombol `[ID · IDR ▾]` di header desktop maupun kontrol di `#mobile-nav-drawer`).
- Konversi harga berjalan instan di sisi peramban tanpa muat ulang halaman, mencakup harga aktif, `compare_at_price` coret, estimasi hemat keranjang, kartu bundling, dan formulir admin/hangtag.

#### 2.2 Fitur 2: Storefront Dwibahasa Penuh (ID & EN Bilingual i18n)

- Kamus terjemahan lokal (*client-side i18n dictionary*) mencakup seluruh elemen antarmuka v3.0: navigasi 2 baris, label filter 3-keadaan, pesan diskon, tombol `Buy` / `Buy It Now`, kebijakan toko di `#policy-modal`, form checkout, dan status pengiriman.
- Data produk memuat `name_en` dan `description_en`, sedangkan setiap slide Hero Carousel memuat `title`/`title_en`, `subtitle`/`subtitle_en`, dan `cta_label`/`cta_label_en`.
- Preferensi bahasa tersimpan di `localStorage` dan dapat ditentukan via parameter URL (`?lang=en`).

#### 2.3 Fitur 3: Mesin Ekspedisi Hibrida & Embedded Delivery Estimator

Platform mengintegrasikan arsitektur pengiriman hibrida multi-penyedia yang tangguh:
- **4 Mode Penyedia Ekspedisi (`SHIPPING_PROVIDER`)**:
  1. `AUTO`: Memprioritaskan tarif kurir live (RajaOngkir Komerce v2 atau Biteship v1) dengan fallback otomatis (*fail-safe zero downtime*) ke Matriks Zona.
  2. `RAJAONGKIR`: API Komerce RajaOngkir v2 (domestik & internasional).
  3. `BITESHIP`: API Biteship v1.
  4. `MATRIX`: Mode tarif zona dan berat lokal (`SHIPPING_RATES_JSON`) tanpa API key eksternal.
- **Tiga Endpoint Backend Pengiriman**: `searchShippingDestination(query, type)`, `calculateLiveShippingRates(destination, weightGram, items)`, dan `testShippingProvider(provider, apiKey, originId)`.
- **Embedded Delivery Estimator Box di PDP**: Pembeli dapat menghitung perkiraan ongkir langsung di dalam `#product-detail-modal` berdasarkan bobot produk (`weight_gram`) sebelum menambahkan item ke tas belanja.
- **Bilah Progres Bebas Ongkir**: Memantau progres menuju ambang gratis ongkir domestik (`FREE_SHIPPING_THRESHOLD_IDR`, default Rp 1.500.000).
- **Editor Matriks Tarif Langsung di Admin**: Formatted JSON editor di Admin Settings (Tab 11).

#### 2.4 Fitur 4: Integrasi Marketplace Eksternal, Tautan Sosial & Footer 4 Kolom

- Setiap artikel produk menyimpan tautan khusus ke Shopee, Tokopedia, dan TikTok Shop di kolom `marketplace_links_json` dengan fallback ke tautan toko utama.
- **Footer 4-Kolom Gelap (`#1C1C1C`)**:
  - Kolom 1: Wordmark `ARYASTORE`, deskripsi atelier dinamis, dan alamat studio.
  - Kolom 2: Tautan Kebijakan (`Terms & Conditions`, `Privacy Policy`, `Shipping Policy`, `Refund Policy`) yang membuka `#policy-modal` berisikan konten dwibahasa yang menginterpolasi `BRAND_NAME`, `ATELIER_ADDRESS`, `CUSTOMER_CARE_EMAIL`, `CUSTOMER_CARE_HOURS`, dan `FREE_SHIPPING_THRESHOLD_IDR`.
  - Kolom 3: Lencana Metode Pembayaran monokrom dan tautan Marketplace resmi.
  - Kolom 4: Ikon media sosial bulat putih, kartu QR Website dengan fitur unduh PNG, tombol `Cookie Settings`, serta tautan hak cipta `&copy; 2026 sigitadi.id`.

#### 2.5 Fitur 5: Generator Barcode Ganda (2D QR + 1D Code128) & Hangtag Siap Cetak

- **Barcode Code128 1D** dan **Kode QR 2D** untuk deep-link produk (`?product=PRD-XXX`).
- **Layout Hangtag Standar Industri (`@media print`)**: Kartu 50mm x 90mm memuat logo brand, nama produk, SKU, warna, ukuran, harga resmi, serta QR code dan barcode Code128.

#### 2.6 Fitur 6: SEO Teknis & Router Deep-Link

- Parameter URL `?product=PRD-001&lang=en&cur=USD` secara otomatis menerapkan bahasa, mata uang, dan membuka `#product-detail-modal` produk bersangkutan.
- **Aset SEO, GEO & AI Search (`robots.txt`, `llms.txt`, `sitemap.xml`, `og-image.jpg`)**:
  - `robots.txt` mengizinkan perayap mesin pencari dan AI search (`Googlebot`, `Bingbot`, `Google-Extended`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Applebot-Extended`).
  - `llms.txt` di root mengikuti standar `llmstxt.org` (ringkasan toko, rute `/` vs `?view=home`, 5 kategori, ukuran `XS`-`5XL` / `EU 39`-`44`, pengiriman Domestik/Internasional/Jastip, garansi tukar 3 hari, tautan produk & bundle).
  - `sitemap.xml` memuat 25 URL (`/`, `?view=home`, `llms.txt`, `BND-001`..`BND-003`, `PRD-001`..`PRD-019`).
  - **Dynamic & Server-Side OG Injection**: `doGet(e)` menyuntikkan tag `og:*` & `twitter:*` berdasarkan `PRODUCT_OG_OVERRIDES_JSON` atau `OG_*` dari `Settings`, diperkuat `updateDynamicOgAndSeoTags()` dan Rich Schema.org JSON-LD `@graph` (`Organization`, `OnlineStore`, `WebSite`, `ItemList`, `Event`, `Product`) di sisi klien.

#### 2.7 Fitur 7: Piksel Iklan Multi-Platform, Consent Mode v2 & Add-On Pemasaran

- Integrasi GA4, Google Ads Conversion & Remarketing, GTM, Meta Pixel, dan TikTok Pixel dengan Google Consent Mode v2 (status default `denied`).
- **Atribusi UTM & Jejak Klik Iklan**: Menangkap `utm_source`, `utm_medium`, `utm_campaign`, `gclid`, `fbclid`, dan `ttclid`.
- **Ekspor Feed Katalog CSV**: Ekspor 19+ produk ke format Google Merchant Center, Meta Product Catalog, dan TikTok Catalog.
- **Panel Diagnostik Piksel Langsung**: Menampilkan status keterhubungan piksel dan 10 log event terkini di Konsol Admin.

#### 2.8 Penyimpanan Media Google Drive (Produk, Galeri Warna, Bundle, Hero & Bukti Bayar)

- `uploadProductImage`: Unggah foto produk dan galeri varian warna terkompresi (maksimal lebar 1200px) ke folder `DRIVE_PRODUCTS_FOLDER_NAME` dengan URL CDN langsung `https://lh3.googleusercontent.com/d/<ID>=w1000` dan fallback thumbnail. Mendukung **live color swapping** pada kartu katalog, modal detail produk, dan keranjang belanja.
- `uploadBundleImage`: Unggah foto sampul paket promo & bundling dari Tab 7 ke Google Drive publik.
- `uploadHeroImage(base64Data, mimeType, fileName, role, skipOverwriteMain)`: Unggah foto lookbook utama (`skipOverwriteMain=false`) maupun foto per slide Hero Carousel pada Tab 8 (`skipOverwriteMain=true`) tanpa menimpa `HERO_IMAGE_URL`.
- Bukti pembayaran transfer pelanggan diunggah dari `#order-tracker-modal` ke folder `DRIVE_FOLDER_NAME`.

#### 2.9 Fitur Baru v3.0: Storefront Monochrome Gallery, Hero Carousel CMS & Compare-At Discount Engine

1. **Header Bertingkat Sticky & Search Overlay**:
   - Strip pengumuman Flash Sale kondisional (`#top-announcement-bar`, `#1C1C1C`) muncul hanya saat terdapat kampanye aktif dan tersembunyi bersih saat tidak ada promo.
   - Header desktop 2 baris solid `#FFFFFF` menempel rapi (`sticky top-0`): Baris 1 memuat wordmark terpusat `ARYASTORE` dan utilitas kanan (`[ID · IDR ▾]`, Search, Wishlist, Cart, Account/Admin); Baris 2 memuat `NEW ARRIVAL`, `BUNDLES & SET`, `COLLECTIONS ▾` (dropdown popover interaktif), `DISCOUNT`, `SIZE GUIDE`, dan `TRACK ORDER`.
   - Header mobile `56px` dengan tombol berlabel `Menu` membuka `#mobile-nav-drawer` (akordeon Collections & pengaturan Locale).
   - `#search-overlay`: Input pencarian langsung, **Popular Search Terms** dari kategori/badge katalog nyata, hasil pencarian instan, dan strip **Recently Viewed** persisten (`localStorage`).
2. **Full-Bleed Hero Campaign Carousel (`HERO_SLIDES_JSON`)**:
   - Dikelola penuh dari **Admin Tab 8 (Konten & Tampilan CMS)** melalui *Hero Campaign Carousel Manager* (tambah, hapus, ubah urutan, aktif/nonaktifkan slide, teks dwibahasa, aksi routing CTA `tab:all` / `tab:discount` / `tab:bundles` / `category:...` / `modal:size-guide`, serta unggah gambar per slide ke Google Drive).
   - Menyimpan konfigurasi JSON array ke kunci `HERO_SLIDES_JSON` di lembar kerja `Settings` dan langsung memanggil `renderHeroCarousel()` di sisi klien.
3. **Mesin Harga Diskon (`compare_at_price`) & Katalog Bertab**:
   - Penambahan kolom ke-14 pada `Products` (`compare_at_price`, indeks `13`) secara aman (*rightmost-append*).
   - Backend menghitung `discount_percent = Math.round(((compareAtPrice - basePrice) / compareAtPrice) * 100)` saat `compareAtPrice > basePrice`, dan mendukung filter `onlyDiscount`, `inStockOnly`, `minPrice`, serta 8 mode sortir (`featured`, `newest`, `oldest`, `popular`, `price_asc`, `price_desc`, `name_asc`, `name_desc`).
   - Tab Katalog `ALL PRODUCTS` | `DISCOUNT` | `BUNDLES`, paginasi progresif `View More` (12 + 12 item), serta kartu produk 4/5 dengan **second-image hover crossfade** dan lencana `%` bersudut tajam `0px`.
   - Sinkronisasi instan dengan **Admin Tab 2 (`#admin-product-modal`)** yang menyediakan input `#prod-form-compare-price` dengan pratinjau persentase diskon langsung.
4. **Alur Konversi Cepat (`#quick-buy-modal`, `#added-to-cart-modal`, Upgraded PDP, Monochrome `#cart-drawer`, `#quick-account-fab`)**:
   - Klik `Buy` pada kartu membuka `#quick-buy-modal`; klik `Add to Cart` memunculkan `#added-to-cart-modal` dengan opsi `View Cart` atau `Buy It Now`.
   - PDP menghadirkan galeri thumbnail, lencana `In Stock`, `Add to Cart` + `Buy It Now`, *Embedded Delivery Estimator Box*, karusel *You Might Also Like*, dan strip *Recently Viewed*.
   - `#cart-drawer` menampilkan lencana penghematan, tombol `Move to wishlist`, serta bilah total menempel `#F5F5F5`.
   - `#quick-account-fab` di pojok kiri bawah memberi akses 1-ketukan ke `#order-tracker-modal` (dengan pintasan ke Retur & Admin Console).
5. **Pilar Baru v3.2: Linktree Dual-View, WhatsApp CS, Jastip 38 Provinsi, Collab Events, Future Promos, Admin PWA & KPI Export**:
   - **Dual-View Routing (`/`, `?view=home`, `?admin=1`)**: Root `/` menampilkan `#linktree-view` (latar `#333333`, foto profil bulat, bio, YouTube opsional, pil tautan garis putih, ikon sosial, dan bottom dock putih berisi 3 thumbnail bundle `BND-001`..`BND-003` + tombol Home). Parameter `?view=home`, `#home`, `?product=`, `?bundle=`, `?event=`, `?admin=1` langsung menuju tampilan terkait; tautan halus `Bio Links` tersedia di footer/navigasi Home.
   - **Floating Home & Inline Product WhatsApp CS**: `#floating-wa-cs-btn` (otomatis bergeser naik di atas `#cookie-consent-banner` bersama `#quick-account-fab`) melayani konsultasi toko via `#wa-cs-dispatch-modal`; sementara tombol Tanya CS per produk di Kartu Produk, PDP, serta Quick-Buy menampilkan panel inline langsung di dalam Modal Produk (`#pdp-wa-cs-inline-panel` & `#qb-wa-cs-inline-panel`) dengan live variant template dan daftar agen CS aktif (`CS_WHATSAPP_CONTACTS`).
   - **Jastip Shipping & Alamat 38 Provinsi**: Formulir alamat baku **38 Provinsi Indonesia** (domestik) / wilayah internasional yang memetakan provinsi ke zona ongkir; layanan **Jastip** (`JASTIP_CONFIG_JSON`) dengan rincian biaya transparan dan 3 mode pembayaran (`FULL_PREPAID`, `DP_50`, `SPLIT_RUNNER`); serta modal konfirmasi checkout anti-popup-blocker.
   - **Showoff Kolaborasi Event (`#collab-events-section` & `#collab-event-modal`)**: Seksi editorial 12 kolom + arsip acara yang dikelola via CRUD & Drive upload di Admin Tab 7.
   - **Future Promo Rules Engine (`Coupons.rules_json`)**: Mendukung `PERCENT`, `FIXED`, `BOGO`, `CHANNEL_EXCLUSIVE` (Linktree/Web lebih hemat dibanding harga pembanding marketplace), `SOCIAL_FOLLOW` (input handle akun pembeli di keranjang), dan `FREE_SHIPPING`, dengan validasi penuh di sisi server saat `createOrder`.
   - **Admin PWA & Ekspor KPI 6 Format**: `admin-manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, tombol `Install Aplikasi Admin` eksklusif di header `#admin-view` dan `#admin-login-modal`; analitik **38 Provinsi** (`province_analytics`) di Tab 1 & Tab 9; serta `#admin-kpi-export-modal` **khusus Super Admin** (6 format: XLSX/SpreadsheetML `.xls`, CSV, Google Sheets via `exportDashboardToGoogleSheet`, Markdown, PDF cetak terisolasi `body.printing-kpi-report`, JSON).

---

### 3. Arsitektur Data & Struktur Lembar Kerja (Google Sheets v3.2)

Seluruh data transaksi dan katalog disimpan dalam satu Google Spreadsheet dengan **10 tab lembar kerja mandiri tanpa karakter garis bawah (*underscore*)**:

```
Google Spreadsheet (AryaStore Database Engine)
 ├── Products               # 16 Kolom (0..15): Termasuk compare_at_price (13), material_specs_json (14), hover_image_url (15)
 ├── ProductVariants        # 7 Kolom (0..6): Matriks SKU, varian warna, ukuran XS-5XL / EU 39-44, stok & foto
 ├── CampaignsAndBundles    # 8 Kolom (0..7): Flash sale timer & 3 paket bundling pakaian (BND-001..BND-003)
 ├── Orders                 # 24 Kolom (0..23): Transaksi global, UTM, resi pengiriman, customer_province (22), customer_address_json (23)
 ├── Customers              # 7 Kolom (0..6): Buku kontak pelanggan & akumulasi belanja
 ├── Coupons                # 7 Kolom (0..6): Kode promo & rules_json (6) untuk BOGO, Channel Exclusive, Social Follow, Free Shipping
 ├── Returns                # 7 Kolom (0..6): Pengajuan tukar ukuran / refund & keputusan admin
 ├── AuditLogs              # 4 Kolom (0..3): Jejak audit aktivitas operator internal
 ├── EventLogs              # 3 Kolom (0..2): Telemetri corong konversi & analitik pengunjung
 └── Settings               # 3 Kolom (0..2): Konfigurasi sistem, Linktree, Collab Events, Jastip, Multi-Account Staff, OG & Piksel
```

#### 3.1 Pemetaan Kolom Berbasis Indeks Nol (Zero-Based Index Mapping v3.2)

1. **`Products`** (Katalog Busana Utama, 16 Kolom `0..15`)
   - Indeks 0..13: `id`, `name`, `category`, `base_price`, `badge`, `description`, `image_url`, `created_at`, `name_en`, `description_en`, `weight_gram`, `marketplace_links_json`, `color_images_json`, `compare_at_price`.
   - Indeks 14: `material_specs_json` (String JSON rincian bahan, gramasi, fit, perawatan, dan rentang ukuran dwibahasa).
   - Indeks 15: `hover_image_url` (String URL foto detail kedua item yang sama).

2. **`ProductVariants`** (Matriks SKU, Warna, Ukuran, Stok & Foto Varian, 7 Kolom `0..6`)
   - Indeks 0: `variant_id` (`VAR-0001`), Indeks 1: `product_id`, Indeks 2: `sku`, Indeks 3: `color`, Indeks 4: `size` (`XS` s.d. `5XL`, `39`..`44`, `S-M`/`L-XL`/`One Size`), Indeks 5: `stock`, Indeks 6: `image_url`.

3. **`Orders`** (Transaksi, Pengiriman Global, Jastip & Alamat 38 Provinsi, 24 Kolom `0..23`)
   - Indeks 0..17: `invoice_no`, `created_at`, `customer_id`, `customer_name`, `whatsapp_no`, `items_json`, `subtotal`, `coupon_code`, `coupon_discount`, `shipping_method`, `shipping_cost`, `grand_total`, `payment_proof_url`, `status`, `shipping_zone`, `currency_code`, `exchange_rate`, `utm_source`.
   - Indeks 18..21: `tracking_number`, `shipping_status`, `shipped_at`, `shipping_notes`.
   - **Indeks 22 (Baru v3.2)**: `customer_province` (String nama provinsi baku dari 38 Provinsi Indonesia / wilayah tujuan).
   - **Indeks 23 (Baru v3.2)**: `customer_address_json` (String JSON rincian alamat lengkap: `country`, `province`, `city`, `district`, `postal_code`, `street`, `notes`, serta metadata mode bayar Jastip bila dipilih).

4. **`Coupons`** (Kupon & Mesin Promo Masa Depan, 7 Kolom `0..6`)
   - Indeks 0..5: `code`, `discount_type`, `discount_value`, `min_spend`, `description`, `is_active`.
   - **Indeks 6 (Baru v3.2)**: `rules_json` (String JSON aturan terstruktur untuk `BOGO`, `CHANNEL_EXCLUSIVE`, `SOCIAL_FOLLOW`, `FREE_SHIPPING`, `PERCENT`, dan `FIXED`).

---

## ZONA BAWAH: MASTER CONTEXT & LOGIKA SISTEM TERKINI (LIVING CONTEXT v3.2)

### 1. Status Arsitektur Aktif

- **Runtime Target**: Google Apps Script Web App (Serverless V8 Engine) + GitHub Pages Static Hosting + Admin PWA Service Worker (`sw.js`).
- **Database Engine**: Google Sheets Database (10 Tab Mandiri tanpa underscore).
- **Frontend Architecture**: Dual-View Single Page Application di dalam `index.html` (Linktree `/` + Monochrome Storefront `?view=home` + RBAC Admin Console 12 Tab; Tailwind CSS CDN, Vanilla JS modular, SheetJS `xlsx.full.min.js` + fallback SpreadsheetML `.xls`, Lucide SVG, Code128 SVG, QRCode.js, SVG Charts).
- **Status Integrasi**:
  - Sinkronisasi skema aman (safe rightmost-append) aktif untuk 16 kolom `Products`, 24 kolom `Orders`, dan 7 kolom `Coupons` tanpa pernah menghapus data lama.
  - `getPublicConfig()` menyertakan whitelist v3.2 (`HERO_SLIDES_JSON`, `ORDER_NOTICE_TEXT`, `LINKS_PAGE_CONFIG_JSON`, `WA_CS_*`, `COLLAB_EVENTS_JSON`, `JASTIP_CONFIG_JSON`, `OG_*`, `PRODUCT_OG_OVERRIDES_JSON`, serta array tersanitasi `CS_WHATSAPP_CONTACTS`) dan tetap menyaring `PIN_*`, `STAFF_ACCOUNTS_JSON`, API key kurir, dan nama folder Drive.

### 2. Matriks 19 Produk Busana Terverifikasi Visual (Baseline Catalog v3.0 dengan Compare-At Price)

| ID | Nama (ID) | Name (EN) | Kategori | Harga Jual (IDR) | Harga Coret (IDR) | Diskon | Berat | Badge | Foto Terverifikasi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `PRD-001` | Mantel Wol Terstruktur Atelier | Atelier Structured Wool Coat | Outerwear | Rp 1.250.000 | Rp 1.590.000 | -21% | 920g | Best Seller | `photo-1539533018447-63fcce2678e3` |
| `PRD-002` | Kemeja Linen Santai Minimalis | Minimalist Relaxed Linen Shirt | Tops | Rp 420.000 | Rp 0 | - | 300g | New Arrival | `photo-1603252109303-2751441dd157` |
| `PRD-003` | Celana Lipit Wide-Leg Atelier | Pleated Wide-Leg Trousers | Bottoms | Rp 580.000 | Rp 740.000 | -22% | 460g | Best Seller | `photo-1517445312882-bc9910d016b7` |
| `PRD-004` | Sepatu Bot Kulit Heritage Minimalis | Minimalist Leather Heritage Boots | Footwear | Rp 1.150.000 | Rp 0 | - | 1120g | Limited Edition | `photo-1608256246200-53e635b5b65f` |
| `PRD-005` | Kaos Katun Tebal Oversized | Heavyweight Cotton Oversized Tee | Tops | Rp 240.000 | Rp 320.000 | -25% | 250g | Best Seller | `photo-1581655353564-df123a1eb820` |
| `PRD-006` | Blazer Single-Breasted Terstruktur | Tailored Single-Breasted Blazer | Outerwear | Rp 980.000 | Rp 1.250.000 | -22% | 780g | New Arrival | `photo-1507679799987-c73779587ccf` |
| `PRD-007` | Celana Jeans Selvedge Potongan Lurus | Raw Selvedge Straight Cut Jeans | Bottoms | Rp 650.000 | Rp 0 | - | 540g | Limited Edition | `photo-1542272604-787c3835535d` |
| `PRD-008` | Tas Tote Kanvas Atelier | Canvas Atelier Weekender Tote | Accessories | Rp 350.000 | Rp 450.000 | -22% | 450g | Best Seller | `photo-1544816155-12df9643f363` |
| `PRD-009` | Kupluk Rajut Wol Merino | Merino Wool Ribbed Beanie | Accessories | Rp 180.000 | Rp 0 | - | 180g | None | `photo-1576871337632-b9aef4c17ab9` |
| `PRD-010` | Jaket Bomber Terracotta Atelier | Atelier Terracotta Bomber Jacket | Outerwear | Rp 720.000 | Rp 920.000 | -22% | 760g | New Arrival | `photo-1591047139829-d91aecb6caea` |
| `PRD-011` | Jaket Denim Kerah Sherpa Studio | Studio Sherpa Collar Denim Jacket | Outerwear | Rp 790.000 | Rp 0 | - | 860g | Limited Edition | `photo-1543076447-215ad9ba6923` |
| `PRD-012` | Sweater Turtleneck Rajut Merino | Merino Ribbed Turtleneck Sweater | Tops | Rp 640.000 | Rp 0 | - | 420g | Best Seller | `photo-1623183949963-0557c9532763` |
| `PRD-013` | Pullover Crewneck Katun Atelier | Atelier Cotton Crewneck Pullover | Tops | Rp 480.000 | Rp 0 | - | 410g | None | `photo-1620799140408-edc6dcb6d633` |
| `PRD-014` | Celana Twill 5-Pocket Minimalis | Minimalist 5-Pocket Twill Pants | Bottoms | Rp 490.000 | Rp 620.000 | -21% | 450g | New Arrival | `photo-1624378439575-d8705ad7ae80` |
| `PRD-015` | Celana Utility Tapered Santai | Relaxed Utility Tapered Trousers | Bottoms | Rp 440.000 | Rp 0 | - | 420g | None | `photo-1594633312681-425c7b97ccd1` |
| `PRD-016` | Sepatu Derby Kulit Full-Grain | Full-Grain Leather Derby Shoes | Footwear | Rp 950.000 | Rp 0 | - | 1050g | Best Seller | `photo-1614252235316-8c857d38b5f4` |
| `PRD-017` | Sneakers Kanvas Low-Top Minimalis | Minimalist Low-Top Canvas Sneakers | Footwear | Rp 590.000 | Rp 750.000 | -21% | 950g | New Arrival | `photo-1499321889027-736489e2f5a5` |
| `PRD-018` | Kacamata Hitam Bingkai Tipis Atelier | Atelier Minimalist Round Sunglasses | Accessories | Rp 320.000 | Rp 0 | - | 190g | New Arrival | `photo-1511499767150-a48a237f0083` |
| `PRD-019` | Topi Twill Katun Minimalis | Structured Cotton Twill Cap | Accessories | Rp 210.000 | Rp 0 | - | 185g | None | `photo-1521369909029-2afed882baee` |

### 3. Matriks Paket Bundling Busana Terverifikasi (Bundles)

1. **`BND-001` (Atelier Monochrome Set)**:
   - Komponen: Mantel Wol Terstruktur Atelier (`PRD-001`) + Celana Lipit Wide-Leg Atelier (`PRD-003`).
   - Harga Normal: Rp 1.830.000 | **Harga Spesial Bundle: Rp 1.550.000** (Hemat Rp 280.000).
   - Foto Lookbook: `photo-1490481651871-ab68de25d43d`.
2. **`BND-002` (Urban Terracotta Duo)**:
   - Komponen: Kemeja Linen Santai Minimalis (`PRD-002`) + Tas Tote Kanvas Atelier (`PRD-008`).
   - Harga Normal: Rp 770.000 | **Harga Spesial Bundle: Rp 650.000** (Hemat Rp 120.000).
   - Foto Lookbook: `photo-1512436991641-6745cdb1723f`.
3. **`BND-003` (Monochrome Streetwear Capsule)**:
   - Paket kapsul streetwear monokrom ketiga pada `CampaignsAndBundles` dan ditautkan langsung pada 3 thumbnail dock bawah di Linktree (`/`).

### 4. Matriks Konfigurasi Global Lengkap (`Settings` v3.2)

| Kunci Konfigurasi | Nilai Default | Penjelasan |
| --- | --- | --- |
| `BRAND_NAME` | `AryaStore` | Nama resmi brand e-commerce |
| `WA_NUMBER` | `6281234567890` | Nomor WhatsApp tujuan checkout pesanan |
| `CURRENCY_PREFIX` | `Rp` | Format prefiks mata uang dasar |
| `DEFAULT_LANGUAGE` | `id` | Bahasa default antarmuka (`id` atau `en`) |
| `DEFAULT_CURRENCY` | `IDR` | Mata uang dasar penghitungan harga |
| `CURRENCY_AUTO_SYNC` | `TRUE` | Sakelar otomatisasi kurs valuta asing |
| `CURRENCY_RATES_JSON` | `{"IDR":1,"USD":0.000063,"EUR":0.000058,"SGD":0.000085,"MYR":0.00028,"JPY":0.0098,"GBP":0.000050,"AUD":0.000096}` | Nilai tukar 8 valas dunia |
| `FREE_SHIPPING_THRESHOLD_IDR` | `1500000` | Batas belanja gratis ongkir domestik (Rp 1.500.000) |
| `SHIPPING_RATES_JSON` | `{"zones":{"JABODETABEK":{"flat":15000,"perKg":10000},...}}` | Tarif ongkir zona geografis & berat |
| `MARKETPLACE_LINKS_JSON` | `{"shopee":"https://shopee.co.id/aryastore","tokopedia":"https://tokopedia.com/aryastore","tiktokshop":"https://tiktok.com/@aryastore"}` | Tautan akun resmi di marketplace |
| `SOCIAL_LINKS_JSON` | `{"instagram":"https://instagram.com/aryastore.id","tiktok":"https://tiktok.com/@aryastore","facebook":"https://facebook.com/aryastore","youtube":"https://youtube.com/@aryastore","pinterest":"https://pinterest.com/aryastore","whatsapp":"https://wa.me/6281234567890"}` | Saluran media sosial resmi brand |
| `STORE_BASE_URL` | `https://sisigitadi.github.io/AryaStore` | URL basis publikasi toko |
| `SEO_TITLE` | `AryaStore - Modern Minimalist Fashion & Curated Apparel` | Judul global SEO & OpenGraph |
| `SEO_DESCRIPTION` | `AryaStore menghadirkan koleksi busana minimalis kontemporer berkualitas tinggi dengan kurasi bahan premium, potongan presisi, dan pengiriman ke seluruh dunia.` | Deskripsi global meta pencarian |
| `SEO_KEYWORDS` | `fashion minimalis, apparel indonesia, aryastore, baju pria wanita, jaket premium, outerwear, belanja baju online` | Kata kunci global mesin pencari |
| `GA4_MEASUREMENT_ID` | `G-XXXXXXXXXX` | ID Google Analytics 4 |
| `GOOGLE_ADS_ID` | `AW-XXXXXXXXXX` | ID Google Ads Remarketing |
| `GOOGLE_ADS_CONVERSION_LABEL` | `XXXXXXXXXXXXX` | Label konversi Google Ads |
| `GTM_ID` | `GTM-XXXXXXX` | ID Wadah Google Tag Manager |
| `META_PIXEL_ID` | `123456789012345` | ID Meta / Facebook Pixel |
| `TIKTOK_PIXEL_ID` | `CXXXXXXXXXXXXXXXXX` | ID TikTok Pixel |
| `SHIPPING_PROVIDER` | `AUTO` | Mode ekspedisi: AUTO, RAJAONGKIR, BITESHIP, MATRIX |
| `RAJAONGKIR_API_KEY` | `""` | Kunci API Komerce RajaOngkir v2 (RAHASIA) |
| `RAJAONGKIR_ORIGIN_ID` | `17470` | ID Kecamatan asal pengiriman RajaOngkir |
| `RAJAONGKIR_COURIERS_DOMESTIC` | `jne:sicepat:jnt:pos:tiki:anteraja` | Kurir domestik RajaOngkir |
| `RAJAONGKIR_COURIERS_INTL` | `pos:jne:tiki` | Kurir internasional RajaOngkir |
| `BITESHIP_API_KEY` | `""` | Kunci API Biteship v1 (RAHASIA) |
| `BITESHIP_ORIGIN_POSTAL_CODE` | `12190` | Kode pos gudang asal Biteship |
| `BITESHIP_COURIERS` | `jne,jnt,sicepat,paxel,anteraja,pos,dhl,tlx,rayspeed` | Kurir Biteship |
| `PIN_SUPER_ADMIN` | `""` *(wajib diisi manual sebelum login pertama)* | PIN otorisasi Super Admin (RAHASIA) |
| `PIN_STORE_MANAGER` | `""` *(opsional)* | PIN cadangan Store Manager (RAHASIA) |
| `PIN_CUSTOMER_SERVICE` | `""` *(opsional)* | PIN cadangan Customer Service (RAHASIA) |
| `DRIVE_FOLDER_NAME` | `ARYASTORE_PAYMENTS` | Nama folder Google Drive bukti bayar (RAHASIA) |
| `DRIVE_PRODUCTS_FOLDER_NAME` | `ARYASTORE_PRODUCTS` | Nama folder Google Drive foto produk & varian warna (RAHASIA) |
| `HERO_SLIDES_JSON` | `[{"id":"SLIDE-01",...},{"id":"SLIDE-02",...},{"id":"SLIDE-03",...}]` | Array JSON 3+ slide Hero Campaign Carousel dwibahasa + `cta_action` |
| `HERO_BADGE` / `HERO_BADGE_EN` | `Koleksi Esensial 2026 : Volume I` | Badge edisi koleksi hero lookbook |
| `HERO_TITLE` / `HERO_TITLE_EN` | `Siluet Minimalis,<br>Presisi Material Abadi.` | Judul utama hero lookbook (fallback slide) |
| `HERO_DESC` / `HERO_DESC_EN` | `Koleksi busana kontemporer berpotongan terstruktur...` | Deskripsi editorial hero beranda |
| `HERO_IMAGE_URL` | `https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf...` | Foto editorial utama hero lookbook (fallback slide) |
| `HERO_CAPTION_TITLE` / `_EN` | `Atelier Lookbook 2026` | Judul kartu keterangan foto hero |
| `HERO_CAPTION_DESC` / `_EN` | `Dirancang di Jakarta, dikirimkan dengan cermat...` | Deskripsi kartu keterangan foto hero |
| `HERO_CTA_EXPLORE` / `_EN` | `Jelajahi Katalog` | Teks tombol jelajah katalog |
| `HERO_CTA_GUIDE` / `_EN` | `Panduan Ukuran (XS - 5XL)` | Teks tombol panduan ukuran |
| `ANNOUNCEMENT_TAG` / `_EN` | `Koleksi Musim Terbatas` | Tag banner pengumuman atas |
| `ANNOUNCEMENT_TITLE` / `_EN` | `Potongan Spesial Flash Sale Berlangsung` | Judul banner pengumuman berjalan |
| `ATELIER_ADDRESS` | `Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan 12190` | Alamat fisik studio atelier |
| `CUSTOMER_CARE_HOURS` / `_EN` | `Senin - Sabtu: 09.00 - 18.00 WIB` | Jam operasional concierge |
| `CUSTOMER_CARE_EMAIL` | `concierge@aryastore.id` | Email resmi layanan pelanggan |
| `FOOTER_ABOUT_TEXT` / `_EN` | `Studio busana kontemporer independen yang berdedikasi...` | Teks profil atelier di footer |
| `VALUE_PROPOSITIONS_JSON` | `[{"title":"Pengiriman Seluruh Dunia",...}]` | Konfigurasi 4 kartu nilai kepercayaan (Trust Bar) |
| `ORDER_NOTICE_TEXT` / `_EN` | `Pesanan terkonfirmasi sebelum 15.00 WIB...` | Poin catatan "PERHATIKAN SEBELUM ORDER :" dwibahasa pada modal detail produk |
| `LINKS_PAGE_CONFIG_JSON` | `{"title":"ARYASTORE",...}` | Konfigurasi halaman Linktree `/` (title, bio, avatar, YouTube, dock, buttons) |
| `WA_CS_HOME_TEMPLATE` / `_EN` | `Halo CS AryaStore...` | Template pesan tombol WhatsApp CS mengambang di Beranda |
| `WA_CS_PRODUCT_TEMPLATE` / `_EN` | `Halo CS AryaStore, saya tanya {product_name}...` | Template pesan WhatsApp CS per produk (interpolasi SKU, warna, ukuran, harga, URL) |
| `COLLAB_EVENTS_JSON` | `[{"id":"EVT-001",...}]` | Daftar 3+ acara kolaborasi editorial (`ongoing`, `upcoming`, `archive`) |
| `STAFF_ACCOUNTS_JSON` | `[{"id":"SM-01",...}]` | Multi-akun Store Manager & Customer Service ber-PIN unik & WhatsApp CS (RAHASIA) |
| `JASTIP_CONFIG_JSON` | `{"domestic_enabled":true,...}` | Pengaturan biaya Jastip (`base_fee`, `fee_pct`, `min_fee`, `max_fee`, `per_kg`, `payment_modes`, `batch_note`) |
| `OG_TITLE` / `OG_DESCRIPTION` / `OG_IMAGE_URL` | `AryaStore...` / `.../og-image.jpg` | Pengaturan OpenGraph global untuk `doGet(e)` dan pratinjau media sosial |
| `PRODUCT_OG_OVERRIDES_JSON` | `{}` | Peta override OpenGraph khusus per produk/bundle |

#### Aturan Sanitasi Keamanan `getPublicConfig()`
Fungsi endpoint publik `getPublicConfig()` yang melayani antarmuka browser `index.html` **WAJIB MENYARING DAN MENIADAKAN** kunci PIN otorisasi (`PIN_SUPER_ADMIN`, `PIN_STORE_MANAGER`, `PIN_CUSTOMER_SERVICE`), data kredensial tim (`STAFF_ACCOUNTS_JSON`), API key pihak ketiga (`RAJAONGKIR_API_KEY`, `BITESHIP_API_KEY`), serta nama folder internal Google Drive (`DRIVE_FOLDER_NAME`, `DRIVE_PRODUCTS_FOLDER_NAME`). Kunci publik v3.2 (`HERO_SLIDES_JSON`, `ORDER_NOTICE_TEXT`, `LINKS_PAGE_CONFIG_JSON`, `WA_CS_*`, `COLLAB_EVENTS_JSON`, `JASTIP_CONFIG_JSON`, `OG_*`, `PRODUCT_OG_OVERRIDES_JSON`) disertakan dalam whitelist beserta array tersanitasi `CS_WHATSAPP_CONTACTS` (`[{id, name, whatsapp_no}]`) tanpa pernah mengekspos PIN staff. Sebagai pengganti kunci rahasia kurir, sertakan boolean `RAJAONGKIR_CONFIGURED: !!settings.RAJAONGKIR_API_KEY` dan `BITESHIP_CONFIGURED: !!settings.BITESHIP_API_KEY`.

---

### 5. Kapabilitas Operasional & Aksesibilitas (v2.4.0 - v3.0.0)

#### 5.1 Mesin Pengaturan Tanggal & Waktu Terstruktur (`dd:mm:yyyy`)
- **Peniadaan Input Teks Bebas**: Menggunakan 5 komponen selektor dropdown modular (`DD`, `MM`, `YYYY`, `HH`, `mm`) dengan *Dynamic Day Clamping* serta tombol kalender visual (`openNativeCalendarPicker`) dan lencana pratinjau `dd:mm:yyyy HH:mm WIB`.

#### 5.2 Aksesibilitas Penutupan Modal Global Keyboard ESC (21 Modal & Drawer)
- **Dukungan 21 Modal & Drawer**: Seluruh jendela modal storefront, overlay pencarian, modal locale, modal quick-buy, modal added-to-cart, modal PDP, modal kebijakan, laci keranjang, laci filter/navigasi seluler, dialog konfirmasi, dan 5 modal admin dapat ditutup menggunakan tombol keyboard `ESC`.
- **Mekanisme LIFO (Last In, First Out)**: Penanganan fase penangkapan (*capture phase*) yang hanya menutup lapisan teratas lebih dahulu, disertai `document.activeElement.blur()`.

#### 5.3 Manajemen Resi & Pelacakan Logistik Pengiriman
- Kolom resi, tombol **Salin** 1-klik, status pengiriman (`Diproses di Gudang`, `Diserahkan ke Kurir`, `Dalam Perjalanan`, `Terkirim`), modal pembaruan pengiriman (`#admin-shipping-modal`) dengan **Simpan & Kirim WA**, serta pelacak mandiri pelanggan (`#order-tracker-modal` & `#quick-account-fab`).

#### 5.4 Dasbor Analitik & Grafik Interaktif RBAC (Server-Side Sanitized)
- Grafik performa SVG murni responsif dengan filter rentang `7 Hari`, `30 Hari`, dan `Semua`, serta sanitasi data finansial dan PII pelanggan di sisi server (`code.gs`) per peran (`Super Admin`, `Store Manager`, `Customer Service`).

---

### 6. Log Pembaruan Resmi (Version History)

- **v1.0.0 (2026-11-21)**: Perancangan fondasi awal serverless GAS + Google Sheets. Eliminasi loyalti poin dan ulasan produk, implementasi wishlist localStorage, dan sistem RBAC PIN.
- **v2.0.0 (2026-11-24)**: Ekspansi skala global. Baseline katalog 19 produk busana terverifikasi visual, dukungan bilingual (ID/EN), multi-valas 8 mata uang, mesin ekspedisi hibrida (Live RajaOngkir Komerce v2, Biteship v1, kalkulator tarif live, dan fallback matriks otomatis), penyimpanan foto produk & galeri varian warna di Google Drive dengan pergantian foto warna live di storefront, generator hangtag barcode fisik ganda (QR + Code128) dengan aturan cetak `@media print`, strip linkout marketplace eksternal, aset SEO teknis (`robots.txt`, `sitemap.xml`, OpenGraph, Schema.org), serta konfigurasi pelacak analitik digital multi-platform dengan Consent Mode v2, atribusi UTM, ekspor feed katalog CSV, dan panel diagnostik piksel langsung.
- **v2.1.0 (2026-11-24)**: Penguatan tata kelola RBAC v2.1 (Super Admin, Store Manager, Customer Service) dengan akuntabilitas nama operator dan auto-lock inaktivitas 30 menit. Implementasi Dynamic Storefront CMS dengan pengunggah foto lookbook utama ke Google Drive publik. Audit ergonomi mobile dengan pencegahan auto-zoom iOS Safari (16px) dan touch target minimal 44x44px.
- **v2.2.0 (2026-11-24)**: Selektor dropdown berbasis web (`#mobile-admin-tab-select`) pada konsol admin mobile. Integrasi alur penjagaan stok habis (*Out-of-Stock Guard*) di sisi klien dan backend anti-overselling pada `createOrder`. Siklus hidup lengkap katalog produk & varian SKU.
- **v2.3.0 (2026-11-24)**: Manajemen penuh interaktif Flash Sale & Paket Bundling (CRUD) di Tab 7 Konsol Admin (`#admin-panel-bundles`) dan `CampaignsAndBundles`, endpoint `deleteCampaign`, modal `#admin-bundle-modal`, dan sinkronisasi reaktif etalase tanpa reload.
- **v2.3.1 (2026-11-24)**: Integrasi pengunggahan foto sampul paket promo & bundling langsung ke Google Drive publik via endpoint `uploadBundleImage`.
- **v2.4.0 (2026-11-24)**: Pengaturan waktu & tanggal terstruktur `dd:mm:yyyy`, penutupan modal global LIFO ESC (15 modal), manajemen resi & logistik pengiriman di Tab 3 dan pelacak pesanan pelanggan, serta dasbor grafik analitik interaktif SVG murni berbasis segregasi RBAC di Tab 1.
- **v3.0.0 (2026-12-06)**: Redesign penuh **Monochrome Gallery** bergaya streetwear kontemporer (Evilfact-inspired) dengan palet WCAG AA (`#FFFFFF`, `#F5F5F5`, `#1C1C1C`, `#5E5D5D`, `#B91C1C`), tipografi `Archivo` + `Plus Jakarta Sans`, dan kalibrasi dial `ENERGY 2 / RHYTHM 2 / MOTION 2`. Penambahan kolom `compare_at_price` (indeks 13) pada `Products` dengan kalkulasi otomatis `discount_percent` serta filter/sortir 8 mode di backend (`code.gs` & `setup.gs`). Penambahan `HERO_SLIDES_JSON` di `Settings` & `getPublicConfig()` untuk **Hero Campaign Carousel** dinamis yang dikelola penuh di Admin Tab 8 (`uploadHeroImage` dengan opsi `skipOverwriteMain`). Pembaruan storefront menyeluruh, ekspansi LIFO ESC ke **21 modal/drawer**, serta penyelarasan 11 tab RBAC Admin Console.
- **v3.1.0 (2026-12-06)**: Pemurnian kamus dwibahasa penuh ID & EN (233 kunci terjemahan termasuk `placeholder`, `<option>`, lencana, modal retur/tracker, dan footer); penambahan skema kolom `material_specs_json` (indeks 14) & `hover_image_url` (indeks 15) di `Products` serta `ORDER_NOTICE_TEXT`/`ORDER_NOTICE_TEXT_EN` di `Settings`; bagian **"PERHATIKAN SEBELUM ORDER :"** & tabel **Spesifikasi Material** pada setiap item dengan editor CMS penuh di Admin Tab 2 & Tab 8; perbaikan efek hover gambar kartu produk agar selalu menampilkan sudut kedua atau zoom detail item yang sama (serta sinkron swatch warna); ekspansi ukuran menjadi `XS`-`5XL` (`2XL` menggantikan `XXL`), sepatu `EU 39`-`44` (+ tab Alas Kaki di Size Guide), aksesoris `S-M`/`L-XL`/`One Size`, serta pill ukuran dapat diklik langsung di kartu; **auto-zoom mengikuti kursor (`2.25x`)** + galeri multi-sudut (`ArrowLeft`/`ArrowRight`) di PDP; serta peningkatan konversi baru (**Fit Finder** rekomendasi ukuran interaktif, **Active Filter Pills**, **Sticky Mobile PDP Buy Bar**, dan **1-Click Promo Coupon Chips** terhubung ke `getPublicCoupons()`).
- **v3.1.1 (2026-12-06)**: Penambahan **Tab 12 (`12. Panduan & Infografis`)** khusus **Super Admin** pada Admin Console (`index.html`), 2 infografis interaktif standalone (`infografis-alur-transaksi.html`, `infografis-alur-admin.html`), daftar dokumen SDLC lengkap (`PROJECT_DOCS_CHECKLIST.md`), serta paket dokumen klien di folder `docs/` (Proposal/SOW, Form Onboarding & Form Isian Data Klien interaktif, Form Tambah/Kurang/Revisi Fitur, QA/UAT, BAST/SLA, SOP Staff, serta infografis editorial lookbook klien).
- **v3.2.0 (2026-12-07)**: Peluncuran **Dual-View Routing** dengan **Linktree Landing Page (`#linktree-view` pada `/`)** berlatar `#333333` dan bottom dock 3 paket (`BND-001`..`BND-003`) + Beranda Toko (`?view=home`); **Floating & Per-Product WhatsApp CS** dengan pemilih agen aktif (`CS_WHATSAPP_CONTACTS`) dan penyesuaian posisi terhadap `#cookie-consent-banner`; **Pengiriman Jastip (3 mode bayar: `FULL_PREPAID`, `DP_50`, `SPLIT_RUNNER`)**, **Formulir Alamat 38 Provinsi Indonesia**, dan modal konfirmasi checkout anti-popup-blocker; **Showoff Kolaborasi Event (`#collab-events-section`, `#collab-event-modal`, `COLLAB_EVENTS_JSON`)**; **Mesin Promo Masa Depan (`Coupons` 7 kolom dengan `rules_json`: `BOGO`, `CHANNEL_EXCLUSIVE`, `SOCIAL_FOLLOW`, `FREE_SHIPPING`)** serta **Orders 24 kolom (`customer_province`, `customer_address_json`)**; **Multi-Account RBAC (`STAFF_ACCOUNTS_JSON`, 1 Super Admin terkunci + multi CS & Store Manager)** serta penguatan otorisasi server & validasi harga/kupon/ongkir di `createOrder` + verifikasi `whatsappNo` di `uploadPaymentProof`; **Analitik Peringkat 38 Provinsi** dan **Ekspor Laporan KPI 6 Format (`#admin-kpi-export-modal`, `exportDashboardToGoogleSheet`) khusus Super Admin**; **Admin PWA (`admin-manifest.webmanifest`, `sw.js`, ikon `192/512`, `logo.svg`/`favicon.svg` monokrom)**; **SEO/GEO/`llms.txt` (`robots.txt` AI search crawlers, 25-URL `sitemap.xml`, `og-image.jpg`, `doGet(e)` Server-Side OG Injection, Live OG Preview Card Simulator)**; kelas cetak terpisah (`printing-hangtag`, `printing-kpi-report`, `printing-infographic`); serta Tab 12 & infografis **100% bahasa awam** dengan cakupan peran `?scope=cs|manager|all`.
