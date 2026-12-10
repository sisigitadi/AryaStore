# Proposal Penawaran, Statement of Work (SOW) & Perjanjian Kerja Sama

> **Dokumen Komersial & Legal Proyek Website E-Commerce**  
> Nomor Dokumen: `[SOW/ARYA/2026/001]`  
> Tanggal: `[DD/MM/YYYY]`  
> Versi Platform: **AryaStore E-Commerce Engine v3.2.0**  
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

Pihak Pertama akan menyiapkan, mengkustomisasi, menguji, dan melakukan *deployment* platform e-commerce **Linktree Gateway, Storefront, & Admin Console PWA** berbasis **Serverless Google Apps Script + Google Sheets + Google Drive** dengan lingkup sebagai berikut:

### A. Lingkup yang Termasuk (*In-Scope*)
1. **Gerbang Linktree `/` & Storefront Pelanggan (`?view=home`, Monochrome Gallery SPA)**:
   - **Dual-View Routing**: Rute root `/` menyajikan halaman gerbang **Linktree (`#333333`)** lengkap dengan profil brand, bio dwibahasa, video YouTube opsional, tombol tautan berbingkai putih, ikon media sosial, dan **Bottom Dock Putih** berisi 3 paket bundling + tombol masuk beranda toko (`?view=home`).
   - Tampilan responsif (mobile, tablet, desktop) dengan sistem dwibahasa (`ID` dan `EN`) serta konversi 8 mata uang (`IDR`, `USD`, `SGD`, `MYR`, `EUR`, `AUD`, `GBP`, `JPY`).
   - **Konsultasi WhatsApp CS Dual-Konteks**: Tombol mengambang WhatsApp CS di Beranda (`#floating-wa-cs-btn`) serta panel inline **Tanya CS via WhatsApp** di dalam Modal Produk & Quick-Buy (sinkron real-time dengan nama produk, SKU, warna, ukuran, harga aktif, URL, dan pilihan petugas CS aktif).
   - Hero Campaign Carousel dinamis, seksi **Collab Events** (`EVT-001` s.d. `EVT-003` + modal lookbook), katalog bertab (`All Products`, `Discount`, `Bundles`), 19 artikel busana awal (16 kolom, `compare_at_price`, `material_specs`, `hover_image_url`), 116 varian SKU (`XS` sampai `5XL`, `EU 39`-`44`), 3 paket bundling (`BND-001` s.d. `BND-003`), filter 3-keadaan, pencarian langsung, dan *Wishlist* / *Recently Viewed*.
   - Quick-Buy Modal, Product Detail Page (PDP) dengan zoom `2.25x` mengikuti kursor, tabel spesifikasi material, Fit Finder, daftar peringatan sebelum order (`ORDER_NOTICE_TEXT`), dan *Embedded Delivery Estimator*.
   - Laci keranjang belanja dengan chip kupon 1-klik untuk **6 tipe promo** (`PERCENT`, `FIXED`, `BOGO`, `CHANNEL_EXCLUSIVE`, `SOCIAL_FOLLOW`, `FREE_SHIPPING`), progres gratis ongkir, kalkulator ongkir hibrida (`RajaOngkir v2` / `Biteship v1` / `Matrix`), formulir alamat baku **38 Provinsi Indonesia** + Internasional (`Orders` 24 kolom), serta opsi **Pengiriman Jastip 3-Mode Bayar** (`FULL_PREPAID`, `DP_50`, `SPLIT_RUNNER`) dan checkout anti-popup-blocker ke WhatsApp bisnis klien.
   - Pelacakan pesanan mandiri (`Order Tracker`) beserta unggah bukti transfer langsung ke Google Drive (tervalidasi nomor WhatsApp) dan formulir pengajuan retur (`RTR-YYYYMM-XXX`).
   - Paket **SEO, GEO & Dynamic OG**: `robots.txt` ramah mesin pencari & perayap AI search, `sitemap.xml` (25 URL), `llms.txt` (`llmstxt.org`), Rich Schema.org JSON-LD `@graph`, dan injeksi OpenGraph dinamis server-side (`doGet(e)`).
2. **Admin Console Operasional PWA (12 Tab Multi-Account RBAC)**:
   - **Multi-Account RBAC**: 1 akun **Super Admin** terkunci, ditambah multi-akun **Store Manager** dan multi-akun **Customer Service** (masing-masing dengan PIN unik, nama operator tercatat di `AuditLogs`, nomor WA untuk CS, dan auto-lock 30 menit tanpa aktivitas).
   - Manajemen produk, varian SKU, harga diskon coret (`compare_at_price`), unggah foto produk & warna ke Google Drive (`ARYASTORE_PRODUCTS`), Live OG Preview Simulator, dan generator cetak Hangtag Barcode (`QR 2D` + `Code128 1D`).
   - Manajemen pesanan (38 provinsi, Jastip, verifikasi bukti bayar, input resi `dd:mm:yyyy`), antrean retur, 6 jenis kupon promo (`Coupons` 7 kolom), direktori pelanggan, Flash Sale, 3 Bundle & **Collab Events** CRUD (Tab 7), CMS Hero, Order Notice & Template WA CS (Tab 8), Analitik **Peringkat 38 Provinsi**, UTM & Funnel (Tab 9), Log Audit & Event (Tab 10), Pengaturan Toko & Ekspor CSV Feed (Tab 11), serta **Tab 12 Panduan & Infografis** berbahasa awam dengan cakupan per peran (`?scope=all|manager|cs`) + pintasan Portal Klien khusus Super Admin.
   - **Ekspor Laporan KPI 6 Format** (eksklusif Super Admin): Google Sheets, Excel (`.xlsx`), CSV, Markdown (`.md`), PDF, dan JSON.
   - **Admin PWA (`./?admin=1`)**: Dapat diinstal sebagai aplikasi standalone di Android, iOS, dan Desktop (`admin-manifest.webmanifest`, `sw.js`, ikon `192x192` & `512x512`).
3. **Portal Dokumen Klien Terpadu 8-Halaman, Deployment & Pelatihan**:
   - Penyediaan **Portal Dokumen Klien Real-Time** ([`portal-klien.html`](./portal-klien.html) + [`portal-backend.gs`](./portal-backend.gs)) dengan pemisahan Workspace Klien & Workspace Pengembang (akses rahasia klik logo 9x / `?admin=1`), tracker milestone Fase 0-7 (`kickoff`), persetujuan SOW (`proposal`), pengajuan revisi (`revisi`), form data 6-langkah (`data`), **Invoice Builder & verifikasi pembayaran termin (`invoice`)**, UAT (`uat`), Go-Live (`golive`), dan BAST (`bast`), lengkap dengan notifikasi Email/Telegram, unggah aset ke Google Drive, dan Export Pack v3.2.
   - Inisialisasi 10 tab Google Sheets, penyiapan folder Google Drive (`ARYASTORE_PAYMENTS` & `ARYASTORE_PRODUCTS`), publikasi Web App Google Apps Script, paket PDF Panduan Klien 3 halaman ([`Panduan-Website-dan-Admin-AryaStore-untuk-Klien.pdf`](./Panduan-Website-dan-Admin-AryaStore-untuk-Klien.pdf)), serta 1 sesi pelatihan operasional tim klien.

### B. Pengecualian Ruang Lingkup (*Out-of-Scope*, Kecuali Ditambahkan via Change Request)
- Integrasi *payment gateway* otomatis (kartu kredit/VA/e-wallet otomatis seperti Midtrans/Xendit) selain alur transfer manual + unggah bukti bayar + konfirmasi WhatsApp.
- Jasa pemotretan produk studio, pembuatan desain logo baru, atau produksi artikel produk melebihi kuota input awal yang disepakati (`[jumlah SKU awal, misal: 20 produk]`).
- Pembuatan aplikasi mobile native yang didistribusikan ke Google Play Store / Apple App Store (**Catatan**: **Admin PWA** berbasis browser yang dapat diinstal ke layar utama Android/iOS/Desktop sudah **termasuk** di dalam lingkup proyek).
- Manajemen harian kampanye iklan berbayar (Meta Ads / Google Ads / TikTok Ads).

---

## 3. Estimasi Jadwal Pelaksanaan (*Milestone Timeline*)

| Tahap | Deskripsi Aktivitas | Estimasi Durasi | Target Tanggal |
|---|---|---|---|
| **Tahap 1** | Kickoff Charter ([`00_KICKOFF`](./00_KICKOFF_CHARTER_DAN_MILESTONE_TIMELINE.md)), Penyerahan Aset Klien (`02_CLIENT_ONBOARDING` / Portal `data`) & Penguncian Revisi (`03_FORM_TAMBAH_KURANG`) | `[2 - 3 Hari Kerja]` | `[Tanggal]` |
| **Tahap 2** | Setup 10-Sheet DB, Kustomisasi Brand, Linktree `/`, Kebijakan Toko, Katalog Awal, Jastip, Collab Events, Multi-Staff & Kurir/Piksel | `[3 - 5 Hari Kerja]` | `[Tanggal]` |
| **Tahap 3** | Pengujian Internal (QA) & Sesi *User Acceptance Testing* (UAT 24 Skenario) bersama Klien | `[2 Hari Kerja]` | `[Tanggal]` |
| **Tahap 4** | Go-Live Cutover ([`07_CHECKLIST_GO_LIVE`](./07_CHECKLIST_GO_LIVE_CUTOVER_DAN_ADMIN_PWA.md)), Rotasi Semua PIN Default, Instalasi Admin PWA, Pelatihan Staff & Penandatanganan BAST | `[1 - 2 Hari Kerja]` | `[Tanggal]` |

> *Catatan: Jadwal berjalan terhitung sejak DP Tahap 1 diverifikasi melalui halaman Invoice Portal Klien (`?page=invoice`) dan seluruh aset wajib pada formulir onboarding diserahkan oleh Pihak Kedua.*

---

## 4. Rincian Biaya Jasa & Skema Pembayaran (*Termin*)

### A. Investasi Pengembangan & Setup

| No | Komponen Pekerjaan | Keterangan | Biaya (IDR) |
|---|---|---|---|
| 1 | Setup Engine Linktree + Storefront + Admin Console 12 Tab PWA + Database 10 Sheet | Paket dasar v3.2.0 sesuai SOW Bagian 2A | `[Rp X.XXX.XXX]` |
| 2 | Kustomisasi Brand, Input Katalog Awal (`[XX]` Produk), Jastip, Collab & Setup CMS | Penyesuaian visual, teks dwibahasa, & kebijakan toko | `[Rp X.XXX.XXX]` |
| 3 | Integrasi Ekspedisi Live (`RajaOngkir` / `Biteship`), Piksel, SEO/GEO (`llms.txt`) & Dynamic OG | Konfigurasi & uji koneksi API serta share preview | `[Rp XXX.XXX / Termasuk]` |
| 4 | Penambahan Fitur Khusus (jika ada dari `03_FORM_TAMBAH_KURANG`) | Sesuai kesepakatan *Change Request* | `[Rp 0]` |
| | **TOTAL INVESTASI PROYEK** | | **`[Rp XX.XXX.XXX]`** |

### B. Skema Termin Pembayaran (Dikelola via Halaman Invoice Portal)
1. **Termin 1 (DP / Kickoff) : `[50%]` (`[Rp ...]` )** dibayarkan saat SOW ditandatangani sebelum pengerjaan kustomisasi dimulai; bukti transfer diunggah melalui halaman Invoice Portal ([`./portal-klien.html?page=invoice`](./portal-klien.html?page=invoice)).
2. **Termin 2 (Pelunasan / Go-Live) : `[50%]` (`[Rp ...]` )** dibayarkan setelah UAT selesai dan sebelum penyerahan akses final, rotasi PIN cutover, serta penandatanganan BAST.

### C. Biaya Pihak Ketiga (Ditanggung Langsung oleh Klien)
Sistem inti berjalan 100% serverless di Google Apps Script & Google Sheets tanpa biaya sewa server bulanan. Biaya eksternal opsional berikut menjadi tanggungan langsung Pihak Kedua apabila digunakan:
- **Domain Kustom (.com / .id)**: `[Estimasi Rp 150.000 - Rp 300.000 / tahun]` (jika tidak memakai URL default GitHub Pages / Web App).
- **Saldo / Paket API Kurir Live**: Biaya langganan atau top-up RajaOngkir Komerce v2 / Biteship v1 sesuai kuota pemakaian pengiriman toko (mode `MATRIX` lokal tetap gratis tanpa API key).
- **Google Workspace (Opsional)**: Jika klien ingin menaikkan kuota eksekusi Google Apps Script harian di atas batas akun Gmail gratis standar.
- **Anggaran Iklan Berbayar**: Saldo Meta Ads, Google Ads, atau TikTok Ads.

---

## 5. Ketentuan Revisi, Perubahan Lingkup & Hak Kekayaan Intelektual

1. **Mekanisme Revisi & Tambah/Kurang Fitur**: Seluruh permintaan penambahan, pengurangan, atau perubahan fungsi setelah SOW ditandatangani wajib dicatat melalui dokumen [`03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md`](./03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md) atau melalui tab `revisi` di [`portal-klien.html`](./portal-klien.html?page=revisi) untuk menyepakati penyesuaian biaya dan jadwal sebelum dikerjakan.
2. **Alur Persetujuan & Peninjauan Portal Klien**: Setiap dokumen yang dikirimkan klien melalui Portal Klien memiliki status peninjauan (`Menunggu Review`, `Disetujui`, atau `Perlu Revisi` beserta catatan pengembang) serta rekaman persetujuan digital.
3. **Kepemilikan Aset & Kode**: Setelah pelunasan Termin 2 diverifikasi dan berstatus `PAID`, seluruh akun Google Spreadsheet, folder Google Drive (`ARYASTORE_PAYMENTS` dan `ARYASTORE_PRODUCTS`), URL deployment Web App, serta repositori kode konfigurasi toko menjadi milik Pihak Kedua.
4. **Kerahasiaan Data (*Non-Disclosure*)**: Pihak Pertama menjaga kerahasiaan seluruh data pelanggan, transaksi, harga pokok, API key, dan kredensial milik Pihak Kedua serta tidak akan menyebarluaskan atau memakainya di luar kepentingan pengembangan proyek ini.

---

## 6. Lembar Persetujuan

Dengan menandatangani dokumen ini (secara fisik maupun digital melalui [`portal-klien.html?page=proposal`](./portal-klien.html?page=proposal)), kedua belah pihak menyetujui ruang lingkup, estimasi biaya, jadwal, serta ketentuan yang tercantum di atas.

| Pihak Pertama (Pengembang) | Pihak Kedua (Klien) |
|---|---|
| Nama: `[Nama Lengkap]` | Nama: `[Nama Lengkap]` |
| Jabatan: `[Jabatan]` | Jabatan: `[Jabatan]` |
| Tanggal: `[DD/MM/YYYY]` | Tanggal: `[DD/MM/YYYY]` |
| Tanda Tangan: ________________________ | Tanda Tangan: ________________________ |
