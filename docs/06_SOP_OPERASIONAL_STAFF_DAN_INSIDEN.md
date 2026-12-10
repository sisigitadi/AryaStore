# SOP Operasional Staff Admin Console & Runbook Insiden (v3.2.0)

> **Panduan Kerja Harian Tim Operasional & Penanganan Gangguan**  
> Sistem: **AryaStore Admin Console PWA (Multi-Account RBAC 12-Tab)**  
> Versi Sistem: **v3.2.0** | Checklist Cutover: [`07_CHECKLIST_GO_LIVE_CUTOVER_DAN_ADMIN_PWA.md`](./07_CHECKLIST_GO_LIVE_CUTOVER_DAN_ADMIN_PWA.md)

---

## 1. Aturan Masuk, Multi-Account RBAC & Keamanan Sesi Staff

1. **Akses Ruang Admin**: Buka `./?admin=1` (atau melalui aplikasi **Admin PWA** yang terinstal di HP/Desktop, ikon Akun/Admin di header storefront, atau pintasan di modal `Order Tracker`).
2. **Login Multi-Account PIN Unik**:
   - **Super Admin (1 Akun Terkunci)**: Masuk menggunakan PIN rahasia utama (`PIN_SUPER_ADMIN`). Tidak boleh dibuatkan duplikat di daftar staff.
   - **Store Manager & Customer Service (Multi-Akun)**: Masing-masing staff masuk memakai **PIN pribadi unik** yang terdaftar pada `STAFF_ACCOUNTS_JSON` (setiap nama staff dan peran tercatat otomatis ke `AuditLogs` tanpa bisa memalsukan nama akun lain).
3. **Kerahasiaan & Auto-Lock**: Jangan membagikan PIN pribadi maupun PIN `Super Admin`. Sistem **mengunci sesi otomatis setelah 30 menit tanpa aktivitas** (klik `Logout` secara manual saat meninggalkan perangkat).

---

## 2. SOP Harian Berdasarkan Peran (RBAC 12-Tab)

### A. Customer Service (CS) : Akses 4 Tab Operasional + Tab 12 (`Overview`, `Orders`, `Returns`, `Customers`, `Infographics ?scope=cs`)
1. **Tangani Konsultasi Masuk WhatsApp CS (Home & Produk)**:
   - Pastikan nomor WhatsApp aktif Anda tercatat benar pada akun CS di `STAFF_ACCOUNTS_JSON` agar muncul pada modal Chat CS Home maupun panel inline **Tanya CS via WhatsApp** di Modal Produk.
   - Pelanggan yang mengklik tombol dari halaman produk otomatis mengirimkan nama produk, SKU, warna, ukuran, harga, dan tautan produk sehingga CS dapat langsung mengecek stok dan menjawab cepat.
2. **Cek Pesanan Baru, Alamat 38 Provinsi, Jastip & Bukti Bayar (Tab 3 - `Orders`)**:
   - Pantau pesanan berstatus `Menunggu Pembayaran` dan `Bukti Diupload` / `Verifikasi Pembayaran`.
   - Periksa provinsi tujuan (38 Provinsi Indonesia / Internasional), rincian alamat terstruktur, serta apakah pesanan memakai layanan **Jastip** beserta mode bayarnya (`FULL_PREPAID`, `DP_50`, atau `SPLIT_RUNNER`).
   - Cocokkan foto bukti transfer dari tautan Google Drive dengan mutasi rekening toko (termasuk nominal DP 50% bila memakai `DP_50`), lalu ubah status menjadi `Diproses`.
   - *Batasan RBAC*: CS **tidak diizinkan** mengubah ongkos kirim manual atau mengubah status menjadi `Dibatalkan`. Eskalasi ke Store Manager / Super Admin bila ada pembatalan atau penyesuaian ongkir.
3. **Input Nomor Resi Pengiriman (Tab 3 - `Orders`)**:
   - Buka modal pengiriman (`#admin-shipping-modal`), pilih kurir, isi **Nomor Resi**, pilih **Tanggal Kirim** menggunakan 5 dropdown terstruktur (`dd:mm:yyyy`), ubah status kirim ke `Dalam Pengiriman`, dan kirim update ke WhatsApp pembeli.
   - Setelah paket diterima, ubah status kirim menjadi `Terkirim` agar pesanan otomatis tertutup sebagai `Selesai` dan total belanja pelanggan di sheet `Customers` terakumulasi.
4. **Tangani Retur / Tukar Ukuran (Tab 4 - `Returns`) & Catat Preferensi Pelanggan (Tab 6 - `Customers`)**:
   - Periksa antrean `Diajukan` (`RTR-YYYYMM-XXX`), cek stok ukuran pengganti, lalu putuskan `Disetujui` atau `Ditolak` dengan alasan jelas di `admin_notes`.
   - Catat ukuran favorit atau catatan pengiriman pelanggan di Tab 6.
5. **Panduan Kerja & Infografis (Tab 12 - `?scope=cs`)**:
   - Gunakan Tab 12 untuk meninjau diagram alur transaksi dan panduan kerja khusus peran Customer Service.

### B. Store Manager : Akses 8 Tab Operasional + Tab 12 (`Overview`, `Products`, `Orders`, `Returns`, `Coupons`, `Bundles`, `Content`, `Analytics`, `Infographics ?scope=manager`)
1. **Kelola Katalog 16-Kolom, Harga Coret, Varian SKU & OG Produk (Tab 2 - `Products`)**:
   - Tambah/Edit produk beserta terjemahan `name_en` dan `description_en`, berat gram (`weight_gram`), `material_specs` (bahan, gramasi, fit, perawatan), `compare_at_price` (untuk diskon & tab `DISCOUNT`), dan pratinjau **Live OG Preview** per produk.
   - Unggah foto utama, `hover_image_url`, dan foto tiap warna ke Google Drive (`ARYASTORE_PRODUCTS`), pantau stok menipis (1-5 unit) & habis (0 unit), serta cetak **Hangtag Barcode (`50mm x 90mm`)**.
2. **Kelola 6 Tipe Kupon Promo Masa Depan (Tab 5 - `Coupons`)**:
   - Kelola kupon aktif di `Coupons` (7 kolom `rules_json`) meliputi: `PERCENT`, `FIXED`, `BOGO` (beli X gratis Y), `CHANNEL_EXCLUSIVE` (khusus web/Linktree), `SOCIAL_FOLLOW` (wajib follow sosmed), dan `FREE_SHIPPING` (subsidi ongkir).
3. **Kelola Flash Sale, 3+ Bundle & Collab Events (Tab 7 - `Bundles & Collab`)**:
   - Atur periode Flash Sale, paket bundling (`BND-001`..`BND-003` yang juga tampil di Bottom Dock Linktree `/`), dan tambah/edit **Collab Events** (`COLLAB_EVENTS_JSON`, status `ongoing`/`upcoming`/`archive`, galeri foto Drive, serta produk terkait).
4. **Kelola Konten Etalase & Template WA CS (Tab 8 - `Content`)**:
   - Perbarui **Hero Carousel (`HERO_SLIDES_JSON`)**, pengumuman atas, poin **"PERHATIKAN SEBELUM ORDER :"** (`ORDER_NOTICE_TEXT` & `_EN`), dan **Template Pesan WA CS** (`WA_CS_HOME_TEMPLATE` & `WA_CS_PRODUCT_TEMPLATE` ID/EN).
5. **Pengawasan Pesanan & Analitik 38 Provinsi (Tab 3 & Tab 9)**:
   - Tangani penyesuaian ongkir manual, pesanan Jastip, dan pembatalan pesanan (`Dibatalkan` otomatis mengembalikan stok SKU ke `ProductVariants`).
   - Pantau **Peringkat 38 Provinsi**, corong konversi 4-tahap, dan atribusi UTM di **Tab 9 (`Analytics`)** (PII pelanggan disanitasi otomatis).
   - Akses Tab 12 (`?scope=manager`) untuk panduan CS dan Store Manager (pintasan Portal Klien tetap tersembunyi).

### C. Super Admin (1 Akun Terkunci) : Akses Penuh 12 Tab + Portal Dokumen Klien
1. **Ringkasan Eksekutif & Ekspor Laporan KPI 6 Format (Tab 1 - `Overview`)**:
   - Pantau omzet menyeluruh, grafik SVG, analisa peringkat 38 provinsi, dan unduh laporan melalui tombol **Unduh Laporan KPI (6 Format)**: **Google Sheets**, **Excel (`.xlsx`)**, **CSV**, **Markdown (`.md`)**, **PDF**, dan **JSON** (eksklusif Super Admin).
2. **Audit Keamanan & Telemetri (Tab 10 - `Audit`)**:
   - Tinjau riwayat aksi tiap akun staff di `AuditLogs` serta event corong konversi di `EventLogs`.
3. **Pengaturan Sistem, Linktree, Jastip, Multi-Akun Staff & OG Simulator (Tab 11 - `Settings`)**:
   - Kelola **Multi-Akun Staff (`STAFF_ACCOUNTS_JSON`)**: tambah/nonaktifkan Store Manager dan CS beserta nomor WA CS dan PIN unik (sistem memblokir penambahan Super Admin kedua maupun PIN kembar).
   - Kelola **Halaman Linktree `/` (`LINKS_PAGE_CONFIG_JSON`)**, konfigurasi tarif & mode pembayaran **Jastip (`JASTIP_CONFIG_JSON`)**, **Main OG Preview Editor + Live Simulator**, API Kurir (`SHIPPING_PROVIDER`), Piksel Iklan & Live Diagnostics, Ekspor CSV Feed Katalog (Google/Meta/TikTok), dan Ekspor CSV Pesanan (`exportOrdersCSV`).
4. **Pintasan Portal Dokumen Klien & Invoice (Tab 12 - `?scope=all`)**:
   - Hanya **Super Admin** yang melihat kartu **Portal Dokumen Klien & Invoice (`#admin-superadmin-portal-card`)** di bagian atas Tab 12 (`docs/portal-klien.html?admin=1`).
   - Dari portal tersebut (atau via **9x klik judul brand** / `?admin=1`), pengembang atau Super Admin proyek mengelola 8 halaman klien (`kickoff`, `proposal`, `revisi`, `data`, `invoice`, `uat`, `golive`, `bast`), menerbitkan & memverifikasi **Invoice (`UNPAID` -> `VERIFYING` -> `PAID`)**, mengulas & menyetujui/minta revisi kiriman klien, dan mengekspor **Export Pack v3.2**.

---

## 3. Runbook Penanganan Insiden & Kontingensi

| Situasi Insiden | Gejala | Langkah Penanganan Cepat |
|---|---|---|
| **API Ekspedisi Live (`RajaOngkir`/`Biteship`) Gangguan** | Tarif kurir live tidak muncul di keranjang atau kalkulator | Pada mode `AUTO`, sistem otomatis beralih (*fail-safe*) ke `MATRIX`. Jika error berlanjut, buka **Tab 11 (`Settings`)** dan setel sementara `SHIPPING_PROVIDER` ke `MATRIX` hingga layanan kurir pulih. |
| **Gagal Menyimpan Multi-Akun Staff (`STAFF_ACCOUNTS_JSON`)** | Pesan error validasi PIN saat simpan di Tab 11 | Pastikan tidak ada entri berjenis `Super Admin` di daftar staff dan tidak ada PIN yang sama antar akun staff maupun dengan `PIN_SUPER_ADMIN`. |
| **Perubahan Struktur Kolom Spreadsheet** | Data produk, kupon, atau order bergeser/kosong | **Dilarang** menggeser, menyisipkan di tengah, atau menghapus kolom pada Google Sheets (`Products` 16 kol, `Orders` 24 kol, `Coupons` 7 kol). Kembalikan lewat *Version History* Google Sheets jika terlanjur berubah. |
| **Stok Varian Tidak Cocok dengan Gudang Fisik** | Pembeli tidak bisa checkout atau stok gudang selisih | Cek riwayat di **Tab 10 (`AuditLogs`)** untuk memastikan apakah ada order `Dibatalkan` atau edit manual, lalu perbarui stok riil di **Tab 2 (`Products` > Varian)**. |
| **Unggah Gambar ke Drive Gagal** | Tombol upload gagal atau preview tidak tampil | Pastikan ukuran foto tidak terlalu besar (kompresi klien maks 1200px) dan akun Google pemilik script masih memiliki ruang kosong Google Drive. |
| **Tampilan Admin PWA Belum Memuat Rilis Baru** | Fitur terbaru belum muncul di aplikasi PWA terinstal | Tutup dan buka kembali aplikasi Admin PWA atau tekan *Hard Reload* (`Ctrl + Shift + R` di desktop) agar `sw.js` mengambil HTML versi terbaru (*network-first*). |
| **Notifikasi Email/Telegram Portal Klien Tidak Masuk** | Klien sudah submit atau upload bukti invoice tapi notif tidak diterima | Periksa `EMAIL_ENABLED` / `ADMIN_EMAIL` / kuota harian `MailApp` di tab `Settings` spreadsheet portal (`portal-backend.gs`) dan jalankan *Test Email/Telegram* di Workspace Pengembang. |
| **Prosedur Backup Berkala** | Pencegahan kehilangan data | Setiap minggu (`[Hari Jumat pukul 17.00 WIB]`), Super Admin wajib mengekspor laporan pesanan (`exportOrdersCSV`, sudah mencakup Provinsi & Alamat JSON) serta KPI di Tab 1/Tab 11 dan membuat salinan (*Make a copy*) Google Spreadsheet bulanan. |
