# Checklist Go-Live Cutover, Keamanan Produksi & Panduan Admin PWA (v3.2.0)

> **Verifikasi Akhir Sebelum Peluncuran Publik & Instalasi Aplikasi Admin**  
> Proyek: **AryaStore E-Commerce Engine v3.2.0**  
> Tampilan Interaktif Portal: [Portal Klien - Halaman Go-Live](./portal-klien.html?page=golive)  
> Penanggung Jawab: **Tech Lead / Super Admin & Klien** | Tanggal Cutover: `[DD/MM/YYYY]`

Dokumen ini wajib dijalankan berurutan dari Bagian 1 sampai Bagian 7 sebelum tautan toko disebarluaskan kepada pelanggan umum.

---

## 1. Rotasi Kredensial & Pengamanan Multi-Akun RBAC (WAJIB)

> [!CAUTION]
> **BLOKIR PELUNCURAN JIKA BELUM SELESAI**: Website tidak boleh dipublikasikan ke pelanggan jika `PIN_SUPER_ADMIN` masih kosong, masih memakai kombinasi lemah/mudah ditebak, atau ada akun staf dengan PIN kosong/duplikat.

1. **Atur PIN Super Admin & Opsional PIN Cadangan di Sheet `Settings` (atau Admin Tab 11)**:
   - [ ] `PIN_SUPER_ADMIN`: mulai kosong (`""`) saat instalasi baru; isi dengan PIN unik baru (`4-32` karakter rahasia milik Owner, mendukung angka maupun alfanumerik dan tersimpan dalam format teks polos `@`) sebelum login pertama.
   - [ ] `PIN_STORE_MANAGER`: biarkan kosong (`""`) bila memakai `STAFF_ACCOUNTS_JSON`, atau isi dengan kombinasi acak kuat jika diperlukan sebagai cadangan.
   - [ ] `PIN_CUSTOMER_SERVICE`: biarkan kosong (`""`) bila memakai `STAFF_ACCOUNTS_JSON`, atau isi dengan kombinasi acak kuat jika diperlukan sebagai cadangan.
2. **Buat & Verifikasi Akun Staf di `STAFF_ACCOUNTS_JSON` (Multi-Account RBAC)**:
   - [ ] Tambahkan akun **Store Manager** melalui Admin Console > Tab 11 (`Pengaturan Toko`) dengan nama operator dan PIN unik masing-masing.
   - [ ] Tambahkan akun **Customer Service** dengan nama operator, PIN unik, dan nomor `whatsapp_no` berformat `628...` sesuai nomor WA aktif masing-masing petugas CS.
   - [ ] Pastikan **tepat 1 akun Super Admin terkunci** (sistem backend `validateStaffAccountsAndPins_` menolak setiap entri bertipe `Super Admin` di dalam `STAFF_ACCOUNTS_JSON`) dan **tidak ada PIN kembar** antar seluruh staff maupun dengan `PIN_SUPER_ADMIN`.
3. **Audit Respon Publik `getPublicConfig()`**:
   - [ ] Buka DevTools Browser (`Network` / `Console`) pada storefront publik dan pastikan respons `getPublicConfig()` **TIDAK** memuat `PIN_SUPER_ADMIN`, `PIN_STORE_MANAGER`, `PIN_CUSTOMER_SERVICE`, `STAFF_ACCOUNTS_JSON`, `RAJAONGKIR_API_KEY`, `BITESHIP_API_KEY`, `DRIVE_FOLDER_NAME`, maupun `DRIVE_PRODUCTS_FOLDER_NAME`.
   - [ ] Pastikan `CS_WHATSAPP_CONTACTS` hanya memaparkan `{id, name, whatsapp_no}` dari akun CS aktif tanpa pernah mengirim PIN.
4. **Pengamanan Portal Dokumen Klien (Jika Aktif)**:
   - [ ] Ganti `ADMIN_PIN` di [`docs/portal-backend.gs`](./portal-backend.gs) / tab `Settings` spreadsheet portal dari nilai bawaan awal, serta tutup atau beri `access_pin` pada halaman proyek klien bila tidak lagi diperlukan.

---

## 2. Verifikasi Kurir Live & Matriks Ongkos Kirim

1. **Konfigurasi Penyedia Ekspedisi (`SHIPPING_PROVIDER`)**:
   - [ ] Periksa kunci `SHIPPING_PROVIDER` di **Admin Console > Tab 11 (`Settings`)**: pilih `AUTO`, `RAJAONGKIR`, `BITESHIP`, atau `MATRIX`.
   - [ ] Jika memakai **RajaOngkir Komerce v2**: pastikan `RAJAONGKIR_API_KEY`, `RAJAONGKIR_ORIGIN_ID` (default `17470`), `RAJAONGKIR_COURIERS_DOMESTIC`, dan `RAJAONGKIR_COURIERS_INTL` terisi benar, lalu klik tombol **Uji Koneksi RajaOngkir** dan pastikan hasil `OK`.
   - [ ] Jika memakai **Biteship v1**: pastikan `BITESHIP_API_KEY`, `BITESHIP_ORIGIN_POSTAL_CODE` (default `12190`), dan `BITESHIP_COURIERS` terisi benar, lalu klik tombol **Uji Koneksi Biteship** dan pastikan hasil `OK`.
   - [ ] Uji **Fallback `MATRIX`**: simulasikan pencarian tujuan domestik dan internasional dengan mode `MATRIX` (atau saat mode `AUTO`) untuk memastikan estimasi biaya dari `SHIPPING_RATES_JSON` dan ambang gratis ongkir `FREE_SHIPPING_THRESHOLD_IDR` (default `1500000`) bekerja tanpa error.

---

## 3. Verifikasi Dual-View Routing: Linktree `/` (`#333333`) & Storefront (`?view=home`)

1. **Halaman Gerbang Linktree (`/`)**:
   - [ ] Buka URL root tanpa query parameter (`/`) dan pastikan `#linktree-view` tampil berlatar matte `#333333`, menampilkan foto profil lingkaran, bio ID/EN, tombol tautan berbingkai putih (`LINKS_PAGE_CONFIG_JSON`), ikon media sosial, video YouTube opsional, serta **Bottom Dock Putih** dengan 3 thumbnail paket bundling (`BND-001` s.d. `BND-003`) dan tombol masuk ke Beranda Toko (`?view=home`).
2. **Storefront Monochrome Gallery (`?view=home`, `#home`, `?product=`, `?bundle=`, `?event=`)**:
   - [ ] Klik tombol masuk toko dari Linktree dan akses langsung `?view=home`: pastikan hero carousel (`HERO_SLIDES_JSON`), strip announcement, tab `ALL PRODUCTS | DISCOUNT | BUNDLES`, filter 3-keadaan, dan 19 produk / 116 SKU (`XS`-`5XL`, `EU 39`-`44`) merender sempurna.
   - [ ] Uji tautan deep-link `?product=PRD-001`, `?bundle=BND-001`, dan `?event=EVT-001` membuka item terkait dengan benar.
3. **Layanan Konsultasi WhatsApp CS (Floating Home & Inline Product)**:
   - [ ] Di halaman Beranda (`?view=home`), klik tombol mengambang WhatsApp CS di pojok kanan bawah (`#floating-wa-cs-btn`) -> pastikan `#wa-cs-dispatch-modal` terbuka, daftar petugas CS aktif tampil, dan teks pesan memakai `WA_CS_HOME_TEMPLATE` / `_EN`.
   - [ ] Buka detail produk (`#product-detail-modal`) maupun Quick-Buy (`#quick-buy-modal`), ubah warna dan ukuran, lalu klik **Tanya CS via WhatsApp** -> pastikan panel `#pdp-wa-cs-inline-panel` / `#qb-wa-cs-inline-panel` muncul **langsung di dalam modal produk** dengan teks pesan terinterpolasi (`{product_name}`, `{sku}`, `{color}`, `{size}`, `{price}`, `{product_url}`).
4. **Collab Events & 6 Jenis Promo**:
   - [ ] Cek seksi `#collab-events-section` menampilkan 3 acara kolaborasi (`EVT-001`..`EVT-003`) dan modal lookbook `#collab-event-modal` dapat dibuka serta ditutup dengan `ESC`.
   - [ ] Uji validasi kupon untuk seluruh 6 tipe promo (`Coupons` 7 kolom): `PERCENT`, `FIXED`, `BOGO`, `CHANNEL_EXCLUSIVE`, `SOCIAL_FOLLOW`, dan `FREE_SHIPPING`, serta chip promo 1-klik di `#cart-drawer`.

---

## 4. Verifikasi Jastip 3-Mode Pembayaran & Checkout 38 Provinsi

1. **Alamat Baku 38 Provinsi (`Orders` 24 Kolom)**:
   - [ ] Buka `#cart-drawer`, pilih tujuan Domestik, dan pastikan dropdown **Provinsi** memuat lengkap **38 Provinsi Indonesia** yang terpetakan ke zona ongkir, serta kolom alamat terstruktur tersimpan ke `Orders` kolom `customer_province` (`22`) dan `customer_address_json` (`23`).
   - [ ] Uji alur tujuan Internasional dengan negara tujuan dan kode pos luar negeri.
2. **Pengiriman Jastip (`JASTIP_CONFIG_JSON`)**:
   - [ ] Pilih opsi pengiriman **Jastip** (uji domestik & internasional) dan pastikan rincian biaya (`base_fee`, `fee_pct`, `per_kg`, batas min/max) serta catatan batch (`batch_note`) tampil transparan.
   - [ ] Uji ketiga metode pembayaran Jastip:
     - `FULL_PREPAID` (Bayar Lunas)
     - `DP_50` (DP 50%)
     - `SPLIT_RUNNER` (Bagi Bayar Kurir / Runner)
   - [ ] Selesaikan 1 pesanan uji: pastikan `createOrder` menghasilkan nomor `INV-YYYYMM-XXX`, stok SKU berkurang di `ProductVariants`, modal konfirmasi anti-popup-blocker muncul dengan tombol buka WhatsApp yang berfungsi, lalu batalkan order uji tersebut di Admin Tab 3 agar stok kembali normal.

---

## 5. Verifikasi SEO, GEO (`llms.txt`), Sitemap & Dynamic OG (`doGet(e)`)

1. **Berkas Statis SEO & AI Search**:
   - [ ] Verifikasi akses HTTP 200 untuk [`../robots.txt`](../robots.txt) (memuat izin `Googlebot`, `Bingbot`, `Google-Extended`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Applebot-Extended`, dan baris `Sitemap:`).
   - [ ] Verifikasi [`../sitemap.xml`](../sitemap.xml) memuat 25 URL lengkap (`/`, `?view=home`, `llms.txt`, `BND-001`..`BND-003`, `PRD-001`..`PRD-019`) dengan tag `hreflang` `id`/`en`.
   - [ ] Verifikasi [`../llms.txt`](../llms.txt) memuat ringkasan katalog, kategori, dan kontak brand sesuai data toko klien (bukan placeholder).
   - [ ] Verifikasi [`../og-image.jpg`](../og-image.jpg) berukuran `1200 x 630 px`, [`../logo.svg`](../logo.svg), dan [`../favicon.svg`](../favicon.svg) tampil tajam.
2. **Dynamic Server-Side OpenGraph (`doGet(e)`) & Live OG Simulator**:
   - [ ] Buka **Admin Tab 2 (`Products`)** atau **Tab 11 (`Settings`)** dan cek **Live OG Preview Simulator** untuk global (`OG_TITLE`, `OG_DESCRIPTION`, `OG_IMAGE_URL`) maupun override per produk (`PRODUCT_OG_OVERRIDES_JSON`).
   - [ ] Uji URL produksi dengan parameter `?product=PRD-001` dan `?bundle=BND-001` menggunakan *View Source* atau debugger OG (Facebook Sharing Debugger / WhatsApp preview) untuk memastikan tag `<meta property="og:*">` dan `<meta name="twitter:*">` terisi dinamis oleh `doGet(e)`.
3. **Piksel Pelacak & Consent Mode v2**:
   - [ ] Pastikan banner persetujuan cookie (`#cookie-consent-banner`) tampil pada kunjungan pertama dan posisi `#floating-wa-cs-btn` / `#quick-account-fab` otomatis terangkat rapi di atas banner tanpa menumpuk.
   - [ ] Cek panel **Live Diagnostics** di Admin Tab 11 untuk memastikan event GA4 / GTM / Google Ads / Meta / TikTok tercatat saat tombol Consent disetujui.

---

## 6. Verifikasi Google Drive, Admin Console 12-Tab & Ekspor KPI

1. **Izin Folder Google Drive**:
   - [ ] Pastikan folder `ARYASTORE_PAYMENTS` dan `ARYASTORE_PRODUCTS` berada di akun Google pemilik database dan file yang diunggah melalui [`uploadPaymentProof` / `uploadProductImage` / `uploadBundleImage` / `uploadHeroImage`] otomatis memiliki akses *Anyone with link can view*.
   - [ ] Uji unggah bukti transfer melalui `#order-tracker-modal` menggunakan kombinasi nomor invoice + nomor WA yang cocok (pastikan ditolak jika nomor WA tidak cocok).
2. **Verifikasi 12 Tab Admin Console & Role-Scoped Tab 12**:
   - [ ] Login sebagai **Customer Service**: akses 4 tab (`Overview` tersanitasi omzet, `Orders`, `Returns`, `Customers`) + Tab 12 (`?scope=cs`). Pastikan `#admin-superadmin-portal-card` tersembunyi.
   - [ ] Login sebagai **Store Manager**: akses 8 tab (`Overview`, `Products`, `Orders`, `Returns`, `Coupons`, `Bundles` + Collab Events, `Content`, `Analytics` PII tersanitasi) + Tab 12 (`?scope=manager`). Pastikan `#admin-superadmin-portal-card` tersembunyi.
   - [ ] Login sebagai **Super Admin**: akses penuh 12 tab (`+ Customers`, `AuditLogs`, `Settings`, Tab 12 `?scope=all` + `#admin-superadmin-portal-card`), serta uji **Analisa Provinsi** (Tab 1 & Tab 9) dan **Unduh Laporan KPI 6 Format** (Google Sheets, Excel `.xlsx`, CSV, Markdown `.md`, PDF, JSON).

---

## 7. Panduan Instalasi Admin Console sebagai Aplikasi PWA (`./?admin=1`)

AryaStore v3.2.0 menyediakan **Admin PWA (Progressive Web App)** yang langsung membuka jendela Login Admin (`./?admin=1`) dengan ikon khusus (`icon-192.png` & `icon-512.png`), manifest (`admin-manifest.webmanifest`), dan Service Worker (`sw.js`) yang mem-bypass domain Google Apps Script agar data pesanan selalu live.

### A. Android (Google Chrome / Microsoft Edge)
1. Buka URL Admin langsung di Chrome Android: `<URL_TOKO>/?admin=1` (contoh: `https://sisigitadi.github.io/AryaStore/?admin=1`).
2. Setelah jendela `#admin-login-modal` muncul, ketuk tombol **Install Aplikasi Admin** di dalam modal login atau di header konsol admin setelah masuk (jika browser memunculkan banner *beforeinstallprompt*).
3. Alternatif manual: ketuk ikon menu titik tiga (`⋮`) di pojok kanan atas Chrome -> pilih **Tambahkan ke layar utama (Add to Home screen)** -> **Install aplikasi**.
4. Ikon **AryaStore Admin** akan muncul di laci aplikasi Android dalam mode *standalone* tanpa bilah URL browser.

### B. iPhone / iPad (iOS / iPadOS Safari)
1. Buka `<URL_TOKO>/?admin=1` menggunakan browser **Safari** (wajib Safari pada iOS agar instalasi PWA didukung penuh).
2. Ketuk tombol **Share** (ikon kotak dengan panah ke atas di bilah bawah/atas Safari).
3. Gulir ke bawah dan pilih **Tambah ke Layar Utama (Add to Home Screen)**.
4. Pastikan nama aplikasi terbaca **AryaStore Admin** dan ketuk **Tambah (Add)**.
5. Jalankan dari ikon di Home Screen untuk membuka Konsol Admin layar penuh.

### C. Desktop (Windows / macOS : Chrome atau Edge)
1. Buka `<URL_TOKO>/?admin=1` di Google Chrome atau Microsoft Edge.
2. Klik ikon **Install** (ikon layar dengan panah ke bawah) di sisi kanan bilah alamat (*address bar*), atau klik tombol **Install Aplikasi Admin** di header `#admin-view` / `#admin-login-modal`.
3. Konfirmasi dengan klik **Install**. Aplikasi akan terbuka di jendela desktop terpisah dan dapat disematkan (*Pin*) ke Taskbar Windows atau Dock macOS.

### D. Catatan Pembaruan Cache PWA (`sw.js`)
- Service Worker (`sw.js`) menerapkan strategi *network-first* untuk dokumen HTML dan *cache-first* untuk aset ikon/SVG/manifest lokal, serta **selalu melewati jaringan langsung** untuk `script.google.com` dan `googleusercontent.com`.
- Bila terjadi pembaruan kode aplikasi pada versi mendatang, lakukan *hard reload* (`Ctrl + Shift + R` di desktop atau tutup-buka ulang aplikasi PWA di ponsel) agar versi HTML terbaru segera aktif.

---

## Lembar Pengesahan Go-Live Cutover

| Verifikasi Utama | PIC Pemeriksa | Tanggal & Jam (WIB) | Status (`PASS`/`HOLD`) |
|---|---|---|---|
| Rotasi PIN Legacy & `STAFF_ACCOUNTS_JSON` + Audit `getPublicConfig()` | `[Nama Tech Lead / Owner]` | `[DD/MM/YYYY HH:mm]` | `[ ] PASS` |
| Linktree `/`, Storefront `?view=home`, WA CS, Jastip 38 Provinsi, 6 Promo | `[Nama QA / Manager]` | `[DD/MM/YYYY HH:mm]` | `[ ] PASS` |
| SEO/GEO (`robots.txt`, `sitemap.xml`, `llms.txt`), Dynamic OG & Piksel | `[Nama Tech Lead]` | `[DD/MM/YYYY HH:mm]` | `[ ] PASS` |
| Instalasi Admin PWA (`./?admin=1`) di Perangkat Staff | `[Nama Admin / CS]` | `[DD/MM/YYYY HH:mm]` | `[ ] PASS` |
