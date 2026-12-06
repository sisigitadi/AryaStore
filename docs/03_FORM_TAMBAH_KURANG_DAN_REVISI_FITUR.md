# Formulir Kendali Perubahan: Tambah, Kurang & Revisi Fitur Website

> **Dokumen Kesepakatan Perubahan Ruang Lingkup (*Feature Scope Adjustment & Change Request*)**  
> Proyek: **AryaStore E-Commerce Engine (Storefront & Admin Console)**  
> Tanggal Presentasi / Evaluasi: `[DD/MM/YYYY]`  
> Nomor Dokumen: `[CR/ARYA/2026/001]`

Dokumen ini digunakan bersama klien pada saat presentasi maupun selama proyek berjalan untuk menentukan fitur mana yang **dipertahankan**, **ditambah (+)**, **dikurangi/dinonaktifkan (-)**, atau **direvisi (~)** agar target peluncuran, biaya, dan ekspektasi tetap selaras.

---

## Bagian 1: Inventaris Fitur Baseline Saat Ini (Siap Demo / Tersedia di Kode)

Klien dapat mencentang status setiap modul saat ini sebagai acuan awal sebelum mengajukan perubahan:

### A. Modul Storefront (Tampilan Pembeli)

| Kode | Fitur / Fungsi Saat Ini | Status Klien (Pilih 1) | Catatan Penyesuaian Klien |
|---|---|---|---|
| `SF-01` | Header Sticky 2 Baris + Bilah Flash Sale Kondisional + Dropdown Collections | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-02` | Multi-Bahasa (`ID` & `EN`) dan Konversi 8 Mata Uang (`IDR`, `USD`, `SGD`, `MYR`, `EUR`, `AUD`, `GBP`, `JPY`) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-03` | Hero Campaign Carousel Multi-Slide (dikelola dari Admin Tab 8) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-04` | Katalog 3 Tab (`All Products`, `Discount`, `Bundles`), 8 Mode Sortir & Filter 3-Keadaan | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-05` | Kartu Produk 4:5 dengan Same-Item Hover Detail, Swatch Warna & Pill Ukuran Cepat (`XS`-`5XL`, `39`-`44`) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-06` | Modal Detail Produk (PDP): Cursor-Follow Zoom `2.25x`, Spesifikasi Material, `ORDER_NOTICE_TEXT`, Fit Finder, Delivery Estimator | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-07` | Tautan ke Marketplace Eksternal (Shopee, Tokopedia, TikTok Shop) per produk & di Footer | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-08` | Laci Keranjang (`Cart Drawer`): Chip Kupon 1-Klik, Progres Gratis Ongkir, Kalkulator Ongkir Hibrida & Checkout WhatsApp | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-09` | Pelacakan Pesanan Mandiri (`Order Tracker`) + Unggah Bukti Pembayaran ke Google Drive | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-10` | Formulir Pengajuan Retur / Tukar Ukuran Mandiri (`RTR-YYYYMM-XXX`) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `SF-11` | Panduan Ukuran (Apparel & Alas Kaki EU 38-46), Wishlist, Pencarian Langsung & Kebijakan Toko | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |

### B. Modul Admin Console & Backend

| Kode | Fitur / Fungsi Saat Ini | Status Klien (Pilih 1) | Catatan Penyesuaian Klien |
|---|---|---|---|
| `AD-01` | Login PIN RBAC 3 Peran (`Super Admin`, `Store Manager`, `Customer Service`) + Nama Operator + Auto-Lock 30 Menit | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-02` | Tab 1 & 9: Ringkasan KPI, Grafik SVG Interaktif & Atribusi UTM / Funnel 4-Tahap (Sanitasi RBAC) | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-03` | Tab 2: CRUD Produk, `compare_at_price`, Spesifikasi Material, Varian SKU, Upload Foto Drive & Cetak Hangtag QR + Code128 | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-04` | Tab 3: Manajemen Pesanan, Cek Bukti Bayar, Atur Ongkir Manual, Pembatalan (Restock Otomatis) & Input Resi `dd:mm:yyyy` | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-05` | Tab 4, 5, 6, 7: Antrean Retur, Kupon Promo, Direktori Pelanggan & Flash Sale / Bundle CRUD | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-06` | Tab 8: CMS Konten Storefront, Pengelola Slide Hero Carousel & Editor Daftar Peringatan Sebelum Order | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |
| `AD-07` | Tab 10 & 11: Log Audit & Event, Pengaturan API Kurir, Matriks Ongkir, Piksel Iklan, Ekspor CSV Feed & Reset DB | `[ ] Pertahankan [ ] Revisi [ ] Nonaktifkan` | `[...]` |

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
| `REM-01` | `[Contoh: SF-02]` | `[Sembunyikan konversi 7 mata uang asing, kunci ke IDR saja]` | `[Fokus penjualan masih pasar domestik Indonesia]` | `[Sembunyikan pemilih valas di Locale Modal]` | `[0 Hari / Termasuk]` | `[ ] Disetujui [ ] Dibatalkan` |
| `REM-02` | `[Contoh: SF-07]` | `[Sembunyikan tautan Shopee/Tokopedia/TikTok Shop]` | `[Toko hanya melayani transaksi direct website]` | `[Kosongkan MARKETPLACE_LINKS_JSON & sembunyikan blok UI]` | `[0 Hari / Termasuk]` | `[ ] Disetujui [ ] Dibatalkan` |
| `REM-03` | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` | `[ ] Disetujui [ ] Dibatalkan` |

---

## Bagian 4: Daftar Permintaan REVISI / Penyesuaian Fungsi (`~ REVISE`)

Gunakan tabel ini untuk perubahan perilaku fitur yang sudah ada (misal perubahan teks, aturan bisnis, atau alur formulir):

| ID | Modul / Tab Terkait | Kondisi Saat Ini (*As-Is*) | Perubahan yang Diinginkan (*To-Be*) | Kategori (`Minor/UI` atau `Mayor/Logika`) | Dampak Waktu & Biaya | Status Persetujuan |
|---|---|---|---|---|---|---|
| `REV-01` | `[Contoh: SF-08 / Cart Drawer]` | `[Kolom alamat pada form checkout bersifat opsional di validasi awal]` | `[Jadikan kolom alamat lengkap + kode pos wajib diisi sebelum redirect WA]` | `[Minor / Validasi]` | `[0.5 Hari / Termasuk]` | `[ ] Disetujui [ ] Ditolak` |
| `REV-02` | `[Contoh: AD-04 / Tab Pesanan]` | `[Cetak alamat pengiriman belum memiliki template label stiker paket]` | `[Tambahkan tombol cetak label alamat pengiriman selain hangtag barcode]` | `[Sedang / Fitur Cetak]` | `[+1 Hari / Rp ...]` | `[ ] Disetujui [ ] Ditolak` |
| `REV-03` | `[Contoh: SF-04 / Katalog]` | `[Kategori saat ini: Outerwear, Tops, Bottoms, Footwear, Accessories]` | `[Sesuaikan kategori menjadi: ...]` | `[Sedang / Skema]` | `[...]` | `[ ] Disetujui [ ] Ditolak` |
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
