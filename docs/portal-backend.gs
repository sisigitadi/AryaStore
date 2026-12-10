/**
 * AryaStore Agency Client Portal backend (Google Apps Script).
 * Standalone Google Sheets + Google Drive hub for client onboarding, approvals,
 * assets, milestones, invoices, and developer review workflows.
 */

const BACKEND_VERSION = '3.2.0';

const PORTAL_SHEETS = {
  SETTINGS: 'Settings',
  PROJECTS: 'Projects',
  SUBMISSIONS: 'Submissions',
  LATEST_STATE: 'LatestState',
  CLIENT_ASSETS: 'ClientAssets',
  INVOICES: 'Invoices'
};

const COL_P_SETTINGS = {
  KEY: 0,
  VALUE: 1,
  DESCRIPTION: 2
};

const COL_P_PROJECTS = {
  PROJECT_ID: 0,
  CLIENT_NAME: 1,
  CLIENT_EMAIL: 2,
  ACCESS_PIN: 3,
  IS_PORTAL_ACTIVE: 4,
  ACTIVE_PAGES_JSON: 5,
  COMMERCIAL_JSON: 6,
  CREATED_AT: 7,
  UPDATED_AT: 8,
  MILESTONES_JSON: 9,
  REVIEW_STATUS_JSON: 10,
  DRIVE_FOLDER_ID: 11
};

const COL_P_SUBMISSIONS = {
  SUBMISSION_ID: 0,
  PROJECT_ID: 1,
  PAGE_KEY: 2,
  MODE: 3,
  CLIENT_NAME: 4,
  CLIENT_EMAIL: 5,
  SUMMARY_TEXT: 6,
  PAYLOAD_JSON: 7,
  SIGNATURE_NAME: 8,
  SUBMITTED_AT: 9,
  EMAIL_STATUS: 10,
  TELEGRAM_STATUS: 11,
  REVIEW_STATUS: 12,
  REVIEW_NOTE: 13,
  REVIEWED_AT: 14
};

const COL_P_LATEST = {
  STATE_KEY: 0,
  PROJECT_ID: 1,
  PAGE_KEY: 2,
  MODE: 3,
  PAYLOAD_JSON: 4,
  UPDATED_AT: 5,
  REVIEW_STATUS: 6,
  REVIEW_NOTE: 7,
  REVIEWED_AT: 8
};

const COL_P_ASSETS = {
  ASSET_ID: 0,
  PROJECT_ID: 1,
  CATEGORY: 2,
  FILE_NAME: 3,
  MIME_TYPE: 4,
  FILE_URL: 5,
  DRIVE_FILE_ID: 6,
  UPLOADED_BY: 7,
  UPLOADED_AT: 8
};

const COL_P_INVOICES = {
  INVOICE_NO: 0,
  PROJECT_ID: 1,
  TITLE: 2,
  ISSUE_DATE: 3,
  DUE_DATE: 4,
  ITEMS_JSON: 5,
  SUBTOTAL: 6,
  DISCOUNT: 7,
  TAX_PCT: 8,
  GRAND_TOTAL: 9,
  PAYMENT_INFO_JSON: 10,
  STATUS: 11,
  PAYMENT_PROOF_URL: 12,
  CLIENT_NOTE: 13,
  ADMIN_NOTE: 14,
  PAID_AT: 15,
  CREATED_AT: 16,
  UPDATED_AT: 17
};

const HEADERS_SETTINGS = ['key', 'value', 'description'];
const HEADERS_PROJECTS = [
  'project_id', 'client_name', 'client_email', 'access_pin',
  'is_portal_active', 'active_pages_json', 'commercial_json',
  'created_at', 'updated_at', 'milestones_json', 'review_status_json', 'drive_folder_id'
];
const HEADERS_SUBMISSIONS = [
  'submission_id', 'project_id', 'page_key', 'mode',
  'client_name', 'client_email', 'summary_text', 'payload_json',
  'signature_name', 'submitted_at', 'email_status', 'telegram_status',
  'review_status', 'review_note', 'reviewed_at'
];
const HEADERS_LATEST = [
  'state_key', 'project_id', 'page_key', 'mode', 'payload_json', 'updated_at',
  'review_status', 'review_note', 'reviewed_at'
];
const HEADERS_ASSETS = [
  'asset_id', 'project_id', 'category', 'file_name', 'mime_type',
  'file_url', 'drive_file_id', 'uploaded_by', 'uploaded_at'
];
const HEADERS_INVOICES = [
  'invoice_no', 'project_id', 'title', 'issue_date', 'due_date',
  'items_json', 'subtotal', 'discount', 'tax_pct', 'grand_total',
  'payment_info_json', 'status', 'payment_proof_url', 'client_note',
  'admin_note', 'paid_at', 'created_at', 'updated_at'
];

const VALID_PAGES = ['kickoff', 'proposal', 'revisi', 'data', 'invoice', 'uat', 'golive', 'bast'];
const VALID_REVIEW_STATUSES = ['APPROVED', 'REVISION_NEEDED', 'PENDING_REVIEW'];
const VALID_INVOICE_STATUSES = ['DRAFT', 'UNPAID', 'VERIFYING', 'PAID', 'OVERDUE'];
const ALLOWED_UPLOAD_MIMES = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/svg+xml',
  'application/pdf'
];

const PAGE_LABELS = {
  kickoff: 'Progres & Panduan Kickoff',
  proposal: 'Proposal & SOW',
  revisi: 'Form Tambah, Kurang & Revisi Fitur',
  data: 'Form Isian Data Website Klien',
  invoice: 'Tagihan & Invoice',
  uat: 'QA, Design Sign-Off & UAT',
  golive: 'Checklist Go-Live & Admin PWA',
  bast: 'BAST Serah Terima & SLA'
};

function onOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu('Portal Klien')
      .addItem('Inisialisasi / Migrasi Database Portal', 'setupPortalDatabase')
      .addToUi();
  } catch (e) {
    // Ignore when executed outside Spreadsheet UI context.
  }
}

function nowWib_() {
  return Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss');
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function escapeHtml_(str) {
  return String(str === null || str === undefined ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatIdr_(amount) {
  const num = Math.round(Number(amount) || 0);
  const str = String(Math.abs(num)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (num < 0 ? '-Rp ' : 'Rp ') + str;
}

/**
 * Non-destructive sheet initializer: preserves all existing data and appends
 * only missing columns to the right of row 1.
 */
function ensureSheet_(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0 && headers && headers.length) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
    return sheet;
  }
  if (sheet.getLastRow() > 0 && headers && headers.length) {
    const existingLen = sheet.getLastColumn();
    const existingHeaders = existingLen > 0
      ? sheet.getRange(1, 1, 1, existingLen).getDisplayValues()[0]
      : [];
    const existingSet = {};
    existingHeaders.forEach(function (h) {
      const k = String(h || '').trim();
      if (k) existingSet[k] = true;
    });
    const missing = headers.filter(function (h) {
      return !existingSet[String(h || '').trim()];
    });
    if (missing.length > 0) {
      sheet.getRange(1, existingLen + 1, 1, missing.length)
        .setValues([missing])
        .setFontWeight('bold');
    }
  }
  return sheet;
}

function defaultMilestones_() {
  return {
    urls: {
      staging: '',
      live: '',
      admin: ''
    },
    phases: [
      { phase: 'Fase 0', title: 'Persetujuan Proposal & SOW', status: 'DONE', termin_badge: '', target_date: '', notes: 'Penandatanganan ruang lingkup dan jadwal kerja.' },
      { phase: 'Fase 1', title: 'Pembayaran DP & Kickoff', status: 'IN_PROGRESS', termin_badge: 'DP 50%', target_date: '', notes: 'Penerbitan invoice DP dan pembukaan Form Isian Data.' },
      { phase: 'Fase 2', title: 'Pengumpulan Data & Aset Drive', status: 'PENDING', termin_badge: '', target_date: '', notes: 'Pengisian brand, rekening, Jastip, produk awal, dan akun staf.' },
      { phase: 'Fase 3', title: 'Setup Database Sheets & Backend GAS', status: 'PENDING', termin_badge: '', target_date: '', notes: 'Inisialisasi 10 tab database dan endpoint server-side OG.' },
      { phase: 'Fase 4', title: 'Konfigurasi Linktree, Storefront & Admin', status: 'PENDING', termin_badge: '', target_date: '', notes: 'Penyesuaian visual Monochrome Gallery, 38 provinsi, dan promo.' },
      { phase: 'Fase 5', title: 'UAT & Sign-Off Klien (24 Kasus Uji)', status: 'PENDING', termin_badge: '', target_date: '', notes: 'Pengujian transaksi end-to-end bersama perwakilan klien.' },
      { phase: 'Fase 6', title: 'Pelunasan, Rotasi PIN & Go-Live PWA', status: 'PENDING', termin_badge: 'Pelunasan 50%', target_date: '', notes: 'Penggantian seluruh PIN default dan pemasangan Admin PWA.' },
      { phase: 'Fase 7', title: 'BAST Serah Terima & Garansi SLA', status: 'PENDING', termin_badge: '', target_date: '', notes: 'Serah terima kepemilikan penuh dan aktivasi SLA 30 hari.' }
    ]
  };
}

function defaultDeveloperBank_() {
  return {
    bank: 'BCA',
    account_no: '',
    holder_name: '',
    qris_url: '',
    notes: ''
  };
}

function normalizeActivePages_(rawJson) {
  const parsed = parseJsonSafe_(rawJson, null);
  const defaults = {
    kickoff: true,
    proposal: true,
    revisi: true,
    data: true,
    invoice: true,
    uat: true,
    golive: false,
    bast: true
  };
  if (!parsed || typeof parsed !== 'object') return defaults;
  const out = {};
  VALID_PAGES.forEach(function (k) {
    if (Object.prototype.hasOwnProperty.call(parsed, k)) {
      out[k] = Boolean(parsed[k]);
    } else {
      out[k] = Boolean(defaults[k]);
    }
  });
  return out;
}

/**
 * Idempotent database setup and rightmost-append schema migration for live sheets.
 */
function setupPortalDatabase() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const settingsSheet = ensureSheet_(ss, PORTAL_SHEETS.SETTINGS, HEADERS_SETTINGS);
  const projectsSheet = ensureSheet_(ss, PORTAL_SHEETS.PROJECTS, HEADERS_PROJECTS);
  ensureSheet_(ss, PORTAL_SHEETS.SUBMISSIONS, HEADERS_SUBMISSIONS);
  ensureSheet_(ss, PORTAL_SHEETS.LATEST_STATE, HEADERS_LATEST);
  ensureSheet_(ss, PORTAL_SHEETS.CLIENT_ASSETS, HEADERS_ASSETS);
  ensureSheet_(ss, PORTAL_SHEETS.INVOICES, HEADERS_INVOICES);

  const defaultSettings = [
    ['ADMIN_PIN', '202699', 'PIN pengelola portal (WAJIB DIGANTI dari default sebelum dibagikan)'],
    ['AGENCY_NAME', 'AryaStore Studio', 'Nama pengembang / studio pada header portal & email'],
    ['EMAIL_ENABLED', 'TRUE', 'Aktifkan notifikasi email otomatis saat klien submit dokumen'],
    ['ADMIN_EMAIL', '', 'Email tujuan notifikasi (kosong = otomatis pakai email pemilik Spreadsheet)'],
    ['EMAIL_CLIENT_COPY', 'TRUE', 'Kirim salinan konfirmasi ke email klien jika diisi'],
    ['EMAIL_ON_DRAFT', 'FALSE', 'Kirim email juga saat Simpan Draf (disarankan FALSE agar inbox rapi)'],
    ['TELEGRAM_ENABLED', 'FALSE', 'Aktifkan notifikasi Telegram Bot (set TRUE setelah presentasi)'],
    ['TELEGRAM_BOT_TOKEN', '', 'Token Bot Telegram dari @BotFather'],
    ['TELEGRAM_CHAT_ID', '', 'Chat ID atau Group ID Telegram penerima notifikasi'],
    ['TELEGRAM_ON_DRAFT', 'FALSE', 'Kirim notifikasi Telegram juga saat Simpan Draf'],
    ['PORTAL_DRIVE_FOLDER_NAME', 'ARYASTORE_CLIENT_ASSETS', 'Nama folder Google Drive untuk aset dan bukti bayar klien'],
    ['MAX_UPLOAD_MB', '5', 'Batas ukuran maksimum file unggahan klien (dalam MB)'],
    ['DEVELOPER_BANK_JSON', JSON.stringify(defaultDeveloperBank_()), 'Rekening tujuan pembayaran & QRIS pengembang untuk invoice']
  ];

  const existingSettings = settingsSheet.getDataRange().getDisplayValues();
  const existingKeys = {};
  for (let i = 1; i < existingSettings.length; i++) {
    existingKeys[String(existingSettings[i][COL_P_SETTINGS.KEY] || '').trim()] = true;
  }
  defaultSettings.forEach(function (row) {
    if (!existingKeys[row[0]]) {
      settingsSheet.appendRow(row);
    }
  });

  const existingProjects = projectsSheet.getDataRange().getDisplayValues();
  let defaultRowIndex = -1;
  for (let i = 1; i < existingProjects.length; i++) {
    if (String(existingProjects[i][COL_P_PROJECTS.PROJECT_ID] || '').trim() === 'DEFAULT') {
      defaultRowIndex = i + 1;
      break;
    }
  }
  if (defaultRowIndex === -1) {
    const now = nowWib_();
    projectsSheet.appendRow([
      'DEFAULT',
      'Calon Klien Presentasi',
      '',
      '',
      'TRUE',
      JSON.stringify({
        kickoff: true,
        proposal: true,
        revisi: true,
        data: true,
        invoice: true,
        uat: false,
        golive: false,
        bast: false
      }),
      JSON.stringify({
        sow_number: 'SOW/ARYA/2026/001',
        developer_name: 'Sigit Adi / AryaStore Studio',
        developer_contact: '6281234567890',
        package_price: 'Rp 7.500.000',
        dp_percent: '50%',
        timeline_note: '7 - 10 Hari Kerja setelah aset onboarding lengkap'
      }),
      now,
      now,
      JSON.stringify(defaultMilestones_()),
      JSON.stringify({}),
      ''
    ]);
  } else {
    const rowValues = existingProjects[defaultRowIndex - 1];
    const currentMilestones = String(rowValues[COL_P_PROJECTS.MILESTONES_JSON] || '').trim();
    if (!currentMilestones) {
      projectsSheet.getRange(defaultRowIndex, COL_P_PROJECTS.MILESTONES_JSON + 1)
        .setValue(JSON.stringify(defaultMilestones_()));
    }
  }

  SpreadsheetApp.flush();
  return { ok: true, message: 'Database Portal Klien berhasil diinisialisasi dan dimigrasikan.' };
}

function getSettingsMap_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(PORTAL_SHEETS.SETTINGS);
  const map = {};
  if (!sheet) return map;
  const rows = sheet.getDataRange().getDisplayValues();
  for (let i = 1; i < rows.length; i++) {
    const k = String(rows[i][COL_P_SETTINGS.KEY] || '').trim();
    if (k) map[k] = String(rows[i][COL_P_SETTINGS.VALUE] || '');
  }
  return map;
}

function setSettingValue_(key, value, desc) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ensureSheet_(ss, PORTAL_SHEETS.SETTINGS, HEADERS_SETTINGS);
  const rows = sheet.getDataRange().getDisplayValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][COL_P_SETTINGS.KEY] || '').trim() === key) {
      sheet.getRange(i + 1, COL_P_SETTINGS.VALUE + 1).setValue(String(value));
      return;
    }
  }
  sheet.appendRow([key, String(value), desc || '']);
}

function parseJsonSafe_(raw, fallback) {
  try {
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

function normalizeProjectId_(rawId) {
  const clean = String(rawId || 'DEFAULT').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
  return clean || 'DEFAULT';
}

function findProjectRow_(projectId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(PORTAL_SHEETS.PROJECTS);
  if (!sheet) return null;
  const rows = sheet.getDataRange().getDisplayValues();
  const target = normalizeProjectId_(projectId);
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (normalizeProjectId_(r[COL_P_PROJECTS.PROJECT_ID]) === target) {
      const rawMilestones = String(r[COL_P_PROJECTS.MILESTONES_JSON] || '').trim();
      return {
        rowIndex: i + 1,
        project_id: target,
        client_name: String(r[COL_P_PROJECTS.CLIENT_NAME] || ''),
        client_email: String(r[COL_P_PROJECTS.CLIENT_EMAIL] || ''),
        access_pin: String(r[COL_P_PROJECTS.ACCESS_PIN] || '').trim(),
        is_portal_active: String(r[COL_P_PROJECTS.IS_PORTAL_ACTIVE] || 'TRUE').toUpperCase() === 'TRUE',
        active_pages: normalizeActivePages_(r[COL_P_PROJECTS.ACTIVE_PAGES_JSON]),
        commercial: parseJsonSafe_(r[COL_P_PROJECTS.COMMERCIAL_JSON], {}),
        created_at: String(r[COL_P_PROJECTS.CREATED_AT] || ''),
        updated_at: String(r[COL_P_PROJECTS.UPDATED_AT] || ''),
        milestones: rawMilestones ? parseJsonSafe_(rawMilestones, defaultMilestones_()) : defaultMilestones_(),
        milestones_raw: rawMilestones,
        review_status: parseJsonSafe_(r[COL_P_PROJECTS.REVIEW_STATUS_JSON], {}),
        drive_folder_id: String(r[COL_P_PROJECTS.DRIVE_FOLDER_ID] || '').trim()
      };
    }
  }
  return null;
}

function getLatestStatesForProject_(projectId, activePages) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(PORTAL_SHEETS.LATEST_STATE);
  const states = {};
  if (!sheet) return states;
  const rows = sheet.getDataRange().getDisplayValues();
  const target = normalizeProjectId_(projectId);
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (normalizeProjectId_(r[COL_P_LATEST.PROJECT_ID]) === target) {
      const pageKey = String(r[COL_P_LATEST.PAGE_KEY] || '').trim();
      // Only return states for pages currently enabled by the developer.
      if (activePages && activePages[pageKey] === true) {
        states[pageKey] = {
          mode: String(r[COL_P_LATEST.MODE] || 'DRAFT'),
          payload: parseJsonSafe_(r[COL_P_LATEST.PAYLOAD_JSON], {}),
          updated_at: String(r[COL_P_LATEST.UPDATED_AT] || ''),
          review_status: String(r[COL_P_LATEST.REVIEW_STATUS] || 'PENDING_REVIEW'),
          review_note: String(r[COL_P_LATEST.REVIEW_NOTE] || ''),
          reviewed_at: String(r[COL_P_LATEST.REVIEWED_AT] || '')
        };
      }
    }
  }
  return states;
}

function getAssetsForProject_(projectId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(PORTAL_SHEETS.CLIENT_ASSETS);
  if (!sheet) return [];
  const rows = sheet.getDataRange().getDisplayValues();
  const target = normalizeProjectId_(projectId);
  const list = [];
  for (let i = rows.length - 1; i >= 1; i--) {
    const r = rows[i];
    if (!r[COL_P_ASSETS.ASSET_ID]) continue;
    if (target !== '*' && normalizeProjectId_(r[COL_P_ASSETS.PROJECT_ID]) !== target) continue;
    const driveFileId = String(r[COL_P_ASSETS.DRIVE_FILE_ID] || '');
    list.push({
      asset_id: String(r[COL_P_ASSETS.ASSET_ID] || ''),
      project_id: normalizeProjectId_(r[COL_P_ASSETS.PROJECT_ID]),
      category: String(r[COL_P_ASSETS.CATEGORY] || ''),
      file_name: String(r[COL_P_ASSETS.FILE_NAME] || ''),
      mime_type: String(r[COL_P_ASSETS.MIME_TYPE] || ''),
      file_url: String(r[COL_P_ASSETS.FILE_URL] || ''),
      view_url: driveFileId ? ('https://drive.google.com/file/d/' + driveFileId + '/view') : String(r[COL_P_ASSETS.FILE_URL] || ''),
      drive_file_id: driveFileId,
      uploaded_by: String(r[COL_P_ASSETS.UPLOADED_BY] || ''),
      uploaded_at: String(r[COL_P_ASSETS.UPLOADED_AT] || '')
    });
  }
  return list;
}

function mapInvoiceRow_(r) {
  return {
    invoice_no: String(r[COL_P_INVOICES.INVOICE_NO] || ''),
    project_id: normalizeProjectId_(r[COL_P_INVOICES.PROJECT_ID]),
    title: String(r[COL_P_INVOICES.TITLE] || ''),
    issue_date: String(r[COL_P_INVOICES.ISSUE_DATE] || ''),
    due_date: String(r[COL_P_INVOICES.DUE_DATE] || ''),
    items: parseJsonSafe_(r[COL_P_INVOICES.ITEMS_JSON], []),
    subtotal: Number(r[COL_P_INVOICES.SUBTOTAL] || 0) || 0,
    discount: Number(r[COL_P_INVOICES.DISCOUNT] || 0) || 0,
    tax_pct: Number(r[COL_P_INVOICES.TAX_PCT] || 0) || 0,
    grand_total: Number(r[COL_P_INVOICES.GRAND_TOTAL] || 0) || 0,
    payment_info: parseJsonSafe_(r[COL_P_INVOICES.PAYMENT_INFO_JSON], {}),
    status: String(r[COL_P_INVOICES.STATUS] || 'UNPAID').toUpperCase(),
    payment_proof_url: String(r[COL_P_INVOICES.PAYMENT_PROOF_URL] || ''),
    client_note: String(r[COL_P_INVOICES.CLIENT_NOTE] || ''),
    admin_note: String(r[COL_P_INVOICES.ADMIN_NOTE] || ''),
    paid_at: String(r[COL_P_INVOICES.PAID_AT] || ''),
    created_at: String(r[COL_P_INVOICES.CREATED_AT] || ''),
    updated_at: String(r[COL_P_INVOICES.UPDATED_AT] || '')
  };
}

function getInvoicesForProject_(projectId, includeDrafts) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(PORTAL_SHEETS.INVOICES);
  if (!sheet) return [];
  const rows = sheet.getDataRange().getDisplayValues();
  const target = normalizeProjectId_(projectId);
  const list = [];
  for (let i = rows.length - 1; i >= 1; i--) {
    const r = rows[i];
    if (!r[COL_P_INVOICES.INVOICE_NO]) continue;
    if (target !== '*' && normalizeProjectId_(r[COL_P_INVOICES.PROJECT_ID]) !== target) continue;
    const inv = mapInvoiceRow_(r);
    if (!includeDrafts && inv.status === 'DRAFT') continue;
    list.push(inv);
  }
  return list;
}

function handleGetPortalState_(params) {
  const settings = getSettingsMap_();
  const projectId = normalizeProjectId_(params.project);
  const project = findProjectRow_(projectId);
  const agencyName = settings.AGENCY_NAME || 'AryaStore Studio';

  if (!project) {
    return {
      ok: false,
      notFound: true,
      error: 'Kode proyek "' + projectId + '" tidak ditemukan.',
      agency_name: agencyName
    };
  }

  if (!project.is_portal_active) {
    return {
      ok: false,
      portalDisabled: true,
      project_id: project.project_id,
      agency_name: agencyName,
      error: 'Portal proyek ini sedang dinonaktifkan oleh pengembang.'
    };
  }

  // Hide client identity and project data until client PIN is verified.
  const providedPin = String(params.clientPin || '').trim();
  if (project.access_pin && project.access_pin !== providedPin) {
    return {
      ok: true,
      requiresClientPin: true,
      pinInvalid: Boolean(providedPin),
      project_id: project.project_id,
      agency_name: agencyName
    };
  }

  const requestedPage = String(params.page || '').trim().toLowerCase();
  const pageLocked = Boolean(
    requestedPage &&
    VALID_PAGES.indexOf(requestedPage) !== -1 &&
    project.active_pages[requestedPage] !== true
  );
  const latestStates = getLatestStatesForProject_(project.project_id, project.active_pages);
  const assets = getAssetsForProject_(project.project_id);
  const invoices = project.active_pages.invoice === true
    ? getInvoicesForProject_(project.project_id, false)
    : [];
  const developerBank = parseJsonSafe_(settings.DEVELOPER_BANK_JSON, defaultDeveloperBank_());

  return {
    ok: true,
    backend_version: BACKEND_VERSION,
    requiresClientPin: false,
    pinInvalid: false,
    notFound: false,
    portalDisabled: false,
    page_locked: pageLocked,
    requested_page: requestedPage,
    agency_name: agencyName,
    project_id: project.project_id,
    client_name: project.client_name,
    client_email: project.client_email,
    has_access_pin: Boolean(project.access_pin),
    is_portal_active: project.is_portal_active,
    active_pages: project.active_pages,
    commercial: project.commercial,
    milestones: project.milestones,
    review_status: project.review_status,
    latest_states: latestStates,
    assets: assets,
    invoices: invoices,
    developer_bank: developerBank,
    max_upload_mb: Number(settings.MAX_UPLOAD_MB || 5) || 5
  };
}

function nextMonthlySeqId_(sheet, colIndex, prefixBase) {
  const ym = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyyMM');
  const prefix = prefixBase + '-' + ym + '-';
  const rows = sheet.getDataRange().getDisplayValues();
  let maxSeq = 0;
  for (let i = 1; i < rows.length; i++) {
    const id = String(rows[i][colIndex] || '');
    if (id.indexOf(prefix) === 0) {
      const n = parseInt(id.slice(prefix.length), 10);
      if (!isNaN(n) && n > maxSeq) maxSeq = n;
    }
  }
  return prefix + String(maxSeq + 1).padStart(3, '0');
}

function nextSubmissionId_(sheet) {
  return nextMonthlySeqId_(sheet, COL_P_SUBMISSIONS.SUBMISSION_ID, 'SUB');
}

function nextAssetId_(sheet) {
  return nextMonthlySeqId_(sheet, COL_P_ASSETS.ASSET_ID, 'AST');
}

function nextInvoiceNo_(sheet) {
  return nextMonthlySeqId_(sheet, COL_P_INVOICES.INVOICE_NO, 'INV');
}

function getOrCreateFolderByName_(parent, name) {
  const iter = parent ? parent.getFoldersByName(name) : DriveApp.getFoldersByName(name);
  if (iter.hasNext()) {
    return iter.next();
  }
  return parent ? parent.createFolder(name) : DriveApp.createFolder(name);
}

function getOrCreateProjectDriveFolder_(ss, settings, project, subfolderName) {
  const rootName = String(settings.PORTAL_DRIVE_FOLDER_NAME || 'ARYASTORE_CLIENT_ASSETS').trim() || 'ARYASTORE_CLIENT_ASSETS';
  const rootFolder = getOrCreateFolderByName_(null, rootName);
  let projectFolder = null;

  if (project && project.drive_folder_id) {
    try {
      const candidate = DriveApp.getFolderById(project.drive_folder_id);
      if (candidate && !candidate.isTrashed()) {
        projectFolder = candidate;
      }
    } catch (e) {
      projectFolder = null;
    }
  }

  if (!projectFolder) {
    const pid = project ? project.project_id : 'DEFAULT';
    projectFolder = getOrCreateFolderByName_(rootFolder, pid);
    if (project && project.rowIndex) {
      const projSheet = ensureSheet_(ss, PORTAL_SHEETS.PROJECTS, HEADERS_PROJECTS);
      projSheet.getRange(project.rowIndex, COL_P_PROJECTS.DRIVE_FOLDER_ID + 1).setValue(projectFolder.getId());
    }
  }

  if (subfolderName) {
    return getOrCreateFolderByName_(projectFolder, subfolderName);
  }
  return projectFolder;
}

function saveBase64FileToDrive_(folder, base64Raw, mimeType, fileName) {
  let cleanBase64 = String(base64Raw || '').trim();
  const dataUrlMatch = cleanBase64.match(/^data:([^;]+);base64,(.*)$/i);
  if (dataUrlMatch) {
    if (!mimeType) mimeType = dataUrlMatch[1];
    cleanBase64 = dataUrlMatch[2];
  }
  const bytes = Utilities.base64Decode(cleanBase64);
  const blob = Utilities.newBlob(bytes, mimeType, fileName);
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  const fileId = file.getId();
  const viewUrl = file.getUrl();
  const isImage = mimeType === 'image/png' || mimeType === 'image/jpeg' || mimeType === 'image/webp';
  const fileUrl = isImage
    ? ('https://lh3.googleusercontent.com/d/' + fileId + '=w1000')
    : (mimeType === 'image/svg+xml' ? ('https://drive.google.com/uc?export=view&id=' + fileId) : viewUrl);
  return {
    fileId: fileId,
    fileUrl: fileUrl,
    viewUrl: viewUrl,
    byteLength: bytes.length
  };
}

function upsertLatestState_(projectId, pageKey, mode, payloadJson, timestamp, reviewStatus, reviewNote, reviewedAt) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ensureSheet_(ss, PORTAL_SHEETS.LATEST_STATE, HEADERS_LATEST);
  const stateKey = projectId + '::' + pageKey;
  const rows = sheet.getDataRange().getDisplayValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][COL_P_LATEST.STATE_KEY] || '') === stateKey) {
      sheet.getRange(i + 1, COL_P_LATEST.MODE + 1, 1, 6).setValues([[
        mode,
        payloadJson,
        timestamp,
        reviewStatus !== undefined ? reviewStatus : (rows[i][COL_P_LATEST.REVIEW_STATUS] || 'PENDING_REVIEW'),
        reviewNote !== undefined ? reviewNote : (rows[i][COL_P_LATEST.REVIEW_NOTE] || ''),
        reviewedAt !== undefined ? reviewedAt : (rows[i][COL_P_LATEST.REVIEWED_AT] || '')
      ]]);
      return;
    }
  }
  sheet.appendRow([
    stateKey,
    projectId,
    pageKey,
    mode,
    payloadJson,
    timestamp,
    reviewStatus || 'PENDING_REVIEW',
    reviewNote || '',
    reviewedAt || ''
  ]);
}

function resolveAdminEmail_(settings) {
  const configured = String(settings.ADMIN_EMAIL || '').trim();
  if (configured) return configured;
  try {
    return Session.getEffectiveUser().getEmail() || '';
  } catch (e) {
    return '';
  }
}

function sendEmailNotification_(settings, info) {
  const enabled = String(settings.EMAIL_ENABLED || 'TRUE').toUpperCase() === 'TRUE';
  if (!enabled) return 'DISABLED';
  if (info.mode === 'DRAFT' && String(settings.EMAIL_ON_DRAFT || 'FALSE').toUpperCase() !== 'TRUE') {
    return 'SKIPPED_DRAFT';
  }

  const recipient = resolveAdminEmail_(settings);
  if (!recipient) return 'NO_ADMIN_EMAIL';

  const ssUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  const agency = String(settings.AGENCY_NAME || 'AryaStore Studio');
  const pageTitle = String(PAGE_LABELS[info.pageKey] || info.pageKey);
  const badgeText = info.mode === 'SUBMIT' ? 'SUBMIT FINAL' : 'SIMPAN DRAF';
  const subject = '[' + agency + '] ' + badgeText + ': ' + pageTitle + ' (' + info.projectId + ' - ' + (info.clientName || 'Klien') + ')';

  const plainBody =
    'Notifikasi Real-Time Portal Klien\n' +
    'ID Kiriman : ' + info.submissionId + '\n' +
    'Proyek     : ' + info.projectId + '\n' +
    'Klien      : ' + (info.clientName || '-') + '\n' +
    'Email Klien: ' + (info.clientEmail || '-') + '\n' +
    'Halaman    : ' + pageTitle + '\n' +
    'Status     : ' + badgeText + '\n' +
    'Waktu      : ' + info.timestamp + ' WIB\n' +
    (info.signatureName ? 'Penandatangan: ' + info.signatureName + '\n' : '') +
    '\nRingkasan Isian:\n' + info.summaryText + '\n\n' +
    'Buka Google Sheets Data Portal:\n' + ssUrl + '\n';

  const safeAgency = escapeHtml_(agency);
  const safeBadge = escapeHtml_(badgeText);
  const safePageTitle = escapeHtml_(pageTitle);
  const safeSubId = escapeHtml_(info.submissionId);
  const safeProjectId = escapeHtml_(info.projectId);
  const safeClientName = escapeHtml_(info.clientName || '-');
  const safeClientEmail = escapeHtml_(info.clientEmail || '-');
  const safeTimestamp = escapeHtml_(info.timestamp);
  const safeSignature = escapeHtml_(info.signatureName || '');
  const safeSummary = escapeHtml_(info.summaryText || '');
  const safeSsUrl = escapeHtml_(ssUrl);

  const htmlBody =
    '<div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e5e5e5;border-radius:8px;overflow:hidden;">' +
      '<div style="background:#1c1c1c;color:#ffffff;padding:18px 22px;">' +
        '<div style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#a3a3a3;">' + safeAgency + ' : Client Portal</div>' +
        '<h2 style="margin:6px 0 0;font-size:18px;">' + safeBadge + ' : ' + safePageTitle + '</h2>' +
      '</div>' +
      '<div style="padding:20px 22px;background:#ffffff;color:#1c1c1c;font-size:14px;line-height:1.6;">' +
        '<table style="width:100%;border-collapse:collapse;margin-bottom:16px;">' +
          '<tr><td style="padding:6px 0;color:#525252;width:150px;">ID Kiriman</td><td><strong>' + safeSubId + '</strong></td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Kode Proyek</td><td><strong>' + safeProjectId + '</strong></td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Nama Klien</td><td>' + safeClientName + '</td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Email Klien</td><td>' + safeClientEmail + '</td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Waktu (WIB)</td><td>' + safeTimestamp + '</td></tr>' +
          (safeSignature ? '<tr><td style="padding:6px 0;color:#525252;">Tanda Tangan</td><td><strong>' + safeSignature + '</strong></td></tr>' : '') +
        '</table>' +
        '<div style="background:#f5f5f5;border:1px solid #e5e5e5;border-radius:6px;padding:14px;white-space:pre-wrap;font-size:13px;">' +
          safeSummary +
        '</div>' +
        '<div style="margin-top:18px;">' +
          '<a href="' + safeSsUrl + '" style="display:inline-block;background:#1c1c1c;color:#ffffff;text-decoration:none;padding:10px 18px;border-radius:8px;font-weight:bold;font-size:13px;">Buka Google Sheets Portal</a>' +
        '</div>' +
      '</div>' +
    '</div>';

  try {
    MailApp.sendEmail({
      to: recipient,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody
    });

    const sendClientCopy = String(settings.EMAIL_CLIENT_COPY || 'TRUE').toUpperCase() === 'TRUE';
    if (sendClientCopy && info.mode === 'SUBMIT' && info.clientEmail && info.clientEmail.indexOf('@') > 0) {
      MailApp.sendEmail({
        to: info.clientEmail,
        subject: '[' + agency + '] Konfirmasi Penerimaan: ' + pageTitle + ' (' + info.submissionId + ')',
        body:
          'Halo ' + (info.clientName || 'Klien') + ',\n\n' +
          'Terima kasih. Isian Anda untuk dokumen "' + pageTitle + '" pada proyek ' + info.projectId + ' telah kami terima pada ' + info.timestamp + ' WIB.\n' +
          'Nomor Referensi: ' + info.submissionId + '\n\n' +
          'Ringkasan:\n' + info.summaryText + '\n\nSalam,\n' + agency
      });
    }
    return 'SENT';
  } catch (err) {
    return 'ERROR: ' + err.message;
  }
}

function sendTelegramNotification_(settings, info) {
  const enabled = String(settings.TELEGRAM_ENABLED || 'FALSE').toUpperCase() === 'TRUE';
  if (!enabled) return 'DISABLED';
  if (info.mode === 'DRAFT' && String(settings.TELEGRAM_ON_DRAFT || 'FALSE').toUpperCase() !== 'TRUE') {
    return 'SKIPPED_DRAFT';
  }

  const token = String(settings.TELEGRAM_BOT_TOKEN || '').trim();
  const chatId = String(settings.TELEGRAM_CHAT_ID || '').trim();
  if (!token || !chatId) return 'MISSING_TOKEN_OR_CHAT_ID';

  const pageTitle = PAGE_LABELS[info.pageKey] || info.pageKey;
  const ssUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  const msg =
    '[' + (settings.AGENCY_NAME || 'AryaStore Studio') + '] ' + (info.mode === 'SUBMIT' ? 'SUBMIT FINAL' : 'DRAF') + '\n' +
    'Dokumen: ' + pageTitle + '\n' +
    'Proyek: ' + info.projectId + '\n' +
    'Klien: ' + (info.clientName || '-') + '\n' +
    'ID: ' + info.submissionId + ' (' + info.timestamp + ' WIB)\n\n' +
    String(info.summaryText || '').slice(0, 1200) + '\n\n' +
    'Sheet: ' + ssUrl;

  try {
    const resp = UrlFetchApp.fetch('https://api.telegram.org/bot' + encodeURIComponent(token) + '/sendMessage', {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({
        chat_id: chatId,
        text: msg,
        disable_web_page_preview: true
      }),
      muteHttpExceptions: true
    });
    const code = resp.getResponseCode();
    if (code >= 200 && code < 300) return 'SENT';
    return 'HTTP_' + code + ': ' + resp.getContentText().slice(0, 120);
  } catch (err) {
    return 'ERROR: ' + err.message;
  }
}

function sendInvoicePaymentEmail_(settings, info) {
  const enabled = String(settings.EMAIL_ENABLED || 'TRUE').toUpperCase() === 'TRUE';
  if (!enabled) return 'DISABLED';
  const recipient = resolveAdminEmail_(settings);
  if (!recipient) return 'NO_ADMIN_EMAIL';

  const ssUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  const agency = String(settings.AGENCY_NAME || 'AryaStore Studio');
  const subject = '[' + agency + '] Konfirmasi Pembayaran Invoice ' + info.invoiceNo + ' (' + info.projectId + ')';

  const plainBody =
    'Konfirmasi Pembayaran Invoice dari Klien\n' +
    'No. Invoice : ' + info.invoiceNo + '\n' +
    'Judul       : ' + info.title + '\n' +
    'Proyek      : ' + info.projectId + '\n' +
    'Klien       : ' + (info.clientName || '-') + '\n' +
    'Total       : ' + formatIdr_(info.grandTotal) + '\n' +
    'Bukti Bayar : ' + info.paymentProofUrl + '\n' +
    'Catatan     : ' + (info.clientNote || '-') + '\n' +
    'Waktu       : ' + info.timestamp + ' WIB\n\n' +
    'Buka Spreadsheet: ' + ssUrl + '\n';

  const htmlBody =
    '<div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e5e5e5;border-radius:8px;overflow:hidden;">' +
      '<div style="background:#1c1c1c;color:#ffffff;padding:18px 22px;">' +
        '<div style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#a3a3a3;">' + escapeHtml_(agency) + ' : Verifikasi Pembayaran</div>' +
        '<h2 style="margin:6px 0 0;font-size:18px;">Invoice ' + escapeHtml_(info.invoiceNo) + ' (VERIFYING)</h2>' +
      '</div>' +
      '<div style="padding:20px 22px;background:#ffffff;color:#1c1c1c;font-size:14px;line-height:1.6;">' +
        '<table style="width:100%;border-collapse:collapse;margin-bottom:16px;">' +
          '<tr><td style="padding:6px 0;color:#525252;width:150px;">No. Invoice</td><td><strong>' + escapeHtml_(info.invoiceNo) + '</strong></td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Judul</td><td>' + escapeHtml_(info.title) + '</td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Proyek</td><td><strong>' + escapeHtml_(info.projectId) + '</strong></td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Klien</td><td>' + escapeHtml_(info.clientName || '-') + '</td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Nominal</td><td><strong>' + escapeHtml_(formatIdr_(info.grandTotal)) + '</strong></td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Waktu (WIB)</td><td>' + escapeHtml_(info.timestamp) + '</td></tr>' +
        '</table>' +
        '<div style="background:#f5f5f5;border:1px solid #e5e5e5;border-radius:6px;padding:14px;font-size:13px;">' +
          '<div><strong>Catatan Klien:</strong> ' + escapeHtml_(info.clientNote || '-') + '</div>' +
          '<div style="margin-top:8px;"><strong>Bukti Pembayaran:</strong> <a href="' + escapeHtml_(info.paymentProofUrl) + '">' + escapeHtml_(info.paymentProofUrl) + '</a></div>' +
        '</div>' +
        '<div style="margin-top:18px;">' +
          '<a href="' + escapeHtml_(ssUrl) + '" style="display:inline-block;background:#1c1c1c;color:#ffffff;text-decoration:none;padding:10px 18px;border-radius:8px;font-weight:bold;font-size:13px;">Buka Spreadsheet Portal</a>' +
        '</div>' +
      '</div>' +
    '</div>';

  try {
    MailApp.sendEmail({
      to: recipient,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody
    });
    return 'SENT';
  } catch (err) {
    return 'ERROR: ' + err.message;
  }
}

function sendInvoiceReceiptToClient_(settings, project, inv) {
  if (!project || !project.client_email || project.client_email.indexOf('@') < 1) {
    return 'NO_CLIENT_EMAIL';
  }
  const agency = String(settings.AGENCY_NAME || 'AryaStore Studio');
  const statusLabel = inv.status === 'PAID'
    ? 'LUNAS (PAID)'
    : (inv.status === 'UNPAID' ? 'TAGIHAN TERBIT (UNPAID)' : inv.status);
  const subject = '[' + agency + '] Pembaruan Invoice ' + inv.invoice_no + ': ' + statusLabel;
  const bank = inv.payment_info || {};
  const formattedTotal = formatIdr_(inv.grand_total);
  const isPayable = inv.status === 'UNPAID' || inv.status === 'OVERDUE';

  const plainBody =
    'Halo ' + (project.client_name || 'Klien') + ',\n\n' +
    'Status tagihan Anda telah diperbarui:\n' +
    'No. Invoice : ' + inv.invoice_no + '\n' +
    'Judul       : ' + inv.title + '\n' +
    'Total       : ' + formattedTotal + '\n' +
    'Status      : ' + statusLabel + '\n' +
    (inv.due_date ? 'Jatuh Tempo : ' + inv.due_date + '\n' : '') +
    (isPayable && bank.bank ? 'Tujuan Bayar: ' + bank.bank + ' / ' + (bank.account_no || '-') + ' a.n. ' + (bank.holder_name || '-') + '\n' : '') +
    (inv.paid_at ? 'Tanggal Lunas: ' + inv.paid_at + ' WIB\n' : '') +
    (inv.admin_note ? 'Catatan     : ' + inv.admin_note + '\n' : '') +
    '\nTerima kasih,\n' + agency;

  const htmlBody =
    '<div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e5e5e5;border-radius:8px;overflow:hidden;">' +
      '<div style="background:#1c1c1c;color:#ffffff;padding:18px 22px;">' +
        '<div style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#a3a3a3;">' + escapeHtml_(agency) + ' : Bukti Tagihan</div>' +
        '<h2 style="margin:6px 0 0;font-size:18px;">Invoice ' + escapeHtml_(inv.invoice_no) + ' : ' + escapeHtml_(statusLabel) + '</h2>' +
      '</div>' +
      '<div style="padding:20px 22px;background:#ffffff;color:#1c1c1c;font-size:14px;line-height:1.6;">' +
        '<p>Halo ' + escapeHtml_(project.client_name || 'Klien') + ', status tagihan Anda untuk proyek <strong>' + escapeHtml_(project.project_id) + '</strong> telah diperbarui.</p>' +
        '<table style="width:100%;border-collapse:collapse;margin-bottom:16px;">' +
          '<tr><td style="padding:6px 0;color:#525252;width:150px;">No. Invoice</td><td><strong>' + escapeHtml_(inv.invoice_no) + '</strong></td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Judul</td><td>' + escapeHtml_(inv.title) + '</td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Total Tagihan</td><td><strong>' + escapeHtml_(formattedTotal) + '</strong></td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Status</td><td><strong>' + escapeHtml_(statusLabel) + '</strong></td></tr>' +
          (inv.due_date ? '<tr><td style="padding:6px 0;color:#525252;">Jatuh Tempo</td><td>' + escapeHtml_(inv.due_date) + '</td></tr>' : '') +
          (inv.paid_at ? '<tr><td style="padding:6px 0;color:#525252;">Tanggal Lunas</td><td>' + escapeHtml_(inv.paid_at) + ' WIB</td></tr>' : '') +
          (inv.admin_note ? '<tr><td style="padding:6px 0;color:#525252;">Catatan</td><td>' + escapeHtml_(inv.admin_note) + '</td></tr>' : '') +
        '</table>' +
        (isPayable && bank.bank
          ? '<div style="background:#f5f5f5;border:1px solid #737373;border-radius:6px;padding:12px 14px;font-size:13px;">' +
              '<strong>Informasi Transfer Pembayaran:</strong><br>' +
              'Bank: ' + escapeHtml_(bank.bank) + '<br>' +
              'No. Rekening: <strong>' + escapeHtml_(bank.account_no || '-') + '</strong><br>' +
              'Atas Nama: ' + escapeHtml_(bank.holder_name || '-') +
              (bank.qris_url ? '<br>QRIS: <a href="' + escapeHtml_(bank.qris_url) + '">' + escapeHtml_(bank.qris_url) + '</a>' : '') +
            '</div>'
          : '') +
      '</div>' +
    '</div>';

  try {
    MailApp.sendEmail({
      to: project.client_email,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody
    });
    return 'SENT';
  } catch (err) {
    return 'ERROR: ' + err.message;
  }
}

function sendPageReviewEmail_(settings, project, pageKey, reviewStatus, reviewNote, reviewedAt) {
  if (!project || !project.client_email || project.client_email.indexOf('@') < 1) {
    return 'NO_CLIENT_EMAIL';
  }
  const agency = String(settings.AGENCY_NAME || 'AryaStore Studio');
  const pageTitle = String(PAGE_LABELS[pageKey] || pageKey);
  const statusLabel = reviewStatus === 'APPROVED'
    ? 'Disetujui Pengembang'
    : (reviewStatus === 'REVISION_NEEDED' ? 'Perlu Revisi' : 'Menunggu Review');
  const subject = '[' + agency + '] Review Dokumen "' + pageTitle + '": ' + statusLabel;

  const plainBody =
    'Halo ' + (project.client_name || 'Klien') + ',\n\n' +
    'Pengembang telah memperbarui status review dokumen Anda:\n' +
    'Proyek   : ' + project.project_id + '\n' +
    'Dokumen  : ' + pageTitle + '\n' +
    'Status   : ' + statusLabel + '\n' +
    'Waktu    : ' + reviewedAt + ' WIB\n' +
    (reviewNote ? 'Catatan  : ' + reviewNote + '\n' : '') +
    '\nSilakan buka Portal Klien untuk melihat detailnya.\n\nSalam,\n' + agency;

  const htmlBody =
    '<div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e5e5e5;border-radius:8px;overflow:hidden;">' +
      '<div style="background:#1c1c1c;color:#ffffff;padding:18px 22px;">' +
        '<div style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#a3a3a3;">' + escapeHtml_(agency) + ' : Status Review</div>' +
        '<h2 style="margin:6px 0 0;font-size:18px;">' + escapeHtml_(pageTitle) + ' : ' + escapeHtml_(statusLabel) + '</h2>' +
      '</div>' +
      '<div style="padding:20px 22px;background:#ffffff;color:#1c1c1c;font-size:14px;line-height:1.6;">' +
        '<p>Halo ' + escapeHtml_(project.client_name || 'Klien') + ', status review untuk proyek <strong>' + escapeHtml_(project.project_id) + '</strong> telah diperbarui.</p>' +
        '<table style="width:100%;border-collapse:collapse;margin-bottom:16px;">' +
          '<tr><td style="padding:6px 0;color:#525252;width:150px;">Dokumen</td><td><strong>' + escapeHtml_(pageTitle) + '</strong></td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Status Review</td><td><strong>' + escapeHtml_(statusLabel) + '</strong></td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Waktu (WIB)</td><td>' + escapeHtml_(reviewedAt) + '</td></tr>' +
        '</table>' +
        (reviewNote
          ? '<div style="background:#f5f5f5;border:1px solid #e5e5e5;border-radius:6px;padding:14px;white-space:pre-wrap;font-size:13px;"><strong>Catatan Pengembang:</strong><br>' + escapeHtml_(reviewNote) + '</div>'
          : '') +
      '</div>' +
    '</div>';

  try {
    MailApp.sendEmail({
      to: project.client_email,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody
    });
    return 'SENT';
  } catch (err) {
    return 'ERROR: ' + err.message;
  }
}

function handleSaveSubmission_(body) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const settings = getSettingsMap_();
    const projectId = normalizeProjectId_(body.projectId || body.project_id);
    const pageKey = String(body.pageKey || body.page_key || '').trim().toLowerCase();
    const mode = String(body.mode || 'SUBMIT').toUpperCase() === 'DRAFT' ? 'DRAFT' : 'SUBMIT';

    if (VALID_PAGES.indexOf(pageKey) === -1) {
      return { ok: false, error: 'Halaman tidak valid.' };
    }

    const project = findProjectRow_(projectId);
    if (!project || !project.is_portal_active) {
      return { ok: false, error: 'Portal proyek tidak ditemukan atau sedang dinonaktifkan.' };
    }
    if (project.access_pin && project.access_pin !== String(body.clientPin || body.client_pin || '').trim()) {
      return { ok: false, error: 'PIN akses klien tidak valid.' };
    }
    if (project.active_pages[pageKey] !== true) {
      return { ok: false, error: 'Halaman ini sedang dinonaktifkan oleh pengembang.' };
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const subSheet = ensureSheet_(ss, PORTAL_SHEETS.SUBMISSIONS, HEADERS_SUBMISSIONS);
    const submissionId = nextSubmissionId_(subSheet);
    const timestamp = nowWib_();
    const payloadObj = Object.assign({}, body.payload || {});
    let payloadJson = JSON.stringify(payloadObj);

    // Offload large base64 signatures to Drive so the payload fits within Google Sheets' 50,000-char cell limit.
    if (
      payloadJson.length > 42000 &&
      typeof payloadObj.signatureDataUrl === 'string' &&
      payloadObj.signatureDataUrl.indexOf('data:image/') === 0
    ) {
      const sigMatch = payloadObj.signatureDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,/);
      const sigMime = sigMatch ? sigMatch[1] : 'image/png';
      const sigExt = sigMime === 'image/jpeg' ? 'jpg' : (sigMime === 'image/webp' ? 'webp' : 'png');
      const sigFolder = getOrCreateProjectDriveFolder_(ss, settings, project, 'signatures');
      const savedSig = saveBase64FileToDrive_(
        sigFolder,
        payloadObj.signatureDataUrl,
        sigMime,
        submissionId + '-' + pageKey + '-signature.' + sigExt
      );
      payloadObj.signatureDataUrl = savedSig.fileUrl;
      payloadJson = JSON.stringify(payloadObj);
    }

    const clientName = String(body.clientName || project.client_name || '').trim();
    const clientEmail = String(body.clientEmail || project.client_email || '').trim();
    const summaryText = String(body.summaryText || '').trim();
    const signatureName = String(body.signatureName || '').trim();

    // Persist submission and latest state before sending notifications so data is never lost if MailApp/Telegram fails.
    subSheet.appendRow([
      submissionId,
      projectId,
      pageKey,
      mode,
      clientName,
      clientEmail,
      summaryText,
      payloadJson,
      signatureName,
      timestamp,
      'PENDING',
      'PENDING',
      'PENDING_REVIEW',
      '',
      ''
    ]);
    const subRowIndex = subSheet.getLastRow();

    upsertLatestState_(projectId, pageKey, mode, payloadJson, timestamp, 'PENDING_REVIEW', '', '');

    if (mode === 'SUBMIT') {
      const projSheet = ensureSheet_(ss, PORTAL_SHEETS.PROJECTS, HEADERS_PROJECTS);
      const nextReviewMap = Object.assign({}, project.review_status || {});
      nextReviewMap[pageKey] = {
        status: 'PENDING_REVIEW',
        note: '',
        reviewed_at: ''
      };
      projSheet.getRange(project.rowIndex, COL_P_PROJECTS.REVIEW_STATUS_JSON + 1)
        .setValue(JSON.stringify(nextReviewMap));
    }

    SpreadsheetApp.flush();

    const notifInfo = {
      submissionId: submissionId,
      projectId: projectId,
      pageKey: pageKey,
      mode: mode,
      clientName: clientName,
      clientEmail: clientEmail,
      summaryText: summaryText,
      signatureName: signatureName,
      timestamp: timestamp
    };

    const emailStatus = sendEmailNotification_(settings, notifInfo);
    const telegramStatus = sendTelegramNotification_(settings, notifInfo);

    subSheet.getRange(subRowIndex, COL_P_SUBMISSIONS.EMAIL_STATUS + 1, 1, 2)
      .setValues([[emailStatus, telegramStatus]]);
    SpreadsheetApp.flush();

    return {
      ok: true,
      submission_id: submissionId,
      mode: mode,
      submitted_at: timestamp,
      email_status: emailStatus,
      telegram_status: telegramStatus,
      review_status: 'PENDING_REVIEW'
    };
  } finally {
    lock.releaseLock();
  }
}

function handleUploadClientAsset_(body) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const settings = getSettingsMap_();
    const projectId = normalizeProjectId_(body.projectId || body.project_id);
    const project = findProjectRow_(projectId);

    if (!project) {
      return { ok: false, error: 'Proyek "' + projectId + '" tidak ditemukan.' };
    }

    const isAdmin = Boolean(body.adminPin && verifyAdminPin_(body.adminPin));
    if (!isAdmin) {
      if (!project.is_portal_active) {
        return { ok: false, error: 'Portal proyek ini sedang dinonaktifkan.' };
      }
      if (project.access_pin && project.access_pin !== String(body.clientPin || body.client_pin || '').trim()) {
        return { ok: false, error: 'PIN akses klien tidak valid.' };
      }
    }

    let rawBase64 = String(body.base64Data || body.base64_data || body.dataUrl || '').trim();
    if (!rawBase64) {
      return { ok: false, error: 'Data file kosong.' };
    }

    let mimeType = String(body.mimeType || body.mime_type || '').trim().toLowerCase();
    const dataPrefix = rawBase64.match(/^data:([^;]+);base64,/i);
    if (dataPrefix && !mimeType) {
      mimeType = dataPrefix[1].toLowerCase();
    }
    if (mimeType === 'image/jpg') mimeType = 'image/jpeg';

    if (ALLOWED_UPLOAD_MIMES.indexOf(mimeType) === -1) {
      return {
        ok: false,
        error: 'Tipe file tidak diizinkan. Gunakan PNG, JPEG, WEBP, SVG, atau PDF.'
      };
    }

    const cleanBase64 = rawBase64.replace(/^data:[^;]+;base64,/i, '');
    const decodedBytes = Utilities.base64Decode(cleanBase64);
    const maxMb = Number(settings.MAX_UPLOAD_MB || 5) || 5;
    const maxBytes = maxMb * 1024 * 1024;
    if (decodedBytes.length > maxBytes) {
      return {
        ok: false,
        error: 'Ukuran file melebihi batas ' + maxMb + ' MB.'
      };
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const assetSheet = ensureSheet_(ss, PORTAL_SHEETS.CLIENT_ASSETS, HEADERS_ASSETS);
    const assetId = nextAssetId_(assetSheet);
    const uploadedAt = nowWib_();
    const category = String(body.category || 'general').trim() || 'general';
    const fileName = String(body.fileName || body.file_name || (assetId + '.bin')).trim();
    const uploadedBy = String(body.uploadedBy || body.uploaded_by || (isAdmin ? 'Developer' : (project.client_name || 'Client'))).trim();

    const folder = getOrCreateProjectDriveFolder_(ss, settings, project, '');
    const saved = saveBase64FileToDrive_(folder, cleanBase64, mimeType, assetId + '-' + fileName);

    assetSheet.appendRow([
      assetId,
      project.project_id,
      category,
      fileName,
      mimeType,
      saved.fileUrl,
      saved.fileId,
      uploadedBy,
      uploadedAt
    ]);
    SpreadsheetApp.flush();

    return {
      ok: true,
      asset_id: assetId,
      file_url: saved.fileUrl,
      view_url: saved.viewUrl,
      drive_file_id: saved.fileId,
      category: category,
      file_name: fileName,
      mime_type: mimeType,
      uploaded_at: uploadedAt
    };
  } finally {
    lock.releaseLock();
  }
}

function handleSubmitInvoicePayment_(body) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const settings = getSettingsMap_();
    const projectId = normalizeProjectId_(body.projectId || body.project_id);
    const invoiceNo = String(body.invoiceNo || body.invoice_no || '').trim().toUpperCase();
    const paymentProofUrl = String(body.paymentProofUrl || body.payment_proof_url || '').trim();
    const clientNote = String(body.clientNote || body.client_note || '').trim();

    if (!invoiceNo) {
      return { ok: false, error: 'Nomor invoice wajib diisi.' };
    }
    if (!paymentProofUrl) {
      return { ok: false, error: 'Bukti pembayaran wajib dilampirkan.' };
    }

    const project = findProjectRow_(projectId);
    if (!project || !project.is_portal_active) {
      return { ok: false, error: 'Portal proyek tidak ditemukan atau sedang dinonaktifkan.' };
    }
    if (project.access_pin && project.access_pin !== String(body.clientPin || body.client_pin || '').trim()) {
      return { ok: false, error: 'PIN akses klien tidak valid.' };
    }
    if (project.active_pages.invoice !== true) {
      return { ok: false, error: 'Halaman invoice sedang dinonaktifkan oleh pengembang.' };
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const invSheet = ensureSheet_(ss, PORTAL_SHEETS.INVOICES, HEADERS_INVOICES);
    const rows = invSheet.getDataRange().getDisplayValues();
    let targetRow = -1;
    let invTitle = '';
    let grandTotal = 0;

    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      if (
        String(r[COL_P_INVOICES.INVOICE_NO] || '').trim().toUpperCase() === invoiceNo &&
        normalizeProjectId_(r[COL_P_INVOICES.PROJECT_ID]) === project.project_id
      ) {
        const status = String(r[COL_P_INVOICES.STATUS] || '').trim().toUpperCase();
        if (status === 'DRAFT' || status === 'PAID') {
          return { ok: false, error: 'Invoice dengan status ' + status + ' tidak dapat dikonfirmasi lagi.' };
        }
        targetRow = i + 1;
        invTitle = String(r[COL_P_INVOICES.TITLE] || '');
        grandTotal = Number(r[COL_P_INVOICES.GRAND_TOTAL] || 0) || 0;
        break;
      }
    }

    if (targetRow === -1) {
      return { ok: false, error: 'Invoice "' + invoiceNo + '" tidak ditemukan untuk proyek ini.' };
    }

    const now = nowWib_();
    invSheet.getRange(targetRow, COL_P_INVOICES.STATUS + 1).setValue('VERIFYING');
    invSheet.getRange(targetRow, COL_P_INVOICES.PAYMENT_PROOF_URL + 1).setValue(paymentProofUrl);
    invSheet.getRange(targetRow, COL_P_INVOICES.CLIENT_NOTE + 1).setValue(clientNote);
    invSheet.getRange(targetRow, COL_P_INVOICES.UPDATED_AT + 1).setValue(now);
    SpreadsheetApp.flush();

    const emailStatus = sendInvoicePaymentEmail_(settings, {
      invoiceNo: invoiceNo,
      title: invTitle,
      projectId: project.project_id,
      clientName: project.client_name,
      grandTotal: grandTotal,
      paymentProofUrl: paymentProofUrl,
      clientNote: clientNote,
      timestamp: now
    });

    const telegramStatus = sendTelegramNotification_(settings, {
      submissionId: invoiceNo,
      projectId: project.project_id,
      pageKey: 'invoice',
      mode: 'SUBMIT',
      clientName: project.client_name,
      summaryText: 'Konfirmasi pembayaran invoice ' + invoiceNo + ' (' + formatIdr_(grandTotal) + ')\nBukti: ' + paymentProofUrl + (clientNote ? '\nCatatan: ' + clientNote : ''),
      timestamp: now
    });

    return {
      ok: true,
      invoice_no: invoiceNo,
      status: 'VERIFYING',
      updated_at: now,
      email_status: emailStatus,
      telegram_status: telegramStatus
    };
  } finally {
    lock.releaseLock();
  }
}

function verifyAdminPin_(adminPin) {
  const settings = getSettingsMap_();
  const expected = String(settings.ADMIN_PIN || '202699').trim();
  return String(adminPin || '').trim() === expected;
}

function handleAdminOverview_(adminPin) {
  if (!verifyAdminPin_(adminPin)) {
    return { ok: false, error: 'PIN Admin tidak valid.' };
  }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const settings = getSettingsMap_();

  const projectsSheet = ss.getSheetByName(PORTAL_SHEETS.PROJECTS);
  const subSheet = ss.getSheetByName(PORTAL_SHEETS.SUBMISSIONS);
  const projectsRows = projectsSheet ? projectsSheet.getDataRange().getDisplayValues() : [];
  const subRows = subSheet ? subSheet.getDataRange().getDisplayValues() : [];

  const projects = [];
  for (let i = 1; i < projectsRows.length; i++) {
    const r = projectsRows[i];
    if (!r[COL_P_PROJECTS.PROJECT_ID]) continue;
    const rawMilestones = String(r[COL_P_PROJECTS.MILESTONES_JSON] || '').trim();
    projects.push({
      project_id: normalizeProjectId_(r[COL_P_PROJECTS.PROJECT_ID]),
      client_name: String(r[COL_P_PROJECTS.CLIENT_NAME] || ''),
      client_email: String(r[COL_P_PROJECTS.CLIENT_EMAIL] || ''),
      access_pin: String(r[COL_P_PROJECTS.ACCESS_PIN] || ''),
      is_portal_active: String(r[COL_P_PROJECTS.IS_PORTAL_ACTIVE] || 'TRUE').toUpperCase() === 'TRUE',
      active_pages: normalizeActivePages_(r[COL_P_PROJECTS.ACTIVE_PAGES_JSON]),
      commercial: parseJsonSafe_(r[COL_P_PROJECTS.COMMERCIAL_JSON], {}),
      created_at: String(r[COL_P_PROJECTS.CREATED_AT] || ''),
      updated_at: String(r[COL_P_PROJECTS.UPDATED_AT] || ''),
      milestones: rawMilestones ? parseJsonSafe_(rawMilestones, defaultMilestones_()) : defaultMilestones_(),
      review_status: parseJsonSafe_(r[COL_P_PROJECTS.REVIEW_STATUS_JSON], {}),
      drive_folder_id: String(r[COL_P_PROJECTS.DRIVE_FOLDER_ID] || '')
    });
  }

  const submissions = [];
  const start = Math.max(1, subRows.length - 80);
  for (let i = subRows.length - 1; i >= start; i--) {
    const r = subRows[i];
    if (!r[COL_P_SUBMISSIONS.SUBMISSION_ID]) continue;
    submissions.push({
      submission_id: String(r[COL_P_SUBMISSIONS.SUBMISSION_ID] || ''),
      project_id: normalizeProjectId_(r[COL_P_SUBMISSIONS.PROJECT_ID]),
      page_key: String(r[COL_P_SUBMISSIONS.PAGE_KEY] || ''),
      mode: String(r[COL_P_SUBMISSIONS.MODE] || ''),
      client_name: String(r[COL_P_SUBMISSIONS.CLIENT_NAME] || ''),
      client_email: String(r[COL_P_SUBMISSIONS.CLIENT_EMAIL] || ''),
      summary_text: String(r[COL_P_SUBMISSIONS.SUMMARY_TEXT] || ''),
      signature_name: String(r[COL_P_SUBMISSIONS.SIGNATURE_NAME] || ''),
      submitted_at: String(r[COL_P_SUBMISSIONS.SUBMITTED_AT] || ''),
      email_status: String(r[COL_P_SUBMISSIONS.EMAIL_STATUS] || ''),
      telegram_status: String(r[COL_P_SUBMISSIONS.TELEGRAM_STATUS] || ''),
      review_status: String(r[COL_P_SUBMISSIONS.REVIEW_STATUS] || 'PENDING_REVIEW'),
      review_note: String(r[COL_P_SUBMISSIONS.REVIEW_NOTE] || ''),
      reviewed_at: String(r[COL_P_SUBMISSIONS.REVIEWED_AT] || '')
    });
  }

  const invoices = getInvoicesForProject_('*', true);
  const assets = getAssetsForProject_('*');
  const developerBankJson = settings.DEVELOPER_BANK_JSON || JSON.stringify(defaultDeveloperBank_());

  return {
    ok: true,
    backend_version: BACKEND_VERSION,
    spreadsheet_url: ss.getUrl(),
    resolved_admin_email: resolveAdminEmail_(settings),
    settings: {
      AGENCY_NAME: settings.AGENCY_NAME || 'AryaStore Studio',
      EMAIL_ENABLED: String(settings.EMAIL_ENABLED || 'TRUE').toUpperCase() === 'TRUE',
      ADMIN_EMAIL: settings.ADMIN_EMAIL || '',
      EMAIL_CLIENT_COPY: String(settings.EMAIL_CLIENT_COPY || 'TRUE').toUpperCase() === 'TRUE',
      EMAIL_ON_DRAFT: String(settings.EMAIL_ON_DRAFT || 'FALSE').toUpperCase() === 'TRUE',
      TELEGRAM_ENABLED: String(settings.TELEGRAM_ENABLED || 'FALSE').toUpperCase() === 'TRUE',
      TELEGRAM_BOT_TOKEN: settings.TELEGRAM_BOT_TOKEN || '',
      TELEGRAM_CHAT_ID: settings.TELEGRAM_CHAT_ID || '',
      TELEGRAM_ON_DRAFT: String(settings.TELEGRAM_ON_DRAFT || 'FALSE').toUpperCase() === 'TRUE',
      PORTAL_DRIVE_FOLDER_NAME: settings.PORTAL_DRIVE_FOLDER_NAME || 'ARYASTORE_CLIENT_ASSETS',
      MAX_UPLOAD_MB: Number(settings.MAX_UPLOAD_MB || 5) || 5,
      DEVELOPER_BANK_JSON: developerBankJson,
      developer_bank: parseJsonSafe_(developerBankJson, defaultDeveloperBank_())
    },
    projects: projects,
    submissions: submissions,
    invoices: invoices,
    assets: assets
  };
}

function handleAdminSaveProject_(body) {
  if (!verifyAdminPin_(body.adminPin)) {
    return { ok: false, error: 'PIN Admin tidak valid.' };
  }
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const p = body.project || {};
    const projectId = normalizeProjectId_(p.project_id);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ensureSheet_(ss, PORTAL_SHEETS.PROJECTS, HEADERS_PROJECTS);
    const existing = findProjectRow_(projectId);
    const now = nowWib_();

    const activePages = {};
    VALID_PAGES.forEach(function (k) {
      if (p.active_pages && Object.prototype.hasOwnProperty.call(p.active_pages, k)) {
        activePages[k] = Boolean(p.active_pages[k]);
      } else if (existing && existing.active_pages) {
        activePages[k] = Boolean(existing.active_pages[k]);
      } else {
        activePages[k] = (k === 'kickoff' || k === 'proposal' || k === 'revisi' || k === 'data' || k === 'invoice');
      }
    });

    // Preserve rightmost metadata columns when omitted in project save payload.
    const milestonesObj = p.milestones !== undefined
      ? p.milestones
      : (existing ? existing.milestones : defaultMilestones_());
    const reviewStatusObj = p.review_status !== undefined
      ? p.review_status
      : (existing ? existing.review_status : {});
    const driveFolderId = p.drive_folder_id !== undefined
      ? String(p.drive_folder_id || '').trim()
      : (existing ? existing.drive_folder_id : '');

    const rowData = [
      projectId,
      String(p.client_name !== undefined ? p.client_name : (existing ? existing.client_name : '')).trim(),
      String(p.client_email !== undefined ? p.client_email : (existing ? existing.client_email : '')).trim(),
      String(p.access_pin !== undefined ? p.access_pin : (existing ? existing.access_pin : '')).trim(),
      p.is_portal_active !== false ? 'TRUE' : 'FALSE',
      JSON.stringify(activePages),
      JSON.stringify(p.commercial !== undefined ? p.commercial : (existing ? existing.commercial : {})),
      existing ? existing.created_at : now,
      now,
      JSON.stringify(milestonesObj),
      JSON.stringify(reviewStatusObj),
      driveFolderId
    ];

    if (existing) {
      sheet.getRange(existing.rowIndex, 1, 1, rowData.length).setValues([rowData]);
    } else {
      sheet.appendRow(rowData);
    }
    SpreadsheetApp.flush();
    return { ok: true, backend_version: BACKEND_VERSION, project_id: projectId, active_pages: activePages, updated_at: now };
  } finally {
    lock.releaseLock();
  }
}

function handleAdminSaveMilestones_(body) {
  if (!verifyAdminPin_(body.adminPin)) {
    return { ok: false, error: 'PIN Admin tidak valid.' };
  }
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const projectId = normalizeProjectId_(body.projectId || body.project_id);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ensureSheet_(ss, PORTAL_SHEETS.PROJECTS, HEADERS_PROJECTS);
    const existing = findProjectRow_(projectId);
    if (!existing) {
      return { ok: false, error: 'Proyek "' + projectId + '" tidak ditemukan.' };
    }
    const milestones = body.milestones !== undefined ? body.milestones : defaultMilestones_();
    const now = nowWib_();
    sheet.getRange(existing.rowIndex, COL_P_PROJECTS.UPDATED_AT + 1).setValue(now);
    sheet.getRange(existing.rowIndex, COL_P_PROJECTS.MILESTONES_JSON + 1).setValue(JSON.stringify(milestones));
    SpreadsheetApp.flush();
    return { ok: true, project_id: projectId, milestones: milestones, updated_at: now };
  } finally {
    lock.releaseLock();
  }
}

function handleAdminSaveInvoice_(body) {
  if (!verifyAdminPin_(body.adminPin)) {
    return { ok: false, error: 'PIN Admin tidak valid.' };
  }
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const settings = getSettingsMap_();
    const inv = body.invoice || body;
    const projectId = normalizeProjectId_(inv.project_id || inv.projectId);
    const project = findProjectRow_(projectId);
    if (!project) {
      return { ok: false, error: 'Proyek "' + projectId + '" tidak ditemukan.' };
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ensureSheet_(ss, PORTAL_SHEETS.INVOICES, HEADERS_INVOICES);
    const rows = sheet.getDataRange().getDisplayValues();
    const requestedNo = String(inv.invoice_no || inv.invoiceNo || '').trim().toUpperCase();

    let existingRowIndex = -1;
    let existingRow = null;
    if (requestedNo) {
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][COL_P_INVOICES.INVOICE_NO] || '').trim().toUpperCase() === requestedNo) {
          existingRowIndex = i + 1;
          existingRow = rows[i];
          break;
        }
      }
    }

    const items = Array.isArray(inv.items)
      ? inv.items
      : parseJsonSafe_(inv.items_json, []);
    let subtotal = 0;
    if (items.length > 0) {
      items.forEach(function (item) {
        const qty = Math.max(0, Number(item.qty !== undefined ? item.qty : 1) || 0);
        const unitPrice = Math.max(0, Number(item.unit_price !== undefined ? item.unit_price : (item.price || 0)) || 0);
        subtotal += qty * unitPrice;
      });
    } else if (inv.subtotal !== undefined) {
      subtotal = Math.max(0, Number(inv.subtotal || 0) || 0);
    }
    subtotal = Math.round(subtotal * 100) / 100;

    const discount = Math.max(0, Number(inv.discount || 0) || 0);
    const taxPct = Math.max(0, Number(inv.tax_pct !== undefined ? inv.tax_pct : (inv.taxPct || 0)) || 0);
    const grandTotal = Math.round(Math.max(0, subtotal - discount) * (1 + taxPct / 100));

    let status = String(inv.status || (existingRow ? existingRow[COL_P_INVOICES.STATUS] : 'UNPAID')).trim().toUpperCase();
    if (VALID_INVOICE_STATUSES.indexOf(status) === -1) {
      status = 'UNPAID';
    }

    const now = nowWib_();
    const invoiceNo = existingRow ? String(existingRow[COL_P_INVOICES.INVOICE_NO]) : (requestedNo || nextInvoiceNo_(sheet));
    const createdAt = existingRow ? String(existingRow[COL_P_INVOICES.CREATED_AT] || now) : now;
    const existingPaidAt = existingRow ? String(existingRow[COL_P_INVOICES.PAID_AT] || '') : '';
    let paidAt = '';
    if (status === 'PAID') {
      paidAt = String(inv.paid_at || existingPaidAt || now);
    }

    const paymentInfo = inv.payment_info !== undefined
      ? inv.payment_info
      : (existingRow ? parseJsonSafe_(existingRow[COL_P_INVOICES.PAYMENT_INFO_JSON], defaultDeveloperBank_()) : parseJsonSafe_(settings.DEVELOPER_BANK_JSON, defaultDeveloperBank_()));

    const paymentProofUrl = inv.payment_proof_url !== undefined
      ? String(inv.payment_proof_url || '').trim()
      : (existingRow ? String(existingRow[COL_P_INVOICES.PAYMENT_PROOF_URL] || '') : '');
    const clientNote = inv.client_note !== undefined
      ? String(inv.client_note || '').trim()
      : (existingRow ? String(existingRow[COL_P_INVOICES.CLIENT_NOTE] || '') : '');
    const adminNote = inv.admin_note !== undefined
      ? String(inv.admin_note || '').trim()
      : (existingRow ? String(existingRow[COL_P_INVOICES.ADMIN_NOTE] || '') : '');

    const rowData = [
      invoiceNo,
      project.project_id,
      String(inv.title || (existingRow ? existingRow[COL_P_INVOICES.TITLE] : 'Tagihan Proyek')).trim(),
      String(inv.issue_date || (existingRow ? existingRow[COL_P_INVOICES.ISSUE_DATE] : now.slice(0, 10))).trim(),
      String(inv.due_date || (existingRow ? existingRow[COL_P_INVOICES.DUE_DATE] : '')).trim(),
      JSON.stringify(items),
      subtotal,
      discount,
      taxPct,
      grandTotal,
      JSON.stringify(paymentInfo),
      status,
      paymentProofUrl,
      clientNote,
      adminNote,
      paidAt,
      createdAt,
      now
    ];

    if (existingRowIndex > 0) {
      sheet.getRange(existingRowIndex, 1, 1, rowData.length).setValues([rowData]);
    } else {
      sheet.appendRow(rowData);
    }
    SpreadsheetApp.flush();

    let emailStatus = 'SKIPPED';
    if (body.notifyClient === true || inv.notifyClient === true) {
      emailStatus = sendInvoiceReceiptToClient_(settings, project, {
        invoice_no: invoiceNo,
        title: rowData[COL_P_INVOICES.TITLE],
        due_date: rowData[COL_P_INVOICES.DUE_DATE],
        grand_total: grandTotal,
        status: status,
        paid_at: paidAt,
        admin_note: adminNote,
        payment_info: paymentInfo
      });
    }

    return {
      ok: true,
      invoice_no: invoiceNo,
      status: status,
      subtotal: subtotal,
      grand_total: grandTotal,
      paid_at: paidAt,
      updated_at: now,
      email_status: emailStatus
    };
  } finally {
    lock.releaseLock();
  }
}

function handleAdminDeleteInvoice_(body) {
  if (!verifyAdminPin_(body.adminPin)) {
    return { ok: false, error: 'PIN Admin tidak valid.' };
  }
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const invoiceNo = String(body.invoiceNo || body.invoice_no || '').trim().toUpperCase();
    if (!invoiceNo) {
      return { ok: false, error: 'Nomor invoice wajib diisi.' };
    }
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(PORTAL_SHEETS.INVOICES);
    if (!sheet) {
      return { ok: false, error: 'Sheet Invoices belum tersedia.' };
    }
    const rows = sheet.getDataRange().getDisplayValues();
    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][COL_P_INVOICES.INVOICE_NO] || '').trim().toUpperCase() === invoiceNo) {
        sheet.deleteRow(i + 1);
        SpreadsheetApp.flush();
        return { ok: true, invoice_no: invoiceNo };
      }
    }
    return { ok: false, error: 'Invoice "' + invoiceNo + '" tidak ditemukan.' };
  } finally {
    lock.releaseLock();
  }
}

function handleAdminGetSubmissionDetail_(body) {
  if (!verifyAdminPin_(body.adminPin)) {
    return { ok: false, error: 'PIN Admin tidak valid.' };
  }
  const submissionId = String(body.submissionId || body.submission_id || '').trim();
  if (!submissionId) {
    return { ok: false, error: 'ID kiriman wajib diisi.' };
  }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(PORTAL_SHEETS.SUBMISSIONS);
  if (!sheet) {
    return { ok: false, error: 'Sheet Submissions belum tersedia.' };
  }
  const rows = sheet.getDataRange().getDisplayValues();
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (String(r[COL_P_SUBMISSIONS.SUBMISSION_ID] || '').trim() === submissionId) {
      const projectId = normalizeProjectId_(r[COL_P_SUBMISSIONS.PROJECT_ID]);
      const payloadRaw = String(r[COL_P_SUBMISSIONS.PAYLOAD_JSON] || '{}');
      return {
        ok: true,
        submission: {
          submission_id: String(r[COL_P_SUBMISSIONS.SUBMISSION_ID] || ''),
          project_id: projectId,
          page_key: String(r[COL_P_SUBMISSIONS.PAGE_KEY] || ''),
          mode: String(r[COL_P_SUBMISSIONS.MODE] || ''),
          client_name: String(r[COL_P_SUBMISSIONS.CLIENT_NAME] || ''),
          client_email: String(r[COL_P_SUBMISSIONS.CLIENT_EMAIL] || ''),
          summary_text: String(r[COL_P_SUBMISSIONS.SUMMARY_TEXT] || ''),
          payload_json: payloadRaw,
          payload: parseJsonSafe_(payloadRaw, {}),
          signature_name: String(r[COL_P_SUBMISSIONS.SIGNATURE_NAME] || ''),
          submitted_at: String(r[COL_P_SUBMISSIONS.SUBMITTED_AT] || ''),
          email_status: String(r[COL_P_SUBMISSIONS.EMAIL_STATUS] || ''),
          telegram_status: String(r[COL_P_SUBMISSIONS.TELEGRAM_STATUS] || ''),
          review_status: String(r[COL_P_SUBMISSIONS.REVIEW_STATUS] || 'PENDING_REVIEW'),
          review_note: String(r[COL_P_SUBMISSIONS.REVIEW_NOTE] || ''),
          reviewed_at: String(r[COL_P_SUBMISSIONS.REVIEWED_AT] || '')
        },
        assets: getAssetsForProject_(projectId)
      };
    }
  }
  return { ok: false, error: 'Kiriman "' + submissionId + '" tidak ditemukan.' };
}

function handleAdminSetPageReview_(body) {
  if (!verifyAdminPin_(body.adminPin)) {
    return { ok: false, error: 'PIN Admin tidak valid.' };
  }
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const settings = getSettingsMap_();
    const projectId = normalizeProjectId_(body.projectId || body.project_id);
    const pageKey = String(body.pageKey || body.page_key || '').trim().toLowerCase();
    const reviewStatus = String(body.reviewStatus || body.review_status || 'PENDING_REVIEW').trim().toUpperCase();
    const reviewNote = String(body.reviewNote || body.review_note || '').trim();
    const submissionId = String(body.submissionId || body.submission_id || '').trim();

    if (VALID_PAGES.indexOf(pageKey) === -1) {
      return { ok: false, error: 'Halaman tidak valid.' };
    }
    if (VALID_REVIEW_STATUSES.indexOf(reviewStatus) === -1) {
      return { ok: false, error: 'Status review tidak valid.' };
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const projSheet = ensureSheet_(ss, PORTAL_SHEETS.PROJECTS, HEADERS_PROJECTS);
    const project = findProjectRow_(projectId);
    if (!project) {
      return { ok: false, error: 'Proyek "' + projectId + '" tidak ditemukan.' };
    }

    const now = nowWib_();
    const nextReviewMap = Object.assign({}, project.review_status || {});
    nextReviewMap[pageKey] = {
      status: reviewStatus,
      note: reviewNote,
      reviewed_at: now
    };
    projSheet.getRange(project.rowIndex, COL_P_PROJECTS.UPDATED_AT + 1).setValue(now);
    projSheet.getRange(project.rowIndex, COL_P_PROJECTS.REVIEW_STATUS_JSON + 1)
      .setValue(JSON.stringify(nextReviewMap));

    const latestSheet = ensureSheet_(ss, PORTAL_SHEETS.LATEST_STATE, HEADERS_LATEST);
    const latestRows = latestSheet.getDataRange().getDisplayValues();
    const stateKey = project.project_id + '::' + pageKey;
    for (let i = 1; i < latestRows.length; i++) {
      if (String(latestRows[i][COL_P_LATEST.STATE_KEY] || '') === stateKey) {
        latestSheet.getRange(i + 1, COL_P_LATEST.REVIEW_STATUS + 1, 1, 3)
          .setValues([[reviewStatus, reviewNote, now]]);
        break;
      }
    }

    const subSheet = ensureSheet_(ss, PORTAL_SHEETS.SUBMISSIONS, HEADERS_SUBMISSIONS);
    const subRows = subSheet.getDataRange().getDisplayValues();
    let matchedSubRow = -1;
    for (let i = subRows.length - 1; i >= 1; i--) {
      const r = subRows[i];
      if (submissionId) {
        if (String(r[COL_P_SUBMISSIONS.SUBMISSION_ID] || '').trim() === submissionId) {
          matchedSubRow = i + 1;
          break;
        }
      } else if (
        normalizeProjectId_(r[COL_P_SUBMISSIONS.PROJECT_ID]) === project.project_id &&
        String(r[COL_P_SUBMISSIONS.PAGE_KEY] || '').trim().toLowerCase() === pageKey
      ) {
        matchedSubRow = i + 1;
        break;
      }
    }
    if (matchedSubRow > 0) {
      subSheet.getRange(matchedSubRow, COL_P_SUBMISSIONS.REVIEW_STATUS + 1, 1, 3)
        .setValues([[reviewStatus, reviewNote, now]]);
    }

    SpreadsheetApp.flush();

    let emailStatus = 'SKIPPED';
    if (body.notifyClient === true || body.notify_client === true) {
      emailStatus = sendPageReviewEmail_(settings, project, pageKey, reviewStatus, reviewNote, now);
    }

    return {
      ok: true,
      project_id: project.project_id,
      page_key: pageKey,
      review_status: reviewStatus,
      review_note: reviewNote,
      reviewed_at: now,
      email_status: emailStatus
    };
  } finally {
    lock.releaseLock();
  }
}

function handleAdminSaveSettings_(body) {
  if (!verifyAdminPin_(body.adminPin)) {
    return { ok: false, error: 'PIN Admin tidak valid.' };
  }
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const s = body.settings || {};
    if (s.NEW_ADMIN_PIN && String(s.NEW_ADMIN_PIN).trim().length >= 4) {
      setSettingValue_('ADMIN_PIN', String(s.NEW_ADMIN_PIN).trim());
    }
    if (s.AGENCY_NAME !== undefined) setSettingValue_('AGENCY_NAME', s.AGENCY_NAME);
    if (s.EMAIL_ENABLED !== undefined) setSettingValue_('EMAIL_ENABLED', s.EMAIL_ENABLED ? 'TRUE' : 'FALSE');
    if (s.ADMIN_EMAIL !== undefined) setSettingValue_('ADMIN_EMAIL', String(s.ADMIN_EMAIL).trim());
    if (s.EMAIL_CLIENT_COPY !== undefined) setSettingValue_('EMAIL_CLIENT_COPY', s.EMAIL_CLIENT_COPY ? 'TRUE' : 'FALSE');
    if (s.EMAIL_ON_DRAFT !== undefined) setSettingValue_('EMAIL_ON_DRAFT', s.EMAIL_ON_DRAFT ? 'TRUE' : 'FALSE');
    if (s.TELEGRAM_ENABLED !== undefined) setSettingValue_('TELEGRAM_ENABLED', s.TELEGRAM_ENABLED ? 'TRUE' : 'FALSE');
    if (s.TELEGRAM_BOT_TOKEN !== undefined) setSettingValue_('TELEGRAM_BOT_TOKEN', String(s.TELEGRAM_BOT_TOKEN).trim());
    if (s.TELEGRAM_CHAT_ID !== undefined) setSettingValue_('TELEGRAM_CHAT_ID', String(s.TELEGRAM_CHAT_ID).trim());
    if (s.TELEGRAM_ON_DRAFT !== undefined) setSettingValue_('TELEGRAM_ON_DRAFT', s.TELEGRAM_ON_DRAFT ? 'TRUE' : 'FALSE');
    if (s.PORTAL_DRIVE_FOLDER_NAME !== undefined) {
      const folderName = String(s.PORTAL_DRIVE_FOLDER_NAME || '').trim() || 'ARYASTORE_CLIENT_ASSETS';
      setSettingValue_('PORTAL_DRIVE_FOLDER_NAME', folderName, 'Nama folder Google Drive untuk aset dan bukti bayar klien');
    }
    if (s.MAX_UPLOAD_MB !== undefined) {
      const maxMb = Math.min(25, Math.max(1, Number(s.MAX_UPLOAD_MB) || 5));
      setSettingValue_('MAX_UPLOAD_MB', String(maxMb), 'Batas ukuran maksimum file unggahan klien (dalam MB)');
    }
    if (s.DEVELOPER_BANK_JSON !== undefined) {
      const bankJsonStr = typeof s.DEVELOPER_BANK_JSON === 'string'
        ? s.DEVELOPER_BANK_JSON
        : JSON.stringify(s.DEVELOPER_BANK_JSON || defaultDeveloperBank_());
      setSettingValue_('DEVELOPER_BANK_JSON', bankJsonStr, 'Rekening tujuan pembayaran & QRIS pengembang untuk invoice');
    } else if (s.developer_bank !== undefined) {
      setSettingValue_('DEVELOPER_BANK_JSON', JSON.stringify(s.developer_bank || defaultDeveloperBank_()), 'Rekening tujuan pembayaran & QRIS pengembang untuk invoice');
    }
    SpreadsheetApp.flush();
    return { ok: true, message: 'Pengaturan portal, Drive, bank, dan notifikasi berhasil disimpan.' };
  } finally {
    lock.releaseLock();
  }
}

function handleAdminTestNotification_(body) {
  if (!verifyAdminPin_(body.adminPin)) {
    return { ok: false, error: 'PIN Admin tidak valid.' };
  }
  const settings = getSettingsMap_();
  const channel = String(body.channel || 'email').toLowerCase();
  const testInfo = {
    submissionId: 'TEST-' + Utilities.formatDate(new Date(), 'Asia/Jakarta', 'HHmmss'),
    projectId: 'TEST',
    pageKey: 'proposal',
    mode: 'SUBMIT',
    clientName: 'Uji Koneksi Portal',
    clientEmail: '',
    summaryText: 'Ini adalah pesan uji koneksi real-time dari Portal Klien AryaStore v3.2.',
    signatureName: 'Developer Test',
    timestamp: nowWib_()
  };

  if (channel === 'telegram') {
    const tempSettings = Object.assign({}, settings, { TELEGRAM_ENABLED: 'TRUE' });
    const status = sendTelegramNotification_(tempSettings, testInfo);
    return { ok: status === 'SENT', status: status };
  }
  const tempSettings = Object.assign({}, settings, { EMAIL_ENABLED: 'TRUE' });
  const status = sendEmailNotification_(tempSettings, testInfo);
  return { ok: status === 'SENT', status: status, target: resolveAdminEmail_(tempSettings) };
}

function doGet(e) {
  try {
    const params = (e && e.parameter) ? e.parameter : {};
    const action = String(params.action || 'getPortalState');
    if (action === 'ping') {
      return jsonOut_({ ok: true, backend_version: BACKEND_VERSION, service: 'AryaStore Client Portal Backend', version: BACKEND_VERSION, time: nowWib_() });
    }
    if (action === 'getPortalState') {
      return jsonOut_(handleGetPortalState_(params));
    }
    return jsonOut_({ ok: false, error: 'Action GET tidak dikenal.' });
  } catch (err) {
    return jsonOut_({ ok: false, error: err.message });
  }
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const body = JSON.parse(raw);
    const action = String(body.action || '');

    if (action === 'saveSubmission') {
      return jsonOut_(handleSaveSubmission_(body));
    }
    if (action === 'uploadClientAsset') {
      return jsonOut_(handleUploadClientAsset_(body));
    }
    if (action === 'submitInvoicePayment') {
      return jsonOut_(handleSubmitInvoicePayment_(body));
    }
    if (action === 'adminGetOverview') {
      return jsonOut_(handleAdminOverview_(body.adminPin));
    }
    if (action === 'adminSaveProject') {
      return jsonOut_(handleAdminSaveProject_(body));
    }
    if (action === 'adminSaveMilestones') {
      return jsonOut_(handleAdminSaveMilestones_(body));
    }
    if (action === 'adminSaveInvoice') {
      return jsonOut_(handleAdminSaveInvoice_(body));
    }
    if (action === 'adminDeleteInvoice') {
      return jsonOut_(handleAdminDeleteInvoice_(body));
    }
    if (action === 'adminGetSubmissionDetail') {
      return jsonOut_(handleAdminGetSubmissionDetail_(body));
    }
    if (action === 'adminSetPageReview') {
      return jsonOut_(handleAdminSetPageReview_(body));
    }
    if (action === 'adminSaveSettings') {
      return jsonOut_(handleAdminSaveSettings_(body));
    }
    if (action === 'adminTestNotification') {
      return jsonOut_(handleAdminTestNotification_(body));
    }
    return jsonOut_({ ok: false, error: 'Action POST tidak dikenal.' });
  } catch (err) {
    return jsonOut_({ ok: false, error: err.message });
  }
}
