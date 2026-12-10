# Panduan Rekayasa Agen Pengembang: AryaStore E-Commerce Engine

> **Standar Mutlak Rekayasa Sistem, Tata Kelola Repositori & Kontrak Agen AI Coding**  
> Mengikat seluruh agen pengembang (*docs-worker*, *setup-worker*, *backend-worker*, *ui-worker*, *verifier*, *catalog-auditor*)  
> Versi Kontrak: **v3.2.0 (Linktree Dual-View Routing, Floating & Product WA CS, Jastip 3-Payment & 38-Province Checkout, Collab Events, Future Promos, Multi-Account RBAC, Province KPI & 6-Format Export, Admin PWA, SEO/GEO/llms.txt & Dynamic OG)**  
> Kepatuhan Standar: **RetroBOT Core v3.2 & antislop Filter**

---

## 1. STRUKTUR & PERAN BERKAS REPOSITORI

Aplikasi dibangun menggunakan arsitektur serverless **Google Apps Script (GAS) + Google Sheets Database** yang dikemas ke dalam struktur file modular:

```
d:\Projects\Website E-commerce\
 ├── PRD.md                         # Sumber kebenaran tunggal spesifikasi produk & living context v3.2
 ├── design.md                      # Token visual Monochrome Gallery, Linktree #333333, Archivo + Jakarta Sans & antislop v3.2
 ├── AGENTS.md                      # Kontrak rekayasa agen, konvensi teknis, & panduan operasional (file ini)
 ├── README.md                      # Dokumentasi arsitektur, panduan konfigurasi deploy & operasional toko
 ├── logo.svg / favicon.svg         # Identitas logo & favicon Monochrome Gallery (Archivo bold italic)
 ├── icon-192.png / icon-512.png    # Ikon raster Admin PWA (192x192 & 512x512)
 ├── og-image.jpg                   # Banner pratinjau media sosial default (1200x630 Monochrome Gallery)
 ├── admin-manifest.webmanifest     # Manifest Admin PWA (start_url ./?admin=1, standalone)
 ├── sw.js                          # Service Worker Admin PWA (network-first HTML, cache-first aset statis)
 ├── robots.txt                     # Kebijakan perayapan bot mesin pencari & AI search crawlers + deklarasi sitemap
 ├── llms.txt                       # Ringkasan terstruktur Markdown standar llmstxt.org untuk AI Search / GEO
 ├── sitemap.xml                    # Indeks XML sitemap seluruh URL (/, ?view=home, llms.txt, BND-001..003, PRD-001..019)
 ├── setup.gs                       # Migrasi skema database 10 sheet & injeksi data awal (idempotent seed v3.2)
 ├── code.gs                        # Server-side API endpoints, pemetaan indeks kolom, server OG injection & LockService mutex
 ├── index.html                     # Single Page Application (Linktree /, Monochrome Storefront ?view=home + Admin Console 12 Tab)
 ├── PROJECT_DOCS_CHECKLIST.md      # Peta dokumen pengembangan proyek end-to-end (Fase 0 sampai Fase 7)
 ├── infografis-alur-transaksi.html # Infografis interaktif alur pembelian & penjualan (bahasa awam)
 ├── infografis-alur-admin.html     # Infografis interaktif alur kerja staff (?scope=cs|manager|all, bahasa awam)
 └── docs/                          # Paket dokumen klien, form isian data, form revisi, UAT, BAST/SLA, SOP & visual editorial
```

---

## 2. STANDAR REKAYASA SISTEM & GOOGLE APPS SCRIPT (GAS CONVENTIONS)

Seluruh agen yang menulis atau memodifikasi kode wajib mematuhi aturan deterministik berikut:

### 2.1 Pemetaan Kolom Berbasis Indeks Numerik Nol (Zero-Based Index Mapping v3.0)
- **Larangan Keras**: DILARANG KERAS mengakses nilai kolom menggunakan string nama header (contoh: `row['name']` atau `row['Harga']`).
- **Aturan Mutlak**: Seluruh pembacaan data baris array dua dimensi wajib menggunakan konstanta indeks numerik berbasis nol (`row[COL_PRODUCTS.NAME]`):

```javascript
const COL_PRODUCTS = {
  ID: 0,
  NAME: 1,
  CATEGORY: 2,
  BASE_PRICE: 3,
  BADGE: 4,
  DESCRIPTION: 5,
  IMAGE_URL: 6,
  CREATED_AT: 7,
  NAME_EN: 8,
  DESCRIPTION_EN: 9,
  WEIGHT_GRAM: 10,
  MARKETPLACE_LINKS_JSON: 11,
  COLOR_IMAGES_JSON: 12,
  COMPARE_AT_PRICE: 13,
  MATERIAL_SPECS_JSON: 14,
  HOVER_IMAGE_URL: 15
};

const COL_VARIANTS = {
  VARIANT_ID: 0,
  PRODUCT_ID: 1,
  SKU: 2,
  COLOR: 3,
  SIZE: 4,
  STOCK: 5,
  IMAGE_URL: 6
};

const COL_CAMPAIGNS = {
  CAMPAIGN_ID: 0,
  BANNER_TITLE: 1,
  BANNER_DESC: 2,
  ENDS_AT: 3,
  IS_ACTIVE: 4,
  BUNDLE_ITEMS_JSON: 5,
  NORMAL_PRICE: 6,
  BUNDLE_PRICE: 7
};

const COL_ORDERS = {
  INVOICE_NO: 0,
  CREATED_AT: 1,
  CUSTOMER_ID: 2,
  CUSTOMER_NAME: 3,
  WHATSAPP_NO: 4,
  ITEMS_JSON: 5,
  SUBTOTAL: 6,
  COUPON_CODE: 7,
  COUPON_DISCOUNT: 8,
  SHIPPING_METHOD: 9,
  SHIPPING_COST: 10,
  GRAND_TOTAL: 11,
  PAYMENT_PROOF_URL: 12,
  STATUS: 13,
  SHIPPING_ZONE: 14,
  CURRENCY_CODE: 15,
  EXCHANGE_RATE: 16,
  UTM_SOURCE: 17,
  TRACKING_NUMBER: 18,
  SHIPPING_STATUS: 19,
  SHIPPED_AT: 20,
  SHIPPING_NOTES: 21,
  PROVINCE: 22,
  ADDRESS_JSON: 23
};

const COL_CUSTOMERS = {
  CUSTOMER_ID: 0,
  NAME: 1,
  WHATSAPP_NO: 2,
  TOTAL_ORDERS: 3,
  TOTAL_SPENT: 4,
  CREATED_AT: 5,
  NOTES: 6
};

const COL_COUPONS = {
  CODE: 0,
  DISCOUNT_TYPE: 1,
  DISCOUNT_VALUE: 2,
  MIN_SPEND: 3,
  DESCRIPTION: 4,
  IS_ACTIVE: 5,
  RULES_JSON: 6
};

const COL_RETURNS = {
  RETURN_ID: 0,
  INVOICE_NO: 1,
  CUSTOMER_NAME: 2,
  REASON: 3,
  REQUESTED_SIZE: 4,
  STATUS: 5,
  ADMIN_NOTES: 6
};

const COL_AUDIT_LOGS = {
  TIMESTAMP: 0,
  ACTOR_ROLE: 1,
  MODULE: 2,
  ACTION_DETAIL: 3
};

const COL_EVENT_LOGS = {
  TIMESTAMP: 0,
  EVENT_NAME: 1,
  PAYLOAD_JSON: 2
};

const COL_SETTINGS = {
  KEY: 0,
  VALUE: 1,
  DESCRIPTION: 2
};
```

### 2.2 Penomoran Sekuensial Anti-Tabrakan (Sequential Mutex ID Generation)
- Pembuatan nomor Invoice (`INV-YYYYMM-XXX`) dan nomor Retur (`RTR-YYYYMM-XXX`) WAJIB dilindungi oleh penguncian transaksi:
  ```javascript
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000); // Batas waktu tunggu maksimal 10 detik
    // Eksekusi pencarian nilai maksimum (MAX + 1) pada periode YYYYMM berjalan
    // Tulis baris baru ke sheet
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
  ```

### 2.3 Standar Pembacaan & Penulisan Database (I/O Optimization)
- **Pembacaan Data**: Gunakan `sheet.getDataRange().getDisplayValues()` agar format string angka, harga, dan tanggal tersaji stabil tanpa pergeseran zona waktu.
- **Penulisan Data**: Setiap fungsi yang melakukan mutasi (`appendRow`, `setValue`, `setValues`) wajib ditutup dengan panggilan `SpreadsheetApp.flush()` sebelum mengembalikan respons.
- **Format Tanggal Standar**: Format waktu resmi adalah Waktu Indonesia Barat (WIB / Asia/Jakarta):
  ```javascript
  Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss');
  ```

### 2.4 Aturan Migrasi Aman di `setup.gs` & `code.gs` (Safe Migration Standards v3.2)
1. **Nama Tab Lembar Kerja**: DILARANG menggunakan karakter garis bawah (*underscore*). Nama tab resmi (10 tab):
   `Products`, `ProductVariants`, `CampaignsAndBundles`, `Orders`, `Customers`, `Coupons`, `Returns`, `AuditLogs`, `EventLogs`, `Settings`.
2. **Idempotensi**: Fungsi setup dapat dijalankan berulang kali tanpa merusak data yang telah ada.
   - Cek eksistensi lembar kerja dengan `ss.getSheetByName(tabName)`.
   - DILARANG memanggil `sheet.clear()` pada lembar kerja yang sudah berisi data produksi.
   - Tambahkan baris header hanya jika lembar kerja baru dibuat atau dalam kondisi kosong.
3. **Sinkronisasi Kolom Baru (Rightmost-Append)**:
   - Seluruh kolom tambahan skema baru diletakkan di posisi paling kanan (*rightmost append*).
   - `Products` diperluas menjadi **16 kolom (`0..15`)** dengan `compare_at_price` (`13`), `material_specs_json` (`14`), dan `hover_image_url` (`15`).
   - Pada v3.2, `Orders` diperluas menjadi **24 kolom (`0..23`)** dengan `customer_province` (`COL_ORDERS.PROVINCE: 22`) dan `customer_address_json` (`COL_ORDERS.ADDRESS_JSON: 23`).
   - Pada v3.2, `Coupons` diperluas menjadi **7 kolom (`0..6`)** dengan `rules_json` (`COL_COUPONS.RULES_JSON: 6`) untuk mendukung aturan promo masa depan (`PERCENT`, `FIXED`, `BOGO`, `CHANNEL_EXCLUSIVE`, `SOCIAL_FOLLOW`, `FREE_SHIPPING`).
   - Pastikan fungsi `setupDatabase()`/`seedDatabase()` di `setup.gs` dan blok tertanam di `code.gs` tetap **100% identik** baik pada definisi skema maupun data awal.
4. **Data Awal (Seed Data Baseline 19 Produk, 3 Bundle, 38-Province Orders, Future Promos & Settings v3.2)**:
   - Injeksi 19 artikel busana (5 Kategori: `Outerwear`, `Tops`, `Bottoms`, `Footwear`, `Accessories`), dengan 8 produk memiliki nilai `compare_at_price` diskon awal: `PRD-001` (`1590000`), `PRD-003` (`740000`), `PRD-005` (`320000`), `PRD-006` (`1250000`), `PRD-008` (`450000`), `PRD-010` (`920000`), `PRD-014` (`620000`), `PRD-017` (`750000`), dan 11 produk lainnya `0`.
   - Setiap produk dilengkapi `material_specs` terstruktur dwibahasa, `hover_image_url` opsional, dan `color_images` yang konsisten dengan foto item yang sama.
   - Matriks varian lengkap (116 SKU awal): apparel `XS` s.d. `5XL` (mengganti `XXL` menjadi `2XL`), footwear `39` s.d. `44`, serta aksesoris `S-M` / `L-XL` / `One Size`.
   - **3 paket bundling busana** (`BND-001`, `BND-002`, `BND-003` `'Monochrome Streetwear Capsule'`) dan kupon promo termasuk aturan `rules_json` (`PERCENT`, `FIXED`, `BOGO`, `CHANNEL_EXCLUSIVE`, `SOCIAL_FOLLOW`, `FREE_SHIPPING`).
   - Data awal `Orders` (24 kolom) wajib menyertakan sebaran provinsi Indonesia (`DKI Jakarta`, `Jawa Barat`, `Jawa Timur`, `Bali`, `Sumatera Utara`, `Sulawesi Selatan`, dll.) serta `customer_address_json` terstruktur.
   - Entri `HERO_SLIDES_JSON`, `LINKS_PAGE_CONFIG_JSON`, `WA_CS_HOME_TEMPLATE`/`_EN`, `WA_CS_PRODUCT_TEMPLATE`/`_EN`, `COLLAB_EVENTS_JSON` (3 event kolaborasi), `STAFF_ACCOUNTS_JSON` (array kosong; akun dibuat setelah PIN Super Admin diatur), `JASTIP_CONFIG_JSON`, serta `OG_TITLE`, `OG_DESCRIPTION`, `OG_IMAGE_URL`, `PRODUCT_OG_OVERRIDES_JSON` pada `Settings` tanpa em dash.
5. **Menu Akses Cepat**: Sediakan fungsi `onOpen()` yang menambahkan menu kustom di Google Sheets: `🛍️ AryaStore > Inisialisasi Database`.

### 2.5 Standar Konfigurasi Sistem & Keamanan `getPublicConfig()` (v3.2)
Lembar kerja `Settings` pada v3.2 memuat kunci konfigurasi komprehensif (termasuk ekstensi v3.2 di bawah tabel v3.0):

| Kunci Konfigurasi | Nilai Default | Penjelasan |
|---|---|---|
| `BRAND_NAME` | `AryaStore` | Nama resmi toko & brand |
| `WA_NUMBER` | `6281234567890` | Nomor WhatsApp resmi pemesanan |
| `CURRENCY_PREFIX` | `Rp ` | Format prefiks mata uang dasar |
| `DEFAULT_LANGUAGE` | `id` | Bahasa default antarmuka (`id` / `en`) |
| `DEFAULT_CURRENCY` | `IDR` | Mata uang default dasar |
| `CURRENCY_AUTO_SYNC` | `TRUE` | Sakelar sinkronisasi nilai tukar valas |
| `CURRENCY_RATES_JSON` | `{"IDR":1,"USD":0.000063,"EUR":0.000058,"SGD":0.000085,"MYR":0.00028,"JPY":0.0098,"GBP":0.000050,"AUD":0.000096}` | Nilai tukar 8 valuta dunia |
| `FREE_SHIPPING_THRESHOLD_IDR` | `1500000` | Ambang gratis ongkir domestik (Rp 1.500.000) |
| `SHIPPING_RATES_JSON` | `{"zones":{"JABODETABEK":{"flat":15000,"perKg":10000},...}}` | Tarif ongkir zona & berat |
| `MARKETPLACE_LINKS_JSON` | `{"shopee":"https://shopee.co.id/aryastore","tokopedia":"https://tokopedia.com/aryastore","tiktokshop":"https://tiktok.com/@aryastore"}` | Tautan resmi e-commerce eksternal |
| `SOCIAL_LINKS_JSON` | `{"instagram":"https://instagram.com/aryastore.id","tiktok":"https://tiktok.com/@aryastore","facebook":"https://facebook.com/aryastore","youtube":"https://youtube.com/@aryastore","pinterest":"https://pinterest.com/aryastore","whatsapp":"https://wa.me/6281234567890"}` | Tautan saluran media sosial |
| `STORE_BASE_URL` | `https://sisigitadi.github.io/AryaStore` | URL basis publikasi toko |
| `SEO_TITLE` | `AryaStore - Modern Minimalist Fashion & Curated Apparel` | Judul global SEO |
| `SEO_DESCRIPTION` | `AryaStore menghadirkan koleksi busana minimalis kontemporer berkualitas tinggi dengan kurasi bahan premium, potongan presisi, dan pengiriman ke seluruh dunia.` | Deskripsi global SEO |
| `SEO_KEYWORDS` | `fashion minimalis, apparel indonesia, aryastore, baju pria wanita, jaket premium, outerwear, belanja baju online` | Kata kunci global SEO |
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
| `PIN_SUPER_ADMIN` | kosong, wajib diatur sebelum login pertama | PIN otorisasi Super Admin (RAHASIA) |
| `PIN_STORE_MANAGER` | kosong, opsional | PIN cadangan Store Manager (RAHASIA) |
| `PIN_CUSTOMER_SERVICE` | kosong, opsional | PIN cadangan Customer Service (RAHASIA) |
| `DRIVE_FOLDER_NAME` | `ARYASTORE_PAYMENTS` | Nama folder Google Drive bukti bayar (RAHASIA) |
| `DRIVE_PRODUCTS_FOLDER_NAME` | `ARYASTORE_PRODUCTS` | Nama folder Google Drive foto produk & varian warna (RAHASIA) |
| `HERO_SLIDES_JSON` | `[{"id":"SLIDE-01",...},...]` | Array JSON multi-slide Hero Campaign Carousel (PUBLIK) |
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
| `ORDER_NOTICE_TEXT` / `_EN` | `Pesanan terkonfirmasi sebelum 15.00 WIB...` | Daftar poin "PERHATIKAN SEBELUM ORDER :" dwibahasa pada PDP (PUBLIK) |
| `LINKS_PAGE_CONFIG_JSON` | `{"title":"ARYASTORE",...,"buttons":[...]}` | Konfigurasi halaman Linktree (`/`) & bottom dock (PUBLIK, hanya diedit Super Admin) |
| `WA_CS_HOME_TEMPLATE` / `_EN` | `Halo CS AryaStore, saya ingin berkonsultasi...` | Template pesan tombol mengambang WhatsApp CS (PUBLIK) |
| `WA_CS_PRODUCT_TEMPLATE` / `_EN` | `Halo CS AryaStore, saya ingin menanyakan {product_name}...` | Template pesan WhatsApp per produk dengan interpolasi SKU/warna/ukuran/harga/URL (PUBLIK) |
| `COLLAB_EVENTS_JSON` | `[{"id":"EVT-001",...}]` | 3+ acara kolaborasi editorial (`ongoing`/`upcoming`/`archive`, galeri & produk terkait) (PUBLIK) |
| `STAFF_ACCOUNTS_JSON` | `[{"id":"SM-01","role":"Store Manager",...}]` | Multi-akun Store Manager & Customer Service beserta PIN unik & `whatsapp_no` CS (RAHASIA) |
| `JASTIP_CONFIG_JSON` | `{"domestic_enabled":true,"intl_enabled":true,...}` | Konfigurasi pengiriman Jastip (`base_fee`, `fee_pct`, `min_fee`, `max_fee`, `per_kg`, `payment_modes`, `batch_note`) (PUBLIK) |
| `OG_TITLE` / `OG_DESCRIPTION` / `OG_IMAGE_URL` | `AryaStore...` / `.../og-image.jpg` | Parameter OpenGraph default global untuk injeksi server-side `doGet(e)` & Live OG Simulator (PUBLIK) |
| `PRODUCT_OG_OVERRIDES_JSON` | `{}` | Override OpenGraph per produk/bundle untuk share preview media sosial (PUBLIK) |

#### Aturan Keamanan Mutlak `getPublicConfig()`
Fungsi endpoint publik `getPublicConfig()` yang dipanggil oleh antarmuka browser (`index.html`) **WAJIB MENYARING DAN MENIADAKAN** kunci PIN otorisasi, akun staff rahasia, kunci rahasia API eksternal, dan nama folder Google Drive internal:
- **DILARANG KERAS**: Membocorkan `PIN_SUPER_ADMIN`, `PIN_STORE_MANAGER`, `PIN_CUSTOMER_SERVICE`, `STAFF_ACCOUNTS_JSON`, `RAJAONGKIR_API_KEY`, `BITESHIP_API_KEY`, `DRIVE_FOLDER_NAME`, atau `DRIVE_PRODUCTS_FOLDER_NAME` ke respon publik.
- **WHITELIST PUBLIK v3.2**: Wajib menyertakan `'HERO_SLIDES_JSON'`, `'ORDER_NOTICE_TEXT'`, `'ORDER_NOTICE_TEXT_EN'`, `'LINKS_PAGE_CONFIG_JSON'`, `'WA_CS_HOME_TEMPLATE'`, `'WA_CS_HOME_TEMPLATE_EN'`, `'WA_CS_PRODUCT_TEMPLATE'`, `'WA_CS_PRODUCT_TEMPLATE_EN'`, `'COLLAB_EVENTS_JSON'`, `'JASTIP_CONFIG_JSON'`, `'OG_TITLE'`, `'OG_DESCRIPTION'`, `'OG_IMAGE_URL'`, dan `'PRODUCT_OG_OVERRIDES_JSON'` dalam array `publicKeys`.
- **KONTAK CS TERSANITASI (`CS_WHATSAPP_CONTACTS`)**: Bangun array terpisah `CS_WHATSAPP_CONTACTS: [{id, name, whatsapp_no}]` hanya dari akun Customer Service aktif yang memiliki `whatsapp_no` di `STAFF_ACCOUNTS_JSON` (tanpa pernah membocorkan PIN).
- **ENDPOINT KUPON PUBLIK (`getPublicCoupons`)**: Hanya mengembalikan kupon dengan `is_active === true` beserta `rules_json` untuk fitur chip promo 1-klik di laci keranjang.
- **FLAG BOOLEAN STATUS**: Sertakan boolean `RAJAONGKIR_CONFIGURED: !!settings.RAJAONGKIR_API_KEY` dan `BITESHIP_CONFIGURED: !!settings.BITESHIP_API_KEY` tanpa mengekspos API key.

### 2.6 Penyimpanan Bukti Pembayaran Menggunakan Google Drive
- Bukti transfer diunggah oleh pelanggan dalam bentuk string Base64 dari modal pelacakan pesanan (`#order-tracker-modal`).
- Backend membuat file di folder `DRIVE_FOLDER_NAME` (`ARYASTORE_PAYMENTS`), mengatur akses *Anyone with link can view*, dan menyimpan URL ke `COL_ORDERS.PAYMENT_PROOF_URL`.

### 2.7 Penyimpanan Foto Produk & Galeri Varian Warna di Google Drive (`uploadProductImage`)
- **Endpoint Backend**: `uploadProductImage(base64Data, mimeType, fileName, productId, colorLabel, role)` hanya untuk `Super Admin` atau `Store Manager`.
- Kompresi klien maksimal lebar 1200px, disimpan di folder `DRIVE_PRODUCTS_FOLDER_NAME` (`ARYASTORE_PRODUCTS`), dikembalikan sebagai URL CDN `https://lh3.googleusercontent.com/d/<ID>=w1000` dengan fallback thumbnail.
- Mendukung **Live Color Swapping** di kartu produk, PDP (`#product-detail-modal`), Quick-Buy (`#quick-buy-modal`), dan keranjang belanja.

---

### 2.8 Matriks Otorisasi RBAC v3.2 (Multi-Account) & Akuntabilitas Operator

| Fitur & Modul Konsol Admin | Super Admin (`1 Akun Terkunci`) | Store Manager (`Multi-Akun`) | Customer Service (`Multi-Akun + WA`) |
|---|:---:|:---:|:---:|
| 1. Ringkasan & KPI (`overview`) | Ya + Ekspor KPI 6 Format | Ya (Tanpa Ekspor KPI) | Ya (Finansial & Omzet Disanitasi) |
| 2. Produk & Varian (`products`) | Ya (Kelola, `compare_at_price`, OG, Upload) | Ya (Kelola, `compare_at_price`, OG, Upload) | Tidak (Tersembunyi) |
| 3. Pesanan (`orders`) | Ya (Penuh + Jastip + Ongkir + Resi + Batal) | Ya (Penuh + Jastip + Ongkir + Resi + Batal) | Ya (Verifikasi Resi, Dilarang Ongkir Manual & Batal) |
| 4. Retur & Pengembalian (`returns`) | Ya (Setujui / Tolak) | Ya (Setujui / Tolak) | Ya (Setujui / Tolak) |
| 5. Kupon & Promo (`coupons`) | Ya (PERCENT/FIXED/BOGO/CHANNEL/SOCIAL/FREE_SHIPPING) | Ya (Semua Jenis Promo) | Tidak (Tersembunyi) |
| 6. Direktori Pelanggan (`customers`) | Ya (Penuh + Catatan VIP) | Tidak (Tersembunyi) | Ya (Penuh + Catatan CS) |
| 7. Flash Sale, Bundle & Kolaborasi (`bundles`) | Ya (Penuh + Collab Events + Upload) | Ya (Penuh + Collab Events + Upload) | Tidak (Tersembunyi) |
| 8. Konten & Tampilan CMS (`content`) | Ya (Hero Carousel, WA CS Templates, Order Notice) | Ya (Hero Carousel, WA CS Templates, Order Notice) | Tidak (Tersembunyi) |
| 9. Analitik Provinsi, Funnel & UTM (`analytics`) | Ya | Ya (PII Disanitasi) | Tidak (Tersembunyi) |
| 10. Log Audit & Event (`audit`) | Ya | Tidak (Tersembunyi) | Tidak (Tersembunyi) |
| 11. Pengaturan Toko (`settings`) | Ya (Multi-Akun Staff, Linktree, Jastip, OG, API, CSV, DB) | Tidak (Tersembunyi) | Tidak (Tersembunyi) |
| 12. Panduan & Infografis (`infographics`) | Ya (`?scope=all`) | Ya (`?scope=manager` : CS+SM) | Ya (`?scope=cs` : Khusus CS) |

- **Aturan Multi-Akun & Login (`verifyAdminPin` / `adminLogin`)**:
  - Periksa `PIN_SUPER_ADMIN` terlebih dahulu (Super Admin wajib terkunci tepat 1 akun; tolak entri bertipe `Super Admin` di dalam `STAFF_ACCOUNTS_JSON`). PIN awal harus ditetapkan manual sebelum login pertama.
  - Periksa akun aktif di `STAFF_ACCOUNTS_JSON` (kosong saat instalasi baru); fallback `PIN_STORE_MANAGER` / `PIN_CUSTOMER_SERVICE` hanya berfungsi bila nilainya diatur eksplisit.
  - Validasi keunikan PIN di `updateSettings()` agar tidak ada PIN ganda antara Super Admin dan seluruh akun staff.
  - Gunakan nama staff terdaftar secara bersih di `actorDisplay` dan `AuditLogs`, serta aktifkan auto-lock inaktivitas 30 menit.
  - Penegakan `verifyRoleAuthorization` wajib diterapkan pada `getOrders`, `getCustomers` (Super Admin & CS saja), `getReturns`, `getAuditLogs` (Super Admin saja), `exportOrdersCSV` (Super Admin saja, menyertakan kolom Provinsi & Alamat), `updateSettings` (Super Admin saja), `exportDashboardToGoogleSheet` (Super Admin saja), dan `updateStorefrontContent` (strip/tolak `LINKS_PAGE_CONFIG_JSON` & `STAFF_ACCOUNTS_JSON` bila `baseRole !== 'Super Admin'`).
  - `uploadPaymentProof(invoiceNo, base64Data, mimeType, fileName, whatsappNo)` wajib memverifikasi `whatsappNo` cocok dengan baris `Orders` sebelum menimpa bukti bayar.

### 2.9 Arsitektur Konten Etalase Dinamis, Hero Carousel, Linktree & Collab Events
- Seluruh elemen tekstual etalase terikat ke `Settings` via `getPublicConfig()` secara dwibahasa (ID/EN).
- **`updateStorefrontContent(contentSettings, role)`**: Wajib menyertakan `'HERO_SLIDES_JSON'`, `'ORDER_NOTICE_TEXT'`, `'ORDER_NOTICE_TEXT_EN'`, `'WA_CS_HOME_TEMPLATE'`, `'WA_CS_HOME_TEMPLATE_EN'`, `'WA_CS_PRODUCT_TEMPLATE'`, `'WA_CS_PRODUCT_TEMPLATE_EN'`, dan `'COLLAB_EVENTS_JSON'` dalam `allowedCmsKeys` (dengan menolak/menyaring `LINKS_PAGE_CONFIG_JSON` dan `STAFF_ACCOUNTS_JSON` bila bukan Super Admin).
- **`uploadHeroImage(base64Data, mimeType, fileName, role, skipOverwriteMain)`**:
  - Ketika `skipOverwriteMain === true` (digunakan oleh Hero Carousel Slide Manager di Tab 8 dan Collab Events di Tab 7), unggah gambar ke Google Drive folder `DRIVE_PRODUCTS_FOLDER_NAME` dan kembalikan `imageUrl` / `thumbnailUrl` **TANPA** menimpa kunci `HERO_IMAGE_URL` di `Settings`, serta catat ke `AuditLogs`.
- **`doGet(e)` Server-Side OpenGraph Injection**: Membaca parameter `e.parameter` (`product`, `bundle`, `view`), me-resolve judul/deskripsi/gambar/URL (memeriksa `PRODUCT_OG_OVERRIDES_JSON` atau kunci `OG_*` di `Settings`), dan menyuntikkan tag meta `og:*` serta `twitter:*` secara dinamis sebelum mengirimkan output template HTML.

### 2.10 Mesin Katalog, Harga Diskon Compare-At, Material Specs, Filter & Sortir (`code.gs`)
1. **`getProducts(filters)` & `getProductDetail(productId)`**:
   - Wajib membaca `compareAtPrice` (`COL_PRODUCTS.COMPARE_AT_PRICE`), mem-parsing `material_specs` (`COL_PRODUCTS.MATERIAL_SPECS_JSON`), serta membaca `hover_image_url` (`COL_PRODUCTS.HOVER_IMAGE_URL`).
   - Hitung `discountPercent = (compareAtPrice > basePrice) ? Math.round(((compareAtPrice - basePrice) / compareAtPrice) * 100) : 0`.
   - Sertakan properti `compare_at_price`, `discount_percent`, `material_specs`, `material_specs_json`, dan `hover_image_url` pada setiap objek produk yang dikembalikan.
   - `getProducts(filters)` wajib mendukung: `filters.onlyDiscount`, `filters.inStockOnly`, `filters.minPrice`, serta 8 mode sortir: `'featured'`, `'newest'` (default), `'oldest'`, `'popular'`, `'price_asc'`, `'price_desc'`, `'name_asc'`, `'name_desc'`.
2. **`addProduct(productData, role)` & `updateProduct(productData, role)`**:
   - Wajib menyimpan `compare_at_price` ke kolom `COL_PRODUCTS.COMPARE_AT_PRICE + 1` (14), `material_specs_json` ke kolom `COL_PRODUCTS.MATERIAL_SPECS_JSON + 1` (15), dan `hover_image_url` ke kolom `COL_PRODUCTS.HOVER_IMAGE_URL + 1` (16).
3. **Siklus Hidup Hapus & Stok Cepat**: `deleteProduct` (bottom-up deletion di `ProductVariants`), `deleteVariant`, dan `updateVariantStock` tetap berjalan deterministik dengan `SpreadsheetApp.flush()` dan pencatatan `AuditLogs`.

### 2.11 Standar Navigasi Konsol Web, Promo Rules & Integritas Inventaris Transaksional
1. **Selektor Dropdown Mobile**: Gunakan `#mobile-admin-tab-select` (dilarang menggunakan tab strip `overflow-x-auto` di mobile) dan bilah navigasi vertikal di desktop (`md:`).
2. **Anti-Overselling Guard & Validasi Server-Side (`createOrder`)**: `createOrder(payload)` wajib memverifikasi stok SKU dengan `LockService`, menghitung ulang `subtotal` dari harga resmi `Products`/`CampaignsAndBundles`, memvalidasi ulang `coupon_code` melalui `validateCoupon(code, subtotal, context)` (termasuk `BOGO`, `CHANNEL_EXCLUSIVE`, `SOCIAL_FOLLOW`, `FREE_SHIPPING`), menghitung/memvalidasi `shipping_cost` (termasuk rumus Jastip), memotong stok fisik secara atomik, dan menyimpan `customer_province` (indeks 22) + `customer_address_json` (indeks 23).

### 2.12 Manajemen Siklus Hidup Flash Sale, Bundling & Collab Events CRUD (Tab 7 & `code.gs`)
- Endpoint `addCampaign`, `updateCampaign`, `deleteCampaign`, dan `uploadBundleImage` terhubung penuh dengan Tab 7 (`#admin-panel-bundles`) dan `#admin-bundle-modal`, beserta pengelolaan `COLLAB_EVENTS_JSON` (`#admin-collab-modal`) dengan validasi peran `Super Admin` atau `Store Manager`.

### 2.13 Standar Format Waktu Terstruktur, Resi Pengiriman, Analitik Provinsi & Ekspor KPI
1. **Format Waktu `dd:mm:yyyy`**: Gunakan 5 selektor dropdown terstruktur (`DD`, `MM`, `YYYY`, `HH`, `mm`) dengan *Dynamic Day Clamping* (`syncDatePickerDays`) dan tombol kalender (`openNativeCalendarPicker`). Dilarang memakai `<input type="text">` manual.
2. **Manajemen Resi Pengiriman (`updateOrderShipping`)**: Dilindungi `LockService.getScriptLock()`, memperbarui kolom 18..21 (`TRACKING_NUMBER`, `SHIPPING_STATUS`, `SHIPPED_AT`, `SHIPPING_NOTES`), otomatis mengubah status pesanan menjadi `Selesai` saat `SHIPPING_STATUS === 'Terkirim'`, dan mencatat ke `AuditLogs`.
3. **Dasbor Grafik Analitik RBAC & Provinsi (`getAdminDashboard(role)`)**: Menghitung `province_analytics` (`[{province, orders_count, confirmed_orders, units_sold, revenue, avg_order_value, share_pct}]`), `kpis.top_province`, dan `kpis.active_provinces_count`; menyaring data finansial untuk `Customer Service` (`totalRevenue`, `aov`, `dailyRevenue`, `categorySales`, `province_analytics[].revenue/avg_order_value` disetel `null`/`0`) dan menyaring PII untuk `Store Manager` di sisi server; grafik dirender dengan SVG murni responsif.
4. **Ekspor KPI Multi-Format (`exportDashboardToGoogleSheet`)**: Khusus **Super Admin ONLY**. Membuat Google Spreadsheet baru (`SpreadsheetApp.create(...)`) berisi tab terpilih (termasuk `Analisa Provinsi`) dengan header terformat, freeze row 1, dan format numerik, lalu mengembalikan `{success, url, title}`.

---

## 3. KONTRAK REKAYASA ANTARMUKA PENGGUNA (`index.html` v3.2)

### 3.1 Kontrak Visual Monochrome Gallery, Linktree `#333333` & Aksesibilitas (WCAG AA + antislop)
- **Palet Wajib**: Kanvas `#FFFFFF`, permukaan lembut `#F5F5F5`, gelap `#1C1C1C`, Linktree matte `#333333`, tinta `#000000`, navigasi/tajuk `#1C1C1C`, CTA primer `#5E5D5D` (teks `#FFFFFF`, hover `#404040`), harga diskon/muted `#525252`, harga coret/border `#737373`, chip `In Stock` `#E5E5E5` (teks `#1C1C1C`), footer links `#D4D4D4` / `#A3A3A3` di atas `#1C1C1C`, `SOLD OUT`/danger `#B91C1C`, serta badge semantik Success `#166534`/`#DCFCE7`, Warning `#854D0E`/`#FEF9C3`, Danger `#991B1B`/`#FEE2E2`.
- **Tipografi**: `Archivo` (500..800 + italic 700/800) untuk ALL-CAPS streetwear display/judul/nav dan `Plus Jakarta Sans` (`tabular-nums`) untuk body/UI/harga/SKU.
- **Geometri Sudut**: `0px` pada badge persentase diskon & `SOLD OUT`; `8px` (`rounded-lg`) pada kartu produk (`.shadow-card`) & modal; `12px` (`rounded-xl`) pada CTA primer (`Buy`, `Add to Cart`, `Buy It Now`, `#quick-account-fab`, `#floating-wa-cs-btn`); `rounded-full` pada tombol tautan Linktree dan titik swatch warna; `rounded-t-2xl` pada dock bawah Linktree.
- **Dials & Gerak**: `ENERGY 2 / RHYTHM 2 / MOTION 2`. Wajib `:focus-visible { outline: 2px solid #000000; outline-offset: 2px; }` dan hormati `prefers-reduced-motion`.

### 3.2 Aksesibilitas Penutupan Modal Global Keyboard ESC (LIFO Registry)
- Satu pendengar global fase penangkapan: `window.addEventListener('keydown', handleGlobalEscapeKey, true);` dengan `document.activeElement.blur()` saat menutup lapisan teratas.
- **`MODAL_ESC_REGISTRY` (LIFO)**: Wajib mencakup seluruh overlay/modal/drawer secara terurut termasuk modal baru v3.2 (`#collab-event-modal`, `#admin-collab-modal`, `#admin-kpi-export-modal`, konfirmasi admin/hapus, hangtag, modal admin shipping/bundle/variant/product, policy modal, added-to-cart, quick-buy, product-detail, size-guide, locale, return, order-tracker, wishlist, admin-login, search-overlay, cart-drawer, mobile-filter-drawer, mobile-nav-drawer, collections dropdown).

### 3.3 Penyelarasan Storefront, Dual-View Routing, Admin PWA & Parity `MockDB` (v3.2)
1. **Dual-View Routing (`#linktree-view` vs Home `?view=home`) & SEO/GEO**:
   - Root (`/`) merender `#linktree-view` (kecuali terdapat parameter `?view=home`, `#home`, `?product=`, `?bundle=`, `?event=`, `?admin=1`). `?admin=1` membuka modal Login Admin secara langsung (pintu masuk Admin PWA).
   - `<head>` memuat `<link rel="manifest" href="admin-manifest.webmanifest">`, registrasi `sw.js` yang aman (dilewati pada domain `script.google.com` / `googleusercontent.com`), `updateDynamicOgAndSeoTags()`, Rich Schema.org JSON-LD `@graph` (`Organization`, `OnlineStore`, `WebSite`, `ItemList`, `Event`, `Product`), serta SheetJS CDN + fallback pure-JS SpreadsheetML `.xls`.
2. **Floating WA CS (`#floating-wa-cs-btn`), Jastip, 38 Provinsi, Collab Events & Future Promos**:
   - `#floating-wa-cs-btn` & `#quick-account-fab` otomatis bergeser ke atas `#cookie-consent-banner` saat banner cookie tampil dan melayani konsultasi umum via `#wa-cs-dispatch-modal`; tombol Tanya CS per produk di Product Card, PDP, dan Quick-Buy membuka panel inline langsung di dalam modal produk (`#pdp-wa-cs-inline-panel` & `#qb-wa-cs-inline-panel`) dengan live variant sync dan pilihan agen CS aktif.
   - Checkout mendukung dropdown **38 provinsi Indonesia**, pengiriman **Jastip** (3 mode pembayaran `FULL_PREPAID`, `DP_50`, `SPLIT_RUNNER`), dan modal/banner konfirmasi WhatsApp anti-popup-blocker.
   - Seksi `#collab-events-section` + `#collab-event-modal` serta mesin promo masa depan (`BOGO`, `CHANNEL_EXCLUSIVE`, `SOCIAL_FOLLOW`, `FREE_SHIPPING`).
3. **Konsol Admin 12-Tab, Print Classes & Parity Mode Pratinjau Lokal (`MockDB`)**:
   - Tombol "Install Aplikasi Admin" hanya muncul di header `#admin-view` dan `#admin-login-modal` (tanpa daftar bocoran PIN di `#admin-login-modal`).
   - Kelas cetak terpisah (`body.printing-hangtag`, `body.printing-kpi-report`, `body.printing-infographic`) mencegah halaman kosong saat mencetak.
   - `MockDB` di `index.html` wajib menjaga 100% paritas dengan `setup.gs` dan `code.gs` (24 kolom `Orders`, 7 kolom `Coupons`, 3 bundle, `STAFF_ACCOUNTS_JSON`, `LINKS_PAGE_CONFIG_JSON`, `COLLAB_EVENTS_JSON`, `JASTIP_CONFIG_JSON`, `OG_*`, `province_analytics`, validasi kupon, restock batal, dan login multi-staff).
4. **Ekspor Handler & Validasi**:
   - Seluruh fungsi handler UI baru wajib diekspor pada `window.*` di bagian bawah `index.html`.
   - Sebelum menandai tugas selesai, verifikasi skrip dengan `node --check` dan pastikan tidak ada duplikasi `id="..."` di DOM.

### 3.4 Benteng Anti-Freeze, Event Binding & Caching Memori
1. Seluruh submit form wajib `event.preventDefault()`, menggunakan spinner + `disabled = true` selama async, dan memulihkan tombol pada `.withSuccessHandler()` maupun `.withFailureHandler()`. Dilarang memakai `alert()`.
2. Gunakan atribut `data-id` / `data-sku` untuk event delegation; dilarang melempar string panjang ke atribut inline `onclick`.
3. Pertahankan client-side in-memory state caching (`AppState`) dengan invalidasi cache tepat sasaran dan tombol `Refresh Data` di admin.

---

## 4. LARANGAN & DISIPLIN KODE

1. **Dilarang Menulis Kode Separuh / Placeholder**: Seluruh file implementasi (`setup.gs`, `code.gs`, `index.html`) wajib 100% lengkap dan siap dijalankan tanpa `// TODO` atau komentar pemotong logika.
2. **Dilarang Data Tiruan Statis di Tampilan Akhir**: Seluruh kartu produk, slide hero, tabel pesanan, dan grafik KPI wajib terikat ke konfigurasi `Settings` dan endpoint `google.script.run` (dengan `MockDB` hanya sebagai fallback lokal saat `google.script.run` tidak ada).
3. **Kepatuhan Tanda Pisah (antislop R-02)**: Seluruh teks Bahasa Indonesia maupun Bahasa Inggris dalam UI, copywriting, kebijakan, seed data, dan dokumentasi dilarang menggunakan karakter *em dash* (U+2014). Gunakan titik dua (`:`), koma (`,`), atau tanda kurung (`()`).

---

<!-- antislop:start -->
## antislop
For UI, copy, people, mobile layout, or code comments work, read `antislop.md` (core) and then the skill for the task:
- UI / visual: `skills/antislop-ui/SKILL.md`
- Copy & text: `skills/antislop-copywriting/SKILL.md`
- People: `skills/antislop-human/SKILL.md`
- Mobile / responsive: `skills/antislop-layoutmobile/SKILL.md`
- Code comments: `skills/antislop-code/SKILL.md`
Before starting, follow the core's "Two Usage Modes" section in strict order: explicit session instruction first, then global preference, then ask. A session instruction always wins. For a resolved mode, say `antislop active: <mode> (session override).` or `antislop active: <mode> (global preference).` once before presenting findings or making edits, using the actual mode and source. Acknowledging the user's request without naming the source does not replace this notice.
Only an explicit choice of antislop during or after selects a session mode. A request to review, audit, or avoid file edits does not select a mode; read the global preference in that case. Another skill's mode does not select antislop's mode.
If the mode is unresolved, ask during/after and end the response; wait for the answer before any UI review, planning, or concept. For read-only tasks, put the active-mode notice only at the start of the final answer, never in progress messages. For editing tasks, announce before the first edit and omit it from the final answer.
To update antislop later: download `antislop.md` again, or run `npx antislop-ai --update` if it was installed as skill folders.
<!-- antislop:end -->
