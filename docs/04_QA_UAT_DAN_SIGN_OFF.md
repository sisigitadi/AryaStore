# Checklist QA, Design Sign-Off & Lembar UAT Klien (v3.2.0)

> **Pengujian Mutu Teknis & Uji Terima Pengguna (*User Acceptance Testing*)**  
> Proyek: **AryaStore E-Commerce Engine v3.2.0**  
> Tampilan Interaktif Portal: [`portal-klien.html?page=uat`](./portal-klien.html?page=uat)  
> Penguji QA / Klien: `[Nama Penguji]` | Tanggal: `[DD/MM/YYYY]`

---

## Bagian 1: Persetujuan Desain & Copywriting (*Design & Content Sign-Off*)

| Aspek Desain & Konten | Kriteria Verifikasi | Status | Catatan |
|---|---|---|---|
| Identitas Visual **Monochrome Gallery** | Warna `#FFFFFF`, `#F5F5F5`, `#1C1C1C`, `#5E5D5D`, font `Archivo` + `Plus Jakarta Sans`, rasio kontras WCAG AA | `[ ] Setuju [ ] Revisi` | `[...]` |
| Gerbang **Linktree `/` (`#333333`)** | Kanvas matte `#333333`, avatar lingkaran, bio ID/EN, tombol berbingkai putih, ikon sosial, & Bottom Dock Putih 3 Bundle | `[ ] Setuju [ ] Revisi` | `[...]` |
| Slide Hero Carousel & **Collab Events** | Foto, judul, subjudul, dan CTA Hero serta galeri 3 acara kolaborasi (`EVT-001`..`003`) tampil rapi pada ID dan EN | `[ ] Setuju [ ] Revisi` | `[...]` |
| Teks Kebijakan Toko (`#policy-modal`) & Order Notice | *Terms*, *Privacy*, *Shipping*, *Refund Policy*, & poin "PERHATIKAN SEBELUM ORDER :" sesuai aturan toko | `[ ] Setuju [ ] Revisi` | `[...]` |
| Katalog 19 Produk, Harga Coret & Foto Varian | Nama produk, harga aktif, `compare_at_price`, foto hover, dan stok 116 SKU (`XS`-`5XL`, `39`-`44`) sudah tepat | `[ ] Setuju [ ] Revisi` | `[...]` |
| **Dynamic OG Preview & Ikon Admin PWA** | Pratinjau tautan WA/sosmed (`og-image.jpg` 1200x630 / per produk) dan ikon PWA (`192x192`, `512x512`) sesuai identitas brand | `[ ] Setuju [ ] Revisi` | `[...]` |

---

## Bagian 2: Matriks Uji Fungsi (*UAT Test Cases*)

### A. Sisi Pembeli (Linktree & Storefront)

| ID Uji | Skenario Pengujian | Hasil yang Diharapkan | Status (`PASS`/`FAIL`) |
|---|---|---|---|
| `UAT-01` | Buka rute root `/` (Linktree `#333333`), klik tombol toko & klik item Bottom Dock | Tampil Linktree + 3 thumbnail bundle (`BND-001`..`003`); tombol masuk membuka `?view=home` tanpa reload | `[ ]` |
| `UAT-02` | Ganti bahasa (`ID`/`EN`) dan mata uang (`IDR`/`USD`/`SGD`/dll.) di `#locale-modal` | Seluruh label UI, tombol, harga, dan harga coret 19 produk & 3 bundle terkonversi instan | `[ ]` |
| `UAT-03` | Filter kategori, harga, ukuran (`XS`-`5XL` / `EU 39`-`44`), dan status stok | Grid produk tersaring akurat dan chip filter aktif bisa dihapus 1-klik | `[ ]` |
| `UAT-04` | Hover kartu produk, klik swatch warna, buka PDP & gerakkan kursor di foto | Foto berganti ke `hover_image_url` / zoom `DETAIL`, PDP membuka zoom `2.25x`, spesifikasi material, dan Fit Finder | `[ ]` |
| `UAT-05` | Uji **Floating WA CS Home** (`#floating-wa-cs-btn`) & **Tanya CS Inline Modal Produk** | Di Home membuka `#wa-cs-dispatch-modal`; di PDP/Quick-Buy panel `#pdp-wa-cs-inline-panel` / `#qb-wa-cs-inline-panel` muncul di dalam modal dengan SKU/harga/URL terisi otomatis | `[ ]` |
| `UAT-06` | Buka seksi **Collab Events** (`#collab-events-section`) dan klik salah satu kartu event | Modal lookbook `#collab-event-modal` menampilkan galeri foto event dan daftar produk terkait | `[ ]` |
| `UAT-07` | Uji **6 Tipe Promo** (`WELCOME10`, `HEMAT50K`, `BOGO2TOP`, `WEBONLY15`, `FOLLOWIG35K`, `FREESHIPMAX`) & chip 1-klik di `#cart-drawer` | Setiap tipe promo (termasuk BOGO, Channel Exclusive, input handle Social Follow, & Free Shipping) memotong total/ongkir secara akurat | `[ ]` |
| `UAT-08` | Isi alamat baku **38 Provinsi Indonesia** (atau Internasional) & pilih **Jastip** (`FULL_PREPAID`, `DP_50`, `SPLIT_RUNNER`) | Dropdown 38 provinsi memetakan zona ongkir, rincian fee Jastip & total DP/bagi-bayar tampil transparan | `[ ]` |
| `UAT-09` | Klik Checkout via WhatsApp -> konfirmasi modal anti-popup-blocker | `createOrder` sukses membuat `INV-YYYYMM-XXX` (`Orders` 24 kolom), stok SKU berkurang di `ProductVariants`, & tombol WhatsApp berfungsi | `[ ]` |
| `UAT-10` | Uji *Anti-Overselling*: pesan melebihi sisa stok SKU | Sistem menolak order dan menampilkan pesan sisa stok tanpa memotong stok menjadi minus | `[ ]` |
| `UAT-11` | Buka `#order-tracker-modal` / `#quick-account-fab`, cari invoice (dengan No. WA cocok) & unggah bukti bayar | Bukti transfer tersimpan ke Google Drive (`ARYASTORE_PAYMENTS`) dan status berubah | `[ ]` |
| `UAT-12` | Ajukan tukar ukuran / retur melalui `#return-modal` | Sistem membuat ID `RTR-YYYYMM-XXX` berstatus `Diajukan` | `[ ]` |

### B. Sisi Staff (Admin Console 12-Tab Multi-Account RBAC & Admin PWA)

| ID Uji | Skenario Pengujian | Hasil yang Diharapkan | Status (`PASS`/`FAIL`) |
|---|---|---|---|
| `UAT-13` | Login sebagai **Customer Service** (PIN multi-akun di `STAFF_ACCOUNTS_JSON`) | Hanya 4 tab operasional (`Overview`, `Orders`, `Returns`, `Customers`) + Tab 12 (`?scope=cs`); omzet disamarkan; tombol portal & batal order tersembunyi; nama staff tercatat di `AuditLogs` | `[ ]` |
| `UAT-14` | Login sebagai **Store Manager** (PIN multi-akun di `STAFF_ACCOUNTS_JSON`) | 8 tab operasional (`Overview`, `Products`, `Orders`, `Returns`, `Coupons`, `Bundles`, `Content`, `Analytics`) + Tab 12 (`?scope=manager`); PII disanitasi; tombol portal tersembunyi | `[ ]` |
| `UAT-15` | Login sebagai **Super Admin** (1 akun terkunci, `PIN_SUPER_ADMIN` yang diatur di `Settings`) | Seluruh 12 tab aktif penuh (`?scope=all`), kartu Portal Klien `#admin-superadmin-portal-card` tampil di Tab 12, serta tombol Ekspor KPI 6 Format aktif di Tab 1 | `[ ]` |
| `UAT-16` | Tab 1 & 9: Periksa **Analisa Peringkat 38 Provinsi** & uji **Ekspor Laporan KPI 6 Format** (Super Admin) | Grafik & tabel provinsi tampil akurat; ekspor `Excel (.xlsx)`, `CSV`, `Google Sheets`, `Markdown`, `PDF`, dan `JSON` berhasil diunduh/dibuat | `[ ]` |
| `UAT-17` | Tab 2 & 7: Edit produk (`compare_at_price`), upload foto Drive, cek **Live OG Preview**, cetak Hangtag, & CRUD **Collab Events** | Foto tersimpan di `ARYASTORE_PRODUCTS`, etalase & seksi Collab langsung terbarui, hangtag `50mm x 90mm` menampilkan QR + Code128 | `[ ]` |
| `UAT-18` | Tab 3: Verifikasi order (termasuk Jastip & 38 provinsi) -> `Diproses` -> input resi (`dd:mm:yyyy`) -> `Terkirim` | `updateOrderShipping` menyimpan resi; status `Terkirim` otomatis menutup order ke `Selesai`; pembatalan mengembalikan stok SKU | `[ ]` |
| `UAT-19` | Tab 5 & 8: Buat kupon bertipe `BOGO`/`SOCIAL_FOLLOW`, edit slide Hero Carousel, `ORDER_NOTICE_TEXT`, & **Template WA CS** | Perubahan promo, carousel, notice PDP, dan teks pesan WA CS langsung sinkron di storefront | `[ ]` |
| `UAT-20` | Tab 11: Uji **Multi-Account Staff Editor**, **Linktree Manager**, **Jastip Config**, *Test Carrier*, & Ekspor CSV Feed | Validasi PIN unik & blokir `Super Admin` ganda bekerja; uji kurir (`RajaOngkir`/`Biteship`) & CSV Google/Meta/TikTok berhasil | `[ ]` |

### C. Keamanan, SEO/GEO, Admin PWA & Responsivitas Mobile

| ID Uji | Skenario Pengujian | Hasil yang Diharapkan | Status (`PASS`/`FAIL`) |
|---|---|---|---|
| `UAT-21` | Periksa respons `getPublicConfig()` di browser console / network | Tidak ada `PIN_*`, `STAFF_ACCOUNTS_JSON`, `RAJAONGKIR_API_KEY`, `BITESHIP_API_KEY`, atau `DRIVE_*` yang bocor; hanya `CS_WHATSAPP_CONTACTS` tersanitasi | `[ ]` |
| `UAT-22` | Periksa `robots.txt`, `sitemap.xml` (25 URL), `llms.txt`, & OpenGraph `doGet(e)` (`?product=PRD-001`) | Seluruh file merespons HTTP 200 dan meta tag `og:*`/`twitter:*` terinjeksi dinamis di HTML | `[ ]` |
| `UAT-23` | Uji instalasi **Admin PWA** dari `./?admin=1` (Chrome Android / Safari iOS / Desktop) | Aplikasi terpasang dengan ikon `192`/`512`, mode `standalone`, dan Service Worker `sw.js` aktif tanpa mengganggu request GAS | `[ ]` |
| `UAT-24` | Uji layout 375px / 768px / Desktop, keyboard `Escape` LIFO, & auto-lock 30 menit | Zero horizontal scroll, tombol >= `44x44px`, input mobile `16px`, modal tertutup LIFO via `ESC`, sesi terkunci otomatis setelah 30 menit | `[ ]` |

---

## Lembar Pengesahan UAT

Dengan menandatangani lembar ini (secara fisik maupun digital melalui [`portal-klien.html?page=uat`](./portal-klien.html?page=uat)), Pihak Klien menyatakan telah menguji fitur utama pada lingkungan pratinjau/produksi dan menyetujui peluncuran ke tahap *Go-Live*.

| Perwakilan Klien | Tim QA / Pengembang |
|---|---|
| Nama: `[Nama Lengkap]` | Nama: `[Nama Lengkap]` |
| Tanggal: `[DD/MM/YYYY]` | Tanggal: `[DD/MM/YYYY]` |
| Tanda Tangan: ________________________ | Tanda Tangan: ________________________ |
