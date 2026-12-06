# Panduan Rekayasa Agen Pengembang: AryaStore E-Commerce Engine

> **Standar Mutlak Rekayasa Sistem, Tata Kelola Repositori & Kontrak Agen AI Coding**  
> Mengikat seluruh agen pengembang (*docs-worker*, *setup-worker*, *backend-worker*, *ui-worker*, *verifier*, *catalog-auditor*)  
> Versi Kontrak: **v3.1.0 (Bilingual I18N Purification, Material Specs & Order Notice CMS, Same-Item Hover Detail, Expanded Sizes XS-5XL/EU 39-44, PDP Cursor-Follow Zoom & Fit Finder)**  
> Kepatuhan Standar: **RetroBOT Core v3.1 & antislop Filter**

---

## 1. STRUKTUR & PERAN BERKAS REPOSITORI

Aplikasi dibangun menggunakan arsitektur serverless **Google Apps Script (GAS) + Google Sheets Database** yang dikemas ke dalam struktur file modular:

```
d:\Projects\Website E-commerce\
 ├── PRD.md               # Sumber kebenaran tunggal spesifikasi produk & living context v3.0
 ├── design.md            # Token visual Monochrome Gallery, tipografi Archivo + Jakarta Sans & antislop v3.0
 ├── AGENTS.md            # Kontrak rekayasa agen, konvensi teknis, & panduan operasional (file ini)
 ├── README.md            # Dokumentasi arsitektur, panduan konfigurasi deploy & operasional toko
 ├── robots.txt           # Kebijakan perayapan bot mesin pencari & deklarasi peta situs
 ├── sitemap.xml          # Indeks XML sitemap seluruh URL produk, kategori & halaman statis
 ├── setup.gs                       # Migrasi skema database 10 sheet & injeksi data awal (idempotent seed)
 ├── code.gs                        # Server-side API endpoints, pemetaan indeks kolom, & LockService mutex
 ├── index.html                     # Single Page Application (Monochrome Gallery Storefront + RBAC Admin Dashboard)
 ├── PROJECT_DOCS_CHECKLIST.md      # Peta dokumen pengembangan proyek end-to-end (Fase 0 sampai Fase 7)
 ├── infografis-alur-transaksi.html # Infografis interaktif alur pembelian & penjualan
 ├── infografis-alur-admin.html     # Infografis interaktif alur kerja staff Admin Console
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
  SHIPPING_NOTES: 21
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
  IS_ACTIVE: 5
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

### 2.4 Aturan Migrasi Aman di `setup.gs` & `code.gs` (Safe Migration Standards v3.1)
1. **Nama Tab Lembar Kerja**: DILARANG menggunakan karakter garis bawah (*underscore*). Nama tab resmi (10 tab):
   `Products`, `ProductVariants`, `CampaignsAndBundles`, `Orders`, `Customers`, `Coupons`, `Returns`, `AuditLogs`, `EventLogs`, `Settings`.
2. **Idempotensi**: Fungsi setup dapat dijalankan berulang kali tanpa merusak data yang telah ada.
   - Cek eksistensi lembar kerja dengan `ss.getSheetByName(tabName)`.
   - DILARANG memanggil `sheet.clear()` pada lembar kerja yang sudah berisi data produksi.
   - Tambahkan baris header hanya jika lembar kerja baru dibuat atau dalam kondisi kosong.
3. **Sinkronisasi Kolom Baru (Rightmost-Append)**:
   - Seluruh kolom tambahan skema baru diletakkan di posisi paling kanan (*rightmost append*).
   - Pada v3.0, `Products` diperluas ke kolom ke-14 (`compare_at_price`, indeks `13`), dan pada v3.1 diperluas menjadi **16 kolom (`0..15`)** dengan `material_specs_json` (`COL_PRODUCTS.MATERIAL_SPECS_JSON: 14`) dan `hover_image_url` (`COL_PRODUCTS.HOVER_IMAGE_URL: 15`).
   - Pastikan fungsi `setupDatabase()`/`seedDatabase()` di `setup.gs` dan blok tertanam di `code.gs` tetap **100% identik** baik pada definisi skema maupun data awal.
4. **Data Awal (Seed Data Baseline 19 Produk + Compare-At Price + Material Specs + Expanded Sizes + Hero Carousel)**:
   - Injeksi 19 artikel busana (5 Kategori: `Outerwear`, `Tops`, `Bottoms`, `Footwear`, `Accessories`), dengan 8 produk memiliki nilai `compare_at_price` diskon awal: `PRD-001` (`1590000`), `PRD-003` (`740000`), `PRD-005` (`320000`), `PRD-006` (`1250000`), `PRD-008` (`450000`), `PRD-010` (`920000`), `PRD-014` (`620000`), `PRD-017` (`750000`), dan 11 produk lainnya `0`.
   - Setiap produk dilengkapi `material_specs` terstruktur dwibahasa (`fabric`, `fabric_en`, `weight_gsm`, `fit`, `fit_en`, `care`, `care_en`, `sizing_range`), `hover_image_url` opsional, dan `color_images` yang konsisten dengan foto item yang sama.
   - Matriks varian lengkap (116 SKU awal): apparel `XS` s.d. `5XL` (mengganti `XXL` menjadi `2XL`), footwear `39` s.d. `44`, serta aksesoris `S-M` / `L-XL` / `One Size`.
   - 2 paket bundling busana (`BND-001`, `BND-002`) dan kupon promo (`WELCOME10`, `HEMAT50K`, `GLOBALSHIP`).
   - Entri `HERO_SLIDES_JSON` pada `Settings` dengan 3 slide kampanye editorial terkurasi (`id`, `title`, `title_en`, `subtitle`, `subtitle_en`, `cta_label`, `cta_label_en`, `cta_action`, `image_url`, `is_active: true`) tanpa em dash.
5. **Menu Akses Cepat**: Sediakan fungsi `onOpen()` yang menambahkan menu kustom di Google Sheets: `🛍️ AryaStore > Inisialisasi Database`.

### 2.5 Standar Konfigurasi Sistem & Keamanan `getPublicConfig()` (v3.0)
Lembar kerja `Settings` pada v3.0 memuat kunci konfigurasi komprehensif:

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
| `PIN_SUPER_ADMIN` | `9999` | PIN otorisasi Super Admin (RAHASIA) |
| `PIN_STORE_MANAGER` | `8888` | PIN otorisasi Store Manager (RAHASIA) |
| `PIN_CUSTOMER_SERVICE` | `7777` | PIN otorisasi Customer Service (RAHASIA) |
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

#### Aturan Keamanan Mutlak `getPublicConfig()`
Fungsi endpoint publik `getPublicConfig()` yang dipanggil oleh antarmuka browser (`index.html`) **WAJIB MENYARING DAN MENIADAKAN** kunci PIN otorisasi, kunci rahasia API eksternal, dan nama folder Google Drive internal:
- **DILARANG KERAS**: Membocorkan `PIN_SUPER_ADMIN`, `PIN_STORE_MANAGER`, `PIN_CUSTOMER_SERVICE`, `RAJAONGKIR_API_KEY`, `BITESHIP_API_KEY`, `DRIVE_FOLDER_NAME`, atau `DRIVE_PRODUCTS_FOLDER_NAME` ke respon publik.
- **WHITELIST `HERO_SLIDES_JSON` & `ORDER_NOTICE_TEXT`**: Wajib menyertakan `'HERO_SLIDES_JSON'`, `'ORDER_NOTICE_TEXT'`, dan `'ORDER_NOTICE_TEXT_EN'` dalam array `publicKeys` agar carousel hero dan catatan order PDP terisi dinamis di storefront.
- **ENDPOINT KUPON PUBLIK (`getPublicCoupons`)**: Hanya mengembalikan kupon dengan `is_active === true` untuk fitur chip promo 1-klik di laci keranjang.
- **FLAG BOOLEAN STATUS**: Sertakan boolean `RAJAONGKIR_CONFIGURED: !!settings.RAJAONGKIR_API_KEY` dan `BITESHIP_CONFIGURED: !!settings.BITESHIP_API_KEY` tanpa mengekspos API key.

### 2.6 Penyimpanan Bukti Pembayaran Menggunakan Google Drive
- Bukti transfer diunggah oleh pelanggan dalam bentuk string Base64 dari modal pelacakan pesanan (`#order-tracker-modal`).
- Backend membuat file di folder `DRIVE_FOLDER_NAME` (`ARYASTORE_PAYMENTS`), mengatur akses *Anyone with link can view*, dan menyimpan URL ke `COL_ORDERS.PAYMENT_PROOF_URL`.

### 2.7 Penyimpanan Foto Produk & Galeri Varian Warna di Google Drive (`uploadProductImage`)
- **Endpoint Backend**: `uploadProductImage(base64Data, mimeType, fileName, productId, colorLabel, role)` hanya untuk `Super Admin` atau `Store Manager`.
- Kompresi klien maksimal lebar 1200px, disimpan di folder `DRIVE_PRODUCTS_FOLDER_NAME` (`ARYASTORE_PRODUCTS`), dikembalikan sebagai URL CDN `https://lh3.googleusercontent.com/d/<ID>=w1000` dengan fallback thumbnail.
- Mendukung **Live Color Swapping** di kartu produk, PDP (`#product-detail-modal`), Quick-Buy (`#quick-buy-modal`), dan keranjang belanja.

---

### 2.8 Matriks Otorisasi RBAC v2.1+ & Akuntabilitas Operator

| Fitur & Modul Konsol Admin | Super Admin (`9999`) | Store Manager (`8888`) | Customer Service (`7777`) |
|---|:---:|:---:|:---:|
| 1. Ringkasan & KPI (`overview`) | Ya | Ya | Ya (Finansial disanitasi) |
| 2. Produk & Varian (`products`) | Ya (Kelola, `compare_at_price`, Upload Foto) | Ya (Kelola, `compare_at_price`, Upload Foto) | Tidak (Tersembunyi) |
| 3. Pesanan (`orders`) | Ya (Penuh + Ongkir Manual + Resi + Batalkan) | Ya (Penuh + Ongkir Manual + Resi + Batalkan) | Ya (Verifikasi Resi, Dilarang Ongkir Manual & Batalkan) |
| 4. Retur & Pengembalian (`returns`) | Ya (Setujui / Tolak) | Ya (Setujui / Tolak) | Ya (Setujui / Tolak) |
| 5. Kupon & Promo (`coupons`) | Ya (Buat & Nonaktifkan) | Ya (Buat & Nonaktifkan) | Tidak (Tersembunyi) |
| 6. Direktori Pelanggan (`customers`) | Ya (Penuh + Catatan VIP) | Tidak (Tersembunyi) | Ya (Penuh + Catatan CS) |
| 7. Flash Sale & Bundle (`bundles`) | Ya (Penuh + Upload Foto) | Ya (Penuh + Upload Foto) | Tidak (Tersembunyi) |
| 8. Konten & Tampilan CMS (`content`) | Ya (Penuh + Hero Carousel & Upload) | Ya (Penuh + Hero Carousel & Upload) | Tidak (Tersembunyi) |
| 9. Analitik & Atribusi UTM (`analytics`) | Ya | Ya | Tidak (Tersembunyi) |
| 10. Log Audit & Event (`audit`) | Ya | Tidak (Tersembunyi) | Tidak (Tersembunyi) |
| 11. Pengaturan Toko (`settings`) | Ya (PIN, API Carrier, CSV, Piksel, DB Reset) | Tidak (Tersembunyi) | Tidak (Tersembunyi) |
| 12. Panduan & Infografis (`infographics`) | Ya (Pedoman Development & Presentasi Interaktif) | Tidak (Tersembunyi) | Tidak (Tersembunyi) |

- **Pencatatan Operator & Auto-Lock**: Login admin mewajibkan `operatorName` (dicatat sebagai `Role (Nama Operator)` di `AuditLogs`), dan sesi terkunci otomatis setelah 30 menit tanpa aktivitas.

### 2.9 Arsitektur Konten Etalase Dinamis & Hero Campaign Carousel (`HERO_SLIDES_JSON`)
- Seluruh elemen tekstual etalase terikat ke `Settings` via `getPublicConfig()` secara dwibahasa (ID/EN).
- **`updateStorefrontContent(contentSettings, role)`**: Wajib menyertakan `'HERO_SLIDES_JSON'`, `'ORDER_NOTICE_TEXT'`, dan `'ORDER_NOTICE_TEXT_EN'` dalam `allowedCmsKeys`.
- **`uploadHeroImage(base64Data, mimeType, fileName, role, skipOverwriteMain)`**:
  - Ketika `skipOverwriteMain === true` (digunakan oleh Hero Carousel Slide Manager di Tab 8), unggah gambar ke Google Drive folder `DRIVE_PRODUCTS_FOLDER_NAME` dan kembalikan `imageUrl` / `thumbnailUrl` **TANPA** menimpa kunci `HERO_IMAGE_URL` di `Settings`, serta catat ke `AuditLogs`.

### 2.10 Mesin Katalog, Harga Diskon Compare-At, Material Specs, Filter & Sortir (`code.gs`)
1. **`getProducts(filters)` & `getProductDetail(productId)`**:
   - Wajib membaca `compareAtPrice` (`COL_PRODUCTS.COMPARE_AT_PRICE`), mem-parsing `material_specs` (`COL_PRODUCTS.MATERIAL_SPECS_JSON`), serta membaca `hover_image_url` (`COL_PRODUCTS.HOVER_IMAGE_URL`).
   - Hitung `discountPercent = (compareAtPrice > basePrice) ? Math.round(((compareAtPrice - basePrice) / compareAtPrice) * 100) : 0`.
   - Sertakan properti `compare_at_price`, `discount_percent`, `material_specs`, `material_specs_json`, dan `hover_image_url` pada setiap objek produk yang dikembalikan.
   - `getProducts(filters)` wajib mendukung: `filters.onlyDiscount`, `filters.inStockOnly`, `filters.minPrice`, serta 8 mode sortir: `'featured'`, `'newest'` (default), `'oldest'`, `'popular'`, `'price_asc'`, `'price_desc'`, `'name_asc'`, `'name_desc'`.
2. **`addProduct(productData, role)` & `updateProduct(productData, role)`**:
   - Wajib menyimpan `compare_at_price` ke kolom `COL_PRODUCTS.COMPARE_AT_PRICE + 1` (14), `material_specs_json` ke kolom `COL_PRODUCTS.MATERIAL_SPECS_JSON + 1` (15), dan `hover_image_url` ke kolom `COL_PRODUCTS.HOVER_IMAGE_URL + 1` (16).
3. **Siklus Hidup Hapus & Stok Cepat**: `deleteProduct` (bottom-up deletion di `ProductVariants`), `deleteVariant`, dan `updateVariantStock` tetap berjalan deterministik dengan `SpreadsheetApp.flush()` dan pencatatan `AuditLogs`.

### 2.11 Standar Navigasi Konsol Web & Integritas Inventaris Transaksional
1. **Selektor Dropdown Mobile**: Gunakan `#mobile-admin-tab-select` (dilarang menggunakan tab strip `overflow-x-auto` di mobile) dan bilah navigasi vertikal di desktop (`md:`).
2. **Anti-Overselling Guard**: `createOrder` wajib memverifikasi stok SKU dengan `LockService`, menolak transaksi jika stok kurang, memotong stok fisik secara atomik, dan menyinkronkan state memori klien.

### 2.12 Manajemen Siklus Hidup Flash Sale & Bundling CRUD (Tab 7 & `code.gs`)
- Endpoint `addCampaign`, `updateCampaign`, `deleteCampaign`, dan `uploadBundleImage` terhubung penuh dengan Tab 7 (`#admin-panel-bundles`) dan `#admin-bundle-modal` dengan validasi peran `Super Admin` atau `Store Manager`.

### 2.13 Standar Format Waktu Terstruktur, Resi Pengiriman & Grafik RBAC
1. **Format Waktu `dd:mm:yyyy`**: Gunakan 5 selektor dropdown terstruktur (`DD`, `MM`, `YYYY`, `HH`, `mm`) dengan *Dynamic Day Clamping* (`syncDatePickerDays`) dan tombol kalender (`openNativeCalendarPicker`). Dilarang memakai `<input type="text">` manual.
2. **Manajemen Resi Pengiriman (`updateOrderShipping`)**: Dilindungi `LockService.getScriptLock()`, memperbarui kolom 18..21 (`TRACKING_NUMBER`, `SHIPPING_STATUS`, `SHIPPED_AT`, `SHIPPING_NOTES`), otomatis mengubah status pesanan menjadi `Selesai` saat `SHIPPING_STATUS === 'Terkirim'`, dan mencatat ke `AuditLogs`.
3. **Dasbor Grafik Analitik RBAC (`getAdminDashboard(role)`)**: Sanitasi data finansial untuk `Customer Service` (`totalRevenue`, `aov`, `dailyRevenue`, `categorySales` disetel `null`/`0`) dan sanitasi PII untuk `Store Manager` di sisi server sebelum dikirim ke peramban; grafik dirender dengan SVG murni responsif.

---

## 3. KONTRAK REKAYASA ANTARMUKA PENGGUNA (`index.html` v3.0)

### 3.1 Kontrak Visual Monochrome Gallery & Aksesibilitas (WCAG AA + antislop)
- **Palet Wajib**: Kanvas `#FFFFFF`, permukaan lembut `#F5F5F5`, gelap `#1C1C1C`, tinta `#000000`, navigasi/tajuk `#1C1C1C`, CTA primer `#5E5D5D` (teks `#FFFFFF`, hover `#404040`), harga diskon/muted `#525252`, harga coret/border `#737373`, chip `In Stock` `#E5E5E5` (teks `#1C1C1C`), footer links `#D4D4D4` / `#A3A3A3` di atas `#1C1C1C`, `SOLD OUT`/danger `#B91C1C`, serta badge semantik Success `#166534`/`#DCFCE7`, Warning `#854D0E`/`#FEF9C3`, Danger `#991B1B`/`#FEE2E2`.
- **Tipografi**: `Archivo` (500..800 + italic 700/800) untuk ALL-CAPS streetwear display/judul/nav dan `Plus Jakarta Sans` (`tabular-nums`) untuk body/UI/harga/SKU.
- **Geometri Sudut**: `0px` pada badge persentase diskon & `SOLD OUT`; `8px` (`rounded-lg`) pada kartu produk (`.shadow-card`) & modal; `12px` (`rounded-xl`) pada CTA primer (`Buy`, `Add to Cart`, `Buy It Now`, `#quick-account-fab`).
- **Dials & Gerak**: `ENERGY 2 / RHYTHM 2 / MOTION 2`. Wajib `:focus-visible { outline: 2px solid #000000; outline-offset: 2px; }` dan hormati `prefers-reduced-motion`.

### 3.2 Aksesibilitas Penutupan Modal Global Keyboard ESC (21 Modal & Drawer LIFO)
- Satu pendengar global fase penangkapan: `window.addEventListener('keydown', handleGlobalEscapeKey, true);` dengan `document.activeElement.blur()` saat menutup lapisan teratas.
- **`MODAL_ESC_REGISTRY` (21 Elemen LIFO)**: Wajib mencakup seluruh 21 overlay/modal/drawer secara terurut (konfirmasi admin/hapus, hangtag, modal admin shipping/bundle/variant/product, policy modal, added-to-cart, quick-buy, product-detail, size-guide, locale, return, order-tracker, wishlist, admin-login, search-overlay, cart-drawer, mobile-filter-drawer, mobile-nav-drawer, collections dropdown).

### 3.3 Penyelarasan Storefront <-> Admin Console & Parity `MockDB` (v3.1)
1. **Sinkronisasi Reaktif Tanpa Reload**:
   - Menyimpan produk dari Tab 2 (`#admin-product-modal`, termasuk `#prod-form-compare-price`, `#prod-form-hover-image`, dan `#prod-spec-*`) wajib langsung memperbarui `AppState.products` dan merender ulang kartu etalase, lencana `%`, serta tab `DISCOUNT`.
   - Menyimpan slide Hero Carousel dari Tab 8 (`HERO_SLIDES_JSON`) serta `ORDER_NOTICE_TEXT` / `ORDER_NOTICE_TEXT_EN` wajib langsung memperbarui `AppState.publicConfig` dan memanggil `renderHeroCarousel()` / me-render ulang modal PDP bila terbuka.
   - Menambah kupon promo baru di Tab 5 wajib ikut menyegarkan daftar chip kupon publik di laci keranjang (`loadCartAvailableCoupons()`).
2. **Same-Item Hover Swap & PDP Cursor-Follow Zoom**:
   - Hover pada kartu produk di `ALL PRODUCTS` / `DISCOUNT` dilarang menampilkan foto item lain: tampilkan `hover_image_url` item bersangkutan bila tersedia atau zoom detail terfokus pada foto yang sama dengan badge `DETAIL`, dan sinkronkan saat swatch warna diklik.
   - Modal detail produk (`#product-detail-modal`) menyediakan **auto-zoom mengikuti kursor** (`scale(2.25)`) saat hover + tap-to-zoom di perangkat sentuh + tombol panah galeri `<`/`>` (`ArrowLeft`/`ArrowRight`), tabel **Spesifikasi Material**, daftar **"PERHATIKAN SEBELUM ORDER :"**, **Fit Finder** interaktif, dan sticky buy bar di mobile.
3. **Kepatuhan Terjemahan Murni & Ukuran Diperluas**:
   - Kamus `I18N.id` wajib 100% Bahasa Indonesia murni dan `I18N.en` 100% English (termasuk `<option>` dan `[data-i18n-placeholder]`).
   - Gunakan `2XL` (bukan `XXL`), ukuran Footwear `39`..`44` (dengan tab panduan ukuran EU 38-46), dan chip ukuran dapat diklik langsung pada kartu produk.
4. **Parity Mode Pratinjau Lokal (`MockDB`)**:
   - `MockDB` di `index.html` wajib memuat nilai `compare_at_price`, `material_specs`, `hover_image_url`, varian `VAR-0001..VAR-0116`, dan `ORDER_NOTICE_TEXT`/`_EN` yang identik dengan `setup.gs`/`code.gs`, serta handler untuk `getPublicCoupons`.
5. **Ekspor Handler & Validasi**:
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
