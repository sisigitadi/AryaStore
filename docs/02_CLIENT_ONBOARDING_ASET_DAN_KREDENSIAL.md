# Formulir Onboarding Aset, Data Toko & Kredensial Klien

> **Checklist Penyerahan Data Awal untuk Konfigurasi Produksi**  
> Referensi Konfigurasi Sistem: Lembar Kerja `Settings` & `Products` pada [setup.gs](file:///d:/Projects/Website%20E-commerce/setup.gs)  
> Nama Klien / Brand: `[Isi Nama Brand]` | Tanggal Penyerahan: `[DD/MM/YYYY]`

Mohon lengkapi seluruh data di bawah ini agar tim pengembang dapat mengganti data awal (*seed data*) dengan identitas, katalog, dan kredensial toko resmi Anda.

---

## 1. Identitas Toko & Layanan Pelanggan (`Settings`)

| Kunci Konfigurasi | Contoh Default | Data Resmi Klien (Wajib Diisi) |
|---|---|---|
| `BRAND_NAME` | `AryaStore` | `[Nama Brand Resmi]` |
| `WA_NUMBER` | `6281234567890` | `[Format 628xxx tanpa + atau spasi]` |
| `STORE_BASE_URL` | `https://sisigitadi.github.io/AryaStore` | `[Domain / URL Publikasi Toko]` |
| `ATELIER_ADDRESS` | `Jl. Senopati No. 42, Jakarta Selatan` | `[Alamat Studio / Toko / Gudang]` |
| `CUSTOMER_CARE_EMAIL` | `concierge@aryastore.id` | `[Email Resmi CS]` |
| `CUSTOMER_CARE_HOURS` | `Senin - Sabtu: 09.00 - 18.00 WIB` | `[Jam Operasional Layanan (ID & EN)]` |
| `DEFAULT_LANGUAGE` | `id` | `[id / en]` |
| `DEFAULT_CURRENCY` | `IDR` | `[IDR / USD / SGD / MYR / dll.]` |
| `FREE_SHIPPING_THRESHOLD_IDR` | `1500000` | `[Nominal batas gratis ongkir atau 0 jika nonaktif]` |

### Data Rekening / Pembayaran (untuk Konfirmasi CS via WhatsApp)
- **Bank 1**: `[Nama Bank]` | No. Rek: `[Nomor Rekening]` | Atas Nama: `[Nama Pemilik]`
- **Bank 2 (Opsional)**: `[Nama Bank]` | No. Rek: `[Nomor Rekening]` | Atas Nama: `[Nama Pemilik]`
- **QRIS (Opsional)**: `[Sudah kirim gambar QRIS? Ya / Tidak]`

---

## 2. Aset Visual & Konten Editorial Storefront

- [ ] **Logo Brand & Favicon**: File vektor `.svg` atau `.png` transparan resolusi tinggi (saat ini memakai [logo.svg](file:///d:/Projects/Website%20E-commerce/logo.svg) dan [favicon.svg](file:///d:/Projects/Website%20E-commerce/favicon.svg)).
- [ ] **OpenGraph Thumbnail (`og-image.jpg`)**: Foto pratinjau ukuran `1200 x 630 px` untuk tampilan saat tautan toko dibagikan di WhatsApp/Media Sosial.
- [ ] **Slide Hero Campaign Carousel (`HERO_SLIDES_JSON`)**:
  - Slide 1: `[Judul ID]`, `[Judul EN]`, `[Subjudul ID/EN]`, `[Teks Tombol CTA]`, `[File Foto Banner]`
  - Slide 2: `[Judul ID]`, `[Judul EN]`, `[Subjudul ID/EN]`, `[Teks Tombol CTA]`, `[File Foto Banner]`
  - Slide 3 (Opsional): `[Judul ID]`, `[Judul EN]`, `[Subjudul ID/EN]`, `[Teks Tombol CTA]`, `[File Foto Banner]`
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

## 4. Data Katalog Produk & Varian SKU (`Products` & `ProductVariants`)

Klien dapat menyiapkan file Excel/Google Sheet sesuai kolom berikut (minimal informasi untuk setiap artikel):

| Field Produk | Keterangan |
|---|---|
| `name` & `name_en` | Nama artikel dalam Bahasa Indonesia dan Bahasa Inggris |
| `category` | Pilih: `Outerwear`, `Tops`, `Bottoms`, `Footwear`, atau `Accessories` |
| `base_price` & `compare_at_price` | Harga jual aktif (IDR) dan harga coret sebelum diskon (`0` jika tidak diskon) |
| `weight_gram` | Berat riil produk dalam gram (untuk kalkulasi ongkir otomatis) |
| `badge` | `New Arrival`, `Best Seller`, `Limited Edition`, atau `None` |
| `material_specs` | Jenis kain/bahan, gramasi (GSM), tipe potongan (*fit*), instruksi perawatan, dan rentang ukuran |
| `image_url`, `hover_image_url`, `color_images` | Foto utama rasio 4:5, foto sudut kedua saat hover, serta foto tiap varian warna |
| **Matriks Varian (`SKU`, `Color`, `Size`, `Stock`)** | Kode SKU unik, warna, ukuran (`XS` sampai `5XL` untuk pakaian, `39`-`44` untuk sepatu, `S-M`/`L-XL`/`One Size` untuk aksesoris), serta jumlah stok awal |

---

## 5. Kredensial Google, Ekspedisi & Piksel Analitik (Rahasia)

> [!CAUTION]
> Jangan pernah menuliskan PIN final atau API Key produksi di tempat publik. Serahkan kredensial pada bagian ini melalui jalur komunikasi privat terenkripsi dan segera ubah setelah serah terima selesai.

| Item Kredensial | Status | Nilai / Catatan |
|---|---|---|
| **Akun Google Pemilik Database** | `[Siap / Belum]` | Email Google tempat Spreadsheet & Drive (`ARYASTORE_PAYMENTS`, `ARYASTORE_PRODUCTS`) akan dibuat: `[email@gmail.com]` |
| **Mode Ekspedisi (`SHIPPING_PROVIDER`)** | `[Pilih 1]` | `[AUTO / RAJAONGKIR / BITESHIP / MATRIX]` |
| **API Key RajaOngkir Komerce v2** (jika pakai) | `[Ada / Tidak]` | `[Diserahkan terpisah]` + ID Kecamatan Asal: `[...]` |
| **API Key Biteship v1** (jika pakai) | `[Ada / Tidak]` | `[Diserahkan terpisah]` + Kode Pos Gudang Asal: `[...]` |
| **Google Analytics 4 (`GA4_MEASUREMENT_ID`)** | `[Ada / Tidak]` | `[G-XXXXXXXXXX]` |
| **Google Tag Manager (`GTM_ID`)** | `[Ada / Tidak]` | `[GTM-XXXXXXX]` |
| **Google Ads ID & Conversion Label** | `[Ada / Tidak]` | `[AW-XXXXXXXXXX]` / `[Label]` |
| **Meta / Facebook Pixel ID** | `[Ada / Tidak]` | `[123456789012345]` |
| **TikTok Pixel ID** | `[Ada / Tidak]` | `[CXXXXXXXXXXXXXXXXX]` |
| **PIN Awal yang Diinginkan** | `[Wajib Diganti]` | Super Admin: `[PIN baru]`, Store Manager: `[PIN baru]`, CS: `[PIN baru]` |
