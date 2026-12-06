# Berita Acara Serah Terima (BAST), Penyerahan Akses & SLA

> **Dokumen Penyelesaian Proyek & Garansi Pemeliharaan**  
> Proyek: **AryaStore E-Commerce Engine**  
> Nomor BAST: `[BAST/ARYA/2026/001]` | Tanggal: `[DD/MM/YYYY]`

---

## Bagian 1: Berita Acara Serah Terima Pekerjaan (BAST)

Pada hari ini, `[Hari]`, tanggal `[DD/MM/YYYY]`, telah dilakukan serah terima hasil pekerjaan pengembangan Website E-Commerce Storefront dan Admin Console RBAC 11-Tab dari:
- **Pihak Pertama (Pengembang)**: `[Nama Pengembang / Studio]`
- **Pihak Kedua (Klien)**: `[Nama Klien / Brand]`

Pihak Kedua menyatakan telah menerima dan memeriksa seluruh hasil pekerjaan berikut dalam kondisi berfungsi sesuai kesepakatan SOW dan UAT:
1. Kode sumber aplikasi (`code.gs`, `setup.gs`, `index.html`, serta berkas konfigurasi SEO `robots.txt` dan `sitemap.xml`).
2. Database Google Sheets berisi 10 tab (`Products`, `ProductVariants`, `CampaignsAndBundles`, `Orders`, `Customers`, `Coupons`, `Returns`, `AuditLogs`, `EventLogs`, `Settings`).
3. Penyimpanan media Google Drive (`ARYASTORE_PAYMENTS` dan `ARYASTORE_PRODUCTS`).
4. Publikasi Web App Google Apps Script dan domain/halaman storefront aktif.
5. Dokumentasi operasional dan sesi pelatihan penggunaan Admin Console untuk tim staff klien.

---

## Bagian 2: Berita Acara Serah Terima Akses & Pengamanan Kredensial

> [!WARNING]
> **WAJIB DILAKUKAN SEBELUM GO-LIVE**: Segera ganti ketiga PIN default bawaan (`9999`, `8888`, `7777`) melalui **Admin Console > Tab 11 (Pengaturan Toko)** atau langsung di sheet `Settings` setelah serah terima ini ditandatangani.

| Aset / Kredensial | Lokasi / URL / Keterangan | Status Serah Terima |
|---|---|---|
| **Google Spreadsheet Database** | `[URL Google Sheets]` (Pemilik: `[Email Google Klien]`) | `[ ] Sudah Diserahkan` |
| **Project Google Apps Script** | `[URL Script Editor]` | `[ ] Sudah Diserahkan` |
| **URL Web App GAS Aktif** | `[https://script.google.com/macros/s/.../exec]` | `[ ] Sudah Diserahkan` |
| **URL Publikasi Storefront** | `[https://...]` | `[ ] Sudah Diserahkan` |
| **Folder Drive Bukti Bayar & Produk** | `ARYASTORE_PAYMENTS` & `ARYASTORE_PRODUCTS` | `[ ] Sudah Diserahkan` |
| **PIN Super Admin, Manager & CS** | Default `9999`/`8888`/`7777` -> **Status Penggantian**: `[ ] Sudah Diganti` | `[ ] Sudah Diserahkan` |
| **Kredensial API Kurir & Piksel** | Tersimpan aman di sheet `Settings` akun klien | `[ ] Sudah Diserahkan` |

---

## Bagian 3: *Service Level Agreement* (SLA) & Garansi Pemeliharaan

### 1. Masa Garansi (*Bug Warranty*)
- **Durasi Garansi**: `[30 Hari Kalender]` terhitung sejak tanggal penandatanganan BAST.
- **Cakupan Garansi (Gratis)**: Perbaikan *bug* atau kesalahan logika pada fitur yang sudah tercantum di SOW dan UAT tanpa adanya modifikasi kode oleh pihak lain di luar tim pengembang.
- **Di Luar Cakupan Garansi**: Permintaan fitur baru (*Change Request*), kerusakan akibat perubahan manual struktur kolom Google Sheets oleh staff (mengubah urutan kolom atau menghapus header), gangguan layanan eksternal pihak ketiga (Google Apps Script outage, gangguan server RajaOngkir/Biteship/WhatsApp), atau habisnya kuota API pihak ketiga.

### 2. Target Waktu Respons (*Response Time SLA*)

| Tingkat Keparahan | Definisi Kasus | Target Respons Awal | Target Penanganan |
|---|---|---|---|
| **Prioritas 1 (Kritis)** | Storefront tidak bisa diakses sama sekali atau fungsi checkout `createOrder` gagal total | `[Maks. 2 Jam Kerja]` | `[Maks. 1 x 24 Jam]` |
| **Prioritas 2 (Sedang)** | Satu modul non-kritis bermasalah (misal upload gambar gagal, export CSV error, grafik analitik tidak muncul) | `[Maks. 6 Jam Kerja]` | `[1 - 2 Hari Kerja]` |
| **Prioritas 3 (Rendah)** | Penyesuaian teks kecil, warna minor, atau pertanyaan cara penggunaan | `[Maks. 1 Hari Kerja]` | `[2 - 3 Hari Kerja]` |

*Jam Layanan Dukungan Teknis*: `[Senin - Jumat, 09.00 - 17.00 WIB]` melalui `[Kontak WA / Email Support]`.

---

## Lembar Penandatanganan BAST

| Pihak Pertama (Pengembang) | Pihak Kedua (Klien) |
|---|---|
| Nama: `[Nama Lengkap]` | Nama: `[Nama Lengkap]` |
| Jabatan: `[Jabatan]` | Jabatan: `[Jabatan]` |
| Tanggal: `[DD/MM/YYYY]` | Tanggal: `[DD/MM/YYYY]` |
| Tanda Tangan: ________________________ | Tanda Tangan: ________________________ |
