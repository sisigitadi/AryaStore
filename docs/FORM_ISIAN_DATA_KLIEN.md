# Formulir Isian Data Website untuk Klien (AryaStore)

> **Dokumen Pengumpulan Data Toko Resmi**  
> Petunjuk Pengisian: Mohon isi kolom bertanda `[ ... ]` sesuai data asli bisnis Anda. Jika ada bagian yang belum tersedia atau ingin memakai bawaan sistem, tulis **"Pakai default"**.  
> Versi Interaktif (bisa diisi langsung di browser & diunduh ke PDF/TXT/JSON): [form-isian-data-klien.html](file:///d:/Projects/Website%20E-commerce/docs/form-isian-data-klien.html)

---

## Bagian 1: Identitas Toko, Nomor WhatsApp & Alamat

| No | Data yang Diperlukan | Contoh Pengisian | Isian Klien |
|---|---|---|---|
| 1.1 | **Nama Brand / Toko** (tampil di header, judul web & invoice) | `AryaStore` | `[ ... ]` |
| 1.2 | **Nomor WhatsApp Resmi Admin / Penerima Order** *(format `628...` tanpa `+` atau spasi)* | `6281234567890` | `[ ... ]` |
| 1.3 | **Alamat Fisik Toko / Studio / Gudang** (tampil di footer & faktur) | `Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan 12190` | `[ ... ]` |
| 1.4 | **Email Layanan Pelanggan** | `concierge@aryastore.id` | `[ ... ]` |
| 1.5 | **Jam Operasional Layanan Pelanggan (Indonesia)** | `Senin - Sabtu: 09.00 - 18.00 WIB` | `[ ... ]` |
| 1.6 | **Jam Operasional Layanan Pelanggan (English)** | `Monday - Saturday: 09:00 - 18:00 WIB` | `[ ... ]` |
| 1.7 | **Alamat Website / Domain yang Diinginkan** | `https://namatoko.com` | `[ ... ]` |
| 1.8 | **Alamat Email Google (Gmail/Workspace)** *(untuk pemilik Spreadsheet & Google Drive)* | `owner.toko@gmail.com` | `[ ... ]` |
| 1.9 | **Deskripsi Singkat Brand di Bagian Bawah Web (Footer)** *(ID & EN)* | `Studio busana kontemporer...` | `[ ... ]` |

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

## Bagian 4: Pengiriman, Kurir & Lokasi Gudang Asal

| No | Data Pengiriman | Keterangan / Pilihan | Isian Klien |
|---|---|---|---|
| 4.1 | **Kota / Kecamatan & Kode Pos Gudang Asal Pengiriman** | `Kebayoran Baru, Jakarta Selatan - 12190` | `[ ... ]` |
| 4.2 | **Mode Perhitungan Ongkos Kirim** | `AUTO` (Live API + Cadangan Matrix) / `RAJAONGKIR` / `BITESHIP` / `MATRIX` (Gratis Tanpa API Key) | `[ ... ]` |
| 4.3 | **API Key RajaOngkir Komerce v2 / Biteship v1** *(jika pilih mode Live)* | *(Kirim terpisah secara privat jika sudah punya)* | `[ Ada / Belum ]` |
| 4.4 | **Kurir yang Diaktifkan** | `JNE, SiCepat, J&T, Pos Indonesia, TIKI, AnterAja, Paxel, DHL` | `[ ... ]` |
| 4.5 | **Aktifkan Opsi "Ambil di Toko"?** | `Ya (Jam ambil: 10.00 - 20.00)` / `Tidak` | `[ ... ]` |

---

## Bagian 5: Tautan Marketplace & Media Sosial Resmi

| Saluran | Tautan URL Resmi Toko *(kosongkan jika tidak dipakai)* |
|---|---|
| **Shopee** | `[ https://shopee.co.id/... ]` |
| **Tokopedia** | `[ https://tokopedia.com/... ]` |
| **TikTok Shop** | `[ https://tiktok.com/@... ]` |
| **Instagram** | `[ https://instagram.com/... ]` |
| **TikTok (Akun Konten)** | `[ https://tiktok.com/@... ]` |
| **Facebook / YouTube / Pinterest** | `[ ... ]` |

---

## Bagian 6: Aset Visual, Banner Beranda, Aturan Order & Kebijakan Toko

1. **Logo Brand & Foto Pratinjau Link (`og-image.jpg`)**:
   - File Logo (.svg / .png transparan): `[ Sudah Siap / Menyusul ]`
   - Foto Banner Pratinjau Link WhatsApp (1200x630 px): `[ Sudah Siap / Menyusul ]`
2. **Slide Banner Utama Beranda (Hero Carousel - maksimal 3 slide)**:
   - **Slide 1**: Judul: `[ ... ]` | Subjudul: `[ ... ]` | Teks Tombol: `[ ... ]` | Foto: `[ Lampirkan ]`
   - **Slide 2**: Judul: `[ ... ]` | Subjudul: `[ ... ]` | Teks Tombol: `[ ... ]` | Foto: `[ Lampirkan ]`
   - **Slide 3 (Opsional)**: Judul: `[ ... ]` | Subjudul: `[ ... ]` | Teks Tombol: `[ ... ]` | Foto: `[ Lampirkan ]`
3. **Daftar Poin "PERHATIKAN SEBELUM ORDER :" (Tampil di Halaman Detail Produk)**:
   - Poin 1: `[ Contoh: Pesanan terkonfirmasi sebelum pukul 15.00 WIB diproses di hari yang sama. ]`
   - Poin 2: `[ Contoh: Toleransi ukuran 1 sampai 2 cm dari tabel panduan ukuran. ]`
   - Poin 3: `[ Contoh: Penukaran ukuran berlaku maksimal 7 hari setelah paket diterima dengan hangtag utuh. ]`
4. **Kebijakan Toko (`Terms & Conditions`, `Privacy`, `Shipping`, `Refund`)**:
   - `[ ] Gunakan template kebijakan standar AryaStore (disesuaikan nama & kontak toko)`
   - `[ ] Kami lampirkan dokumen kebijakan hukum khusus`

---

## Bagian 7: Data Katalog Produk & Kode Kupon Awal

### A. Daftar Produk Awal (bisa dilanjutkan dalam format Excel/Google Sheet)

| No | Nama Produk (ID & EN) | Kategori (`Outerwear`/`Tops`/`Bottoms`/`Footwear`/`Accessories`) | Harga Jual (IDR) | Harga Coret Sebelum Diskon (`0` jika normal) | Berat (gram) | Spesifikasi Bahan, Fit & Perawatan | Daftar Warna, Ukuran (`XS`-`5XL` / `39`-`44`) & Stok Awal |
|---|---|---|---|---|---|---|---|
| 1 | `[Contoh: Jaket Parka Kanvas / Canvas Parka]` | `Outerwear` | `790000` | `950000` | `650` | `Katun Kanvas 320gsm, Relaxed Fit, Cuci dingin` | `Hitam (M:10, L:8), Olive (M:5)` |
| 2 | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` |
| 3 | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` |

### B. Kode Kupon Promo Awal (Opsional)

| Kode Kupon | Jenis Diskon (`Persen %` / `Nominal Rp`) | Nilai Diskon | Minimal Belanja (IDR) | Keterangan Promo |
|---|---|---|---|---|
| `[Contoh: WELCOME10]` | `Persen (%)` | `10` | `300000` | `Diskon 10% untuk pembelian pertama` |
| `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` | `[ ... ]` |

---

## Bagian 8: Akses Staff Admin, PIN Baru & Piksel Iklan (Opsional)

> [!IMPORTANT]
> Demi keamanan, mohon tentukan **PIN baru (4-6 digit angka)** untuk menggantikan PIN bawaan (`9999`, `8888`, `7777`) sebelum website dibuka untuk umum.

| Peran Staff Admin Console | Nama Penanggung Jawab (PIC) | PIN Baru yang Diinginkan |
|---|---|---|
| **Owner / Super Admin** (Akses Penuh 12 Menu) | `[ Nama Owner ]` | `[ PIN Baru, rahasia ]` |
| **Store Manager** (Katalog, Promo, Konten & Analitik) | `[ Nama Manager ]` | `[ PIN Baru, rahasia ]` |
| **Customer Service** (Verifikasi Bayar, Resi & Retur) | `[ Nama Staff CS ]` | `[ PIN Baru, rahasia ]` |

### ID Piksel Pemasaran & SEO (Isi jika sudah memiliki akun iklan/analitik)
- **Judul Pencarian Google (SEO Title)**: `[ ... ]`
- **Deskripsi Pencarian Google (SEO Description)**: `[ ... ]`
- **Google Analytics 4 (`GA4`)**: `[ G-XXXXXXXXXX ]`
- **Google Tag Manager (`GTM`)**: `[ GTM-XXXXXXX ]`
- **Google Ads ID & Conversion Label**: `[ AW-XXXXXXXXXX ]` / `[ Label ]`
- **Meta / Facebook Pixel ID**: `[ 123456789012345 ]`
- **TikTok Pixel ID**: `[ CXXXXXXXXXXXXXXXXX ]`
