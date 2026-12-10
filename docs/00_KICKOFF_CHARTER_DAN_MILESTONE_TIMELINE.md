# Project Kickoff Charter & Milestone Timeline (AryaStore v3.2.0)

> **Piagam Inisiasi Proyek, Jadwal Serah Terima Aset & Pelacak Milestone Fase 0 sampai Fase 7**  
> Nomor Proyek: `[ARYA-2026-001]` | Referensi SOW: [`01_PROPOSAL_DAN_SOW_KLIEN.md`](./01_PROPOSAL_DAN_SOW_KLIEN.md)  
> Tampilan Interaktif Portal: [Portal Klien - Halaman Kickoff](./portal-klien.html?page=kickoff) | [Portal Klien - Halaman Invoice](./portal-klien.html?page=invoice)

---

## 1. Piagam Inisiasi Proyek (*Post-Approval Project Charter*)

Dokumen ini menjadi acuan kerja resmi setelah proposal dan SOW disetujui oleh Klien. Seluruh tim pengembang dan perwakilan klien menggunakan piagam ini untuk menyelaraskan target peluncuran, urutan serah terima aset, jalur komunikasi resmi, dan status termin pembayaran.

| Parameter Proyek | Keterangan / Nilai Resmi |
|---|---|
| **Nama Proyek** | Implementasi & Kustomisasi Platform E-Commerce AryaStore v3.2.0 |
| **Versi Arsitektur** | Serverless Google Apps Script (`code.gs`, `setup.gs`) + Google Sheets (10 Tab) + SPA (`index.html`) + Admin PWA |
| **Tanggal Persetujuan SOW** | `[DD/MM/YYYY]` |
| **Tanggal Kickoff Resmi** | `[DD/MM/YYYY]` |
| **Target Tanggal UAT** | `[DD/MM/YYYY]` |
| **Target Tanggal Go-Live** | `[DD/MM/YYYY]` |
| **URL Staging / Pratinjau** | `[https://sisigitadi.github.io/AryaStore/]` |
| **URL Produksi / Web App GAS** | `[https://script.google.com/macros/s/.../exec]` |
| **Status Termin 1 (DP)** | `[Belum Dibayar / Menunggu Verifikasi / Lunas - Lihat Portal Invoice]` |

### A. Lingkup Baseline yang Dikunci pada Kickoff (v3.2.0)
1. **Dual-View Gateway & Storefront**: Halaman Linktree root `/` berlatar `#333333` + Bottom Dock 3 bundle (`BND-001` s.d. `BND-003`) dan Storefront Monochrome Gallery (`?view=home`) dwibahasa (`ID`/`EN`) dengan 8 mata uang (`IDR`, `USD`, `SGD`, `MYR`, `EUR`, `AUD`, `GBP`, `JPY`).
2. **Konversi & Layanan Pelanggan**: Tombol mengambang WhatsApp CS di Beranda, panel Tanya CS inline di dalam Modal Produk (interpolasi SKU/warna/ukuran/harga/URL + daftar petugas CS aktif), 19 produk awal (16 kolom) / 116 SKU (`XS`-`5XL`, `EU 39`-`44`), 3 paket bundling, 3 acara kolaborasi (`EVT-001` s.d. `EVT-003`), serta 6 tipe promo (`PERCENT`, `FIXED`, `BOGO`, `CHANNEL_EXCLUSIVE`, `SOCIAL_FOLLOW`, `FREE_SHIPPING`).
3. **Checkout 38 Provinsi & Jastip 3-Mode Bayar**: Formulir alamat baku 38 Provinsi Indonesia + Internasional (`Orders` 24 kolom), kurir hibrida (`RajaOngkir v2` / `Biteship v1` / `MATRIX`), dan pengiriman Jastip (`FULL_PREPAID`, `DP_50`, `SPLIT_RUNNER`).
4. **Admin Console PWA 12-Tab Multi-Account RBAC**: 1 Super Admin terkunci + multi Store Manager + multi Customer Service (masing-masing dengan PIN unik dan WA CS), analitik peringkat 38 provinsi, Ekspor KPI 6 format eksklusif Super Admin (Google Sheets, Excel `.xlsx`, CSV, Markdown `.md`, PDF, JSON), Tab 12 Panduan & Infografis terfilter peran (`?scope=all|manager|cs`) + pintasan Portal Klien Super Admin, serta Admin PWA (`./?admin=1`).
5. **SEO, GEO & Portal Dokumen Klien**: `robots.txt`, `sitemap.xml` (25 URL), `llms.txt`, injeksi OpenGraph dinamis server-side (`doGet(e)`), serta Portal Dokumen Klien 8 halaman (`./portal-klien.html`).

---

## 2. Pelacak Milestone Proyek (Fase 0 sampai Fase 7)

Kemajuan di bawah ini disinkronkan secara berkala oleh Project Manager melalui Workspace Pengembang di [`portal-klien.html`](./portal-klien.html) agar Klien dapat memantau progres secara langsung pada tab [Progres & Kickoff](./portal-klien.html?page=kickoff).

| Fase | Nama Fase & Aktivitas Inti | Dokumen / Halaman Terkait | Target Tanggal | PIC Utama | Status |
|---|---|---|---|---|---|
| **Fase 0** | **Komersial, SOW & Persetujuan** : Presentasi sistem, finalisasi SOW, penerbitan & pelunasan Invoice Termin 1 (DP) | [`01_PROPOSAL_DAN_SOW_KLIEN.md`](./01_PROPOSAL_DAN_SOW_KLIEN.md), [`?page=proposal`](./portal-klien.html?page=proposal), [`?page=invoice`](./portal-klien.html?page=invoice) | `[DD/MM/YYYY]` | Agency & Klien | `[Selesai / Berjalan]` |
| **Fase 1** | **Inisiasi, Kickoff & Penguncian Scope** : Penetapan PIC, jadwal serah aset, dan penguncian daftar tambah/kurang/revisi fitur | [`00_KICKOFF_CHARTER_DAN_MILESTONE_TIMELINE.md`](./00_KICKOFF_CHARTER_DAN_MILESTONE_TIMELINE.md), [`03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md`](./03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md) | `[DD/MM/YYYY]` | Project Manager | `[Berjalan / Menunggu]` |
| **Fase 2** | **Onboarding Data & Penyerahan Aset** : Pengisian 6 langkah Form Data Klien, unggah logo/OG/banner/QRIS ke Drive, katalog produk & daftar staff | [`02_CLIENT_ONBOARDING_ASET_DAN_KREDENSIAL.md`](./02_CLIENT_ONBOARDING_ASET_DAN_KREDENSIAL.md), [`?page=data`](./portal-klien.html?page=data) | `[DD/MM/YYYY]` | Klien (dibantu PM) | `[Menunggu]` |
| **Fase 3** | **Setup Database & Backend GAS** : Inisialisasi 10 tab Sheets, folder Drive (`ARYASTORE_PAYMENTS`, `ARYASTORE_PRODUCTS`), `setupDatabase()`, & konfigurasi kurir/piksel | [`../setup.gs`](../setup.gs), [`../code.gs`](../code.gs) | `[DD/MM/YYYY]` | Backend Engineer | `[Menunggu]` |
| **Fase 4** | **Kustomisasi Storefront, Linktree & CMS** : Penerapan profil Linktree `/`, Hero Carousel, template WA CS, Collab Events, 6 tipe promo, Jastip, & Dynamic OG | [`../index.html`](../index.html), [`../llms.txt`](../llms.txt) | `[DD/MM/YYYY]` | Frontend Engineer | `[Menunggu]` |
| **Fase 5** | **Pengujian QA Internal & UAT Klien** : Pengujian 24 skenario UAT (`UAT-01` s.d. `UAT-24`), uji responsif 3 breakpoint, dan sign-off desain dwibahasa | [`04_QA_UAT_DAN_SIGN_OFF.md`](./04_QA_UAT_DAN_SIGN_OFF.md), [`?page=uat`](./portal-klien.html?page=uat) | `[DD/MM/YYYY]` | QA & Klien | `[Menunggu]` |
| **Fase 6** | **Go-Live Cutover & Admin PWA** : Penetapan `PIN_SUPER_ADMIN` & akun unik `STAFF_ACCOUNTS_JSON`, uji kurir live, verifikasi SEO/GEO/OG, & instalasi Admin PWA | [`07_CHECKLIST_GO_LIVE_CUTOVER_DAN_ADMIN_PWA.md`](./07_CHECKLIST_GO_LIVE_CUTOVER_DAN_ADMIN_PWA.md), [`?page=golive`](./portal-klien.html?page=golive) | `[DD/MM/YYYY]` | Tech Lead & Klien | `[Menunggu]` |
| **Fase 7** | **Serah Terima (BAST), Pelatihan & SLA** : Pelunasan Termin 2 di [`?page=invoice`](./portal-klien.html?page=invoice), tanda tangan BAST, sesi pelatihan staff, & masa garansi SLA | [`05_BAST_SERAH_TERIMA_AKSES_DAN_SLA.md`](./05_BAST_SERAH_TERIMA_AKSES_DAN_SLA.md), [`06_SOP_OPERASIONAL_STAFF_DAN_INSIDEN.md`](./06_SOP_OPERASIONAL_STAFF_DAN_INSIDEN.md), [`?page=bast`](./portal-klien.html?page=bast) | `[DD/MM/YYYY]` | Agency & Klien | `[Menunggu]` |

---

## 3. Jadwal Penyerahan Aset & Data Klien (*Asset Handover Schedule*)

Keterlambatan penyerahan aset di bawah ini berdampak langsung pada pergeseran jadwal Fase 3 hingga Go-Live. Klien dapat mengunggah berkas visual langsung melalui Langkah 4 pada [Form Data Portal Klien](./portal-klien.html?page=data).

| Kode | Paket Aset / Data Wajib | Format & Spesifikasi Minimum | Batas Waktu Serah | Status Penerimaan |
|---|---|---|---|---|
| `AST-01` | **Identitas Brand, WA Order & Rekening** | Nama brand, alamat studio/gudang, jam CS (ID/EN), WA bisnis `628...`, Bank/QRIS | `[Hari H+1 Kickoff]` | `[ ] Belum [ ] Lengkap` |
| `AST-02` | **Logo, Favicon & Banner OG** | Logo `.svg`/`.png` transparan, Favicon, `og-image.jpg` (`1200 x 630 px`), ikon PWA (`192` & `512 px`) | `[Hari H+2 Kickoff]` | `[ ] Belum [ ] Lengkap` |
| `AST-03` | **Konten Linktree `/` & Hero Carousel** | Avatar Linktree, bio ID/EN, daftar tombol bio, maksimal 3 slide Hero Banner (`1600 x 900 px` disarankan) | `[Hari H+2 Kickoff]` | `[ ] Belum [ ] Lengkap` |
| `AST-04` | **Katalog Produk, Varian & Foto** | Data produk (16 kolom), matriks SKU/warna/ukuran/stok, foto utama 4:5, foto hover, & folder Drive foto warna | `[Hari H+3 Kickoff]` | `[ ] Belum [ ] Lengkap` |
| `AST-05` | **Promo, Bundle, Collab & Jastip** | Aturan kupon (maks. 6 tipe), paket bundle, daftar event kolaborasi, serta tarif & mode bayar Jastip | `[Hari H+3 Kickoff]` | `[ ] Belum [ ] Lengkap` |
| `AST-06` | **Akun Google, Multi-Staff, Kurir & Piksel** | Email Gmail/Workspace pemilik DB, daftar Store Manager & CS (nama, WA CS, PIN baru), API key kurir & ID piksel | `[Hari H+4 Kickoff]` | `[ ] Belum [ ] Lengkap` |

---

## 4. Direktori Penanggung Jawab (*PIC Directory*)

### A. Tim Pengembang (Pihak Pertama)

| Peran | Nama Lengkap | Tanggung Jawab Utama | WhatsApp / Email |
|---|---|---|---|
| **Project Manager / Lead** | `[Nama PM]` | Koordinasi milestone, pengendalian *Change Request*, penagihan termin & BAST | `[08xx / email]` |
| **Backend & GAS Engineer** | `[Nama Backend]` | Setup 10-sheet DB, `code.gs`, Drive folder, API RajaOngkir/Biteship, Dynamic OG | `[08xx / email]` |
| **Frontend & QA Engineer** | `[Nama Frontend/QA]` | Linktree, Storefront Monochrome Gallery, CMS konten, Admin PWA & uji 24 skenario UAT | `[08xx / email]` |

### B. Tim Klien (Pihak Kedua)

| Peran di Organisasi | Nama Lengkap | Wewenang di Sistem / Proyek | WhatsApp / Email |
|---|---|---|---|
| **Owner / Super Admin** | `[Nama Owner]` | Pengambil keputusan SOW/Revisi/BAST, pembayaran termin, pemilik akun Google DB & 1 akun Super Admin terkunci | `[08xx / email]` |
| **Store Manager** | `[Nama Manager 1]` | Persetujuan data katalog, harga, promo, bundling, Collab Events, & konten CMS | `[08xx / email]` |
| **Customer Service (WA CS)** | `[Nama CS 1]` | Kontak WhatsApp konsultasi produk, verifikasi transfer, input resi, & retur | `[628xx / email]` |
| **Customer Service 2 (Opsional)** | `[Nama CS 2]` | Kontak WhatsApp cadangan / pembagian shift CS | `[628xx / email]` |
| **Finance / Pembayaran** | `[Nama Finance]` | Proses transfer DP & pelunasan melalui halaman [Invoice Portal](./portal-klien.html?page=invoice) | `[08xx / email]` |

---

## 5. Panduan Singkat Penggunaan Portal Klien & Penagihan

1. **Akses Terpadu Satu Tautan**: Klien memantau jadwal proyek, mengisi data, mengunggah aset, menandatangani SOW/UAT/BAST, dan membayar tagihan pada satu alamat [`./portal-klien.html`](./portal-klien.html).
2. **Halaman Tagihan & Invoice ([`?page=invoice`](./portal-klien.html?page=invoice))**:
   - Setiap termin (DP 50% maupun Pelunasan 50%) diterbitkan sebagai invoice resmi dengan status `UNPAID`.
   - Klien dapat mencetak invoice ke PDF, mentransfer ke rekening/QRIS pengembang yang tertera, lalu mengunggah bukti transfer langsung pada halaman tersebut sehingga status otomatis berubah menjadi `VERIFYING` dan notifikasi masuk ke tim pengembang secara real-time.
   - Setelah diverifikasi, pengembang menandai invoice sebagai `PAID` dan progres milestone di [`?page=kickoff`](./portal-klien.html?page=kickoff) diperbarui.
3. **Lampiran Panduan Klien**: Unduh paket visual siap baca untuk tim internal klien di [`./Panduan-Website-dan-Admin-AryaStore-untuk-Klien.pdf`](./Panduan-Website-dan-Admin-AryaStore-untuk-Klien.pdf).
