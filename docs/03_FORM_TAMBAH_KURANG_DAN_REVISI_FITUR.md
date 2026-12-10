# Formulir Kendali Perubahan: Tambah, Kurang & Revisi Fitur Website (v3.2.0)

> **Dokumen Kesepakatan Perubahan Ruang Lingkup (*Feature Scope Adjustment & Change Request*)**  
> Proyek: **AryaStore E-Commerce Engine v3.2.0 (Linktree + Storefront + Admin Console PWA)**  
> Tampilan Interaktif Portal: [`portal-klien.html?page=revisi`](./portal-klien.html?page=revisi)  
> Tanggal Presentasi / Evaluasi: `[DD/MM/YYYY]` | Nomor Dokumen: `[CR/ARYA/2026/001]`

Dokumen ini digunakan bersama klien pada saat presentasi maupun selama proyek berjalan untuk menentukan fitur mana yang **dipertahankan**, **ditambah (+)**, **dikurangi/dinonaktifkan (-)**, atau **direvisi (~)** agar target peluncuran, biaya, dan ekspektasi tetap selaras.

---

## Bagian 1: Inventaris Fitur Baseline v3.2.0 (Siap Demo / Tersedia di Kode)

Klien dapat mencentang status setiap modul saat ini sebagai acuan awal sebelum mengajukan perubahan:

### A. Modul Linktree & Storefront Pelanggan

| Kode | Fitur / Fungsi Saat Ini | Status Klien (Pilih 1) | Catatan Penyesuaian Klien |
|---|---|---|---|
| `SF-01` | **Dual-View Routing & Linktree `/`**: Gerbang bio-links berlatar `#333333`, profil, tombol tautan putih, video YouTube opsional, & Bottom Dock 3 Bundle (`BND-001`..`003`) -> `?view=home` | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-02` | Header Sticky 2 Baris + Bilah Flash Sale Kondisional + Dropdown Collections | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-03` | Multi-Bahasa (`ID` & `EN`) dan Konversi 8 Mata Uang (`IDR`, `USD`, `SGD`, `MYR`, `EUR`, `AUD`, `GBP`, `JPY`) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-04` | Hero Campaign Carousel Multi-Slide (dikelola dari Admin Tab 8) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-05` | **Showoff Kolaborasi Event (`#collab-events-section`)**: Seksi editorial 3 acara (`EVT-001`..`003`) & modal lookbook interaktif | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-06` | Katalog 3 Tab (`All Products`, `Discount`, `Bundles`), 19 Produk (16 kolom), 3 Bundle, 8 Mode Sortir & Filter 3-Keadaan | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-07` | Kartu Produk 4:5 dengan Same-Item Hover Detail, Swatch Warna & Pill Ukuran Cepat (`XS`-`5XL`, `EU 39`-`44`, 116 SKU) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-08` | Modal Detail Produk (PDP): Cursor-Follow Zoom `2.25x`, Spesifikasi Material, `ORDER_NOTICE_TEXT`, Fit Finder, Delivery Estimator | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-09` | **WhatsApp CS Dual-Konteks**: Tombol mengambang WA CS Beranda (`#floating-wa-cs-btn`) + Panel Inline Tanya CS di dalam Modal Produk & Quick-Buy (interpolasi SKU/harga/URL + pilih CS aktif) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-10` | Tautan ke Marketplace Eksternal (Shopee, Tokopedia, TikTok Shop) per produk & di Footer | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-11` | Laci Keranjang (`Cart Drawer`): Chip Kupon 1-Klik, **6 Tipe Promo** (`PERCENT`, `FIXED`, `BOGO`, `CHANNEL_EXCLUSIVE`, `SOCIAL_FOLLOW`, `FREE_SHIPPING`), Progres Gratis Ongkir | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-12` | **Checkout 38 Provinsi & Jastip 3-Mode Bayar**: Dropdown baku 38 Provinsi Indonesia + Internasional (`Orders` 24 kolom), kurir hibrida (`RajaOngkir v2`/`Biteship v1`/`Matrix`), & opsi Jastip (`FULL_PREPAID`, `DP_50`, `SPLIT_RUNNER`) + modal anti-popup-blocker | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-13` | Pelacakan Pesanan Mandiri (`Order Tracker`) + Unggah Bukti Pembayaran ke Google Drive (tervalidasi WA) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-14` | Formulir Pengajuan Retur / Tukar Ukuran Mandiri (`RTR-YYYYMM-XXX`) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-15` | Panduan Ukuran (Apparel & Alas Kaki EU 38-46), Wishlist, Pencarian Langsung & Kebijakan Toko | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-16` | **SEO, GEO (`llms.txt`), Sitemap & Dynamic OG (`doGet(e)`)**: `robots.txt`, `sitemap.xml` (25 URL), `llms.txt`, JSON-LD `@graph`, & injeksi OpenGraph per item | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-17` | Banner Persetujuan Cookie (`Google Consent Mode v2`) & Integrasi Piksel (GA4, GTM, Google Ads, Meta, TikTok) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |

### B. Modul Admin Console PWA (12 Tab Multi-Account RBAC) & Backend

| Kode | Fitur / Fungsi Saat Ini | Status Klien (Pilih 1) | Catatan Penyesuaian Klien |
|---|---|---|---|
| `AD-01` | **Multi-Account RBAC & Admin PWA (`./?admin=1`)**: 1 Super Admin terkunci + multi Store Manager + multi CS (WA CS + PIN unik), nama operator di `AuditLogs`, Auto-Lock 30 menit, & instalasi aplikasi PWA (`admin-manifest.webmanifest`, `sw.js`) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-02` | **Tab 1 (`Overview`)**: Ringkasan KPI, Grafik SVG, **Analisa Peringkat 38 Provinsi**, & **Ekspor Laporan KPI 6 Format** (Google Sheets, Excel `.xlsx`, CSV, Markdown `.md`, PDF, JSON) eksklusif Super Admin | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-03` | **Tab 2 (`Products`)**: CRUD Produk (16 col), `compare_at_price`, Spesifikasi Material, 116 SKU Varian, Upload Foto Drive, **Live OG Preview Simulator**, & Cetak Hangtag QR + Code128 | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-04` | **Tab 3 (`Orders`)**: Manajemen Pesanan (24 kolom: 38 Provinsi, Alamat JSON, Mode Jastip), Cek Bukti Bayar, Atur Ongkir Manual, Pembatalan (Restock Otomatis), & Input Resi `dd:mm:yyyy` | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-05` | **Tab 4 (`Returns`)**: Antrean Retur / Tukar Ukuran (`RTR-YYYYMM-XXX`) & catatan persetujuan | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-06` | **Tab 5 (`Coupons`)**: Manajemen Kupon & Promo Masa Depan (7 col `rules_json`: `PERCENT`, `FIXED`, `BOGO`, `CHANNEL_EXCLUSIVE`, `SOCIAL_FOLLOW`, `FREE_SHIPPING`) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-07` | **Tab 6 (`Customers`)**: Direktori Pelanggan, total pesanan, total belanja & catatan preferensi VIP/CS | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-08` | **Tab 7 (`Bundles & Collab`)**: CRUD Flash Sale, 3+ Paket Bundling & **Collab Events** (`COLLAB_EVENTS_JSON`) beserta upload galeri Drive | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-09` | **Tab 8 (`Content CMS`)**: Pengelola Slide Hero Carousel, Pengumuman Atas, `ORDER_NOTICE_TEXT`, & **Template Pesan WA CS** (Home & Produk, ID/EN) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-10` | **Tab 9 (`Analytics`)**: Analitik 38 Provinsi, Funnel Konversi 4-Tahap, & Atribusi UTM/gclid/fbclid/ttclid (PII disanitasi untuk Store Manager) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-11` | **Tab 10 & 11 (`Audit` & `Settings`)**: Log Audit & Event, Multi-Akun Staff, Linktree Manager, Konfigurasi Jastip, Main OG Simulator, API Kurir, Piksel, Ekspor CSV Feed & Backup | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-12` | **Tab 12 (`Infographics` & Portal Shortcut)**: Panduan & Infografis interaktif bahasa awam terfilter peran (`?scope=all|manager|cs`) + kartu pintasan Portal Dokumen Klien & Invoice khusus **Super Admin** | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |

---

## Bagian 2: Daftar Permintaan TAMBAH Fitur Baru (`+ ADD`)

Gunakan tabel ini untuk mencatat fitur/fungsi baru yang belum ada di sistem saat ini:

| ID | Nama Fitur Baru yang Diminta | Deskripsi Kebutuhan Bisnis Klien | Prioritas (`Wajib Go-Live` / `Fase 2`) | Dampak Estimasi Waktu | Dampak Biaya (IDR) | Status Persetujuan |
|---|---|---|---|---|---|---|
| `ADD-01` | `[Contoh: Integrasi Midtrans Snap / QRIS Otomatis]` | `[Pembeli langsung bayar VA/QRIS tanpa unggah bukti manual]` | `[...]` | `[+X Hari Kerja]` | `[+Rp ...]` | `[ ] Disetujui [ ] Ditunda` |
| `ADD-02` | `[Contoh: Notifikasi WhatsApp Gateway Otomatis (Fonnte/Wablas)]` | `[Kirim pesan otomatis ke WA pembeli saat resi diinput admin]` | `[...]` | `[+X Hari Kerja]` | `[+Rp ...]` | `[ ] Disetujui [ ] Ditunda` |
| `ADD-03` | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` | `[ ] Disetujui [ ] Ditunda` |

---

## Bagian 3: Daftar Permintaan KURANG / Nonaktifkan Fitur (`- REMOVE`)

Gunakan tabel ini apabila klien ingin menyederhanakan tampilan dengan menyembunyikan atau menghapus fitur yang belum diperlukan:

| ID | Kode Fitur Terkait | Fitur yang Dikurangi / Dinonaktifkan | Alasan Bisnis Klien | Dampak Teknis (Sembunyikan UI / Hapus Endpoint) | Dampak Waktu / Biaya | Status Persetujuan |
|---|---|---|---|---|---|---|
| `REM-01` | `[Contoh: SF-03]` | `[Sembunyikan konversi 7 mata uang asing, kunci ke IDR saja]` | `[Fokus penjualan masih pasar domestik Indonesia]` | `[Sembunyikan pemilih valas di Locale Modal]` | `[0 Hari / Termasuk]` | `[ ] Disetujui [ ] Dibatalkan` |
| `REM-02` | `[Contoh: SF-10]` | `[Sembunyikan tautan Shopee/Tokopedia/TikTok Shop]` | `[Toko hanya melayani transaksi direct website]` | `[Kosongkan MARKETPLACE_LINKS_JSON & sembunyikan blok UI]` | `[0 Hari / Termasuk]` | `[ ] Disetujui [ ] Dibatalkan` |
| `REM-03` | `[Contoh: SF-12 (Jastip)]` | `[Nonaktifkan opsi pengiriman Jastip sementara]` | `[Toko hanya melayani pengiriman ekspedisi reguler/instan]` | `[Set domestic_enabled & intl_enabled ke false di JASTIP_CONFIG_JSON]` | `[0 Hari / Termasuk]` | `[ ] Disetujui [ ] Dibatalkan` |

---

## Bagian 4: Daftar Permintaan REVISI / Penyesuaian Fungsi (`~ REVISE`)

Gunakan tabel ini untuk perubahan perilaku fitur yang sudah ada (misal perubahan teks, aturan bisnis, atau alur formulir):

| ID | Modul / Tab Terkait | Kondisi Saat Ini (*As-Is*) | Perubahan yang Diinginkan (*To-Be*) | Kategori (`Minor/UI` atau `Mayor/Logika`) | Dampak Waktu & Biaya | Status Persetujuan |
|---|---|---|---|---|---|---|
| `REV-01` | `[Contoh: SF-12 / Jastip Checkout]` | `[Mode pembayaran Jastip mengaktifkan 3 opsi: FULL_PREPAID, DP_50, SPLIT_RUNNER dengan DP 50%]` | `[Batasi hanya mode FULL_PREPAID dan DP_50, serta ubah jadwal batch menjadi setiap hari Jumat]` | `[Minor / Konfigurasi]` | `[0.5 Hari / Termasuk]` | `[ ] Disetujui [ ] Ditolak` |
| `REV-02` | `[Contoh: AD-04 / Tab Pesanan]` | `[Cetak alamat pengiriman belum memiliki template label stiker paket]` | `[Tambahkan tombol cetak label alamat pengiriman 38 provinsi selain hangtag barcode]` | `[Sedang / Fitur Cetak]` | `[+1 Hari / Rp ...]` | `[ ] Disetujui [ ] Ditolak` |
| `REV-03` | `[Contoh: SF-06 / Katalog]` | `[Kategori saat ini: Outerwear, Tops, Bottoms, Footwear, Accessories]` | `[Sesuaikan kategori menjadi: ...]` | `[Sedang / Skema]` | `[...]` | `[ ] Disetujui [ ] Ditolak` |
| `REV-04` | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` | `[ ] Disetujui [ ] Ditolak` |

---

## Bagian 5: Ringkasan Dampak & Risalah Keputusan Rapat (*Minutes of Meeting*)

- **Tanggal & Waktu Rapat**: `[DD/MM/YYYY, HH:mm WIB]`
- **Peserta**: `[Daftar Nama dari Pihak Klien & Pengembang]`
- **Total Penyesuaian Disetujui**:
  - Jumlah Fitur Ditambah (`+ ADD`): `[0]`
  - Jumlah Fitur Dikurangi (`- REMOVE`): `[0]`
  - Jumlah Revisi Fungsi (`~ REVISE`): `[0]`
- **Perubahan Nilai Kontrak**: `[Tetap / +Rp ... / -Rp ...]`
- **Perubahan Target Tanggal Go-Live**: `[Tetap DD/MM/YYYY / Bergeser ke DD/MM/YYYY]`
- **Catatan Keputusan Tambahan**:
  1. `[Catatan 1]`
  2. `[Catatan 2]`

---

## Lembar Pengesahan Perubahan

Seluruh item dengan status `Disetujui` pada dokumen ini menjadi adendum resmi terhadap SOW dan acuan pengerjaan tim teknis.

| Disetujui oleh (Klien) | Dikonfirmasi oleh (Pengembang) |
|---|---|
| Nama: `[Nama Lengkap]` | Nama: `[Nama Lengkap]` |
| Jabatan: `[Jabatan]` | Jabatan: `[Jabatan]` |
| Tanggal: `[DD/MM/YYYY]` | Tanggal: `[DD/MM/YYYY]` |
| Tanda Tangan: ________________________ | Tanda Tangan: ________________________ |
