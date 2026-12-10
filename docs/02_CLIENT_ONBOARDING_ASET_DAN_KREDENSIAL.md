# Formulir Onboarding Aset, Data Toko & Kredensial Klien (v3.2.0)

> **Checklist Penyerahan Data Awal untuk Konfigurasi Produksi**  
> Referensi Konfigurasi Sistem: Lembar Kerja `Settings`, `Products`, `Coupons`, & `CampaignsAndBundles` pada [`setup.gs`](../setup.gs)  
> Pengisian Online (6-Langkah Terpandu + Upload Aset Drive): [`portal-klien.html?page=data`](./portal-klien.html?page=data) | Offline Companion: [`form-isian-data-klien.html`](./form-isian-data-klien.html)  
> Nama Klien / Brand: `[Isi Nama Brand]` | Tanggal Penyerahan: `[DD/MM/YYYY]`

Mohon lengkapi seluruh data di bawah ini agar tim pengembang dapat mengganti data awal (*seed data*) dengan identitas, Linktree, katalog, promo, Jastip, multi-akun staff, dan kredensial toko resmi Anda.

---

## 1. Identitas Toko, Layanan Pelanggan & Template WA CS (`Settings`)

| Kunci Konfigurasi | Contoh Default | Data Resmi Klien (Wajib Diisi) |
|---|---|---|
| `BRAND_NAME` | `AryaStore` | `[Nama Brand Resmi]` |
| `WA_NUMBER` | `6281234567890` | `[Format 628xxx tanpa + atau spasi]` |
| `STORE_BASE_URL` | `https://sisigitadi.github.io/AryaStore` | `[Domain / URL Publikasi Toko]` |
| `ATELIER_ADDRESS` | `Jl. Senopati No. 42, Jakarta Selatan` | `[Alamat Studio / Toko / Gudang]` |
| `CUSTOMER_CARE_EMAIL` | `concierge@aryastore.id` | `[Email Resmi CS]` |
| `CUSTOMER_CARE_HOURS` / `_EN` | `Senin - Sabtu: 09.00 - 18.00 WIB` | `[Jam Operasional Layanan (ID & EN)]` |
| `DEFAULT_LANGUAGE` | `id` | `[id / en]` |
| `DEFAULT_CURRENCY` | `IDR` | `[IDR / USD / SGD / MYR / dll.]` |
| `FREE_SHIPPING_THRESHOLD_IDR` | `1500000` | `[Nominal batas gratis ongkir atau 0 jika nonaktif]` |
| `WA_CS_HOME_TEMPLATE` / `_EN` | `Halo CS {cs_name}, saya ingin konsultasi...` | `[Teks salam WA CS tombol mengambang Beranda, ID & EN]` |
| `WA_CS_PRODUCT_TEMPLATE` / `_EN` | `Halo CS {cs_name}, saya ingin tanya {product_name} ({sku})...` | `[Teks salam WA CS di Modal Produk, ID & EN]` |

### Data Rekening / Pembayaran (untuk Konfirmasi CS via WhatsApp)
- **Bank 1**: `[Nama Bank]` | No. Rek: `[Nomor Rekening]` | Atas Nama: `[Nama Pemilik]`
- **Bank 2 (Opsional)**: `[Nama Bank]` | No. Rek: `[Nomor Rekening]` | Atas Nama: `[Nama Pemilik]`
- **QRIS (Opsional)**: `[Sudah unggah gambar QRIS? Ya / Tidak]`

---

## 2. Halaman Gerbang Linktree `/` (`LINKS_PAGE_CONFIG_JSON`) & Aset Visual

- [ ] **Profil & Konten Linktree (`/`)**:
  - Nama Tampilan & Bio (`bio` ID & `bio_en`): `[Teks Bio Singkat ID & EN]`
  - Foto Avatar Lingkaran Linktree: `[Sudah unggah / pakai logo]`
  - Video YouTube Lookbook Opsional (`youtube_embed_url`): `[URL embed atau kosongkan]`
  - Daftar Tombol Tautan (`buttons`, contoh `BTN-01..06`): `[Label ID/EN, Subjudul, URL atau 'wa_cs' untuk buka Chat CS]`
  - Judul Bottom Dock 3 Bundle (`dock_title` / `dock_title_en`): `[Contoh: Paket Pilihan / Curated Bundles]`
- [ ] **Logo Brand, Favicon & Ikon Admin PWA**:
  - Logo & Favicon: File vektor `.svg` atau `.png` transparan resolusi tinggi (saat ini memakai [`logo.svg`](../logo.svg) dan [`favicon.svg`](../favicon.svg)).
  - Ikon Aplikasi Admin PWA (`192 x 192 px` dan `512 x 512 px` PNG): `[Gunakan turunan logo / Lampirkan file PNG]` (menggantikan [`icon-192.png`](../icon-192.png) & [`icon-512.png`](../icon-512.png)).
- [ ] **OpenGraph Default (`OG_TITLE`, `OG_DESCRIPTION`, `OG_IMAGE_URL`) & `PRODUCT_OG_OVERRIDES_JSON`**:
  - `OG_TITLE`: `[Judul pratinjau WhatsApp/Sosmed]`
  - `OG_DESCRIPTION`: `[Deskripsi pratinjau 120-155 karakter]`
  - Foto `og-image.jpg` ukuran `1200 x 630 px`: `[Sudah unggah / Menyusul]`
  - Ringkasan Profil Brand untuk AI Search (`llms.txt`): `[Ringkasan 1 paragraf tentang brand, lokasi, kategori produk, & pengiriman]`
- [ ] **Slide Hero Campaign Carousel (`HERO_SLIDES_JSON`)**:
  - Slide 1: `[Judul ID]`, `[Judul EN]`, `[Subjudul ID/EN]`, `[Teks Tombol CTA]`, `[Aksi CTA]`, `[File Foto Banner]`
  - Slide 2: `[Judul ID]`, `[Judul EN]`, `[Subjudul ID/EN]`, `[Teks Tombol CTA]`, `[Aksi CTA]`, `[File Foto Banner]`
  - Slide 3 (Opsional): `[Judul ID]`, `[Judul EN]`, `[Subjudul ID/EN]`, `[Teks Tombol CTA]`, `[Aksi CTA]`, `[File Foto Banner]`
- [ ] **Poin "PERHATIKAN SEBELUM ORDER :" (`ORDER_NOTICE_TEXT` & `_EN`)**:
  - Poin 1: `[Contoh: Pesanan terkonfirmasi sebelum 15.00 WIB dikirim di hari yang sama.]`
  - Poin 2: `[Contoh: Toleransi ukuran 1-2 cm dari panduan ukuran.]`
  - Poin 3: `[Contoh: Penukaran ukuran maksimal 7 hari dengan hangtag masih terpasang.]`
- [ ] **Konten 4 Kebijakan Resmi (`#policy-modal`)**: Apakah memakai draf bawaan sistem yang disesuaikan nama toko, atau ada teks legal khusus dari klien untuk *Terms & Conditions*, *Privacy Policy*, *Shipping Policy*, dan *Refund Policy*? (`[Pakai Draf Bawaan / Lampirkan Teks Khusus]`)

---

## 3. Tautan Marketplace & Media Sosial Resmi

| Saluran | Tautan Resmi Klien |
|---|---|
| Shopee | `[https://shopee.co.id/...]` |
| Tokopedia | `[https://tokopedia.com/...]` |
| TikTok Shop / TikTok | `[https://tiktok.com/@...]` |
| Instagram | `[https://instagram.com/...]` |
| Facebook / YouTube / Pinterest | `[URL atau kosongkan jika tidak ada]` |

---

## 4. Pengaturan Jastip (`JASTIP_CONFIG_JSON`) & Ekspedisi 38 Provinsi

| Parameter Jastip | Contoh Default | Isian Klien |
|---|---|---|
| **Aktifkan Jastip Domestik / Internasional** | `domestic_enabled: true`, `intl_enabled: true` | `[Aktif Domestik / Aktif Intl / Nonaktif]` |
| **Biaya Jasa Dasar & Persentase (`base_fee`, `fee_pct`)** | `Rp 25.000` + `5%` (`min 25rb`, `max 250rb`) | `[Rp ... / ...%]` |
| **Biaya per Kg (`per_kg` Domestik / `intl_per_kg`)** | `Rp 15.000/kg` (Dom) / `Rp 95.000/kg` (Intl) | `[Rp ...]` |
| **Mode Pembayaran Jastip Diizinkan** | `FULL_PREPAID`, `DP_50`, `SPLIT_RUNNER` | `[Pilih mode yang diaktifkan]` |
| **Catatan Jadwal Batch (`batch_note` / `_en`)** | `Batch Jastip berangkat setiap Rabu & Sabtu...` | `[Jadwal belanja/pengiriman batch klien]` |

---

## 5. Data Katalog Produk (16 Kolom), Bundle (3 Slot), Collab Events & 6 Tipe Promo

### A. Katalog Produk & Varian SKU (`Products` 16 Kolom & `ProductVariants`)
Klien dapat menyiapkan file Excel/Google Sheet atau mengunggah daftar melalui Portal Klien sesuai kolom berikut:

| Field Produk | Keterangan |
|---|---|
| `name` & `name_en` | Nama artikel dalam Bahasa Indonesia dan Bahasa Inggris |
| `category` | Pilih: `Outerwear`, `Tops`, `Bottoms`, `Footwear`, atau `Accessories` |
| `base_price` & `compare_at_price` | Harga jual aktif (IDR) dan harga coret sebelum diskon (`0` jika tidak diskon) |
| `weight_gram` | Berat riil produk dalam gram (untuk kalkulasi ongkir 38 provinsi & Jastip otomatis) |
| `badge` | `New Arrival`, `Best Seller`, `Limited Edition`, atau `None` |
| `material_specs` | Jenis kain/bahan, gramasi (GSM), tipe potongan (*fit*), instruksi perawatan, dan rentang ukuran |
| `image_url`, `hover_image_url`, `color_images` | Foto utama rasio 4:5, foto sudut kedua saat hover, serta foto tiap varian warna |
| **Matriks Varian (`SKU`, `Color`, `Size`, `Stock`)** | Kode SKU unik, warna, ukuran (`XS` sampai `5XL` dengan `2XL` untuk pakaian, `39`-`44` untuk sepatu, `S-M`/`L-XL`/`One Size` untuk aksesoris), serta jumlah stok awal |

### B. Paket Bundling (3 Slot di Dock Linktree & Tab `BUNDLES`)
- **Bundle 1 (`BND-001`)**: `[Nama Paket]`, `[Daftar SKU/ID Produk]`, `[Harga Normal]`, `[Harga Paket]`, `[Foto Cover]`
- **Bundle 2 (`BND-002`)**: `[Nama Paket]`, `[Daftar SKU/ID Produk]`, `[Harga Normal]`, `[Harga Paket]`, `[Foto Cover]`
- **Bundle 3 (`BND-003`)**: `[Nama Paket]`, `[Daftar SKU/ID Produk]`, `[Harga Normal]`, `[Harga Paket]`, `[Foto Cover]`

### C. Acara Kolaborasi Editorial (`COLLAB_EVENTS_JSON`, Opsional)
- **Event 1 (`EVT-001`)**: `[Judul ID/EN]`, `[Tanggal]`, `[Lokasi]`, `[Status: ongoing/upcoming/archive]`, `[Foto Cover & Galeri]`, `[ID Produk Terkait]`
- **Event 2 / 3 (`EVT-002` / `EVT-003`)**: `[Judul ID/EN]`, `[Tanggal]`, `[Lokasi]`, `[Status]`, `[Foto & Produk Terkait]`

### D. Aturan Kupon & Mesin Promo Masa Depan (`Coupons` 7 Kolom)
Pilih jenis promo yang ingin diaktifkan di `rules_json`:
1. `PERCENT` (Persentase, contoh `WELCOME10`)
2. `FIXED` (Potongan nominal Rp, contoh `HEMAT50K`)
3. `BOGO` (*Buy X Get Y*, contoh `BOGO2TOP`: beli 2 atasan gratis 1 termurah)
4. `CHANNEL_EXCLUSIVE` (Diskon khusus pembelian langsung Website / Linktree, contoh `WEBONLY15`)
5. `SOCIAL_FOLLOW` (Promo syarat follow akun sosmed + input handle pembeli, contoh `FOLLOWIG35K`)
6. `FREE_SHIPPING` (Subsidi/gratis ongkos kirim hingga batas nominal tertentu, contoh `FREESHIPMAX`)

---

## 6. Kredensial Google, Multi-Akun Staff RBAC, Ekspedisi & Piksel Analitik (Rahasia)

> [!CAUTION]
> Jangan pernah menuliskan PIN final atau API Key produksi di tempat publik. Serahkan kredensial pada bagian ini melalui jalur komunikasi privat terenkripsi (atau input terproteksi di Portal Klien) dan pastikan seluruh PIN seed diganti sebelum Go-Live.

### A. Daftar Akun Staff Admin Console (`STAFF_ACCOUNTS_JSON` + `PIN_SUPER_ADMIN`)
Aturan sistem v3.2: **Super Admin terkunci tepat 1 akun**, sedangkan **Store Manager** dan **Customer Service** mendukung banyak akun (multi-akun) dengan PIN unik yang tidak boleh sama satu sama lain.

| Peran Staff | Nama Lengkap Operator | Nomor WhatsApp Aktif (Wajib untuk CS) | PIN Baru Pengganti Seed (`4-32 Karakter`) |
|---|---|---|---|
| **Super Admin (Terkunci 1 Akun)** | `[Nama Owner]` | `[Opsional]` | `[PIN unik baru di Sheet Settings]` |
| **Store Manager 1 (`STF-SM-01`)** | `[Nama Manager 1]` | `[Opsional]` | `[PIN unik baru untuk Manager 1]` |
| **Store Manager 2 (`STF-SM-02`)** | `[Nama Manager 2, opsional]` | `[Opsional]` | `[PIN unik baru untuk Manager 2]` |
| **Customer Service 1 (`STF-CS-01`)** | `[Nama CS 1]` | `[628... - tampil di tombol WA CS]` | `[PIN unik baru untuk CS 1]` |
| **Customer Service 2 (`STF-CS-02`)** | `[Nama CS 2, opsional]` | `[628... - tampil di tombol WA CS]` | `[PIN unik baru untuk CS 2]` |

### B. Kredensial Infrastruktur, Kurir & Piksel Pemasaran

| Item Kredensial | Status | Nilai / Catatan |
|---|---|---|
| **Akun Google Pemilik Database** | `[Siap / Belum]` | Email Google tempat Spreadsheet & Drive (`ARYASTORE_PAYMENTS`, `ARYASTORE_PRODUCTS`) akan dibuat: `[email@gmail.com]` |
| **Mode Ekspedisi (`SHIPPING_PROVIDER`)** | `[Pilih 1]` | `[AUTO / RAJAONGKIR / BITESHIP / MATRIX]` |
| **API Key RajaOngkir Komerce v2** (jika pakai) | `[Ada / Tidak]` | `[Diserahkan terpisah]` + ID Kecamatan Asal: `[17470 / ...]` |
| **API Key Biteship v1** (jika pakai) | `[Ada / Tidak]` | `[Diserahkan terpisah]` + Kode Pos Gudang Asal: `[12190 / ...]` |
| **Judul & Deskripsi SEO (`SEO_TITLE`, `SEO_DESCRIPTION`)** | `[Siap / Default]` | `[Judul & Deskripsi untuk Google Search]` |
| **Google Analytics 4 (`GA4_MEASUREMENT_ID`)** | `[Ada / Tidak]` | `[G-XXXXXXXXXX]` |
| **Google Tag Manager (`GTM_ID`)** | `[Ada / Tidak]` | `[GTM-XXXXXXX]` |
| **Google Ads ID & Conversion Label** | `[Ada / Tidak]` | `[AW-XXXXXXXXXX]` / `[Label]` |
| **Meta / Facebook Pixel ID** | `[Ada / Tidak]` | `[123456789012345]` |
| **TikTok Pixel ID** | `[Ada / Tidak]` | `[CXXXXXXXXXXXXXXXXX]` |
