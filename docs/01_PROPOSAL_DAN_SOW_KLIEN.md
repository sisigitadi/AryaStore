# Proposal Penawaran, Statement of Work (SOW) & Perjanjian Kerja Sama

> **Dokumen Komersial & Legal Proyek Website E-Commerce**  
> Nomor Dokumen: `[SOW/ARYA/2026/001]`  
> Tanggal: `[DD/MM/YYYY]`  
> Status: `[Draft Presentasi / Disetujui]`

---

## 1. Identitas Para Pihak

| Keterangan | Pihak Pertama (Pengembang) | Pihak Kedua (Klien / Pemilik Brand) |
|---|---|---|
| **Nama / Badan Usaha** | `[Nama Pengembang / Studio]` | `[Nama Klien / PT / Brand]` |
| **Perwakilan Resmi** | `[Nama Lengkap & Jabatan]` | `[Nama Lengkap & Jabatan]` |
| **Email** | `[email@pengembang]` | `[email@klien]` |
| **No. Telepon / WhatsApp** | `[08xx-xxxx-xxxx]` | `[08xx-xxxx-xxxx]` |
| **Alamat** | `[Alamat Lengkap]` | `[Alamat Lengkap]` |

---

## 2. Ringkasan Solusi & Ruang Lingkup Pekerjaan (*Scope of Work*)

Pihak Pertama akan menyiapkan, mengkustomisasi, menguji, dan melakukan *deployment* platform e-commerce **Storefront & Admin Console** berbasis **Serverless Google Apps Script + Google Sheets + Google Drive** dengan lingkup sebagai berikut:

### A. Lingkup yang Termasuk (*In-Scope*)
1. **Storefront Pelanggan (Monochrome Gallery SPA)**:
   - Tampilan responsif (mobile, tablet, desktop) dengan sistem dwibahasa (`ID` dan `EN`) serta konversi 8 mata uang (`IDR`, `USD`, `SGD`, `MYR`, `EUR`, `AUD`, `GBP`, `JPY`).
   - Hero Campaign Carousel dinamis, katalog bertab (`All Products`, `Discount`, `Bundles`), filter 3-keadaan, pencarian langsung, dan penyimpanan *Wishlist* / *Recently Viewed*.
   - Quick-Buy Modal, Product Detail Page (PDP) dengan zoom mengikuti kursor, tabel spesifikasi material, Fit Finder, daftar peringatan sebelum order, dan *Embedded Delivery Estimator*.
   - Laci keranjang belanja dengan chip kupon 1-klik, progres gratis ongkir, estimasi ongkir hibrida (`RajaOngkir v2` / `Biteship v1` / `Matrix`), dan checkout otomatis ke WhatsApp bisnis klien.
   - Pelacakan pesanan mandiri (`Order Tracker`) beserta unggah bukti transfer langsung ke Google Drive dan formulir pengajuan retur (`RTR-YYYYMM-XXX`).
2. **Admin Console Operasional (RBAC 11 Tab Berbasis PIN)**:
   - 3 tingkat akses staff (`Super Admin`, `Store Manager`, `Customer Service`) dengan pencatatan nama operator dan kunci otomatis 30 menit tanpa aktivitas.
   - Manajemen produk, varian SKU (`XS` sampai `5XL` / `EU 39`-`44`), harga diskon coret (`compare_at_price`), unggah foto ke Google Drive, dan generator cetak Hangtag Barcode (`QR 2D` + `Code128 1D`).
   - Manajemen pesanan, verifikasi bukti bayar, input resi pengiriman (`dd:mm:yyyy`), antrean retur, kupon promo, direktori pelanggan, Flash Sale & Bundle, CMS Hero & Konten, Analitik UTM & Funnel, Log Audit, serta Ekspor CSV Katalog.
3. **Deployment & Pelatihan**:
   - Inisialisasi 10 tab Google Sheets, penyiapan folder Google Drive, publikasi Web App Google Apps Script, serta 1 sesi pelatihan operasional tim klien.

### B. Pengecualian Ruang Lingkup (*Out-of-Scope*, Kecuali Ditambahkan via Change Request)
- Integrasi *payment gateway* otomatis (kartu kredit/VA/e-wallet otomatis seperti Midtrans/Xendit) selain alur transfer manual + unggah bukti bayar + konfirmasi WhatsApp.
- Jasa pemotretan produk studio, pembuatan desain logo baru, atau produksi artikel produk melebihi kuota input awal yang disepakati (`[jumlah SKU awal, misal: 20 produk]`).
- Pembuatan aplikasi mobile native Android/iOS (Play Store / App Store).
- Manajemen harian kampanye iklan berbayar (Meta Ads / Google Ads / TikTok Ads).

---

## 3. Estimasi Jadwal Pelaksanaan (*Milestone Timeline*)

| Tahap | Deskripsi Aktivitas | Estimasi Durasi | Target Tanggal |
|---|---|---|---|
| **Tahap 1** | Kickoff, Penyerahan Aset Klien (`02_CLIENT_ONBOARDING`) & Penguncian Revisi (`03_FORM_TAMBAH_KURANG`) | `[2 - 3 Hari Kerja]` | `[Tanggal]` |
| **Tahap 2** | Kustomisasi Brand, Kebijakan Toko, Katalog Awal & Pengaturan Integrasi Kurir/Piksel | `[3 - 5 Hari Kerja]` | `[Tanggal]` |
| **Tahap 3** | Pengujian Internal (QA) & Sesi *User Acceptance Testing* (UAT) bersama Klien | `[2 Hari Kerja]` | `[Tanggal]` |
| **Tahap 4** | Deployment Produksi, Penggantian PIN Default, Pelatihan Staff & Penandatanganan BAST | `[1 - 2 Hari Kerja]` | `[Tanggal]` |

> *Catatan: Jadwal berjalan terhitung sejak DP Tahap 1 diterima dan seluruh aset wajib pada formulir onboarding diserahkan oleh Pihak Kedua.*

---

## 4. Rincian Biaya Jasa & Skema Pembayaran (*Termin*)

### A. Investasi Pengembangan & Setup

| No | Komponen Pekerjaan | Keterangan | Biaya (IDR) |
|---|---|---|---|
| 1 | Setup Engine Storefront + Admin Console 11 Tab + Database 10 Sheet | Paket dasar sesuai SOW Bagian 2A | `[Rp X.XXX.XXX]` |
| 2 | Kustomisasi Brand, Input Katalog Awal (`[XX]` Produk) & Setup CMS | Penyesuaian warna/teks/kebijakan toko | `[Rp X.XXX.XXX]` |
| 3 | Integrasi Ekspedisi Live (`RajaOngkir` / `Biteship`) & Piksel Pelacakan | Konfigurasi & uji koneksi API | `[Rp XXX.XXX / Termasuk]` |
| 4 | Penambahan Fitur Khusus (jika ada dari `03_FORM_TAMBAH_KURANG`) | Sesuai kesepakatan *Change Request* | `[Rp 0]` |
| | **TOTAL INVESTASI PROYEK** | | **`[Rp XX.XXX.XXX]`** |

### B. Skema Termin Pembayaran
1. **Termin 1 (DP / Kickoff) : `[50%]` (`[Rp ...]` )** dibayarkan saat SOW ditandatangani sebelum pengerjaan kustomisasi dimulai.
2. **Termin 2 (Pelunasan / Go-Live) : `[50%]` (`[Rp ...]` )** dibayarkan setelah UAT selesai dan sebelum penyerahan akses final serta penandatanganan BAST.

### C. Biaya Pihak Ketiga (Ditanggung Langsung oleh Klien)
Sistem inti berjalan 100% serverless di Google Apps Script & Google Sheets tanpa biaya sewa server bulanan. Biaya eksternal opsional berikut menjadi tanggungan langsung Pihak Kedua apabila digunakan:
- **Domain Kustom (.com / .id)**: `[Estimasi Rp 150.000 - Rp 300.000 / tahun]` (jika tidak memakai URL default GitHub Pages / Web App).
- **Saldo / Paket API Kurir Live**: Biaya langganan atau top-up RajaOngkir Komerce v2 / Biteship v1 sesuai kuota pemakaian pengiriman toko (mode `MATRIX` lokal tetap gratis tanpa API key).
- **Google Workspace (Opsional)**: Jika klien ingin menaikkan kuota eksekusi Google Apps Script harian di atas batas akun Gmail gratis standar.
- **Anggaran Iklan Berbayar**: Saldo Meta Ads, Google Ads, atau TikTok Ads.

---

## 5. Ketentuan Revisi, Perubahan Lingkup & Hak Kekayaan Intelektual

1. **Mekanisme Revisi & Tambah/Kurang Fitur**: Seluruh permintaan penambahan, pengurangan, atau perubahan fungsi setelah SOW ditandatangani wajib dicatat melalui dokumen [03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md](file:///d:/Projects/Website%20E-commerce/docs/03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md) untuk menyepakati penyesuaian biaya dan jadwal sebelum dikerjakan.
2. **Kepemilikan Aset & Kode**: Setelah pelunasan Termin 2 diterima, seluruh akun Google Spreadsheet, folder Google Drive (`ARYASTORE_PAYMENTS` dan `ARYASTORE_PRODUCTS`), URL deployment Web App, serta repositori kode konfigurasi toko menjadi milik Pihak Kedua.
3. **Kerahasiaan Data (*Non-Disclosure*)**: Pihak Pertama menjaga kerahasiaan seluruh data pelanggan, transaksi, harga pokok, API key, dan kredensial milik Pihak Kedua serta tidak akan menyebarluaskan atau memakainya di luar kepentingan pengembangan proyek ini.

---

## 6. Lembar Persetujuan

Dengan menandatangani dokumen ini, kedua belah pihak menyetujui ruang lingkup, estimasi biaya, jadwal, serta ketentuan yang tercantum di atas.

| Pihak Pertama (Pengembang) | Pihak Kedua (Klien) |
|---|---|
| Nama: `[Nama Lengkap]` | Nama: `[Nama Lengkap]` |
| Jabatan: `[Jabatan]` | Jabatan: `[Jabatan]` |
| Tanggal: `[DD/MM/YYYY]` | Tanggal: `[DD/MM/YYYY]` |
| Tanda Tangan: ________________________ | Tanda Tangan: ________________________ |
