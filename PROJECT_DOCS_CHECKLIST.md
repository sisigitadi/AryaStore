# Daftar Dokumen Project Development Website: AryaStore E-Commerce Engine

> **Peta Dokumen End-to-End (Fase 0 Komersial hingga Fase 7 Pemeliharaan)**  
> Arsitektur: **Serverless Google Apps Script (`code.gs`, `setup.gs`) + Google Sheets (10 Tab) + Monochrome Gallery SPA (`index.html`)**  
> Referensi Versi Sistem: **v3.2.0**

Dokumen ini merangkum seluruh dokumen yang diperlukan dari tahap awal penawaran hingga operasional pasca-rilis, memisahkan berkas yang **sudah tersedia di repositori** dengan **dokumen pelengkap klien dan tim** yang menyertainya.

---

## Ringkasan Peta Berkas Repositori Saat Ini

| Berkas | Status | Peran Utama |
|---|---|---|
| [PRD.md](PRD.md) | Sudah Ada | Spesifikasi kebutuhan produk (Blueprint v3.0 & Living Context v3.2.0), 10 sheet, 19 produk awal, 3 bundle, Linktree, Jastip, Kolaborasi, Promo Masa Depan |
| [design.md](design.md) | Sudah Ada | Sistem desain visual **Monochrome Gallery** (palet WCAG AA, `Archivo` + `Plus Jakarta Sans`, Linktree `#333333`, & antislop v3.2) |
| [AGENTS.md](AGENTS.md) | Sudah Ada | Kontrak rekayasa kode, indeks kolom nol (`COL_*`), LockService mutex, aturan keamanan `getPublicConfig()`, matriks RBAC 12 tab |
| [README.md](file:///d:/Projects/Website%20E-commerce/README.md) | Sudah Ada | Panduan arsitektur, cara deploy ke Google Apps Script Web App, konfigurasi ekspedisi, piksel, dan riwayat rilis |
| [master prompt.md](file:///d:/Projects/Website%20E-commerce/master%20prompt.md) | Sudah Ada | Prompt spesifikasi awal arsitektur platform |
| [revisi.md](file:///d:/Projects/Website%20E-commerce/revisi.md) | Sudah Ada | Catatan status revisi penyesuaian nama brand |
| [robots.txt](robots.txt), [sitemap.xml](sitemap.xml) & [llms.txt](llms.txt) | Sudah Ada | Kebijakan perayapan mesin pencari & AI Search (`GEO` / `llms.txt`) serta indeks URL produk/bundle |
| [admin-manifest.webmanifest](admin-manifest.webmanifest) & [sw.js](sw.js) | Sudah Ada | Konfigurasi Admin PWA (`start_url ./?admin=1`, ikon `192x192` & `512x512`) dan banner OG (`og-image.jpg`) |
| [infografis-alur-transaksi.html](file:///d:/Projects/Website%20E-commerce/infografis-alur-transaksi.html) | Baru Dibuat | Infografis interaktif alur pembelian pelanggan & pemrosesan penjualan website (juga tersemat di Admin Tab 12) |
| [infografis-alur-admin.html](file:///d:/Projects/Website%20E-commerce/infografis-alur-admin.html) | Baru Dibuat | Infografis interaktif alur kerja staff & matriks RBAC 3 peran x 11 tab Admin Console (juga tersemat di Admin Tab 12) |
| [infografis-klien-alur-website.jpg](file:///d:/Projects/Website%20E-commerce/docs/infografis-klien-alur-website.jpg) | Baru Dibuat | Gambar infografis ringkas Monochrome Gallery alur belanja & penjualan website untuk klien |
| [infografis-klien-alur-admin.jpg](file:///d:/Projects/Website%20E-commerce/docs/infografis-klien-alur-admin.jpg) | Baru Dibuat | Gambar infografis ringkas Monochrome Gallery alur kerja staff Admin Console untuk klien |
| [infografis-klien-editorial-website.html](docs/infografis-klien-editorial-website.html) & [PNG](docs/infografis-klien-editorial-website.png) | Diperbarui v3.2 | Infografis visual editorial lookbook alur belanja website (6 tahap detail + foto produk & Tanya CS inline Modal Produk) |
| [infografis-klien-editorial-admin.html](docs/infografis-klien-editorial-admin.html) & [PNG](docs/infografis-klien-editorial-admin.png) | Diperbarui v3.2 | Infografis visual editorial lookbook alur kerja, akses `?admin=1` & hak akses 3 peran Admin Console untuk klien |
| [infografis-klien-panduan-admin.html](docs/infografis-klien-panduan-admin.html) & [PNG](docs/infografis-klien-panduan-admin.png) | Baru Dibuat | Slide 03 panduan bahasa sederhana: 4 langkah masuk Ruang Admin (`?admin=1`), PIN awal, list fitur pembeli & 12 menu admin |
| [Panduan-Website-dan-Admin-AryaStore-untuk-Klien.pdf](docs/Panduan-Website-dan-Admin-AryaStore-untuk-Klien.pdf) | Baru Dibuat | **PDF Infografis Gabungan Siap Kirim Klien** (3 halaman penuh: Slide 01 Website, Slide 02 Tim Admin, Slide 03 Cara Masuk & List Fitur) |
| [portal-klien.html](file:///d:/Projects/Website%20E-commerce/docs/portal-klien.html) & [portal-backend.gs](file:///d:/Projects/Website%20E-commerce/docs/portal-backend.gs) | Baru Dibuat | **Portal Dokumen Klien Terpadu Real-Time** (Proposal, Tambah/Kurang/Revisi, Form Data, UAT, BAST) dengan kontrol aktif/nonaktif per halaman, share link per halaman, tanda tangan digital, notifikasi Email aktif & Telegram siap diaktifkan |

---

## Daftar Lengkap Dokumen Pengembangan Proyek (Fase 0 sampai Fase 7)

### Fase 0: Komersial, Legal & Persetujuan Klien (Pre-Project / Pasca-Presentasi)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 0.1 | **Proposal Penawaran & *Statement of Work* (SOW / PKS)** | Tersedia di [01_PROPOSAL_DAN_SOW_KLIEN.md](file:///d:/Projects/Website%20E-commerce/docs/01_PROPOSAL_DAN_SOW_KLIEN.md) | Project Owner / Agency & Klien | Mengunci ruang lingkup pekerjaan, estimasi biaya, skema termin pembayaran, biaya pihak ketiga opsional (domain, API RajaOngkir/Biteship, bujet iklan), HKI, dan NDA |
| 0.2 | **Formulir Isian Data & Onboarding Aset Klien** | Tersedia di [FORM_ISIAN_DATA_KLIEN.md](file:///d:/Projects/Website%20E-commerce/docs/FORM_ISIAN_DATA_KLIEN.md), [form-isian-data-klien.html](file:///d:/Projects/Website%20E-commerce/docs/form-isian-data-klien.html) & [02_CLIENT_ONBOARDING_ASET_DAN_KREDENSIAL.md](file:///d:/Projects/Website%20E-commerce/docs/02_CLIENT_ONBOARDING_ASET_DAN_KREDENSIAL.md) | Klien (dibantu PM) | Mengumpulkan seluruh data nyata toko: nama brand, nomor WA bisnis, alamat studio/gudang, rekening/QRIS, daftar produk + foto + harga, kebijakan toko, akun Google Sheet/Drive, kurir, dan ID piksel |
| 0.3 | **Formulir Tambah, Kurang & Revisi Fitur Website (*Change Request*)** | Tersedia di [03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md](file:///d:/Projects/Website%20E-commerce/docs/03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md) | Klien & Tim Teknis | Memetakan inventaris fitur saat ini serta menampung permintaan **Tambah Fitur (+)**, **Kurang/Nonaktifkan Fitur (-)**, dan **Revisi Fungsi (~)** beserta dampak biaya dan jadwal |

---

### Fase 1: Inisiasi & Perencanaan Proyek (Initiation & Planning)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 1.1 | **Project Charter & Scope Baseline** | Tercakup ringkas di [01_PROPOSAL_DAN_SOW_KLIEN.md](docs/01_PROPOSAL_DAN_SOW_KLIEN.md) dan [PRD.md](PRD.md) | Project Manager | Tujuan bisnis toko, batas lingkup (Linktree + Storefront + WA Checkout + Jastip + Admin Console 12 tab), serta daftar pengecualian (*out-of-scope*) |
| 1.2 | **Stakeholder & RBAC Role Matrix** | Tersedia di [PRD.md](file:///d:/Projects/Website%20E-commerce/PRD.md) & [AGENTS.md](file:///d:/Projects/Website%20E-commerce/AGENTS.md) | Project Manager | Pemetaan 3 peran internal (`Super Admin`, `Store Manager`, `Customer Service`) beserta pembatasan akses tab dan data |
| 1.3 | **Risk & Quota Register** | Tercakup pada catatan operasional [06_SOP_OPERASIONAL_STAFF_DAN_INSIDEN.md](file:///d:/Projects/Website%20E-commerce/docs/06_SOP_OPERASIONAL_STAFF_DAN_INSIDEN.md) | Tech Lead | Identifikasi risiko kuota eksekusi Google Apps Script, batas unggahan Drive, API kurir tidak merespons (fallback otomatis ke `MATRIX`), dan pencegahan *overselling* |
| 1.4 | **Minutes of Meeting (MoM) Kickoff & Presentasi** | Template tersedia di [03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md](file:///d:/Projects/Website%20E-commerce/docs/03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md) | Project Manager | Mencatat keputusan rapat presentasi, tanggal target UAT, dan daftar revisi yang disetujui |

---

### Fase 2: Analisis Kebutuhan & Desain Produk (Requirements & UI/UX Design)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 2.1 | **Product Requirements Document (PRD)** | Sudah Ada ([PRD.md](PRD.md)) | Product Owner | Blueprint v3.0 dan Living Context v3.2.0: Linktree, Tanya CS inline produk, Jastip 38 provinsi, Kolaborasi, Future Promos, Admin PWA, & KPI 6 format |
| 2.2 | **Visual Design System & Token Specification** | Sudah Ada ([design.md](file:///d:/Projects/Website%20E-commerce/design.md)) | UI/UX Designer | Token warna WCAG AA (`#FFFFFF`, `#F5F5F5`, `#1C1C1C`, `#5E5D5D`), tipografi `Archivo` + `Plus Jakarta Sans`, radius sudut (`0px`, `8px`, `12px`), dan aturan Delivery Gate |
| 2.3 | **Diagram Alur Pembelian, Penjualan & Operasional Staff** | Baru Dibuat ([infografis-alur-transaksi.html](file:///d:/Projects/Website%20E-commerce/infografis-alur-transaksi.html) & [infografis-alur-admin.html](file:///d:/Projects/Website%20E-commerce/infografis-alur-admin.html)) | UI/UX & System Analyst | Visualisasi end-to-end perjalanan pembeli, alur sistem transaksi, dan pembagian kerja 3 peran staff di Admin Console |
| 2.4 | **Lembar Persetujuan Desain & Copywriting Dwibahasa** | Tersedia di [04_QA_UAT_DAN_SIGN_OFF.md](file:///d:/Projects/Website%20E-commerce/docs/04_QA_UAT_DAN_SIGN_OFF.md) | Klien & Copywriter | Persetujuan teks `I18N.id`/`I18N.en`, Hero Carousel (`HERO_SLIDES_JSON`), poin `ORDER_NOTICE_TEXT`, serta 4 kebijakan resmi (`Terms`, `Privacy`, `Shipping`, `Refund`) |

---

### Fase 3: Arsitektur Sistem & Pemodelan Data (Architecture & Database)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 3.1 | **Kontrak Arsitektur, Endpoint API & Keamanan** | Sudah Ada ([AGENTS.md](file:///d:/Projects/Website%20E-commerce/AGENTS.md)) | Principal Architect | Definisi seluruh endpoint `code.gs`, sanitasi `getPublicConfig()` (melarang bocornya PIN, API Key, dan nama folder Drive), serta `LockService.getScriptLock()` |
| 3.2 | **Skema Database 10 Sheet & Zero-Based Index Mapping** | Sudah Ada ([PRD.md](PRD.md), [AGENTS.md](AGENTS.md), [setup.gs](setup.gs)) | Backend Engineer | Struktur 10 tab tanpa garis bawah (`Products` 16 kolom, `ProductVariants`, `CampaignsAndBundles` 3 bundle, `Orders` 24 kolom, `Customers`, `Coupons` 7 kolom, `Returns`, `AuditLogs`, `EventLogs`, `Settings`) dan aturan migrasi *rightmost-append* |
| 3.3 | **Spesifikasi Integrasi Eksternal & Media Drive** | Sudah Ada di [PRD.md](file:///d:/Projects/Website%20E-commerce/PRD.md) & [README.md](file:///d:/Projects/Website%20E-commerce/README.md) | Backend Engineer | Integrasi folder Drive (`ARYASTORE_PAYMENTS`, `ARYASTORE_PRODUCTS`), RajaOngkir Komerce v2, Biteship v1, WhatsApp Redirect, dan Google Consent Mode v2 |

---

### Fase 4: Implementasi & Standar Rekayasa (Development)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 4.1 | **Kode Sumber Aplikasi Produksi** | Sudah Ada ([code.gs](file:///d:/Projects/Website%20E-commerce/code.gs), [setup.gs](file:///d:/Projects/Website%20E-commerce/setup.gs), [index.html](file:///d:/Projects/Website%20E-commerce/index.html)) | Fullstack Engineer | Seluruh logika backend GAS, skrip seed idempoten, dan antarmuka SPA storefront + admin console beserta `MockDB` untuk pratinjau lokal |
| 4.2 | **Konfigurasi Pratinjau Lokal & SEO Statis** | Sudah Ada ([serve.js](file:///d:/Projects/Website%20E-commerce/serve.js), [robots.txt](file:///d:/Projects/Website%20E-commerce/robots.txt), [sitemap.xml](file:///d:/Projects/Website%20E-commerce/sitemap.xml)) | Frontend Engineer | Server HTTP lokal port `3456`, peta URL canonical, dan instruksi indeks mesin pencari |
| 4.3 | **Log Kendali Perubahan (*Change Request Log*)** | Tersedia di [03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md](file:///d:/Projects/Website%20E-commerce/docs/03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md) | Project Manager | Pencatatan penambahan, pengurangan, atau revisi fitur selama masa pengembangan agar tidak terjadi *scope creep* |

---

### Fase 5: Pengujian & Penjaminan Mutu (Testing & QA)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 5.1 | **Rencana Pengujian & Matriks Kasus Uji (QA Matrix)** | Tersedia di [04_QA_UAT_DAN_SIGN_OFF.md](file:///d:/Projects/Website%20E-commerce/docs/04_QA_UAT_DAN_SIGN_OFF.md) | QA Engineer | Verifikasi transaksi anti-overselling, pembatasan RBAC server-side, I18N murni ID/EN, konversi 8 mata uang, navigasi keyboard `ESC` 21 modal LIFO, target sentuh mobile 44x44px, dan kontras WCAG AA |
| 5.2 | **Lembar *User Acceptance Testing* (UAT Sign-Off)** | Tersedia di [04_QA_UAT_DAN_SIGN_OFF.md](file:///d:/Projects/Website%20E-commerce/docs/04_QA_UAT_DAN_SIGN_OFF.md) | Klien & QA | Pengujian skenario bisnis nyata oleh klien sebelum persetujuan *go-live* |

---

### Fase 6: Deployment & Go-Live (Release Management)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 6.1 | **Panduan Deployment Google Apps Script & GitHub Pages** | Sudah Ada ([README.md](file:///d:/Projects/Website%20E-commerce/README.md)) | DevOps / Tech Lead | Langkah membuat Spreadsheet, menyalin `code.gs`/`setup.gs`/`index.html`, menjalankan inisialisasi database 1-klik, dan deploy Web App publik (`Anyone`) |
| 6.2 | **Checklist Verifikasi Go-Live & Penggantian Kredensial Default** | Tersedia di [05_BAST_SERAH_TERIMA_AKSES_DAN_SLA.md](file:///d:/Projects/Website%20E-commerce/docs/05_BAST_SERAH_TERIMA_AKSES_DAN_SLA.md) | Tech Lead & Klien | Memastikan PIN default (`9999`, `8888`, `7777`) telah diganti, nomor WA toko aktif, izin folder Drive sudah benar, dan piksel terverifikasi di Tab 11 |

---

### Fase 7: Serah Terima, Operasional Staff & Pemeliharaan (Handover & Operations)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 7.1 | **Berita Acara Serah Terima Pekerjaan (BAST) & Kepemilikan Akses** | Tersedia di [05_BAST_SERAH_TERIMA_AKSES_DAN_SLA.md](file:///d:/Projects/Website%20E-commerce/docs/05_BAST_SERAH_TERIMA_AKSES_DAN_SLA.md) | Project Owner & Klien | Bukti serah terima resmi kepemilikan kode, Spreadsheet, Web App URL, dan folder Drive kepada klien |
| 7.2 | ***Service Level Agreement* (SLA) & Garansi Maintenance** | Tersedia di [05_BAST_SERAH_TERIMA_AKSES_DAN_SLA.md](file:///d:/Projects/Website%20E-commerce/docs/05_BAST_SERAH_TERIMA_AKSES_DAN_SLA.md) | Project Owner & Klien | Ketentuan masa garansi bug pasca-rilis, SLA waktu respons, dan cakupan pemeliharaan rutin |
| 7.3 | **SOP Operasional Staff Admin Console & Runbook Insiden** | Tersedia di [06_SOP_OPERASIONAL_STAFF_DAN_INSIDEN.md](file:///d:/Projects/Website%20E-commerce/docs/06_SOP_OPERASIONAL_STAFF_DAN_INSIDEN.md) | Tim Operasional Klien | Panduan kerja harian CS, Store Manager, dan Super Admin, serta prosedur penanganan gangguan (kurir API down, stok tidak sinkron, backup CSV berkala) |
