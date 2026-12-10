# Daftar Dokumen Project Development Website: AryaStore E-Commerce Engine

> **Peta Dokumen End-to-End (Fase 0 Komersial hingga Fase 7 Pemeliharaan)**  
> Arsitektur: **Serverless Google Apps Script (`code.gs`, `setup.gs`) + Google Sheets (10 Tab) + Dual-View SPA & Admin PWA (`index.html`)**  
> Referensi Versi Sistem: **v3.2.0**

Dokumen ini merangkum seluruh dokumen yang diperlukan dari tahap awal penawaran hingga operasional pasca-rilis, memisahkan berkas yang **sudah tersedia di repositori** dengan **dokumen pelengkap klien dan tim** yang menyertainya.

---

## Ringkasan Peta Berkas Repositori Saat Ini

| Berkas | Status | Peran Utama |
|---|---|---|
| [`PRD.md`](./PRD.md) | Sudah Ada | Spesifikasi kebutuhan produk (Blueprint v3.0 & Living Context v3.2.0), 10 sheet, 19 produk awal, 3 bundle, Linktree, Jastip 38 provinsi, Kolaborasi, 6 Promo Masa Depan |
| [`design.md`](./design.md) | Sudah Ada | Sistem desain visual **Monochrome Gallery** (palet WCAG AA, `Archivo` + `Plus Jakarta Sans`, Linktree `#333333`, & antislop v3.2) |
| [`AGENTS.md`](./AGENTS.md) | Sudah Ada | Kontrak rekayasa kode, indeks kolom nol (`COL_*`), LockService mutex, aturan keamanan `getPublicConfig()`, matriks Multi-Account RBAC 12 tab |
| [`README.md`](./README.md) | Diperbarui v3.2 | Panduan arsitektur, cara deploy ke Google Apps Script Web App, konfigurasi ekspedisi, piksel, Admin PWA, Portal Klien & riwayat rilis |
| [`master prompt.md`](./master%20prompt.md) | Sudah Ada | Prompt spesifikasi awal arsitektur platform |
| [`revisi.md`](./revisi.md) | Sudah Ada | Catatan status revisi penyesuaian nama brand |
| [`robots.txt`](./robots.txt), [`sitemap.xml`](./sitemap.xml) & [`llms.txt`](./llms.txt) | Sudah Ada | Kebijakan perayapan mesin pencari & AI Search (`GEO` / `llms.txt`) serta indeks 25 URL produk/bundle |
| [`admin-manifest.webmanifest`](./admin-manifest.webmanifest), [`sw.js`](./sw.js), [`icon-192.png`](./icon-192.png), [`icon-512.png`](./icon-512.png), [`og-image.jpg`](./og-image.jpg) | Sudah Ada | Konfigurasi Admin PWA (`start_url ./?admin=1`, ikon `192x192` & `512x512`), banner OG (`1200x630`), serta identitas [`logo.svg`](./logo.svg) & [`favicon.svg`](./favicon.svg) |
| [`infografis-alur-transaksi.html`](./infografis-alur-transaksi.html) | Sudah Ada | Infografis interaktif alur pembelian pelanggan & pemrosesan penjualan website (tersemat di Admin Tab 12) |
| [`infografis-alur-admin.html`](./infografis-alur-admin.html) | Diperbarui v3.2 | Infografis interaktif alur kerja staff & matriks RBAC 3 peran x 12 tab Admin Console (`?scope=cs|manager|all`, tersemat di Admin Tab 12 beserta pintasan Portal Super Admin) |
| [`docs/infografis-klien-editorial-website.html`](./docs/infografis-klien-editorial-website.html) & [`PNG`](./docs/infografis-klien-editorial-website.png) | Diperbarui v3.2 | Infografis visual editorial lookbook alur belanja website (6 tahap detail + foto produk & Tanya CS inline Modal Produk) |
| [`docs/infografis-klien-editorial-admin.html`](./docs/infografis-klien-editorial-admin.html) & [`PNG`](./docs/infografis-klien-editorial-admin.png) | Diperbarui v3.2 | Infografis visual editorial lookbook alur kerja, akses `?admin=1` & hak akses 3 peran Admin Console untuk klien |
| [`docs/infografis-klien-panduan-admin.html`](./docs/infografis-klien-panduan-admin.html) & [`PNG`](./docs/infografis-klien-panduan-admin.png) | Sudah Ada | Slide 03 panduan bahasa sederhana: 4 langkah masuk Ruang Admin (`?admin=1`), PIN awal, list fitur pembeli & 12 menu admin |
| [`docs/Panduan-Website-dan-Admin-AryaStore-untuk-Klien.pdf`](./docs/Panduan-Website-dan-Admin-AryaStore-untuk-Klien.pdf) | Sudah Ada | **PDF Infografis Gabungan Siap Kirim Klien** (3 halaman penuh: Slide 01 Website, Slide 02 Tim Admin, Slide 03 Cara Masuk & List Fitur) |
| [`docs/portal-klien.html`](./docs/portal-klien.html) & [`docs/portal-backend.gs`](./docs/portal-backend.gs) | Diperbarui v3.2 | **Portal Dokumen Klien Terpadu Real-Time (8 Halaman RBAC)**: Workspace Klien (`kickoff`, `proposal`, `revisi`, `data`, `invoice`, `uat`, `golive`, `bast`) + Workspace Pengembang (akses klik logo 9x / `?admin=1` / Tab 12 Super Admin), Invoice Builder & verifikasi pembayaran, Drive Asset Upload, Review Loop, dan Export Pack v3.2 |

---

## Daftar Lengkap Dokumen Pengembangan Proyek (Fase 0 sampai Fase 7)

### Fase 0: Komersial, Legal & Persetujuan Klien (Pre-Project / Pasca-Presentasi)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 0.1 | **Proposal Penawaran & *Statement of Work* (SOW / PKS)** | Diperbarui v3.2 di [`docs/01_PROPOSAL_DAN_SOW_KLIEN.md`](./docs/01_PROPOSAL_DAN_SOW_KLIEN.md) | Project Owner / Agency & Klien | Mengunci ruang lingkup pekerjaan v3.2.0 (Linktree, Storefront, WA CS, Jastip 38 provinsi, Admin PWA 12-Tab, Portal 8-Halaman + Invoice), estimasi biaya, skema termin, biaya pihak ketiga, HKI, dan NDA |
| 0.2 | **Formulir Isian Data & Onboarding Aset Klien** | Diperbarui v3.2 di [`docs/FORM_ISIAN_DATA_KLIEN.md`](./docs/FORM_ISIAN_DATA_KLIEN.md), [`docs/form-isian-data-klien.html`](./docs/form-isian-data-klien.html) & [`docs/02_CLIENT_ONBOARDING_ASET_DAN_KREDENSIAL.md`](./docs/02_CLIENT_ONBOARDING_ASET_DAN_KREDENSIAL.md) | Klien (dibantu PM) | Mengumpulkan seluruh data nyata toko: brand, Linktree `/`, WA CS, rekening/QRIS, Jastip, Collab Events, 19+ produk, 3 bundle, 6 tipe promo, Multi-Akun Staff, Google Sheet/Drive, kurir, SEO/OG, & piksel |
| 0.3 | **Formulir Tambah, Kurang & Revisi Fitur Website (*Change Request*)** | Diperbarui v3.2 di [`docs/03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md`](./docs/03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md) | Klien & Tim Teknis | Memetakan inventaris fitur baseline v3.2 (`SF-01..17` & `AD-01..12`) serta menampung permintaan **Tambah Fitur (+)**, **Kurang/Nonaktifkan Fitur (-)**, dan **Revisi Fungsi (~)** beserta dampak biaya dan jadwal |

---

### Fase 1: Inisiasi & Perencanaan Proyek (Initiation & Planning)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 1.1 | **Project Kickoff Charter & Milestone Timeline** | Baru Dibuat di [`docs/00_KICKOFF_CHARTER_DAN_MILESTONE_TIMELINE.md`](./docs/00_KICKOFF_CHARTER_DAN_MILESTONE_TIMELINE.md) | Project Manager | Piagam pasca-persetujuan SOW, pelacak milestone Fase 0-7, jadwal serah terima aset, direktori PIC, & tautan ke Portal Kickoff/Invoice |
| 1.2 | **Stakeholder & Multi-Account RBAC Matrix** | Tersedia di [`PRD.md`](./PRD.md) & [`AGENTS.md`](./AGENTS.md) | Project Manager | Pemetaan 1 Super Admin terkunci + multi Store Manager + multi Customer Service (dengan WA CS) beserta pembatasan akses 12 tab & data |
| 1.3 | **Risk & Quota Register** | Diperbarui v3.2 di [`docs/06_SOP_OPERASIONAL_STAFF_DAN_INSIDEN.md`](./docs/06_SOP_OPERASIONAL_STAFF_DAN_INSIDEN.md) | Tech Lead | Identifikasi risiko kuota eksekusi GAS, batas unggahan Drive, API kurir fallback otomatis ke `MATRIX`, pencegahan *overselling*, & validasi PIN unik |
| 1.4 | **Minutes of Meeting (MoM) Kickoff & Presentasi** | Template tersedia di [`docs/03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md`](./docs/03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md) | Project Manager | Mencatat keputusan rapat presentasi, tanggal target UAT, dan daftar revisi yang disetujui |

---

### Fase 2: Analisis Kebutuhan & Desain Produk (Requirements & UI/UX Design)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 2.1 | **Product Requirements Document (PRD)** | Sudah Ada ([`PRD.md`](./PRD.md)) | Product Owner | Blueprint v3.0 dan Living Context v3.2.0: Linktree `/`, Tanya CS inline produk, Jastip 38 provinsi, Kolaborasi, 6 Promo Masa Depan, Admin PWA, & Ekspor KPI 6 format |
| 2.2 | **Visual Design System & Token Specification** | Sudah Ada ([`design.md`](./design.md)) | UI/UX Designer | Token warna WCAG AA (`#FFFFFF`, `#F5F5F5`, `#1C1C1C`, `#5E5D5D`, Linktree `#333333`), tipografi `Archivo` + `Plus Jakarta Sans`, radius sudut (`0px`, `8px`, `12px`), dan aturan Delivery Gate |
| 2.3 | **Diagram Alur Pembelian, Penjualan & Operasional Staff** | Diperbarui v3.2 ([`infografis-alur-transaksi.html`](./infografis-alur-transaksi.html) & [`infografis-alur-admin.html`](./infografis-alur-admin.html)) | UI/UX & System Analyst | Visualisasi end-to-end perjalanan pembeli, alur sistem transaksi, dan pembagian kerja 3 peran x 12 tab (`?scope=cs|manager|all`) |
| 2.4 | **Lembar Persetujuan Desain & Copywriting Dwibahasa** | Diperbarui v3.2 di [`docs/04_QA_UAT_DAN_SIGN_OFF.md`](./docs/04_QA_UAT_DAN_SIGN_OFF.md) | Klien & Copywriter | Persetujuan Linktree `#333333`, teks `I18N.id`/`I18N.en`, Hero Carousel, Collab Events, poin `ORDER_NOTICE_TEXT`, Dynamic OG, ikon PWA, & 4 kebijakan resmi |

---

### Fase 3: Arsitektur Sistem & Pemodelan Data (Architecture & Database)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 3.1 | **Kontrak Arsitektur, Endpoint API & Keamanan** | Sudah Ada ([`AGENTS.md`](./AGENTS.md)) | Principal Architect | Definisi seluruh endpoint `code.gs`, sanitasi `getPublicConfig()` (melarang bocornya PIN, `STAFF_ACCOUNTS_JSON`, API Key, dan nama folder Drive), serta `LockService.getScriptLock()` |
| 3.2 | **Skema Database 10 Sheet & Zero-Based Index Mapping** | Sudah Ada ([`PRD.md`](./PRD.md), [`AGENTS.md`](./AGENTS.md), [`setup.gs`](./setup.gs)) | Backend Engineer | Struktur 10 tab tanpa garis bawah (`Products` 16 kol, `ProductVariants`, `CampaignsAndBundles` 3 bundle, `Orders` 24 kol, `Customers`, `Coupons` 7 kol, `Returns`, `AuditLogs`, `EventLogs`, `Settings`) dan aturan migrasi *rightmost-append* |
| 3.3 | **Spesifikasi Integrasi Eksternal & Media Drive** | Diperbarui v3.2 di [`PRD.md`](./PRD.md) & [`README.md`](./README.md) | Backend Engineer | Integrasi folder Drive (`ARYASTORE_PAYMENTS`, `ARYASTORE_PRODUCTS`), RajaOngkir Komerce v2, Biteship v1, Jastip, WhatsApp Redirect, Dynamic OG `doGet(e)`, & Google Consent Mode v2 |

---

### Fase 4: Implementasi & Standar Rekayasa (Development)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 4.1 | **Kode Sumber Aplikasi Produksi** | Sudah Ada ([`code.gs`](./code.gs), [`setup.gs`](./setup.gs), [`index.html`](./index.html)) | Fullstack Engineer | Seluruh logika backend GAS, skrip seed idempoten, antarmuka Dual-View SPA + Admin Console 12-Tab (beserta kartu Portal Super Admin di Tab 12), dan `MockDB` lokal |
| 4.2 | **Konfigurasi Pratinjau Lokal, Admin PWA & SEO/GEO** | Sudah Ada ([`serve.js`](./serve.js), [`robots.txt`](./robots.txt), [`sitemap.xml`](./sitemap.xml), [`llms.txt`](./llms.txt), [`og-image.jpg`](./og-image.jpg), [`admin-manifest.webmanifest`](./admin-manifest.webmanifest), [`sw.js`](./sw.js), [`icon-192.png`](./icon-192.png), [`icon-512.png`](./icon-512.png), [`logo.svg`](./logo.svg), [`favicon.svg`](./favicon.svg)) | Frontend Engineer | Server HTTP lokal port `3456`, peta 25 URL canonical, AI Search `llms.txt`, pratinjau OG `1200x630`, serta aset Admin PWA standalone (`./?admin=1`) |
| 4.3 | **Log Kendali Perubahan (*Change Request Log*)** | Diperbarui v3.2 di [`docs/03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md`](./docs/03_FORM_TAMBAH_KURANG_DAN_REVISI_FITUR.md) | Project Manager | Pencatatan penambahan, pengurangan, atau revisi fitur selama masa pengembangan agar tidak terjadi *scope creep* |

---

### Fase 5: Pengujian & Penjaminan Mutu (Testing & QA)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 5.1 | **Rencana Pengujian & Matriks Kasus Uji (QA Matrix)** | Diperbarui v3.2 di [`docs/04_QA_UAT_DAN_SIGN_OFF.md`](./docs/04_QA_UAT_DAN_SIGN_OFF.md) | QA Engineer | Verifikasi Linktree `/`, WA CS dual-konteks, Jastip 3-mode & 38 provinsi, 6 tipe promo, Multi-Account RBAC 12 tab, Ekspor KPI 6 format, Admin PWA, SEO/GEO/OG, keyboard `ESC` LIFO, target 44x44px, & WCAG AA |
| 5.2 | **Lembar *User Acceptance Testing* (UAT Sign-Off)** | Diperbarui v3.2 di [`docs/04_QA_UAT_DAN_SIGN_OFF.md`](./docs/04_QA_UAT_DAN_SIGN_OFF.md) & [`docs/portal-klien.html?page=uat`](./docs/portal-klien.html?page=uat) | Klien & QA | Pengujian 24 skenario bisnis nyata oleh klien sebelum persetujuan *go-live* |

---

### Fase 6: Deployment & Go-Live (Release Management)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 6.1 | **Panduan Deployment Google Apps Script & GitHub Pages** | Diperbarui v3.2 ([`README.md`](./README.md)) | DevOps / Tech Lead | Langkah membuat Spreadsheet, menyalin `code.gs`/`setup.gs`/`index.html`, menjalankan `setupDatabase()` idempoten, dan deploy Web App publik (`Anyone`) |
| 6.2 | **Checklist Go-Live Cutover, Rotasi PIN & Panduan Admin PWA** | Baru Dibuat di [`docs/07_CHECKLIST_GO_LIVE_CUTOVER_DAN_ADMIN_PWA.md`](./docs/07_CHECKLIST_GO_LIVE_CUTOVER_DAN_ADMIN_PWA.md) & [`docs/portal-klien.html?page=golive`](./docs/portal-klien.html?page=golive) | Tech Lead & Klien | Penetapan `PIN_SUPER_ADMIN` unik, setup `STAFF_ACCOUNTS_JSON`, uji API kurir, verifikasi Linktree/Storefront/Jastip/SEO/OG/Drive, serta panduan instalasi Admin PWA Android/iOS/Desktop |

---

### Fase 7: Serah Terima, Operasional Staff & Pemeliharaan (Handover & Operations)

| No | Nama Dokumen | Status | Penanggung Jawab | Tujuan & Isi Inti |
|---|---|---|---|---|
| 7.1 | **Berita Acara Serah Terima Pekerjaan (BAST) & Kepemilikan Akses** | Diperbarui v3.2 di [`docs/05_BAST_SERAH_TERIMA_AKSES_DAN_SLA.md`](./docs/05_BAST_SERAH_TERIMA_AKSES_DAN_SLA.md) & [`docs/portal-klien.html?page=bast`](./docs/portal-klien.html?page=bast) | Project Owner & Klien | Bukti serah terima resmi kepemilikan kode, Spreadsheet, Web App URL, folder Drive, Portal Klien, & pelunasan invoice termin kepada klien |
| 7.2 | ***Service Level Agreement* (SLA) & Garansi Maintenance** | Diperbarui v3.2 di [`docs/05_BAST_SERAH_TERIMA_AKSES_DAN_SLA.md`](./docs/05_BAST_SERAH_TERIMA_AKSES_DAN_SLA.md) | Project Owner & Klien | Ketentuan masa garansi bug pasca-rilis, SLA waktu respons, dan cakupan pemeliharaan rutin |
| 7.3 | **SOP Operasional Staff Admin Console & Runbook Insiden** | Diperbarui v3.2 di [`docs/06_SOP_OPERASIONAL_STAFF_DAN_INSIDEN.md`](./docs/06_SOP_OPERASIONAL_STAFF_DAN_INSIDEN.md) | Tim Operasional Klien | Panduan kerja harian CS (WA CS, Jastip, 38 provinsi, resi), Store Manager (katalog, 6 promo, Collab, CMS), Super Admin (Multi-Staff, Linktree, Ekspor KPI 6 format, Portal Tab 12), & runbook insiden |
