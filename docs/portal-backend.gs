/**
 * ============================================================================
 * ARYASTORE AGENCY CLIENT PORTAL : GOOGLE APPS SCRIPT BACKEND (portal-backend.gs)
 * ============================================================================
 * Arsitektur: Serverless Google Apps Script + Google Sheets (Standalone Portal Hub)
 * Fitur:
 * 1. Manajemen Proyek Klien & Kontrol Aktif/Nonaktif per Halaman (Privacy Guard)
 * 2. Penyimpanan Real-Time Draf & Submit Final untuk 5 Dokumen:
 *    - proposal (Proposal, SOW & Tanda Tangan Digital)
 *    - revisi   (Form Tambah, Kurang & Revisi Fitur)
 *    - data     (Form Isian Data Website Klien)
 *    - uat      (Checklist QA, Design Sign-Off & UAT)
 *    - bast     (BAST Serah Terima Akses & SLA)
 * 3. Notifikasi Email Real-Time (Aktif Default via MailApp)
 * 4. Integrasi Notifikasi Telegram Bot (Siap Diaktifkan Pasca-Presentasi)
 *
 * CARA DEPLOY CEPAT (5 MENIT):
 * 1. Buka https://sheets.new untuk membuat Google Spreadsheet baru (khusus Agency Portal Anda).
 * 2. Klik menu Ekstensi -> Apps Script.
 * 3. Hapus isi default, tempel seluruh kode file ini, lalu Simpan (Ctrl+S).
 * 4. Pilih fungsi `setupPortalDatabase` di toolbar atas lalu klik Run (beri izin akses).
 * 5. Klik Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Salin URL Web App (/exec) ke portal-klien.html atau lewat Panel Admin Portal.
 * ============================================================================
 */

const PORTAL_SHEETS = {
  SETTINGS: 'Settings',
  PROJECTS: 'Projects',
  SUBMISSIONS: 'Submissions',
  LATEST_STATE: 'LatestState'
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
  UPDATED_AT: 8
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
  TELEGRAM_STATUS: 11
};

const COL_P_LATEST = {
  STATE_KEY: 0,
  PROJECT_ID: 1,
  PAGE_KEY: 2,
  MODE: 3,
  PAYLOAD_JSON: 4,
  UPDATED_AT: 5
};

const VALID_PAGES = ['proposal', 'revisi', 'data', 'uat', 'bast'];

const PAGE_LABELS = {
  proposal: 'Proposal & SOW',
  revisi: 'Form Tambah, Kurang & Revisi Fitur',
  data: 'Form Isian Data Website Klien',
  uat: 'QA, Design Sign-Off & UAT',
  bast: 'BAST Serah Terima & SLA'
};

function onOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu('Portal Klien')
      .addItem('Inisialisasi Database Portal', 'setupPortalDatabase')
      .addToUi();
  } catch (e) {
    // Abaikan jika dijalankan di luar konteks UI Spreadsheet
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

function ensureSheet_(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0 && headers && headers.length) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/**
 * Inisialisasi 4 tab database Portal Klien secara aman (idempoten, tidak menimpa data lama).
 */
function setupPortalDatabase() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const settingsSheet = ensureSheet_(ss, PORTAL_SHEETS.SETTINGS, ['key', 'value', 'description']);
  const projectsSheet = ensureSheet_(ss, PORTAL_SHEETS.PROJECTS, [
    'project_id', 'client_name', 'client_email', 'access_pin',
    'is_portal_active', 'active_pages_json', 'commercial_json',
    'created_at', 'updated_at'
  ]);
  ensureSheet_(ss, PORTAL_SHEETS.SUBMISSIONS, [
    'submission_id', 'project_id', 'page_key', 'mode',
    'client_name', 'client_email', 'summary_text', 'payload_json',
    'signature_name', 'submitted_at', 'email_status', 'telegram_status'
  ]);
  ensureSheet_(ss, PORTAL_SHEETS.LATEST_STATE, [
    'state_key', 'project_id', 'page_key', 'mode', 'payload_json', 'updated_at'
  ]);

  const ownerEmail = '';
  const defaultSettings = [
    ['ADMIN_PIN', '202699', 'PIN pengelola portal (WAJIB DIGANTI dari default sebelum dibagikan)'],
    ['AGENCY_NAME', 'AryaStore Studio', 'Nama pengembang / studio pada header portal & email'],
    ['EMAIL_ENABLED', 'TRUE', 'Aktifkan notifikasi email otomatis saat klien submit dokumen'],
    ['ADMIN_EMAIL', ownerEmail, 'Email tujuan notifikasi (kosong = otomatis pakai email pemilik Spreadsheet)'],
    ['EMAIL_CLIENT_COPY', 'TRUE', 'Kirim salinan konfirmasi ke email klien jika diisi'],
    ['EMAIL_ON_DRAFT', 'FALSE', 'Kirim email juga saat Simpan Draf (disarankan FALSE agar inbox rapi)'],
    ['TELEGRAM_ENABLED', 'FALSE', 'Aktifkan notifikasi Telegram Bot (set TRUE setelah presentasi)'],
    ['TELEGRAM_BOT_TOKEN', '', 'Token Bot Telegram dari @BotFather'],
    ['TELEGRAM_CHAT_ID', '', 'Chat ID atau Group ID Telegram penerima notifikasi'],
    ['TELEGRAM_ON_DRAFT', 'FALSE', 'Kirim notifikasi Telegram juga saat Simpan Draf']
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
  let hasDefaultProject = false;
  for (let i = 1; i < existingProjects.length; i++) {
    if (String(existingProjects[i][COL_P_PROJECTS.PROJECT_ID] || '').trim() === 'DEFAULT') {
      hasDefaultProject = true;
      break;
    }
  }
  if (!hasDefaultProject) {
    const now = nowWib_();
    projectsSheet.appendRow([
      'DEFAULT',
      'Calon Klien Presentasi',
      '',
      '',
      'TRUE',
      JSON.stringify({ proposal: true, revisi: true, data: true, uat: false, bast: false }),
      JSON.stringify({
        sow_number: 'SOW/ARYA/2026/001',
        developer_name: 'Sigit Adi / AryaStore Studio',
        developer_contact: '6281234567890',
        package_price: 'Rp 7.500.000',
        dp_percent: '50%',
        timeline_note: '7 - 10 Hari Kerja setelah aset onboarding lengkap'
      }),
      now,
      now
    ]);
  }

  SpreadsheetApp.flush();
  return { ok: true, message: 'Database Portal Klien berhasil diinisialisasi.' };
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
  const sheet = ss.getSheetByName(PORTAL_SHEETS.SETTINGS);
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
    if (normalizeProjectId_(rows[i][COL_P_PROJECTS.PROJECT_ID]) === target) {
      return {
        rowIndex: i + 1,
        project_id: target,
        client_name: String(rows[i][COL_P_PROJECTS.CLIENT_NAME] || ''),
        client_email: String(rows[i][COL_P_PROJECTS.CLIENT_EMAIL] || ''),
        access_pin: String(rows[i][COL_P_PROJECTS.ACCESS_PIN] || '').trim(),
        is_portal_active: String(rows[i][COL_P_PROJECTS.IS_PORTAL_ACTIVE] || 'TRUE').toUpperCase() === 'TRUE',
        active_pages: parseJsonSafe_(rows[i][COL_P_PROJECTS.ACTIVE_PAGES_JSON], {
          proposal: true, revisi: true, data: true, uat: true, bast: true
        }),
        commercial: parseJsonSafe_(rows[i][COL_P_PROJECTS.COMMERCIAL_JSON], {}),
        created_at: String(rows[i][COL_P_PROJECTS.CREATED_AT] || ''),
        updated_at: String(rows[i][COL_P_PROJECTS.UPDATED_AT] || '')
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
    if (normalizeProjectId_(rows[i][COL_P_LATEST.PROJECT_ID]) === target) {
      const pageKey = String(rows[i][COL_P_LATEST.PAGE_KEY] || '').trim();
      // PRIVASI: Hanya kirim state untuk halaman yang saat ini AKTIF
      if (activePages && activePages[pageKey] === true) {
        states[pageKey] = {
          mode: String(rows[i][COL_P_LATEST.MODE] || 'DRAFT'),
          payload: parseJsonSafe_(rows[i][COL_P_LATEST.PAYLOAD_JSON], {}),
          updated_at: String(rows[i][COL_P_LATEST.UPDATED_AT] || '')
        };
      }
    }
  }
  return states;
}

function handleGetPortalState_(params) {
  const settings = getSettingsMap_();
  const projectId = normalizeProjectId_(params.project);
  const project = findProjectRow_(projectId);

  if (!project) {
    return {
      ok: false,
      notFound: true,
      error: 'Kode proyek "' + projectId + '" tidak ditemukan.',
      agency_name: settings.AGENCY_NAME || 'AryaStore Studio'
    };
  }

  if (!project.is_portal_active) {
    return {
      ok: false,
      portalDisabled: true,
      project_id: project.project_id,
      agency_name: settings.AGENCY_NAME || 'AryaStore Studio',
      error: 'Portal proyek ini sedang dinonaktifkan oleh pengembang.'
    };
  }

  const providedPin = String(params.clientPin || '').trim();
  if (project.access_pin && project.access_pin !== providedPin) {
    return {
      ok: true,
      requiresClientPin: true,
      pinInvalid: Boolean(providedPin),
      project_id: project.project_id,
      client_name: project.client_name,
      agency_name: settings.AGENCY_NAME || 'AryaStore Studio'
    };
  }

  const requestedPage = String(params.page || '').trim().toLowerCase();
  const pageLocked = Boolean(requestedPage && VALID_PAGES.indexOf(requestedPage) !== -1 && project.active_pages[requestedPage] !== true);
  const latestStates = getLatestStatesForProject_(project.project_id, project.active_pages);

  return {
    ok: true,
    requiresClientPin: false,
    project_id: project.project_id,
    client_name: project.client_name,
    client_email: project.client_email,
    has_access_pin: Boolean(project.access_pin),
    is_portal_active: project.is_portal_active,
    active_pages: project.active_pages,
    page_locked: pageLocked,
    requested_page: requestedPage,
    commercial: project.commercial,
    latest_states: latestStates,
    agency_name: settings.AGENCY_NAME || 'AryaStore Studio',
    telegram_ready: Boolean(settings.TELEGRAM_BOT_TOKEN && settings.TELEGRAM_CHAT_ID),
    telegram_enabled: String(settings.TELEGRAM_ENABLED || 'FALSE').toUpperCase() === 'TRUE'
  };
}

function nextSubmissionId_(sheet) {
  const ym = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyyMM');
  const prefix = 'SUB-' + ym + '-';
  const rows = sheet.getDataRange().getDisplayValues();
  let maxSeq = 0;
  for (let i = 1; i < rows.length; i++) {
    const id = String(rows[i][COL_P_SUBMISSIONS.SUBMISSION_ID] || '');
    if (id.indexOf(prefix) === 0) {
      const n = parseInt(id.slice(prefix.length), 10);
      if (!isNaN(n) && n > maxSeq) maxSeq = n;
    }
  }
  return prefix + String(maxSeq + 1).padStart(3, '0');
}

function upsertLatestState_(projectId, pageKey, mode, payloadJson, timestamp) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(PORTAL_SHEETS.LATEST_STATE);
  const stateKey = projectId + '::' + pageKey;
  const rows = sheet.getDataRange().getDisplayValues();
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][COL_P_LATEST.STATE_KEY] || '') === stateKey) {
      sheet.getRange(i + 1, COL_P_LATEST.MODE + 1, 1, 3).setValues([[mode, payloadJson, timestamp]]);
      return;
    }
  }
  sheet.appendRow([stateKey, projectId, pageKey, mode, payloadJson, timestamp]);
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
  const agency = settings.AGENCY_NAME || 'AryaStore Studio';
  const pageTitle = PAGE_LABELS[info.pageKey] || info.pageKey;
  const badgeText = info.mode === 'SUBMIT' ? 'SUBMIT FINAL' : 'SIMPAN DRAF';
  const subject = '[' + agency + '] ' + badgeText + ': ' + pageTitle + ' (' + info.projectId + ' - ' + (info.clientName || 'Klien') + ')';

  const plainBody =
    'Notifikasi Real-Time Portal Klien\n' +
    '==========================================\n' +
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

  const htmlBody =
    '<div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e5e5e5;border-radius:8px;overflow:hidden;">' +
      '<div style="background:#1c1c1c;color:#ffffff;padding:18px 22px;">' +
        '<div style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#a3a3a3;">' + agency + ' : Client Portal</div>' +
        '<h2 style="margin:6px 0 0;font-size:18px;">' + badgeText + ' : ' + pageTitle + '</h2>' +
      '</div>' +
      '<div style="padding:20px 22px;background:#ffffff;color:#1c1c1c;font-size:14px;line-height:1.6;">' +
        '<table style="width:100%;border-collapse:collapse;margin-bottom:16px;">' +
          '<tr><td style="padding:6px 0;color:#525252;width:150px;">ID Kiriman</td><td><strong>' + info.submissionId + '</strong></td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Kode Proyek</td><td><strong>' + info.projectId + '</strong></td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Nama Klien</td><td>' + (info.clientName || '-') + '</td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Email Klien</td><td>' + (info.clientEmail || '-') + '</td></tr>' +
          '<tr><td style="padding:6px 0;color:#525252;">Waktu (WIB)</td><td>' + info.timestamp + '</td></tr>' +
          (info.signatureName ? '<tr><td style="padding:6px 0;color:#525252;">Tanda Tangan</td><td><strong>' + info.signatureName + '</strong></td></tr>' : '') +
        '</table>' +
        '<div style="background:#f5f5f5;border:1px solid #e5e5e5;border-radius:6px;padding:14px;white-space:pre-wrap;font-size:13px;">' +
          info.summaryText.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') +
        '</div>' +
        '<div style="margin-top:18px;">' +
          '<a href="' + ssUrl + '" style="display:inline-block;background:#1c1c1c;color:#ffffff;text-decoration:none;padding:10px 18px;border-radius:8px;font-weight:bold;font-size:13px;">Buka Google Sheets Portal</a>' +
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

    // Salinan ke klien bila diaktifkan & mode SUBMIT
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

/**
 * Modul Telegram Bot: Disiapkan lengkap dan aman, baru aktif saat TELEGRAM_ENABLED = TRUE.
 */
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
    info.summaryText.slice(0, 1200) + '\n\n' +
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

function handleSaveSubmission_(body) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const settings = getSettingsMap_();
    const projectId = normalizeProjectId_(body.projectId);
    const pageKey = String(body.pageKey || '').trim().toLowerCase();
    const mode = String(body.mode || 'SUBMIT').toUpperCase() === 'DRAFT' ? 'DRAFT' : 'SUBMIT';

    if (VALID_PAGES.indexOf(pageKey) === -1) {
      return { ok: false, error: 'Halaman tidak valid.' };
    }

    const project = findProjectRow_(projectId);
    if (!project || !project.is_portal_active) {
      return { ok: false, error: 'Portal proyek tidak ditemukan atau sedang dinonaktifkan.' };
    }
    if (project.access_pin && project.access_pin !== String(body.clientPin || '').trim()) {
      return { ok: false, error: 'PIN akses klien tidak valid.' };
    }
    if (project.active_pages[pageKey] !== true) {
      return { ok: false, error: 'Halaman ini sedang dinonaktifkan oleh pengembang.' };
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const subSheet = ss.getSheetByName(PORTAL_SHEETS.SUBMISSIONS);
    const submissionId = nextSubmissionId_(subSheet);
    const timestamp = nowWib_();
    const payloadObj = body.payload || {};
    const payloadJson = JSON.stringify(payloadObj);
    const clientName = String(body.clientName || project.client_name || '').trim();
    const clientEmail = String(body.clientEmail || project.client_email || '').trim();
    const summaryText = String(body.summaryText || '').trim();
    const signatureName = String(body.signatureName || '').trim();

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
      emailStatus,
      telegramStatus
    ]);

    upsertLatestState_(projectId, pageKey, mode, payloadJson, timestamp);
    SpreadsheetApp.flush();

    return {
      ok: true,
      submission_id: submissionId,
      mode: mode,
      submitted_at: timestamp,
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
  const projectsRows = ss.getSheetByName(PORTAL_SHEETS.PROJECTS).getDataRange().getDisplayValues();
  const subRows = ss.getSheetByName(PORTAL_SHEETS.SUBMISSIONS).getDataRange().getDisplayValues();

  const projects = [];
  for (let i = 1; i < projectsRows.length; i++) {
    const r = projectsRows[i];
    if (!r[COL_P_PROJECTS.PROJECT_ID]) continue;
    projects.push({
      project_id: normalizeProjectId_(r[COL_P_PROJECTS.PROJECT_ID]),
      client_name: r[COL_P_PROJECTS.CLIENT_NAME],
      client_email: r[COL_P_PROJECTS.CLIENT_EMAIL],
      access_pin: r[COL_P_PROJECTS.ACCESS_PIN],
      is_portal_active: String(r[COL_P_PROJECTS.IS_PORTAL_ACTIVE]).toUpperCase() === 'TRUE',
      active_pages: parseJsonSafe_(r[COL_P_PROJECTS.ACTIVE_PAGES_JSON], {}),
      commercial: parseJsonSafe_(r[COL_P_PROJECTS.COMMERCIAL_JSON], {}),
      created_at: r[COL_P_PROJECTS.CREATED_AT],
      updated_at: r[COL_P_PROJECTS.UPDATED_AT]
    });
  }

  const submissions = [];
  const start = Math.max(1, subRows.length - 50);
  for (let i = subRows.length - 1; i >= start; i--) {
    const r = subRows[i];
    submissions.push({
      submission_id: r[COL_P_SUBMISSIONS.SUBMISSION_ID],
      project_id: r[COL_P_SUBMISSIONS.PROJECT_ID],
      page_key: r[COL_P_SUBMISSIONS.PAGE_KEY],
      mode: r[COL_P_SUBMISSIONS.MODE],
      client_name: r[COL_P_SUBMISSIONS.CLIENT_NAME],
      client_email: r[COL_P_SUBMISSIONS.CLIENT_EMAIL],
      summary_text: r[COL_P_SUBMISSIONS.SUMMARY_TEXT],
      signature_name: r[COL_P_SUBMISSIONS.SIGNATURE_NAME],
      submitted_at: r[COL_P_SUBMISSIONS.SUBMITTED_AT],
      email_status: r[COL_P_SUBMISSIONS.EMAIL_STATUS],
      telegram_status: r[COL_P_SUBMISSIONS.TELEGRAM_STATUS]
    });
  }

  return {
    ok: true,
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
      TELEGRAM_ON_DRAFT: String(settings.TELEGRAM_ON_DRAFT || 'FALSE').toUpperCase() === 'TRUE'
    },
    projects: projects,
    submissions: submissions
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
    const sheet = ss.getSheetByName(PORTAL_SHEETS.PROJECTS);
    const existing = findProjectRow_(projectId);
    const now = nowWib_();

    const activePages = {};
    VALID_PAGES.forEach(function (k) {
      activePages[k] = Boolean(p.active_pages && p.active_pages[k]);
    });

    const rowData = [
      projectId,
      String(p.client_name || '').trim(),
      String(p.client_email || '').trim(),
      String(p.access_pin || '').trim(),
      p.is_portal_active !== false ? 'TRUE' : 'FALSE',
      JSON.stringify(activePages),
      JSON.stringify(p.commercial || {}),
      existing ? existing.created_at : now,
      now
    ];

    if (existing) {
      sheet.getRange(existing.rowIndex, 1, 1, rowData.length).setValues([rowData]);
    } else {
      sheet.appendRow(rowData);
    }
    SpreadsheetApp.flush();
    return { ok: true, project_id: projectId, updated_at: now };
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
    SpreadsheetApp.flush();
    return { ok: true, message: 'Pengaturan notifikasi & keamanan disimpan.' };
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
    summaryText: 'Ini adalah pesan uji koneksi real-time dari Portal Klien AryaStore.',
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
      return jsonOut_({ ok: true, service: 'AryaStore Client Portal Backend', time: nowWib_() });
    }
    if (action === 'getPortalState') {
      return jsonOut_(handleGetPortalState_(params));
    }
    if (action === 'adminGetOverview') {
      return jsonOut_(handleAdminOverview_(params.adminPin));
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
    if (action === 'adminGetOverview') {
      return jsonOut_(handleAdminOverview_(body.adminPin));
    }
    if (action === 'adminSaveProject') {
      return jsonOut_(handleAdminSaveProject_(body));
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
