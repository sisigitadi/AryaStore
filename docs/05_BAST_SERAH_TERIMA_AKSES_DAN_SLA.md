# Berita Acara Serah Terima (BAST), Penyerahan Akses & SLA (v3.2.0)

> **Dokumen Penyelesaian Proyek & Garansi Pemeliharaan**  
> Proyek: **AryaStore E-Commerce Engine v3.2.0**  
> Tampilan Interaktif Portal: [`portal-klien.html?page=bast`](./portal-klien.html?page=bast) | Verifikasi Go-Live: [`07_CHECKLIST_GO_LIVE_CUTOVER_DAN_ADMIN_PWA.md`](./07_CHECKLIST_GO_LIVE_CUTOVER_DAN_ADMIN_PWA.md)  
> Nomor BAST: `[BAST/ARYA/2026/001]` | Tanggal: `[DD/MM/YYYY]`

---

## Bagian 1: Berita Acara Serah Terima Pekerjaan (BAST)

Pada hari ini, `[Hari]`, tanggal `[DD/MM/YYYY]`, telah dilakukan serah terima hasil pekerjaan pengembangan Website E-Commerce (Gerbang Linktree `/`, Storefront `?view=home`, dan Admin Console PWA RBAC 12-Tab) dari:
- **Pihak Pertama (Pengembang)**: `[Nama Pengembang / Studio]`
- **Pihak Kedua (Klien)**: `[Nama Klien / Brand]`

Pihak Kedua menyatakan telah menerima dan memeriksa seluruh hasil pekerjaan berikut dalam kondisi berfungsi sesuai kesepakatan SOW, UAT (`UAT-01` s.d. `UAT-24`), dan Checklist Go-Live Cutover:
1. Kode sumber aplikasi (`code.gs`, `setup.gs`, `index.html`, aset PWA `admin-manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, identitas `logo.svg`, `favicon.svg`, `og-image.jpg`, serta berkas SEO/GEO `robots.txt`, `sitemap.xml`, `llms.txt`).
2. Database Google Sheets berisi 10 tab (`Products` 16 kolom, `ProductVariants`, `CampaignsAndBundles` 3 bundle, `Orders` 24 kolom dengan 38 provinsi & Jastip, `Customers`, `Coupons` 7 kolom dengan 6 tipe promo, `Returns`, `AuditLogs`, `EventLogs`, `Settings`).
3. Penyimpanan media Google Drive (`ARYASTORE_PAYMENTS` dan `ARYASTORE_PRODUCTS`).
4. Publikasi Web App Google Apps Script (termasuk injeksi OpenGraph dinamis `doGet(e)`), halaman Linktree `/`, storefront `?view=home`, dan Admin PWA (`./?admin=1`).
5. Paket **Portal Dokumen Klien Terpadu 8-Halaman** (`docs/portal-klien.html` + `docs/portal-backend.gs`) beserta arsip persetujuan SOW, revisi, data onboarding, invoice termin (`PAID`), UAT, dan dokumentasi operasional serta 3 halaman PDF Panduan Klien ([`Panduan-Website-dan-Admin-AryaStore-untuk-Klien.pdf`](./Panduan-Website-dan-Admin-AryaStore-untuk-Klien.pdf)).
6. Satu sesi pelatihan penggunaan Admin Console 12-Tab Multi-Account RBAC dan instalasi Admin PWA untuk tim staff klien.

---

## Bagian 2: Berita Acara Serah Terima Akses & Pengamanan Kredensial

> [!WARNING]
> **WAJIB DILAKUKAN SEBELUM GO-LIVE**: Pastikan `PIN_SUPER_ADMIN` telah diisi dengan kombinasi rahasia di sheet `Settings` dan seluruh akun staff di `STAFF_ACCOUNTS_JSON` telah memakai PIN unik sebelum website dipublikasikan. Lihat panduan lengkap pada [`07_CHECKLIST_GO_LIVE_CUTOVER_DAN_ADMIN_PWA.md`](./07_CHECKLIST_GO_LIVE_CUTOVER_DAN_ADMIN_PWA.md).

| Aset / Kredensial | Lokasi / URL / Keterangan | Status Serah Terima |
|---|---|---|
| **Google Spreadsheet Database (10 Tab)** | `[URL Google Sheets]` (Pemilik: `[Email Google Klien]`) | `[ ] Sudah Diserahkan` |
| **Project Google Apps Script** | `[URL Script Editor]` | `[ ] Sudah Diserahkan` |
| **URL Web App GAS Aktif** | `[https://script.google.com/macros/s/.../exec]` | `[ ] Sudah Diserahkan` |
| **URL Linktree `/`, Storefront `?view=home` & Admin PWA `?admin=1`** | `[https://...]` | `[ ] Sudah Diserahkan` |
| **Folder Drive Bukti Bayar & Produk** | `ARYASTORE_PAYMENTS` & `ARYASTORE_PRODUCTS` | `[ ] Sudah Diserahkan` |
| **PIN Super Admin (1 Akun Terkunci) & PIN Cadangan** | Kosong saat instalasi baru (`""`) -> **Status Penetapan**: `[ ] Sudah Diatur` | `[ ] Sudah Diserahkan` |
| **PIN Multi-Akun Staff (`STAFF_ACCOUNTS_JSON`)** | Array kosong saat instalasi baru (`[]`), dibuat di Tab 11 dengan PIN unik + No. WA CS -> **Status Konfigurasi**: `[ ] Sudah Diatur` | `[ ] Sudah Diserahkan` |
| **Kredensial API Kurir & Piksel** | Tersimpan aman di sheet `Settings` akun klien | `[ ] Sudah Diserahkan` |
| **Akses Portal Dokumen Klien (`portal-klien.html`)** | `[URL Portal]` + pelunasan seluruh invoice termin berstatus `PAID` | `[ ] Sudah Diserahkan` |

---

## Bagian 3: *Service Level Agreement* (SLA) & Garansi Pemeliharaan

### 1. Masa Garansi (*Bug Warranty*)
- **Durasi Garansi**: `[30 Hari Kalender]` terhitung sejak tanggal penandatanganan BAST.
- **Cakupan Garansi (Gratis)**: Perbaikan *bug* atau kesalahan logika pada fitur yang sudah tercantum di SOW dan UAT tanpa adanya modifikasi kode oleh pihak lain di luar tim pengembang.
- **Di Luar Cakupan Garansi**: Permintaan fitur baru (*Change Request*), kerusakan akibat perubahan manual struktur kolom Google Sheets oleh staff (mengubah urutan kolom atau menghapus header), gangguan layanan eksternal pihak ketiga (Google Apps Script outage, gangguan server RajaOngkir/Biteship/WhatsApp), atau habisnya kuota API pihak ketiga.

### 2. Target Waktu Respons (*Response Time SLA*)

| Tingkat Keparahan | Definisi Kasus | Target Respons Awal | Target Penanganan |
|---|---|---|---|
| **Prioritas 1 (Kritis)** | Linktree `/`, Storefront `?view=home` tidak bisa diakses sama sekali atau fungsi checkout `createOrder` gagal total | `[Maks. 2 Jam Kerja]` | `[Maks. 1 x 24 Jam]` |
| **Prioritas 2 (Sedang)** | Satu modul non-kritis bermasalah (misal upload gambar Drive gagal, ekspor KPI 6 format / CSV error, grafik analitik tidak muncul) | `[Maks. 6 Jam Kerja]` | `[1 - 2 Hari Kerja]` |
| **Prioritas 3 (Rendah)** | Penyesuaian teks kecil, warna minor, pembaruan OpenGraph, atau pertanyaan cara penggunaan | `[Maks. 1 Hari Kerja]` | `[2 - 3 Hari Kerja]` |

*Jam Layanan Dukungan Teknis*: `[Senin - Jumat, 09.00 - 17.00 WIB]` melalui `[Kontak WA / Email Support]`.

---

## Lembar Penandatanganan BAST

Dengan menandatangani dokumen ini (secara fisik maupun digital melalui [`portal-klien.html?page=bast`](./portal-klien.html?page=bast)), kedua belah pihak menyatakan proses serah terima telah selesai dan masa garansi resmi dimulai.

| Pihak Pertama (Pengembang) | Pihak Kedua (Klien) |
|---|---|
| Nama: `[Nama Lengkap]` | Nama: `[Nama Lengkap]` |
| Jabatan: `[Jabatan]` | Jabatan: `[Jabatan]` |
| Tanggal: `[DD/MM/YYYY]` | Tanggal: `[DD/MM/YYYY]` |
| Tanda Tangan: ________________________ | Tanda Tangan: ________________________ |
