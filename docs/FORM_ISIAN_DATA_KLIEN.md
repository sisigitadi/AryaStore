# Formulir Isian Data Website untuk Klien (AryaStore v3.2.0)

> **Dokumen Pengumpulan Data Toko Resmi**  
> Petunjuk Pengisian: Mohon isi kolom bertanda `[ ... ]` sesuai data asli bisnis Anda. Jika ada bagian yang belum tersedia atau ingin memakai bawaan sistem, tulis **"Pakai default"**.  
> Pengisian Online Real-Time (6-Langkah Terpandu + Upload Foto ke Drive): [`portal-klien.html?page=data`](./portal-klien.html?page=data)  
> Versi Offline Interaktif (bisa diisi di browser & diunduh ke PDF/TXT/JSON): [`form-isian-data-klien.html`](./form-isian-data-klien.html)

---

## Bagian 1: Identitas Toko, Nomor WhatsApp & Template WA CS

| No | Data yang Diperlukan | Contoh Pengisian | Isian Klien |
|---|---|---|---|
| 1.1 | **Nama Brand / Toko** (tampil di Linktree, header, judul web & invoice) | `AryaStore` | `[ ... ]` |
| 1.2 | **Nomor WhatsApp Resmi Admin / Penerima Order** *(format `628...` tanpa `+` atau spasi)* | `6281234567890` | `[ ... ]` |
| 1.3 | **Alamat Fisik Toko / Studio / Gudang** (tampil di footer & faktur) | `Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan 12190` | `[ ... ]` |
| 1.4 | **Email Layanan Pelanggan** | `concierge@aryastore.id` | `[ ... ]` |
| 1.5 | **Jam Operasional Layanan Pelanggan (Indonesia)** | `Senin - Sabtu: 09.00 - 18.00 WIB` | `[ ... ]` |
| 1.6 | **Jam Operasional Layanan Pelanggan (English)** | `Monday - Saturday: 09:00 - 18:00 WIB` | `[ ... ]` |
| 1.7 | **Alamat Website / Domain yang Diinginkan** | `https://namatoko.com` | `[ ... ]` |
| 1.8 | **Alamat Email Google (Gmail/Workspace)** *(untuk pemilik Spreadsheet & Google Drive)* | `owner.toko@gmail.com` | `[ ... ]` |
| 1.9 | **Deskripsi Singkat Brand di Bagian Bawah Web (Footer)** *(ID & EN)* | `Studio busana kontemporer...` | `[ ... ]` |
| 1.10 | **Template Pesan WA CS Beranda (`WA_CS_HOME_TEMPLATE` / `_EN`)** | `Halo CS {cs_name}, saya ingin berkonsultasi...` | `[ ... ]` |
| 1.11 | **Template Pesan WA CS di Modal Produk (`WA_CS_PRODUCT_TEMPLATE` / `_EN`)** | `Halo CS {cs_name}, saya ingin tanya {product_name} ({sku})...` | `[ ... ]` |

---

## Bagian 2: Rekening Bank & QRIS Pembayaran

Data ini digunakan oleh Admin/CS saat mengirim instruksi pembayaran ke WhatsApp pelanggan setelah checkout:

| Bank / Metode | Nomor Rekening | Atas Nama | Keterangan Tambahan |
|---|---|---|---|
| **Bank 1** (`[Nama Bank]`) | `[Nomor Rekening]` | `[Nama Pemilik Rekening]` | `[Cabang / Catatan]` |
| **Bank 2** (`[Nama Bank, opsional]`) | `[Nomor Rekening]` | `[Nama Pemilik Rekening]` | `[Cabang / Catatan]` |
| **QRIS Toko** | `[Lampirkan file gambar QRIS? Ya / Tidak]` | `[Nama Merchant QRIS]` | `[...]` |

---

## Bagian 3: Bahasa, Mata Uang & Promo Gratis Ongkir

| No | Pengaturan | Pilihan / Contoh | Isian Klien |
|---|---|---|---|
| 3.1 | **Bahasa Utama Saat Web Dibuka** | `Indonesia (id)` atau `English (en)` | `[ ... ]` |
| 3.2 | **Mata Uang Utama** | `IDR` (Rupiah) / `USD` / `SGD` / lainnya | `[ ... ]` |
| 3.3 | **Aktifkan Konversi 8 Mata Uang Asing?** (`IDR, USD, SGD, MYR, EUR, AUD, GBP, JPY`) | `Ya (Aktif)` / `Tidak (Hanya IDR)` | `[ ... ]` |
| 3.4 | **Batas Minimal Belanja Gratis Ongkir Domestik (IDR)** | `Rp 1.500.000` *(isi `0` jika tidak ada)* | `[ ... ]` |

---

## Bagian 4: Pengiriman 38 Provinsi, Kurir, Gudang Asal & Layanan Jastip

| No | Data Pengiriman | Keterangan / Pilihan | Isian Klien |
|---|---|---|---|
| 4.1 | **Kota / Kecamatan & Kode Pos Gudang Asal Pengiriman** | `Kebayoran Baru, Jakarta Selatan - 12190` | `[ ... ]` |
| 4.2 | **Mode Perhitungan Ongkos Kirim** | `AUTO` (Live API + Cadangan Matrix) / `RAJAONGKIR` / `BITESHIP` / `MATRIX` (Gratis Tanpa API Key) | `[ ... ]` |
| 4.3 | **API Key RajaOngkir Komerce v2 / Biteship v1** *(jika pilih mode Live)* | *(Kirim terpisah secara privat jika sudah punya)* | `[ Ada / Belum ]` |
| 4.4 | **Kurir yang Diaktifkan** | `JNE, SiCepat, J&T, Pos Indonesia, TIKI, AnterAja, Paxel, DHL` | `[ ... ]` |
| 4.5 | **Aktifkan Opsi "Ambil di Toko"?** | `Ya (Jam ambil: 10.00 - 20.00)` / `Tidak` | `[ ... ]` |
| 4.6 | **Aktifkan Pengiriman Jastip (`JASTIP_CONFIG_JSON`)?** | `Domestik: Ya/Tidak`, `Internasional: Ya/Tidak` | `[ ... ]` |
| 4.7 | **Tarif Jasa Titip & Biaya per Kg** | `Base Rp 25.000 + 5% (Min 25rb, Maks 250rb) + Rp 15.000/kg Dom / Rp 95.000/kg Intl` | `[ ... ]` |
| 4.8 | **Mode Pembayaran Jastip yang Diaktifkan** | `FULL_PREPAID` (Lunas), `DP_50` (DP 50%), `SPLIT_RUNNER` (Bagi Bayar Kurir) | `[ ... ]` |
| 4.9 | **Catatan Jadwal Batch Jastip (ID & EN)** | `Batch Jastip berangkat setiap Rabu & Sabtu dari Jakarta Atelier.` | `[ ... ]` |

---

## Bagian 5: Halaman Gerbang Linktree (`/`), Marketplace & Media Sosial Resmi

### A. Konten Linktree (`LINKS_PAGE_CONFIG_JSON`)
- **Judul & Bio Singkat (ID & EN)**: `[Judul: ARYASTORE]` | `[Bio ID / EN]`
- **Foto Profil Lingkaran & Video YouTube Lookbook (Opsional)**: `[URL / Unggah di Portal]`
- **Daftar Tombol Tautan (maks. 6-8 tombol, salah satunya bisa membuka Modal Chat CS)**:
  1. `[Label Tombol 1]` -> `[URL Tujuan atau 'wa_cs']`
  2. `[Label Tombol 2]` -> `[URL Tujuan]`
  3. `[Label Tombol 3]` -> `[URL Tujuan]`

### B. Tautan Marketplace & Media Sosial

| Saluran | Tautan URL Resmi Toko *(kosongkan jika tidak dipakai)* |
|---|---|
| **Shopee** | `[ https://shopee.co.id/... ]` |
| **Tokopedia** | `[ https://tokopedia.com/... ]` |
| **TikTok Shop** | `[ https://tiktok.com/@... ]` |
| **Instagram** | `[ https://instagram.com/... ]` |
| **TikTok (Akun Konten)** | `[ https://tiktok.com/@... ]` |
| **Facebook / YouTube / Pinterest** | `[ ... ]` |

---

## Bagian 6: Aset Visual, Hero Banner, Collab Events, Aturan Order & Kebijakan Toko

1. **Logo Brand, Ikon Admin PWA & Foto Pratinjau Link (`og-image.jpg`)**:
   - File Logo (.svg / .png transparan): `[ Sudah Siap / Menyusul ]`
   - Ikon Aplikasi Admin PWA (`192x192 px` & `512x512 px` PNG): `[ Pakai turunan logo / Sudah Siap ]`
   - Foto Banner Pratinjau Link WhatsApp (`1200x630 px`): `[ Sudah Siap / Menyusul ]`
2. **Slide Banner Utama Beranda (Hero Carousel - maksimal 3 slide)**:
   - **Slide 1**: Judul: `[ ... ]` | Subjudul: `[ ... ]` | Teks Tombol: `[ ... ]` | Foto: `[ Lampirkan ]`
   - **Slide 2**: Judul: `[ ... ]` | Subjudul: `[ ... ]` | Teks Tombol: `[ ... ]` | Foto: `[ Lampirkan ]`
   - **Slide 3 (Opsional)**: Judul: `[ ... ]` | Subjudul: `[ ... ]` | Teks Tombol: `[ ... ]` | Foto: `[ Lampirkan ]`
3. **Acara Kolaborasi Editorial (`COLLAB_EVENTS_JSON`, Opsional - maks. 3 acara)**:
   - **Event 1**: Judul: `[ ... ]` | Tanggal: `[ ... ]` | Lokasi: `[ ... ]` | Status (`ongoing`/`upcoming`/`archive`): `[ ... ]`
   - **Event 2 / 3**: Judul: `[ ... ]` | Tanggal: `[ ... ]` | Lokasi: `[ ... ]` | Status: `[ ... ]`
4. **Daftar Poin "PERHATIKAN SEBELUM ORDER :" (Tampil di Halaman Detail Produk)**:
   - Poin 1: `[ Contoh: Pesanan terkonfirmasi sebelum pukul 15.00 WIB diproses di hari yang sama. ]`
   - Poin 2: `[ Contoh: Toleransi ukuran 1 sampai 2 cm dari tabel panduan ukuran. ]`
   - Poin 3: `[ Contoh: Penukaran ukuran berlaku maksimal 7 hari setelah paket diterima dengan hangtag utuh. ]`
5. **Kebijakan Toko (`Terms & Conditions`, `Privacy`, `Shipping`, `Refund`)**:
   - `[ ] Gunakan template kebijakan standar AryaStore (disesuaikan nama & kontak toko)`
   - `[ ] Kami lampirkan dokumen kebijakan hukum khusus`

---

## Bagian 7: Data Katalog Produk, 3 Paket Bundle & 6 Jenis Kupon Promo

### A. Daftar Produk Awal (bisa dilanjutkan dalam format Excel/Google Sheet)

| No | Nama Produk (ID & EN) | Kategori (`Outerwear`/`Tops`/`Bottoms`/`Footwear`/`Accessories`) | Harga Jual (IDR) | Harga Coret Sebelum Diskon (`0` jika normal) | Berat (gram) | Spesifikasi Bahan, Fit & Perawatan | Daftar Warna, Ukuran (`XS`-`5XL` / `39`-`44`) & Stok Awal |
|---|---|---|---|---|---|---|---|
| 1 | `[Contoh: Jaket Parka Kanvas / Canvas Parka]` | `Outerwear` | `790000` | `950000` | `650` | `Katun Kanvas 320gsm, Relaxed Fit, Cuci dingin` | `Hitam (M:10, L:8), Olive (M:5)` |
| 2 | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` |
| 3 | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` |

### B. 3 Paket Bundling Utama (`BND-001` s.d. `BND-003`, tampil di Dock Linktree & Tab Bundles)
- **Bundle 1 (`BND-001`)**: Nama: `[ ... ]` | Produk/SKU Penyusun: `[ ... ]` | Harga Normal: `[ ... ]` | Harga Paket: `[ ... ]`
- **Bundle 2 (`BND-002`)**: Nama: `[ ... ]` | Produk/SKU Penyusun: `[ ... ]` | Harga Normal: `[ ... ]` | Harga Paket: `[ ... ]`
- **Bundle 3 (`BND-003`)**: Nama: `[ ... ]` | Produk/SKU Penyusun: `[ ... ]` | Harga Normal: `[ ... ]` | Harga Paket: `[ ... ]`

### C. Kode Kupon & Promo Awal (Mendukung 6 Tipe Promo di `Coupons.rules_json`)

| Kode Kupon | Tipe Promo (`PERCENT` / `FIXED` / `BOGO` / `CHANNEL_EXCLUSIVE` / `SOCIAL_FOLLOW` / `FREE_SHIPPING`) | Nilai / Aturan Utama | Minimal Belanja (IDR) | Keterangan Promo |
|---|---|---|---|---|
| `[Contoh: WELCOME10]` | `PERCENT` | `10%` | `200000` | `Diskon 10% untuk pembelian pertama` |
| `[Contoh: BOGO2TOP]` | `BOGO` | `Beli 2 Atasan Gratis 1 Termurah` | `300000` | `Promo beli 2 gratis 1` |
| `[Contoh: WEBONLY15]` | `CHANNEL_EXCLUSIVE` | `15% khusus Website & Linktree` | `300000` | `Lebih hemat daripada marketplace luar` |
| `[Contoh: FOLLOWIG35K]` | `SOCIAL_FOLLOW` | `Potongan Rp 35.000 (wajib handle IG)` | `250000` | `Khusus pengikut Instagram resmi` |
| `[Contoh: FREESHIPMAX]` | `FREE_SHIPPING` | `Subsidi ongkir maks. Rp 50.000` | `500000` | `Bebas ongkir hingga Rp 50.000` |

---

## Bagian 8: Multi-Akun Staff Admin (`STAFF_ACCOUNTS_JSON`), PIN Baru, SEO/GEO & Piksel

> [!IMPORTANT]
> Demi keamanan, `PIN_SUPER_ADMIN` dimulai dalam keadaan kosong (`""`) saat instalasi baru dan wajib diisi manual di Sheet `Settings` sebelum login pertama. Tentukan **PIN baru (4-32 karakter unik, angka maupun alfanumerik)** untuk Owner serta setiap akun staf `STAFF_ACCOUNTS_JSON` sebelum website dibuka untuk umum. Sistem mengunci tepat **1 akun Super Admin**, sementara **Store Manager** dan **Customer Service** mendukung banyak akun.

| Peran Staff Admin Console | Nama Penanggung Jawab (PIC) | Nomor WhatsApp Aktif (Wajib untuk CS) | PIN Baru yang Diinginkan |
|---|---|---|---|
| **Owner / Super Admin** *(Terkunci 1 Akun, Akses Penuh 12 Menu)* | `[ Nama Owner ]` | `[ Opsional ]` | `[ PIN Baru, rahasia ]` |
| **Store Manager 1** *(Katalog, Promo, Collab, CMS & Analitik)* | `[ Nama Manager 1 ]` | `[ Opsional ]` | `[ PIN Baru unik ]` |
| **Store Manager 2 (Opsional)** | `[ Nama Manager 2 ]` | `[ Opsional ]` | `[ PIN Baru unik ]` |
| **Customer Service 1** *(WA CS, Verifikasi Bayar, Resi & Retur)* | `[ Nama Staff CS 1 ]` | `[ 628... ]` | `[ PIN Baru unik ]` |
| **Customer Service 2 (Opsional)** | `[ Nama Staff CS 2 ]` | `[ 628... ]` | `[ PIN Baru unik ]` |

### ID Piksel Pemasaran, SEO, GEO (`llms.txt`) & Dynamic OpenGraph
- **Judul Pencarian Google (`SEO_TITLE`) & OpenGraph (`OG_TITLE`)**: `[ ... ]`
- **Deskripsi Pencarian (`SEO_DESCRIPTION`) & OpenGraph (`OG_DESCRIPTION`)**: `[ ... ]`
- **Ringkasan Toko untuk AI Search (`llms.txt`)**: `[ ... ]`
- **Google Analytics 4 (`GA4`)**: `[ G-XXXXXXXXXX ]`
- **Google Tag Manager (`GTM`)**: `[ GTM-XXXXXXX ]`
- **Google Ads ID & Conversion Label**: `[ AW-XXXXXXXXXX ]` / `[ Label ]`
- **Meta / Facebook Pixel ID**: `[ 123456789012345 ]`
- **TikTok Pixel ID**: `[ CXXXXXXXXXXXXXXXXX ]`
