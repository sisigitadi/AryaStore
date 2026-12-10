# AryaStore : Global Fashion & Apparel E-Commerce Engine

> **Linktree Bio-Links, Monochrome Gallery Storefront & Multi-Account RBAC Admin Console PWA v3.2.0**  
> Terinspirasi estetika streetwear editorial kontemporer, dibangun di atas arsitektur serverless **Google Apps Script (GAS) + Google Sheets Database**, dan dapat dijalankan langsung sebagai Dual-View Single Page Application (SPA) di **GitHub Pages** maupun **Admin PWA**.  
> Kepatuhan Standar: **RetroBOT Core v3.2** & **antislop Filter**

**Demo Live (Linktree Root):** [https://sisigitadi.github.io/AryaStore/](https://sisigitadi.github.io/AryaStore/)  
**Storefront Beranda:** [https://sisigitadi.github.io/AryaStore/?view=home](https://sisigitadi.github.io/AryaStore/?view=home)  
**Portal Klien Real-Time:** [https://sisigitadi.github.io/AryaStore/docs/portal-klien.html](https://sisigitadi.github.io/AryaStore/docs/portal-klien.html)  
**Repositori:** [https://github.com/sisigitadi/AryaStore](https://github.com/sisigitadi/AryaStore)

---

## Pembaruan Rilis v3.2.0 (Linktree Dual-View, Floating & Product WA CS, Jastip 38 Provinsi, Collab Events, Future Promos, Multi-Account RBAC, Province KPI Export, Admin PWA & SEO/GEO)

1. **Dual-View Routing & Halaman Linktree (`/`, `?view=home`, `?admin=1`)**:
   - Rute root (`/`) menampilkan halaman **Linktree (`#linktree-view`)** berlatar matte `#333333` dengan foto profil lingkaran, bio ringkas, video YouTube opsional, tombol tautan berbingkai putih, ikon media sosial, serta **Bottom Dock Putih Mengambang** berisi 3 thumbnail paket bundle (`BND-001`..`BND-003`) + tombol masuk ke Beranda Toko (`?view=home`).
   - Parameter `?view=home`, `#home`, `?product=`, `?bundle=`, `?event=`, dan `?admin=1` langsung membuka Beranda Storefront, detail item, atau jendela Login Admin PWA.
2. **Floating Home & Inline Product WhatsApp CS (`#floating-wa-cs-btn`, `#pdp-wa-cs-inline-panel`, `#qb-wa-cs-inline-panel`)**:
   - Tombol mengambang WhatsApp CS di pojok kanan bawah Home (otomatis bergeser naik di atas `#cookie-consent-banner` bersama `#quick-account-fab`) melayani konsultasi umum toko melalui `#wa-cs-dispatch-modal`.
   - Tombol **Tanya CS via WhatsApp** di setiap Kartu Produk, PDP, dan Quick-Buy tampil **langsung di dalam Modal Produk** (`#pdp-wa-cs-inline-panel` & `#qb-wa-cs-inline-panel`) lengkap dengan template pesan produk (sinkron real-time dengan nama produk, SKU, warna, ukuran, harga aktif, dan URL) serta daftar tombol petugas CS aktif dari `CS_WHATSAPP_CONTACTS`, tanpa memanggil dialog Chat CS halaman utama.
3. **Pengiriman Jastip (3 Mode Bayar), Alamat 38 Provinsi & Anti-Popup-Blocker**:
   - Formulir alamat lengkap dengan dropdown baku **38 Provinsi Indonesia** (domestik, terpetakan otomatis ke zona ongkir) dan alamat internasional (`Orders` 24 kolom: `customer_province`, `customer_address_json`).
   - Opsi **Pengiriman Jastip** domestik dan internasional dengan rincian biaya transparan dan 3 mode pembayaran (**Bayar Lunas / `FULL_PREPAID`**, **DP 50% / `DP_50`**, **Bagi Bayar Kurir / `SPLIT_RUNNER`**), plus catatan runner/perjalanan dan modal konfirmasi checkout anti-popup-blocker.
4. **Showoff Kolaborasi Event (`#collab-events-section`) & Mesin Promo Masa Depan (`Coupons` 7 Kolom)**:
   - Seksi editorial 12 kolom + arsip acara kolaborasi dengan modal lookbook (`#collab-event-modal`) dan CRUD di Admin Tab 7 (`COLLAB_EVENTS_JSON`).
   - Ekstensi `Coupons.rules_json` mendukung `PERCENT`, `FIXED`, **BOGO** (*Buy X Get Y*), **Channel Exclusive** (harga web/Linktree lebih hemat dibanding marketplace luar), **Social Follow** (input handle media sosial pembeli di keranjang), dan **Free Shipping**, beserta 3 bundle (`BND-001`..`BND-003`).
5. **Multi-Account RBAC, Analitik 38 Provinsi, Ekspor KPI 6 Format & Admin PWA**:
   - Dukungan **multi-akun Store Manager dan Customer Service** (`STAFF_ACCOUNTS_JSON`, PIN unik, nama staff tercatat di `AuditLogs`) sementara **Super Admin terkunci 1 akun utama**; tanpa bocoran daftar PIN di `#admin-login-modal`.
   - **Analitik Peringkat 38 Provinsi** di Tab 1 & Tab 9; tombol **Unduh Laporan KPI 6 Format** (`XLSX` SheetJS + fallback SpreadsheetML `.xls`, `CSV`, `Google Sheets` via `exportDashboardToGoogleSheet`, `Markdown`, `PDF`, `JSON`) **eksklusif Super Admin**.
   - **Admin PWA** (`admin-manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, tombol *Install Aplikasi Admin* khusus di `#admin-view` header & `#admin-login-modal`) serta **Tab 12 Panduan & Infografis** berbahasa awam dengan cakupan peran `?scope=cs|manager|all` dan kartu pintasan **Portal Dokumen Klien & Invoice** khusus **Super Admin** (`#admin-superadmin-portal-card`).
6. **SEO / GEO / `llms.txt` & Server-Side OG Injection**:
   - Penambahan `llms.txt`, perluasan `robots.txt` untuk perayap AI search, `sitemap.xml` (25 URL), `og-image.jpg` (1200x630), `logo.svg`/`favicon.svg` monokrom, injeksi OpenGraph server-side di `doGet(e)`, `updateDynamicOgAndSeoTags()`, Rich Schema.org JSON-LD `@graph`, serta **Live OG Preview Simulator** di Admin Tab 2 & Tab 11.
7. **Portal Dokumen Klien Terpadu v3.2 ([`docs/portal-klien.html`](./docs/portal-klien.html) & [`docs/portal-backend.gs`](./docs/portal-backend.gs))**:
   - Arsitektur **RBAC Dual-Workspace** yang memisahkan **Workspace Klien 8-Halaman** (`kickoff`, `proposal`, `revisi`, `data` 6-langkah, `invoice`, `uat`, `golive`, `bast`) dengan **Workspace Pengembang 6-Panel** (akses rahasia via **9x klik logo agensi**, parameter `?admin=1`, atau pintasan Super Admin di Tab 12 Admin Console).
   - Dilengkapi **Invoice Builder & Verifikasi Pembayaran Termin** (`UNPAID` -> upload bukti -> `VERIFYING` -> `PAID`), **Hybrid Drive Asset Upload** (`ClientAssets`), **Developer Review Status Loop** (`APPROVED` / `REVISION_NEEDED` beserta catatan ke klien), **Export Pack v3.2** (JSON 76 kunci `Settings`, CSV `Products` 16 kolom, CSV `ProductVariants` 7 kolom), serta migrasi *rightmost-append* non-destruktif pada 6 sheet (`Settings`, `Projects`, `Submissions`, `LatestState`, `ClientAssets`, `Invoices`).

---

## Pembaruan Rilis v3.1.2 (Portal Dokumen Klien Real-Time & Perbaikan Stabilitas Storefront)

1. **Portal Dokumen Klien Terpadu Real-Time ([`docs/portal-klien.html`](./docs/portal-klien.html) & [`docs/portal-backend.gs`](./docs/portal-backend.gs))**:
   - Menggabungkan 5 dokumen klien dalam satu portal interaktif: **Proposal & SOW**, **Form Tambah/Kurang/Revisi Fitur**, **Form Isian Data Website**, **Checklist QA & UAT Sign-Off**, serta **BAST & SLA**, lengkap dengan tanda tangan digital (mouse & sentuh).
   - **Kontrol Privasi & Share Link per Halaman**: Pengembang dapat mengaktifkan/menonaktifkan portal maupun masing-masing dari 5 halaman per proyek, memasang PIN akses klien opsional, serta menyalin link langsung per halaman (`?project=KODE&page=proposal|revisi|data|uat|bast`). Halaman yang dinonaktifkan otomatis disembunyikan dan diblokir di sisi server (`doGet`/`doPost`).
   - **Notifikasi Real-Time**: Notifikasi Email otomatis aktif (`MailApp.sendEmail`) saat klien mengirim dokumen (beserta salinan bukti ke email klien), sedangkan modul Telegram Bot (`UrlFetchApp.fetch`) sudah disiapkan dan siap diaktifkan lewat Panel Pengembang setelah token dan Chat ID diisi.
2. **Perbaikan Stabilitas Storefront ([`index.html`](./index.html))**:
   - Mengganti token warna Tailwind `base` menjadi `canvas` agar utilitas ukuran `text-base` tidak bentrok dan menimpa warna gelap pada judul Cart Drawer (`#cart-drawer-title`) maupun elemen input/modal lainnya.
   - Memindahkan listener `pauseHeroCarousel` / `resumeHeroCarousel` dari atribut inline HTML ke `initStorefrontApp()` untuk menghilangkan `ReferenceError` jika kursor menyentuh Hero Carousel saat halaman baru dimuat.

---

## Pembaruan Rilis v3.1.0 (Bilingual I18N Purification, Material Specs & Order Notice CMS, Same-Item Hover Detail, Expanded Sizes XS-5XL/EU 39-44, PDP Cursor-Follow Zoom & Fit Finder)

1. **Pemurnian Terjemahan Dwibahasa ID & EN (233 Kunci Terjemahan)**: Seluruh label navigasi, tab katalog, `<option>` sortir, tombol filter, `placeholder`, badge, modal Added-to-Cart, Order Tracker, Return, Size Guide, serta tautan kebijakan footer kini tampil 100% Bahasa Indonesia saat mode `ID` dan 100% English saat mode `EN`.
2. **Bagian "PERHATIKAN SEBELUM ORDER :" & Spesifikasi Material per Item**:
   - Skema `Products` diperluas secara non-destruktif (*rightmost-append*) menjadi **16 kolom** (`MATERIAL_SPECS_JSON: 14`, `HOVER_IMAGE_URL: 15`) dan `Settings` diperluas dengan `ORDER_NOTICE_TEXT` & `ORDER_NOTICE_TEXT_EN`.
   - Modal detail produk (`#product-detail-modal`) menampilkan kartu spesifikasi bahan/gramasi/fit/perawatan dwibahasa serta kotak ketentuan **"PERHATIKAN SEBELUM ORDER :"**, keduanya dapat diedit langsung melalui **Admin Tab 2** dan **Admin Tab 8**.
3. **Efek Hover Gambar Kartu Produk Item yang Sama + Auto-Zoom PDP**:
   - Kartu produk di `ALL PRODUCTS` / `DISCOUNT` hanya melakukan crossfade ke sudut kedua item yang sama (`hover_image_url`) atau detail close-up dari foto item aktif beserta badge `DETAIL`, dan ikut terbarukan saat swatch warna diklik.
   - Modal detail produk dilengkapi **auto-zoom 2.25x mengikuti posisi kursor** saat hover (+ tap-to-zoom di mobile), kontrol panah galeri `<`/`>` (`ArrowLeft`/`ArrowRight`), serta **Sticky Mobile Buy Bar**.
4. **Ukuran Diperluas, Footwear EU & Fitur Konversi Baru**:
   - Varian diperluas menjadi 116 SKU (`XS`-`5XL` dengan `2XL` menggantikan `XXL`, Footwear `EU 39`-`44` + tab Alas Kaki `EU 38`-`46` di Size Guide, serta Accessories `S-M`/`L-XL`/`One Size`), dengan chip ukuran dapat diklik langsung di kartu produk menuju Quick-Buy.
   - Dilengkapi **Interactive Fit Finder** rekomendasi ukuran, **Active Filter Pills** di atas grid produk, dan **1-Click Active Promo Coupon Chips** di laci keranjang (terhubung ke endpoint `getPublicCoupons()`).

---

## Pembaruan Rilis v3.0.0 (Monochrome Gallery Redesign, Hero Carousel CMS, Compare-At Discount Engine & Storefront-Admin Parity)

1. **Sistem Desain Monochrome Gallery (Terverifikasi WCAG AA)**:
   - **Palet Warna Kontras Tinggi**: Kanvas & kartu putih murni (`#FFFFFF`), permukaan sekunder (`#F5F5F5`), footer & strip gelap matte (`#1C1C1C`), tinta utama hitam pekat (`#000000`, 21.00:1), CTA charcoal (`#5E5D5D` dengan hover `#404040`), teks muted & harga promo (`#525252`, 7.81:1), harga coret (`#737373`, 4.74:1), badge `In Stock` (`#E5E5E5` / `#1C1C1C`, 13.53:1), serta badge `SOLD OUT` & error (`#B91C1C`, 6.47:1).
   - **Tipografi & Geometri Sudut**: Display uppercase **Archivo** dipadukan dengan UI & angka `tabular-nums` **Plus Jakarta Sans**; radius 3 tingkat (`0px` badge persentase diskon tajam, `8px`/`rounded-lg` kartu `.shadow-card` & modal, `12px`/`rounded-xl` CTA primer & FAB); dial **ENERGY 2 / RHYTHM 2 / MOTION 2**; serta `:focus-visible` `2px solid #000000` dan dukungan `prefers-reduced-motion`.

2. **Pengalaman Storefront v3.0**:
   - **Header 2-Baris Sticky & Announcement Kondisional**: Strip Flash Sale `#1C1C1C` tampil otomatis saat kampanye aktif; header putih 2 baris di desktop (wordmark tengah, tombol Locale -> `#locale-modal` ID/EN + 8 valas, `#search-overlay` dengan *Popular Search Terms* & strip `Recently Viewed`, Wishlist, Cart, Account/Admin, dan dropdown `COLLECTIONS` interaktif); header mobile `56px` lengkap dengan `#mobile-nav-drawer`.
   - **Hero Campaign Carousel (`HERO_SLIDES_JSON`)**: Carousel multi-slide full-bleed dengan scrim gelap kontras tinggi, tombol prev/next, indikator titik, jeda saat hover/fokus, dan aksi rute CTA dinamis (`tab:all`, `tab:discount`, `tab:bundles`, `category:...`, `modal:size-guide`).
   - **Katalog Bertab, Sidebar Filter 3-State & Kartu Produk `4/5`**: Tab `ALL PRODUCTS | DISCOUNT | BUNDLES`, dropdown sortir 8 opsi (`featured`, `newest`, `oldest`, `popular`, `price_asc`, `price_desc`, `name_asc`, `name_desc`), Filter Sidebar desktop yang dapat dilipat (toolbar `Filter | Sort` + `#mobile-filter-drawer` di mobile), tombol `View More` bertahap (12 item awal), crossfade foto kedua saat hover, lencana `%` diskon / `SOLD OUT`, swatch warna live swap, dan tombol `Buy` menuju `#quick-buy-modal`.
   - **Alur Belanja, PDP, Keranjang Monochrome, FAB & Footer**: `#product-detail-modal` kini dilengkapi `Add to Cart` + `Buy It Now`, kotak **Delivery Estimator** terintegrasi ongkir hibrida & bobot gram, carousel `You Might Also Like`, dan strip `Recently Viewed`; `#added-to-cart-modal` (*View Cart* / *Buy It Now*); `#cart-drawer` monochrome (lencana hemat, `Move to wishlist`, sticky summary bar + seluruh fitur Free Shipping Bar, Kupon, Ongkir Hibrida, dan Checkout WhatsApp Invoice); `#quick-account-fab` kiri-bawah; footer `#1C1C1C` 4-kolom dengan `#policy-modal` dwibahasa (`Terms`, `Privacy`, `Shipping`, `Refund`), metode pembayaran, marketplace, sosial media, dan QR Website; serta `MODAL_ESC_REGISTRY` LIFO 21 modal/drawer.

3. **Backend Schema v3.0 (`setup.gs` & `code.gs`)**:
   - Penambahan kolom ke-14 *rightmost-append* non-destruktif `compare_at_price` (`COL_PRODUCTS.COMPARE_AT_PRICE: 13`) dengan seed harga coret pada 8 produk promo (`PRD-001`, `PRD-003`, `PRD-005`, `PRD-006`, `PRD-008`, `PRD-010`, `PRD-014`, `PRD-017`) dan `0` pada 11 produk lainnya.
   - Penambahan `HERO_SLIDES_JSON` pada `Settings` dan whitelist `getPublicConfig()` (tetap menyaring PIN, API key ekspedisi, dan nama folder Google Drive), dukungan filter `onlyDiscount`/`inStockOnly`/`minPrice` & 8 mode sortir pada `getProducts()`, serta parameter `skipOverwriteMain` pada `uploadHeroImage()` untuk unggah foto per-slide ke Google Drive.

4. **Keselarasan Penuh Storefront <-> Admin Console 11-Tab RBAC**:
   - Seluruh 11 tab RBAC, grafik KPI SVG, dan 5 modal admin diselaraskan ke estetika Monochrome Gallery tanpa mengurangi kontrol akses (`Super Admin`, `Store Manager`, `Customer Service`), pemilih tanggal `dd:mm:yyyy`, manajemen resi, hangtag QR+Code128 `@media print`, maupun ekspor feed CSV.
   - **Tab 2 Produk (`#admin-product-modal`)**: Input `compare_at_price` dengan pratinjau otomatis `%` diskon yang langsung menyinkronkan kartu produk dan tab `DISCOUNT` di storefront tanpa reload.
   - **Tab 8 Konten CMS (`#admin-panel-content`)**: Hero Carousel Slide Manager (`HERO_SLIDES_JSON`) untuk tambah/hapus/ubah urutan/toggle slide beserta unggah foto Drive per-slide yang langsung merender ulang `#hero-carousel-section`.
   - **`MockDB` Parity**: Seed dan handler pratinjau lokal disinkronkan 100% dengan `setup.gs` dan `code.gs`.

---

## Pembaruan Rilis v2.4.0 (Structured Date/Time Engine, Global LIFO ESC Accessibility, Full Shipping & Resi Tracking, and RBAC Interactive KPI Charts)

1. **Mesin Pengaturan Tanggal & Waktu Terstruktur (Structured dd:mm:yyyy Engine)**:
   - **Peniadaan Total Input Isian Teks Bebas**: Menghilangkan seluruh input isian teks manual tanggal yang rawan salah ketik atau format tidak valid.
   - **Komponen Dropdown Terstruktur 5 Bagian**: Menggunakan selektor terpisah untuk Tanggal (`01` s.d. `31`), Bulan (`01` s.d. `12`), Tahun (`2026` s.d. `2030`), Jam (`00` s.d. `23`), dan Menit (`00` s.d. `59`).
   - **Sinkronisasi Dinamis Jumlah Hari (Dynamic Day Clamping)**: Jumlah hari menyesuaikan secara otomatis dengan bulan dan tahun kabisat (misalnya Februari 2026 dibatasi tepat 28 hari, sedangkan bulan 30/31 hari menyesuaikan secara dinamis).
   - **Pratinjau Format Baku & Pintasan Kalender**: Lencana pratinjau langsung berformat resmi `dd:mm:yyyy HH:mm WIB` serta tombol pintasan pemilih kalender visual native (`openNativeCalendarPicker`).

2. **Aksesibilitas Penutupan Modal Global Tombol ESC (Capture-Phase LIFO Handler)**:
   - **Penutupan 15 Modal & Drawer dengan Satu Tombol**: Seluruh modal storefront maupun konsol admin dapat ditutup secara instan menggunakan tombol keyboard `ESC`.
   - **Penanganan LIFO (Last In, First Out)**: Menggunakan event listener fase penangkapan (*capture phase*) sehingga jika terdapat modal bertumpuk (seperti modal resi di atas daftar pesanan), hanya modal paling atas yang tertutup.
   - **Pelepasan Fokus Otomatis (Active Element Blur)**: Melepaskan fokus dari elemen aktif saat tombol `ESC` ditekan untuk mencegah trigger ganda atau pembukaan kembali tanpa disengaja.

3. **Manajemen Resi & Status Pengiriman Lengkap (Tab 3 & Pelacak Pesanan Pelanggan)**:
   - **Kolom Resi & Status Pengiriman Baru di Tabel Pesanan**: Menampilkan nama kurir ekspedisi, nomor resi dalam tipografi monospace dengan tombol **Salin** 1-klik, lencana status pengiriman berwarna, serta tanggal kirim berformat `dd:mm:yyyy`.
   - **Modal Pengiriman Khusus (#admin-shipping-modal)**: Memungkinkan operator memilih kurir, menginput nomor resi, menentukan tanggal pengiriman terstruktur, memilih status pengiriman (`Diproses di Gudang`, `Diserahkan ke Kurir`, `Dalam Perjalanan`, `Terkirim`), mencatat catatan kurir, dan mengirim notifikasi WhatsApp otomatis ke pelanggan via tombol **Simpan & Kirim WA**.
   - **Bilah Pencarian Pesanan Cepat**: Memungkinkan pencarian instan berdasarkan nomor invoice, nama pelanggan, nomor WhatsApp, nomor resi pengiriman, maupun nama kurir.
   - **Peningkatan Pelacak Pesanan Pelanggan (#order-tracker-modal)**: Menampilkan kartu informasi resi dan status pengiriman yang informatif dan dapat disalin langsung oleh pembeli.
   - **Backend Mutex & Endpoint `updateOrderShipping`**: Memperbarui kolom `tracking_number`, `shipping_status`, `shipped_at`, dan `shipping_notes` secara atomik di Google Sheets dengan `LockService` mutex dan pencatatan audit log.

4. **Dasbor Grafik Interaktif Berbasis RBAC (Tab 1 Ringkasan & KPI)**:
   - **Grafik SVG Murni Responsif**: Menghadirkan visualisasi data tanpa dependensi pustaka pihak ketiga berukuran besar, ringan dimuat, dan dilengkapi interaksi hover tooltip.
   - **Filter Periode Analitik Dinamis**: Operator dapat memfilter visualisasi berdasarkan rentang waktu `7 Hari`, `30 Hari`, atau `Semua`.
   - **Penyaringan Ketat Hak Akses RBAC di Sisi Server (`code.gs`)**:
     - *Super Admin*: Visualisasi menyeluruh meliputi Grafik Tren Omzet & Pesanan (Combo Line/Bar SVG), Donut Status Pesanan & Logistik, Distribusi Penjualan Kategori, Segmentasi Pelanggan, dan SLA Penanganan Retur.
     - *Store Manager*: Visualisasi performa penjualan dan logistik (Grafik Omzet & Pesanan, Donut Status, Distribusi Kategori, dan SLA Retur; data privasi PII pelanggan disanitasi).
     - *Customer Service*: Visualisasi operasional layanan pelanggan (Data omzet disanitasi total; menyajikan Donut Status Pesanan, Volume Pesanan Harian, Segmentasi Pelanggan, SLA Retur, dan Antrean Tindakan Prioritas).

---

## Pembaruan Rilis v2.3.1 (Google Drive Upload for Flash Sale & Bundle Cover Photos)

1. **Pengunggahan Foto Sampul Bundle ke Google Drive (#admin-bundle-modal)**:
   - **Formulir Unggah Terintegrasi**: Menggantikan ketergantungan input teks URL manual dengan pemilih berkas foto lokal (`#bundle-form-file-input`) berformat JPG, PNG, atau WebP.
   - **Kompresi Klien & Pratinjau Langsung**: Foto dikompresi otomatis via HTML5 Canvas (maksimal dimensi 1200px) sebelum transmisi untuk efisiensi penyimpanan Google Drive dan kuota bandwidth GAS. Kotak pratinjau (`#bundle-form-preview-img`) seketika menampilkan foto yang dipilih.
   - **Tombol Aksi & Indikator Status**: Tombol `Unggah ke Google Drive` mengeksekusi transmisi ke backend dan menampilkan indikator status `Foto berhasil diunggah ke Google Drive`.
   - **Penyelarasan Tautan Otomatis**: Kolom URL foto secara otomatis terisi tautan Google CDN permanen (`https://lh3.googleusercontent.com/d/<FILE_ID>=w1000`) hasil pengunggahan, namun tetap mempertahankan fleksibilitas jika operator ingin memasukkan URL eksternal kustom.

2. **Backend Engine code.gs (uploadBundleImage)**:
   - **Endpoint `uploadBundleImage(base64Data, mimeType, fileName, campaignId, role)`**: Memvalidasi otorisasi peran (`Super Admin` atau `Store Manager`), mendekode Base64 menjadi file Blob biner, menyimpannya ke folder Google Drive (`ARYASTORE_PRODUCTS`), mengatur izin akses publik (*Anyone with link can view*), dan mencatat aksi ke sheet `AuditLogs`.

---

## Pembaruan Rilis v2.3.0 (Full Interactive Flash Sale & Bundling CRUD Engine)

1. **Manajemen Interaktif Flash Sale & Paket Bundling (Konsol Admin Tab 7)**:
   - **Tombol Tambah Paket Promo (+ Tambah Paket Promo)**: Terletak di pojok kanan atas Tab 7, membuka modal manajemen promo komprehensif (`#admin-bundle-modal`).
   - **Formulir Input Lengkap**: Mendukung pengaturan ID kampanye unik (`CMP-XXX`), judul banner editorial, deskripsi naratif promo, harga normal gabungan, harga spesial bundle, batas waktu hitung mundur flash sale (`ends_at`), status aktif/nonaktif, URL gambar banner/lookbook, serta daftar SKU produk penyusun paket bundle (`bundle_items`).
   - **Kartu Manajemen Dinamis**: Setiap paket promo menyajikan informasi visual lengkap meliputi status lencana (`AKTIF` / `NONAKTIF`), kalkulasi otomatis nominal hemat pelanggan (`Hemat Rp X`), tanggal kedaluwarsa flash sale, dan daftar SKU penyusun.
   - **Aksi Cepat 3-in-1**:
     - **Sakelar Status Instan (`Nonaktifkan / Aktifkan`)**: Mengubah status aktifitas kampanye promo tanpa menghapus data (`toggleBundleStatusAction`).
     - **Mode Edit Cepat (`Edit`)**: Membuka modal dengan seluruh data pra-terisi otomatis untuk penyesuaian harga, batas waktu hitung mundur, atau judul promo (`editBundleModal`).
     - **Penghapusan Bersih (`Hapus`)**: Menghapus kampanye promo secara permanen dari basis data dengan konfirmasi keamanan dialog (`deleteBundleAction`).

2. **Backend Engine & Otorisasi RBAC (`code.gs`)**:
   - **Endpoint `deleteCampaign(campaignId, role)`**: Memvalidasi otorisasi peran (`Super Admin` atau `Store Manager`), menghapus baris kampanye dari sheet `CampaignsAndBundles`, mengeksekusi `SpreadsheetApp.flush()`, dan mencatat aksi ke sheet `AuditLogs`.
   - **Endpoint `addCampaign` & `updateCampaign`**: Menjamin pembaruan data secara atomik dan akuntabel sesuai standar indeks kolom `COL_CAMPAIGNS`.

3. **Sinkronisasi Reaktif Etalase Publik (Storefront Live Sync)**:
   - Setiap mutasi promo di konsol admin langsung menyinkronkan state memori klien (`AppState.campaigns.bundles`) dan merender ulang komponen hitung mundur serta kartu bundle di halaman depan secara instan (`renderBundles()`) tanpa perlu me-reload peramban.

---

## Pembaruan Rilis v2.2.0 (Strict Inventory Governance, Web-Style Admin Navigation & SKU Variant Lifecycle)

1. **Navigasi Konsol Web Tanpa Tab Geser (Web-Style Admin Navigation)**:
   - **Eliminasi Total Tab Geser Mobile**: Menghilangkan tab strip geser horizontal pada perangkat layar sentuh, digantikan dengan selektor modul dropdown berbasis web yang bersih (`#mobile-admin-tab-select`) dan selalu terlihat tanpa harus menggulir atau menggeser layar ke samping.
   - **Bilah Samping Vertikal Desktop**: Pada resolusi tablet/desktop (`md:`), navigasi ditampilkan sebagai bilah menu samping vertikal berpenanda panah status aktif dan penomoran modul yang rapi.
   - **Sinkronisasi Otomatis**: Penggantian modul lewat tombol sidebar maupun dropdown mobile selalu sinkron secara reaktif ke panel konten dan pemfilteran hak akses peran (Super Admin, Store Manager, Customer Service).

2. **Tata Kelola Inventaris Ketat (Ready, Menipis, Habis & Anti-Overselling)**:
   - **Kalkulasi Total Stok Varian**: Total ketersediaan produk dihitung otomatis dari akumulasi seluruh SKU varian aktif (`p.variants`).
   - **Lencana Status Inventaris**:
     - *Ready Stock (> 5 unit)*: Lencana hijau zamrud pada tabel konsol dan etalase toko.
     - *Stok Menipis (1 - 5 unit)*: Lencana amber peringatan pada kartu katalog dan modal detail produk.
     - *Stok Habis (0 unit)*: Lencana merah tebal *STOK HABIS* (*SOLD OUT*), foto produk otomatis diberi efek visual desaturasi (grayscale), tombol tambah ke tas dinonaktifkan (*disabled cursor-not-allowed*), dan kuantitas stepper dikunci.
   - **Proteksi Penjualan Berlebih (Anti-Overselling)**:
     - Keranjang belanja membatasi penambahan barang sesuai batas stok fisik maksimal per SKU.
     - Validasi transaksi ketat pada backend (`createOrder`) dengan mutex lock: pesanan ditolak otomatis jika stok fisik tidak mencukupi.
     - Pengurangan stok seketika (*instant decrement*): begitu invoice dibuat, stok varian di database dan memori browser langsung berkurang dan etalase toko segera menampilkan status terkini tanpa perlu muat ulang halaman.

3. **Manajemen Siklus Hidup Katalog & Matriks Varian SKU Lengkap**:
   - **Filter & Pencarian Inventaris Admin**: Bilah pencarian instan berdasarkan nama artikel, SKU, atau kategori, serta tombol filter cepat: *Semua*, *Ready Stock*, *Stok Menipis (<= 5)*, dan *Stok Habis (0)*.
   - **Matriks Varian SKU Terbuka (Expandable Variant Accordion)**: Tombol *[X SKU]* membuka sub-tabel varian per produk yang menampilkan kode SKU, warna, ukuran, foto varian, dan status ketersediaan.
   - **Pembaruan Stok Langsung (Inline Stock Editor)**: Operator dapat langsung mengetikkan angka stok baru di kolom input tabel dan sistem menyimpannya via `updateVariantStock` dengan tanda centang sukses instan.
   - **CRUD Varian & Produk Lengkap**:
     - *Tambah SKU Baru*: Modal `#admin-variant-modal` dengan validasi keunikan SKU.
     - *Edit Varian*: Mengubah warna, ukuran, foto varian, dan stok fisik secara terpadu.
     - *Hapus Varian*: Menghapus SKU varian tertentu (`deleteVariant`) dengan konfirmasi keamanan.
     - *Hapus Produk*: Menghapus artikel busana (`deleteProduct`) sekaligus membersihkan seluruh baris varian SKU terkait secara bersih.

---

## Pembaruan Rilis v2.1.0 (Strict RBAC, Dynamic Storefront CMS & Mobile Ergonomics)

1. **Tata Kelola Otorisasi Ketat (RBAC v2.1)**:
   - **Super Admin**: Akses menyeluruh 11 modul, manajemen rahasia API kurir, PIN otorisasi, reset database, pembatalan pesanan, dan ongkir manual. PIN awal tidak disediakan dan wajib ditetapkan pemilik.
   - **Store Manager**: Kurasi katalog produk, foto varian warna, pesanan, bundling, diskon, dan manajemen konten etalase (CMS).
   - **Customer Service**: Penanganan langsung pesanan, pelacakan resi, retur, dan direktori pelanggan (ongkir manual dan opsi pembatalan terkunci demi kepatuhan SOP).
   - **Akuntabilitas Operator & Kunci Sesi**: Setiap aksi login mencatat nama petugas di `AuditLogs` (`Role (Operator Name)`), serta dilengkapi auto-lock inaktivitas 30 menit.
2. **Dynamic Storefront CMS (Zero Dead Content)**:
   - Seluruh teks hero, judul lookbook, deskripsi, CTA, pengumuman atas, 4 kartu nilai kepercayaan (Trust Bar), dan profil studio dapat diubah langsung dari Admin Console Tab 8.
   - Unggah foto editorial lookbook utama langsung ke Google Drive publik via `uploadHeroImage`.
   - Sinkronisasi dwi-bahasa real-time (ID/EN) saat pelanggan mengganti bahasa toko.
3. **Optimalisasi Ergonomi Mobile**:
   - Bebas auto-zoom iOS Safari (input teks 16px pada mobile).
   - Touch target minimal 44x44px di seluruh kontrol interaktif.
   - Navigasi admin horizontal scrollable pill bar pada layar sentuh.

## Fitur Utama (v2.0.0 Global Expansion)

### Storefront Pelanggan Global
1. **Desain Editorial Mode Berkelas**: Tipografi serif kontemporer berpadu sans-serif modern dengan palet warna natural (#FAFAF9, #1C1917, #A8A29E, dan aksen terracotta #C2410C), bersih tanpa elemen generik kecerdasan buatan.
2. **Dukungan Dwibahasa Penuh (ID & EN Bilingual)**: Pengalihan bahasa instan tanpa memuat ulang halaman (*client-side i18n dictionary*), dilengkapi deskripsi busana bahasa Inggris alami.
3. **Konversi Multi-Valas 8 Mata Uang Dunia**: Mendukung IDR, USD, SGD, MYR, EUR, AUD, GBP, dan JPY dengan kalkulasi nilai tukar otomatis di seluruh katalog, modal produk, kartu bundling, dan keranjang.
4. **Katalog 19 Busana Terverifikasi Visual**: 19 artikel pakaian terkurasi dalam 5 kategori (Outerwear, Tops, Bottoms, Footwear, Accessories) dengan 73 varian SKU ukuran XS s.d. 5XL dan bobot gram riil.
5. **Flash Sale Countdown & 2 Paket Bundling Busana**: Penghitung waktu mundur live dan kartu outfit bundling kombinasi (Atelier Monochrome Set & Urban Terracotta Duo) dengan tombol aksi cepat `+ Ambil Paket Bundle`.
6. **Multi-Attribute Filter & Pencarian Lengkap**: Filter instan berdasarkan kategori, slider batas harga, chip ukuran pakaian XS-5XL, badge koleksi, serta pengurutan harga dan rilisan terbaru.
7. **Mesin Ekspedisi Hibrida (Live Carrier RajaOngkir Komerce, Biteship & Fallback Matriks Otomatis)**:
   - Pencarian tujuan otomatis (*typeahead lookup*) untuk kota/kecamatan/kode pos domestik dan negara internasional.
   - Pilihan 4 mode operasional: `AUTO`, `RAJAONGKIR`, `BITESHIP`, dan `MATRIX`.
   - Live real-time rate calculator untuk kurir terkemuka (JNE, SiCepat, J&T, POS, TIKI, Anteraja, Paxel, DHL, FedEx, dll).
   - Fallback cerdas tanpa jeda (*seamless fallback*) ke matriks zona & berat jika API pihak ketiga belum diatur atau kuota habis.
   - Bilah progres bebas ongkir (*Free Shipping Progress Bar*) dinamis menuju ambang belanja gratis ongkir (default Rp 1.500.000).
8. **Slide-Over Cart Drawer & WhatsApp Checkout**:
   - Validasi kupon promo aktif (`WELCOME10`, `HEMAT50K`, `GLOBALSHIP`).
   - Generator draf pesan pemesanan otomatis dwibahasa ke WhatsApp merchant dengan nomor invoice unik sekuensial (`INV-YYYYMM-XXX`).
9. **Tautan Toko Marketplace & Media Sosial**: Akses cepat ke toko resmi di Shopee, Tokopedia, dan TikTok Shop per-produk, serta tautan kanal Instagram, TikTok, YouTube, Pinterest, dan WhatsApp.
10. **Generator Barcode SKU & Kode QR Produk**:
    - Barcode Code128 1D berbasis SVG murni untuk identifikasi SKU gudang.
    - Kode QR 2D interaktif yang langsung membuka deep-link produk.
    - Fitur Cetak Label Hangtag Fisik (@media print) berukuran standar industri 50mm x 90mm.
11. **Pelacak Pesanan & Bukti Bayar Mandiri**: Pencarian status transaksi via invoice dan WhatsApp, formulir unggah struk transfer ke Google Drive, serta pengajuan tukar ukuran (*size exchange* / refund `RTR-YYYYMM-XXX`).
12. **Hosting Foto Produk & Galeri Varian Warna Google Drive (Live Color Swapping)**:
    - Pengelola toko dapat mengunggah foto produk utama dan foto varian warna berbeda langsung ke Google Drive via fungsi `uploadProductImage` dengan kompresi otomatis di sisi klien.
    - Pada kartu katalog dan modal detail produk, memilih warna swatch langsung menukar foto produk utama ke foto warna yang sesuai secara halus (fade 150ms), dilengkapi deretan thumbnail foto warna.
13. **Header Sticky Terpadu & Aksesibilitas Kontrol Permanen**:
    - Kontainer sticky terpadu (`sticky top-0 z-40`) yang menempel kokoh pada viewport saat digulir ke posisi mana pun di halaman, dilengkapi elevasi bayangan dinamis (`shadow-md`).
    - Pemilih Valas (8 mata uang dunia) dan tombol Tas Belanja tetap dapat diakses secara instan oleh pelanggan di seluruh perangkat (desktop dan ponsel) tanpa perlu repot menggulir kembali ke atas (*zero scroll back*).
14. **Sistem Animasi Mikro & Interaksi Taktil Proporsional (MOTION 2)**:
    - Efek elevasi kartu produk (*card lift -3px*), zoom foto produk halus (*scale 105%*), dan bilah aksi cepat (*quick view*) saat kursor berada di atas kartu.
    - Animasi kemunculan bertahap (*smooth scroll reveal*) dengan `IntersectionObserver` saat kartu busana memasuki layar.
    - Umpan balik taktil pop (*badge bounce pop*) pada ikon tas belanja dan wishlist saat item ditambahkan, serta animasi slide-in pada notifikasi toast.
    - Animasi transisi dialog modal lembut (*scale & fade enter*) dan laci keranjang belanja (*smooth drawer slide*).

### Dashboard Admin (RBAC Berbasis PIN)
1. **Role-Based Access Control (RBAC)**:
   - **Super Admin**: Akses penuh ke seluruh menu dan pengaturan global. Tetapkan PIN unik sebelum login pertama.
   - **Store Manager**: Akses katalog produk, stok varian SKU, pesanan, kampanye, dan ekspor feed katalog. Tambahkan akun staff melalui Pengaturan.
   - **Customer Service**: Akses pemrosesan pesanan, bukti transfer, antrean retur, dan direktori pelanggan. Tambahkan akun staff melalui Pengaturan.
2. **Ringkasan KPI 4 Metrik**: Total Pendapatan, Total Pesanan, Unit Terjual, dan Jumlah Pelanggan.
3. **Manajemen Pesanan & Konfirmasi Ongkir Manual**: Input biaya ongkos kirim manual secara inline yang langsung mengkalkulasi ulang *Grand Total*, pratinjau bukti transfer gambar, dan progresi status bertahap.
4. **Analisis Penjualan, Corong Konversi & Atribusi UTM**:
   - Grafik batang corong konversi 4 tahap (*Product Views* -> *Add to Cart* -> *WA Checkout* -> *Order Completed*).
   - Analisis sumber trafik dan efektivitas iklan (*UTM Source*, *Campaign*, *gclid*, *fbclid*, *ttclid*).
5. **Ekspor Feed Katalog Produk CSV**: Ekspor satu-klik untuk 3 saluran iklan utama: **Google Merchant Center CSV**, **Meta Catalog CSV**, dan **TikTok Catalog CSV**.
6. **Panel Diagnostik Piksel Langsung (Live Diagnostics)**: Panel pemantau status koneksi piksel iklan dan rekaman 10 aktivitas event pelacakan real-time.
7. **Manajemen Foto & Galeri Varian Warna Google Drive**: Input foto utama dan deretan foto warna pakaian per produk (`+ Tambah Foto Warna Lain`) yang langsung diunggah ke Google Drive dan dinormalisasi ke URL Google CDN berkecepatan tinggi.
8. **Modul Operasional Lengkap**: Manajemen Kupon, Direktori Pelanggan, Editor Kampanye & Bundling, Antrean Retur/Refund, Cetak Hangtag Massal, System Audit Log, serta **Tab 12 Panduan & Infografis** (khusus **Super Admin**) yang memuat diagram interaktif alur pembelian/penjualan dan matriks RBAC staff.

---

## Technical SEO, GEO, AI Search & Tracking Integrations

- **Aset SEO & GEO Lengkap**: `robots.txt` ramah perayap mesin pencari & AI search (`Googlebot`, `Bingbot`, `Google-Extended`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Applebot-Extended`), `llms.txt` sesuai standar `llmstxt.org`, `sitemap.xml` (25 URL mencakup `/`, `?view=home`, `llms.txt`, `BND-001`..`BND-003`, `PRD-001`..`PRD-019`), `og-image.jpg` (1200x630), URL kanonikal, dan tag OpenGraph / Twitter Cards dinamis (`doGet(e)` server-side + `updateDynamicOgAndSeoTags()`).
- **Data Terstruktur Schema.org (JSON-LD `@graph`)**: Menyediakan skema `Organization`, `OnlineStore` (`hasMerchantReturnPolicy` & `shippingDetails`), `WebSite` dengan SearchAction, `ItemList`, `Event`, dan skema dinamis `Product` / `Offer`.
- **Integrasi Piksel Iklan Terpadu**:
  - Google Analytics 4 (`GA4_MEASUREMENT_ID`)
  - Google Ads Conversion & Remarketing (`GOOGLE_ADS_ID`, `GOOGLE_ADS_CONVERSION_LABEL`)
  - Google Tag Manager (`GTM_ID`)
  - Meta / Facebook Pixel (`META_PIXEL_ID`)
  - TikTok Pixel (`TIKTOK_PIXEL_ID`)
- **Google Consent Mode v2**: Banner persetujuan cookie ramping dengan status default `denied` hingga disetujui pengunjung.

---

## Struktur Berkas Repositori

```
AryaStore/
├── index.html                        # Dual-View SPA (Linktree / + Monochrome Storefront ?view=home + Admin Console 12 Tab)
├── code.gs                           # Server-Side Backend API (LockService, Server-side price/coupon/Jastip check, doGet OG, Drive)
├── setup.gs                          # Skrip inisialisasi skema 10 sheet (Orders 24 kol, Coupons 7 kol, 3 bundle, idempotent seed v3.2)
├── logo.svg / favicon.svg            # Identitas logo & favicon Monochrome Gallery (Archivo bold italic)
├── icon-192.png / icon-512.png       # Ikon raster Admin PWA
├── og-image.jpg                      # Banner OpenGraph default (1200x630)
├── admin-manifest.webmanifest        # Manifest Admin PWA (start_url ./?admin=1, standalone)
├── sw.js                             # Service Worker Admin PWA
├── PRD.md                            # Product Requirements Document 2-Zona (Blueprint & Living Context v3.2)
├── design.md                         # Sistem desain visual Monochrome Gallery, Linktree #333333 & antislop v3.2
├── AGENTS.md                         # Panduan rekayasa sistem, kontrak pengembang, dan konvensi teknis v3.2
├── PROJECT_DOCS_CHECKLIST.md         # Peta lengkap dokumen pengembangan proyek (Fase 0 sampai Fase 7)
├── infografis-alur-transaksi.html    # Infografis interaktif alur belanja & penjualan (100% bahasa sehari-hari)
├── infografis-alur-admin.html        # Infografis interaktif alur kerja staff (?scope=cs|manager|all, bahasa sehari-hari)
├── docs/                             # Paket dokumen klien (00_KICKOFF..07_GO_LIVE, Portal 8-Halaman, Form Data, Visual Editorial)
├── robots.txt                        # Kebijakan perayapan mesin pencari & AI crawlers + pointer ke sitemap
├── llms.txt                          # Ringkasan terstruktur Markdown standar llmstxt.org untuk AI Search / GEO
├── sitemap.xml                       # Indeks peta situs XML 25 URL (/, ?view=home, llms.txt, BND-001..003, PRD-001..019)
└── README.md                         # Dokumentasi arsitektur, panduan konfigurasi & panduan deploy (file ini)
```

### Dokumentasi Klien, Presentasi & Tata Kelola Proyek
- **Peta Dokumen Lengkap**: [PROJECT_DOCS_CHECKLIST.md](./PROJECT_DOCS_CHECKLIST.md)
- **Infografis Teknis Interaktif (Standalone & Tersemat di Admin Tab 12)**: [infografis-alur-transaksi.html](./infografis-alur-transaksi.html) & [infografis-alur-admin.html](./infografis-alur-admin.html) (`?scope=cs|manager|all`)
- **Visual Editorial Presentasi Klien (HTML + PNG)**: [infografis-klien-editorial-website.html](./docs/infografis-klien-editorial-website.html) ([PNG](./docs/infografis-klien-editorial-website.png)), [infografis-klien-editorial-admin.html](./docs/infografis-klien-editorial-admin.html) ([PNG](./docs/infografis-klien-editorial-admin.png)), & Slide 03 Panduan Masuk Admin & List Fitur Sederhana [infografis-klien-panduan-admin.html](./docs/infografis-klien-panduan-admin.html) ([PNG](./docs/infografis-klien-panduan-admin.png))
- **PDF Panduan Gabungan Siap Kirim Klien (3 Halaman)**: [Panduan-Website-dan-Admin-AryaStore-untuk-Klien.pdf](./docs/Panduan-Website-dan-Admin-AryaStore-untuk-Klien.pdf) (berisi Alur Website, Alur Tim Admin, Cara Masuk Ruang Admin `?admin=1`, serta List Fitur Sederhana)
- **Portal Dokumen Klien Terpadu v3.2 (8-Halaman RBAC + Invoice Builder + Drive Asset Upload + Review Loop + Export Pack v3.2)**: [portal-klien.html](./docs/portal-klien.html) ([Live](https://sisigitadi.github.io/AryaStore/docs/portal-klien.html)) & backend GAS 6-sheet [portal-backend.gs](./docs/portal-backend.gs) (terhubung langsung dari Admin Tab 12 khusus Super Admin via `#admin-superadmin-portal-card`)
- **Formulir Isian Data Toko Klien (Standalone)**: [FORM_ISIAN_DATA_KLIEN.md](./docs/FORM_ISIAN_DATA_KLIEN.md) & versi web interaktif [form-isian-data-klien.html](./docs/form-isian-data-klien.html)
- **Paket Dokumen Proyek Fase 0 sampai Fase 7**: [00_KICKOFF_CHARTER_DAN_MILESTONE_TIMELINE.md](./docs/00_KICKOFF_CHARTER_DAN_MILESTONE_TIMELINE.md), [01_PROPOSAL_DAN_SOW_KLIEN.md](./docs/01_PROPOSAL_DAN_SOW_KLIEN.md), [02_CLIENT_ONBOARDING_ASET_DAN_KREDENSIAL.md](./docs/02_CLIENT_ONBOARDING_ASET_DAN_KREDENSIAL.md), [03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md](./docs/03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md), [04_QA_UAT_DAN_SIGN_OFF.md](./docs/04_QA_UAT_DAN_SIGN_OFF.md), [05_BAST_SERAH_TERIMA_AKSES_DAN_SLA.md](./docs/05_BAST_SERAH_TERIMA_AKSES_DAN_SLA.md), [06_SOP_OPERASIONAL_STAFF_DAN_INSIDEN.md](./docs/06_SOP_OPERASIONAL_STAFF_DAN_INSIDEN.md), dan [07_CHECKLIST_GO_LIVE_CUTOVER_DAN_ADMIN_PWA.md](./docs/07_CHECKLIST_GO_LIVE_CUTOVER_DAN_ADMIN_PWA.md)

---

## Panduan Deployment ke Google Apps Script (100% Serverless Gratis)

Aplikasi ini dapat dipublikasikan menggunakan backend serverless Google Sheets & Google Apps Script:

### 1. Buat Spreadsheet Baru
1. Buka [Google Sheets](https://sheets.new).
2. Beri nama spreadsheet: **AryaStore Database**.

### 2. Buka Apps Script Editor
1. Klik menu **Extensions (Ekstensi)** > **Apps Script**.
2. Beri nama proyek: **AryaStore Engine**.

### 3. Salin Kode Proyek
1. Buka file **`Code.gs`**, hapus isinya, dan tempelkan seluruh isi dari [`code.gs`](./code.gs).
2. Klik tanda **`+`** di samping *Files* > pilih **Script**, beri nama **`setup`**, lalu tempelkan isi dari [`setup.gs`](./setup.gs).
3. Klik tanda **`+`** di samping *Files* > pilih **HTML**, beri nama **`index`**, lalu tempelkan seluruh isi dari [`index.html`](./index.html).
4. **Anti-Terpotong Saat Paste**: Karena berkas `code.gs` (7.860 baris) dan `index.html` (20.944 baris) berukuran besar, salin utuh via PowerShell (`Get-Content -Raw -Encoding UTF8 "<file>" | Set-Clipboard`), lalu di editor Apps Script tekan **`Ctrl + A`**, **`Delete`**, **`Ctrl + V`**, dan pastikan baris paling bawah sudah menampilkan penutup `getExistingColumnValues` (`code.gs`) serta `</script>` (`index.html`) sebelum menekan **`Ctrl + S`**.

### 4. Inisialisasi & Upgrade Database (1-Click, Safe Rightmost-Append)
- Pilih fungsi **`setupDatabase`** dari dropdown fungsi di bilah atas Apps Script, lalu klik **Run (Jalankan)**.
- Izinkan otorisasi akses akun Google Anda.
- Spreadsheet Anda otomatis terisi 10 sheet lengkap beserta 19 artikel fashion terkurasi awal, varian ukuran XS s.d. 5XL, paket bundling, kupon diskon, dan seluruh parameter pengaturan toko.
- **Upgrade Database Eksisting (v2.x / v3.0 / v3.1 ke v3.2)**: Menjalankan `setupDatabase()` pada database yang sudah berisi data produksi bersifat aman dan idempoten: sistem tidak memanggil `clear()`, hanya menambahkan kolom baru di sisi paling kanan (*rightmost append*: `Products` 16 kolom, `Orders` 24 kolom dengan `customer_province` dan `customer_address_json`, `Coupons` 7 kolom dengan `rules_json`), paket `BND-003`, serta kunci `Settings` v3.2 (`LINKS_PAGE_CONFIG_JSON`, `WA_CS_*`, `COLLAB_EVENTS_JSON`, `STAFF_ACCOUNTS_JSON`, `JASTIP_CONFIG_JSON`, `OG_*`) tanpa menimpa data toko Anda.

### 5. Deploy sebagai Web App Publik
1. Klik tombol **Deploy** di pojok kanan atas > pilih **New deployment**.
2. Klik ikon gerigi > pilih **Web app**.
3. Atur konfigurasi:
   - **Execute as**: `Me (email-anda@gmail.com)`
   - **Who has access**: `Anyone` (agar dapat diakses pelanggan umum).
4. Klik **Deploy** dan salin **Web App URL** Anda.
5. **Memperbarui Deployment yang Sudah Ada**: Klik **Deploy > Manage deployments > ikon pensil (Edit) > Version: New version > Deploy** setiap kali memperbarui `code.gs` atau `index.html`.

### Bootstrap PIN Admin Pertama
`setupDatabase()` sengaja membuat konfigurasi PIN kosong agar tidak ada kredensial bawaan yang dapat ditebak. Setelah inisialisasi, buka tab `Settings` pada spreadsheet, cari baris `PIN_SUPER_ADMIN`, dan isi kolom `Value` dengan PIN unik milik pemilik (**4-32 karakter**, mendukung angka maupun alfanumerik, misalnya PIN 12 karakter). Fungsi `updateSettings()` memaksa format teks polos (`@`) di Google Sheets agar angka `0` di depan atau PIN panjang tidak terpotong. Setelah web app dideploy, login sebagai Super Admin lalu buat akun staff di Pengaturan. PIN Manager dan Customer Service cadangan bersifat opsional.

---

## Konfigurasi Toko, Integrasi Ekspedisi & Piksel Iklan (Admin Settings)

Setelah masuk ke Dashboard Admin menggunakan PIN Super Admin yang telah ditetapkan, Anda dapat mengonfigurasi parameter sistem pada tab **Pengaturan**:
1. **Nomor WhatsApp**: Ubah `WA_NUMBER` dengan nomor tujuan transaksi (format internasional tanpa tanda plus, contoh: `6281234567890`).
2. **Integrasi Ekspedisi Live (RajaOngkir & Biteship)**:
   - **Mode Ekspedisi (`SHIPPING_PROVIDER`)**: Pilih salah satu dari 4 opsi:
     - `AUTO` (Rekomendasi): Memprioritaskan tarif live RajaOngkir atau Biteship, dengan fallback otomatis ke Matriks Zona jika kunci API belum disetel atau koneksi gagal.
     - `RAJAONGKIR`: Khusus live rate Komerce RajaOngkir v2.
     - `BITESHIP`: Khusus live rate Biteship v1.
     - `MATRIX`: Murni kalkulasi tabel zona & berat tanpa memerlukan API key eksternal.
   - **Setup RajaOngkir (Komerce API v2)**:
     - Daftar akun di `komerce.id` atau `rajaongkir.com` dan salin API Key Anda.
     - Masukkan API Key ke kolom `RAJAONGKIR_API_KEY`.
     - Masukkan ID Kecamatan asal pengiriman ke `RAJAONGKIR_ORIGIN_ID` (default: `17470` untuk Jakarta Selatan).
     - Atur kurir domestik (`RAJAONGKIR_COURIERS_DOMESTIC`) dan internasional (`RAJAONGKIR_COURIERS_INTL`).
     - Tekan tombol **"Uji Koneksi RajaOngkir"** untuk memvalidasi status koneksi server.
   - **Setup Biteship API v1**:
     - Daftar di `biteship.com`, buka menu Integrasi/API, dan salin Secret Key / API Key Anda.
     - Masukkan API Key ke kolom `BITESHIP_API_KEY`.
     - Masukkan kode pos gudang asal ke `BITESHIP_ORIGIN_POSTAL_CODE` (default: `12190`).
     - Tentukan daftar kurir aktif di `BITESHIP_COURIERS`.
     - Tekan tombol **"Uji Koneksi Biteship"** untuk memvalidasi integrasi.
   - **Editor Matriks Tarif Zona (`SHIPPING_RATES_JSON`)**:
     - Kolom editor JSON langsung untuk mengubah tarif flat dan tarif per-kg 8 zona domestik dan 8 zona internasional secara fleksibel.
     - Atur batas belanja bebas ongkir pada `FREE_SHIPPING_THRESHOLD_IDR` (default: Rp 1.500.000).
3. **Piksel Pelacak Digital**: Masukkan ID akun Anda untuk GA4, Google Ads, GTM, Meta Pixel, atau TikTok Pixel. Tag pelacak akan aktif secara otomatis.
4. **Mata Uang & Kurs**: Perbarui nilai tukar valuta asing pada kolom `CURRENCY_RATES_JSON`.
5. **Marketplace & Sosial**: Isi tautan toko Shopee, Tokopedia, TikTok Shop, serta akun Instagram dan media sosial brand Anda.
6. **Folder Google Drive Foto Produk**: Sesuaikan `DRIVE_PRODUCTS_FOLDER_NAME` (default: `ARYASTORE_PRODUCTS`) untuk menentukan nama folder Google Drive penampung foto katalog produk, varian warna, dan galeri acara kolaborasi.
7. **Multi-Akun Staff, Linktree, Jastip & OG Preview (Tab 11 Super Admin)**:
   - Kelola banyak akun **Store Manager** & **Customer Service** (PIN unik, nama staff, dan nomor WhatsApp tiap petugas CS; Super Admin tetap terkunci 1 akun utama).
   - Atur tombol dan profil **Linktree (`/`)** melalui *Linktree Bio-Link Manager*, konfigurasi biaya **Jastip**, serta **Main OG Preview Editor + Live Card Simulator**.

---

## Palet Warna & Tipografi (v3.2 Monochrome Gallery + Linktree)

- **Canvas / Card**: `#FFFFFF` (Pure White untuk etalase, kartu produk `.shadow-card`, header, dan modal)
- **Subtle Surface**: `#F5F5F5` (Bingkai foto, sidebar filter, bar ringkasan cart, header tabel admin)
- **Linktree Matte Surface**: `#333333` (Kanvas gerbang Linktree `/` dengan pil tautan garis putih dan dock putih bawah)
- **Dark Surface**: `#1C1C1C` (Footer matte, strip pengumuman kondisional, badge diskon tajam `0px`)
- **Primary Ink**: `#000000` (Judul artikel ALL-CAPS, tajuk aktif, harga final)
- **Primary CTA**: `#5E5D5D` (Tombol utama `Buy It Now`, `Add to Cart`, FAB dengan teks `#FFFFFF`, hover `#404040`)
- **Muted & Strikethrough**: `#525252` (Teks sekunder & aksen harga diskon, rasio 7.81:1), `#737373` (Harga coret & border input, rasio 4.74:1)
- **Badge & Status**: `In Stock` `#E5E5E5` / `#1C1C1C` (13.53:1), `SOLD OUT` / Danger `#B91C1C` (6.47:1)
- **Typography**: Display uppercase **Archivo** berpadu dengan UI & angka `tabular-nums` **Plus Jakarta Sans**.
- **Dial Desain**: **ENERGY 2 / RHYTHM 2 / MOTION 2** (Estetika galeri monokrom tegas, seimbang, dengan transisi terukur).

---

## Lisensi & Hak Cipta

Dikelola secara independen oleh **AryaStore**. Kepatuhan standar rekayasa sistem RetroBOT v3.2 dan antislop.
#   c r o o s f a i t h d e v o t i o n  
 