# SOP Operasional Staff Admin Console & Runbook Insiden

> **Panduan Kerja Harian Tim Operasional & Penanganan Gangguan**  
> Sistem: **AryaStore Admin Console (RBAC 11-Tab)**  
> Versi Sistem: **v3.1.0**

---

## 1. Aturan Masuk & Keamanan Sesi Staff

1. Buka Admin Console dari ikon Akun/Admin di header storefront atau melalui pintasan di modal `Order Tracker`.
2. Masukkan **PIN sesuai peran** dan **wajib isi Nama Operator** agar setiap tindakan tercatat akurat di `AuditLogs` dengan format `Role (Nama Operator)`.
3. Jangan membagikan PIN `Super Admin` kepada staf yang hanya bertugas melayani pelanggan.
4. Sistem akan **mengunci sesi secara otomatis setelah 30 menit tanpa aktivitas** (klik `Logout` secara manual bila meninggalkan perangkat).

---

## 2. SOP Harian Berdasarkan Peran (RBAC)

### A. Customer Service (CS) : Akses 4 Tab (`Overview`, `Orders`, `Returns`, `Customers`)
1. **Cek Pesanan Baru & Bukti Bayar (Tab 3 - `Orders`)**:
   - Pantau pesanan berstatus `Menunggu Pembayaran` dan `Bukti Diupload` / `Verifikasi Pembayaran`.
   - Hubungi pelanggan melalui WhatsApp bila belum mengunggah bukti bayar via `#order-tracker-modal`.
   - Periksa foto bukti transfer dari tautan Google Drive, cocokan nominal `grand_total` dan mutasi rekening toko.
   - Jika valid, ubah status menjadi `Diproses` agar tim gudang menyiapkan paket.
   - *Batasan RBAC*: CS **tidak diizinkan** mengubah ongkos kirim manual atau mengubah status menjadi `Dibatalkan`. Eskalasi ke Store Manager / Super Admin bila ada pembatalan atau penyesuaian ongkir.
2. **Input Nomor Resi Pengiriman (Tab 3 - `Orders`)**:
   - Setelah paket diserahkan ke kurir, buka modal pengiriman (`#admin-shipping-modal`), pilih nama kurir, isi **Nomor Resi**, pilih **Tanggal Kirim** menggunakan 5 dropdown terstruktur (`dd:mm:yyyy`), dan ubah status kirim ke `Dalam Pengiriman`.
   - Setelah paket diterima pembeli, ubah status kirim menjadi `Terkirim` agar status pesanan otomatis menjadi `Selesai` dan total belanja pelanggan di sheet `Customers` terakumulasi.
3. **Tangani Retur / Tukar Ukuran (Tab 4 - `Returns`)**:
   - Periksa antrean berstatus `Diajukan` (`RTR-YYYYMM-XXX`).
   - Cek stok ukuran pengganti, lalu ubah status ke `Disetujui` atau `Ditolak` dengan alasan jelas di `admin_notes`.
4. **Catat Preferensi Pelanggan (Tab 6 - `Customers`)**:
   - Gunakan kolom catatan untuk mencatat ukuran favorit atau riwayat keluhan pelanggan agar pelayanan berikutnya lebih cepat.

### B. Store Manager : Akses 8 Tab (`Overview`, `Products`, `Orders`, `Returns`, `Coupons`, `Bundles`, `Content`, `Analytics`)
1. **Kelola Katalog, Harga Coret & Stok SKU (Tab 2 - `Products`)**:
   - Tambah/Edit produk beserta terjemahan `name_en` dan `description_en`, berat gram (`weight_gram`), serta `material_specs` (bahan, gramasi, fit, perawatan).
   - Isi `compare_at_price` lebih tinggi dari `base_price` untuk mengaktifkan lencana persentase diskon otomatis dan menampilkan produk di tab `DISCOUNT`.
   - Unggah foto utama, foto `hover_image_url` (sudut kedua item yang sama), dan foto per warna ke Google Drive (`ARYASTORE_PRODUCTS`).
   - Pantau varian dengan stok menipis dan cetak **Hangtag Barcode (`50mm x 90mm`)** untuk ditempel pada stok fisik gudang.
2. **Kelola Promosi & Etalase (Tab 5, 7 & 8)**:
   - Buat/nonaktifkan kupon promo di **Tab 5 (`Coupons`)**.
   - Atur periode **Flash Sale & Paket Bundling** beserta foto sampul di **Tab 7 (`Bundles`)**.
   - Perbarui **Hero Campaign Carousel (`HERO_SLIDES_JSON`)**, pengumuman atas, dan poin **"PERHATIKAN SEBELUM ORDER :"** (`ORDER_NOTICE_TEXT` & `_EN`) di **Tab 8 (`Content`)**.
3. **Pengawasan Pesanan & Analitik (Tab 3 & Tab 9)**:
   - Tangani penyesuaian ongkir manual dan pembatalan pesanan (`Dibatalkan` otomatis mengembalikan stok SKU ke `ProductVariants`).
   - Pantau performa kategori, funnel konversi, dan sumber trafik UTM di **Tab 9 (`Analytics`)**.

### C. Super Admin : Akses Penuh 11 Tab (`+ Customers`, `AuditLogs`, `Settings`)
1. **Audit Keamanan & Telemetri (Tab 10 - `Audit`)**:
   - Tinjau riwayat perubahan data oleh operator di `AuditLogs` serta event corong konversi di `EventLogs`.
2. **Pengaturan Sistem, Ekspedisi & Pemasaran (Tab 11 - `Settings`)**:
   - Perbarui PIN akses RBAC secara berkala, atur `SHIPPING_PROVIDER` (`AUTO` / `RAJAONGKIR` / `BITESHIP` / `MATRIX`), dan jalankan tombol **Uji Koneksi Kurir** (`testShippingProvider`) setelah mengganti API key.
   - Kelola ID piksel iklan (GA4, GTM, Google Ads, Meta, TikTok) dan periksa panel **Diagnostik Piksel**.
   - Ekspor **Feed Katalog CSV** (Google Merchant, Meta Catalog, TikTok Catalog) dan unduh laporan pesanan `exportOrdersCSV()` sebagai backup mingguan.

---

## 3. Runbook Penanganan Insiden & Kontingensi

| Situasi Insiden | Gejala | Langkah Penanganan Cepat |
|---|---|---|
| **API Ekspedisi Live (`RajaOngkir`/`Biteship`) Gangguan** | Tarif kurir live tidak muncul di keranjang atau kalkulator | Pada mode `AUTO`, sistem otomatis beralih (*fail-safe*) ke `MATRIX`. Jika error berlanjut, buka **Tab 11 (`Settings`)** dan setel sementara `SHIPPING_PROVIDER` ke `MATRIX` hingga layanan kurir pulih. |
| **Perubahan Struktur Kolom Spreadsheet** | Data produk atau order tampak bergeser/kosong | **Dilarang** menggeser, menyisipkan di tengah, atau menghapus kolom pada Google Sheets. Seluruh pembacaan menggunakan indeks nol (`COL_*`). Kembalikan dari *Version History* Google Sheets jika terlanjur berubah. |
| **Stok Varian Tidak Cocok dengan Gudang Fisik** | Pembeli tidak bisa checkout atau stok gudang selisih | Cek riwayat di **Tab 10 (`AuditLogs`)** untuk memastikan apakah ada order `Dibatalkan` atau edit manual, lalu perbarui stok riil di **Tab 2 (`Products` > Varian)**. |
| **Unggah Gambar ke Drive Gagal** | Tombol upload gagal atau preview tidak tampil | Pastikan ukuran foto tidak terlalu besar (kompresi klien maks 1200px) dan akun Google pemilik script masih memiliki ruang kosong Google Drive. |
| **Prosedur Backup Berkala** | Pencegahan kehilangan data | Setiap minggu (`[Hari Jumat pukul 17.00 WIB]`), Super Admin wajib mengekspor data pesanan melalui tombol Export CSV di Tab 11 dan membuat salinan (*Make a copy*) Google Spreadsheet bulanan. |
