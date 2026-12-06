# Checklist QA, Design Sign-Off & Lembar UAT Klien

> **Pengujian Mutu Teknis & Uji Terima Pengguna (*User Acceptance Testing*)**  
> Proyek: **AryaStore E-Commerce Engine v3.1.0**  
> Penguji QA / Klien: `[Nama Penguji]` | Tanggal: `[DD/MM/YYYY]`

---

## Bagian 1: Persetujuan Desain & Copywriting (*Design & Content Sign-Off*)

| Aspek Desain & Konten | Kriteria Verifikasi | Status | Catatan |
|---|---|---|---|
| Identitas Visual **Monochrome Gallery** | Warna `#FFFFFF`, `#F5F5F5`, `#1C1C1C`, `#5E5D5D`, font `Archivo` + `Plus Jakarta Sans` | `[ ] Setuju [ ] Revisi` | `[...]` |
| Slide Hero Campaign Carousel | Foto, judul, subjudul, dan tombol CTA tampil benar pada ID dan EN | `[ ] Setuju [ ] Revisi` | `[...]` |
| Teks Kebijakan Toko (`#policy-modal`) | *Terms & Conditions*, *Privacy*, *Shipping*, dan *Refund Policy* sesuai aturan toko | `[ ] Setuju [ ] Revisi` | `[...]` |
| Daftar "PERHATIKAN SEBELUM ORDER :" | Poin informasi order di PDP sudah benar dalam Bahasa Indonesia dan Inggris | `[ ] Setuju [ ] Revisi` | `[...]` |
| Katalog, Harga & Foto Varian | Nama produk, harga aktif, `compare_at_price`, foto hover, dan stok SKU sudah tepat | `[ ] Setuju [ ] Revisi` | `[...]` |

---

## Bagian 2: Matriks Uji Fungsi (*UAT Test Cases*)

### A. Sisi Pembeli (Storefront)

| ID Uji | Skenario Pengujian | Hasil yang Diharapkan | Status (`PASS`/`FAIL`) |
|---|---|---|---|
| `UAT-01` | Buka katalog, ganti bahasa (`ID`/`EN`) dan mata uang (`IDR`/`USD`/`SGD`) | Seluruh label UI, tombol, harga, dan harga coret terkonversi instan | `[ ]` |
| `UAT-02` | Filter kategori, harga, ukuran (`XS`-`5XL` / `39`-`44`), dan status stok | Grid produk tersaring akurat dan chip filter aktif bisa dihapus 1-klik | `[ ]` |
| `UAT-03` | Hover kartu produk, klik swatch warna, buka PDP & gerakkan kursor di foto | Foto berganti ke `hover_image_url` / zoom `DETAIL`, PDP membuka zoom `2.25x`, spesifikasi material, dan Fit Finder | `[ ]` |
| `UAT-04` | Tambahkan item ke keranjang, klaim chip kupon 1-klik (`WELCOME10`), cek ongkir | Diskon kupon terpotong, bilah gratis ongkir (`Rp 1.500.000`) terhitung, tarif ongkir muncul (Live atau Fallback `MATRIX`) | `[ ]` |
| `UAT-05` | Isi nama & no. WA di keranjang, klik Checkout via WhatsApp | `createOrder` sukses membuat `INV-YYYYMM-XXX`, stok SKU di `ProductVariants` berkurang, dan tab WhatsApp terbuka | `[ ]` |
| `UAT-06` | Uji *Anti-Overselling*: pesan melebihi sisa stok SKU | Sistem menolak order dan menampilkan pesan sisa stok tanpa memotong stok menjadi minus | `[ ]` |
| `UAT-07` | Buka `#order-tracker-modal` / `#quick-account-fab`, cari invoice & unggah bukti bayar | Bukti transfer tersimpan ke Google Drive (`ARYASTORE_PAYMENTS`) dan status berubah | `[ ]` |
| `UAT-08` | Ajukan tukar ukuran / retur melalui `#return-modal` | Sistem membuat ID `RTR-YYYYMM-XXX` berstatus `Diajukan` | `[ ]` |

### B. Sisi Staff (Admin Console RBAC)

| ID Uji | Skenario Pengujian | Hasil yang Diharapkan | Status (`PASS`/`FAIL`) |
|---|---|---|---|
| `UAT-09` | Login sebagai **Customer Service** (PIN `7777` + nama operator) | Hanya 4 tab muncul (`Overview`, `Orders`, `Returns`, `Customers`); omzet finansial disamarkan; tidak bisa batal order atau ubah ongkir manual | `[ ]` |
| `UAT-10` | Login sebagai **Store Manager** (PIN `8888` + nama operator) | 8 tab muncul; `Customers`, `Audit`, dan `Settings` tersembunyi; PII pelanggan disanitasi di analitik | `[ ]` |
| `UAT-11` | Login sebagai **Super Admin** (PIN `9999` + nama operator) | Seluruh 11 tab aktif penuh; nama aktor tercatat di `AuditLogs` | `[ ]` |
| `UAT-12` | Tab 2: Tambah/Edit produk, `compare_at_price`, upload foto ke Drive & cetak Hangtag | Foto tersimpan di `ARYASTORE_PRODUCTS`, etalase langsung terbarui, hangtag `50mm x 90mm` menampilkan QR + Code128 | `[ ]` |
| `UAT-13` | Tab 3: Verifikasi order -> `Diproses` -> input kurir & resi (`dd:mm:yyyy`) -> `Terkirim` | `updateOrderShipping` menyimpan resi; status `Terkirim` otomatis menutup order ke `Selesai` | `[ ]` |
| `UAT-14` | Tab 3: Batalkan pesanan (`Dibatalkan`) oleh Store Manager / Super Admin | Stok SKU pada pesanan tersebut otomatis dikembalikan ke `ProductVariants` | `[ ]` |
| `UAT-15` | Tab 8 & 11: Edit slide Hero Carousel / `ORDER_NOTICE_TEXT` & uji *Test Carrier* / Ekspor CSV | Carousel dan PDP storefront langsung terbarui; CSV Google/Meta/TikTok terunduh rapi | `[ ]` |

### C. Keamanan, Aksesibilitas & Responsivitas Mobile

| ID Uji | Skenario Pengujian | Hasil yang Diharapkan | Status (`PASS`/`FAIL`) |
|---|---|---|---|
| `UAT-16` | Periksa respons `getPublicConfig()` di browser console / network | Tidak ada `PIN_*`, `RAJAONGKIR_API_KEY`, `BITESHIP_API_KEY`, atau `DRIVE_*` yang bocor ke publik | `[ ]` |
| `UAT-17` | Uji tampilan pada lebar HP (`375px`) dan Tablet (`768px`) | Tidak ada scroll horizontal, tombol >= `44x44px`, input mobile tidak *auto-zoom* di iOS | `[ ]` |
| `UAT-18` | Tekan tombol keyboard `Escape` di berbagai modal & biarkan sesi admin diam 30 menit | Modal tertutup berurutan (LIFO); sesi admin terkunci otomatis setelah 30 menit | `[ ]` |

---

## Lembar Pengesahan UAT

Dengan menandatangani lembar ini, Pihak Klien menyatakan telah menguji fitur utama pada lingkungan pratinjau/produksi dan menyetujui peluncuran ke tahap *Go-Live*.

| Perwakilan Klien | Tim QA / Pengembang |
|---|---|
| Nama: `[Nama Lengkap]` | Nama: `[Nama Lengkap]` |
| Tanggal: `[DD/MM/YYYY]` | Tanggal: `[DD/MM/YYYY]` |
| Tanda Tangan: ________________________ | Tanda Tangan: ________________________ |
