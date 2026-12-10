/**
 * ================================================================================
 * ARYASTORE E-COMMERCE ENGINE - SERVER-SIDE BACKEND API (v2.0.0)
 * ================================================================================
 * File: code.gs
 * Target: Google Apps Script Web App (Serverless V8 Engine)
 * Standard: RetroBOT v3.0 & antislop Delivery Gate
 * Version: v2.0.0 (Global E-Commerce Expansion, Technical SEO & Internationalization)
 * 
 * Core Architectural Guarantees:
 * 1. Zero-based numeric index constants for all 10 sheets (strict v2.0 column layout)
 * 2. Sequential Mutex ID Generation (INV-YYYYMM-XXX and RTR-YYYYMM-XXX) via LockService (10s lock)
 * 3. getDisplayValues() on all sheet reads, SpreadsheetApp.flush() on all writes
 * 4. Backend-driven search, multi-attribute filtering, sorting, and pagination
 * 5. Full RBAC authorization matrix (Super Admin, Store Manager, Customer Service)
 * 6. Google Drive storage integration for payment proofs and per-color product images
 * 7. Real-time conversion funnel telemetry and audit logging
 * 8. getPublicConfig() secure configuration endpoint (strict PIN and secret redaction)
 * 9. Multi-currency, bilingual metadata, international shipping, and UTM attribution support
 * 10. Live Shipping Integration: RajaOngkir (Komerce v2) + Biteship v1 + Editable Zone Matrix
 * 11. Google Drive Product Image Upload & Multi-Color Gallery support (lh3 direct embed)
 * ================================================================================
 */

// ================================================================================
// 1. COLUMN INDEX CONSTANTS (Zero-Based Mapping for 10 Sheets v2.0)
// ================================================================================

var COL_PRODUCTS = {
  ID: 0,
  NAME: 1,
  CATEGORY: 2,
  BASE_PRICE: 3,
  BADGE: 4,
  DESCRIPTION: 5,
  IMAGE_URL: 6,
  CREATED_AT: 7,
  NAME_EN: 8,
  DESCRIPTION_EN: 9,
  WEIGHT_GRAM: 10,
  MARKETPLACE_LINKS_JSON: 11,
  COLOR_IMAGES_JSON: 12,
  COMPARE_AT_PRICE: 13,
  MATERIAL_SPECS_JSON: 14,
  HOVER_IMAGE_URL: 15
};

var COL_VARIANTS = {
  VARIANT_ID: 0,
  PRODUCT_ID: 1,
  SKU: 2,
  COLOR: 3,
  SIZE: 4,
  STOCK: 5,
  IMAGE_URL: 6
};

var COL_CAMPAIGNS = {
  CAMPAIGN_ID: 0,
  BANNER_TITLE: 1,
  BANNER_DESC: 2,
  ENDS_AT: 3,
  IS_ACTIVE: 4,
  BUNDLE_ITEMS_JSON: 5,
  NORMAL_PRICE: 6,
  BUNDLE_PRICE: 7
};

var COL_ORDERS = {
  INVOICE_NO: 0,
  CREATED_AT: 1,
  CUSTOMER_ID: 2,
  CUSTOMER_NAME: 3,
  WHATSAPP_NO: 4,
  ITEMS_JSON: 5,
  SUBTOTAL: 6,
  COUPON_CODE: 7,
  COUPON_DISCOUNT: 8,
  SHIPPING_METHOD: 9,
  SHIPPING_COST: 10,
  GRAND_TOTAL: 11,
  PAYMENT_PROOF_URL: 12,
  STATUS: 13,
  SHIPPING_ZONE: 14,
  CURRENCY_CODE: 15,
  EXCHANGE_RATE: 16,
  UTM_SOURCE: 17,
  TRACKING_NUMBER: 18,
  SHIPPING_STATUS: 19,
  SHIPPED_AT: 20,
  SHIPPING_NOTES: 21,
  PROVINCE: 22,
  ADDRESS_JSON: 23
};

var COL_CUSTOMERS = {
  CUSTOMER_ID: 0,
  NAME: 1,
  WHATSAPP_NO: 2,
  TOTAL_ORDERS: 3,
  TOTAL_SPENT: 4,
  CREATED_AT: 5,
  NOTES: 6
};

var COL_COUPONS = {
  CODE: 0,
  DISCOUNT_TYPE: 1,
  DISCOUNT_VALUE: 2,
  MIN_SPEND: 3,
  DESCRIPTION: 4,
  IS_ACTIVE: 5,
  RULES_JSON: 6
};

var COL_RETURNS = {
  RETURN_ID: 0,
  INVOICE_NO: 1,
  CUSTOMER_NAME: 2,
  REASON: 3,
  REQUESTED_SIZE: 4,
  STATUS: 5,
  ADMIN_NOTES: 6
};

var COL_AUDIT_LOGS = {
  TIMESTAMP: 0,
  ACTOR_ROLE: 1,
  MODULE: 2,
  ACTION_DETAIL: 3
};

var COL_EVENT_LOGS = {
  TIMESTAMP: 0,
  EVENT_NAME: 1,
  PAYLOAD_JSON: 2
};

var COL_SETTINGS = {
  KEY: 0,
  VALUE: 1,
  DESCRIPTION: 2
};

var SHEET_NAMES = {
  PRODUCTS: 'Products',
  VARIANTS: 'ProductVariants',
  CAMPAIGNS: 'CampaignsAndBundles',
  ORDERS: 'Orders',
  CUSTOMERS: 'Customers',
  COUPONS: 'Coupons',
  RETURNS: 'Returns',
  AUDIT_LOGS: 'AuditLogs',
  EVENT_LOGS: 'EventLogs',
  SETTINGS: 'Settings'
};

var SCHEMA_DEFINITIONS = {
  Products: {
    headers: ['id', 'name', 'category', 'base_price', 'badge', 'description', 'image_url', 'created_at', 'name_en', 'description_en', 'weight_gram', 'marketplace_links_json', 'color_images_json', 'compare_at_price', 'material_specs_json', 'hover_image_url'],
    colMap: COL_PRODUCTS
  },
  ProductVariants: {
    headers: ['variant_id', 'product_id', 'sku', 'color', 'size', 'stock', 'image_url'],
    colMap: COL_VARIANTS
  },
  CampaignsAndBundles: {
    headers: ['campaign_id', 'banner_title', 'banner_desc', 'ends_at', 'is_active', 'bundle_items_json', 'normal_price', 'bundle_price'],
    colMap: COL_CAMPAIGNS
  },
  Orders: {
    headers: [
      'invoice_no',
      'created_at',
      'customer_id',
      'customer_name',
      'whatsapp_no',
      'items_json',
      'subtotal',
      'coupon_code',
      'coupon_discount',
      'shipping_method',
      'shipping_cost',
      'grand_total',
      'payment_proof_url',
      'status',
      'shipping_zone',
      'currency_code',
      'exchange_rate',
      'utm_source',
      'tracking_number',
      'shipping_status',
      'shipped_at',
      'shipping_notes',
      'customer_province',
      'customer_address_json'
    ],
    colMap: COL_ORDERS
  },
  Customers: {
    headers: ['customer_id', 'name', 'whatsapp_no', 'total_orders', 'total_spent', 'created_at', 'notes'],
    colMap: COL_CUSTOMERS
  },
  Coupons: {
    headers: ['code', 'discount_type', 'discount_value', 'min_spend', 'description', 'is_active', 'rules_json'],
    colMap: COL_COUPONS
  },
  Returns: {
    headers: ['return_id', 'invoice_no', 'customer_name', 'reason', 'requested_size', 'status', 'admin_notes'],
    colMap: COL_RETURNS
  },
  AuditLogs: {
    headers: ['timestamp', 'actor_role', 'module', 'action_detail'],
    colMap: COL_AUDIT_LOGS
  },
  EventLogs: {
    headers: ['timestamp', 'event_name', 'payload_json'],
    colMap: COL_EVENT_LOGS
  },
  Settings: {
    headers: ['key', 'value', 'description'],
    colMap: COL_SETTINGS
  }
};

// ================================================================================
// 2. WEB APP ENTRY POINT (doGet) WITH SERVER-SIDE OG/TWITTER INJECTION
// ================================================================================

/**
 * Escapes text for safe HTML attribute and title injection.
 */
function escapeHtmlAttr_(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Resolves dynamic OpenGraph and Twitter Card metadata from URL query parameters and Settings.
 */
function resolveDynamicOgMetadata_(params) {
  params = params || {};
  var settings = {};
  try {
    settings = loadSettingsDictionary();
  } catch (e) {
    settings = {};
  }

  var brandName = settings['BRAND_NAME'] || 'AryaStore';
  var baseUrl = (settings['STORE_BASE_URL'] || 'https://sisigitadi.github.io/AryaStore').replace(/\/+$/, '');
  var ogTitle = settings['OG_TITLE'] || settings['SEO_TITLE'] || (brandName + ' | Modern Minimalist Fashion & Curated Apparel');
  var ogDesc = settings['OG_DESCRIPTION'] || settings['SEO_DESCRIPTION'] || 'Koleksi busana minimalis kontemporer bergaya galeri monokrom dengan material serat alami pilihan.';
  var ogImage = settings['OG_IMAGE_URL'] || (baseUrl + '/og-image.jpg');
  var ogUrl = baseUrl + '/';
  var ogType = 'website';

  var productParam = params.product ? String(params.product).trim() : '';
  var bundleParam = params.bundle ? String(params.bundle).trim() : '';
  var eventParam = params.event ? String(params.event).trim() : '';
  var viewParam = params.view ? String(params.view).trim().toLowerCase() : '';

  if (productParam) {
    ogUrl = baseUrl + '/?product=' + encodeURIComponent(productParam);
    ogType = 'product';
    var overrides = {};
    try {
      if (settings['PRODUCT_OG_OVERRIDES_JSON']) {
        overrides = JSON.parse(settings['PRODUCT_OG_OVERRIDES_JSON']);
      }
    } catch (e) {
      overrides = {};
    }

    var prodRes = getProductDetail(productParam);
    var prod = prodRes && prodRes.success ? prodRes.product : null;
    if (prod) {
      ogTitle = prod.name + ' | ' + brandName;
      ogDesc = String(prod.description || ogDesc).substring(0, 160);
      ogImage = prod.image_url || ogImage;
    }

    var ov = overrides && overrides[productParam];
    if (ov && typeof ov === 'object') {
      if (ov.title) ogTitle = String(ov.title);
      if (ov.description) ogDesc = String(ov.description);
      if (ov.image_url) ogImage = String(ov.image_url);
    }
  } else if (bundleParam) {
    ogUrl = baseUrl + '/?bundle=' + encodeURIComponent(bundleParam);
    try {
      var cRows = getSheetDisplayRows(SHEET_NAMES.CAMPAIGNS);
      for (var c = 0; c < cRows.length; c++) {
        if (String(cRows[c][COL_CAMPAIGNS.CAMPAIGN_ID]).trim() === bundleParam) {
          ogTitle = (cRows[c][COL_CAMPAIGNS.BANNER_TITLE] || 'Bundle Capsule') + ' | ' + brandName;
          ogDesc = String(cRows[c][COL_CAMPAIGNS.BANNER_DESC] || ogDesc).substring(0, 160);
          try {
            var bItems = JSON.parse(cRows[c][COL_CAMPAIGNS.BUNDLE_ITEMS_JSON] || '[]');
            if (bItems.length > 0 && bItems[0].bundle_image_url) {
              ogImage = bItems[0].bundle_image_url;
            }
          } catch (e2) {}
          break;
        }
      }
    } catch (e) {}
  } else if (eventParam) {
    ogUrl = baseUrl + '/?event=' + encodeURIComponent(eventParam);
    try {
      var evList = JSON.parse(settings['COLLAB_EVENTS_JSON'] || '[]');
      for (var ev = 0; ev < evList.length; ev++) {
        if (String(evList[ev].id) === eventParam) {
          ogTitle = (evList[ev].title || 'Collab Event') + ' | ' + brandName;
          ogDesc = String(evList[ev].description || evList[ev].subtitle || ogDesc).substring(0, 160);
          if (evList[ev].cover_image_url) ogImage = evList[ev].cover_image_url;
          break;
        }
      }
    } catch (e) {}
  } else if (viewParam === 'links') {
    ogUrl = baseUrl + '/?view=links';
    try {
      var lCfg = JSON.parse(settings['LINKS_PAGE_CONFIG_JSON'] || '{}');
      if (lCfg.title) ogTitle = lCfg.title + ' | Official Links';
      if (lCfg.bio) ogDesc = lCfg.bio;
    } catch (e) {}
  } else if (viewParam === 'home') {
    ogUrl = baseUrl + '/?view=home';
  }

  return {
    title: ogTitle,
    description: ogDesc,
    image: ogImage,
    url: ogUrl,
    type: ogType
  };
}

/**
 * Replaces or injects dynamic OpenGraph, Twitter, title, and description meta tags into HTML output.
 */
function injectOgMetaTagsIntoHtml_(htmlStr, ogMeta) {
  var escTitle = escapeHtmlAttr_(ogMeta.title);
  var escDesc = escapeHtmlAttr_(ogMeta.description);
  var escImg = escapeHtmlAttr_(ogMeta.image);
  var escUrl = escapeHtmlAttr_(ogMeta.url);
  var escType = escapeHtmlAttr_(ogMeta.type || 'website');

  var out = String(htmlStr || '');

  var replaceMeta = function(pattern, replacementTag) {
    if (pattern.test(out)) {
      out = out.replace(pattern, replacementTag);
      return true;
    }
    return false;
  };

  replaceMeta(/<title>[\s\S]*?<\/title>/i, '<title>' + escTitle + '</title>');

  var extraTags = [];
  if (!replaceMeta(/<meta\s+name=["']description["'][^>]*>/i, '<meta name="description" content="' + escDesc + '">')) {
    extraTags.push('<meta name="description" content="' + escDesc + '">');
  }
  if (!replaceMeta(/<meta\s+property=["']og:type["'][^>]*>/i, '<meta property="og:type" content="' + escType + '">')) {
    extraTags.push('<meta property="og:type" content="' + escType + '">');
  }
  if (!replaceMeta(/<meta\s+property=["']og:url["'][^>]*>/i, '<meta property="og:url" content="' + escUrl + '">')) {
    extraTags.push('<meta property="og:url" content="' + escUrl + '">');
  }
  if (!replaceMeta(/<meta\s+property=["']og:title["'][^>]*>/i, '<meta property="og:title" content="' + escTitle + '">')) {
    extraTags.push('<meta property="og:title" content="' + escTitle + '">');
  }
  if (!replaceMeta(/<meta\s+property=["']og:description["'][^>]*>/i, '<meta property="og:description" content="' + escDesc + '">')) {
    extraTags.push('<meta property="og:description" content="' + escDesc + '">');
  }
  if (!replaceMeta(/<meta\s+property=["']og:image["'][^>]*>/i, '<meta property="og:image" content="' + escImg + '">')) {
    extraTags.push('<meta property="og:image" content="' + escImg + '">');
  }
  if (!replaceMeta(/<meta\s+name=["']twitter:url["'][^>]*>/i, '<meta name="twitter:url" content="' + escUrl + '">')) {
    extraTags.push('<meta name="twitter:url" content="' + escUrl + '">');
  }
  if (!replaceMeta(/<meta\s+name=["']twitter:title["'][^>]*>/i, '<meta name="twitter:title" content="' + escTitle + '">')) {
    extraTags.push('<meta name="twitter:title" content="' + escTitle + '">');
  }
  if (!replaceMeta(/<meta\s+name=["']twitter:description["'][^>]*>/i, '<meta name="twitter:description" content="' + escDesc + '">')) {
    extraTags.push('<meta name="twitter:description" content="' + escDesc + '">');
  }
  if (!replaceMeta(/<meta\s+name=["']twitter:image["'][^>]*>/i, '<meta name="twitter:image" content="' + escImg + '">')) {
    extraTags.push('<meta name="twitter:image" content="' + escImg + '">');
  }

  if (extraTags.length > 0 && /<\/head>/i.test(out)) {
    out = out.replace(/<\/head>/i, extraTags.join('\n  ') + '\n</head>');
  }

  return out;
}

/**
 * Serves the Single Page Application HTML interface with server-side dynamic OG/Twitter meta tags.
 */
function doGet(e) {
  var params = (e && e.parameter) ? e.parameter : {};
  var ogMeta = resolveDynamicOgMetadata_(params);
  var htmlOutput;
  try {
    var template = HtmlService.createTemplateFromFile('index');
    template.serverOg = ogMeta;
    var rawHtml = template.evaluate().getContent();
    var injectedHtml = injectOgMetaTagsIntoHtml_(rawHtml, ogMeta);
    htmlOutput = HtmlService.createHtmlOutput(injectedHtml);
  } catch (err) {
    htmlOutput = HtmlService.createHtmlOutput(
      '<!DOCTYPE html><html><head><title>' + escapeHtmlAttr_(ogMeta.title) + '</title>' +
      '<meta property="og:title" content="' + escapeHtmlAttr_(ogMeta.title) + '">' +
      '<meta property="og:description" content="' + escapeHtmlAttr_(ogMeta.description) + '">' +
      '<meta property="og:image" content="' + escapeHtmlAttr_(ogMeta.image) + '">' +
      '</head><body>' +
      '<h2>AryaStore E-Commerce Engine</h2>' +
      '<p>Gagal memuat file index.html: ' + escapeHtmlAttr_(err.toString()) + '</p>' +
      '</body></html>'
    );
  }

  return htmlOutput
    .setTitle(ogMeta.title)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// ================================================================================
// 3. CORE INTERNAL UTILITIES
// ================================================================================

/**
 * Formats current date and time in Asia/Jakarta (WIB) timezone.
 */
function getTimestamp() {
  if (typeof Utilities !== 'undefined' && Utilities.formatDate) {
    return Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss');
  }
  return new Date().toISOString().replace('T', ' ').substring(0, 19);
}

/**
 * Safely accesses the active Google Spreadsheet.
 */
function getSpreadsheet() {
  if (typeof SpreadsheetApp !== 'undefined') {
    return SpreadsheetApp.getActiveSpreadsheet();
  }
  return null;
}

/**
 * Reads all rows from a sheet as display strings (skipping header).
 */
function getSheetDisplayRows(sheetName) {
  var ss = getSpreadsheet();
  if (!ss) return [];
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];
  var lastRow = sheet.getLastRow();
  var lastCol = sheet.getLastColumn();
  if (lastRow <= 1 || lastCol === 0) return [];
  return sheet.getRange(2, 1, lastRow - 1, lastCol).getDisplayValues();
}

/**
 * Writes an entry into the AuditLogs sheet.
 */
function logAudit(actorRole, moduleName, actionDetail) {
  try {
    var ss = getSpreadsheet();
    if (!ss) return;
    var sheet = ss.getSheetByName(SHEET_NAMES.AUDIT_LOGS);
    if (!sheet) return;
    sheet.appendRow([
      getTimestamp(),
      actorRole || 'System',
      moduleName || 'GENERAL',
      actionDetail || ''
    ]);
  } catch (err) {
    if (typeof Logger !== 'undefined') {
      Logger.log('Audit log failure: ' + err.toString());
    }
  }
}

/**
 * Reads all configuration parameters into a key-value dictionary.
 */
function loadSettingsDictionary() {
  var rows = getSheetDisplayRows(SHEET_NAMES.SETTINGS);
  var dict = {};
  for (var i = 0; i < rows.length; i++) {
    var key = rows[i][COL_SETTINGS.KEY];
    var val = rows[i][COL_SETTINGS.VALUE];
    if (key) {
      dict[key] = val;
    }
  }
  return dict;
}

/**
 * Normalizes Indonesian WhatsApp phone numbers to standard international format (628...).
 */
function normalizePhoneNumber(phone) {
  if (!phone) return '';
  var cleaned = String(phone).replace(/[^0-9]/g, '');
  if (cleaned.indexOf('08') === 0) {
    return '62' + cleaned.substring(1);
  }
  if (cleaned.indexOf('8') === 0) {
    return '62' + cleaned;
  }
  return cleaned;
}

/**
 * Infers a clean Indonesian province label from a shipping zone code when province column is empty.
 */
function inferProvinceFromZone_(zone) {
  var z = String(zone || '').trim().toUpperCase();
  if (!z) return 'Lainnya';
  if (z === 'JABODETABEK' || z.indexOf('JAKARTA') > -1) return 'DKI Jakarta';
  if (z === 'JAWA_BARAT' || z.indexOf('BANDUNG') > -1 || z.indexOf('BANTEN') > -1) return 'Jawa Barat';
  if (z === 'JAWA_TENGAH_DIY' || z.indexOf('SEMARANG') > -1 || z.indexOf('YOGYA') > -1) return 'Jawa Tengah';
  if (z === 'JAWA_TIMUR' || z.indexOf('SURABAYA') > -1) return 'Jawa Timur';
  if (z === 'BALI_NTB_NTT' || z.indexOf('BALI') > -1 || z.indexOf('DENPASAR') > -1) return 'Bali';
  if (z === 'JAWA_BALI') return 'Jawa Barat';
  if (z === 'SUMATERA' || z.indexOf('MEDAN') > -1 || z.indexOf('PALEMBANG') > -1) return 'Sumatera Utara';
  if (z === 'KALIMANTAN' || z.indexOf('BALIKPAPAN') > -1) return 'Kalimantan Timur';
  if (z === 'SULAWESI_MALUKU_PAPUA' || z.indexOf('MAKASSAR') > -1) return 'Sulawesi Selatan';
  if (z === 'SINGAPORE' || z === 'MALAYSIA' || z === 'SOUTHEAST_ASIA' || z === 'EAST_ASIA' || z === 'AUSTRALIA_NZ' || z === 'EUROPE' || z === 'NORTH_AMERICA' || z === 'REST_OF_WORLD' || z.indexOf('INTERNATIONAL') > -1) {
    return 'Internasional';
  }
  return 'Lainnya';
}

/**
 * Maps any Indonesian province name to its standard shipping matrix zone key.
 */
function mapProvinceToZone_(province) {
  var p = String(province || '').trim().toLowerCase();
  if (!p) return 'JABODETABEK';
  if (p.indexOf('jakarta') > -1 || p === 'dki jakarta') return 'JABODETABEK';
  if (p.indexOf('jawa barat') > -1 || p.indexOf('banten') > -1) return 'JAWA_BARAT';
  if (p.indexOf('jawa tengah') > -1 || p.indexOf('yogyakarta') > -1 || p.indexOf('diy') > -1) return 'JAWA_TENGAH_DIY';
  if (p.indexOf('jawa timur') > -1) return 'JAWA_TIMUR';
  if (p.indexOf('bali') > -1 || p.indexOf('nusa tenggara') > -1) return 'BALI_NTB_NTT';
  if (p.indexOf('aceh') > -1 || p.indexOf('sumatera') > -1 || p.indexOf('riau') > -1 || p.indexOf('jambi') > -1 || p.indexOf('bengkulu') > -1 || p.indexOf('lampung') > -1 || p.indexOf('bangka') > -1) return 'SUMATERA';
  if (p.indexOf('kalimantan') > -1) return 'KALIMANTAN';
  if (p.indexOf('sulawesi') > -1 || p.indexOf('gorontalo') > -1 || p.indexOf('maluku') > -1 || p.indexOf('papua') > -1) return 'SULAWESI_MALUKU_PAPUA';
  return 'JABODETABEK';
}

/**
 * Computes Jastip (Personal Shopper) service + weight fee from JASTIP_CONFIG_JSON.
 */
function calculateJastipFee_(subtotalIDR, weightGram, isInternational, jastipCfg) {
  jastipCfg = jastipCfg || {};
  var weightKg = Math.max(1, Math.ceil((parseFloat(weightGram) || 500) / 1000));
  var baseFee = isInternational
    ? (parseFloat(jastipCfg.intl_base_fee) || parseFloat(jastipCfg.base_fee) || 75000)
    : (parseFloat(jastipCfg.base_fee) || 25000);
  var feePct = parseFloat(jastipCfg.fee_pct) || 5;
  var minFee = parseFloat(jastipCfg.min_fee) || 25000;
  var maxFee = parseFloat(jastipCfg.max_fee) || 250000;
  var perKg = isInternational
    ? (parseFloat(jastipCfg.intl_per_kg) || parseFloat(jastipCfg.per_kg) || 95000)
    : (parseFloat(jastipCfg.per_kg) || 15000);

  var pctFee = Math.round((parseFloat(subtotalIDR) || 0) * (feePct / 100));
  var serviceFee = baseFee + pctFee;
  if (minFee > 0 && serviceFee < minFee) serviceFee = minFee;
  if (maxFee > 0 && serviceFee > maxFee) serviceFee = maxFee;
  var weightFee = weightKg * perKg;
  return {
    totalCost: serviceFee + weightFee,
    serviceFee: serviceFee,
    weightFee: weightFee,
    weightKg: weightKg
  };
}

/**
 * Parses STAFF_ACCOUNTS_JSON safely, discarding malformed or Super Admin entries.
 */
function parseStaffAccounts_(rawJson) {
  var list = [];
  try {
    var parsed = typeof rawJson === 'string' ? JSON.parse(rawJson || '[]') : rawJson;
    if (Array.isArray(parsed)) {
      for (var i = 0; i < parsed.length; i++) {
        var acc = parsed[i];
        if (!acc || typeof acc !== 'object') continue;
        var rName = String(acc.role || '').trim();
        if (rName === 'Super Admin') continue;
        if (rName !== 'Store Manager' && rName !== 'Customer Service') continue;
        list.push({
          id: String(acc.id || ('STF-' + (i + 1))),
          role: rName,
          name: String(acc.name || '').trim(),
          pin: String(acc.pin || '').trim(),
          whatsapp_no: normalizePhoneNumber(acc.whatsapp_no || ''),
          is_active: acc.is_active !== false && String(acc.is_active).toUpperCase() !== 'FALSE'
        });
      }
    }
  } catch (e) {
    list = [];
  }
  return list;
}

/**
 * Builds sanitized public CS WhatsApp contact list (zero PIN exposure).
 */
function buildPublicCsContacts_(dict) {
  var contacts = [];
  try {
    var staff = parseStaffAccounts_(dict['STAFF_ACCOUNTS_JSON'] || '[]');
    for (var i = 0; i < staff.length; i++) {
      if (staff[i].is_active && staff[i].role === 'Customer Service' && staff[i].whatsapp_no) {
        contacts.push({
          id: staff[i].id,
          name: staff[i].name || 'Customer Service',
          whatsapp_no: staff[i].whatsapp_no
        });
      }
    }
  } catch (e) {}

  if (contacts.length === 0) {
    var fallbackWa = normalizePhoneNumber(dict['WA_NUMBER'] || '6281234567890');
    contacts.push({
      id: 'CS-DEFAULT',
      name: 'Concierge ' + (dict['BRAND_NAME'] || 'AryaStore'),
      whatsapp_no: fallbackWa
    });
  }
  return contacts;
}

// ================================================================================
// 4. PUBLIC STOREFRONT API ENDPOINTS
// ================================================================================

/**
 * Returns safe public storefront configuration parameters.
 * STRICTLY redacts and filters out administrative PINs, staff PIN rosters, private API keys, and internal folder names.
 */
function getPublicConfig() {
  try {
    var dict = loadSettingsDictionary();

    var publicKeys = [
      'BRAND_NAME',
      'WA_NUMBER',
      'CURRENCY_PREFIX',
      'DEFAULT_LANGUAGE',
      'DEFAULT_CURRENCY',
      'CURRENCY_AUTO_SYNC',
      'CURRENCY_RATES_JSON',
      'FREE_SHIPPING_THRESHOLD_IDR',
      'SHIPPING_RATES_JSON',
      'MARKETPLACE_LINKS_JSON',
      'SOCIAL_LINKS_JSON',
      'STORE_BASE_URL',
      'SEO_TITLE',
      'SEO_DESCRIPTION',
      'SEO_KEYWORDS',
      'GA4_MEASUREMENT_ID',
      'GOOGLE_ADS_ID',
      'GOOGLE_ADS_CONVERSION_LABEL',
      'GTM_ID',
      'META_PIXEL_ID',
      'TIKTOK_PIXEL_ID',
      'SHIPPING_METHODS',
      'SHIPPING_PROVIDER',
      'HERO_BADGE',
      'HERO_BADGE_EN',
      'HERO_TITLE',
      'HERO_TITLE_EN',
      'HERO_DESC',
      'HERO_DESC_EN',
      'HERO_IMAGE_URL',
      'HERO_SLIDES_JSON',
      'HERO_CAPTION_TITLE',
      'HERO_CAPTION_TITLE_EN',
      'HERO_CAPTION_DESC',
      'HERO_CAPTION_DESC_EN',
      'HERO_CTA_EXPLORE',
      'HERO_CTA_EXPLORE_EN',
      'HERO_CTA_GUIDE',
      'HERO_CTA_GUIDE_EN',
      'ANNOUNCEMENT_TAG',
      'ANNOUNCEMENT_TAG_EN',
      'ANNOUNCEMENT_TITLE',
      'ANNOUNCEMENT_TITLE_EN',
      'ATELIER_ADDRESS',
      'CUSTOMER_CARE_HOURS',
      'CUSTOMER_CARE_HOURS_EN',
      'CUSTOMER_CARE_EMAIL',
      'FOOTER_ABOUT_TEXT',
      'FOOTER_ABOUT_TEXT_EN',
      'VALUE_PROPOSITIONS_JSON',
      'ORDER_NOTICE_TEXT',
      'ORDER_NOTICE_TEXT_EN',
      'LINKS_PAGE_CONFIG_JSON',
      'WA_CS_HOME_TEMPLATE',
      'WA_CS_HOME_TEMPLATE_EN',
      'WA_CS_PRODUCT_TEMPLATE',
      'WA_CS_PRODUCT_TEMPLATE_EN',
      'COLLAB_EVENTS_JSON',
      'JASTIP_CONFIG_JSON',
      'OG_TITLE',
      'OG_DESCRIPTION',
      'OG_IMAGE_URL',
      'PRODUCT_OG_OVERRIDES_JSON'
    ];

    var publicConfig = {};
    for (var i = 0; i < publicKeys.length; i++) {
      var k = publicKeys[i];
      if (dict[k] !== undefined) {
        publicConfig[k] = dict[k];
      }
    }

    publicConfig['SHIPPING_PROVIDER'] = dict['SHIPPING_PROVIDER'] || 'AUTO';
    publicConfig['RAJAONGKIR_CONFIGURED'] = Boolean(dict['RAJAONGKIR_API_KEY'] && String(dict['RAJAONGKIR_API_KEY']).trim() !== '');
    publicConfig['BITESHIP_CONFIGURED'] = Boolean(dict['BITESHIP_API_KEY'] && String(dict['BITESHIP_API_KEY']).trim() !== '');
    publicConfig['CS_WHATSAPP_CONTACTS'] = buildPublicCsContacts_(dict);

    // Explicit security purge to prevent any secret or PIN leak
    delete publicConfig['PIN_SUPER_ADMIN'];
    delete publicConfig['PIN_STORE_MANAGER'];
    delete publicConfig['PIN_CUSTOMER_SERVICE'];
    delete publicConfig['STAFF_ACCOUNTS_JSON'];
    delete publicConfig['DRIVE_FOLDER_NAME'];
    delete publicConfig['DRIVE_PRODUCTS_FOLDER_NAME'];
    delete publicConfig['RAJAONGKIR_API_KEY'];
    delete publicConfig['BITESHIP_API_KEY'];

    return {
      success: true,
      config: publicConfig
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal memuat konfigurasi publik: ' + err.toString(),
      config: {}
    };
  }
}

/**
 * Returns filtered, searched, sorted, and paginated product catalog items.
 * Joins ProductVariants to calculate aggregate inventory and available sizes.
 * Supports bilingual attributes (name_en, description_en), weight, marketplace links,
 * and multi-color image gallery mappings.
 */
function getProducts(filters) {
  try {
    filters = filters || {};
    var search = (filters.search || '').trim().toLowerCase();
    var category = filters.category || 'All';
    var minPrice = filters.minPrice ? parseFloat(filters.minPrice) : 0;
    var maxPrice = filters.maxPrice ? parseFloat(filters.maxPrice) : 0;
    var onlyDiscount = filters.onlyDiscount === true || filters.onlyDiscount === 'true';
    var inStockOnly = filters.inStockOnly === true || filters.inStockOnly === 'true';
    var size = filters.size || 'All';
    var badge = filters.badge || 'All';
    var sortBy = filters.sortBy || 'newest';
    var page = parseInt(filters.page, 10) || 1;
    var limit = parseInt(filters.limit, 10) || 12;

    var productRows = getSheetDisplayRows(SHEET_NAMES.PRODUCTS);
    var variantRows = getSheetDisplayRows(SHEET_NAMES.VARIANTS);

    var variantsByProduct = {};
    for (var v = 0; v < variantRows.length; v++) {
      var vRow = variantRows[v];
      var pId = vRow[COL_VARIANTS.PRODUCT_ID];
      if (!variantsByProduct[pId]) {
        variantsByProduct[pId] = [];
      }
      var stockNum = parseInt(vRow[COL_VARIANTS.STOCK], 10) || 0;
      var vImg = vRow.length > COL_VARIANTS.IMAGE_URL ? (vRow[COL_VARIANTS.IMAGE_URL] || '') : '';
      variantsByProduct[pId].push({
        variant_id: vRow[COL_VARIANTS.VARIANT_ID],
        product_id: pId,
        sku: vRow[COL_VARIANTS.SKU],
        color: vRow[COL_VARIANTS.COLOR],
        size: vRow[COL_VARIANTS.SIZE],
        stock: stockNum,
        image_url: vImg
      });
    }

    var filtered = [];

    for (var i = 0; i < productRows.length; i++) {
      var row = productRows[i];
      var prodId = row[COL_PRODUCTS.ID];
      var prodName = row[COL_PRODUCTS.NAME];
      var prodCat = row[COL_PRODUCTS.CATEGORY];
      var basePrice = parseFloat(row[COL_PRODUCTS.BASE_PRICE]) || 0;
      var compareAtPrice = row.length > COL_PRODUCTS.COMPARE_AT_PRICE ? (parseFloat(row[COL_PRODUCTS.COMPARE_AT_PRICE]) || 0) : 0;
      var discountPercent = (compareAtPrice > basePrice) ? Math.round(((compareAtPrice - basePrice) / compareAtPrice) * 100) : 0;
      var prodBadge = row[COL_PRODUCTS.BADGE];
      var prodDesc = row[COL_PRODUCTS.DESCRIPTION];
      var prodImage = row[COL_PRODUCTS.IMAGE_URL];
      var prodCreatedAt = row[COL_PRODUCTS.CREATED_AT];
      var prodNameEn = row[COL_PRODUCTS.NAME_EN] || prodName;
      var prodDescEn = row[COL_PRODUCTS.DESCRIPTION_EN] || prodDesc;
      var weightGram = parseInt(row[COL_PRODUCTS.WEIGHT_GRAM], 10) || 300;

      var marketplaceLinks = {};
      try {
        var mpRaw = row[COL_PRODUCTS.MARKETPLACE_LINKS_JSON];
        if (mpRaw) marketplaceLinks = JSON.parse(mpRaw);
      } catch (e) {
        marketplaceLinks = {};
      }

      var colorImages = {};
      try {
        var ciRaw = row.length > COL_PRODUCTS.COLOR_IMAGES_JSON ? row[COL_PRODUCTS.COLOR_IMAGES_JSON] : '';
        if (ciRaw) colorImages = JSON.parse(ciRaw);
      } catch (e) {
        colorImages = {};
      }

      var materialSpecs = {};
      try {
        var msRaw = row.length > COL_PRODUCTS.MATERIAL_SPECS_JSON ? row[COL_PRODUCTS.MATERIAL_SPECS_JSON] : '';
        if (msRaw) materialSpecs = JSON.parse(msRaw);
      } catch (e) {
        materialSpecs = {};
      }

      var hoverImageUrl = row.length > COL_PRODUCTS.HOVER_IMAGE_URL ? String(row[COL_PRODUCTS.HOVER_IMAGE_URL] || '') : '';

      var prodVariants = variantsByProduct[prodId] || [];

      var totalStock = 0;
      var availableSizes = [];
      var colorsList = [];

      for (var j = 0; j < prodVariants.length; j++) {
        var vr = prodVariants[j];
        totalStock += vr.stock;
        if (vr.stock > 0 && availableSizes.indexOf(vr.size) === -1) {
          availableSizes.push(vr.size);
        }
        if (colorsList.indexOf(vr.color) === -1) {
          colorsList.push(vr.color);
        }
      }

      if (category !== 'All' && category !== 'Semua' && prodCat.toLowerCase() !== category.toLowerCase()) {
        continue;
      }

      if (minPrice > 0 && basePrice < minPrice) {
        continue;
      }

      if (maxPrice > 0 && basePrice > maxPrice) {
        continue;
      }

      if (onlyDiscount && !(compareAtPrice > basePrice)) {
        continue;
      }

      if (inStockOnly && totalStock <= 0) {
        continue;
      }

      if (badge !== 'All' && badge !== 'Semua' && prodBadge.toLowerCase() !== badge.toLowerCase()) {
        continue;
      }

      if (size !== 'All' && size !== 'Semua') {
        var sizeMatch = false;
        for (var k = 0; k < prodVariants.length; k++) {
          if (prodVariants[k].size.toUpperCase() === size.toUpperCase() && prodVariants[k].stock > 0) {
            sizeMatch = true;
            break;
          }
        }
        if (!sizeMatch) continue;
      }

      if (search) {
        var searchHaystack = (prodName + ' ' + prodDesc + ' ' + prodCat + ' ' + prodBadge + ' ' + prodNameEn + ' ' + prodDescEn).toLowerCase();
        if (searchHaystack.indexOf(search) === -1) {
          continue;
        }
      }

      filtered.push({
        id: prodId,
        name: prodName,
        name_en: prodNameEn,
        category: prodCat,
        base_price: basePrice,
        compare_at_price: compareAtPrice,
        discount_percent: discountPercent,
        badge: prodBadge,
        description: prodDesc,
        description_en: prodDescEn,
        weight_gram: weightGram,
        marketplace_links: marketplaceLinks,
        marketplace_links_json: row[COL_PRODUCTS.MARKETPLACE_LINKS_JSON] || '{}',
        color_images: colorImages,
        color_images_json: (row.length > COL_PRODUCTS.COLOR_IMAGES_JSON ? row[COL_PRODUCTS.COLOR_IMAGES_JSON] : '') || '{}',
        material_specs: materialSpecs,
        material_specs_json: (row.length > COL_PRODUCTS.MATERIAL_SPECS_JSON ? row[COL_PRODUCTS.MATERIAL_SPECS_JSON] : '') || '{}',
        hover_image_url: hoverImageUrl,
        image_url: prodImage,
        created_at: prodCreatedAt,
        total_stock: totalStock,
        available_sizes: availableSizes,
        colors: colorsList,
        variants_count: prodVariants.length
      });
    }

    var salesByProduct = {};
    if (sortBy === 'popular') {
      var orderRows = getSheetDisplayRows(SHEET_NAMES.ORDERS);
      for (var o = 0; o < orderRows.length; o++) {
        if (orderRows[o][COL_ORDERS.STATUS] === 'Dibatalkan') continue;
        try {
          var orderItems = JSON.parse(orderRows[o][COL_ORDERS.ITEMS_JSON] || '[]');
          for (var oi = 0; oi < orderItems.length; oi++) {
            var itemPid = orderItems[oi].product_id;
            var itemQty = parseInt(orderItems[oi].quantity, 10) || 1;
            if (itemPid) {
              salesByProduct[itemPid] = (salesByProduct[itemPid] || 0) + itemQty;
            }
          }
        } catch (e) {}
      }
    }

    if (sortBy === 'price_asc') {
      filtered.sort(function(a, b) { return a.base_price - b.base_price; });
    } else if (sortBy === 'price_desc') {
      filtered.sort(function(a, b) { return b.base_price - a.base_price; });
    } else if (sortBy === 'name_asc') {
      filtered.sort(function(a, b) { return String(a.name || '').localeCompare(String(b.name || '')); });
    } else if (sortBy === 'name_desc') {
      filtered.sort(function(a, b) { return String(b.name || '').localeCompare(String(a.name || '')); });
    } else if (sortBy === 'oldest') {
      filtered.sort(function(a, b) {
        if (a.created_at && b.created_at) {
          return a.created_at.localeCompare(b.created_at);
        }
        return a.id.localeCompare(b.id);
      });
    } else if (sortBy === 'popular') {
      filtered.sort(function(a, b) {
        var diff = (salesByProduct[b.id] || 0) - (salesByProduct[a.id] || 0);
        if (diff !== 0) return diff;
        var badgeScore = function(badgeVal) {
          return badgeVal === 'Best Seller' ? 3 : (badgeVal === 'Limited Edition' ? 2 : (badgeVal === 'New Arrival' ? 1 : 0));
        };
        var bDiff = badgeScore(b.badge) - badgeScore(a.badge);
        if (bDiff !== 0) return bDiff;
        if (b.created_at && a.created_at) return b.created_at.localeCompare(a.created_at);
        return b.id.localeCompare(a.id);
      });
    } else if (sortBy === 'featured') {
      var featuredScore = function(item) {
        var badgeScore = item.badge === 'Best Seller' ? 3 : (item.badge === 'Limited Edition' ? 2 : (item.badge === 'New Arrival' ? 1 : 0));
        var discountBonus = item.discount_percent > 0 ? 1 : 0;
        return badgeScore * 2 + discountBonus;
      };
      filtered.sort(function(a, b) {
        var scoreDiff = featuredScore(b) - featuredScore(a);
        if (scoreDiff !== 0) return scoreDiff;
        if (b.created_at && a.created_at) return b.created_at.localeCompare(a.created_at);
        return b.id.localeCompare(a.id);
      });
    } else {
      filtered.sort(function(a, b) {
        if (b.created_at && a.created_at) {
          return b.created_at.localeCompare(a.created_at);
        }
        return b.id.localeCompare(a.id);
      });
    }

    var totalCount = filtered.length;
    var totalPages = Math.ceil(totalCount / limit) || 1;
    if (page < 1) page = 1;
    if (page > totalPages && totalPages > 0) page = totalPages;

    var startIndex = (page - 1) * limit;
    var pagedProducts = filtered.slice(startIndex, startIndex + limit);

    return {
      success: true,
      products: pagedProducts,
      totalCount: totalCount,
      page: page,
      totalPages: totalPages,
      limit: limit
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal mengambil katalog produk: ' + err.toString(),
      products: [],
      totalCount: 0
    };
  }
}

/**
 * Returns full details of a specific product and all its variant stock units including color images.
 */
function getProductDetail(productId) {
  try {
    if (!productId) {
      return { success: false, message: 'ID Produk diperlukan' };
    }

    var productRows = getSheetDisplayRows(SHEET_NAMES.PRODUCTS);
    var product = null;

    for (var i = 0; i < productRows.length; i++) {
      var row = productRows[i];
      if (row[COL_PRODUCTS.ID] === productId) {
        var mp = {};
        try {
          if (row[COL_PRODUCTS.MARKETPLACE_LINKS_JSON]) mp = JSON.parse(row[COL_PRODUCTS.MARKETPLACE_LINKS_JSON]);
        } catch (e) { mp = {}; }

        var ci = {};
        try {
          var rawCi = row.length > COL_PRODUCTS.COLOR_IMAGES_JSON ? row[COL_PRODUCTS.COLOR_IMAGES_JSON] : '';
          if (rawCi) ci = JSON.parse(rawCi);
        } catch (e) { ci = {}; }

        var ms = {};
        try {
          var rawMs = row.length > COL_PRODUCTS.MATERIAL_SPECS_JSON ? row[COL_PRODUCTS.MATERIAL_SPECS_JSON] : '';
          if (rawMs) ms = JSON.parse(rawMs);
        } catch (e) { ms = {}; }

        var hoverUrlDetail = row.length > COL_PRODUCTS.HOVER_IMAGE_URL ? String(row[COL_PRODUCTS.HOVER_IMAGE_URL] || '') : '';

        var basePriceDetail = parseFloat(row[COL_PRODUCTS.BASE_PRICE]) || 0;
        var compareAtPriceDetail = row.length > COL_PRODUCTS.COMPARE_AT_PRICE ? (parseFloat(row[COL_PRODUCTS.COMPARE_AT_PRICE]) || 0) : 0;
        var discountPercentDetail = (compareAtPriceDetail > basePriceDetail) ? Math.round(((compareAtPriceDetail - basePriceDetail) / compareAtPriceDetail) * 100) : 0;

        product = {
          id: row[COL_PRODUCTS.ID],
          name: row[COL_PRODUCTS.NAME],
          name_en: row[COL_PRODUCTS.NAME_EN] || row[COL_PRODUCTS.NAME],
          category: row[COL_PRODUCTS.CATEGORY],
          base_price: basePriceDetail,
          compare_at_price: compareAtPriceDetail,
          discount_percent: discountPercentDetail,
          badge: row[COL_PRODUCTS.BADGE],
          description: row[COL_PRODUCTS.DESCRIPTION],
          description_en: row[COL_PRODUCTS.DESCRIPTION_EN] || row[COL_PRODUCTS.DESCRIPTION],
          weight_gram: parseInt(row[COL_PRODUCTS.WEIGHT_GRAM], 10) || 300,
          marketplace_links: mp,
          marketplace_links_json: row[COL_PRODUCTS.MARKETPLACE_LINKS_JSON] || '{}',
          color_images: ci,
          color_images_json: (row.length > COL_PRODUCTS.COLOR_IMAGES_JSON ? row[COL_PRODUCTS.COLOR_IMAGES_JSON] : '') || '{}',
          material_specs: ms,
          material_specs_json: (row.length > COL_PRODUCTS.MATERIAL_SPECS_JSON ? row[COL_PRODUCTS.MATERIAL_SPECS_JSON] : '') || '{}',
          hover_image_url: hoverUrlDetail,
          image_url: row[COL_PRODUCTS.IMAGE_URL],
          created_at: row[COL_PRODUCTS.CREATED_AT]
        };
        break;
      }
    }

    if (!product) {
      return { success: false, message: 'Produk dengan ID ' + productId + ' tidak ditemukan' };
    }

    var variantRows = getSheetDisplayRows(SHEET_NAMES.VARIANTS);
    var variants = [];
    var totalStock = 0;

    for (var j = 0; j < variantRows.length; j++) {
      var vRow = variantRows[j];
      if (vRow[COL_VARIANTS.PRODUCT_ID] === productId) {
        var stock = parseInt(vRow[COL_VARIANTS.STOCK], 10) || 0;
        totalStock += stock;
        var vImg = vRow.length > COL_VARIANTS.IMAGE_URL ? (vRow[COL_VARIANTS.IMAGE_URL] || '') : '';
        variants.push({
          variant_id: vRow[COL_VARIANTS.VARIANT_ID],
          product_id: productId,
          sku: vRow[COL_VARIANTS.SKU],
          color: vRow[COL_VARIANTS.COLOR],
          size: vRow[COL_VARIANTS.SIZE],
          stock: stock,
          image_url: vImg
        });
      }
    }

    product.total_stock = totalStock;

    return {
      success: true,
      product: product,
      variants: variants
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal mengambil detail produk: ' + err.toString()
    };
  }
}

/**
 * Returns all currently active promotional banners and outfit bundling sets.
 */
function getActiveCampaigns() {
  try {
    var rows = getSheetDisplayRows(SHEET_NAMES.CAMPAIGNS);
    var activeCampaigns = [];

    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var isActive = String(row[COL_CAMPAIGNS.IS_ACTIVE]).toUpperCase() === 'TRUE';
      if (!isActive) continue;

      var bundleItems = [];
      try {
        var jsonStr = row[COL_CAMPAIGNS.BUNDLE_ITEMS_JSON];
        if (jsonStr) {
          bundleItems = JSON.parse(jsonStr);
        }
      } catch (e) {
        bundleItems = [];
      }

      var imageUrl = '';
      if (bundleItems.length > 0 && bundleItems[0].bundle_image_url) {
        imageUrl = bundleItems[0].bundle_image_url;
      }

      var normPrice = parseFloat(row[COL_CAMPAIGNS.NORMAL_PRICE]) || 0;
      var bndPrice = parseFloat(row[COL_CAMPAIGNS.BUNDLE_PRICE]) || 0;

      activeCampaigns.push({
        campaign_id: row[COL_CAMPAIGNS.CAMPAIGN_ID],
        banner_title: row[COL_CAMPAIGNS.BANNER_TITLE],
        banner_desc: row[COL_CAMPAIGNS.BANNER_DESC],
        ends_at: row[COL_CAMPAIGNS.ENDS_AT],
        is_active: true,
        bundle_items: bundleItems,
        items: bundleItems,
        image_url: imageUrl,
        normal_price: normPrice,
        bundle_price: bndPrice,
        savings: normPrice - bndPrice
      });
    }

    var flashSaleObj = activeCampaigns.length > 0
      ? {
          title: activeCampaigns[0].banner_title,
          ends_at: activeCampaigns[0].ends_at
        }
      : { title: 'Seasonal Curation', ends_at: '2026-12-31 23:59:59' };

    return {
      success: true,
      campaigns: activeCampaigns,
      bundles: activeCampaigns,
      flashSale: flashSaleObj
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal mengambil kampanye aktif: ' + err.toString(),
      campaigns: [],
      bundles: []
    };
  }
}

/**
 * Validates a coupon code against minimum spend and promo rules engine:
 * PERCENT, FIXED, BOGO, CHANNEL_EXCLUSIVE, SOCIAL_FOLLOW, FREE_SHIPPING.
 */
function validateCoupon(code, subtotal, context) {
  try {
    if (!code) {
      return { success: false, valid: false, discount: 0, message: 'Kode kupon wajib diisi' };
    }

    context = context || {};
    var cleanCode = String(code).trim().toUpperCase();
    subtotal = parseFloat(subtotal) || 0;

    var rows = getSheetDisplayRows(SHEET_NAMES.COUPONS);
    var matchedCoupon = null;

    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var cCode = String(row[COL_COUPONS.CODE]).trim().toUpperCase();
      if (cCode === cleanCode) {
        var rawRules = row.length > COL_COUPONS.RULES_JSON ? (row[COL_COUPONS.RULES_JSON] || '{}') : '{}';
        var parsedRules = {};
        try {
          parsedRules = rawRules ? JSON.parse(rawRules) : {};
        } catch (e) {
          parsedRules = {};
        }
        matchedCoupon = {
          code: cCode,
          discount_type: String(row[COL_COUPONS.DISCOUNT_TYPE] || 'PERCENT').trim().toUpperCase(),
          discount_value: parseFloat(row[COL_COUPONS.DISCOUNT_VALUE]) || 0,
          min_spend: parseFloat(row[COL_COUPONS.MIN_SPEND]) || 0,
          description: row[COL_COUPONS.DESCRIPTION],
          is_active: String(row[COL_COUPONS.IS_ACTIVE]).toUpperCase() === 'TRUE',
          rules: parsedRules,
          rules_json: rawRules
        };
        break;
      }
    }

    if (!matchedCoupon) {
      return { success: false, valid: false, discount: 0, message: 'Kode kupon ' + cleanCode + ' tidak ditemukan' };
    }

    if (!matchedCoupon.is_active) {
      return { success: false, valid: false, discount: 0, message: 'Kupon promo sudah tidak aktif' };
    }

    if (subtotal < matchedCoupon.min_spend) {
      var deficit = matchedCoupon.min_spend - subtotal;
      return {
        success: false,
        valid: false,
        discount: 0,
        message: 'Minimal pembelanjaan untuk kupon ini adalah Rp ' + matchedCoupon.min_spend.toLocaleString('id-ID') + ' (kurang Rp ' + deficit.toLocaleString('id-ID') + ')'
      };
    }

    var dType = matchedCoupon.discount_type;
    var rules = matchedCoupon.rules || {};
    var discountAmount = 0;
    var shippingDiscount = 0;
    var isFreeShippingPromo = false;

    if (dType === 'PERCENT' || dType === 'PERCENTAGE') {
      discountAmount = Math.round((subtotal * matchedCoupon.discount_value) / 100);
      if (rules.max_discount && parseFloat(rules.max_discount) > 0) {
        discountAmount = Math.min(discountAmount, parseFloat(rules.max_discount));
      }
    } else if (dType === 'FIXED') {
      discountAmount = matchedCoupon.discount_value;
    } else if (dType === 'BOGO') {
      var cartItems = Array.isArray(context.items) ? context.items : [];
      if (cartItems.length === 0) {
        return {
          success: false,
          valid: false,
          discount: 0,
          message: 'Rincian item keranjang diperlukan untuk menghitung promo Beli X Gratis Y.'
        };
      }

      var buyQty = Math.max(1, parseInt(rules.buy_qty, 10) || 1);
      var getQty = Math.max(1, parseInt(rules.get_qty, 10) || 1);
      var rewardPct = Math.min(100, Math.max(0, parseFloat(rules.reward_discount_pct !== undefined ? rules.reward_discount_pct : (matchedCoupon.discount_value || 100)) || 100));
      var eligibleCats = Array.isArray(rules.eligible_categories) ? rules.eligible_categories.map(function(x) { return String(x).toLowerCase(); }) : [];
      var eligibleProds = Array.isArray(rules.eligible_products) ? rules.eligible_products.map(function(x) { return String(x).toUpperCase(); }) : [];

      var prodCatMap = {};
      var needCatLookup = false;
      for (var ci = 0; ci < cartItems.length; ci++) {
        if (!cartItems[ci].category && eligibleCats.length > 0) {
          needCatLookup = true;
          break;
        }
      }
      if (needCatLookup) {
        var prodRows = getSheetDisplayRows(SHEET_NAMES.PRODUCTS);
        for (var pr = 0; pr < prodRows.length; pr++) {
          prodCatMap[prodRows[pr][COL_PRODUCTS.ID]] = String(prodRows[pr][COL_PRODUCTS.CATEGORY] || '').toLowerCase();
        }
      }

      var eligibleUnitPrices = [];
      for (var it = 0; it < cartItems.length; it++) {
        var item = cartItems[it];
        var pid = String(item.product_id || '').toUpperCase();
        var cat = String(item.category || prodCatMap[item.product_id] || '').toLowerCase();
        var qty = Math.max(1, parseInt(item.quantity !== undefined ? item.quantity : item.qty, 10) || 1);
        var unitPrice = parseFloat(item.price !== undefined ? item.price : item.base_price) || 0;

        var catOk = eligibleCats.length === 0 || eligibleCats.indexOf(cat) > -1;
        var prodOk = eligibleProds.length === 0 || eligibleProds.indexOf(pid) > -1;
        if (catOk && prodOk && unitPrice > 0) {
          for (var q = 0; q < qty; q++) {
            eligibleUnitPrices.push(unitPrice);
          }
        }
      }

      var groupSize = buyQty + getQty;
      if (eligibleUnitPrices.length < groupSize) {
        var needed = groupSize - eligibleUnitPrices.length;
        return {
          success: false,
          valid: false,
          discount: 0,
          message: 'Promo BOGO (' + buyQty + ' + ' + getQty + ') membutuhkan ' + needed + ' item memenuhi syarat lagi di keranjang.'
        };
      }

      eligibleUnitPrices.sort(function(a, b) { return a - b; });
      var freeUnitsCount = Math.floor(eligibleUnitPrices.length / groupSize) * getQty;
      var rewardSum = 0;
      for (var f = 0; f < freeUnitsCount; f++) {
        rewardSum += eligibleUnitPrices[f] * (rewardPct / 100);
      }
      discountAmount = Math.round(rewardSum);
    } else if (dType === 'CHANNEL_EXCLUSIVE') {
      var allowedChannels = Array.isArray(rules.allowed_channels) && rules.allowed_channels.length > 0
        ? rules.allowed_channels.map(function(ch) { return String(ch).trim().toLowerCase(); })
        : ['linktree', 'website'];
      var currentChannel = String(context.channel || 'website').trim().toLowerCase();
      if (currentChannel === 'direct' || currentChannel === 'web' || currentChannel === 'organic') {
        currentChannel = 'website';
      }
      if (allowedChannels.indexOf(currentChannel) === -1) {
        return {
          success: false,
          valid: false,
          discount: 0,
          message: 'Kupon ' + cleanCode + ' hanya berlaku untuk pemesanan via: ' + allowedChannels.join(', ')
        };
      }

      var subType = String(rules.discount_type || 'PERCENT').toUpperCase();
      var subVal = parseFloat(rules.discount_value !== undefined ? rules.discount_value : matchedCoupon.discount_value) || 0;
      if (subType === 'FIXED') {
        discountAmount = subVal;
      } else {
        discountAmount = Math.round((subtotal * subVal) / 100);
      }
    } else if (dType === 'SOCIAL_FOLLOW') {
      var platform = String(rules.platform || 'Instagram');
      var handleTarget = String(rules.account_handle || '@aryastore.id');
      var followerHandle = String(context.social_handle || context.follower_handle || '').trim();
      var socialVerified = context.social_verified === true || followerHandle.length >= 2;
      if (!socialVerified) {
        return {
          success: false,
          valid: false,
          discount: 0,
          requires_social_handle: true,
          platform: platform,
          account_handle: handleTarget,
          message: 'Masukkan username akun ' + platform + ' Anda yang telah mengikuti ' + handleTarget + ' untuk mengklaim promo.'
        };
      }

      var sType = String(rules.discount_type || 'FIXED').toUpperCase();
      var sVal = parseFloat(rules.discount_value !== undefined ? rules.discount_value : matchedCoupon.discount_value) || 0;
      if (sType === 'PERCENT' || sType === 'PERCENTAGE') {
        discountAmount = Math.round((subtotal * sVal) / 100);
      } else {
        discountAmount = sVal;
      }
    } else if (dType === 'FREE_SHIPPING') {
      isFreeShippingPromo = true;
      var maxShipCap = parseFloat(rules.max_shipping_discount !== undefined ? rules.max_shipping_discount : matchedCoupon.discount_value) || 0;
      var ctxShipping = parseFloat(context.shipping_cost) || 0;
      if (ctxShipping > 0) {
        shippingDiscount = maxShipCap > 0 ? Math.min(ctxShipping, maxShipCap) : ctxShipping;
      } else {
        shippingDiscount = maxShipCap;
      }
      discountAmount = 0;
    } else {
      discountAmount = matchedCoupon.discount_value;
    }

    if (discountAmount > subtotal) {
      discountAmount = subtotal;
    }
    if (discountAmount < 0) {
      discountAmount = 0;
    }

    return {
      success: true,
      valid: true,
      discount: discountAmount,
      shipping_discount: shippingDiscount,
      free_shipping: isFreeShippingPromo,
      coupon: {
        code: matchedCoupon.code,
        discount_type: matchedCoupon.discount_type,
        discount_value: matchedCoupon.discount_value,
        min_spend: matchedCoupon.min_spend,
        description: matchedCoupon.description,
        rules: rules,
        rules_json: matchedCoupon.rules_json,
        discount_amount: discountAmount,
        shipping_discount: shippingDiscount,
        free_shipping: isFreeShippingPromo
      }
    };
  } catch (err) {
    return {
      success: false,
      valid: false,
      discount: 0,
      message: 'Gagal memvalidasi kupon: ' + err.toString()
    };
  }
}

/**
 * Creates an order, recomputes authoritative prices, coupons, and shipping server-side,
 * deducts variant stock atomically, records customer history + 24-column province/address data,
 * and generates a sequential invoice ID protected by LockService mutex.
 */
function createOrder(payload) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!payload) {
      return { success: false, message: 'Data pesanan kosong' };
    }

    var customerName = (payload.customer_name || '').trim();
    var rawPhone = (payload.whatsapp_no || '').trim();
    var cleanPhone = normalizePhoneNumber(rawPhone);

    if (!customerName || !cleanPhone) {
      return { success: false, message: 'Nama pelanggan dan nomor WhatsApp wajib diisi' };
    }

    var items = payload.items || [];
    if (!Array.isArray(items) || items.length === 0) {
      return { success: false, message: 'Keranjang belanja Anda masih kosong' };
    }

    var ss = getSpreadsheet();
    if (!ss) {
      return { success: false, message: 'Spreadsheet database tidak dapat diakses' };
    }

    var ordersSheet = ss.getSheetByName(SHEET_NAMES.ORDERS);
    var variantsSheet = ss.getSheetByName(SHEET_NAMES.VARIANTS);
    var customersSheet = ss.getSheetByName(SHEET_NAMES.CUSTOMERS);
    var productsSheet = ss.getSheetByName(SHEET_NAMES.PRODUCTS);
    var campaignsSheet = ss.getSheetByName(SHEET_NAMES.CAMPAIGNS);

    if (!ordersSheet || !variantsSheet || !customersSheet || !productsSheet) {
      return { success: false, message: 'Struktur sheet transaksi belum lengkap' };
    }

    // Load authoritative product prices, categories, and weights
    var productRows = getSheetDisplayRows(SHEET_NAMES.PRODUCTS);
    var productMap = {};
    for (var p = 0; p < productRows.length; p++) {
      var pRow = productRows[p];
      productMap[pRow[COL_PRODUCTS.ID]] = {
        id: pRow[COL_PRODUCTS.ID],
        name: pRow[COL_PRODUCTS.NAME],
        name_en: pRow[COL_PRODUCTS.NAME_EN] || pRow[COL_PRODUCTS.NAME],
        category: pRow[COL_PRODUCTS.CATEGORY] || '',
        base_price: parseFloat(pRow[COL_PRODUCTS.BASE_PRICE]) || 0,
        weight_gram: parseInt(pRow[COL_PRODUCTS.WEIGHT_GRAM], 10) || 300
      };
    }

    // 1. Validate variant SKUs, stock sufficiency, and authoritative unit prices BEFORE mutating stock
    var variantDataRange = variantsSheet.getDataRange();
    var variantValues = variantDataRange.getDisplayValues();
    var stockDeductions = [];
    var verifiedItems = [];
    var totalWeightGram = 0;

    // Track simulated remaining stock per row in case the same SKU appears twice in payload.items
    var rowStockTracker = {};

    for (var it = 0; it < items.length; it++) {
      var item = items[it];
      var requestedQty = Math.max(1, parseInt(item.quantity !== undefined ? item.quantity : item.qty, 10) || 1);
      var skuToFind = String(item.sku || '').trim();
      var varIdToFind = String(item.variant_id || '').trim();
      var foundRowIndex = -1;
      var currentStock = 0;
      var matchedPid = String(item.product_id || '').trim();

      for (var vr = 1; vr < variantValues.length; vr++) {
        var rowSku = String(variantValues[vr][COL_VARIANTS.SKU] || '').trim();
        var rowVarId = String(variantValues[vr][COL_VARIANTS.VARIANT_ID] || '').trim();
        if ((skuToFind && rowSku === skuToFind) || (varIdToFind && rowVarId === varIdToFind)) {
          foundRowIndex = vr + 1;
          currentStock = rowStockTracker[foundRowIndex] !== undefined
            ? rowStockTracker[foundRowIndex]
            : (parseInt(variantValues[vr][COL_VARIANTS.STOCK], 10) || 0);
          matchedPid = variantValues[vr][COL_VARIANTS.PRODUCT_ID] || matchedPid;
          if (!skuToFind) skuToFind = rowSku;
          if (!varIdToFind) varIdToFind = rowVarId;
          break;
        }
      }

      if (foundRowIndex === -1) {
        return {
          success: false,
          message: 'Varian barang dengan SKU ' + (skuToFind || varIdToFind) + ' tidak ditemukan di sistem'
        };
      }

      if (currentStock < requestedQty) {
        return {
          success: false,
          message: 'Stok tidak mencukupi untuk item ' + (item.name || skuToFind) + ' (' + skuToFind + '). Tersisa: ' + currentStock + ' unit.'
        };
      }

      var prodInfo = productMap[matchedPid];
      if (!prodInfo) {
        return {
          success: false,
          message: 'Data produk induk (' + matchedPid + ') untuk SKU ' + skuToFind + ' tidak ditemukan.'
        };
      }

      rowStockTracker[foundRowIndex] = currentStock - requestedQty;
      stockDeductions.push({
        rowIndex: foundRowIndex,
        newStock: currentStock - requestedQty
      });

      var itemWeight = prodInfo.weight_gram || 300;
      totalWeightGram += itemWeight * requestedQty;

      verifiedItems.push({
        product_id: matchedPid,
        variant_id: varIdToFind,
        sku: skuToFind,
        name: prodInfo.name || item.name,
        name_en: prodInfo.name_en || item.name_en || prodInfo.name,
        category: prodInfo.category,
        color: item.color || '',
        size: item.size || '',
        quantity: requestedQty,
        price: prodInfo.base_price,
        base_price: prodInfo.base_price,
        weight_gram: itemWeight,
        subtotal: prodInfo.base_price * requestedQty
      });
    }

    // Apply verified active bundle pricing if full bundle SKU sets are present in verifiedItems
    var verifiedSubtotal = 0;
    for (var vi = 0; vi < verifiedItems.length; vi++) {
      verifiedSubtotal += verifiedItems[vi].subtotal;
    }

    if (campaignsSheet) {
      var campRows = getSheetDisplayRows(SHEET_NAMES.CAMPAIGNS);
      var remainingQtyByPid = {};
      for (var rq = 0; rq < verifiedItems.length; rq++) {
        var rPid = verifiedItems[rq].product_id;
        remainingQtyByPid[rPid] = (remainingQtyByPid[rPid] || 0) + verifiedItems[rq].quantity;
      }

      for (var cb = 0; cb < campRows.length; cb++) {
        var cRow = campRows[cb];
        if (String(cRow[COL_CAMPAIGNS.IS_ACTIVE]).toUpperCase() !== 'TRUE') continue;
        var normP = parseFloat(cRow[COL_CAMPAIGNS.NORMAL_PRICE]) || 0;
        var bndP = parseFloat(cRow[COL_CAMPAIGNS.BUNDLE_PRICE]) || 0;
        if (bndP <= 0 || normP <= bndP) continue;

        var bItems = [];
        try {
          bItems = JSON.parse(cRow[COL_CAMPAIGNS.BUNDLE_ITEMS_JSON] || '[]');
        } catch (e) {
          bItems = [];
        }
        if (!Array.isArray(bItems) || bItems.length === 0) continue;

        // Determine how many complete bundle sets fit in remaining item quantities
        var bundleSets = 999999;
        for (var bi = 0; bi < bItems.length; bi++) {
          var reqPid = bItems[bi].product_id;
          var reqPerSet = Math.max(1, parseInt(bItems[bi].quantity, 10) || 1);
          var avail = remainingQtyByPid[reqPid] || 0;
          var possible = Math.floor(avail / reqPerSet);
          if (possible < bundleSets) bundleSets = possible;
        }

        if (bundleSets > 0 && bundleSets < 999999) {
          var normalSetSum = 0;
          for (var bi2 = 0; bi2 < bItems.length; bi2++) {
            var pInf = productMap[bItems[bi2].product_id];
            var qPerSet = Math.max(1, parseInt(bItems[bi2].quantity, 10) || 1);
            if (pInf) {
              normalSetSum += pInf.base_price * qPerSet;
              remainingQtyByPid[bItems[bi2].product_id] -= bundleSets * qPerSet;
            }
          }
          var savingsPerSet = Math.max(0, normalSetSum - bndP);
          verifiedSubtotal = Math.max(0, verifiedSubtotal - (savingsPerSet * bundleSets));
        }
      }
    }

    // 2. Parse structured address & province, and validate shipping_cost server-side
    var settings = loadSettingsDictionary();
    var addressObj = {};
    if (payload.customer_address && typeof payload.customer_address === 'object') {
      addressObj = payload.customer_address;
    } else if (payload.customer_address_json) {
      try {
        addressObj = typeof payload.customer_address_json === 'string'
          ? JSON.parse(payload.customer_address_json)
          : payload.customer_address_json;
      } catch (e) {
        addressObj = {};
      }
    }

    var customerProvince = String(payload.customer_province || (addressObj && addressObj.province) || '').trim();
    var shippingMethod = String(payload.shipping_method || 'Reguler (JNE/J&T)').trim();
    var shippingZone = String(payload.shipping_zone || '').trim();
    var countryStr = String((addressObj && addressObj.country) || payload.country_code || 'Indonesia').trim();
    var isIntl = (payload.destination_type === 'international') ||
      (countryStr.toLowerCase() !== 'indonesia' && countryStr.toLowerCase() !== 'id') ||
      ['SINGAPORE', 'MALAYSIA', 'SOUTHEAST_ASIA', 'EAST_ASIA', 'AUSTRALIA_NZ', 'EUROPE', 'NORTH_AMERICA', 'REST_OF_WORLD', 'INTERNATIONAL_SEA', 'INTERNATIONAL_GLOBAL'].indexOf(shippingZone.toUpperCase()) > -1;

    if (!shippingZone) {
      shippingZone = isIntl ? 'INTERNATIONAL_GLOBAL' : mapProvinceToZone_(customerProvince);
    }
    if (!customerProvince) {
      customerProvince = isIntl ? ('Internasional (' + countryStr + ')') : inferProvinceFromZone_(shippingZone);
    }

    var shippingCost = 0;
    var isPickup = shippingMethod.toLowerCase().indexOf('ambil di') > -1 || shippingMethod.toUpperCase() === 'STORE';
    var isJastip = payload.is_jastip === true || shippingMethod.toLowerCase().indexOf('jastip') > -1;

    if (isPickup) {
      shippingCost = 0;
    } else if (isJastip) {
      var jastipCfg = {};
      try {
        jastipCfg = JSON.parse(settings['JASTIP_CONFIG_JSON'] || '{}');
      } catch (e) {
        jastipCfg = {};
      }
      var jastipCalc = calculateJastipFee_(verifiedSubtotal, totalWeightGram, isIntl, jastipCfg);
      shippingCost = jastipCalc.totalCost;
    } else {
      var freeThreshold = parseFloat(settings['FREE_SHIPPING_THRESHOLD_IDR']) || 1500000;
      var clientShipCost = Math.max(0, parseFloat(payload.shipping_cost) || 0);
      var hasLiveCarrier = Boolean((settings['RAJAONGKIR_API_KEY'] || '').trim() || (settings['BITESHIP_API_KEY'] || '').trim());

      var zoneMatrix = { zones: {} };
      try {
        if (settings['SHIPPING_RATES_JSON']) zoneMatrix = JSON.parse(settings['SHIPPING_RATES_JSON']);
      } catch (e) {}
      var zoneKey = isIntl ? (zoneMatrix.zones[shippingZone] ? shippingZone : 'INTERNATIONAL_GLOBAL') : (zoneMatrix.zones[shippingZone] ? shippingZone : mapProvinceToZone_(customerProvince));
      var zoneCfg = (zoneMatrix.zones && zoneMatrix.zones[zoneKey]) || (isIntl ? { flat: 350000, perKg: 200000 } : { flat: 15000, perKg: 10000 });
      var weightKg = Math.max(1, Math.ceil(Math.max(200, totalWeightGram) / 1000));
      var matrixCost = (parseFloat(zoneCfg.flat) || 15000) + Math.max(0, weightKg - 1) * (parseFloat(zoneCfg.perKg) || 10000);

      if (!isIntl && verifiedSubtotal >= freeThreshold) {
        var isNextDay = shippingMethod.toLowerCase().indexOf('yes') > -1 || shippingMethod.toLowerCase().indexOf('next day') > -1;
        shippingCost = isNextDay ? Math.max(15000, clientShipCost) : 0;
      } else if (hasLiveCarrier && clientShipCost > 0) {
        shippingCost = clientShipCost;
      } else {
        shippingCost = clientShipCost >= matrixCost ? clientShipCost : matrixCost;
      }
    }

    // 3. Server-side coupon validation (prevent discount tampering)
    var couponCode = String(payload.coupon_code || '').trim().toUpperCase();
    var couponDiscount = 0;
    if (couponCode) {
      var couponRes = validateCoupon(couponCode, verifiedSubtotal, {
        items: verifiedItems,
        channel: payload.channel || payload.utm_source || 'website',
        shipping_cost: shippingCost,
        social_handle: payload.social_handle || ''
      });
      if (!couponRes || !couponRes.valid) {
        return {
          success: false,
          message: couponRes && couponRes.message ? couponRes.message : 'Kode kupon tidak valid untuk pesanan ini.'
        };
      }
      if (couponRes.free_shipping) {
        couponDiscount = Math.min(shippingCost, parseFloat(couponRes.shipping_discount) || shippingCost);
      } else {
        couponDiscount = parseFloat(couponRes.discount) || 0;
      }
    }

    var grandTotal = Math.max(0, verifiedSubtotal - couponDiscount + shippingCost);

    // 4. Commit inventory deductions now that all price, coupon, and shipping validations passed
    for (var sd = 0; sd < stockDeductions.length; sd++) {
      variantsSheet.getRange(stockDeductions[sd].rowIndex, COL_VARIANTS.STOCK + 1).setValue(stockDeductions[sd].newStock);
    }

    // 5. Sequential Mutex ID Generation for Invoice (INV-YYYYMM-XXX)
    var nowStr = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyyMM');
    var targetPrefix = 'INV-' + nowStr + '-';
    var maxSeq = 0;

    var orderLastRow = ordersSheet.getLastRow();
    if (orderLastRow > 1) {
      var invoiceValues = ordersSheet.getRange(2, COL_ORDERS.INVOICE_NO + 1, orderLastRow - 1, 1).getDisplayValues();
      for (var rowIdx = 0; rowIdx < invoiceValues.length; rowIdx++) {
        var existingInv = String(invoiceValues[rowIdx][0]).trim();
        if (existingInv.indexOf(targetPrefix) === 0) {
          var seqNum = parseInt(existingInv.substring(targetPrefix.length), 10);
          if (!isNaN(seqNum) && seqNum > maxSeq) {
            maxSeq = seqNum;
          }
        }
      }
    }

    var nextInvoiceSeq = maxSeq + 1;
    var invoiceNo = targetPrefix + ('000' + nextInvoiceSeq).slice(-3);

    // 6. Customer Directory lookup or insertion
    var customerLastRow = customersSheet.getLastRow();
    var customerId = '';
    var existingCustomerRowIdx = -1;

    if (customerLastRow > 1) {
      var custValues = customersSheet.getRange(2, 1, customerLastRow - 1, customersSheet.getLastColumn()).getDisplayValues();
      for (var c = 0; c < custValues.length; c++) {
        var storedPhone = normalizePhoneNumber(custValues[c][COL_CUSTOMERS.WHATSAPP_NO]);
        if (storedPhone === cleanPhone) {
          customerId = custValues[c][COL_CUSTOMERS.CUSTOMER_ID];
          existingCustomerRowIdx = c + 2;
          break;
        }
      }
    }

    var timestamp = getTimestamp();

    if (existingCustomerRowIdx > 0) {
      var currentOrderCount = parseInt(customersSheet.getRange(existingCustomerRowIdx, COL_CUSTOMERS.TOTAL_ORDERS + 1).getValue(), 10) || 0;
      customersSheet.getRange(existingCustomerRowIdx, COL_CUSTOMERS.TOTAL_ORDERS + 1).setValue(currentOrderCount + 1);
    } else {
      var newCustSeq = Math.max(1, customerLastRow);
      customerId = 'CST-' + ('000' + newCustSeq).slice(-3);
      customersSheet.appendRow([
        customerId,
        customerName,
        cleanPhone,
        1,
        0,
        timestamp,
        payload.notes || ''
      ]);
    }

    // 7. Append Order record (full 24-column schema including province & structured address JSON)
    var currencyCode = payload.currency_code || 'IDR';
    var exchangeRate = parseFloat(payload.exchange_rate) || 1;
    var utmSource = payload.utm_source || 'direct';

    if (addressObj && typeof addressObj === 'object') {
      if (!addressObj.province) addressObj.province = customerProvince;
      if (isJastip && payload.jastip_payment_mode) {
        addressObj.jastip_payment_mode = payload.jastip_payment_mode;
      }
      if (isJastip && payload.jastip_note) {
        addressObj.jastip_note = payload.jastip_note;
      }
    }
    var addressJsonStr = JSON.stringify(addressObj || {});
    var initialShipNotes = payload.jastip_note ? ('[Jastip ' + (payload.jastip_payment_mode || 'FULL_PREPAID') + '] ' + payload.jastip_note) : '';

    var newOrderRow = [
      invoiceNo,
      timestamp,
      customerId,
      customerName,
      cleanPhone,
      JSON.stringify(verifiedItems),
      verifiedSubtotal,
      couponCode,
      couponDiscount,
      shippingMethod,
      shippingCost,
      grandTotal,
      '', // payment_proof_url initially empty
      'Menunggu Pembayaran',
      shippingZone,
      currencyCode,
      exchangeRate,
      utmSource,
      '',
      'Belum Dikirim',
      '',
      initialShipNotes,
      customerProvince,
      addressJsonStr
    ];

    ordersSheet.appendRow(newOrderRow);
    SpreadsheetApp.flush();

    logAudit('Customer', 'Orders', 'Pesanan baru berhasil dibuat: ' + invoiceNo + ' (' + currencyCode + ' ' + grandTotal + ', ' + customerProvince + ') oleh ' + customerName);
    logEvent('wa_checkout', {
      invoice_no: invoiceNo,
      grand_total: grandTotal,
      currency: currencyCode,
      utm_source: utmSource,
      province: customerProvince
    });

    return {
      success: true,
      invoice_no: invoiceNo,
      customer_id: customerId,
      subtotal: verifiedSubtotal,
      coupon_discount: couponDiscount,
      shipping_cost: shippingCost,
      grand_total: grandTotal,
      customer_province: customerProvince,
      status: 'Menunggu Pembayaran',
      message: 'Pesanan berhasil dibuat dengan nomor invoice ' + invoiceNo
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal memproses pesanan: ' + err.toString()
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Searches and returns order status and line items for self-service customer tracking.
 */
function lookupOrder(invoiceNo, whatsappNo) {
  try {
    if (!invoiceNo || !whatsappNo) {
      return { success: false, message: 'Nomor invoice dan nomor WhatsApp wajib diisi' };
    }

    var cleanInv = String(invoiceNo).trim().toUpperCase();
    var cleanPhone = normalizePhoneNumber(whatsappNo);

    var orderRows = getSheetDisplayRows(SHEET_NAMES.ORDERS);
    var foundOrder = null;

    for (var i = 0; i < orderRows.length; i++) {
      var row = orderRows[i];
      var rInv = String(row[COL_ORDERS.INVOICE_NO]).trim().toUpperCase();
      var rPhone = normalizePhoneNumber(row[COL_ORDERS.WHATSAPP_NO]);

      if (rInv === cleanInv) {
        if (rPhone !== cleanPhone) {
          return {
            success: false,
            message: 'Nomor WhatsApp tidak cocok dengan nomor yang terdaftar pada invoice ' + cleanInv
          };
        }

        var parsedItems = [];
        try {
          parsedItems = JSON.parse(row[COL_ORDERS.ITEMS_JSON]);
        } catch (e) {
          parsedItems = [];
        }

        var rawAddr = row.length > COL_ORDERS.ADDRESS_JSON ? (row[COL_ORDERS.ADDRESS_JSON] || '{}') : '{}';
        var parsedAddr = {};
        try {
          parsedAddr = rawAddr ? JSON.parse(rawAddr) : {};
        } catch (e) {
          parsedAddr = {};
        }
        var custProv = row.length > COL_ORDERS.PROVINCE && row[COL_ORDERS.PROVINCE]
          ? row[COL_ORDERS.PROVINCE]
          : (parsedAddr.province || inferProvinceFromZone_(row[COL_ORDERS.SHIPPING_ZONE]));

        foundOrder = {
          invoice_no: row[COL_ORDERS.INVOICE_NO],
          created_at: row[COL_ORDERS.CREATED_AT],
          customer_id: row[COL_ORDERS.CUSTOMER_ID],
          customer_name: row[COL_ORDERS.CUSTOMER_NAME],
          whatsapp_no: row[COL_ORDERS.WHATSAPP_NO],
          items: parsedItems,
          subtotal: parseFloat(row[COL_ORDERS.SUBTOTAL]) || 0,
          coupon_code: row[COL_ORDERS.COUPON_CODE],
          coupon_discount: parseFloat(row[COL_ORDERS.COUPON_DISCOUNT]) || 0,
          shipping_method: row[COL_ORDERS.SHIPPING_METHOD],
          shipping_cost: parseFloat(row[COL_ORDERS.SHIPPING_COST]) || 0,
          grand_total: parseFloat(row[COL_ORDERS.GRAND_TOTAL]) || 0,
          payment_proof_url: row[COL_ORDERS.PAYMENT_PROOF_URL],
          status: row[COL_ORDERS.STATUS],
          shipping_zone: row[COL_ORDERS.SHIPPING_ZONE] || 'DOMESTIK',
          currency_code: row[COL_ORDERS.CURRENCY_CODE] || 'IDR',
          exchange_rate: parseFloat(row[COL_ORDERS.EXCHANGE_RATE]) || 1,
          utm_source: row[COL_ORDERS.UTM_SOURCE] || 'direct',
          tracking_number: row[COL_ORDERS.TRACKING_NUMBER] || '',
          shipping_status: row[COL_ORDERS.SHIPPING_STATUS] || (row[COL_ORDERS.STATUS] === 'Selesai' ? 'Terkirim' : (row[COL_ORDERS.STATUS] === 'Dikirim' ? 'Dalam Pengiriman' : 'Belum Dikirim')),
          shipped_at: row[COL_ORDERS.SHIPPED_AT] || '',
          shipping_notes: row[COL_ORDERS.SHIPPING_NOTES] || '',
          customer_province: custProv,
          customer_address: parsedAddr,
          customer_address_json: rawAddr
        };
        break;
      }
    }

    if (!foundOrder) {
      return { success: false, message: 'Pesanan dengan nomor invoice ' + cleanInv + ' tidak ditemukan' };
    }

    var returnRows = getSheetDisplayRows(SHEET_NAMES.RETURNS);
    var returnList = [];

    for (var r = 0; r < returnRows.length; r++) {
      var retRow = returnRows[r];
      if (String(retRow[COL_RETURNS.INVOICE_NO]).trim().toUpperCase() === cleanInv) {
        returnList.push({
          return_id: retRow[COL_RETURNS.RETURN_ID],
          reason: retRow[COL_RETURNS.REASON],
          requested_size: retRow[COL_RETURNS.REQUESTED_SIZE],
          status: retRow[COL_RETURNS.STATUS],
          admin_notes: retRow[COL_RETURNS.ADMIN_NOTES]
        });
      }
    }

    return {
      success: true,
      order: foundOrder,
      returns: returnList
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal mencari pesanan: ' + err.toString()
    };
  }
}

/**
 * Uploads a base64-encoded payment proof receipt to Google Drive after verifying WhatsApp ownership.
 * Sets public view permissions, and saves direct embed lh3 URL to the Orders sheet.
 */
function uploadPaymentProof(invoiceNo, base64Data, mimeType, fileName, whatsappNo) {
  try {
    if (!invoiceNo || !base64Data) {
      return { success: false, message: 'Nomor invoice dan file bukti pembayaran wajib disediakan' };
    }

    if (!whatsappNo || String(whatsappNo).trim() === '') {
      return { success: false, message: 'Nomor WhatsApp wajib disertakan untuk verifikasi kepemilikan pesanan.' };
    }

    var cleanInv = String(invoiceNo).trim().toUpperCase();
    var cleanPhone = normalizePhoneNumber(whatsappNo);

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var ordersSheet = ss.getSheetByName(SHEET_NAMES.ORDERS);
    if (!ordersSheet) return { success: false, message: 'Sheet Orders tidak ditemukan' };

    var lastRow = ordersSheet.getLastRow();
    if (lastRow <= 1) return { success: false, message: 'Data pesanan kosong' };

    var orderRows = ordersSheet.getRange(2, 1, lastRow - 1, ordersSheet.getLastColumn()).getDisplayValues();
    var targetRowIndex = -1;
    var registeredPhone = '';

    for (var i = 0; i < orderRows.length; i++) {
      if (String(orderRows[i][COL_ORDERS.INVOICE_NO]).trim().toUpperCase() === cleanInv) {
        targetRowIndex = i + 2;
        registeredPhone = normalizePhoneNumber(orderRows[i][COL_ORDERS.WHATSAPP_NO]);
        break;
      }
    }

    if (targetRowIndex === -1) {
      return { success: false, message: 'Pesanan ' + cleanInv + ' tidak ditemukan' };
    }

    if (!cleanPhone || cleanPhone !== registeredPhone) {
      logAudit('System', 'Security', 'Penolakan unggah bukti transfer untuk ' + cleanInv + ': nomor WhatsApp tidak cocok.');
      return {
        success: false,
        message: 'Nomor WhatsApp tidak cocok dengan nomor yang terdaftar pada invoice ' + cleanInv
      };
    }

    var cleanBase64 = base64Data;
    if (cleanBase64.indexOf(',') > -1) {
      cleanBase64 = cleanBase64.split(',')[1];
    }

    mimeType = mimeType || 'image/jpeg';
    fileName = fileName || ('bukti_bayar_' + cleanInv + '.jpg');

    var decodedBytes;
    try {
      decodedBytes = Utilities.base64Decode(cleanBase64);
    } catch (e) {
      return { success: false, message: 'Format base64 gambar tidak valid' };
    }

    var blob = Utilities.newBlob(decodedBytes, mimeType, fileName);

    var settings = loadSettingsDictionary();
    var folderName = settings['DRIVE_FOLDER_NAME'] || 'ARYASTORE_PAYMENTS';

    if (typeof DriveApp !== 'undefined') {
      var folderIterator = DriveApp.getFoldersByName(folderName);
      var targetFolder = folderIterator.hasNext() ? folderIterator.next() : DriveApp.createFolder(folderName);

      var driveFile = targetFolder.createFile(blob);
      driveFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      var fileId = driveFile.getId();
      var directEmbedUrl = 'https://lh3.googleusercontent.com/d/' + fileId + '=w1200';

      ordersSheet.getRange(targetRowIndex, COL_ORDERS.PAYMENT_PROOF_URL + 1).setValue(directEmbedUrl);
      ordersSheet.getRange(targetRowIndex, COL_ORDERS.STATUS + 1).setValue('Bukti Diupload');
      SpreadsheetApp.flush();

      logAudit('Customer', 'Orders', 'Bukti transfer diunggah untuk invoice ' + cleanInv + ' (Drive File ID: ' + fileId + ')');

      return {
        success: true,
        fileId: fileId,
        url: directEmbedUrl,
        proof_url: directEmbedUrl,
        driveViewUrl: driveFile.getUrl(),
        status: 'Bukti Diupload',
        message: 'Bukti pembayaran berhasil diunggah. Tim admin akan segera memverifikasi pembayaran Anda.'
      };
    } else {
      var simulatedUrl = 'https://drive.google.com/file/d/simulated_' + cleanInv + '/view';
      ordersSheet.getRange(targetRowIndex, COL_ORDERS.PAYMENT_PROOF_URL + 1).setValue(simulatedUrl);
      ordersSheet.getRange(targetRowIndex, COL_ORDERS.STATUS + 1).setValue('Bukti Diupload');
      SpreadsheetApp.flush();

      return {
        success: true,
        fileId: 'simulated_' + cleanInv,
        url: simulatedUrl,
        proof_url: simulatedUrl,
        status: 'Bukti Diupload',
        message: 'Bukti pembayaran tercatat (Mode Simulasi).'
      };
    }
  } catch (err) {
    return {
      success: false,
      message: 'Gagal mengunggah bukti pembayaran: ' + err.toString()
    };
  }
}

/**
 * Uploads a product or variant color photograph directly to Google Drive (folder ARYASTORE_PRODUCTS).
 * Returns direct embeddable lh3.googleusercontent.com URLs for reliable cross-origin rendering.
 * Protected by RBAC (Super Admin, Store Manager).
 * 
 * @param {string} base64Data
 * @param {string} mimeType
 * @param {string} fileName
 * @param {string} productId
 * @param {string} colorLabel
 * @param {string} role
 */
function uploadProductImage(base64Data, mimeType, fileName, productId, colorLabel, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Pengunggahan foto produk hanya untuk Admin/Manager.' };
    }

    if (!base64Data) {
      return { success: false, message: 'Data foto base64 wajib disertakan' };
    }

    var cleanBase64 = base64Data;
    if (cleanBase64.indexOf(',') > -1) {
      cleanBase64 = cleanBase64.split(',')[1];
    }

    mimeType = mimeType || 'image/jpeg';
    var ext = mimeType.indexOf('png') > -1 ? '.png' : (mimeType.indexOf('webp') > -1 ? '.webp' : '.jpg');
    var safeColor = (colorLabel || 'main').toLowerCase().replace(/[^a-z0-9]/g, '_');
    var autoName = (productId || 'PRD') + '_' + safeColor + '_' + new Date().getTime() + ext;
    fileName = fileName || autoName;

    var decodedBytes;
    try {
      decodedBytes = Utilities.base64Decode(cleanBase64);
    } catch (e) {
      return { success: false, message: 'Format base64 gambar tidak valid' };
    }

    var blob = Utilities.newBlob(decodedBytes, mimeType, fileName);

    var settings = loadSettingsDictionary();
    var folderName = settings['DRIVE_PRODUCTS_FOLDER_NAME'] || 'ARYASTORE_PRODUCTS';

    if (typeof DriveApp !== 'undefined') {
      var folderIterator = DriveApp.getFoldersByName(folderName);
      var targetFolder = folderIterator.hasNext() ? folderIterator.next() : DriveApp.createFolder(folderName);

      var driveFile = targetFolder.createFile(blob);
      driveFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      var fileId = driveFile.getId();

      var directImageUrl = 'https://lh3.googleusercontent.com/d/' + fileId + '=w1000';
      var directThumbUrl = 'https://drive.google.com/thumbnail?id=' + fileId + '&sz=w1000';

      logAudit(role, 'Products', 'Foto produk baru diunggah ke Google Drive: ' + fileName + ' (ID: ' + fileId + ', Warna: ' + (colorLabel || 'Utama') + ')');

      return {
        success: true,
        fileId: fileId,
        imageUrl: directImageUrl,
        thumbnailUrl: directThumbUrl,
        driveViewUrl: driveFile.getUrl(),
        message: 'Foto berhasil diunggah ke Google Drive (' + folderName + ').'
      };
    } else {
      var simId = 'sim_prod_' + (productId || 'PRD') + '_' + new Date().getTime();
      var simUrl = 'https://lh3.googleusercontent.com/d/' + simId + '=w1000';
      return {
        success: true,
        fileId: simId,
        imageUrl: simUrl,
        thumbnailUrl: simUrl,
        driveViewUrl: 'https://drive.google.com/file/d/' + simId + '/view',
        message: 'Foto tercatat (Mode Simulasi).'
      };
    }
  } catch (err) {
    return {
      success: false,
      message: 'Gagal mengunggah foto produk: ' + err.toString()
    };
  }
}

/**
 * Submits a size exchange or return request, generating sequential RTR-YYYYMM-XXX ID via mutex.
 */
function submitReturn(payload) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!payload || !payload.invoice_no || !payload.reason) {
      return { success: false, message: 'Nomor invoice dan alasan pengajuan retur wajib diisi' };
    }

    var cleanInv = String(payload.invoice_no).trim().toUpperCase();

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var returnsSheet = ss.getSheetByName(SHEET_NAMES.RETURNS);
    if (!returnsSheet) return { success: false, message: 'Sheet Returns tidak ditemukan' };

    var nowStr = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyyMM');
    var targetPrefix = 'RTR-' + nowStr + '-';
    var maxSeq = 0;

    var lastRow = returnsSheet.getLastRow();
    if (lastRow > 1) {
      var returnValues = returnsSheet.getRange(2, COL_RETURNS.RETURN_ID + 1, lastRow - 1, 1).getDisplayValues();
      for (var i = 0; i < returnValues.length; i++) {
        var existingRtr = String(returnValues[i][0]).trim();
        if (existingRtr.indexOf(targetPrefix) === 0) {
          var seqNum = parseInt(existingRtr.substring(targetPrefix.length), 10);
          if (!isNaN(seqNum) && seqNum > maxSeq) {
            maxSeq = seqNum;
          }
        }
      }
    }

    var nextSeq = maxSeq + 1;
    var returnId = targetPrefix + ('000' + nextSeq).slice(-3);

    returnsSheet.appendRow([
      returnId,
      cleanInv,
      payload.customer_name || 'Pelanggan',
      payload.reason || '',
      payload.requested_size || '-',
      'Diajukan',
      'Menunggu peninjauan admin'
    ]);

    SpreadsheetApp.flush();
    logAudit('Customer', 'Returns', 'Pengajuan retur baru: ' + returnId + ' untuk invoice ' + cleanInv);

    return {
      success: true,
      return_id: returnId,
      status: 'Diajukan',
      message: 'Pengajuan retur ' + returnId + ' berhasil dicatat. Tim kami akan segera menghubungi Anda.'
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal mengajukan retur: ' + err.toString()
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Logs a storefront telemetry event for the 4-stage conversion funnel and ad attribution.
 */
function logEvent(eventName, eventData) {
  try {
    var ss = getSpreadsheet();
    if (!ss) return { success: false };
    var sheet = ss.getSheetByName(SHEET_NAMES.EVENT_LOGS);
    if (!sheet) return { success: false };

    var payloadStr = typeof eventData === 'string' ? eventData : JSON.stringify(eventData || {});

    sheet.appendRow([
      getTimestamp(),
      eventName || 'unknown',
      payloadStr
    ]);

    SpreadsheetApp.flush();
    return { success: true };
  } catch (err) {
    return { success: false, error: err.toString() };
  }
}

// ================================================================================
// 5. LIVE SHIPPING INTEGRATION ENDPOINTS (RajaOngkir + Biteship + Matrix)
// ================================================================================

/**
 * Searches shipping destinations across RajaOngkir Komerce or Biteship API with safe matrix fallback.
 */
function searchShippingDestination(query, destinationType, providerPref) {
  try {
    query = (query || '').trim();
    if (!query) {
      return { success: true, provider: 'NONE', destinations: [] };
    }

    destinationType = destinationType || 'domestic';
    providerPref = providerPref || 'AUTO';

    var settings = loadSettingsDictionary();
    var rajaKey = (settings['RAJAONGKIR_API_KEY'] || '').trim();
    var biteshipKey = (settings['BITESHIP_API_KEY'] || '').trim();
    var globalPref = settings['SHIPPING_PROVIDER'] || 'AUTO';

    if (providerPref === 'AUTO') {
      providerPref = globalPref;
    }

    var canUseRaja = (providerPref === 'RAJAONGKIR' || providerPref === 'AUTO') && rajaKey !== '';
    if (canUseRaja && typeof UrlFetchApp !== 'undefined') {
      try {
        var rajaUrl = destinationType === 'international'
          ? 'https://rajaongkir.komerce.id/api/v1/destination/international-destination?search=' + encodeURIComponent(query) + '&limit=10'
          : 'https://rajaongkir.komerce.id/api/v1/destination/domestic-destination?search=' + encodeURIComponent(query) + '&limit=10';

        var resp = UrlFetchApp.fetch(rajaUrl, {
          method: 'get',
          headers: { 'key': rajaKey },
          muteHttpExceptions: true
        });

        if (resp.getResponseCode() === 200) {
          var json = JSON.parse(resp.getContentText());
          var items = json.data || [];
          var mapped = [];

          for (var i = 0; i < items.length; i++) {
            var it = items[i];
            var label = it.label || (it.subdistrict_name ? (it.subdistrict_name + ', ' + it.city_name + ', ' + it.province_name) : (it.country_name || it.name));
            mapped.push({
              id: String(it.id || it.subdistrict_id || it.city_id || it.code),
              label: label,
              postalCode: it.zip_code || it.postal_code || '',
              countryCode: destinationType === 'international' ? (it.code || it.country_code || 'INTL') : 'ID',
              provider: 'RAJAONGKIR'
            });
          }

          if (mapped.length > 0) {
            return {
              success: true,
              provider: 'RAJAONGKIR',
              destinations: mapped
            };
          }
        }
      } catch (errRaja) {
        if (typeof Logger !== 'undefined') Logger.log('RajaOngkir search error: ' + errRaja.toString());
      }
    }

    var canUseBiteship = (providerPref === 'BITESHIP' || providerPref === 'AUTO') && biteshipKey !== '';
    if (canUseBiteship && typeof UrlFetchApp !== 'undefined') {
      try {
        var countryFilter = destinationType === 'international' ? 'ALL' : 'ID';
        var biteUrl = 'https://api.biteship.com/v1/maps/areas?countries=' + countryFilter + '&input=' + encodeURIComponent(query) + '&type=single';

        var respBite = UrlFetchApp.fetch(biteUrl, {
          method: 'get',
          headers: { 'Authorization': 'Bearer ' + biteshipKey },
          muteHttpExceptions: true
        });

        if (respBite.getResponseCode() === 200) {
          var jsonBite = JSON.parse(respBite.getContentText());
          var areas = jsonBite.areas || [];
          var mappedBite = [];

          for (var j = 0; j < areas.length; j++) {
            var ar = areas[j];
            mappedBite.push({
              id: String(ar.id),
              label: ar.name,
              postalCode: String(ar.postal_code || ''),
              countryCode: ar.country_code || (destinationType === 'international' ? 'INTL' : 'ID'),
              provider: 'BITESHIP'
            });
          }

          if (mappedBite.length > 0) {
            return {
              success: true,
              provider: 'BITESHIP',
              destinations: mappedBite
            };
          }
        }
      } catch (errBite) {
        if (typeof Logger !== 'undefined') Logger.log('Biteship search error: ' + errBite.toString());
      }
    }

    var matrixDestinations = [];
    if (destinationType === 'international') {
      var intlCatalog = [
        { id: 'SG', label: 'Singapura (Singapore)', postalCode: '048581', countryCode: 'SG' },
        { id: 'MY', label: 'Malaysia (Kuala Lumpur)', postalCode: '50088', countryCode: 'MY' },
        { id: 'AU', label: 'Australia (Sydney, NSW)', postalCode: '2000', countryCode: 'AU' },
        { id: 'JP', label: 'Jepang (Tokyo)', postalCode: '100-0001', countryCode: 'JP' },
        { id: 'US', label: 'Amerika Serikat (California / New York)', postalCode: '90001', countryCode: 'US' },
        { id: 'GB', label: 'Inggris Raya (London)', postalCode: 'EC1A 1BB', countryCode: 'GB' },
        { id: 'AE', label: 'Uni Emirat Arab (Dubai)', postalCode: '00000', countryCode: 'AE' },
        { id: 'DE', label: 'Jerman (Berlin)', postalCode: '10115', countryCode: 'DE' }
      ];

      for (var k = 0; k < intlCatalog.length; k++) {
        var itl = intlCatalog[k];
        if (itl.label.toLowerCase().indexOf(query.toLowerCase()) > -1 || itl.countryCode.toLowerCase().indexOf(query.toLowerCase()) > -1) {
          matrixDestinations.push({
            id: itl.id,
            label: itl.label,
            postalCode: itl.postalCode,
            countryCode: itl.countryCode,
            provider: 'MATRIX'
          });
        }
      }
    } else {
      var domCatalog = [
        { id: '17470', label: 'Jakarta Selatan, DKI Jakarta', postalCode: '12190', countryCode: 'ID' },
        { id: '17460', label: 'Jakarta Pusat, DKI Jakarta', postalCode: '10110', countryCode: 'ID' },
        { id: '17450', label: 'Jakarta Barat, DKI Jakarta', postalCode: '11470', countryCode: 'ID' },
        { id: '17480', label: 'Jakarta Timur, DKI Jakarta', postalCode: '13330', countryCode: 'ID' },
        { id: '17490', label: 'Jakarta Utara, DKI Jakarta', postalCode: '14240', countryCode: 'ID' },
        { id: '17500', label: 'Kota Bandung, Jawa Barat', postalCode: '40111', countryCode: 'ID' },
        { id: '17600', label: 'Kota Surabaya, Jawa Timur', postalCode: '60111', countryCode: 'ID' },
        { id: '17700', label: 'Kota Semarang, Jawa Tengah', postalCode: '50111', countryCode: 'ID' },
        { id: '17800', label: 'Kota Yogyakarta, DI Yogyakarta', postalCode: '55111', countryCode: 'ID' },
        { id: '17900', label: 'Kota Medan, Sumatera Utara', postalCode: '20111', countryCode: 'ID' },
        { id: '18000', label: 'Kota Denpasar, Bali', postalCode: '80111', countryCode: 'ID' },
        { id: '18100', label: 'Kota Makassar, Sulawesi Selatan', postalCode: '90111', countryCode: 'ID' },
        { id: '18200', label: 'Kota Palembang, Sumatera Selatan', postalCode: '30111', countryCode: 'ID' },
        { id: '18300', label: 'Kota Balikpapan, Kalimantan Timur', postalCode: '76111', countryCode: 'ID' }
      ];

      for (var d = 0; d < domCatalog.length; d++) {
        var ctd = domCatalog[d];
        if (ctd.label.toLowerCase().indexOf(query.toLowerCase()) > -1 || ctd.postalCode.indexOf(query) > -1) {
          matrixDestinations.push({
            id: ctd.id,
            label: ctd.label,
            postalCode: ctd.postalCode,
            countryCode: ctd.countryCode,
            provider: 'MATRIX'
          });
        }
      }
    }

    return {
      success: true,
      provider: 'MATRIX',
      destinations: matrixDestinations
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal mencari destinasi pengiriman: ' + err.toString(),
      destinations: []
    };
  }
}

/**
 * Calculates live shipping rates using RajaOngkir, Biteship, or Matrix fallback.
 * Applies domestic Free Shipping threshold rules cleanly.
 */
function calculateLiveShippingRates(payload) {
  try {
    payload = payload || {};
    var destinationType = payload.destinationType || 'domestic';
    var destinationId = payload.destinationId || '';
    var destinationPostalCode = payload.destinationPostalCode || '';
    var countryCode = payload.countryCode || (destinationType === 'international' ? 'SG' : 'ID');
    var weightGram = Math.max(200, parseInt(payload.weightGram, 10) || 500);
    var subtotalIDR = parseFloat(payload.subtotalIDR) || 0;
    var providerPref = payload.providerPref || 'AUTO';
    var items = payload.items || [];

    var settings = loadSettingsDictionary();
    var rajaKey = (settings['RAJAONGKIR_API_KEY'] || '').trim();
    var biteshipKey = (settings['BITESHIP_API_KEY'] || '').trim();
    var globalPref = settings['SHIPPING_PROVIDER'] || 'AUTO';
    var freeThreshold = parseFloat(settings['FREE_SHIPPING_THRESHOLD_IDR']) || 500000;

    if (providerPref === 'AUTO') {
      providerPref = globalPref;
    }

    var isDomestic = destinationType !== 'international' && (countryCode === 'ID' || !countryCode);
    var isFreeShipping = isDomestic && (subtotalIDR >= freeThreshold);

    var canUseRaja = (providerPref === 'RAJAONGKIR' || providerPref === 'AUTO') && rajaKey !== '' && destinationId !== '';
    if (canUseRaja && typeof UrlFetchApp !== 'undefined') {
      try {
        var originId = settings['RAJAONGKIR_ORIGIN_ID'] || '17470';
        var couriers = isDomestic
          ? (settings['RAJAONGKIR_COURIERS_DOMESTIC'] || 'jne:sicepat:jnt:pos:tiki:anteraja')
          : (settings['RAJAONGKIR_COURIERS_INTL'] || 'pos:jne:tiki');

        var calcUrl = isDomestic
          ? 'https://rajaongkir.komerce.id/api/v1/calculate/domestic-cost'
          : 'https://rajaongkir.komerce.id/api/v1/calculate/international-cost';

        var formBody = 'origin=' + encodeURIComponent(originId) +
          '&destination=' + encodeURIComponent(destinationId) +
          '&weight=' + encodeURIComponent(weightGram) +
          '&courier=' + encodeURIComponent(couriers);

        var resp = UrlFetchApp.fetch(calcUrl, {
          method: 'post',
          headers: {
            'key': rajaKey,
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          payload: formBody,
          muteHttpExceptions: true
        });

        if (resp.getResponseCode() === 200) {
          var rajaData = JSON.parse(resp.getContentText());
          var rawList = rajaData.data || [];
          var rates = [];

          for (var i = 0; i < rawList.length; i++) {
            var courierGroup = rawList[i];
            var cCode = courierGroup.code || courierGroup.courier_code || 'COURIER';
            var cName = courierGroup.name || courierGroup.courier_name || cCode.toUpperCase();
            var costs = courierGroup.costs || [];

            for (var c = 0; c < costs.length; c++) {
              var sCost = costs[c];
              var service = sCost.service || sCost.service_name || 'Standard';
              var priceVal = 0;
              var etdVal = '-';

              if (sCost.cost && sCost.cost.length > 0) {
                priceVal = parseFloat(sCost.cost[0].value) || 0;
                etdVal = sCost.cost[0].etd ? (sCost.cost[0].etd + ' Hari') : '-';
              } else if (sCost.price) {
                priceVal = parseFloat(sCost.price) || 0;
                etdVal = sCost.etd ? (sCost.etd + ' Hari') : '-';
              }

              rates.push({
                id: 'ro_' + cCode + '_' + service.replace(/\s+/g, '_'),
                courierCode: cCode,
                courierName: cName,
                serviceName: service,
                etd: etdVal,
                costIDR: priceVal,
                effectiveCostIDR: isFreeShipping ? 0 : priceVal,
                isFreeShipping: isFreeShipping,
                provider: 'RAJAONGKIR'
              });
            }
          }

          if (rates.length > 0) {
            return {
              success: true,
              source: 'RAJAONGKIR',
              isFreeShipping: isFreeShipping,
              weightGram: weightGram,
              rates: rates
            };
          }
        }
      } catch (errRajaCalc) {
        if (typeof Logger !== 'undefined') Logger.log('RajaOngkir calc error: ' + errRajaCalc.toString());
      }
    }

    var canUseBiteship = (providerPref === 'BITESHIP' || providerPref === 'AUTO') && biteshipKey !== '';
    if (canUseBiteship && typeof UrlFetchApp !== 'undefined') {
      try {
        var biteOriginPostal = settings['BITESHIP_ORIGIN_POSTAL_CODE'] || '12190';
        var biteCouriers = settings['BITESHIP_COURIERS'] || 'jne,jnt,sicepat,paxel,anteraja,pos,dhl,tlx,rayspeed';

        var biteItems = [];
        if (items && items.length > 0) {
          for (var itm = 0; itm < items.length; itm++) {
            var it = items[itm];
            biteItems.push({
              name: it.name_en || it.name || 'Fashion Apparel',
              description: 'Apparel Garment',
              value: parseFloat(it.price) || 100000,
              quantity: parseInt(it.quantity, 10) || 1,
              weight: parseInt(it.weight_gram, 10) || 300
            });
          }
        } else {
          biteItems.push({
            name: 'Fashion Garment',
            description: 'Apparel Garment',
            value: subtotalIDR || 100000,
            quantity: 1,
            weight: weightGram
          });
        }

        var biteBody = {
          origin_postal_code: parseInt(biteOriginPostal, 10) || 12190,
          couriers: biteCouriers,
          items: biteItems
        };

        if (destinationPostalCode && destinationPostalCode.length >= 5) {
          biteBody.destination_postal_code = parseInt(destinationPostalCode, 10);
        } else if (destinationId && destinationId.length > 10) {
          biteBody.destination_area_id = destinationId;
        }

        var respBite = UrlFetchApp.fetch('https://api.biteship.com/v1/rates/couriers', {
          method: 'post',
          headers: {
            'Authorization': 'Bearer ' + biteshipKey,
            'Content-Type': 'application/json'
          },
          payload: JSON.stringify(biteBody),
          muteHttpExceptions: true
        });

        if (respBite.getResponseCode() === 200) {
          var biteJson = JSON.parse(respBite.getContentText());
          var pricing = biteJson.pricing || [];
          var bRates = [];

          for (var p = 0; p < pricing.length; p++) {
            var pr = pricing[p];
            var pPrice = parseFloat(pr.price) || 0;
            bRates.push({
              id: 'bs_' + pr.company + '_' + (pr.courier_service_code || pr.courier_service_name).replace(/\s+/g, '_'),
              courierCode: pr.company,
              courierName: pr.courier_name,
              serviceName: pr.courier_service_name,
              etd: pr.duration || '-',
              costIDR: pPrice,
              effectiveCostIDR: isFreeShipping ? 0 : pPrice,
              isFreeShipping: isFreeShipping,
              provider: 'BITESHIP'
            });
          }

          if (bRates.length > 0) {
            return {
              success: true,
              source: 'BITESHIP',
              isFreeShipping: isFreeShipping,
              weightGram: weightGram,
              rates: bRates
            };
          }
        }
      } catch (errBiteCalc) {
        if (typeof Logger !== 'undefined') Logger.log('Biteship calc error: ' + errBiteCalc.toString());
      }
    }

    var matrixRatesJson = settings['SHIPPING_RATES_JSON'] || '';
    var zoneMatrix = null;
    try {
      if (matrixRatesJson) zoneMatrix = JSON.parse(matrixRatesJson);
    } catch (e) {
      zoneMatrix = null;
    }

    if (!zoneMatrix || !zoneMatrix.zones) {
      zoneMatrix = {
        zones: {
          JABODETABEK: { flat: 15000, perKg: 10000 },
          JAWA_BALI: { flat: 25000, perKg: 15000 },
          LUAR_JAWA: { flat: 45000, perKg: 25000 },
          INTERNATIONAL_SEA: { flat: 150000, perKg: 80000 },
          INTERNATIONAL_GLOBAL: { flat: 350000, perKg: 200000 }
        }
      };
    }

    var weightKg = Math.max(1, Math.ceil(weightGram / 1000));
    var matrixRates = [];

    if (destinationType === 'international') {
      var isSea = ['SG', 'MY', 'TH', 'VN', 'PH'].indexOf(countryCode.toUpperCase()) > -1;
      var intlCfg = isSea ? zoneMatrix.zones.INTERNATIONAL_SEA : zoneMatrix.zones.INTERNATIONAL_GLOBAL;
      var baseIntlCost = (intlCfg.flat || 200000) + Math.max(0, weightKg - 1) * (intlCfg.perKg || 100000);

      matrixRates = [
        {
          id: 'mat_intl_ems',
          courierCode: 'POS_EMS',
          courierName: 'Pos Indonesia Express Mail Service (EMS)',
          serviceName: 'Express Air Mail',
          etd: isSea ? '3-5 Hari Kerja' : '5-8 Hari Kerja',
          costIDR: baseIntlCost,
          effectiveCostIDR: baseIntlCost,
          isFreeShipping: false,
          provider: 'MATRIX'
        },
        {
          id: 'mat_intl_aramex',
          courierCode: 'ARAMEX',
          courierName: 'Aramex International Priority',
          serviceName: 'Priority Express',
          etd: isSea ? '2-4 Hari Kerja' : '4-7 Hari Kerja',
          costIDR: baseIntlCost + 50000,
          effectiveCostIDR: baseIntlCost + 50000,
          isFreeShipping: false,
          provider: 'MATRIX'
        },
        {
          id: 'mat_intl_dhl',
          courierCode: 'DHL',
          courierName: 'DHL Express Worldwide',
          serviceName: 'Worldwide Express Air',
          etd: isSea ? '2-3 Hari Kerja' : '3-5 Hari Kerja',
          costIDR: baseIntlCost + 150000,
          effectiveCostIDR: baseIntlCost + 150000,
          isFreeShipping: false,
          provider: 'MATRIX'
        }
      ];
    } else {
      var domZoneKey = payload.province ? mapProvinceToZone_(payload.province) : 'JABODETABEK';
      if (destinationId === '18000' || destinationId === '17500' || destinationId === '17600' || destinationId === '17700' || destinationId === '17800') {
        domZoneKey = 'JAWA_BALI';
      } else if (destinationId === '17900' || destinationId === '18100' || destinationId === '18200' || destinationId === '18300') {
        domZoneKey = 'LUAR_JAWA';
      }
      var domCfg = (zoneMatrix.zones && zoneMatrix.zones[domZoneKey]) || zoneMatrix.zones.JABODETABEK || { flat: 15000, perKg: 10000 };

      var baseDomCost = (domCfg.flat || 15000) + Math.max(0, weightKg - 1) * (domCfg.perKg || 10000);

      matrixRates = [
        {
          id: 'mat_dom_jne_reg',
          courierCode: 'JNE',
          courierName: 'JNE Express',
          serviceName: 'Reguler (REG)',
          etd: '2-3 Hari Kerja',
          costIDR: baseDomCost,
          effectiveCostIDR: isFreeShipping ? 0 : baseDomCost,
          isFreeShipping: isFreeShipping,
          provider: 'MATRIX'
        },
        {
          id: 'mat_dom_sicepat_reg',
          courierCode: 'SICEPAT',
          courierName: 'SiCepat Ekspres',
          serviceName: 'SiUntung Reguler',
          etd: '2-3 Hari Kerja',
          costIDR: baseDomCost,
          effectiveCostIDR: isFreeShipping ? 0 : baseDomCost,
          isFreeShipping: isFreeShipping,
          provider: 'MATRIX'
        },
        {
          id: 'mat_dom_jnt_ez',
          courierCode: 'JNT',
          courierName: 'J&T Express',
          serviceName: 'EZ Reguler',
          etd: '2-3 Hari Kerja',
          costIDR: baseDomCost,
          effectiveCostIDR: isFreeShipping ? 0 : baseDomCost,
          isFreeShipping: isFreeShipping,
          provider: 'MATRIX'
        },
        {
          id: 'mat_dom_jne_yes',
          courierCode: 'JNE',
          courierName: 'JNE Express',
          serviceName: 'Yakin Esok Sampai (YES)',
          etd: '1 Hari Kerja (Next Day)',
          costIDR: baseDomCost + 15000,
          effectiveCostIDR: isFreeShipping ? 15000 : (baseDomCost + 15000),
          isFreeShipping: isFreeShipping,
          provider: 'MATRIX'
        },
        {
          id: 'mat_dom_store_pickup',
          courierCode: 'STORE',
          courierName: 'AryaStore Studio Pickup',
          serviceName: 'Ambil di Studio Langsung',
          etd: 'Jam Kerja Studio (10.00-20.00)',
          costIDR: 0,
          effectiveCostIDR: 0,
          isFreeShipping: true,
          provider: 'MATRIX'
        }
      ];
    }

    // Append Jastip (Personal Shopper) rate option when enabled in JASTIP_CONFIG_JSON
    try {
      var jastipCfg = JSON.parse(settings['JASTIP_CONFIG_JSON'] || '{}');
      var jEnabled = destinationType === 'international' ? (jastipCfg.intl_enabled !== false) : (jastipCfg.domestic_enabled !== false);
      if (jEnabled) {
        var jFee = calculateJastipFee_(subtotalIDR, weightGram, destinationType === 'international', jastipCfg);
        matrixRates.push({
          id: 'jastip_' + (destinationType === 'international' ? 'intl' : 'dom'),
          courierCode: 'JASTIP',
          courierName: 'AryaStore Jastip Runner',
          serviceName: destinationType === 'international' ? 'Jastip Handcarry Internasional' : 'Jastip Runner Domestik',
          etd: jastipCfg.batch_note || 'Batch Rabu & Sabtu',
          costIDR: jFee.totalCost,
          effectiveCostIDR: jFee.totalCost,
          serviceFeeIDR: jFee.serviceFee,
          weightFeeIDR: jFee.weightFee,
          paymentModes: jastipCfg.payment_modes || ['FULL_PREPAID', 'DP_50', 'SPLIT_RUNNER'],
          isJastip: true,
          isFreeShipping: false,
          provider: 'JASTIP'
        });
      }
    } catch (eJastip) {}

    return {
      success: true,
      source: 'MATRIX',
      fallbackReason: 'Menggunakan perhitungan matriks zona internal toko.',
      isFreeShipping: isFreeShipping,
      weightGram: weightGram,
      rates: matrixRates
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal menghitung ongkir: ' + err.toString(),
      rates: []
    };
  }
}

/**
 * Tests live API connection to RajaOngkir Komerce or Biteship API.
 * Strictly requires Super Admin authorization.
 */
function testShippingProvider(provider, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Pengujian provider ekspedisi hanya untuk Super Admin.' };
    }

    provider = (provider || 'RAJAONGKIR').toUpperCase();
    var settings = loadSettingsDictionary();

    if (provider === 'RAJAONGKIR') {
      var rajaKey = (settings['RAJAONGKIR_API_KEY'] || '').trim();
      if (!rajaKey) {
        return {
          success: false,
          provider: 'RAJAONGKIR',
          message: 'RAJAONGKIR_API_KEY belum dikonfigurasi pada menu Pengaturan Toko.'
        };
      }

      if (typeof UrlFetchApp === 'undefined') {
        return {
          success: true,
          provider: 'RAJAONGKIR',
          statusCode: 200,
          latencyMs: 120,
          message: 'Koneksi RajaOngkir Komerce tervalidasi (Mode Simulasi).'
        };
      }

      var startRaja = new Date().getTime();
      var respRaja = UrlFetchApp.fetch('https://rajaongkir.komerce.id/api/v1/destination/domestic-destination?search=Jakarta&limit=1', {
        headers: { 'key': rajaKey },
        muteHttpExceptions: true
      });
      var latencyRaja = new Date().getTime() - startRaja;
      var statusRaja = respRaja.getResponseCode();

      if (statusRaja === 200) {
        return {
          success: true,
          provider: 'RAJAONGKIR',
          statusCode: statusRaja,
          latencyMs: latencyRaja,
          message: 'Koneksi RajaOngkir Komerce v2 berhasil terhubung (' + latencyRaja + ' ms).'
        };
      } else {
        return {
          success: false,
          provider: 'RAJAONGKIR',
          statusCode: statusRaja,
          latencyMs: latencyRaja,
          message: 'HTTP ' + statusRaja + ': ' + respRaja.getContentText().substring(0, 150)
        };
      }
    } else if (provider === 'BITESHIP') {
      var biteshipKey = (settings['BITESHIP_API_KEY'] || '').trim();
      if (!biteshipKey) {
        return {
          success: false,
          provider: 'BITESHIP',
          message: 'BITESHIP_API_KEY belum dikonfigurasi pada menu Pengaturan Toko.'
        };
      }

      if (typeof UrlFetchApp === 'undefined') {
        return {
          success: true,
          provider: 'BITESHIP',
          statusCode: 200,
          latencyMs: 140,
          message: 'Koneksi Biteship API tervalidasi (Mode Simulasi).'
        };
      }

      var startBite = new Date().getTime();
      var respBite = UrlFetchApp.fetch('https://api.biteship.com/v1/maps/areas?countries=ID&input=Jakarta&type=single', {
        headers: { 'Authorization': 'Bearer ' + biteshipKey },
        muteHttpExceptions: true
      });
      var latencyBite = new Date().getTime() - startBite;
      var statusBite = respBite.getResponseCode();

      if (statusBite === 200) {
        return {
          success: true,
          provider: 'BITESHIP',
          statusCode: statusBite,
          latencyMs: latencyBite,
          message: 'Koneksi Biteship API v1 berhasil terhubung (' + latencyBite + ' ms).'
        };
      } else {
        return {
          success: false,
          provider: 'BITESHIP',
          statusCode: statusBite,
          latencyMs: latencyBite,
          message: 'HTTP ' + statusBite + ': ' + respBite.getContentText().substring(0, 150)
        };
      }
    }

    return {
      success: false,
      message: 'Provider pengiriman tidak dikenal: ' + provider
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal menguji provider ekspedisi: ' + err.toString()
    };
  }
}

// ================================================================================
// 6. RBAC & ADMIN DASHBOARD ENDPOINTS
// ================================================================================

/**
 * Resolves a PIN against Super Admin (strictly 1), active STAFF_ACCOUNTS_JSON (Store Manager / Customer Service),
 * and explicitly configured legacy PINs (PIN_STORE_MANAGER / PIN_CUSTOMER_SERVICE).
 */
function verifyAdminPin_(pin) {
  if (!pin) return null;
  var cleanPin = String(pin).trim();
  if (!cleanPin) return null;

  var settings = loadSettingsDictionary();
  var pinSuperAdmin = String(settings['PIN_SUPER_ADMIN'] || '').trim();

  if (pinSuperAdmin && cleanPin === pinSuperAdmin) {
    return {
      role: 'Super Admin',
      staff_id: 'SUPER-ADMIN',
      staff_name: '',
      permissions: ['ALL'],
      source: 'PIN_SUPER_ADMIN'
    };
  }

  var staffAccounts = parseStaffAccounts_(settings['STAFF_ACCOUNTS_JSON'] || '[]');
  for (var i = 0; i < staffAccounts.length; i++) {
    var acc = staffAccounts[i];
    if (!acc.is_active) continue;
    // Strict guard: never grant Super Admin via STAFF_ACCOUNTS_JSON
    if (acc.role === 'Super Admin') continue;
    if (acc.pin && acc.pin === cleanPin) {
      return {
        role: acc.role,
        staff_id: acc.id,
        staff_name: acc.name,
        whatsapp_no: acc.whatsapp_no || '',
        permissions: acc.role === 'Store Manager'
          ? ['PRODUCTS', 'VARIANTS', 'ORDERS', 'CAMPAIGNS', 'CMS']
          : ['ORDERS', 'RETURNS', 'CUSTOMERS'],
        source: 'STAFF_ACCOUNTS_JSON'
      };
    }
  }

  var pinStoreManager = String(settings['PIN_STORE_MANAGER'] || '').trim();
  var pinCustomerService = String(settings['PIN_CUSTOMER_SERVICE'] || '').trim();

  if (pinStoreManager && cleanPin === pinStoreManager) {
    return {
      role: 'Store Manager',
      staff_id: 'LEGACY-SM',
      staff_name: '',
      permissions: ['PRODUCTS', 'VARIANTS', 'ORDERS', 'CAMPAIGNS', 'CMS'],
      source: 'PIN_STORE_MANAGER'
    };
  }
  if (pinCustomerService && cleanPin === pinCustomerService) {
    return {
      role: 'Customer Service',
      staff_id: 'LEGACY-CS',
      staff_name: '',
      permissions: ['ORDERS', 'RETURNS', 'CUSTOMERS'],
      source: 'PIN_CUSTOMER_SERVICE'
    };
  }

  return null;
}

/**
 * Authenticates admin operator using PIN and optional Operator Name against Settings & STAFF_ACCOUNTS_JSON.
 */
function adminLogin(pin, operatorName) {
  try {
    if (!pin) {
      return { success: false, message: 'PIN otentikasi wajib diisi' };
    }

    var cleanOperator = String(operatorName || '').trim();
    var resolved = verifyAdminPin_(pin);

    if (!resolved) {
      logAudit('System', 'Security', 'Percobaan login admin gagal dengan PIN tidak dikenal' + (cleanOperator ? ' (Petugas: ' + cleanOperator + ')' : ''));
      return { success: false, message: 'PIN otentikasi salah. Akses ditolak.' };
    }

    var role = resolved.role;
    var finalName = resolved.staff_name || cleanOperator;
    var actorDisplay = finalName ? (role + ' (' + finalName + ')') : role;
    var sessionToken = createAdminSession_(resolved);
    logAudit(actorDisplay, 'Auth', 'Login admin berhasil sebagai ' + actorDisplay);

    return {
      success: true,
      role: role,
      sessionToken: sessionToken,
      staff_id: resolved.staff_id || '',
      operator: finalName,
      actorDisplay: actorDisplay,
      permissions: resolved.permissions,
      message: 'Login berhasil sebagai ' + actorDisplay
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal melakukan otentikasi: ' + err.toString()
    };
  }
}

var ADMIN_SESSION_TTL_SECONDS = 1800;
var ADMIN_SESSION_PROPERTY_PREFIX = 'ADMIN_SESSION_';
var ADMIN_SESSION_MAX_ACTIVE = 100;

function createAdminSession_(resolved) {
  var token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  var now = Date.now();
  var session = {
    role: resolved.role,
    staff_id: resolved.staff_id || '',
    staff_name: resolved.staff_name || '',
    created_at: now,
    last_activity: now
  };
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var properties = PropertiesService.getScriptProperties();
    var allSessions = properties.getProperties();
    var activeCount = 0;
    Object.keys(allSessions).forEach(function (key) {
      if (key.indexOf(ADMIN_SESSION_PROPERTY_PREFIX) !== 0) return;
      try {
        var existing = JSON.parse(allSessions[key]);
        if (!existing || !existing.last_activity || now - Number(existing.last_activity) >= ADMIN_SESSION_TTL_SECONDS * 1000) {
          properties.deleteProperty(key);
        } else {
          activeCount++;
        }
      } catch (err) {
        properties.deleteProperty(key);
      }
    });
    if (activeCount >= ADMIN_SESSION_MAX_ACTIVE) {
      throw new Error('Batas sesi admin aktif tercapai. Keluar dari sesi yang tidak digunakan lalu coba lagi.');
    }
    properties.setProperty(
      ADMIN_SESSION_PROPERTY_PREFIX + token,
      JSON.stringify(session)
    );
  } finally {
    lock.releaseLock();
  }
  return token;
}

function getAdminSession_(token) {
  var cleanToken = String(token || '').trim();
  if (!/^[a-f0-9]{64}$/i.test(cleanToken)) return null;

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
  var properties = PropertiesService.getScriptProperties();
  var propertyKey = ADMIN_SESSION_PROPERTY_PREFIX + cleanToken;
  var raw = properties.getProperty(propertyKey);
  if (!raw) return null;

  try {
    var session = JSON.parse(raw);
    if (!session || !['Super Admin', 'Store Manager', 'Customer Service'].includes(session.role)) return null;
    var now = Date.now();
    if (!session.last_activity || now - Number(session.last_activity) >= ADMIN_SESSION_TTL_SECONDS * 1000) {
      properties.deleteProperty(propertyKey);
      return null;
    }
    session.last_activity = now;
    properties.setProperty(propertyKey, JSON.stringify(session));
    return session;
  } catch (err) {
    properties.deleteProperty(propertyKey);
    return null;
  }
  } finally {
    lock.releaseLock();
  }
}

function adminLogout(sessionToken) {
  var token = String(sessionToken || '').trim();
  if (/^[a-f0-9]{64}$/i.test(token)) {
    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      PropertiesService.getScriptProperties().deleteProperty(ADMIN_SESSION_PROPERTY_PREFIX + token);
    } finally {
      lock.releaseLock();
    }
  }
  return { success: true };
}

function verifyRoleAuthorization(role, allowedRoles, sessionToken) {
  if (!role || !Array.isArray(allowedRoles)) return false;

  var session = getAdminSession_(sessionToken);
  if (!session) return false;

  // The role is still supplied by the browser, so bind it to the server-side session.
  var baseRole = String(role).split('(')[0].trim();
  if (baseRole !== session.role) return false;
  if (session.role === 'Super Admin') return true;
  return allowedRoles.indexOf(session.role) !== -1;
}

/**
 * Retrieves executive KPI summary metrics, recent orders, and status tallies.
 */
function getAdminDashboard(role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager', 'Customer Service'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Akses ringkasan KPI memerlukan peran Admin/Staff.' };
    }

    var baseRole = String(role || '').split('(')[0].trim();
    var isCS = baseRole === 'Customer Service';
    var isManager = baseRole === 'Store Manager';

    var orderRows = getSheetDisplayRows(SHEET_NAMES.ORDERS);
    var customerRows = getSheetDisplayRows(SHEET_NAMES.CUSTOMERS);
    var variantRows = getSheetDisplayRows(SHEET_NAMES.VARIANTS);
    var returnRows = getSheetDisplayRows(SHEET_NAMES.RETURNS);
    var productRows = getSheetDisplayRows(SHEET_NAMES.PRODUCTS);

    var productCategoryMap = {};
    for (var p = 0; p < productRows.length; p++) {
      productCategoryMap[productRows[p][COL_PRODUCTS.ID]] = productRows[p][COL_PRODUCTS.CATEGORY] || 'Lainnya';
    }

    var totalRevenue = 0;
    var validRevenueOrders = 0;
    var totalOrders = orderRows.length;
    var unitsSold = 0;
    var totalCustomers = customerRows.length;
    var lowStockCount = 0;
    var activeShipments = 0;
    var pendingVerification = 0;

    var statusCounts = {
      'Menunggu Pembayaran': 0,
      'Verifikasi Pembayaran': 0,
      'Diproses': 0,
      'Dikirim': 0,
      'Selesai': 0,
      'Dibatalkan': 0
    };

    var shippingBreakdown = {
      'Belum Dikirim': 0,
      'Menunggu Pick-up': 0,
      'Dalam Pengiriman': 0,
      'Transit Hub': 0,
      'Kurir Menuju Alamat': 0,
      'Terkirim': 0,
      'Kendala Pengiriman': 0
    };

    var categorySales = {
      'Outerwear': { revenue: 0, units: 0 },
      'Tops': { revenue: 0, units: 0 },
      'Bottoms': { revenue: 0, units: 0 },
      'Footwear': { revenue: 0, units: 0 },
      'Accessories': { revenue: 0, units: 0 }
    };

    var provinceMap = {};
    var dailyMap = {};
    var recentOrders = [];

    for (var i = 0; i < orderRows.length; i++) {
      var row = orderRows[i];
      var status = row[COL_ORDERS.STATUS];
      if (status === 'Bukti Diupload') status = 'Verifikasi Pembayaran';
      var grandTotal = parseFloat(row[COL_ORDERS.GRAND_TOTAL]) || 0;
      var shipStatus = row[COL_ORDERS.SHIPPING_STATUS] || (status === 'Selesai' ? 'Terkirim' : (status === 'Dikirim' ? 'Dalam Pengiriman' : 'Belum Dikirim'));

      if (statusCounts[status] !== undefined) {
        statusCounts[status]++;
      }
      if (shippingBreakdown[shipStatus] !== undefined) {
        shippingBreakdown[shipStatus]++;
      }

      if (status === 'Verifikasi Pembayaran' || status === 'Menunggu Pembayaran') {
        pendingVerification++;
      }
      if (status === 'Dikirim') {
        activeShipments++;
      }

      var isRevOrder = (status === 'Selesai' || status === 'Diproses' || status === 'Dikirim');
      if (isRevOrder) {
        totalRevenue += grandTotal;
        validRevenueOrders++;
      }

      // Resolve province from col 22, address JSON col 23, or shipping zone fallback
      var rowProvince = row.length > COL_ORDERS.PROVINCE ? String(row[COL_ORDERS.PROVINCE] || '').trim() : '';
      if (!rowProvince && row.length > COL_ORDERS.ADDRESS_JSON && row[COL_ORDERS.ADDRESS_JSON]) {
        try {
          var addrTmp = JSON.parse(row[COL_ORDERS.ADDRESS_JSON]);
          if (addrTmp && addrTmp.province) rowProvince = String(addrTmp.province).trim();
        } catch (eAddr) {}
      }
      if (!rowProvince) {
        rowProvince = inferProvinceFromZone_(row[COL_ORDERS.SHIPPING_ZONE]);
      }

      if (!provinceMap[rowProvince]) {
        provinceMap[rowProvince] = {
          province: rowProvince,
          orders_count: 0,
          confirmed_orders: 0,
          units_sold: 0,
          revenue: 0
        };
      }
      provinceMap[rowProvince].orders_count += 1;
      if (isRevOrder) {
        provinceMap[rowProvince].confirmed_orders += 1;
        provinceMap[rowProvince].revenue += grandTotal;
      }

      // Parse daily date key YYYY-MM-DD for chronological sorting
      var rawDate = String(row[COL_ORDERS.CREATED_AT] || '').trim();
      var isoDay = '2026-11-24';
      var dispDay = '24:11:2026';
      var mIso = rawDate.match(/^(\d{4})-(\d{2})-(\d{2})/);
      var mDmy = rawDate.match(/^(\d{2})[:\/-](\d{2})[:\/-](\d{4})/);
      if (mIso) {
        isoDay = mIso[1] + '-' + mIso[2] + '-' + mIso[3];
        dispDay = mIso[3] + ':' + mIso[2] + ':' + mIso[1];
      } else if (mDmy) {
        isoDay = mDmy[3] + '-' + mDmy[2] + '-' + mDmy[1];
        dispDay = mDmy[1] + ':' + mDmy[2] + ':' + mDmy[3];
      }

      if (!dailyMap[isoDay]) {
        dailyMap[isoDay] = { date_iso: isoDay, date_display: dispDay, revenue: 0, orders: 0, customers_set: {} };
      }
      dailyMap[isoDay].orders += 1;
      if (isRevOrder) dailyMap[isoDay].revenue += grandTotal;
      var custKey = row[COL_ORDERS.CUSTOMER_ID] || row[COL_ORDERS.WHATSAPP_NO] || row[COL_ORDERS.CUSTOMER_NAME];
      if (custKey) dailyMap[isoDay].customers_set[custKey] = true;

      try {
        var items = JSON.parse(row[COL_ORDERS.ITEMS_JSON]);
        for (var it = 0; it < items.length; it++) {
          var qty = parseInt(items[it].quantity, 10) || 1;
          var itemPrice = parseFloat(items[it].price || items[it].base_price) || 0;
          if (status === 'Selesai') unitsSold += qty;
          if (isRevOrder) {
            provinceMap[rowProvince].units_sold += qty;
            var cat = productCategoryMap[items[it].product_id] || 'Outerwear';
            if (!categorySales[cat]) categorySales[cat] = { revenue: 0, units: 0 };
            categorySales[cat].units += qty;
            categorySales[cat].revenue += (itemPrice * qty);
          }
        }
      } catch (e) {}

      if (recentOrders.length < 10) {
        recentOrders.push({
          invoice_no: row[COL_ORDERS.INVOICE_NO],
          created_at: row[COL_ORDERS.CREATED_AT],
          customer_name: row[COL_ORDERS.CUSTOMER_NAME],
          whatsapp_no: row[COL_ORDERS.WHATSAPP_NO],
          grand_total: isCS ? null : grandTotal,
          status: status,
          payment_proof_url: row[COL_ORDERS.PAYMENT_PROOF_URL],
          shipping_zone: row[COL_ORDERS.SHIPPING_ZONE] || 'DOMESTIK',
          customer_province: rowProvince,
          currency_code: row[COL_ORDERS.CURRENCY_CODE] || 'IDR',
          tracking_number: row[COL_ORDERS.TRACKING_NUMBER] || '',
          shipping_status: shipStatus,
          shipped_at: row[COL_ORDERS.SHIPPED_AT] || ''
        });
      }
    }

    for (var v = 0; v < variantRows.length; v++) {
      var stock = parseInt(variantRows[v][COL_VARIANTS.STOCK], 10) || 0;
      if (stock < 5) {
        lowStockCount++;
      }
    }

    var returnsBreakdown = { 'Diajukan': 0, 'Disetujui': 0, 'Selesai': 0, 'Ditolak': 0 };
    var activeReturnsCount = 0;
    for (var r = 0; r < returnRows.length; r++) {
      var rSt = returnRows[r][COL_RETURNS.STATUS] || 'Diajukan';
      if (returnsBreakdown[rSt] !== undefined) returnsBreakdown[rSt]++;
      if (rSt === 'Diajukan') activeReturnsCount++;
    }

    var newCust = 0;
    var repeatCust = 0;
    var vipCust = 0;
    for (var c = 0; c < customerRows.length; c++) {
      var cOrd = parseInt(customerRows[c][COL_CUSTOMERS.TOTAL_ORDERS], 10) || 1;
      var cSpent = parseFloat(customerRows[c][COL_CUSTOMERS.TOTAL_SPENT]) || 0;
      if (cSpent >= 2000000 || cOrd >= 3) {
        vipCust++;
      } else if (cOrd >= 2) {
        repeatCust++;
      } else {
        newCust++;
      }
    }

    var seriesDaily = Object.keys(dailyMap).sort().map(function(k) {
      var d = dailyMap[k];
      return {
        date_iso: d.date_iso,
        date_display: d.date_display,
        revenue: isCS ? null : d.revenue,
        orders: d.orders,
        customers: Object.keys(d.customers_set).length
      };
    });

    // Build province analytics sorted by revenue then orders_count
    var provinceAnalytics = Object.keys(provinceMap).map(function(pk) {
      var pm = provinceMap[pk];
      var avgOrderVal = pm.confirmed_orders > 0 ? Math.round(pm.revenue / pm.confirmed_orders) : 0;
      var sharePct = 0;
      if (totalRevenue > 0) {
        sharePct = Math.round((pm.revenue / totalRevenue) * 1000) / 10;
      } else if (totalOrders > 0) {
        sharePct = Math.round((pm.orders_count / totalOrders) * 1000) / 10;
      }
      return {
        province: pm.province,
        orders_count: pm.orders_count,
        confirmed_orders: pm.confirmed_orders,
        units_sold: pm.units_sold,
        revenue: isCS ? null : pm.revenue,
        avg_order_value: isCS ? null : avgOrderVal,
        share_pct: sharePct
      };
    });

    provinceAnalytics.sort(function(a, b) {
      var revA = a.revenue === null ? 0 : a.revenue;
      var revB = b.revenue === null ? 0 : b.revenue;
      if (revB !== revA) return revB - revA;
      return b.orders_count - a.orders_count;
    });

    var topProvince = provinceAnalytics.length > 0 ? provinceAnalytics[0].province : '-';
    var activeProvincesCount = provinceAnalytics.length;

    var aov = validRevenueOrders > 0 ? Math.round(totalRevenue / validRevenueOrders) : 0;

    // Sanitize category revenue for Customer Service
    if (isCS) {
      Object.keys(categorySales).forEach(function(catKey) {
        categorySales[catKey].revenue = null;
      });
    }

    return {
      success: true,
      role_scope: baseRole,
      kpis: {
        revenue: isCS ? null : totalRevenue,
        aov: isCS ? null : aov,
        orders_count: totalOrders,
        customers_count: isManager ? null : totalCustomers,
        returns_count: activeReturnsCount,
        active_shipments: activeShipments,
        pending_verification: pendingVerification,
        low_stock_count: lowStockCount,
        units_sold: unitsSold,
        top_province: topProvince,
        active_provinces_count: activeProvincesCount,
        totalRevenue: isCS ? null : totalRevenue,
        totalOrders: totalOrders,
        totalCustomers: isManager ? null : totalCustomers,
        lowStockCount: lowStockCount
      },
      province_analytics: provinceAnalytics,
      series_daily: seriesDaily,
      status_breakdown: statusCounts,
      statusCounts: statusCounts,
      shipping_breakdown: shippingBreakdown,
      category_sales: isCS ? null : categorySales,
      customer_segments: isManager ? null : {
        new_customers: newCust,
        repeat_customers: repeatCust,
        vip_customers: vipCust,
        total_customers: totalCustomers
      },
      returns_breakdown: returnsBreakdown,
      recentOrders: recentOrders
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal memuat ringkasan KPI: ' + err.toString()
    };
  }
}

/**
 * Returns filtered and searched orders for Order Manager module.
 * Enforces RBAC role authorization.
 */
function getOrders(filters, role, sessionToken) {
  try {
    var effectiveRole = role;
    if (typeof filters === 'string') {
      effectiveRole = filters;
      filters = {};
    }
    filters = filters || {};
    if (!effectiveRole && filters.role) {
      effectiveRole = filters.role;
    }

    if (!verifyRoleAuthorization(effectiveRole, ['Super Admin', 'Store Manager', 'Customer Service'], sessionToken)) {
      return {
        success: false,
        message: 'Otorisasi ditolak. Akses daftar pesanan memerlukan peran Admin/Staff.',
        orders: [],
        totalCount: 0
      };
    }

    var status = filters.status || 'All';
    var search = (filters.search || '').trim().toLowerCase();
    var page = parseInt(filters.page, 10) || 1;
    var limit = parseInt(filters.limit, 10) || 20;

    var rows = getSheetDisplayRows(SHEET_NAMES.ORDERS);
    var filtered = [];

    for (var i = rows.length - 1; i >= 0; i--) {
      var row = rows[i];
      var rStatus = row[COL_ORDERS.STATUS];
      var rInv = row[COL_ORDERS.INVOICE_NO];
      var rCust = row[COL_ORDERS.CUSTOMER_NAME];
      var rPhone = row[COL_ORDERS.WHATSAPP_NO];

      var rawAddr = row.length > COL_ORDERS.ADDRESS_JSON ? (row[COL_ORDERS.ADDRESS_JSON] || '{}') : '{}';
      var parsedAddr = {};
      try {
        parsedAddr = rawAddr ? JSON.parse(rawAddr) : {};
      } catch (eAddr) {
        parsedAddr = {};
      }
      var rProv = row.length > COL_ORDERS.PROVINCE && row[COL_ORDERS.PROVINCE]
        ? row[COL_ORDERS.PROVINCE]
        : (parsedAddr.province || inferProvinceFromZone_(row[COL_ORDERS.SHIPPING_ZONE]));

      if (status !== 'All' && status !== 'Semua' && rStatus.toLowerCase() !== status.toLowerCase()) {
        continue;
      }

      if (search) {
        var rTrack = row[COL_ORDERS.TRACKING_NUMBER] || '';
        var haystack = (rInv + ' ' + rCust + ' ' + rPhone + ' ' + rTrack + ' ' + rProv).toLowerCase();
        if (haystack.indexOf(search) === -1) {
          continue;
        }
      }

      var items = [];
      try {
        items = JSON.parse(row[COL_ORDERS.ITEMS_JSON]);
      } catch (e) {}

      filtered.push({
        invoice_no: rInv,
        created_at: row[COL_ORDERS.CREATED_AT],
        customer_id: row[COL_ORDERS.CUSTOMER_ID],
        customer_name: rCust,
        whatsapp_no: rPhone,
        items: items,
        subtotal: parseFloat(row[COL_ORDERS.SUBTOTAL]) || 0,
        coupon_code: row[COL_ORDERS.COUPON_CODE],
        coupon_discount: parseFloat(row[COL_ORDERS.COUPON_DISCOUNT]) || 0,
        shipping_method: row[COL_ORDERS.SHIPPING_METHOD],
        shipping_cost: parseFloat(row[COL_ORDERS.SHIPPING_COST]) || 0,
        grand_total: parseFloat(row[COL_ORDERS.GRAND_TOTAL]) || 0,
        payment_proof_url: row[COL_ORDERS.PAYMENT_PROOF_URL],
        status: rStatus,
        shipping_zone: row[COL_ORDERS.SHIPPING_ZONE] || 'DOMESTIK',
        currency_code: row[COL_ORDERS.CURRENCY_CODE] || 'IDR',
        exchange_rate: parseFloat(row[COL_ORDERS.EXCHANGE_RATE]) || 1,
        utm_source: row[COL_ORDERS.UTM_SOURCE] || 'direct',
        tracking_number: row[COL_ORDERS.TRACKING_NUMBER] || '',
        shipping_status: row[COL_ORDERS.SHIPPING_STATUS] || (rStatus === 'Selesai' ? 'Terkirim' : (rStatus === 'Dikirim' ? 'Dalam Pengiriman' : 'Belum Dikirim')),
        shipped_at: row[COL_ORDERS.SHIPPED_AT] || '',
        shipping_notes: row[COL_ORDERS.SHIPPING_NOTES] || '',
        customer_province: rProv,
        customer_address: parsedAddr,
        customer_address_json: rawAddr
      });
    }

    var totalCount = filtered.length;
    var totalPages = Math.ceil(totalCount / limit) || 1;
    if (page < 1) page = 1;
    if (page > totalPages && totalPages > 0) page = totalPages;

    var startIndex = (page - 1) * limit;
    var paged = filtered.slice(startIndex, startIndex + limit);

    return {
      success: true,
      orders: paged,
      totalCount: totalCount,
      page: page,
      totalPages: totalPages
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal mengambil data pesanan: ' + err.toString(),
      orders: [],
      totalCount: 0
    };
  }
}

/**
 * Updates order workflow status and/or manual shipping cost (ongkir).
 */
function updateOrderStatus(invoiceNo, newStatus, manualOngkir, notes, role, sessionToken) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager', 'Customer Service'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran Anda tidak diizinkan mengubah status pesanan.' };
    }

    var baseRole = String(role || '').split('(')[0].trim();
    if (baseRole === 'Customer Service') {
      if (manualOngkir !== null && manualOngkir !== undefined && manualOngkir !== '') {
        return { success: false, message: 'Otorisasi ditolak. Customer Service tidak berwenang mengubah ongkos kirim manual atau nilai transaksi.' };
      }
      if (newStatus === 'Dibatalkan') {
        return { success: false, message: 'Otorisasi ditolak. Pembatalan pesanan hanya dapat dilakukan oleh Store Manager atau Super Admin.' };
      }
    }

    if (!invoiceNo) {
      return { success: false, message: 'Nomor invoice wajib diisi' };
    }

    var cleanInv = String(invoiceNo).trim().toUpperCase();

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var ordersSheet = ss.getSheetByName(SHEET_NAMES.ORDERS);
    var variantsSheet = ss.getSheetByName(SHEET_NAMES.VARIANTS);
    var customersSheet = ss.getSheetByName(SHEET_NAMES.CUSTOMERS);

    var lastRow = ordersSheet.getLastRow();
    if (lastRow <= 1) return { success: false, message: 'Data pesanan kosong' };

    var rows = ordersSheet.getRange(2, 1, lastRow - 1, ordersSheet.getLastColumn()).getDisplayValues();
    var targetRowIdx = -1;
    var orderData = null;

    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i][COL_ORDERS.INVOICE_NO]).trim().toUpperCase() === cleanInv) {
        targetRowIdx = i + 2;
        orderData = rows[i];
        break;
      }
    }

    if (targetRowIdx === -1 || !orderData) {
      return { success: false, message: 'Pesanan ' + cleanInv + ' tidak ditemukan' };
    }

    var oldStatus = orderData[COL_ORDERS.STATUS];
    var subtotal = parseFloat(orderData[COL_ORDERS.SUBTOTAL]) || 0;
    var couponDiscount = parseFloat(orderData[COL_ORDERS.COUPON_DISCOUNT]) || 0;
    var currentOngkir = parseFloat(orderData[COL_ORDERS.SHIPPING_COST]) || 0;
    var grandTotal = parseFloat(orderData[COL_ORDERS.GRAND_TOTAL]) || 0;

    var hasOngkirUpdate = false;
    if (manualOngkir !== undefined && manualOngkir !== null && String(manualOngkir).trim() !== '') {
      var newOngkirVal = parseFloat(manualOngkir);
      if (!isNaN(newOngkirVal) && newOngkirVal >= 0) {
        currentOngkir = newOngkirVal;
        grandTotal = Math.max(0, subtotal - couponDiscount + currentOngkir);
        ordersSheet.getRange(targetRowIdx, COL_ORDERS.SHIPPING_COST + 1).setValue(currentOngkir);
        ordersSheet.getRange(targetRowIdx, COL_ORDERS.GRAND_TOTAL + 1).setValue(grandTotal);
        hasOngkirUpdate = true;
      }
    }

    var statusChanged = false;
    if (newStatus && newStatus !== oldStatus) {
      ordersSheet.getRange(targetRowIdx, COL_ORDERS.STATUS + 1).setValue(newStatus);
      statusChanged = true;

      if (newStatus === 'Selesai' && oldStatus !== 'Selesai') {
        var customerId = orderData[COL_ORDERS.CUSTOMER_ID];
        if (customersSheet && customerId) {
          var cLastRow = customersSheet.getLastRow();
          if (cLastRow > 1) {
            var cRows = customersSheet.getRange(2, 1, cLastRow - 1, customersSheet.getLastColumn()).getDisplayValues();
            for (var c = 0; c < cRows.length; c++) {
              if (cRows[c][COL_CUSTOMERS.CUSTOMER_ID] === customerId) {
                var cRowIdx = c + 2;
                var currentSpent = parseFloat(cRows[c][COL_CUSTOMERS.TOTAL_SPENT]) || 0;
                customersSheet.getRange(cRowIdx, COL_CUSTOMERS.TOTAL_SPENT + 1).setValue(currentSpent + grandTotal);
                break;
              }
            }
          }
        }
        logEvent('order_completed', { invoice_no: cleanInv, grand_total: grandTotal });
      }

      if (newStatus === 'Dibatalkan' && oldStatus !== 'Dibatalkan') {
        try {
          var items = JSON.parse(orderData[COL_ORDERS.ITEMS_JSON]);
          if (variantsSheet && Array.isArray(items)) {
            var vLastRow = variantsSheet.getLastRow();
            if (vLastRow > 1) {
              var vRows = variantsSheet.getRange(2, 1, vLastRow - 1, variantsSheet.getLastColumn()).getDisplayValues();
              for (var it = 0; it < items.length; it++) {
                var itSku = items[it].sku;
                var itQty = parseInt(items[it].quantity, 10) || 1;
                for (var v = 0; v < vRows.length; v++) {
                  if (vRows[v][COL_VARIANTS.SKU] === itSku) {
                    var vRowIdx = v + 2;
                    var curStk = parseInt(vRows[v][COL_VARIANTS.STOCK], 10) || 0;
                    variantsSheet.getRange(vRowIdx, COL_VARIANTS.STOCK + 1).setValue(curStk + itQty);
                    break;
                  }
                }
              }
            }
          }
        } catch (e) {}
      }
    }

    SpreadsheetApp.flush();

    var actionSummary = 'Pesanan ' + cleanInv + ' diperbarui: ';
    if (statusChanged) actionSummary += 'Status ' + oldStatus + ' -> ' + newStatus + '. ';
    if (hasOngkirUpdate) actionSummary += 'Ongkir diatur Rp ' + currentOngkir.toLocaleString('id-ID') + ' (Grand Total Rp ' + grandTotal.toLocaleString('id-ID') + '). ';

    logAudit(role || 'Admin', 'Orders', actionSummary);

    return {
      success: true,
      invoice_no: cleanInv,
      status: newStatus || oldStatus,
      shipping_cost: currentOngkir,
      grand_total: grandTotal,
      message: 'Pesanan ' + cleanInv + ' berhasil diperbarui'
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal memperbarui status pesanan: ' + err.toString()
    };
  } finally {
    lock.releaseLock();
  }
}


/**
 * Updates courier, tracking number (resi), shipping status, ship date (dd:mm:yyyy), and shipping notes for an order.
 * Protected by ScriptLock mutex and RBAC authorization.
 */
function updateOrderShipping(invoiceNo, shippingPayload, role, sessionToken) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager', 'Customer Service'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran Anda tidak berwenang memperbarui resi pengiriman.' };
    }

    var baseRole = String(role || '').split('(')[0].trim();

    if (!invoiceNo) {
      return { success: false, message: 'Nomor invoice wajib diisi' };
    }

    shippingPayload = shippingPayload || {};
    var cleanInv = String(invoiceNo).trim().toUpperCase();
    var trackingNo = String(shippingPayload.tracking_number || '').trim().toUpperCase();
    var shipStatus = String(shippingPayload.shipping_status || 'Dalam Pengiriman').trim();
    var shippedAt = String(shippingPayload.shipped_at || '').trim();
    var shipNotes = String(shippingPayload.shipping_notes || '').trim();
    var courierMethod = String(shippingPayload.shipping_method || '').trim();
    var autoUpdateOrderStatus = shippingPayload.auto_update_status !== false;

    if (baseRole === 'Customer Service') {
      autoUpdateOrderStatus = false;
    }

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var ordersSheet = ss.getSheetByName(SHEET_NAMES.ORDERS);
    if (!ordersSheet) return { success: false, message: 'Sheet Orders tidak ditemukan' };

    // Ensure rightmost tracking headers exist (Safe Migration)
    if (ordersSheet.getLastColumn() < 22) {
      ordersSheet.getRange(1, COL_ORDERS.TRACKING_NUMBER + 1).setValue('tracking_number');
      ordersSheet.getRange(1, COL_ORDERS.SHIPPING_STATUS + 1).setValue('shipping_status');
      ordersSheet.getRange(1, COL_ORDERS.SHIPPED_AT + 1).setValue('shipped_at');
      ordersSheet.getRange(1, COL_ORDERS.SHIPPING_NOTES + 1).setValue('shipping_notes');
    }

    var lastRow = ordersSheet.getLastRow();
    if (lastRow <= 1) return { success: false, message: 'Data pesanan kosong' };

    var rows = ordersSheet.getRange(2, 1, lastRow - 1, Math.max(ordersSheet.getLastColumn(), 22)).getDisplayValues();
    var targetRowIdx = -1;
    var currentStatus = '';
    var existingMethod = '';

    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i][COL_ORDERS.INVOICE_NO]).trim().toUpperCase() === cleanInv) {
        targetRowIdx = i + 2;
        currentStatus = rows[i][COL_ORDERS.STATUS];
        existingMethod = String(rows[i][COL_ORDERS.SHIPPING_METHOD] || '').trim();
        break;
      }
    }

    if (targetRowIdx === -1) {
      return { success: false, message: 'Pesanan ' + cleanInv + ' tidak ditemukan' };
    }

    if (baseRole === 'Customer Service') {
      if (courierMethod && courierMethod.toLowerCase() !== existingMethod.toLowerCase()) {
        return { success: false, message: 'Otorisasi ditolak. Customer Service hanya dapat memverifikasi resi, bukan mengubah metode pengiriman.' };
      }
      courierMethod = '';
    }

    if (courierMethod) {
      ordersSheet.getRange(targetRowIdx, COL_ORDERS.SHIPPING_METHOD + 1).setValue(courierMethod);
    }
    ordersSheet.getRange(targetRowIdx, COL_ORDERS.TRACKING_NUMBER + 1).setValue(trackingNo);
    ordersSheet.getRange(targetRowIdx, COL_ORDERS.SHIPPING_STATUS + 1).setValue(shipStatus);
    ordersSheet.getRange(targetRowIdx, COL_ORDERS.SHIPPED_AT + 1).setValue(shippedAt);
    ordersSheet.getRange(targetRowIdx, COL_ORDERS.SHIPPING_NOTES + 1).setValue(shipNotes);

    var nextOrderStatus = currentStatus;
    if (autoUpdateOrderStatus) {
      if (shipStatus === 'Terkirim') {
        nextOrderStatus = 'Selesai';
      } else if (trackingNo && (currentStatus === 'Diproses' || currentStatus === 'Verifikasi Pembayaran' || currentStatus === 'Menunggu Pembayaran')) {
        nextOrderStatus = 'Dikirim';
      }
      if (nextOrderStatus !== currentStatus) {
        ordersSheet.getRange(targetRowIdx, COL_ORDERS.STATUS + 1).setValue(nextOrderStatus);
      }
    }

    SpreadsheetApp.flush();

    logAudit(role, 'Orders', 'Resi pengiriman ' + cleanInv + ' diperbarui: ' + (courierMethod || 'Kurir') + ' | Resi: ' + (trackingNo || '-') + ' | Status Kirim: ' + shipStatus + ' | Tgl Kirim: ' + (shippedAt || '-'));

    return {
      success: true,
      invoice_no: cleanInv,
      status: nextOrderStatus,
      tracking_number: trackingNo,
      shipping_status: shipStatus,
      shipped_at: shippedAt,
      shipping_notes: shipNotes,
      shipping_method: courierMethod,
      message: 'Resi dan status pengiriman ' + cleanInv + ' berhasil disimpan.'
    };
  } catch (err) {
    return { success: false, message: 'Gagal memperbarui resi pengiriman: ' + err.toString() };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Creates a new fashion catalog product (full 14 columns including color_images_json and compare_at_price).
 */
function addProduct(productData, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran tidak berwenang menambah produk.' };
    }

    if (!productData || !productData.name || !productData.category) {
      return { success: false, message: 'Nama dan kategori produk wajib diisi' };
    }

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var sheet = ss.getSheetByName(SHEET_NAMES.PRODUCTS);
    if (!sheet) return { success: false, message: 'Sheet Products tidak ditemukan' };

    var lastRow = sheet.getLastRow();
    var nextSeq = Math.max(1, lastRow);
    var newId = 'PRD-' + ('000' + nextSeq).slice(-3);

    var timestamp = getTimestamp();
    var mpJson = typeof productData.marketplace_links === 'object'
      ? JSON.stringify(productData.marketplace_links)
      : (productData.marketplace_links_json || '{}');

    var colorImagesJson = typeof productData.color_images === 'object'
      ? JSON.stringify(productData.color_images)
      : (productData.color_images_json || '{}');

    var materialSpecsJson = typeof productData.material_specs === 'object'
      ? JSON.stringify(productData.material_specs)
      : (productData.material_specs_json || '{}');

    sheet.appendRow([
      newId,
      productData.name,
      productData.category,
      parseFloat(productData.base_price) || 0,
      productData.badge || 'None',
      productData.description || '',
      productData.image_url || 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80',
      timestamp,
      productData.name_en || productData.name,
      productData.description_en || productData.description || '',
      parseInt(productData.weight_gram, 10) || 300,
      mpJson,
      colorImagesJson,
      parseFloat(productData.compare_at_price) || 0,
      materialSpecsJson,
      productData.hover_image_url || ''
    ]);

    SpreadsheetApp.flush();
    logAudit(role, 'Products', 'Produk baru ditambahkan: ' + newId + ' (' + productData.name + ')');

    return {
      success: true,
      product_id: newId,
      message: 'Produk berhasil ditambahkan'
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal menambah produk: ' + err.toString()
    };
  }
}

/**
 * Modifies an existing fashion catalog product (supports v2.0 fields including color_images_json).
 */
function updateProduct(productData, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran tidak berwenang mengedit produk.' };
    }

    if (!productData || !productData.id) {
      return { success: false, message: 'ID produk wajib disertakan' };
    }

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var sheet = ss.getSheetByName(SHEET_NAMES.PRODUCTS);
    if (!sheet) return { success: false, message: 'Sheet Products tidak ditemukan' };

    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) return { success: false, message: 'Katalog kosong' };

    var rows = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getDisplayValues();
    var targetRowIdx = -1;

    for (var i = 0; i < rows.length; i++) {
      if (rows[i][COL_PRODUCTS.ID] === productData.id) {
        targetRowIdx = i + 2;
        break;
      }
    }

    if (targetRowIdx === -1) {
      return { success: false, message: 'Produk ' + productData.id + ' tidak ditemukan' };
    }

    if (productData.name !== undefined) sheet.getRange(targetRowIdx, COL_PRODUCTS.NAME + 1).setValue(productData.name);
    if (productData.category !== undefined) sheet.getRange(targetRowIdx, COL_PRODUCTS.CATEGORY + 1).setValue(productData.category);
    if (productData.base_price !== undefined) sheet.getRange(targetRowIdx, COL_PRODUCTS.BASE_PRICE + 1).setValue(parseFloat(productData.base_price) || 0);
    if (productData.badge !== undefined) sheet.getRange(targetRowIdx, COL_PRODUCTS.BADGE + 1).setValue(productData.badge);
    if (productData.description !== undefined) sheet.getRange(targetRowIdx, COL_PRODUCTS.DESCRIPTION + 1).setValue(productData.description);
    if (productData.image_url !== undefined) sheet.getRange(targetRowIdx, COL_PRODUCTS.IMAGE_URL + 1).setValue(productData.image_url);
    if (productData.name_en !== undefined) sheet.getRange(targetRowIdx, COL_PRODUCTS.NAME_EN + 1).setValue(productData.name_en);
    if (productData.description_en !== undefined) sheet.getRange(targetRowIdx, COL_PRODUCTS.DESCRIPTION_EN + 1).setValue(productData.description_en);
    if (productData.weight_gram !== undefined) sheet.getRange(targetRowIdx, COL_PRODUCTS.WEIGHT_GRAM + 1).setValue(parseInt(productData.weight_gram, 10) || 300);
    if (productData.marketplace_links !== undefined || productData.marketplace_links_json !== undefined) {
      var mpJson = typeof productData.marketplace_links === 'object'
        ? JSON.stringify(productData.marketplace_links)
        : (productData.marketplace_links_json || '{}');
      sheet.getRange(targetRowIdx, COL_PRODUCTS.MARKETPLACE_LINKS_JSON + 1).setValue(mpJson);
    }
    if (productData.color_images !== undefined || productData.color_images_json !== undefined) {
      var ciJson = typeof productData.color_images === 'object'
        ? JSON.stringify(productData.color_images)
        : (productData.color_images_json || '{}');
      sheet.getRange(targetRowIdx, COL_PRODUCTS.COLOR_IMAGES_JSON + 1).setValue(ciJson);
    }
    if (productData.compare_at_price !== undefined) {
      sheet.getRange(targetRowIdx, COL_PRODUCTS.COMPARE_AT_PRICE + 1).setValue(parseFloat(productData.compare_at_price) || 0);
    }
    if (productData.material_specs !== undefined || productData.material_specs_json !== undefined) {
      var msJson = typeof productData.material_specs === 'object'
        ? JSON.stringify(productData.material_specs)
        : (productData.material_specs_json || '{}');
      sheet.getRange(targetRowIdx, COL_PRODUCTS.MATERIAL_SPECS_JSON + 1).setValue(msJson);
    }
    if (productData.hover_image_url !== undefined) {
      sheet.getRange(targetRowIdx, COL_PRODUCTS.HOVER_IMAGE_URL + 1).setValue(productData.hover_image_url || '');
    }

    SpreadsheetApp.flush();
    logAudit(role, 'Products', 'Produk diperbarui: ' + productData.id);

    return {
      success: true,
      message: 'Produk ' + productData.id + ' berhasil diperbarui'
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal mengedit produk: ' + err.toString()
    };
  }
}

/**
 * Creates a new variant SKU record for a product (full 7 columns including image_url).
 */
function addVariant(variantData, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran tidak berwenang menambah varian.' };
    }

    if (!variantData || !variantData.product_id || !variantData.sku) {
      return { success: false, message: 'Product ID dan SKU varian wajib diisi' };
    }

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var sheet = ss.getSheetByName(SHEET_NAMES.VARIANTS);
    if (!sheet) return { success: false, message: 'Sheet ProductVariants tidak ditemukan' };

    var lastRow = sheet.getLastRow();
    var nextSeq = Math.max(1, lastRow);
    var newVariantId = 'VAR-' + ('0000' + nextSeq).slice(-4);

    sheet.appendRow([
      newVariantId,
      variantData.product_id,
      variantData.sku,
      variantData.color || 'Standar',
      variantData.size || 'M',
      parseInt(variantData.stock, 10) || 0,
      variantData.image_url || ''
    ]);

    SpreadsheetApp.flush();
    logAudit(role, 'ProductVariants', 'Varian baru ditambahkan: ' + newVariantId + ' (SKU: ' + variantData.sku + ')');

    return {
      success: true,
      variant_id: newVariantId,
      message: 'Varian berhasil ditambahkan'
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal menambah varian: ' + err.toString()
    };
  }
}

/**
 * Updates stock quantity, color, size, or image_url of an existing variant.
 */
function updateVariant(variantData, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran tidak berwenang mengedit varian.' };
    }

    if (!variantData || (!variantData.variant_id && !variantData.sku)) {
      return { success: false, message: 'ID Varian atau SKU wajib disertakan' };
    }

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var sheet = ss.getSheetByName(SHEET_NAMES.VARIANTS);
    if (!sheet) return { success: false, message: 'Sheet ProductVariants tidak ditemukan' };

    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) return { success: false, message: 'Daftar varian kosong' };

    var rows = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getDisplayValues();
    var targetRowIdx = -1;

    for (var i = 0; i < rows.length; i++) {
      if (
        (variantData.variant_id && rows[i][COL_VARIANTS.VARIANT_ID] === variantData.variant_id) ||
        (variantData.sku && rows[i][COL_VARIANTS.SKU] === variantData.sku)
      ) {
        targetRowIdx = i + 2;
        break;
      }
    }

    if (targetRowIdx === -1) {
      return { success: false, message: 'Varian SKU tidak ditemukan' };
    }

    if (variantData.color !== undefined) sheet.getRange(targetRowIdx, COL_VARIANTS.COLOR + 1).setValue(variantData.color);
    if (variantData.size !== undefined) sheet.getRange(targetRowIdx, COL_VARIANTS.SIZE + 1).setValue(variantData.size);
    if (variantData.stock !== undefined) sheet.getRange(targetRowIdx, COL_VARIANTS.STOCK + 1).setValue(parseInt(variantData.stock, 10) || 0);
    if (variantData.image_url !== undefined) sheet.getRange(targetRowIdx, COL_VARIANTS.IMAGE_URL + 1).setValue(variantData.image_url);

    SpreadsheetApp.flush();
    logAudit(role, 'ProductVariants', 'Varian SKU ' + (variantData.sku || variantData.variant_id) + ' diperbarui');

    return {
      success: true,
      message: 'Varian berhasil diperbarui'
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal mengedit varian: ' + err.toString()
    };
  }
}

/**
 * Deletes a product and its associated variants from the database.
 */
function deleteProduct(productId, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran tidak berwenang menghapus produk.' };
    }

    if (!productId) {
      return { success: false, message: 'ID produk wajib disertakan' };
    }

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var prodSheet = ss.getSheetByName(SHEET_NAMES.PRODUCTS);
    var varSheet = ss.getSheetByName(SHEET_NAMES.VARIANTS);
    if (!prodSheet || !varSheet) return { success: false, message: 'Sheet Products atau ProductVariants tidak ditemukan' };

    // 1. Delete associated variants from bottom up
    var varLastRow = varSheet.getLastRow();
    if (varLastRow > 1) {
      var varRows = varSheet.getRange(2, 1, varLastRow - 1, varSheet.getLastColumn()).getDisplayValues();
      for (var v = varRows.length - 1; v >= 0; v--) {
        if (varRows[v][COL_VARIANTS.PRODUCT_ID] === productId) {
          varSheet.deleteRow(v + 2);
        }
      }
    }

    // 2. Delete product row
    var prodLastRow = prodSheet.getLastRow();
    if (prodLastRow <= 1) return { success: false, message: 'Katalog kosong' };

    var prodRows = prodSheet.getRange(2, 1, prodLastRow - 1, prodSheet.getLastColumn()).getDisplayValues();
    var targetRowIdx = -1;
    var targetName = '';

    for (var p = 0; p < prodRows.length; p++) {
      if (prodRows[p][COL_PRODUCTS.ID] === productId) {
        targetRowIdx = p + 2;
        targetName = prodRows[p][COL_PRODUCTS.NAME];
        break;
      }
    }

    if (targetRowIdx === -1) {
      return { success: false, message: 'Produk ' + productId + ' tidak ditemukan' };
    }

    prodSheet.deleteRow(targetRowIdx);
    SpreadsheetApp.flush();
    logAudit(role, 'Products', 'Produk dihapus: ' + productId + ' (' + targetName + ') beserta variannya');

    return {
      success: true,
      message: 'Produk ' + productId + ' (' + targetName + ') berhasil dihapus dari sistem'
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal menghapus produk: ' + err.toString()
    };
  }
}

/**
 * Deletes a single SKU variant record from the database.
 */
function deleteVariant(variantId, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran tidak berwenang menghapus varian.' };
    }

    if (!variantId) {
      return { success: false, message: 'ID Varian wajib disertakan' };
    }

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var sheet = ss.getSheetByName(SHEET_NAMES.VARIANTS);
    if (!sheet) return { success: false, message: 'Sheet ProductVariants tidak ditemukan' };

    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) return { success: false, message: 'Daftar varian kosong' };

    var rows = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getDisplayValues();
    var targetRowIdx = -1;
    var targetSku = '';

    for (var i = 0; i < rows.length; i++) {
      if (rows[i][COL_VARIANTS.VARIANT_ID] === variantId || rows[i][COL_VARIANTS.SKU] === variantId) {
        targetRowIdx = i + 2;
        targetSku = rows[i][COL_VARIANTS.SKU];
        break;
      }
    }

    if (targetRowIdx === -1) {
      return { success: false, message: 'Varian SKU ' + variantId + ' tidak ditemukan' };
    }

    sheet.deleteRow(targetRowIdx);
    SpreadsheetApp.flush();
    logAudit(role, 'ProductVariants', 'Varian SKU ' + (targetSku || variantId) + ' dihapus');

    return {
      success: true,
      message: 'Varian SKU ' + (targetSku || variantId) + ' berhasil dihapus'
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal menghapus varian: ' + err.toString()
    };
  }
}

/**
 * Quick inline stock updater for SKU variant.
 */
function updateVariantStock(variantId, newStock, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran tidak berwenang memperbarui stok.' };
    }

    if (!variantId) {
      return { success: false, message: 'ID Varian wajib disertakan' };
    }

    var stockNum = parseInt(newStock, 10);
    if (isNaN(stockNum) || stockNum < 0) {
      return { success: false, message: 'Jumlah stok harus berupa angka non-negatif (>= 0)' };
    }

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var sheet = ss.getSheetByName(SHEET_NAMES.VARIANTS);
    if (!sheet) return { success: false, message: 'Sheet ProductVariants tidak ditemukan' };

    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) return { success: false, message: 'Daftar varian kosong' };

    var rows = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getDisplayValues();
    var targetRowIdx = -1;
    var targetSku = '';

    for (var i = 0; i < rows.length; i++) {
      if (rows[i][COL_VARIANTS.VARIANT_ID] === variantId || rows[i][COL_VARIANTS.SKU] === variantId) {
        targetRowIdx = i + 2;
        targetSku = rows[i][COL_VARIANTS.SKU];
        break;
      }
    }

    if (targetRowIdx === -1) {
      return { success: false, message: 'Varian SKU tidak ditemukan' };
    }

    sheet.getRange(targetRowIdx, COL_VARIANTS.STOCK + 1).setValue(stockNum);
    SpreadsheetApp.flush();
    logAudit(role, 'ProductVariants', 'Stok varian ' + (targetSku || variantId) + ' diubah menjadi: ' + stockNum);

    return {
      success: true,
      variant_id: variantId,
      sku: targetSku,
      new_stock: stockNum,
      message: 'Stok SKU ' + (targetSku || variantId) + ' berhasil diubah menjadi ' + stockNum
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal memperbarui stok varian: ' + err.toString()
    };
  }
}

/**
 * Returns all promo coupons including parsed promo rules_json.
 */
function getCoupons(role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran tidak berwenang melihat daftar kupon admin.', coupons: [] };
    }
    var rows = getSheetDisplayRows(SHEET_NAMES.COUPONS);
    var list = [];

    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var rawRules = row.length > COL_COUPONS.RULES_JSON ? (row[COL_COUPONS.RULES_JSON] || '{}') : '{}';
      var parsedRules = {};
      try {
        parsedRules = rawRules ? JSON.parse(rawRules) : {};
      } catch (e) {
        parsedRules = {};
      }
      list.push({
        code: row[COL_COUPONS.CODE],
        discount_type: row[COL_COUPONS.DISCOUNT_TYPE],
        discount_value: parseFloat(row[COL_COUPONS.DISCOUNT_VALUE]) || 0,
        min_spend: parseFloat(row[COL_COUPONS.MIN_SPEND]) || 0,
        description: row[COL_COUPONS.DESCRIPTION],
        is_active: String(row[COL_COUPONS.IS_ACTIVE]).toUpperCase() === 'TRUE',
        rules: parsedRules,
        rules_json: rawRules
      });
    }

    return { success: true, coupons: list };
  } catch (err) {
    return { success: false, message: 'Gagal mengambil kupon: ' + err.toString(), coupons: [] };
  }
}

/**
 * Returns only active promo coupons safe for public storefront quick-apply chips.
 */
function getPublicCoupons() {
  try {
    var rows = getSheetDisplayRows(SHEET_NAMES.COUPONS);
    var active = [];

    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (String(row[COL_COUPONS.IS_ACTIVE]).toUpperCase() === 'TRUE') {
        var rawRules = row.length > COL_COUPONS.RULES_JSON ? (row[COL_COUPONS.RULES_JSON] || '{}') : '{}';
        var parsedRules = {};
        try {
          parsedRules = rawRules ? JSON.parse(rawRules) : {};
        } catch (e) {
          parsedRules = {};
        }
        active.push({
          code: row[COL_COUPONS.CODE],
          discount_type: row[COL_COUPONS.DISCOUNT_TYPE],
          discount_value: parseFloat(row[COL_COUPONS.DISCOUNT_VALUE]) || 0,
          min_spend: parseFloat(row[COL_COUPONS.MIN_SPEND]) || 0,
          description: row[COL_COUPONS.DESCRIPTION],
          rules: parsedRules,
          rules_json: rawRules
        });
      }
    }

    return { success: true, coupons: active };
  } catch (err) {
    return { success: false, message: 'Gagal mengambil kupon publik: ' + err.toString(), coupons: [] };
  }
}

/**
 * Creates a new promotional coupon code with optional rules_json (7-column schema).
 */
function addCoupon(couponData, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran tidak berwenang menambah kupon.' };
    }

    if (!couponData || !couponData.code) {
      return { success: false, message: 'Kode kupon wajib diisi' };
    }

    var cleanCode = String(couponData.code).trim().toUpperCase();

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var sheet = ss.getSheetByName(SHEET_NAMES.COUPONS);
    if (!sheet) return { success: false, message: 'Sheet Coupons tidak ditemukan' };

    var existingCodes = [];
    var lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      existingCodes = sheet.getRange(2, COL_COUPONS.CODE + 1, lastRow - 1, 1).getDisplayValues().map(function(r) { return r[0].toUpperCase(); });
    }

    if (existingCodes.indexOf(cleanCode) > -1) {
      return { success: false, message: 'Kode kupon ' + cleanCode + ' sudah pernah dibuat' };
    }

    var rulesJson = typeof couponData.rules === 'object' && couponData.rules !== null
      ? JSON.stringify(couponData.rules)
      : (couponData.rules_json || '{}');

    sheet.appendRow([
      cleanCode,
      String(couponData.discount_type || 'PERCENT').toUpperCase(),
      parseFloat(couponData.discount_value) || 0,
      parseFloat(couponData.min_spend) || 0,
      couponData.description || '',
      couponData.is_active === false ? 'FALSE' : 'TRUE',
      rulesJson
    ]);

    SpreadsheetApp.flush();
    logAudit(role, 'Coupons', 'Kupon promo baru ditambahkan: ' + cleanCode + ' (' + (couponData.discount_type || 'PERCENT') + ')');

    return { success: true, message: 'Kupon ' + cleanCode + ' berhasil ditambahkan' };
  } catch (err) {
    return { success: false, message: 'Gagal menambah kupon: ' + err.toString() };
  }
}

/**
 * Modifies an existing promotional coupon code including rules_json.
 */
function updateCoupon(couponData, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran tidak berwenang mengedit kupon.' };
    }

    if (!couponData || !couponData.code) {
      return { success: false, message: 'Kode kupon wajib disertakan' };
    }

    var cleanCode = String(couponData.code).trim().toUpperCase();

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var sheet = ss.getSheetByName(SHEET_NAMES.COUPONS);
    if (!sheet) return { success: false, message: 'Sheet Coupons tidak ditemukan' };

    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) return { success: false, message: 'Daftar kupon kosong' };

    var rows = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getDisplayValues();
    var targetRowIdx = -1;

    for (var i = 0; i < rows.length; i++) {
      if (rows[i][COL_COUPONS.CODE].toUpperCase() === cleanCode) {
        targetRowIdx = i + 2;
        break;
      }
    }

    if (targetRowIdx === -1) {
      return { success: false, message: 'Kupon ' + cleanCode + ' tidak ditemukan' };
    }

    if (couponData.discount_type !== undefined) sheet.getRange(targetRowIdx, COL_COUPONS.DISCOUNT_TYPE + 1).setValue(String(couponData.discount_type).toUpperCase());
    if (couponData.discount_value !== undefined) sheet.getRange(targetRowIdx, COL_COUPONS.DISCOUNT_VALUE + 1).setValue(parseFloat(couponData.discount_value) || 0);
    if (couponData.min_spend !== undefined) sheet.getRange(targetRowIdx, COL_COUPONS.MIN_SPEND + 1).setValue(parseFloat(couponData.min_spend) || 0);
    if (couponData.description !== undefined) sheet.getRange(targetRowIdx, COL_COUPONS.DESCRIPTION + 1).setValue(couponData.description);
    if (couponData.is_active !== undefined) sheet.getRange(targetRowIdx, COL_COUPONS.IS_ACTIVE + 1).setValue(couponData.is_active ? 'TRUE' : 'FALSE');
    if (couponData.rules !== undefined || couponData.rules_json !== undefined) {
      var updRulesJson = typeof couponData.rules === 'object' && couponData.rules !== null
        ? JSON.stringify(couponData.rules)
        : (couponData.rules_json || '{}');
      sheet.getRange(targetRowIdx, COL_COUPONS.RULES_JSON + 1).setValue(updRulesJson);
    }

    SpreadsheetApp.flush();
    logAudit(role, 'Coupons', 'Kupon ' + cleanCode + ' diperbarui');

    return { success: true, message: 'Kupon ' + cleanCode + ' berhasil diperbarui' };
  } catch (err) {
    return { success: false, message: 'Gagal memperbarui kupon: ' + err.toString() };
  }
}

/**
 * Returns all registered customers in the Customer Directory.
 * Restricted strictly to Super Admin and Customer Service.
 */
function getCustomers(role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Customer Service'], sessionToken)) {
      return {
        success: false,
        message: 'Otorisasi ditolak. Direktori pelanggan hanya untuk Super Admin dan Customer Service.',
        customers: []
      };
    }

    var rows = getSheetDisplayRows(SHEET_NAMES.CUSTOMERS);
    var list = [];

    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      list.push({
        customer_id: row[COL_CUSTOMERS.CUSTOMER_ID],
        name: row[COL_CUSTOMERS.NAME],
        whatsapp_no: row[COL_CUSTOMERS.WHATSAPP_NO],
        total_orders: parseInt(row[COL_CUSTOMERS.TOTAL_ORDERS], 10) || 0,
        total_spent: parseFloat(row[COL_CUSTOMERS.TOTAL_SPENT]) || 0,
        created_at: row[COL_CUSTOMERS.CREATED_AT],
        notes: row[COL_CUSTOMERS.NOTES]
      });
    }

    return { success: true, customers: list };
  } catch (err) {
    return { success: false, message: 'Gagal mengambil direktori pelanggan: ' + err.toString(), customers: [] };
  }
}

/**
 * Returns all campaigns and bundle sets (including inactive ones) for Admin management.
 */
function getCampaigns() {
  try {
    var rows = getSheetDisplayRows(SHEET_NAMES.CAMPAIGNS);
    var list = [];

    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var items = [];
      try {
        items = JSON.parse(row[COL_CAMPAIGNS.BUNDLE_ITEMS_JSON]);
      } catch (e) {}

      list.push({
        campaign_id: row[COL_CAMPAIGNS.CAMPAIGN_ID],
        banner_title: row[COL_CAMPAIGNS.BANNER_TITLE],
        banner_desc: row[COL_CAMPAIGNS.BANNER_DESC],
        ends_at: row[COL_CAMPAIGNS.ENDS_AT],
        is_active: String(row[COL_CAMPAIGNS.IS_ACTIVE]).toUpperCase() === 'TRUE',
        bundle_items: items,
        normal_price: parseFloat(row[COL_CAMPAIGNS.NORMAL_PRICE]) || 0,
        bundle_price: parseFloat(row[COL_CAMPAIGNS.BUNDLE_PRICE]) || 0
      });
    }

    return { success: true, campaigns: list };
  } catch (err) {
    return { success: false, message: 'Gagal mengambil kampanye: ' + err.toString(), campaigns: [] };
  }
}

/**
 * Creates a new flash sale banner or outfit bundle set.
 */
function addCampaign(campaignData, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran tidak berwenang menambah kampanye.' };
    }

    if (!campaignData || !campaignData.banner_title) {
      return { success: false, message: 'Judul kampanye wajib diisi' };
    }

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var sheet = ss.getSheetByName(SHEET_NAMES.CAMPAIGNS);
    if (!sheet) return { success: false, message: 'Sheet CampaignsAndBundles tidak ditemukan' };

    var lastRow = sheet.getLastRow();
    var nextSeq = Math.max(1, lastRow);
    var newId = 'CMP-' + ('000' + nextSeq).slice(-3);

    var itemsJson = typeof campaignData.bundle_items === 'string'
      ? campaignData.bundle_items
      : JSON.stringify(campaignData.bundle_items || []);

    sheet.appendRow([
      newId,
      campaignData.banner_title,
      campaignData.banner_desc || '',
      campaignData.ends_at || '2026-12-31 23:59:59',
      campaignData.is_active === false ? 'FALSE' : 'TRUE',
      itemsJson,
      parseFloat(campaignData.normal_price) || 0,
      parseFloat(campaignData.bundle_price) || 0
    ]);

    SpreadsheetApp.flush();
    logAudit(role, 'Campaigns', 'Kampanye bundling baru ditambahkan: ' + newId);

    return { success: true, campaign_id: newId, message: 'Kampanye berhasil dibuat' };
  } catch (err) {
    return { success: false, message: 'Gagal membuat kampanye: ' + err.toString() };
  }
}

/**
 * Modifies an existing flash sale banner or outfit bundle set.
 */
function updateCampaign(campaignData, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran tidak berwenang mengedit kampanye.' };
    }

    if (!campaignData || !campaignData.campaign_id) {
      return { success: false, message: 'ID kampanye wajib disertakan' };
    }

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var sheet = ss.getSheetByName(SHEET_NAMES.CAMPAIGNS);
    if (!sheet) return { success: false, message: 'Sheet CampaignsAndBundles tidak ditemukan' };

    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) return { success: false, message: 'Daftar kampanye kosong' };

    var rows = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getDisplayValues();
    var targetRowIdx = -1;

    for (var i = 0; i < rows.length; i++) {
      if (rows[i][COL_CAMPAIGNS.CAMPAIGN_ID] === campaignData.campaign_id) {
        targetRowIdx = i + 2;
        break;
      }
    }

    if (targetRowIdx === -1) {
      return { success: false, message: 'Kampanye ' + campaignData.campaign_id + ' tidak ditemukan' };
    }

    if (campaignData.banner_title !== undefined) sheet.getRange(targetRowIdx, COL_CAMPAIGNS.BANNER_TITLE + 1).setValue(campaignData.banner_title);
    if (campaignData.banner_desc !== undefined) sheet.getRange(targetRowIdx, COL_CAMPAIGNS.BANNER_DESC + 1).setValue(campaignData.banner_desc);
    if (campaignData.ends_at !== undefined) sheet.getRange(targetRowIdx, COL_CAMPAIGNS.ENDS_AT + 1).setValue(campaignData.ends_at);
    if (campaignData.is_active !== undefined) sheet.getRange(targetRowIdx, COL_CAMPAIGNS.IS_ACTIVE + 1).setValue(campaignData.is_active ? 'TRUE' : 'FALSE');
    if (campaignData.bundle_items !== undefined) {
      var itemsStr = typeof campaignData.bundle_items === 'string' ? campaignData.bundle_items : JSON.stringify(campaignData.bundle_items);
      sheet.getRange(targetRowIdx, COL_CAMPAIGNS.BUNDLE_ITEMS_JSON + 1).setValue(itemsStr);
    }
    if (campaignData.normal_price !== undefined) sheet.getRange(targetRowIdx, COL_CAMPAIGNS.NORMAL_PRICE + 1).setValue(parseFloat(campaignData.normal_price) || 0);
    if (campaignData.bundle_price !== undefined) sheet.getRange(targetRowIdx, COL_CAMPAIGNS.BUNDLE_PRICE + 1).setValue(parseFloat(campaignData.bundle_price) || 0);

    SpreadsheetApp.flush();
    logAudit(role, 'Campaigns', 'Kampanye ' + campaignData.campaign_id + ' diperbarui');

    return { success: true, message: 'Kampanye berhasil diperbarui' };
  } catch (err) {
    return { success: false, message: 'Gagal memperbarui kampanye: ' + err.toString() };
  }
}

/**
 * Deletes a flash sale banner or outfit bundle campaign from the database.
 */
function deleteCampaign(campaignId, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran tidak berwenang menghapus kampanye.' };
    }

    if (!campaignId) {
      return { success: false, message: 'ID kampanye wajib disertakan' };
    }

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var sheet = ss.getSheetByName(SHEET_NAMES.CAMPAIGNS);
    if (!sheet) return { success: false, message: 'Sheet CampaignsAndBundles tidak ditemukan' };

    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) return { success: false, message: 'Daftar kampanye kosong' };

    var rows = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getDisplayValues();
    var targetRowIdx = -1;
    var targetTitle = '';

    for (var i = 0; i < rows.length; i++) {
      if (rows[i][COL_CAMPAIGNS.CAMPAIGN_ID] === campaignId) {
        targetRowIdx = i + 2;
        targetTitle = rows[i][COL_CAMPAIGNS.BANNER_TITLE];
        break;
      }
    }

    if (targetRowIdx === -1) {
      return { success: false, message: 'Kampanye ' + campaignId + ' tidak ditemukan' };
    }

    sheet.deleteRow(targetRowIdx);
    SpreadsheetApp.flush();
    logAudit(role, 'Campaigns', 'Kampanye ' + campaignId + ' (' + targetTitle + ') dihapus');

    return {
      success: true,
      message: 'Kampanye ' + campaignId + ' (' + targetTitle + ') berhasil dihapus'
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal menghapus kampanye: ' + err.toString()
    };
  }
}

/**
 * Returns all submitted size exchange and return requests.
 */

/**
 * Uploads bundle cover image to Google Drive and returns direct link
 * @param {string} base64Data
 * @param {string} mimeType
 * @param {string} fileName
 * @param {string} campaignId
 * @param {string} role
 * @return {Object}
 */
function uploadBundleImage(base64Data, mimeType, fileName, campaignId, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Pengunggahan foto bundle hanya untuk Admin/Manager.' };
    }

    if (!base64Data) {
      return { success: false, message: 'Data foto base64 wajib disertakan' };
    }

    var cleanBase64 = base64Data;
    if (cleanBase64.indexOf(',') > -1) {
      cleanBase64 = cleanBase64.split(',')[1];
    }

    mimeType = mimeType || 'image/jpeg';
    var ext = mimeType.indexOf('png') > -1 ? '.png' : (mimeType.indexOf('webp') > -1 ? '.webp' : '.jpg');
    var autoName = 'BUNDLE_' + (campaignId || 'PROMO') + '_' + new Date().getTime() + ext;
    fileName = fileName || autoName;

    var decodedBytes;
    try {
      decodedBytes = Utilities.base64Decode(cleanBase64);
    } catch (e) {
      return { success: false, message: 'Format base64 gambar tidak valid' };
    }

    var blob = Utilities.newBlob(decodedBytes, mimeType, fileName);

    var settings = loadSettingsDictionary();
    var folderName = settings['DRIVE_PRODUCTS_FOLDER_NAME'] || 'ARYASTORE_PRODUCTS';

    var directImageUrl = '';
    var directThumbUrl = '';
    var fileId = '';

    if (typeof DriveApp !== 'undefined') {
      var folderIterator = DriveApp.getFoldersByName(folderName);
      var targetFolder = folderIterator.hasNext() ? folderIterator.next() : DriveApp.createFolder(folderName);

      var driveFile = targetFolder.createFile(blob);
      driveFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      fileId = driveFile.getId();

      directImageUrl = 'https://lh3.googleusercontent.com/d/' + fileId + '=w1000';
      directThumbUrl = 'https://drive.google.com/thumbnail?id=' + fileId + '&sz=w1000';

      logAudit(role, 'Bundles', 'Foto sampul bundle diunggah ke Google Drive: ' + fileName + ' (ID: ' + fileId + ', Kampanye: ' + (campaignId || 'Baru') + ')');

      return {
        success: true,
        fileId: fileId,
        imageUrl: directImageUrl,
        thumbnailUrl: directThumbUrl,
        driveViewUrl: driveFile.getUrl(),
        message: 'Foto sampul paket bundle berhasil diunggah ke Google Drive.'
      };
    } else {
      fileId = 'sim_bundle_' + new Date().getTime();
      directImageUrl = 'https://lh3.googleusercontent.com/d/' + fileId + '=w1000';
      directThumbUrl = directImageUrl;

      return {
        success: true,
        fileId: fileId,
        imageUrl: directImageUrl,
        thumbnailUrl: directThumbUrl,
        driveViewUrl: directImageUrl,
        message: 'Simulasi unggah foto sampul bundle berhasil.'
      };
    }
  } catch (err) {
    return { success: false, message: 'Gagal mengunggah foto bundle: ' + err.toString() };
  }
}

function getReturns(role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager', 'Customer Service'], sessionToken)) {
      return {
        success: false,
        message: 'Otorisasi ditolak. Akses daftar retur memerlukan peran Admin/Staff.',
        returns: []
      };
    }

    var rows = getSheetDisplayRows(SHEET_NAMES.RETURNS);
    var list = [];

    for (var i = rows.length - 1; i >= 0; i--) {
      var row = rows[i];
      list.push({
        return_id: row[COL_RETURNS.RETURN_ID],
        invoice_no: row[COL_RETURNS.INVOICE_NO],
        customer_name: row[COL_RETURNS.CUSTOMER_NAME],
        reason: row[COL_RETURNS.REASON],
        requested_size: row[COL_RETURNS.REQUESTED_SIZE],
        status: row[COL_RETURNS.STATUS],
        admin_notes: row[COL_RETURNS.ADMIN_NOTES]
      });
    }

    return { success: true, returns: list };
  } catch (err) {
    return { success: false, message: 'Gagal mengambil daftar retur: ' + err.toString(), returns: [] };
  }
}

/**
 * Updates status and administrative decision notes for a return request.
 */
function updateReturn(returnId, newStatus, adminNotes, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager', 'Customer Service'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Peran tidak berwenang memperbarui retur.' };
    }

    if (!returnId) {
      return { success: false, message: 'ID Retur wajib disertakan' };
    }

    var cleanId = String(returnId).trim().toUpperCase();

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var sheet = ss.getSheetByName(SHEET_NAMES.RETURNS);
    if (!sheet) return { success: false, message: 'Sheet Returns tidak ditemukan' };

    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) return { success: false, message: 'Daftar retur kosong' };

    var rows = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getDisplayValues();
    var targetRowIdx = -1;

    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i][COL_RETURNS.RETURN_ID]).trim().toUpperCase() === cleanId) {
        targetRowIdx = i + 2;
        break;
      }
    }

    if (targetRowIdx === -1) {
      return { success: false, message: 'Pengajuan retur ' + cleanId + ' tidak ditemukan' };
    }

    if (newStatus) sheet.getRange(targetRowIdx, COL_RETURNS.STATUS + 1).setValue(newStatus);
    if (adminNotes !== undefined) sheet.getRange(targetRowIdx, COL_RETURNS.ADMIN_NOTES + 1).setValue(adminNotes);

    SpreadsheetApp.flush();
    logAudit(role, 'Returns', 'Retur ' + cleanId + ' diubah ke status ' + newStatus + ' (' + (adminNotes || '') + ')');

    return { success: true, message: 'Status retur ' + cleanId + ' berhasil diperbarui' };
  } catch (err) {
    return { success: false, message: 'Gagal memperbarui retur: ' + err.toString() };
  }
}

/**
 * Returns latest 100 chronological audit log activities.
 * Strictly restricted to Super Admin.
 */
function getAuditLogs(role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin'], sessionToken)) {
      return {
        success: false,
        message: 'Otorisasi ditolak. Log audit hanya dapat diakses oleh Super Admin.',
        logs: []
      };
    }

    var rows = getSheetDisplayRows(SHEET_NAMES.AUDIT_LOGS);
    var list = [];

    var startIdx = Math.max(0, rows.length - 100);
    for (var i = rows.length - 1; i >= startIdx; i--) {
      var row = rows[i];
      list.push({
        timestamp: row[COL_AUDIT_LOGS.TIMESTAMP],
        actor_role: row[COL_AUDIT_LOGS.ACTOR_ROLE],
        module: row[COL_AUDIT_LOGS.MODULE],
        action_detail: row[COL_AUDIT_LOGS.ACTION_DETAIL]
      });
    }

    return { success: true, logs: list };
  } catch (err) {
    return { success: false, message: 'Gagal mengambil audit log: ' + err.toString(), logs: [] };
  }
}

/**
 * Computes the 4-Stage Conversion Funnel and conversion ratios from EventLogs telemetry.
 */
function getConversionFunnel(role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Akses funnel konversi memerlukan peran Super Admin atau Store Manager.' };
    }
    var rows = getSheetDisplayRows(SHEET_NAMES.EVENT_LOGS);

    var countViews = 0;
    var countCart = 0;
    var countCheckout = 0;
    var countPaid = 0;

    for (var i = 0; i < rows.length; i++) {
      var eventName = rows[i][COL_EVENT_LOGS.EVENT_NAME];
      if (eventName === 'product_view' || eventName === 'page_view') {
        countViews++;
      } else if (eventName === 'add_to_cart') {
        countCart++;
      } else if (eventName === 'wa_checkout') {
        countCheckout++;
      } else if (eventName === 'order_completed') {
        countPaid++;
      }
    }

    var orderRows = getSheetDisplayRows(SHEET_NAMES.ORDERS);
    if (countCheckout === 0 && orderRows.length > 0) {
      countCheckout = orderRows.length;
    }
    if (countPaid === 0) {
      for (var o = 0; o < orderRows.length; o++) {
        if (orderRows[o][COL_ORDERS.STATUS] === 'Selesai') {
          countPaid++;
        }
      }
    }

    var baseViews = Math.max(countViews, 1);
    var rateCart = Math.round((countCart / baseViews) * 100);
    var rateCheckout = countCart > 0 ? Math.round((countCheckout / countCart) * 100) : 0;
    var ratePaid = countCheckout > 0 ? Math.round((countPaid / countCheckout) * 100) : 0;
    var rateOverall = Math.round((countPaid / baseViews) * 100);

    return {
      success: true,
      stages: [
        { key: 'views', label: '1. Lihat Katalog / Produk', count: countViews, rate: 100 },
        { key: 'cart', label: '2. Tambah ke Keranjang', count: countCart, rate: rateCart },
        { key: 'checkout', label: '3. Checkout WhatsApp', count: countCheckout, rate: rateCheckout },
        { key: 'paid', label: '4. Pembayaran Selesai', count: countPaid, rate: ratePaid }
      ],
      conversionRates: {
        cartFromViews: rateCart,
        checkoutFromCart: rateCheckout,
        paidFromCheckout: ratePaid,
        overallConversion: rateOverall
      }
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal menghitung funnel konversi: ' + err.toString()
    };
  }
}

/**
 * Generates an RFC 4180-compliant CSV string of all order records including 24-column Province & Address data.
 * Strictly restricted to Super Admin.
 */
function exportOrdersCSV(role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin'], sessionToken)) {
      return {
        success: false,
        message: 'Otorisasi ditolak. Ekspor data pesanan CSV hanya untuk Super Admin.'
      };
    }

    var rows = getSheetDisplayRows(SHEET_NAMES.ORDERS);
    var headers = [
      'No Invoice',
      'Tanggal',
      'ID Pelanggan',
      'Nama Pelanggan',
      'WhatsApp',
      'Subtotal',
      'Kode Kupon',
      'Diskon Kupon',
      'Metode Pengiriman',
      'Ongkos Kirim',
      'Grand Total',
      'Status Pesanan',
      'URL Bukti Bayar',
      'Zona Pengiriman',
      'Provinsi',
      'Alamat Lengkap',
      'Mata Uang',
      'Nilai Tukar',
      'UTM Source',
      'Nomor Resi',
      'Status Pengiriman',
      'Tanggal Kirim',
      'Catatan Pengiriman'
    ];

    var csvLines = [headers.join(',')];

    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var rawAddr = r.length > COL_ORDERS.ADDRESS_JSON ? (r[COL_ORDERS.ADDRESS_JSON] || '') : '';
      var addrObj = {};
      try {
        addrObj = rawAddr ? JSON.parse(rawAddr) : {};
      } catch (e) {
        addrObj = {};
      }
      var prov = r.length > COL_ORDERS.PROVINCE && r[COL_ORDERS.PROVINCE]
        ? r[COL_ORDERS.PROVINCE]
        : (addrObj.province || inferProvinceFromZone_(r[COL_ORDERS.SHIPPING_ZONE]));
      var addrParts = [];
      if (addrObj.street_address) addrParts.push(addrObj.street_address);
      if (addrObj.district) addrParts.push(addrObj.district);
      if (addrObj.city) addrParts.push(addrObj.city);
      if (prov) addrParts.push(prov);
      if (addrObj.postal_code) addrParts.push(addrObj.postal_code);
      if (addrObj.country) addrParts.push(addrObj.country);
      var formattedAddr = addrParts.join(', ');

      var fields = [
        r[COL_ORDERS.INVOICE_NO],
        r[COL_ORDERS.CREATED_AT],
        r[COL_ORDERS.CUSTOMER_ID],
        r[COL_ORDERS.CUSTOMER_NAME],
        r[COL_ORDERS.WHATSAPP_NO],
        r[COL_ORDERS.SUBTOTAL],
        r[COL_ORDERS.COUPON_CODE],
        r[COL_ORDERS.COUPON_DISCOUNT],
        r[COL_ORDERS.SHIPPING_METHOD],
        r[COL_ORDERS.SHIPPING_COST],
        r[COL_ORDERS.GRAND_TOTAL],
        r[COL_ORDERS.STATUS],
        r[COL_ORDERS.PAYMENT_PROOF_URL],
        r[COL_ORDERS.SHIPPING_ZONE] || 'DOMESTIK',
        prov,
        formattedAddr,
        r[COL_ORDERS.CURRENCY_CODE] || 'IDR',
        r[COL_ORDERS.EXCHANGE_RATE] || '1',
        r[COL_ORDERS.UTM_SOURCE] || 'direct',
        r[COL_ORDERS.TRACKING_NUMBER] || '',
        r[COL_ORDERS.SHIPPING_STATUS] || '',
        r[COL_ORDERS.SHIPPED_AT] || '',
        r[COL_ORDERS.SHIPPING_NOTES] || ''
      ];

      var escapedFields = fields.map(function(val) {
        var str = String(val || '');
        if (str.indexOf(',') > -1 || str.indexOf('"') > -1 || str.indexOf('\n') > -1) {
          str = '"' + str.replace(/"/g, '""') + '"';
        }
        return str;
      });

      csvLines.push(escapedFields.join(','));
    }

    var csvContent = csvLines.join('\r\n');
    var filename = 'rekap_pesanan_aryastore_' + Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyyMMdd_HHmmss') + '.csv';
    logAudit(role, 'Orders', 'Ekspor CSV pesanan (' + rows.length + ' baris) diunduh');

    return {
      success: true,
      csv: csvContent,
      filename: filename
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal membuat file ekspor CSV: ' + err.toString()
    };
  }
}

/**
 * Generates a multi-tab Google Spreadsheet KPI Report in Google Drive.
 * Strictly restricted to Super Admin.
 */
function exportDashboardToGoogleSheet(exportPayload, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin'], sessionToken)) {
      return {
        success: false,
        message: 'Otorisasi ditolak. Ekspor laporan KPI ke Google Sheets hanya untuk Super Admin.'
      };
    }

    if (typeof SpreadsheetApp === 'undefined') {
      return {
        success: false,
        message: 'SpreadsheetApp tidak tersedia di lingkungan lokal.'
      };
    }

    exportPayload = exportPayload || {};
    var selectedTabs = Array.isArray(exportPayload.tabs) && exportPayload.tabs.length > 0
      ? exportPayload.tabs
      : (Array.isArray(exportPayload.sections) && exportPayload.sections.length > 0
        ? exportPayload.sections
        : ['kpis', 'provinces', 'categories', 'orders', 'products', 'customers']);

    var normalizedTabs = selectedTabs.map(function(t) { return String(t || '').toLowerCase(); });
    var includeAll = normalizedTabs.indexOf('all') > -1;
    var hasTab = function(keys) {
      if (includeAll) return true;
      for (var i = 0; i < keys.length; i++) {
        if (normalizedTabs.indexOf(keys[i]) > -1) return true;
      }
      return false;
    };

    var dash = getAdminDashboard(role, sessionToken);
    if (!dash || !dash.success) {
      return { success: false, message: 'Gagal mengumpulkan data dashboard untuk ekspor.' };
    }

    var stamp = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm');
    var reportTitle = exportPayload.title || ('AryaStore Laporan KPI Eksekutif (' + stamp + ' WIB)');
    var newSs = SpreadsheetApp.create(reportTitle);
    var defaultSheet = newSs.getSheets()[0];
    var createdTabNames = [];

    var writeStyledSheet = function(tabName, headers, rowsData, numericCols) {
      var sh = newSs.insertSheet(tabName);
      sh.getRange(1, 1, 1, headers.length).setValues([headers]);
      sh.getRange(1, 1, 1, headers.length)
        .setFontWeight('bold')
        .setBackground('#1C1C1C')
        .setFontColor('#FFFFFF')
        .setHorizontalAlignment('left');
      sh.setFrozenRows(1);

      if (rowsData && rowsData.length > 0) {
        sh.getRange(2, 1, rowsData.length, headers.length).setValues(rowsData);
        if (Array.isArray(numericCols)) {
          for (var nc = 0; nc < numericCols.length; nc++) {
            var colIdx = numericCols[nc].col;
            var fmt = numericCols[nc].format || '#,##0';
            sh.getRange(2, colIdx, rowsData.length, 1).setNumberFormat(fmt);
          }
        }
      }
      try {
        sh.autoResizeColumns(1, headers.length);
      } catch (eResize) {}
      createdTabNames.push(tabName);
      return sh;
    };

    if (hasTab(['kpis', 'kpi', 'overview', 'ringkasan'])) {
      var k = dash.kpis || {};
      var kpiRows = [
        ['Total Pendapatan Terkonfirmasi (IDR)', k.revenue || 0],
        ['Rata-Rata Nilai Pesanan / AOV (IDR)', k.aov || 0],
        ['Total Pesanan Masuk', k.orders_count || 0],
        ['Total Unit Terjual (Selesai)', k.units_sold || 0],
        ['Total Pelanggan Terdaftar', k.customers_count || 0],
        ['Provinsi Teratas', k.top_province || '-'],
        ['Jumlah Provinsi Aktif', k.active_provinces_count || 0],
        ['Pengiriman Aktif (Dikirim)', k.active_shipments || 0],
        ['Menunggu Verifikasi Bayar', k.pending_verification || 0],
        ['Varian Stok Menipis (<5)', k.low_stock_count || 0],
        ['Pengajuan Retur Aktif', k.returns_count || 0]
      ];
      writeStyledSheet('Ringkasan KPI', ['Metrik Kinerja', 'Nilai'], kpiRows, [{ col: 2, format: '#,##0' }]);
    }

    if (hasTab(['provinces', 'province', 'provinsi', 'analisa_provinsi'])) {
      var provList = dash.province_analytics || [];
      var provRows = provList.map(function(p) {
        return [
          p.province,
          p.orders_count || 0,
          p.confirmed_orders || 0,
          p.units_sold || 0,
          p.revenue || 0,
          p.avg_order_value || 0,
          (p.share_pct || 0) / 100
        ];
      });
      writeStyledSheet(
        'Analisa Provinsi',
        ['Provinsi', 'Total Pesanan', 'Pesanan Terkonfirmasi', 'Unit Terjual', 'Pendapatan (IDR)', 'Rata-rata Order (IDR)', 'Kontribusi (%)'],
        provRows,
        [
          { col: 2, format: '#,##0' },
          { col: 3, format: '#,##0' },
          { col: 4, format: '#,##0' },
          { col: 5, format: '#,##0' },
          { col: 6, format: '#,##0' },
          { col: 7, format: '0.0%' }
        ]
      );
    }

    if (hasTab(['categories', 'category', 'kategori'])) {
      var catSales = dash.category_sales || {};
      var catRows = Object.keys(catSales).map(function(cat) {
        return [cat, catSales[cat].units || 0, catSales[cat].revenue || 0];
      });
      writeStyledSheet(
        'Penjualan Kategori',
        ['Kategori', 'Unit Terjual', 'Pendapatan (IDR)'],
        catRows,
        [{ col: 2, format: '#,##0' }, { col: 3, format: '#,##0' }]
      );
    }

    if (hasTab(['orders', 'pesanan'])) {
      var ordRes = getOrders({ limit: 1000 }, role, sessionToken);
      var ordList = (ordRes && ordRes.orders) ? ordRes.orders : [];
      var ordRows = ordList.map(function(o) {
        return [
          o.invoice_no,
          o.created_at,
          o.customer_name,
          o.whatsapp_no,
          o.customer_province || '-',
          o.status,
          o.subtotal || 0,
          o.coupon_code || '-',
          o.coupon_discount || 0,
          o.shipping_method || '-',
          o.shipping_cost || 0,
          o.grand_total || 0,
          o.tracking_number || '-',
          o.utm_source || 'direct'
        ];
      });
      writeStyledSheet(
        'Daftar Pesanan',
        ['No Invoice', 'Tanggal', 'Pelanggan', 'WhatsApp', 'Provinsi', 'Status', 'Subtotal (IDR)', 'Kupon', 'Diskon (IDR)', 'Kurir', 'Ongkir (IDR)', 'Grand Total (IDR)', 'No Resi', 'Sumber UTM'],
        ordRows,
        [
          { col: 7, format: '#,##0' },
          { col: 9, format: '#,##0' },
          { col: 11, format: '#,##0' },
          { col: 12, format: '#,##0' }
        ]
      );
    }

    if (hasTab(['products', 'produk', 'stok'])) {
      var prodRes = getProducts({ limit: 500 });
      var prodList = (prodRes && prodRes.products) ? prodRes.products : [];
      var prodRows = prodList.map(function(pr) {
        return [
          pr.id,
          pr.name,
          pr.category,
          pr.base_price || 0,
          pr.compare_at_price || 0,
          pr.discount_percent || 0,
          pr.total_stock || 0,
          pr.variants_count || 0
        ];
      });
      writeStyledSheet(
        'Katalog & Stok',
        ['ID Produk', 'Nama Produk', 'Kategori', 'Harga Jual (IDR)', 'Harga Coret (IDR)', 'Diskon (%)', 'Total Stok', 'Jumlah Varian'],
        prodRows,
        [
          { col: 4, format: '#,##0' },
          { col: 5, format: '#,##0' },
          { col: 6, format: '#,##0' },
          { col: 7, format: '#,##0' },
          { col: 8, format: '#,##0' }
        ]
      );
    }

    if (hasTab(['customers', 'pelanggan'])) {
      var custRes = getCustomers(role, sessionToken);
      var custList = (custRes && custRes.customers) ? custRes.customers : [];
      var custRows = custList.map(function(cu) {
        return [
          cu.customer_id,
          cu.name,
          cu.whatsapp_no,
          cu.total_orders || 0,
          cu.total_spent || 0,
          cu.created_at,
          cu.notes || ''
        ];
      });
      writeStyledSheet(
        'Direktori Pelanggan',
        ['ID Pelanggan', 'Nama', 'WhatsApp', 'Total Pesanan', 'Total Belanja (IDR)', 'Terdaftar', 'Catatan'],
        custRows,
        [{ col: 4, format: '#,##0' }, { col: 5, format: '#,##0' }]
      );
    }

    if (createdTabNames.length === 0) {
      writeStyledSheet('Analisa Provinsi', ['Provinsi', 'Total Pesanan', 'Pendapatan (IDR)'], []);
    }

    try {
      if (defaultSheet && newSs.getSheets().length > 1) {
        newSs.deleteSheet(defaultSheet);
      }
    } catch (eDel) {}

    SpreadsheetApp.flush();
    logAudit(role, 'KPI_EXPORT', 'Laporan KPI diekspor ke Google Sheets: ' + reportTitle + ' (' + createdTabNames.join(', ') + ')');

    return {
      success: true,
      url: newSs.getUrl(),
      spreadsheetId: newSs.getId(),
      title: reportTitle,
      tabs: createdTabNames,
      message: 'Laporan KPI berhasil dibuat di Google Sheets.'
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal mengekspor laporan ke Google Sheets: ' + err.toString()
    };
  }
}

/**
 * Reads global system settings.
 * PIN credentials, staff PIN roster, and private carrier API keys are exclusively returned to Super Admin.
 */
function getSettings(role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Pengaturan sistem hanya untuk Super Admin.', settings: {} };
    }
    var dict = loadSettingsDictionary();

    var parsedShipping = [];
    if (dict['SHIPPING_METHODS']) {
      try {
        parsedShipping = JSON.parse(dict['SHIPPING_METHODS']);
      } catch (e) {
        parsedShipping = [
          { id: 'REG', name: 'Reguler (JNE/J&T)', note: 'Ongkir dihitung otomatis berdasarkan zona/kurir' },
          { id: 'EXP', name: 'Express (SiCepat/Paxel)', note: 'Ongkir dihitung otomatis berdasarkan zona/kurir' },
          { id: 'STORE', name: 'Ambil di Toko', note: 'Bebas biaya ongkos kirim' }
        ];
      }
    }

    return {
      success: true,
      settings: dict,
      shippingMethods: parsedShipping
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal memuat pengaturan: ' + err.toString(),
      settings: {}
    };
  }
}

/**
 * Validates STAFF_ACCOUNTS_JSON, Super Admin PIN, and optional legacy PIN uniqueness.
 */
function validateStaffAccountsAndPins_(staffRaw, superAdminPin, storeManagerPin, customerServicePin) {
  var parsed;
  try {
    parsed = typeof staffRaw === 'string' ? JSON.parse(staffRaw || '[]') : staffRaw;
  } catch (e) {
    return { valid: false, message: 'Format STAFF_ACCOUNTS_JSON tidak valid.' };
  }

  if (!Array.isArray(parsed)) {
    return { valid: false, message: 'STAFF_ACCOUNTS_JSON harus berupa array JSON.' };
  }

  var pinRegistry = {};
  var cleanSuperPin = String(superAdminPin || '').trim();
  if (!cleanSuperPin) {
    return { valid: false, message: 'PIN_SUPER_ADMIN tidak boleh kosong.' };
  }
  pinRegistry[cleanSuperPin] = 'Super Admin';

  var cleanSmPin = String(storeManagerPin || '').trim();
  if (cleanSmPin) {
    if (pinRegistry[cleanSmPin]) {
      return {
        valid: false,
        message: 'PIN duplikat terdeteksi (' + cleanSmPin + ') antara ' + pinRegistry[cleanSmPin] + ' dan PIN_STORE_MANAGER. Setiap PIN harus unik.'
      };
    }
    pinRegistry[cleanSmPin] = 'PIN_STORE_MANAGER';
  }

  var cleanCsPin = String(customerServicePin || '').trim();
  if (cleanCsPin) {
    if (pinRegistry[cleanCsPin]) {
      return {
        valid: false,
        message: 'PIN duplikat terdeteksi (' + cleanCsPin + ') antara ' + pinRegistry[cleanCsPin] + ' dan PIN_CUSTOMER_SERVICE. Setiap PIN harus unik.'
      };
    }
    pinRegistry[cleanCsPin] = 'PIN_CUSTOMER_SERVICE';
  }

  for (var i = 0; i < parsed.length; i++) {
    var acc = parsed[i];
    if (!acc || typeof acc !== 'object') {
      return { valid: false, message: 'Entri akun staf indeks ' + i + ' tidak valid.' };
    }
    var rName = String(acc.role || '').trim();
    if (rName === 'Super Admin' || rName.toLowerCase() === 'super admin') {
      return {
        valid: false,
        message: 'STAFF_ACCOUNTS_JSON dilarang memuat akun Super Admin. Hanya boleh ada satu Super Admin utama.'
      };
    }
    if (rName !== 'Store Manager' && rName !== 'Customer Service') {
      return {
        valid: false,
        message: 'Peran staf harus Store Manager atau Customer Service (ditemukan: ' + rName + ').'
      };
    }
    var staffName = String(acc.name || '').trim();
    var staffPin = String(acc.pin || '').trim();
    if (!staffName || !staffPin) {
      return {
        valid: false,
        message: 'Setiap akun staf wajib memiliki nama dan PIN yang valid.'
      };
    }
    if (pinRegistry[staffPin]) {
      return {
        valid: false,
        message: 'PIN duplikat terdeteksi (' + staffPin + ') antara ' + pinRegistry[staffPin] + ' dan ' + staffName + '. Setiap PIN harus unik.'
      };
    }
    pinRegistry[staffPin] = staffName + ' (' + rName + ')';
  }

  return { valid: true };
}

/**
 * Updates global system configuration parameters. Strictly restricted to Super Admin.
 * Validates STAFF_ACCOUNTS_JSON has zero Super Admin entries and zero duplicate PINs.
 */
function updateSettings(newSettings, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Hanya Super Admin yang berhak mengubah konfigurasi sistem.' };
    }

    if (!newSettings || typeof newSettings !== 'object') {
      return { success: false, message: 'Data konfigurasi baru kosong' };
    }

    var currentDict = loadSettingsDictionary();
    var effectiveSuperPin = newSettings['PIN_SUPER_ADMIN'] !== undefined
      ? String(newSettings['PIN_SUPER_ADMIN']).trim()
      : String(currentDict['PIN_SUPER_ADMIN'] || '').trim();
    var effectiveSmPin = newSettings['PIN_STORE_MANAGER'] !== undefined
      ? String(newSettings['PIN_STORE_MANAGER']).trim()
      : String(currentDict['PIN_STORE_MANAGER'] || '').trim();
    var effectiveCsPin = newSettings['PIN_CUSTOMER_SERVICE'] !== undefined
      ? String(newSettings['PIN_CUSTOMER_SERVICE']).trim()
      : String(currentDict['PIN_CUSTOMER_SERVICE'] || '').trim();

    var effectiveStaffRaw = newSettings['STAFF_ACCOUNTS_JSON'] !== undefined
      ? newSettings['STAFF_ACCOUNTS_JSON']
      : (currentDict['STAFF_ACCOUNTS_JSON'] || '[]');

    if (
      newSettings['STAFF_ACCOUNTS_JSON'] !== undefined ||
      newSettings['PIN_SUPER_ADMIN'] !== undefined ||
      newSettings['PIN_STORE_MANAGER'] !== undefined ||
      newSettings['PIN_CUSTOMER_SERVICE'] !== undefined
    ) {
      var staffCheck = validateStaffAccountsAndPins_(effectiveStaffRaw, effectiveSuperPin, effectiveSmPin, effectiveCsPin);
      if (!staffCheck.valid) {
        return { success: false, message: staffCheck.message };
      }
    }

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var sheet = ss.getSheetByName(SHEET_NAMES.SETTINGS);
    if (!sheet) return { success: false, message: 'Sheet Settings tidak ditemukan' };

    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) return { success: false, message: 'Sheet Settings kosong' };

    var rows = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getDisplayValues();
    var keysToUpdate = Object.keys(newSettings);
    var updatedCount = 0;

    for (var k = 0; k < keysToUpdate.length; k++) {
      var key = keysToUpdate[k];
      var newVal = typeof newSettings[key] === 'object' && newSettings[key] !== null
        ? JSON.stringify(newSettings[key])
        : String(newSettings[key]);

      var foundIdx = -1;
      for (var r = 0; r < rows.length; r++) {
        if (rows[r][COL_SETTINGS.KEY] === key) {
          foundIdx = r + 2;
          break;
        }
      }

      var isPlainTextSetting = (
        key === 'PIN_SUPER_ADMIN' ||
        key === 'PIN_STORE_MANAGER' ||
        key === 'PIN_CUSTOMER_SERVICE' ||
        key === 'WA_NUMBER'
      );

      if (foundIdx > 0) {
        var cell = sheet.getRange(foundIdx, COL_SETTINGS.VALUE + 1);
        if (isPlainTextSetting) cell.setNumberFormat('@');
        cell.setValue(newVal);
        updatedCount++;
      } else {
        sheet.appendRow([key, newVal, 'Parameter konfigurasi kustom']);
        if (isPlainTextSetting) {
          sheet.getRange(sheet.getLastRow(), COL_SETTINGS.VALUE + 1).setNumberFormat('@').setValue(newVal);
        }
        updatedCount++;
      }
    }

    SpreadsheetApp.flush();
    logAudit(role || 'Super Admin', 'Settings', 'Konfigurasi sistem diperbarui (' + updatedCount + ' parameter)');

    return {
      success: true,
      updatedCount: updatedCount,
      message: 'Konfigurasi sistem berhasil disimpan'
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal memperbarui pengaturan: ' + err.toString()
    };
  }
}

/**
 * Updates storefront CMS content parameters (Hero, Announcement, Values, Atelier Info, WA CS Templates, Collab Events).
 * Accessible to Super Admin and Store Manager, EXCEPT LINKS_PAGE_CONFIG_JSON and STAFF_ACCOUNTS_JSON are Super Admin ONLY.
 */
function updateStorefrontContent(contentSettings, role, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Pengaturan konten etalase hanya untuk Super Admin dan Store Manager.' };
    }

    if (!contentSettings || typeof contentSettings !== 'object') {
      return { success: false, message: 'Data konten tidak valid' };
    }

    var baseRole = String(role || '').split('(')[0].trim();

    if (baseRole !== 'Super Admin') {
      if (
        contentSettings['LINKS_PAGE_CONFIG_JSON'] !== undefined ||
        contentSettings['STAFF_ACCOUNTS_JSON'] !== undefined ||
        contentSettings['PIN_SUPER_ADMIN'] !== undefined ||
        contentSettings['PIN_STORE_MANAGER'] !== undefined ||
        contentSettings['PIN_CUSTOMER_SERVICE'] !== undefined
      ) {
        return {
          success: false,
          message: 'Otorisasi ditolak. Pengaturan Linktree Bio-Links, Akun Staf, dan PIN hanya dapat diubah oleh Super Admin.'
        };
      }
    }

    var allowedCmsKeys = [
      'HERO_BADGE', 'HERO_BADGE_EN',
      'HERO_TITLE', 'HERO_TITLE_EN',
      'HERO_DESC', 'HERO_DESC_EN',
      'HERO_IMAGE_URL',
      'HERO_SLIDES_JSON',
      'HERO_CAPTION_TITLE', 'HERO_CAPTION_TITLE_EN',
      'HERO_CAPTION_DESC', 'HERO_CAPTION_DESC_EN',
      'HERO_CTA_EXPLORE', 'HERO_CTA_EXPLORE_EN',
      'HERO_CTA_GUIDE', 'HERO_CTA_GUIDE_EN',
      'ANNOUNCEMENT_TAG', 'ANNOUNCEMENT_TAG_EN',
      'ANNOUNCEMENT_TITLE', 'ANNOUNCEMENT_TITLE_EN',
      'ATELIER_ADDRESS',
      'CUSTOMER_CARE_HOURS', 'CUSTOMER_CARE_HOURS_EN',
      'CUSTOMER_CARE_EMAIL',
      'FOOTER_ABOUT_TEXT', 'FOOTER_ABOUT_TEXT_EN',
      'VALUE_PROPOSITIONS_JSON',
      'ORDER_NOTICE_TEXT', 'ORDER_NOTICE_TEXT_EN',
      'WA_CS_HOME_TEMPLATE', 'WA_CS_HOME_TEMPLATE_EN',
      'WA_CS_PRODUCT_TEMPLATE', 'WA_CS_PRODUCT_TEMPLATE_EN',
      'COLLAB_EVENTS_JSON',
      'PRODUCT_OG_OVERRIDES_JSON'
    ];

    if (baseRole === 'Super Admin') {
      allowedCmsKeys.push('LINKS_PAGE_CONFIG_JSON');
      allowedCmsKeys.push('OG_TITLE');
      allowedCmsKeys.push('OG_DESCRIPTION');
      allowedCmsKeys.push('OG_IMAGE_URL');
    }

    var ss = getSpreadsheet();
    if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };
    var sheet = ss.getSheetByName(SHEET_NAMES.SETTINGS);
    if (!sheet) return { success: false, message: 'Sheet Settings tidak ditemukan' };

    var lastRow = sheet.getLastRow();
    var rows = lastRow > 1 ? sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getDisplayValues() : [];
    var updatedCount = 0;

    for (var i = 0; i < allowedCmsKeys.length; i++) {
      var key = allowedCmsKeys[i];
      if (contentSettings[key] !== undefined) {
        var newVal = typeof contentSettings[key] === 'object' && contentSettings[key] !== null
          ? JSON.stringify(contentSettings[key])
          : String(contentSettings[key]);
        var foundIdx = -1;
        for (var r = 0; r < rows.length; r++) {
          if (rows[r][COL_SETTINGS.KEY] === key) {
            foundIdx = r + 2;
            break;
          }
        }

        if (foundIdx > 0) {
          sheet.getRange(foundIdx, COL_SETTINGS.VALUE + 1).setValue(newVal);
          updatedCount++;
        } else {
          sheet.appendRow([key, newVal, 'Parameter konten etalase']);
          updatedCount++;
        }
      }
    }

    SpreadsheetApp.flush();
    logAudit(role, 'CMS', 'Konten etalase storefront diperbarui (' + updatedCount + ' parameter)');

    return {
      success: true,
      updatedCount: updatedCount,
      message: 'Konten etalase storefront berhasil diperbarui'
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal memperbarui konten storefront: ' + err.toString()
    };
  }
}

/**
 * Uploads a custom Lookbook Hero image to Google Drive and optionally updates HERO_IMAGE_URL in Settings.
 * Accessible to Super Admin and Store Manager.
 */
function uploadHeroImage(base64Data, mimeType, fileName, role, skipOverwriteMain, sessionToken) {
  try {
    if (!verifyRoleAuthorization(role, ['Super Admin', 'Store Manager'], sessionToken)) {
      return { success: false, message: 'Otorisasi ditolak. Pengunggahan foto lookbook hero hanya untuk Admin/Store Manager.' };
    }

    if (!base64Data) {
      return { success: false, message: 'Data foto base64 wajib disertakan' };
    }

    var cleanBase64 = base64Data;
    if (cleanBase64.indexOf(',') > -1) {
      cleanBase64 = cleanBase64.split(',')[1];
    }

    mimeType = mimeType || 'image/jpeg';
    var ext = mimeType.indexOf('png') > -1 ? '.png' : (mimeType.indexOf('webp') > -1 ? '.webp' : '.jpg');
    var autoName = 'LOOKBOOK_HERO_' + new Date().getTime() + ext;
    fileName = fileName || autoName;

    var decodedBytes;
    try {
      decodedBytes = Utilities.base64Decode(cleanBase64);
    } catch (e) {
      return { success: false, message: 'Format base64 gambar tidak valid' };
    }

    var blob = Utilities.newBlob(decodedBytes, mimeType, fileName);

    var settings = loadSettingsDictionary();
    var folderName = settings['DRIVE_PRODUCTS_FOLDER_NAME'] || 'ARYASTORE_PRODUCTS';

    var directImageUrl = '';
    var directThumbUrl = '';
    var fileId = '';

    if (typeof DriveApp !== 'undefined') {
      var folderIterator = DriveApp.getFoldersByName(folderName);
      var targetFolder = folderIterator.hasNext() ? folderIterator.next() : DriveApp.createFolder(folderName);

      var driveFile = targetFolder.createFile(blob);
      driveFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      fileId = driveFile.getId();

      directImageUrl = 'https://lh3.googleusercontent.com/d/' + fileId + '=w1000';
      directThumbUrl = 'https://drive.google.com/thumbnail?id=' + fileId + '&sz=w1000';
    } else {
      fileId = 'sim_hero_' + new Date().getTime();
      directImageUrl = 'https://lh3.googleusercontent.com/d/' + fileId + '=w1000';
      directThumbUrl = directImageUrl;
    }

    if (skipOverwriteMain !== true) {
      var ss = getSpreadsheet();
      if (ss) {
        var settingsSheet = ss.getSheetByName(SHEET_NAMES.SETTINGS);
        if (settingsSheet) {
          var lastRow = settingsSheet.getLastRow();
          var keys = settingsSheet.getRange(1, 1, lastRow, 1).getValues();
          var found = false;
          for (var r = 0; r < keys.length; r++) {
            if (String(keys[r][0]).trim().toUpperCase() === 'HERO_IMAGE_URL') {
              settingsSheet.getRange(r + 1, 2).setValue(directImageUrl);
              found = true;
              break;
            }
          }
          if (!found) {
            settingsSheet.appendRow(['HERO_IMAGE_URL', directImageUrl, 'URL foto utama Hero Lookbook']);
          }
          SpreadsheetApp.flush();
        }
      }
      logAudit(role, 'CMS', 'Foto Lookbook Hero diperbarui di Google Drive: ' + fileName + ' (ID: ' + fileId + ')');
    } else {
      logAudit(role, 'CMS', 'Foto slide campaign hero diunggah ke Google Drive: ' + fileName + ' (ID: ' + fileId + ')');
    }

    return {
      success: true,
      fileId: fileId,
      imageUrl: directImageUrl,
      thumbnailUrl: directThumbUrl,
      message: skipOverwriteMain === true
        ? 'Foto slide campaign hero berhasil diunggah ke Google Drive.'
        : 'Foto Lookbook Hero berhasil diunggah ke Google Drive dan konfigurasi diperbarui.'
    };
  } catch (err) {
    return {
      success: false,
      message: 'Gagal mengunggah foto hero ke Google Drive: ' + err.toString()
    };
  }
}

// ================================================================================
// 7. EMBEDDED DATABASE SETUP & SAFE MIGRATION ENGINE (v2.0 Idempotent)
// ================================================================================

/**
 * Initializes all 10 required database sheets, verifies/appends headers,
 * synchronizes missing columns at the rightmost position without data loss,
 * and executes idempotent seeding.
 */
function setupDatabase() {
  var ss = getSpreadsheet();
  if (!ss) {
    throw new Error('SpreadsheetApp tidak tersedia. Pastikan script ini dijalankan di dalam Google Sheets container.');
  }

  var sheetNames = Object.keys(SCHEMA_DEFINITIONS);
  var migrationReport = [];

  for (var i = 0; i < sheetNames.length; i++) {
    var sheetName = sheetNames[i];
    var schema = SCHEMA_DEFINITIONS[sheetName];
    var sheet = ss.getSheetByName(sheetName);

    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }

    var lastRow = sheet.getLastRow();
    var lastCol = sheet.getLastColumn();

    if (lastRow === 0 || lastCol === 0) {
      sheet.getRange(1, 1, 1, schema.headers.length).setValues([schema.headers]);
      sheet.getRange(1, 1, 1, schema.headers.length)
        .setFontWeight('bold')
        .setBackground('#F5F5F4')
        .setFontColor('#1C1917')
        .setHorizontalAlignment('left');
      sheet.setFrozenRows(1);
      migrationReport.push(sheetName + ': Lembar kerja dibuat dan header diinisialisasi.');
    } else {
      var existingHeaders = sheet.getRange(1, 1, 1, lastCol).getDisplayValues()[0];
      var missingHeaders = [];

      for (var h = 0; h < schema.headers.length; h++) {
        var expectedCol = schema.headers[h];
        if (existingHeaders.indexOf(expectedCol) === -1) {
          missingHeaders.push(expectedCol);
        }
      }

      if (missingHeaders.length > 0) {
        var startCol = lastCol + 1;
        sheet.getRange(1, startCol, 1, missingHeaders.length).setValues([missingHeaders]);
        sheet.getRange(1, startCol, 1, missingHeaders.length)
          .setFontWeight('bold')
          .setBackground('#F5F5F4')
          .setFontColor('#1C1917');
        migrationReport.push(sheetName + ': Menambahkan kolom baru (' + missingHeaders.join(', ') + ') di posisi kanan.');
      } else {
        migrationReport.push(sheetName + ': Skema sudah sinkron.');
      }
    }
  }

  var seedResult = seedDatabase();
  SpreadsheetApp.flush();
  logAudit('Super Admin', 'SYSTEM_MIGRATION', 'setupDatabase executed successfully. ' + migrationReport.join(' | '));

  return {
    success: true,
    timestamp: getTimestamp(),
    migrationReport: migrationReport,
    seedResult: seedResult
  };
}

/**
 * Seeds all 19 products, 73 variants, 2 bundles, coupons, and v2.0 Settings idempotently.
 */
function seedDatabase() {
  var ss = getSpreadsheet();
  if (!ss) return { success: false, message: 'Spreadsheet tidak dapat diakses' };

  var results = {
    settingsAdded: 0,
    productsAdded: 0,
    variantsAdded: 0,
    campaignsAdded: 0,
    couponsAdded: 0,
    customersAdded: 0,
    ordersAdded: 0,
    returnsAdded: 0,
    auditLogsAdded: 0,
    eventLogsAdded: 0
  };

  var now = getTimestamp();

  // A. Settings v2.0 including RajaOngkir, Biteship, and Drive Product images
  var settingsSheet = ss.getSheetByName(SHEET_NAMES.SETTINGS);
  if (settingsSheet) {
    var existingKeys = getExistingColumnValues(settingsSheet, 0);

    var defaultSettings = [
      { key: 'BRAND_NAME', value: 'AryaStore', description: 'Nama resmi toko dan brand' },
      { key: 'WA_NUMBER', value: '6281234567890', description: 'Nomor WhatsApp resmi pemesanan' },
      { key: 'CURRENCY_PREFIX', value: 'Rp ', description: 'Format prefiks mata uang dasar' },
      { key: 'DEFAULT_LANGUAGE', value: 'id', description: 'Bahasa default antarmuka (id / en)' },
      { key: 'DEFAULT_CURRENCY', value: 'IDR', description: 'Mata uang default dasar' },
      { key: 'CURRENCY_AUTO_SYNC', value: 'TRUE', description: 'Sakelar sinkronisasi nilai tukar valas' },
      { key: 'CURRENCY_RATES_JSON', value: '{"IDR":1,"USD":0.000063,"EUR":0.000058,"SGD":0.000085,"MYR":0.00028,"JPY":0.0098,"GBP":0.000050,"AUD":0.000096}', description: 'Nilai tukar 8 valuta dunia' },
      { key: 'FREE_SHIPPING_THRESHOLD_IDR', value: '1500000', description: 'Ambang gratis ongkir domestik (Rp 1.500.000)' },
      { key: 'SHIPPING_RATES_JSON', value: JSON.stringify({
        zones: {
          JABODETABEK: { flat: 15000, perKg: 10000, label_id: 'Jabodetabek', label_en: 'Greater Jakarta', group: 'DOMESTIC' },
          JAWA_BARAT: { flat: 20000, perKg: 12000, label_id: 'Jawa Barat & Banten', label_en: 'West Java & Banten', group: 'DOMESTIC' },
          JAWA_TENGAH_DIY: { flat: 22000, perKg: 13000, label_id: 'Jawa Tengah & DIY', label_en: 'Central Java & Yogyakarta', group: 'DOMESTIC' },
          JAWA_TIMUR: { flat: 25000, perKg: 15000, label_id: 'Jawa Timur', label_en: 'East Java', group: 'DOMESTIC' },
          BALI_NTB_NTT: { flat: 35000, perKg: 20000, label_id: 'Bali, NTB & NTT', label_en: 'Bali & Nusa Tenggara', group: 'DOMESTIC' },
          SUMATERA: { flat: 40000, perKg: 22000, label_id: 'Sumatera', label_en: 'Sumatra', group: 'DOMESTIC' },
          KALIMANTAN: { flat: 45000, perKg: 25000, label_id: 'Kalimantan', label_en: 'Kalimantan / Borneo', group: 'DOMESTIC' },
          SULAWESI_MALUKU_PAPUA: { flat: 55000, perKg: 30000, label_id: 'Sulawesi, Maluku & Papua', label_en: 'Eastern Indonesia', group: 'DOMESTIC' },
          JAWA_BALI: { flat: 25000, perKg: 15000, label_id: 'Jawa & Bali (Reguler)', label_en: 'Java & Bali (Standard)', group: 'DOMESTIC' },
          LUAR_JAWA: { flat: 45000, perKg: 25000, label_id: 'Luar Jawa (Reguler)', label_en: 'Outer Islands (Standard)', group: 'DOMESTIC' },
          SINGAPORE: { flat: 120000, perKg: 70000, label_id: 'Singapura', label_en: 'Singapore', group: 'INTERNATIONAL' },
          MALAYSIA: { flat: 130000, perKg: 75000, label_id: 'Malaysia', label_en: 'Malaysia', group: 'INTERNATIONAL' },
          SOUTHEAST_ASIA: { flat: 180000, perKg: 95000, label_id: 'Asia Tenggara (TH/PH/VN)', label_en: 'Southeast Asia (TH/PH/VN)', group: 'INTERNATIONAL' },
          EAST_ASIA: { flat: 250000, perKg: 130000, label_id: 'Asia Timur (JP/KR/TW/HK)', label_en: 'East Asia (JP/KR/TW/HK)', group: 'INTERNATIONAL' },
          AUSTRALIA_NZ: { flat: 280000, perKg: 150000, label_id: 'Australia & Selandia Baru', label_en: 'Australia & New Zealand', group: 'INTERNATIONAL' },
          EUROPE: { flat: 320000, perKg: 180000, label_id: 'Eropa (UK/DE/FR/NL)', label_en: 'Europe (UK/DE/FR/NL)', group: 'INTERNATIONAL' },
          NORTH_AMERICA: { flat: 350000, perKg: 200000, label_id: 'Amerika Utara (US/CA)', label_en: 'North America (US/CA)', group: 'INTERNATIONAL' },
          REST_OF_WORLD: { flat: 400000, perKg: 250000, label_id: 'Seluruh Dunia Lainnya', label_en: 'Rest of the World', group: 'INTERNATIONAL' },
          INTERNATIONAL_SEA: { flat: 150000, perKg: 80000, label_id: 'Asia Tenggara (Ekspres)', label_en: 'Southeast Asia Express', group: 'INTERNATIONAL' },
          INTERNATIONAL_GLOBAL: { flat: 350000, perKg: 200000, label_id: 'Internasional Global', label_en: 'Global International', group: 'INTERNATIONAL' }
        }
      }), description: 'Matriks tarif ongkos kirim lengkap 8 zona domestik dan 8 zona internasional' },
      { key: 'MARKETPLACE_LINKS_JSON', value: '{"shopee":"https://shopee.co.id/aryastore","tokopedia":"https://tokopedia.com/aryastore","tiktokshop":"https://tiktok.com/@aryastore"}', description: 'Tautan resmi e-commerce eksternal' },
      { key: 'SOCIAL_LINKS_JSON', value: '{"instagram":"https://instagram.com/aryastore.id","tiktok":"https://tiktok.com/@aryastore","facebook":"https://facebook.com/aryastore","youtube":"https://youtube.com/@aryastore","pinterest":"https://pinterest.com/aryastore","whatsapp":"https://wa.me/6281234567890"}', description: 'Tautan saluran media sosial' },
      { key: 'STORE_BASE_URL', value: 'https://sisigitadi.github.io/AryaStore', description: 'URL basis publikasi toko' },
      { key: 'SEO_TITLE', value: 'AryaStore - Modern Minimalist Fashion & Curated Apparel', description: 'Judul global SEO' },
      { key: 'SEO_DESCRIPTION', value: 'AryaStore menghadirkan koleksi busana minimalis kontemporer berkualitas tinggi dengan kurasi bahan premium, potongan presisi, dan pengiriman ke seluruh dunia.', description: 'Deskripsi global SEO' },
      { key: 'SEO_KEYWORDS', value: 'fashion minimalis, apparel indonesia, aryastore, baju pria wanita, jaket premium, outerwear, belanja baju online', description: 'Kata kunci global SEO' },
      { key: 'GA4_MEASUREMENT_ID', value: 'G-XXXXXXXXXX', description: 'ID Google Analytics 4' },
      { key: 'GOOGLE_ADS_ID', value: 'AW-XXXXXXXXXX', description: 'ID Google Ads Remarketing' },
      { key: 'GOOGLE_ADS_CONVERSION_LABEL', value: 'XXXXXXXXXXXXX', description: 'Label konversi Google Ads' },
      { key: 'GTM_ID', value: 'GTM-XXXXXXX', description: 'ID Wadah Google Tag Manager' },
      { key: 'META_PIXEL_ID', value: '123456789012345', description: 'ID Meta / Facebook Pixel' },
      { key: 'TIKTOK_PIXEL_ID', value: 'CXXXXXXXXXXXXXXXXX', description: 'ID TikTok Pixel' },
      { key: 'PIN_SUPER_ADMIN', value: '', description: 'PIN Super Admin wajib diatur sebelum login pertama (RAHASIA)' },
      { key: 'PIN_STORE_MANAGER', value: '', description: 'PIN cadangan Store Manager opsional (RAHASIA)' },
      { key: 'PIN_CUSTOMER_SERVICE', value: '', description: 'PIN cadangan Customer Service opsional (RAHASIA)' },
      { key: 'DRIVE_FOLDER_NAME', value: 'ARYASTORE_PAYMENTS', description: 'Nama folder Google Drive bukti bayar' },
      { key: 'DRIVE_PRODUCTS_FOLDER_NAME', value: 'ARYASTORE_PRODUCTS', description: 'Nama folder Google Drive penampung foto produk & varian warna' },
      {
        key: 'SHIPPING_METHODS',
        value: JSON.stringify([
          { id: 'REG', name: 'Reguler (JNE/J&T)', note: 'Ongkir dihitung otomatis berdasarkan zona/kurir' },
          { id: 'EXP', name: 'Express (SiCepat/Paxel)', note: 'Ongkir dihitung otomatis berdasarkan zona/kurir' },
          { id: 'STORE', name: 'Ambil di Toko', note: 'Bebas biaya ongkos kirim' }
        ]),
        description: 'Daftar metode ekspedisi pengiriman bawaan'
      },
      { key: 'SHIPPING_PROVIDER', value: 'AUTO', description: 'Mode integrasi ongkir: AUTO, MATRIX, RAJAONGKIR, BITESHIP' },
      { key: 'RAJAONGKIR_API_KEY', value: '', description: 'Kunci API RajaOngkir Komerce v2 (RAHASIA)' },
      { key: 'RAJAONGKIR_ORIGIN_ID', value: '17470', description: 'ID Lokasi Asal Toko di RajaOngkir Komerce (default Jakarta Selatan)' },
      { key: 'RAJAONGKIR_COURIERS_DOMESTIC', value: 'jne:sicepat:jnt:pos:tiki:anteraja', description: 'Daftar kode kurir domestik RajaOngkir Komerce' },
      { key: 'RAJAONGKIR_COURIERS_INTL', value: 'pos:jne:tiki', description: 'Daftar kode kurir internasional RajaOngkir Komerce' },
      { key: 'BITESHIP_API_KEY', value: '', description: 'Kunci API Biteship v1 (RAHASIA)' },
      { key: 'BITESHIP_ORIGIN_POSTAL_CODE', value: '12190', description: 'Kode Pos Asal Toko untuk Biteship (default Jakarta Selatan 12190)' },
      { key: 'BITESHIP_COURIERS', value: 'jne,jnt,sicepat,paxel,anteraja,pos,dhl,tlx,rayspeed', description: 'Daftar kode kurir Biteship' },
      {
        key: 'HERO_SLIDES_JSON',
        value: JSON.stringify([
          {
            id: 'SLIDE-001',
            title: 'SILUET MONOKROM ATELIER 2026',
            title_en: 'ATELIER MONOCHROME ARCHIVE 2026',
            subtitle: 'Koleksi busana kontemporer berpotongan presisi dengan material serat alami pilihan.',
            subtitle_en: 'Precision-tailored contemporary apparel crafted from curated natural fibres.',
            cta_label: 'Jelajahi Katalog',
            cta_label_en: 'Explore Catalog',
            cta_action: 'tab:all',
            image_url: 'https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?auto=format&fit=crop&w=1400&q=80',
            is_active: true
          },
          {
            id: 'SLIDE-002',
            title: 'KURASI PENAWARAN MUSIMAN',
            title_en: 'SEASONAL ARCHIVE REDUCTIONS',
            subtitle: 'Potongan harga khusus untuk artikel pilihan Outerwear, Tops, Bottoms, dan Footwear.',
            subtitle_en: 'Selected price reductions across signature Outerwear, Tops, Bottoms, and Footwear.',
            cta_label: 'Lihat Penawaran',
            cta_label_en: 'Shop Discount',
            cta_action: 'tab:discount',
            image_url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=80',
            is_active: true
          },
          {
            id: 'SLIDE-003',
            title: 'SET PADANAN BUNDLE TERKURASI',
            title_en: 'CURATED OUTFIT BUNDLES',
            subtitle: 'Kombinasi setelan siap pakai dengan harga paket lebih hemat dan pengiriman ke seluruh dunia.',
            subtitle_en: 'Ready-to-wear monochrome pairings with bundled savings and worldwide dispatch.',
            cta_label: 'Lihat Set Bundle',
            cta_label_en: 'View Bundles',
            cta_action: 'tab:bundles',
            image_url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1400&q=80',
            is_active: true
          }
        ]),
        description: 'Daftar slide carousel editorial hero beranda dalam format JSON array'
      },
      {
        key: 'ORDER_NOTICE_TEXT',
        value: 'Pesanan terkonfirmasi sebelum 15.00 WIB diproses dan dikirim di hari yang sama (Senin - Sabtu).\nToleransi ukuran jahitan 1 - 2 cm dari tabel panduan ukuran akibat proses potong & cuci bahan alami.\nKemiripan warna foto dan produk asli 95% tergantung kalibrasi layar perangkat Anda.\nGaransi tukar ukuran berlaku 3 hari setelah barang diterima selama hangtag masih utuh & belum dicuci.\nWajib menyertakan video unboxing utuh tanpa jeda untuk klaim cacat produksi atau ketidaksesuaian pesanan.',
        description: 'Poin PERHATIKAN SEBELUM ORDER pada halaman detail produk (Bahasa Indonesia)'
      },
      {
        key: 'ORDER_NOTICE_TEXT_EN',
        value: 'Orders confirmed before 15:00 WIB (UTC+7) are dispatched on the same working day (Monday - Saturday).\nAllow a 1 - 2 cm garment measurement tolerance due to natural fibre cutting and pre-wash finishing.\nActual color accuracy is 95% depending on individual screen brightness and calibration.\n3-day size exchange applies upon delivery provided hangtags remain attached and the garment is unworn.\nPlease record a continuous unboxing video to process any quality or fulfillment claim.',
        description: 'Points for PLEASE READ BEFORE ORDERING on product detail modal (English)'
      },
      { key: 'HERO_BADGE', value: 'Koleksi Esensial 2026 : Volume I', description: 'Teks badge editorial seksi Hero Lookbook (Bahasa Indonesia)' },
      { key: 'HERO_BADGE_EN', value: 'Essential Collection 2026 : Volume I', description: 'Teks badge editorial seksi Hero Lookbook (English)' },
      { key: 'HERO_TITLE', value: 'Siluet Minimalis,<br>Presisi Material Abadi.', description: 'Judul utama headline Hero Lookbook (Bahasa Indonesia)' },
      { key: 'HERO_TITLE_EN', value: 'Minimalist Silhouette,<br>Timeless Precision Materials.', description: 'Judul utama headline Hero Lookbook (English)' },
      { key: 'HERO_DESC', value: 'Koleksi busana kontemporer berpotongan terstruktur untuk kenyamanan mobilitas harian dan keanggunan formal. Dirancang dengan serat pilihan berkualitas tinggi dan jahitan halus presisi.', description: 'Paragraf deskripsi Hero Lookbook (Bahasa Indonesia)' },
      { key: 'HERO_DESC_EN', value: 'Contemporary structured apparel curated for everyday mobility and formal poise. Crafted with premium natural fibres and refined tailoring.', description: 'Paragraf deskripsi Hero Lookbook (English)' },
      { key: 'HERO_IMAGE_URL', value: 'https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?auto=format&fit=crop&w=1000&q=80', description: 'URL foto utama Hero Lookbook (dapat diunggah langsung ke Google Drive via admin)' },
      { key: 'HERO_CAPTION_TITLE', value: 'Atelier Lookbook 2026', description: 'Judul kartu caption foto Hero Lookbook (Bahasa Indonesia)' },
      { key: 'HERO_CAPTION_TITLE_EN', value: 'Atelier Lookbook 2026', description: 'Judul kartu caption foto Hero Lookbook (English)' },
      { key: 'HERO_CAPTION_DESC', value: 'Dirancang di Jakarta, dikirimkan dengan cermat ke seluruh dunia.', description: 'Deskripsi kartu caption foto Hero Lookbook (Bahasa Indonesia)' },
      { key: 'HERO_CAPTION_DESC_EN', value: 'Crafted in Jakarta, meticulously dispatched worldwide.', description: 'Deskripsi kartu caption foto Hero Lookbook (English)' },
      { key: 'HERO_CTA_EXPLORE', value: 'Jelajahi Katalog', description: 'Label tombol CTA jelajah katalog Hero (Bahasa Indonesia)' },
      { key: 'HERO_CTA_EXPLORE_EN', value: 'Explore Catalog', description: 'Label tombol CTA jelajah katalog Hero (English)' },
      { key: 'HERO_CTA_GUIDE', value: 'Panduan Ukuran (XS - 5XL)', description: 'Label tombol CTA panduan ukuran Hero (Bahasa Indonesia)' },
      { key: 'HERO_CTA_GUIDE_EN', value: 'Size Guide (XS - 5XL)', description: 'Label tombol CTA panduan ukuran Hero (English)' },
      { key: 'ANNOUNCEMENT_TAG', value: 'Koleksi Musim Terbatas', description: 'Tag headline pada bilah pengumuman atas (Bahasa Indonesia)' },
      { key: 'ANNOUNCEMENT_TAG_EN', value: 'Limited Season Drop', description: 'Tag headline pada bilah pengumuman atas (English)' },
      { key: 'ANNOUNCEMENT_TITLE', value: 'Potongan Spesial Flash Sale Berlangsung', description: 'Judul promo banner bilah pengumuman atas (Bahasa Indonesia)' },
      { key: 'ANNOUNCEMENT_TITLE_EN', value: 'Special Flash Sale Curation Now Live', description: 'Judul promo banner bilah pengumuman atas (English)' },
      { key: 'ATELIER_ADDRESS', value: 'Atelier Studio: Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan 12190', description: 'Alamat fisik studio atelier pada footer dan faktur' },
      { key: 'CUSTOMER_CARE_HOURS', value: 'Senin - Sabtu: 09.00 - 18.00 WIB', description: 'Jam operasional layanan pelanggan (Bahasa Indonesia)' },
      { key: 'CUSTOMER_CARE_HOURS_EN', value: 'Monday - Saturday: 09.00 - 18.00 WIB (UTC+7)', description: 'Jam operasional layanan pelanggan (English)' },
      { key: 'CUSTOMER_CARE_EMAIL', value: 'concierge@aryastore.id', description: 'Email resmi concierge atelier' },
      { key: 'FOOTER_ABOUT_TEXT', value: 'Studio busana kontemporer independen yang berdedikasi pada siluet minimalis, presisi material abadi, dan keanggunan berkarakter.', description: 'Narasi ringkas tentang brand AryaStore pada footer (Bahasa Indonesia)' },
      { key: 'FOOTER_ABOUT_TEXT_EN', value: 'Independent contemporary apparel studio dedicated to structured silhouettes, timeless textile precision, and quiet poise.', description: 'Narasi ringkas tentang brand AryaStore pada footer (English)' },
      {
        key: 'VALUE_PROPOSITIONS_JSON',
        value: JSON.stringify([
          { key: 'shipping', title: 'Pengiriman Seluruh Dunia', title_en: 'Worldwide Dispatch', desc: 'Layanan kurir domestik tercepat dan ekspres internasional tepercaya ke 50+ negara.', desc_en: 'Fast domestic logistics and trusted express worldwide delivery to 50+ destinations.' },
          { key: 'material', title: 'Bahan Serat Alami Pilihan', title_en: 'Curated Natural Fibres', desc: 'Wol terstruktur, linen murni bernapas, katun combed premium, dan kulit sintetis ramah lingkungan.', desc_en: 'Structured wool, breathable pure linen, premium combed cotton, and sustainable trims.' },
          { key: 'exchange', title: 'Garansi Tukar Ukuran 3 Hari', title_en: '3-Day Size Exchange Guarantee', desc: 'Ketidaksesuaian ukuran pakaian dapat ditukarkan dengan cepat melalui studio atelier kami.', desc_en: 'Effortless and prompt size exchanges handled directly through our atelier studio.' },
          { key: 'service', title: 'Layanan Personal Atelier', title_en: 'Dedicated Atelier Concierge', desc: 'Konsultasi gaya, rekomendasi ukuran, dan pelacakan langsung via WhatsApp resmi.', desc_en: 'Styling advice, size recommendations, and real-time tracking via official WhatsApp.' }
        ]),
        description: 'Konfigurasi 4 kartu keunggulan atelier (Trust Bar) dwibahasa'
      },
      {
        key: 'LINKS_PAGE_CONFIG_JSON',
        value: JSON.stringify({
          title: 'AryaStore Studio Atelier',
          bio: 'Siluet Minimalis Kontemporer & Kurasi Busana Jakarta. Kirim Seluruh Dunia.',
          bio_en: 'Contemporary Minimalist Silhouettes & Jakarta Apparel Curation. Worldwide Dispatch.',
          avatar_url: 'logo.svg',
          youtube_embed_url: '',
          dock_title: 'Kurasi Bundle Pilihan',
          dock_title_en: 'Curated Outfit Bundles',
          buttons: [
            { id: 'BTN-01', label: 'Katalog Resmi & Belanja Langsung', label_en: 'Official Storefront & Shop Direct', subtitle: 'Harga Website Lebih Hemat + Promo Eksklusif', subtitle_en: 'Direct Web Pricing + Exclusive Offers', url: '?view=home', icon: 'store', is_active: true },
            { id: 'BTN-02', label: 'Konsultasi Ukuran & Order via WhatsApp CS', label_en: 'Sizing Advice & Order via WhatsApp CS', subtitle: 'Respon cepat Senin - Sabtu 09.00 - 18.00 WIB', subtitle_en: 'Fast response Mon - Sat 09.00 - 18.00 WIB', url: 'wa_cs', icon: 'whatsapp', is_active: true },
            { id: 'BTN-03', label: 'Penawaran Eksklusif & Bundle Capsule', label_en: 'Exclusive Offers & Capsule Bundles', subtitle: 'Gunakan kode WEBONLY15 khusus Linktree & Website', subtitle_en: 'Use code WEBONLY15 for Linktree & Website', url: '?view=home#bundles', icon: 'sparkles', is_active: true },
            { id: 'BTN-04', label: 'AryaStore Official Shopee', label_en: 'AryaStore Official Shopee', subtitle: 'Official Store Indonesia', subtitle_en: 'Official Indonesia Marketplace', url: 'https://shopee.co.id/aryastore', icon: 'bag', is_active: true },
            { id: 'BTN-05', label: 'AryaStore Official Tokopedia', label_en: 'AryaStore Official Tokopedia', subtitle: 'Official Store Indonesia', subtitle_en: 'Official Indonesia Marketplace', url: 'https://tokopedia.com/aryastore', icon: 'bag', is_active: true },
            { id: 'BTN-06', label: 'Lacak Pesanan & Upload Bukti Bayar', label_en: 'Track Order & Upload Payment Proof', subtitle: 'Cek status pengiriman JNE / SiCepat / J&T / Jastip', subtitle_en: 'Track JNE / SiCepat / J&T / Jastip shipments', url: '?view=home#tracker', icon: 'truck', is_active: true }
          ]
        }),
        description: 'Konfigurasi halaman bio link Linktree AryaStore (dikelola Super Admin)'
      },
      { key: 'WA_CS_HOME_TEMPLATE', value: 'Halo CS AryaStore ({cs_name}), saya ingin berkonsultasi mengenai koleksi busana, panduan ukuran, atau pemesanan di {store_url}.', description: 'Template pesan WhatsApp CS dari halaman utama / Linktree (Bahasa Indonesia)' },
      { key: 'WA_CS_HOME_TEMPLATE_EN', value: 'Hello AryaStore CS ({cs_name}), I would like to inquire about your apparel collection, sizing guide, or placing an order from {store_url}.', description: 'Template pesan WhatsApp CS dari halaman utama / Linktree (English)' },
      { key: 'WA_CS_PRODUCT_TEMPLATE', value: 'Halo CS AryaStore ({cs_name}), saya tertarik dengan produk:\n- Nama: {product_name} ({product_id})\n- Varian: {color} / Ukuran {size} (SKU: {sku})\n- Harga: {price}\n- Tautan: {product_url}\nApakah stoknya tersedia dan cocok untuk ukuran saya?', description: 'Template pesan WhatsApp CS per produk (Bahasa Indonesia)' },
      { key: 'WA_CS_PRODUCT_TEMPLATE_EN', value: 'Hello AryaStore CS ({cs_name}), I am interested in this item:\n- Item: {product_name} ({product_id})\n- Variant: {color} / Size {size} (SKU: {sku})\n- Price: {price}\n- Link: {product_url}\nCould you confirm availability and sizing advice?', description: 'Template pesan WhatsApp CS per produk (English)' },
      {
        key: 'COLLAB_EVENTS_JSON',
        value: JSON.stringify([
          {
            id: 'EVT-001',
            title: 'AryaStore x Senopati Architectural Guild: Vol. I',
            title_en: 'AryaStore x Senopati Architectural Guild: Vol. I',
            subtitle: 'Instalasi Ruang Monokrom & Kapsul Outerwear Musim Ini',
            subtitle_en: 'Monochrome Spatial Installation & Seasonal Outerwear Capsule',
            date_label: '01 Des - 31 Des 2026',
            date_label_en: 'Dec 01 - Dec 31, 2026',
            location: 'Senopati Gallery Space, Jakarta Selatan',
            description: 'Kolaborasi lintas disiplin bersama arsitek ruang Jakarta yang memadukan potongan mantel wol terstruktur dengan estetika beton brutalist dan kain alami.',
            description_en: 'Cross-disciplinary collaboration with Jakarta spatial architects pairing structured wool tailoring with brutalist concrete geometry and natural textiles.',
            cover_image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
            gallery_urls: [
              'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
              'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=1000&q=80',
              'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80'
            ],
            linked_product_ids: ['PRD-001', 'PRD-003', 'PRD-006'],
            status: 'ongoing'
          },
          {
            id: 'EVT-002',
            title: 'Atelier Textile Lab x Kemang Craft Collective',
            title_en: 'Atelier Textile Lab x Kemang Craft Collective',
            subtitle: 'Pameran Tenun Linen Tropis & Pewarnaan Mineral',
            subtitle_en: 'Tropical Linen Loom Showcase & Mineral Dye Study',
            date_label: '15 Jan - 28 Feb 2027',
            date_label_en: 'Jan 15 - Feb 28, 2027',
            location: 'Kemang Pop-Up Atelier, Jakarta Selatan',
            description: 'Eksplorasi serat linen Eropa berpadu pewarnaan mineral abu arang serta sesi fitting khusus pelanggan untuk ukuran XS hingga 5XL.',
            description_en: 'Exploring European flax linen blended with mineral charcoal dyeing plus private fitting sessions across sizes XS to 5XL.',
            cover_image_url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80',
            gallery_urls: [
              'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
              'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1000&q=80'
            ],
            linked_product_ids: ['PRD-002', 'PRD-005', 'PRD-012'],
            status: 'upcoming'
          },
          {
            id: 'EVT-003',
            title: 'Jakarta Streetwear Nocturne 2026',
            title_en: 'Jakarta Streetwear Nocturne 2026',
            subtitle: 'Arsip Showcase Malam & Kapsul Denim Selvedge',
            subtitle_en: 'Nocturnal Showcase Archive & Selvedge Denim Capsule',
            date_label: '10 Okt - 25 Okt 2026',
            date_label_en: 'Oct 10 - Oct 25, 2026',
            location: 'M Bloc Creative Hall, Jakarta Selatan',
            description: 'Dokumentasi peragaan malam perdana AryaStore yang menampilkan jaket bomber, denim selvedge 14 oz, dan alas kaki kulit full-grain.',
            description_en: 'Archive of AryaStore inaugural nocturnal presentation spotlighting matte bomber outerwear, 14 oz selvedge denim, and full-grain leather footwear.',
            cover_image_url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
            gallery_urls: [
              'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80',
              'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=80',
              'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1000&q=80'
            ],
            linked_product_ids: ['PRD-010', 'PRD-007', 'PRD-004'],
            status: 'archive'
          }
        ]),
        description: 'Daftar event kolaborasi editorial Monochrome Gallery (ongoing, upcoming, archive)'
      },
      {
        key: 'STAFF_ACCOUNTS_JSON',
        value: '[]',
        description: 'Akun staf harus dibuat dan diberi PIN unik oleh Super Admin setelah inisialisasi (RAHASIA)'
      },
      {
        key: 'JASTIP_CONFIG_JSON',
        value: JSON.stringify({
          domestic_enabled: true,
          intl_enabled: true,
          base_fee: 25000,
          fee_pct: 5,
          min_fee: 25000,
          max_fee: 250000,
          per_kg: 15000,
          intl_base_fee: 75000,
          intl_per_kg: 95000,
          payment_modes: ['FULL_PREPAID', 'DP_50', 'SPLIT_RUNNER'],
          batch_note: 'Batch Jastip berangkat setiap Rabu & Sabtu dari Jakarta Atelier.',
          batch_note_en: 'Personal shopper (Jastip) dispatch runs every Wednesday & Saturday from Jakarta Atelier.'
        }),
        description: 'Konfigurasi tarif dan mode pembayaran layanan Titip Belanja (Jastip) Domestik & Internasional'
      },
      { key: 'OG_TITLE', value: 'AryaStore | Modern Minimalist Fashion & Curated Apparel', description: 'Judul OpenGraph default untuk pratinjau tautan WhatsApp & media sosial' },
      { key: 'OG_DESCRIPTION', value: 'Koleksi busana minimalis kontemporer bergaya galeri monokrom dengan material serat alami pilihan dan pengiriman ke seluruh dunia.', description: 'Deskripsi OpenGraph default untuk pratinjau tautan media sosial' },
      { key: 'OG_IMAGE_URL', value: 'https://sisigitadi.github.io/AryaStore/og-image.jpg', description: 'URL gambar banner OpenGraph default (1200x630 px)' },
      { key: 'PRODUCT_OG_OVERRIDES_JSON', value: '{}', description: 'Override metadata OpenGraph per ID produk dalam format JSON object' }
    ];

    for (var s = 0; s < defaultSettings.length; s++) {
      var item = defaultSettings[s];
      if (existingKeys.indexOf(item.key) === -1) {
        settingsSheet.appendRow([item.key, item.value, item.description]);
        results.settingsAdded++;
      }
    }
  }

  // B. Products & Variants (19 Products, 73 Variants from catalog-v2.json)
  var productsSheet = ss.getSheetByName(SHEET_NAMES.PRODUCTS);
  var variantsSheet = ss.getSheetByName(SHEET_NAMES.VARIANTS);

  if (productsSheet && variantsSheet) {
    var existingProductIds = getExistingColumnValues(productsSheet, 0);
    var existingVariantIds = getExistingColumnValues(variantsSheet, 0);

    var canonicalProducts = [
  {
    "id": "PRD-001",
    "name": "Mantel Wol Terstruktur Atelier",
    "name_en": "Atelier Structured Wool Coat",
    "category": "Outerwear",
    "base_price": 1250000,
    "compare_at_price": 1590000,
    "badge": "Best Seller",
    "description": "Mantel wol potongan terstruktur dengan kerah takik lebar, ikat pinggang senada, dan lapisan furing satin halus untuk kenyamanan maksimal.",
    "description_en": "Structured wool-blend coat tailored with wide notch lapels, a matching waist tie belt, and smooth satin lining for elevated layering.",
    "weight_gram": 920,
    "image_url": "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-01 10:00:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Mantel+Wol+Terstruktur+Atelier",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Mantel+Wol+Terstruktur+Atelier",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Mantel+Wol+Terstruktur+Atelier"
    },
    "variants": [
      {
        "variant_id": "VAR-0001",
        "product_id": "PRD-001",
        "sku": "COAT-CML-S",
        "color": "Camel Hangat",
        "color_en": "Warm Camel",
        "size": "S",
        "stock": 8
      },
      {
        "variant_id": "VAR-0002",
        "product_id": "PRD-001",
        "sku": "COAT-CML-M",
        "color": "Camel Hangat",
        "color_en": "Warm Camel",
        "size": "M",
        "stock": 14
      },
      {
        "variant_id": "VAR-0003",
        "product_id": "PRD-001",
        "sku": "COAT-CML-L",
        "color": "Camel Hangat",
        "color_en": "Warm Camel",
        "size": "L",
        "stock": 4
      },
      {
        "variant_id": "VAR-0004",
        "product_id": "PRD-001",
        "sku": "COAT-BLK-M",
        "color": "Hitam Arang",
        "color_en": "Charcoal Black",
        "size": "M",
        "stock": 9
      },
      {
        "variant_id": "VAR-0005",
        "product_id": "PRD-001",
        "sku": "COAT-BLK-XL",
        "color": "Hitam Arang",
        "color_en": "Charcoal Black",
        "size": "XL",
        "stock": 6
      },
      { "variant_id": "VAR-0074", "product_id": "PRD-001", "sku": "COAT-CML-XS", "color": "Camel Hangat", "color_en": "Warm Camel", "size": "XS", "stock": 5 },
      { "variant_id": "VAR-0075", "product_id": "PRD-001", "sku": "COAT-CML-2XL", "color": "Camel Hangat", "color_en": "Warm Camel", "size": "2XL", "stock": 6 },
      { "variant_id": "VAR-0076", "product_id": "PRD-001", "sku": "COAT-BLK-3XL", "color": "Hitam Arang", "color_en": "Charcoal Black", "size": "3XL", "stock": 4 },
      { "variant_id": "VAR-0077", "product_id": "PRD-001", "sku": "COAT-BLK-4XL", "color": "Hitam Arang", "color_en": "Charcoal Black", "size": "4XL", "stock": 3 }
    ],
    "color_images": {
      "Camel Hangat": "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
      "Hitam Arang": "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80"
    },
    "material_specs": { "fabric": "75% Wol Merino, 25% Poliester Daur Ulang; Furing Satin Viscose", "fabric_en": "75% Merino Wool, 25% Recycled Polyester; Satin Viscose Lining", "weight_gsm": "420 GSM", "fit": "Terstruktur Reguler", "fit_en": "Structured Regular", "care": "Dry clean disarankan, jangan diperas", "care_en": "Dry clean recommended, do not wring", "sizing_range": "XS - 5XL" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-002",
    "name": "Kemeja Linen Santai Minimalis",
    "name_en": "Minimalist Relaxed Linen Shirt",
    "category": "Tops",
    "base_price": 420000,
    "compare_at_price": 0,
    "badge": "New Arrival",
    "description": "Kemeja lengan panjang dari serat linen alami yang sejuk dan bernapas. Dirancang berpotongan santai dengan kancing mutiara minimalis untuk iklim tropis.",
    "description_en": "Long-sleeve button-down crafted from breathable pure flax linen. Cut in a relaxed silhouette with understated pearl buttons suited for warm climates.",
    "weight_gram": 300,
    "image_url": "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-02 11:30:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Kemeja+Linen+Santai+Minimalis",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Kemeja+Linen+Santai+Minimalis",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Kemeja+Linen+Santai+Minimalis"
    },
    "variants": [
      {
        "variant_id": "VAR-0006",
        "product_id": "PRD-002",
        "sku": "LNSH-WHT-S",
        "color": "Putih Tulang",
        "color_en": "Bone White",
        "size": "S",
        "stock": 15
      },
      {
        "variant_id": "VAR-0007",
        "product_id": "PRD-002",
        "sku": "LNSH-WHT-M",
        "color": "Putih Tulang",
        "color_en": "Bone White",
        "size": "M",
        "stock": 22
      },
      {
        "variant_id": "VAR-0008",
        "product_id": "PRD-002",
        "sku": "LNSH-SKY-L",
        "color": "Biru Pucat",
        "color_en": "Pale Sky",
        "size": "L",
        "stock": 3
      },
      {
        "variant_id": "VAR-0009",
        "product_id": "PRD-002",
        "sku": "LNSH-SKY-XL",
        "color": "Biru Pucat",
        "color_en": "Pale Sky",
        "size": "XL",
        "stock": 11
      },
      { "variant_id": "VAR-0078", "product_id": "PRD-002", "sku": "LNSH-WHT-XS", "color": "Putih Tulang", "color_en": "Bone White", "size": "XS", "stock": 9 },
      { "variant_id": "VAR-0079", "product_id": "PRD-002", "sku": "LNSH-WHT-2XL", "color": "Putih Tulang", "color_en": "Bone White", "size": "2XL", "stock": 10 },
      { "variant_id": "VAR-0080", "product_id": "PRD-002", "sku": "LNSH-SKY-3XL", "color": "Biru Pucat", "color_en": "Pale Sky", "size": "3XL", "stock": 6 }
    ],
    "color_images": {
      "Putih Tulang": "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80",
      "Biru Pucat": "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80"
    },
    "material_specs": { "fabric": "100% Linen Flax Alami Eropa", "fabric_en": "100% European Pure Flax Linen", "weight_gsm": "165 GSM", "fit": "Santai (Relaxed Fit)", "fit_en": "Relaxed Fit", "care": "Cuci air dingin lembut, setrika suhu sedang", "care_en": "Gentle cold wash, medium steam iron", "sizing_range": "XS - 5XL" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-003",
    "name": "Celana Lipit Wide-Leg Atelier",
    "name_en": "Pleated Wide-Leg Trousers",
    "category": "Bottoms",
    "base_price": 580000,
    "compare_at_price": 740000,
    "badge": "Best Seller",
    "description": "Celana panjang berlipit ganda dengan pinggang tinggi dan potongan wide-leg yang jatuh rapi. Menggunakan bahan katun-viscose bertekstur lembut.",
    "description_en": "High-waisted trousers with tailored front pleats and a fluid wide-leg drape. Woven from a soft cotton-viscose blend for clean daily movement.",
    "weight_gram": 460,
    "image_url": "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-03 14:00:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Celana+Lipit+Wide-Leg+Atelier",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Celana+Lipit+Wide-Leg+Atelier",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Celana+Lipit+Wide-Leg+Atelier"
    },
    "variants": [
      {
        "variant_id": "VAR-0010",
        "product_id": "PRD-003",
        "sku": "PLTD-SND-S",
        "color": "Pasir Krem",
        "color_en": "Sand Cream",
        "size": "S",
        "stock": 10
      },
      {
        "variant_id": "VAR-0011",
        "product_id": "PRD-003",
        "sku": "PLTD-SND-M",
        "color": "Pasir Krem",
        "color_en": "Sand Cream",
        "size": "M",
        "stock": 16
      },
      {
        "variant_id": "VAR-0012",
        "product_id": "PRD-003",
        "sku": "PLTD-BLK-L",
        "color": "Hitam Arang",
        "color_en": "Charcoal Black",
        "size": "L",
        "stock": 12
      },
      {
        "variant_id": "VAR-0013",
        "product_id": "PRD-003",
        "sku": "PLTD-BLK-2XL",
        "color": "Hitam Arang",
        "color_en": "Charcoal Black",
        "size": "2XL",
        "stock": 6
      },
      { "variant_id": "VAR-0081", "product_id": "PRD-003", "sku": "PLTD-SND-XS", "color": "Pasir Krem", "color_en": "Sand Cream", "size": "XS", "stock": 7 },
      { "variant_id": "VAR-0082", "product_id": "PRD-003", "sku": "PLTD-SND-XL", "color": "Pasir Krem", "color_en": "Sand Cream", "size": "XL", "stock": 9 },
      { "variant_id": "VAR-0083", "product_id": "PRD-003", "sku": "PLTD-BLK-3XL", "color": "Hitam Arang", "color_en": "Charcoal Black", "size": "3XL", "stock": 5 }
    ],
    "color_images": {},
    "material_specs": { "fabric": "65% Katun Twill Halus, 35% Viscose Drape", "fabric_en": "65% Fine Cotton Twill, 35% Viscose Drape", "weight_gsm": "240 GSM", "fit": "Wide-Leg High Waist", "fit_en": "Wide-Leg High Waist", "care": "Cuci mesin dingin, gantung agar lipit terjaga", "care_en": "Cold gentle wash, hang dry to preserve pleats", "sizing_range": "XS - 5XL" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-004",
    "name": "Sepatu Bot Kulit Heritage Minimalis",
    "name_en": "Minimalist Leather Heritage Boots",
    "category": "Footwear",
    "base_price": 1150000,
    "compare_at_price": 0,
    "badge": "Limited Edition",
    "description": "Sepatu bot semata kaki dari kulit sapi asli full-grain dengan detail cap-toe klasik, lubang tali logam tahan karat, dan sol karet anti-selip.",
    "description_en": "Ankle-high service boots handcrafted from full-grain leather featuring classic cap-toe stitching, brushed metal eyelets, and a durable rubber outsole.",
    "weight_gram": 1120,
    "image_url": "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-04 09:15:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Sepatu+Bot+Kulit+Heritage",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Sepatu+Bot+Kulit+Heritage",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Sepatu+Bot+Kulit+Heritage"
    },
    "variants": [
      {
        "variant_id": "VAR-0014",
        "product_id": "PRD-004",
        "sku": "BOOT-ESP-40",
        "color": "Cokelat Espresso",
        "color_en": "Espresso Brown",
        "size": "40",
        "stock": 4
      },
      {
        "variant_id": "VAR-0015",
        "product_id": "PRD-004",
        "sku": "BOOT-ESP-41",
        "color": "Cokelat Espresso",
        "color_en": "Espresso Brown",
        "size": "41",
        "stock": 8
      },
      {
        "variant_id": "VAR-0016",
        "product_id": "PRD-004",
        "sku": "BOOT-ESP-42",
        "color": "Cokelat Espresso",
        "color_en": "Espresso Brown",
        "size": "42",
        "stock": 7
      },
      {
        "variant_id": "VAR-0017",
        "product_id": "PRD-004",
        "sku": "BOOT-BLK-43",
        "color": "Hitam Pekat",
        "color_en": "Matte Black",
        "size": "43",
        "stock": 5
      },
      { "variant_id": "VAR-0084", "product_id": "PRD-004", "sku": "BOOT-ESP-39", "color": "Cokelat Espresso", "color_en": "Espresso Brown", "size": "39", "stock": 4 },
      { "variant_id": "VAR-0085", "product_id": "PRD-004", "sku": "BOOT-BLK-44", "color": "Hitam Pekat", "color_en": "Matte Black", "size": "44", "stock": 3 }
    ],
    "color_images": {},
    "material_specs": { "fabric": "100% Kulit Sapi Full-Grain, Sol Karet Vulkanisir", "fabric_en": "100% Full-Grain Cowhide Leather, Lugged Rubber Sole", "weight_gsm": "1.8mm Upper", "fit": "Standard D-Width (True to EU Size)", "fit_en": "Standard D-Width (True to EU Size)", "care": "Lap kering, gunakan balm kulit berkala", "care_en": "Wipe dry, condition leather periodically", "sizing_range": "EU 39 - 44" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-005",
    "name": "Kaos Katun Tebal Oversized",
    "name_en": "Heavyweight Cotton Oversized Tee",
    "category": "Tops",
    "base_price": 240000,
    "compare_at_price": 320000,
    "badge": "Best Seller",
    "description": "Kaos potongan oversized berbahan 100% katun combed 240 GSM dengan kerah rib tebal anti-melar. Jatuh rapi di tubuh dan nyaman dikenakan sepanjang hari.",
    "description_en": "Oversized crewneck tee knit from 240 GSM combed cotton with a dense ribbed neckline. Holds a clean architectural drape wash after wash.",
    "weight_gram": 250,
    "image_url": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-05 16:40:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Kaos+Katun+Tebal+Oversized",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Kaos+Katun+Tebal+Oversized",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Kaos+Katun+Tebal+Oversized"
    },
    "variants": [
      {
        "variant_id": "VAR-0018",
        "product_id": "PRD-005",
        "sku": "HTEE-WHT-XS",
        "color": "Putih Tulang",
        "color_en": "Bone White",
        "size": "XS",
        "stock": 14
      },
      {
        "variant_id": "VAR-0019",
        "product_id": "PRD-005",
        "sku": "HTEE-WHT-M",
        "color": "Putih Tulang",
        "color_en": "Bone White",
        "size": "M",
        "stock": 28
      },
      {
        "variant_id": "VAR-0020",
        "product_id": "PRD-005",
        "sku": "HTEE-BLK-L",
        "color": "Hitam Arang",
        "color_en": "Charcoal Black",
        "size": "L",
        "stock": 22
      },
      {
        "variant_id": "VAR-0021",
        "product_id": "PRD-005",
        "sku": "HTEE-BLK-3XL",
        "color": "Hitam Arang",
        "color_en": "Charcoal Black",
        "size": "3XL",
        "stock": 9
      },
      {
        "variant_id": "VAR-0022",
        "product_id": "PRD-005",
        "sku": "HTEE-WHT-5XL",
        "color": "Putih Tulang",
        "color_en": "Bone White",
        "size": "5XL",
        "stock": 3
      },
      { "variant_id": "VAR-0086", "product_id": "PRD-005", "sku": "HTEE-WHT-S", "color": "Putih Tulang", "color_en": "Bone White", "size": "S", "stock": 18 },
      { "variant_id": "VAR-0087", "product_id": "PRD-005", "sku": "HTEE-BLK-XL", "color": "Hitam Arang", "color_en": "Charcoal Black", "size": "XL", "stock": 14 },
      { "variant_id": "VAR-0088", "product_id": "PRD-005", "sku": "HTEE-BLK-2XL", "color": "Hitam Arang", "color_en": "Charcoal Black", "size": "2XL", "stock": 11 },
      { "variant_id": "VAR-0089", "product_id": "PRD-005", "sku": "HTEE-WHT-4XL", "color": "Putih Tulang", "color_en": "Bone White", "size": "4XL", "stock": 5 }
    ],
    "color_images": {
      "Putih Tulang": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=80",
      "Hitam Arang": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=80"
    },
    "material_specs": { "fabric": "100% Katun Combed 16s Heavyweight", "fabric_en": "100% Combed Heavyweight 16s Cotton", "weight_gsm": "240 GSM", "fit": "Boxy Oversized Drop-Shoulder", "fit_en": "Boxy Oversized Drop-Shoulder", "care": "Cuci terbalik air dingin, jemur teduh", "care_en": "Cold wash inside out, shade dry", "sizing_range": "XS - 5XL" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-006",
    "name": "Blazer Single-Breasted Terstruktur",
    "name_en": "Tailored Single-Breasted Blazer",
    "category": "Outerwear",
    "base_price": 980000,
    "compare_at_price": 1250000,
    "badge": "New Arrival",
    "description": "Blazer formal dan smart-casual berpotongan presisi dengan bahu berstruktur, kerah takik bersih, serta furing bernapas untuk kenyamanan kerja maupun acara malam.",
    "description_en": "Precision-cut single-breasted blazer with structured shoulders, crisp notch lapels, and breathable lining built for modern office and evening wear.",
    "weight_gram": 780,
    "image_url": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-06 13:20:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Blazer+Single-Breasted+Terstruktur",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Blazer+Single-Breasted+Terstruktur",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Blazer+Single-Breasted+Terstruktur"
    },
    "variants": [
      {
        "variant_id": "VAR-0023",
        "product_id": "PRD-006",
        "sku": "BLZR-NVY-S",
        "color": "Biru Dongker",
        "color_en": "Midnight Navy",
        "size": "S",
        "stock": 7
      },
      {
        "variant_id": "VAR-0024",
        "product_id": "PRD-006",
        "sku": "BLZR-NVY-M",
        "color": "Biru Dongker",
        "color_en": "Midnight Navy",
        "size": "M",
        "stock": 13
      },
      {
        "variant_id": "VAR-0025",
        "product_id": "PRD-006",
        "sku": "BLZR-BLK-L",
        "color": "Hitam Arang",
        "color_en": "Charcoal Black",
        "size": "L",
        "stock": 10
      },
      {
        "variant_id": "VAR-0026",
        "product_id": "PRD-006",
        "sku": "BLZR-BLK-XL",
        "color": "Hitam Arang",
        "color_en": "Charcoal Black",
        "size": "XL",
        "stock": 6
      },
      { "variant_id": "VAR-0090", "product_id": "PRD-006", "sku": "BLZR-NVY-XS", "color": "Biru Dongker", "color_en": "Midnight Navy", "size": "XS", "stock": 5 },
      { "variant_id": "VAR-0091", "product_id": "PRD-006", "sku": "BLZR-BLK-2XL", "color": "Hitam Arang", "color_en": "Charcoal Black", "size": "2XL", "stock": 7 },
      { "variant_id": "VAR-0092", "product_id": "PRD-006", "sku": "BLZR-BLK-3XL", "color": "Hitam Arang", "color_en": "Charcoal Black", "size": "3XL", "stock": 4 }
    ],
    "color_images": {},
    "material_specs": { "fabric": "70% Wol Tropical, 30% Poliester; Furing Cupro", "fabric_en": "70% Tropical Wool, 30% Polyester; Cupro Lining", "weight_gsm": "260 GSM", "fit": "Tailored Slim-Regular", "fit_en": "Tailored Slim-Regular", "care": "Dry clean atau uap ringan", "care_en": "Dry clean or light garment steam", "sizing_range": "XS - 5XL" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-007",
    "name": "Celana Jeans Selvedge Potongan Lurus",
    "name_en": "Raw Selvedge Straight Cut Jeans",
    "category": "Bottoms",
    "base_price": 650000,
    "compare_at_price": 0,
    "badge": "Limited Edition",
    "description": "Celana denim tenun selvedge 14 oz dengan jahitan kontras kokoh dan potongan lurus klasik yang membentuk karakter warna alami seiring pemakaian.",
    "description_en": "14 oz selvedge denim crafted in a timeless straight-leg cut with durable contrast stitching designed to develop personal patina over time.",
    "weight_gram": 540,
    "image_url": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-07 11:00:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Celana+Jeans+Selvedge+Lurus",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Celana+Jeans+Selvedge+Lurus",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Celana+Jeans+Selvedge+Lurus"
    },
    "variants": [
      {
        "variant_id": "VAR-0027",
        "product_id": "PRD-007",
        "sku": "SLVG-IND-S",
        "color": "Indigo Klasik",
        "color_en": "Classic Indigo",
        "size": "S",
        "stock": 10
      },
      {
        "variant_id": "VAR-0028",
        "product_id": "PRD-007",
        "sku": "SLVG-IND-M",
        "color": "Indigo Klasik",
        "color_en": "Classic Indigo",
        "size": "M",
        "stock": 18
      },
      {
        "variant_id": "VAR-0029",
        "product_id": "PRD-007",
        "sku": "SLVG-BLK-4XL",
        "color": "Hitam Pekat",
        "color_en": "Jet Black",
        "size": "4XL",
        "stock": 4
      },
      { "variant_id": "VAR-0093", "product_id": "PRD-007", "sku": "SLVG-IND-XS", "color": "Indigo Klasik", "color_en": "Classic Indigo", "size": "XS", "stock": 6 },
      { "variant_id": "VAR-0094", "product_id": "PRD-007", "sku": "SLVG-IND-L", "color": "Indigo Klasik", "color_en": "Classic Indigo", "size": "L", "stock": 14 },
      { "variant_id": "VAR-0095", "product_id": "PRD-007", "sku": "SLVG-BLK-XL", "color": "Hitam Pekat", "color_en": "Jet Black", "size": "XL", "stock": 9 },
      { "variant_id": "VAR-0096", "product_id": "PRD-007", "sku": "SLVG-BLK-2XL", "color": "Hitam Pekat", "color_en": "Jet Black", "size": "2XL", "stock": 7 }
    ],
    "color_images": {},
    "material_specs": { "fabric": "100% Raw Selvedge Denim Ring-Spun", "fabric_en": "100% Ring-Spun Raw Selvedge Denim", "weight_gsm": "14 oz", "fit": "Potongan Lurus (Straight Cut)", "fit_en": "Classic Straight Cut", "care": "Rendam air dingin, hindari pengering mesin", "care_en": "Cold soak wash, avoid tumble dry", "sizing_range": "XS - 5XL" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-008",
    "name": "Tas Tote Kanvas Atelier",
    "name_en": "Canvas Atelier Weekender Tote",
    "category": "Accessories",
    "base_price": 350000,
    "compare_at_price": 450000,
    "badge": "Best Seller",
    "description": "Tas tote berstruktur kokoh dari kanvas katun tebal 16 oz dengan tali bahu anyaman lebar dan ruang luas untuk laptop 14 inci serta perlengkapan harian.",
    "description_en": "Structured everyday tote sewn from heavyweight 16 oz cotton canvas with wide webbing handles and ample room for a 14-inch laptop and essentials.",
    "weight_gram": 450,
    "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-08 15:30:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Tas+Tote+Kanvas+Atelier",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Tas+Tote+Kanvas+Atelier",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Tas+Tote+Kanvas+Atelier"
    },
    "variants": [
      {
        "variant_id": "VAR-0030",
        "product_id": "PRD-008",
        "sku": "TOTE-TAN-SM",
        "color": "Cokelat Pasir",
        "color_en": "Sand Tan",
        "size": "S-M",
        "stock": 22
      },
      {
        "variant_id": "VAR-0031",
        "product_id": "PRD-008",
        "sku": "TOTE-ECR-SM",
        "color": "Ecru Natural",
        "color_en": "Natural Ecru",
        "size": "S-M",
        "stock": 18
      },
      {
        "variant_id": "VAR-0032",
        "product_id": "PRD-008",
        "sku": "TOTE-BLK-LXL",
        "color": "Hitam Arang",
        "color_en": "Charcoal Black",
        "size": "L-XL",
        "stock": 14
      }
    ],
    "color_images": {},
    "material_specs": { "fabric": "100% Kanvas Katun Duck Tebal, Tali Webbing", "fabric_en": "100% Heavy Cotton Duck Canvas, Woven Webbing", "weight_gsm": "16 oz", "fit": "Kapasitas Laptop 14-15 Inci", "fit_en": "Fits 14-15 Inch Laptop", "care": "Bersihkan titik noda dengan sikat halus", "care_en": "Spot clean with soft brush & mild soap", "sizing_range": "S-M / L-XL" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-009",
    "name": "Kupluk Rajut Wol Merino",
    "name_en": "Merino Wool Ribbed Beanie",
    "category": "Accessories",
    "base_price": 180000,
    "compare_at_price": 0,
    "badge": "None",
    "description": "Topi kupluk rajut rib dari campuran wol merino halus yang hangat tanpa rasa gatal. Lipatan ganda elastis menyesuaikan bentuk kepala secara nyaman.",
    "description_en": "Rib-knit cuffed beanie spun from soft merino wool blend for itch-free warmth. Flexible double-fold construction adapts comfortably to any fit.",
    "weight_gram": 180,
    "image_url": "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-09 08:45:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Kupluk+Rajut+Wol+Merino",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Kupluk+Rajut+Wol+Merino",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Kupluk+Rajut+Wol+Merino"
    },
    "variants": [
      {
        "variant_id": "VAR-0033",
        "product_id": "PRD-009",
        "sku": "BEAN-ESP-OS",
        "color": "Cokelat Tua",
        "color_en": "Dark Espresso",
        "size": "One Size",
        "stock": 20
      },
      {
        "variant_id": "VAR-0034",
        "product_id": "PRD-009",
        "sku": "BEAN-OLV-OS",
        "color": "Hijau Hutan",
        "color_en": "Forest Green",
        "size": "One Size",
        "stock": 16
      },
      {
        "variant_id": "VAR-0035",
        "product_id": "PRD-009",
        "sku": "BEAN-ROS-OS",
        "color": "Mawar Redup",
        "color_en": "Dusty Rose",
        "size": "One Size",
        "stock": 12
      }
    ],
    "color_images": {},
    "material_specs": { "fabric": "80% Wol Merino Halus, 20% Nilon Elastis", "fabric_en": "80% Fine Merino Wool, 20% Stretch Nylon", "weight_gsm": "Rib Knit 7G", "fit": "Adaptif Melingkar Nyaman", "fit_en": "Adaptive Rib-Knit Fit", "care": "Cuci tangan air dingin, keringkan mendatar", "care_en": "Hand wash cold, dry flat", "sizing_range": "One Size" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-010",
    "name": "Jaket Bomber Terracotta Atelier",
    "name_en": "Atelier Terracotta Bomber Jacket",
    "category": "Outerwear",
    "base_price": 720000,
    "compare_at_price": 920000,
    "badge": "New Arrival",
    "description": "Jaket bomber minimalis berwarna terracotta hangat berbahan twill nilon matte tahan angin, dilengkapi saku ritsleting lengan dan rib elastis rapi.",
    "description_en": "Minimalist zip-up bomber jacket in signature warm terracotta matte nylon twill, finished with a utility sleeve pocket and structured ribbed trims.",
    "weight_gram": 760,
    "image_url": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-10 10:15:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Jaket+Bomber+Terracotta+Atelier",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Jaket+Bomber+Terracotta+Atelier",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Jaket+Bomber+Terracotta+Atelier"
    },
    "variants": [
      {
        "variant_id": "VAR-0036",
        "product_id": "PRD-010",
        "sku": "BMBR-TER-S",
        "color": "Terracotta",
        "color_en": "Terracotta",
        "size": "S",
        "stock": 9
      },
      {
        "variant_id": "VAR-0037",
        "product_id": "PRD-010",
        "sku": "BMBR-TER-M",
        "color": "Terracotta",
        "color_en": "Terracotta",
        "size": "M",
        "stock": 15
      },
      {
        "variant_id": "VAR-0038",
        "product_id": "PRD-010",
        "sku": "BMBR-TER-L",
        "color": "Terracotta",
        "color_en": "Terracotta",
        "size": "L",
        "stock": 11
      },
      {
        "variant_id": "VAR-0039",
        "product_id": "PRD-010",
        "sku": "BMBR-BLK-2XL",
        "color": "Hitam Arang",
        "color_en": "Charcoal Black",
        "size": "2XL",
        "stock": 5
      },
      { "variant_id": "VAR-0097", "product_id": "PRD-010", "sku": "BMBR-TER-XS", "color": "Terracotta", "color_en": "Terracotta", "size": "XS", "stock": 6 },
      { "variant_id": "VAR-0098", "product_id": "PRD-010", "sku": "BMBR-BLK-XL", "color": "Hitam Arang", "color_en": "Charcoal Black", "size": "XL", "stock": 8 },
      { "variant_id": "VAR-0099", "product_id": "PRD-010", "sku": "BMBR-BLK-3XL", "color": "Hitam Arang", "color_en": "Charcoal Black", "size": "3XL", "stock": 4 }
    ],
    "color_images": {
      "Terracotta": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
      "Hitam Arang": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80"
    },
    "material_specs": { "fabric": "100% Nilon Twill Matte Water-Repellent", "fabric_en": "100% Water-Repellent Matte Nylon Twill", "weight_gsm": "220 GSM", "fit": "Cropped Bomber Terstruktur", "fit_en": "Structured Cropped Bomber", "care": "Lap basah atau cuci tangan lembut", "care_en": "Wipe clean or gentle hand wash", "sizing_range": "XS - 5XL" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-011",
    "name": "Jaket Denim Kerah Sherpa Studio",
    "name_en": "Studio Sherpa Collar Denim Jacket",
    "category": "Outerwear",
    "base_price": 790000,
    "compare_at_price": 0,
    "badge": "Limited Edition",
    "description": "Jaket trucker denim katun tebal dengan aksen kerah sherpa krem lembut, saku dada berkancing logam, dan pencucian indigo muda bergaya kasual terkurasi.",
    "description_en": "Heavyweight cotton trucker denim jacket accented with a soft cream sherpa collar, chest flap pockets, and a clean light-indigo studio wash.",
    "weight_gram": 860,
    "image_url": "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-11 11:20:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Jaket+Denim+Kerah+Sherpa",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Jaket+Denim+Kerah+Sherpa",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Jaket+Denim+Kerah+Sherpa"
    },
    "variants": [
      {
        "variant_id": "VAR-0040",
        "product_id": "PRD-011",
        "sku": "DNJK-LTI-S",
        "color": "Indigo Muda",
        "color_en": "Light Indigo",
        "size": "S",
        "stock": 6
      },
      {
        "variant_id": "VAR-0041",
        "product_id": "PRD-011",
        "sku": "DNJK-LTI-M",
        "color": "Indigo Muda",
        "color_en": "Light Indigo",
        "size": "M",
        "stock": 12
      },
      {
        "variant_id": "VAR-0042",
        "product_id": "PRD-011",
        "sku": "DNJK-LTI-L",
        "color": "Indigo Muda",
        "color_en": "Light Indigo",
        "size": "L",
        "stock": 10
      },
      {
        "variant_id": "VAR-0043",
        "product_id": "PRD-011",
        "sku": "DNJK-IND-XL",
        "color": "Indigo Gelap",
        "color_en": "Dark Indigo",
        "size": "XL",
        "stock": 4
      },
      { "variant_id": "VAR-0100", "product_id": "PRD-011", "sku": "DNJK-LTI-XS", "color": "Indigo Muda", "color_en": "Light Indigo", "size": "XS", "stock": 5 },
      { "variant_id": "VAR-0101", "product_id": "PRD-011", "sku": "DNJK-IND-2XL", "color": "Indigo Gelap", "color_en": "Dark Indigo", "size": "2XL", "stock": 6 }
    ],
    "color_images": {},
    "material_specs": { "fabric": "100% Katun Denim 13.5 oz, Kerah Sherpa Fleece", "fabric_en": "100% 13.5 oz Cotton Denim, Sherpa Fleece Collar", "weight_gsm": "13.5 oz", "fit": "Boxy Trucker Reguler", "fit_en": "Regular Boxy Trucker", "care": "Cuci dingin terpisah, jangan disetrika bagian sherpa", "care_en": "Cold wash separately, do not iron sherpa", "sizing_range": "XS - 5XL" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-012",
    "name": "Sweater Turtleneck Rajut Merino",
    "name_en": "Merino Ribbed Turtleneck Sweater",
    "category": "Tops",
    "base_price": 640000,
    "compare_at_price": 0,
    "badge": "Best Seller",
    "description": "Sweater kerah tinggi (turtleneck) rajut rib rapat berbahan wol merino lembut. Memberikan kehangatan seimbang dan profil ramping untuk layering di bawah blazer atau mantel.",
    "description_en": "Fine-ribbed turtleneck sweater knitted from soft merino wool. Delivers balanced warmth and a clean silhouette made for layering under coats or blazers.",
    "weight_gram": 420,
    "image_url": "https://images.unsplash.com/photo-1623183949963-0557c9532763?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-12 09:50:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Sweater+Turtleneck+Rajut+Merino",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Sweater+Turtleneck+Rajut+Merino",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Sweater+Turtleneck+Rajut+Merino"
    },
    "variants": [
      {
        "variant_id": "VAR-0044",
        "product_id": "PRD-012",
        "sku": "TRTL-BLK-XS",
        "color": "Hitam Pekat",
        "color_en": "Jet Black",
        "size": "XS",
        "stock": 7
      },
      {
        "variant_id": "VAR-0045",
        "product_id": "PRD-012",
        "sku": "TRTL-BLK-S",
        "color": "Hitam Pekat",
        "color_en": "Jet Black",
        "size": "S",
        "stock": 13
      },
      {
        "variant_id": "VAR-0046",
        "product_id": "PRD-012",
        "sku": "TRTL-BLK-M",
        "color": "Hitam Pekat",
        "color_en": "Jet Black",
        "size": "M",
        "stock": 17
      },
      {
        "variant_id": "VAR-0047",
        "product_id": "PRD-012",
        "sku": "TRTL-OAT-L",
        "color": "Oatmeal",
        "color_en": "Warm Oatmeal",
        "size": "L",
        "stock": 9
      },
      { "variant_id": "VAR-0102", "product_id": "PRD-012", "sku": "TRTL-OAT-XL", "color": "Oatmeal", "color_en": "Warm Oatmeal", "size": "XL", "stock": 8 },
      { "variant_id": "VAR-0103", "product_id": "PRD-012", "sku": "TRTL-OAT-2XL", "color": "Oatmeal", "color_en": "Warm Oatmeal", "size": "2XL", "stock": 6 },
      { "variant_id": "VAR-0104", "product_id": "PRD-012", "sku": "TRTL-BLK-3XL", "color": "Hitam Pekat", "color_en": "Jet Black", "size": "3XL", "stock": 4 }
    ],
    "color_images": {},
    "material_specs": { "fabric": "100% Wol Merino Extra-Fine Combed", "fabric_en": "100% Extra-Fine Combed Merino Wool", "weight_gsm": "Rib Knit 12G", "fit": "Slim Layering Fit", "fit_en": "Clean Slim Layering Fit", "care": "Cuci tangan dingin, keringkan mendatar", "care_en": "Cold hand wash, lay flat to dry", "sizing_range": "XS - 5XL" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-013",
    "name": "Pullover Crewneck Katun Atelier",
    "name_en": "Atelier Cotton Crewneck Pullover",
    "category": "Tops",
    "base_price": 480000,
    "compare_at_price": 0,
    "badge": "None",
    "description": "Sweatshirt crewneck polos berbahan katun French terry 340 GSM dengan jahitan bahu santai serta rib elastis pada kerah, manset, dan pinggang.",
    "description_en": "Clean unbranded crewneck pullover cut from 340 GSM cotton French terry, featuring relaxed shoulders and structured ribbed cuffs and hem.",
    "weight_gram": 410,
    "image_url": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-13 13:10:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Pullover+Crewneck+Katun+Atelier",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Pullover+Crewneck+Katun+Atelier",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Pullover+Crewneck+Katun+Atelier"
    },
    "variants": [
      {
        "variant_id": "VAR-0048",
        "product_id": "PRD-013",
        "sku": "CRWN-WHT-S",
        "color": "Putih Bersih",
        "color_en": "Pure White",
        "size": "S",
        "stock": 14
      },
      {
        "variant_id": "VAR-0049",
        "product_id": "PRD-013",
        "sku": "CRWN-WHT-M",
        "color": "Putih Bersih",
        "color_en": "Pure White",
        "size": "M",
        "stock": 20
      },
      {
        "variant_id": "VAR-0050",
        "product_id": "PRD-013",
        "sku": "CRWN-GRY-L",
        "color": "Abu Batu",
        "color_en": "Stone Grey",
        "size": "L",
        "stock": 15
      },
      {
        "variant_id": "VAR-0051",
        "product_id": "PRD-013",
        "sku": "CRWN-GRY-3XL",
        "color": "Abu Batu",
        "color_en": "Stone Grey",
        "size": "3XL",
        "stock": 6
      },
      { "variant_id": "VAR-0105", "product_id": "PRD-013", "sku": "CRWN-WHT-XS", "color": "Putih Bersih", "color_en": "Pure White", "size": "XS", "stock": 9 },
      { "variant_id": "VAR-0106", "product_id": "PRD-013", "sku": "CRWN-GRY-XL", "color": "Abu Batu", "color_en": "Stone Grey", "size": "XL", "stock": 12 },
      { "variant_id": "VAR-0107", "product_id": "PRD-013", "sku": "CRWN-GRY-2XL", "color": "Abu Batu", "color_en": "Stone Grey", "size": "2XL", "stock": 8 }
    ],
    "color_images": {},
    "material_specs": { "fabric": "100% Katun French Terry Loopback", "fabric_en": "100% Loopback Cotton French Terry", "weight_gsm": "340 GSM", "fit": "Relaxed Drop-Shoulder", "fit_en": "Relaxed Drop-Shoulder", "care": "Cuci mesin dingin, jangan pakai pemutih", "care_en": "Machine wash cold, do not bleach", "sizing_range": "XS - 5XL" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-014",
    "name": "Celana Twill 5-Pocket Minimalis",
    "name_en": "Minimalist 5-Pocket Twill Pants",
    "category": "Bottoms",
    "base_price": 490000,
    "compare_at_price": 620000,
    "badge": "New Arrival",
    "description": "Celana panjang 5-pocket berbahan katun twill tenun padat dengan paku keling tembaga halus dan potongan lurus ramping untuk gaya smart-casual.",
    "description_en": "Five-pocket straight pants tailored from dense cotton twill with understated copper rivets for a versatile smart-casual staple.",
    "weight_gram": 450,
    "image_url": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-14 10:00:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Celana+Twill+5-Pocket+Minimalis",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Celana+Twill+5-Pocket+Minimalis",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Celana+Twill+5-Pocket+Minimalis"
    },
    "variants": [
      {
        "variant_id": "VAR-0052",
        "product_id": "PRD-014",
        "sku": "TWLL-SLT-S",
        "color": "Biru Slate",
        "color_en": "Slate Navy",
        "size": "S",
        "stock": 11
      },
      {
        "variant_id": "VAR-0053",
        "product_id": "PRD-014",
        "sku": "TWLL-SLT-M",
        "color": "Biru Slate",
        "color_en": "Slate Navy",
        "size": "M",
        "stock": 19
      },
      {
        "variant_id": "VAR-0054",
        "product_id": "PRD-014",
        "sku": "TWLL-SLT-L",
        "color": "Biru Slate",
        "color_en": "Slate Navy",
        "size": "L",
        "stock": 14
      },
      {
        "variant_id": "VAR-0055",
        "product_id": "PRD-014",
        "sku": "TWLL-KHK-XL",
        "color": "Khaki Batu",
        "color_en": "Stone Khaki",
        "size": "XL",
        "stock": 8
      },
      { "variant_id": "VAR-0108", "product_id": "PRD-014", "sku": "TWLL-SLT-XS", "color": "Biru Slate", "color_en": "Slate Navy", "size": "XS", "stock": 8 },
      { "variant_id": "VAR-0109", "product_id": "PRD-014", "sku": "TWLL-KHK-2XL", "color": "Khaki Batu", "color_en": "Stone Khaki", "size": "2XL", "stock": 6 },
      { "variant_id": "VAR-0110", "product_id": "PRD-014", "sku": "TWLL-KHK-3XL", "color": "Khaki Batu", "color_en": "Stone Khaki", "size": "3XL", "stock": 4 }
    ],
    "color_images": {},
    "material_specs": { "fabric": "98% Katun Twill Tenun Padat, 2% Elastane", "fabric_en": "98% High-Density Cotton Twill, 2% Elastane", "weight_gsm": "280 GSM", "fit": "Straight Tapered Fit", "fit_en": "Straight Tapered Fit", "care": "Cuci mesin dingin terbalik", "care_en": "Cold machine wash inside out", "sizing_range": "XS - 5XL" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-015",
    "name": "Celana Utility Tapered Santai",
    "name_en": "Relaxed Utility Tapered Trousers",
    "category": "Bottoms",
    "base_price": 440000,
    "compare_at_price": 0,
    "badge": "None",
    "description": "Celana potongan tapered dengan pinggang dan pergelangan elastis, dilengkapi saku tempel depan bergaya utility dari kain katun-linen ringan yang nyaman.",
    "description_en": "Tapered relaxed trousers with an elasticized waistband, ankle cuffs, and front flap utility pockets sewn in lightweight cotton-linen.",
    "weight_gram": 420,
    "image_url": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-15 14:25:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Celana+Utility+Tapered+Santai",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Celana+Utility+Tapered+Santai",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Celana+Utility+Tapered+Santai"
    },
    "variants": [
      {
        "variant_id": "VAR-0056",
        "product_id": "PRD-015",
        "sku": "UTLP-CLY-XS",
        "color": "Tanah Liat",
        "color_en": "Soft Clay",
        "size": "XS",
        "stock": 8
      },
      {
        "variant_id": "VAR-0057",
        "product_id": "PRD-015",
        "sku": "UTLP-CLY-S",
        "color": "Tanah Liat",
        "color_en": "Soft Clay",
        "size": "S",
        "stock": 14
      },
      {
        "variant_id": "VAR-0058",
        "product_id": "PRD-015",
        "sku": "UTLP-CLY-M",
        "color": "Tanah Liat",
        "color_en": "Soft Clay",
        "size": "M",
        "stock": 16
      },
      {
        "variant_id": "VAR-0059",
        "product_id": "PRD-015",
        "sku": "UTLP-OLV-L",
        "color": "Zaitun",
        "color_en": "Muted Olive",
        "size": "L",
        "stock": 10
      },
      { "variant_id": "VAR-0111", "product_id": "PRD-015", "sku": "UTLP-OLV-XL", "color": "Zaitun", "color_en": "Muted Olive", "size": "XL", "stock": 9 },
      { "variant_id": "VAR-0112", "product_id": "PRD-015", "sku": "UTLP-OLV-2XL", "color": "Zaitun", "color_en": "Muted Olive", "size": "2XL", "stock": 7 }
    ],
    "color_images": {},
    "material_specs": { "fabric": "70% Katun Ripstop Ringan, 30% Linen", "fabric_en": "70% Lightweight Cotton Ripstop, 30% Linen", "weight_gsm": "210 GSM", "fit": "Relaxed Tapered Elastic", "fit_en": "Relaxed Tapered Elastic", "care": "Cuci air dingin, jemur gantung", "care_en": "Cold wash, line dry", "sizing_range": "XS - 5XL" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-016",
    "name": "Sepatu Derby Kulit Full-Grain",
    "name_en": "Full-Grain Leather Derby Shoes",
    "category": "Footwear",
    "base_price": 950000,
    "compare_at_price": 0,
    "badge": "Best Seller",
    "description": "Sepatu derby kulit sapi full-grain berwarna cokelat cognac dengan panel tekstur mikro yang halus, jahitan rapi, dan bantalan insole empuk untuk kenyamanan formal.",
    "description_en": "Cognac full-grain leather derby shoes detailed with fine micro-textured vamp panels, clean tonal stitching, and a cushioned insole for all-day formal wear.",
    "weight_gram": 1050,
    "image_url": "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-16 09:30:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Sepatu+Derby+Kulit+Full-Grain",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Sepatu+Derby+Kulit+Full-Grain",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Sepatu+Derby+Kulit+Full-Grain"
    },
    "variants": [
      {
        "variant_id": "VAR-0060",
        "product_id": "PRD-016",
        "sku": "DRBY-COG-40",
        "color": "Cokelat Cognac",
        "color_en": "Cognac Brown",
        "size": "40",
        "stock": 7
      },
      {
        "variant_id": "VAR-0061",
        "product_id": "PRD-016",
        "sku": "DRBY-COG-41",
        "color": "Cokelat Cognac",
        "color_en": "Cognac Brown",
        "size": "41",
        "stock": 12
      },
      {
        "variant_id": "VAR-0062",
        "product_id": "PRD-016",
        "sku": "DRBY-COG-42",
        "color": "Cokelat Cognac",
        "color_en": "Cognac Brown",
        "size": "42",
        "stock": 10
      },
      {
        "variant_id": "VAR-0063",
        "product_id": "PRD-016",
        "sku": "DRBY-BLK-43",
        "color": "Hitam Pekat",
        "color_en": "Matte Black",
        "size": "43",
        "stock": 6
      },
      { "variant_id": "VAR-0113", "product_id": "PRD-016", "sku": "DRBY-COG-39", "color": "Cokelat Cognac", "color_en": "Cognac Brown", "size": "39", "stock": 5 },
      { "variant_id": "VAR-0114", "product_id": "PRD-016", "sku": "DRBY-BLK-44", "color": "Hitam Pekat", "color_en": "Matte Black", "size": "44", "stock": 4 }
    ],
    "color_images": {},
    "material_specs": { "fabric": "100% Kulit Sapi Full-Grain, Lapisan Dalam Kulit", "fabric_en": "100% Full-Grain Calfskin, Leather Lining", "weight_gsm": "1.6mm Upper", "fit": "Classic Dress Last (True to EU Size)", "fit_en": "Classic Dress Last (True to EU Size)", "care": "Semir netral dan simpan dengan shoe tree", "care_en": "Neutral polish & store with shoe trees", "sizing_range": "EU 39 - 44" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-017",
    "name": "Sneakers Kanvas Low-Top Minimalis",
    "name_en": "Minimalist Low-Top Canvas Sneakers",
    "category": "Footwear",
    "base_price": 590000,
    "compare_at_price": 750000,
    "badge": "New Arrival",
    "description": "Sepatu sneakers low-top putih bersih tanpa logo berlebihan, terbuat dari kanvas katun tenun rapat dengan sol karet vulkanisir fleksibel untuk padanan kasual.",
    "description_en": "Clean unbranded white low-top sneakers constructed from tightly woven cotton canvas on a flexible vulcanized rubber sole for daily casual pairing.",
    "weight_gram": 950,
    "image_url": "https://images.unsplash.com/photo-1499321889027-736489e2f5a5?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-17 11:45:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Sneakers+Kanvas+Low-Top+Minimalis",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Sneakers+Kanvas+Low-Top+Minimalis",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Sneakers+Kanvas+Low-Top+Minimalis"
    },
    "variants": [
      {
        "variant_id": "VAR-0064",
        "product_id": "PRD-017",
        "sku": "SNKR-WHT-40",
        "color": "Putih Bersih",
        "color_en": "Pure White",
        "size": "40",
        "stock": 11
      },
      {
        "variant_id": "VAR-0065",
        "product_id": "PRD-017",
        "sku": "SNKR-WHT-41",
        "color": "Putih Bersih",
        "color_en": "Pure White",
        "size": "41",
        "stock": 18
      },
      {
        "variant_id": "VAR-0066",
        "product_id": "PRD-017",
        "sku": "SNKR-WHT-42",
        "color": "Putih Bersih",
        "color_en": "Pure White",
        "size": "42",
        "stock": 14
      },
      {
        "variant_id": "VAR-0067",
        "product_id": "PRD-017",
        "sku": "SNKR-ECR-43",
        "color": "Putih Tulang",
        "color_en": "Off White",
        "size": "43",
        "stock": 9
      },
      { "variant_id": "VAR-0115", "product_id": "PRD-017", "sku": "SNKR-WHT-39", "color": "Putih Bersih", "color_en": "Pure White", "size": "39", "stock": 8 },
      { "variant_id": "VAR-0116", "product_id": "PRD-017", "sku": "SNKR-ECR-44", "color": "Putih Tulang", "color_en": "Off White", "size": "44", "stock": 6 }
    ],
    "color_images": {},
    "material_specs": { "fabric": "100% Kanvas Katun Tenun Rapat, Sol Karet Vulkanisir", "fabric_en": "100% Tightly Woven Cotton Canvas, Vulcanized Rubber", "weight_gsm": "14 oz Canvas", "fit": "Low-Top Reguler (True to EU Size)", "fit_en": "Regular Low-Top (True to EU Size)", "care": "Sikat lembut dengan sabun cair ringan", "care_en": "Soft brush with mild liquid soap", "sizing_range": "EU 39 - 44" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-018",
    "name": "Kacamata Hitam Bingkai Tipis Atelier",
    "name_en": "Atelier Minimalist Round Sunglasses",
    "category": "Accessories",
    "base_price": 320000,
    "compare_at_price": 0,
    "badge": "New Arrival",
    "description": "Kacamata hitam berbingkai logam bulat tipis warna emas lembut dengan lensa UV400 hijau arang anti-silau. Ringan dan dilengkapi sarung pelindung kanvas.",
    "description_en": "Slim gold-wire round sunglasses fitted with anti-glare dark slate-green UV400 lenses. Featherweight balance complete with a protective canvas sleeve.",
    "weight_gram": 190,
    "image_url": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-18 15:00:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Kacamata+Hitam+Bingkai+Tipis",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Kacamata+Hitam+Bingkai+Tipis",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Kacamata+Hitam+Bingkai+Tipis"
    },
    "variants": [
      {
        "variant_id": "VAR-0068",
        "product_id": "PRD-018",
        "sku": "SUNG-GLD-OS",
        "color": "Emas Matte",
        "color_en": "Matte Gold",
        "size": "One Size",
        "stock": 16
      },
      {
        "variant_id": "VAR-0069",
        "product_id": "PRD-018",
        "sku": "SUNG-SLV-OS",
        "color": "Perak Sikat",
        "color_en": "Brushed Silver",
        "size": "One Size",
        "stock": 12
      },
      {
        "variant_id": "VAR-0070",
        "product_id": "PRD-018",
        "sku": "SUNG-BLK-OS",
        "color": "Hitam Matte",
        "color_en": "Matte Black",
        "size": "One Size",
        "stock": 14
      }
    ],
    "color_images": {},
    "material_specs": { "fabric": "Bingkai Stainless Steel Tipis, Lensa UV400 Polikarbonat", "fabric_en": "Slim Stainless Steel Frame, UV400 Polycarbonate Lens", "weight_gsm": "24g Frame", "fit": "Lebar Lensa 49mm / Bridge 21mm", "fit_en": "49mm Lens / 21mm Bridge", "care": "Lap dengan kain microfiber yang tersedia", "care_en": "Wipe with included microfiber cloth", "sizing_range": "One Size" },
    "hover_image_url": ""
  },
  {
    "id": "PRD-019",
    "name": "Topi Twill Katun Minimalis",
    "name_en": "Structured Cotton Twill Cap",
    "category": "Accessories",
    "base_price": 210000,
    "compare_at_price": 0,
    "badge": "None",
    "description": "Topi 6-panel berbahan katun twill washed berwarna abu arang dengan visor melengkung klasik dan pengait gesper belakang yang mudah disesuaikan.",
    "description_en": "Six-panel baseball cap crafted from garment-washed charcoal cotton twill with a pre-curved brim and adjustable back strap clasp.",
    "weight_gram": 185,
    "image_url": "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=800&q=80",
    "created_at": "2026-11-19 16:20:00",
    "marketplace_links": {
      "shopee": "https://shopee.co.id/search?keyword=AryaStore+Topi+Twill+Katun+Minimalis",
      "tokopedia": "https://www.tokopedia.com/search?st=product&q=AryaStore+Topi+Twill+Katun+Minimalis",
      "tiktokshop": "https://www.tiktok.com/search?q=AryaStore+Topi+Twill+Katun+Minimalis"
    },
    "variants": [
      {
        "variant_id": "VAR-0071",
        "product_id": "PRD-019",
        "sku": "CAP-CHR-SM",
        "color": "Abu Arang",
        "color_en": "Washed Charcoal",
        "size": "S-M",
        "stock": 21
      },
      {
        "variant_id": "VAR-0072",
        "product_id": "PRD-019",
        "sku": "CAP-SND-SM",
        "color": "Pasir Krem",
        "color_en": "Sand Cream",
        "size": "S-M",
        "stock": 17
      },
      {
        "variant_id": "VAR-0073",
        "product_id": "PRD-019",
        "sku": "CAP-BLK-LXL",
        "color": "Hitam Pekat",
        "color_en": "Jet Black",
        "size": "L-XL",
        "stock": 15
      }
    ],
    "color_images": {},
    "material_specs": { "fabric": "100% Katun Twill Garment-Washed", "fabric_en": "100% Garment-Washed Cotton Twill", "weight_gsm": "260 GSM", "fit": "6-Panel Crown dengan Gesper Adjustable", "fit_en": "6-Panel Crown with Adjustable Clasp", "care": "Cuci tangan dingin, bentuk ulang saat lembap", "care_en": "Cold hand wash, reshape while damp", "sizing_range": "S-M / L-XL" },
    "hover_image_url": ""
  }
];

    for (var p = 0; p < canonicalProducts.length; p++) {
      var prod = canonicalProducts[p];
      var pIndex = existingProductIds.indexOf(prod.id);
      if (pIndex === -1) {
        productsSheet.appendRow([
          prod.id,
          prod.name,
          prod.category,
          prod.base_price,
          prod.badge,
          prod.description,
          prod.image_url,
          prod.created_at || now,
          prod.name_en || prod.name,
          prod.description_en || prod.description,
          prod.weight_gram || 300,
          JSON.stringify(prod.marketplace_links || {}),
          JSON.stringify(prod.color_images || {}),
          prod.compare_at_price || 0,
          JSON.stringify(prod.material_specs || {}),
          prod.hover_image_url || ''
        ]);
        results.productsAdded++;
      } else {
        var rowNum = pIndex + 2;
        var rowVals = productsSheet.getRange(rowNum, 1, 1, 16).getValues()[0];
        if (rowVals[COL_PRODUCTS.COMPARE_AT_PRICE] === '' || rowVals[COL_PRODUCTS.COMPARE_AT_PRICE] === null || rowVals[COL_PRODUCTS.COMPARE_AT_PRICE] === undefined) {
          productsSheet.getRange(rowNum, COL_PRODUCTS.COMPARE_AT_PRICE + 1).setValue(prod.compare_at_price || 0);
        }
        if (!rowVals[COL_PRODUCTS.MATERIAL_SPECS_JSON]) {
          productsSheet.getRange(rowNum, COL_PRODUCTS.MATERIAL_SPECS_JSON + 1).setValue(JSON.stringify(prod.material_specs || {}));
        }
        if (rowVals[COL_PRODUCTS.HOVER_IMAGE_URL] === undefined || rowVals[COL_PRODUCTS.HOVER_IMAGE_URL] === null) {
          productsSheet.getRange(rowNum, COL_PRODUCTS.HOVER_IMAGE_URL + 1).setValue(prod.hover_image_url || '');
        }
      }

      for (var v = 0; v < prod.variants.length; v++) {
        var vData = prod.variants[v];
        if (existingVariantIds.indexOf(vData.variant_id) === -1) {
          variantsSheet.appendRow([
            vData.variant_id,
            vData.product_id,
            vData.sku,
            vData.color,
            vData.size,
            vData.stock,
            vData.image_url || ''
          ]);
          results.variantsAdded++;
        }
      }
    }
  }

  // C. Bundles (3 Verified Bundles: BND-001, BND-002, BND-003)
  var campaignSheet = ss.getSheetByName(SHEET_NAMES.CAMPAIGNS);
  if (campaignSheet) {
    var existingCampaignIds = getExistingColumnValues(campaignSheet, 0);
    var canonicalBundles = [
  {
    "campaign_id": "BND-001",
    "banner_title": "Atelier Monochrome Set (Mantel Wol + Celana Lipit)",
    "title_en": "Atelier Monochrome Set (Wool Coat + Pleated Trousers)",
    "banner_desc": "Perpaduan mantel wol terstruktur dan celana lipit wide-leg untuk estetika formal paripurna.",
    "desc_en": "A refined pairing of our structured wool coat and wide-leg pleated trousers for effortless formal tailoring.",
    "ends_at": "2026-12-31 23:59:59",
    "is_active": true,
    "normal_price": 1830000,
    "bundle_price": 1550000,
    "image_url": "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
    "items": [
      {
        "product_id": "PRD-001",
        "variant_id": "VAR-0002",
        "sku": "COAT-CML-M",
        "name": "Mantel Wol Terstruktur Atelier (Camel Hangat, M)",
        "name_en": "Atelier Structured Wool Coat (Warm Camel, M)",
        "quantity": 1,
        "base_price": 1250000,
        "bundle_image_url": "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "product_id": "PRD-003",
        "variant_id": "VAR-0011",
        "sku": "PLTD-SND-M",
        "name": "Celana Lipit Wide-Leg Atelier (Pasir Krem, M)",
        "name_en": "Pleated Wide-Leg Trousers (Sand Cream, M)",
        "quantity": 1,
        "base_price": 580000,
        "bundle_image_url": "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    "campaign_id": "BND-002",
    "banner_title": "Urban Terracotta Duo (Kemeja Linen + Tas Tote Kanvas)",
    "title_en": "Urban Terracotta Duo (Linen Shirt + Canvas Weekender Tote)",
    "banner_desc": "Kombinasi kemeja linen bernapas dengan tas tote kanvas atelier serbaguna untuk mobilitas harian.",
    "desc_en": "An everyday duo combining our breathable relaxed linen shirt with the structured canvas atelier tote.",
    "ends_at": "2026-12-31 23:59:59",
    "is_active": true,
    "normal_price": 770000,
    "bundle_price": 650000,
    "image_url": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    "items": [
      {
        "product_id": "PRD-002",
        "variant_id": "VAR-0007",
        "sku": "LNSH-WHT-M",
        "name": "Kemeja Linen Santai Minimalis (Putih Tulang, M)",
        "name_en": "Minimalist Relaxed Linen Shirt (Bone White, M)",
        "quantity": 1,
        "base_price": 420000,
        "bundle_image_url": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80"
      },
      {
        "product_id": "PRD-008",
        "variant_id": "VAR-0030",
        "sku": "TOTE-TAN-M",
        "name": "Tas Tote Kanvas Atelier (Cokelat Pasir, M)",
        "name_en": "Canvas Atelier Weekender Tote (Sand Tan, M)",
        "quantity": 1,
        "base_price": 350000,
        "bundle_image_url": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    "campaign_id": "BND-003",
    "banner_title": "Monochrome Streetwear Capsule (Jaket Bomber + Kaos Oversized + Topi Twill)",
    "title_en": "Monochrome Streetwear Capsule (Bomber Jacket + Oversized Tee + Twill Cap)",
    "banner_desc": "Paket kapsul streetwear monokrom lengkap berisi jaket bomber matte, kaos katun 240 GSM, dan topi twill terstruktur.",
    "desc_en": "Complete monochrome streetwear capsule pairing a matte bomber jacket, 240 GSM oversized tee, and structured twill cap.",
    "ends_at": "2026-12-31 23:59:59",
    "is_active": true,
    "normal_price": 1170000,
    "bundle_price": 990000,
    "image_url": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    "items": [
      {
        "product_id": "PRD-010",
        "variant_id": "VAR-0098",
        "sku": "BMBR-BLK-XL",
        "name": "Jaket Bomber Terracotta Atelier (Hitam Arang, XL)",
        "name_en": "Atelier Bomber Jacket (Charcoal Black, XL)",
        "quantity": 1,
        "base_price": 720000,
        "bundle_image_url": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80"
      },
      {
        "product_id": "PRD-005",
        "variant_id": "VAR-0020",
        "sku": "HTEE-BLK-L",
        "name": "Kaos Katun Tebal Oversized (Hitam Arang, L)",
        "name_en": "Heavyweight Cotton Oversized Tee (Charcoal Black, L)",
        "quantity": 1,
        "base_price": 240000,
        "bundle_image_url": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80"
      },
      {
        "product_id": "PRD-019",
        "variant_id": "VAR-0073",
        "sku": "CAP-BLK-LXL",
        "name": "Topi Twill Katun Minimalis (Hitam Pekat, L-XL)",
        "name_en": "Structured Cotton Twill Cap (Jet Black, L-XL)",
        "quantity": 1,
        "base_price": 210000,
        "bundle_image_url": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80"
      }
    ]
  }
];

    for (var b = 0; b < canonicalBundles.length; b++) {
      var bnd = canonicalBundles[b];
      if (existingCampaignIds.indexOf(bnd.campaign_id) === -1) {
        campaignSheet.appendRow([
          bnd.campaign_id,
          bnd.banner_title,
          bnd.banner_desc,
          bnd.ends_at,
          bnd.is_active ? 'TRUE' : 'FALSE',
          JSON.stringify(bnd.items),
          bnd.normal_price,
          bnd.bundle_price
        ]);
        results.campaignsAdded++;
      }
    }
  }

  // D. Coupons (7 Columns with Future Promo Rules Engine)
  var couponsSheet = ss.getSheetByName(SHEET_NAMES.COUPONS);
  if (couponsSheet) {
    var existingCoupons = getExistingColumnValues(couponsSheet, 0);
    var sampleCoupons = [
      {
        code: 'WELCOME10',
        discount_type: 'PERCENT',
        discount_value: 10,
        min_spend: 200000,
        description: 'Diskon 10% untuk pelanggan baru dengan minimal pembelanjaan Rp 200.000',
        is_active: 'TRUE',
        rules_json: '{}'
      },
      {
        code: 'HEMAT50K',
        discount_type: 'FIXED',
        discount_value: 50000,
        min_spend: 350000,
        description: 'Potongan harga langsung Rp 50.000 untuk transaksi minimal Rp 350.000',
        is_active: 'TRUE',
        rules_json: '{}'
      },
      {
        code: 'GLOBALSHIP',
        discount_type: 'FIXED',
        discount_value: 100000,
        min_spend: 1000000,
        description: 'Subsidi ongkos kirim Rp 100.000 untuk pesanan minimal Rp 1.000.000',
        is_active: 'TRUE',
        rules_json: '{}'
      },
      {
        code: 'BOGO2TOP',
        discount_type: 'BOGO',
        discount_value: 100,
        min_spend: 300000,
        description: 'Beli 2 Atasan Gratis 1 Atasan (diskon 100% item termurah)',
        is_active: 'TRUE',
        rules_json: JSON.stringify({
          buy_qty: 2,
          get_qty: 1,
          reward_discount_pct: 100,
          eligible_categories: ['Tops'],
          eligible_products: []
        })
      },
      {
        code: 'WEBONLY15',
        discount_type: 'CHANNEL_EXCLUSIVE',
        discount_value: 15,
        min_spend: 300000,
        description: 'Diskon eksklusif 15% khusus pemesanan langsung melalui Website & Linktree',
        is_active: 'TRUE',
        rules_json: JSON.stringify({
          allowed_channels: ['linktree', 'website'],
          discount_type: 'PERCENT',
          discount_value: 15
        })
      },
      {
        code: 'FOLLOWIG35K',
        discount_type: 'SOCIAL_FOLLOW',
        discount_value: 35000,
        min_spend: 250000,
        description: 'Potongan Rp 35.000 untuk pengikut resmi @aryastore.id di Instagram',
        is_active: 'TRUE',
        rules_json: JSON.stringify({
          platform: 'Instagram',
          account_handle: '@aryastore.id',
          discount_type: 'FIXED',
          discount_value: 35000
        })
      },
      {
        code: 'FREESHIPMAX',
        discount_type: 'FREE_SHIPPING',
        discount_value: 50000,
        min_spend: 500000,
        description: 'Gratis ongkos kirim hingga Rp 50.000 untuk belanja minimal Rp 500.000',
        is_active: 'TRUE',
        rules_json: JSON.stringify({
          max_shipping_discount: 50000
        })
      }
    ];

    for (var cp = 0; cp < sampleCoupons.length; cp++) {
      var coupon = sampleCoupons[cp];
      var cpIdx = existingCoupons.indexOf(coupon.code);
      if (cpIdx === -1) {
        couponsSheet.appendRow([
          coupon.code,
          coupon.discount_type,
          coupon.discount_value,
          coupon.min_spend,
          coupon.description,
          coupon.is_active,
          coupon.rules_json || '{}'
        ]);
        results.couponsAdded++;
      } else {
        var cpRowNum = cpIdx + 2;
        var cpExistingRules = couponsSheet.getRange(cpRowNum, COL_COUPONS.RULES_JSON + 1).getValue();
        if (!cpExistingRules) {
          couponsSheet.getRange(cpRowNum, COL_COUPONS.RULES_JSON + 1).setValue(coupon.rules_json || '{}');
        }
      }
    }
  }

  // E. Seed Sample Customers
  var customersSheet = ss.getSheetByName(SHEET_NAMES.CUSTOMERS);
  if (customersSheet) {
    var existingCustomers = getExistingColumnValues(customersSheet, 0);
    var sampleCustomers = [
      { customer_id: 'CST-001', name: 'Dimas Pratama', whatsapp_no: '6281234567891', total_orders: 2, total_spent: 1045000, created_at: now, notes: 'Pelanggan reguler Jakarta menyukai warna monokrom gelap' },
      { customer_id: 'CST-002', name: 'Siti Rahma', whatsapp_no: '6281898765432', total_orders: 1, total_spent: 1225000, created_at: now, notes: 'Pelanggan Bandung, membeli mantel wol untuk perjalanan luar negeri' },
      { customer_id: 'CST-003', name: 'Aisyah Noor', whatsapp_no: '6581234567', total_orders: 1, total_spent: 540000, created_at: now, notes: 'Pelanggan internasional dari Singapura' },
      { customer_id: 'CST-004', name: 'Raka Mahendra', whatsapp_no: '6281330112233', total_orders: 1, total_spent: 1005000, created_at: now, notes: 'Pelanggan Surabaya, kolektor blazer terstruktur' },
      { customer_id: 'CST-005', name: 'Ni Luh Putu Sari', whatsapp_no: '6281999887766', total_orders: 1, total_spent: 625000, created_at: now, notes: 'Pelanggan Denpasar, menyukai linen bernapas' },
      { customer_id: 'CST-006', name: 'M. Fadli Harahap', whatsapp_no: '6281166554433', total_orders: 1, total_spent: 760000, created_at: now, notes: 'Pelanggan Medan, peminat jaket bomber & streetwear' },
      { customer_id: 'CST-007', name: 'Andi Tenri', whatsapp_no: '6281244556677', total_orders: 1, total_spent: 705000, created_at: now, notes: 'Pelanggan Makassar, peminat celana selvedge' }
    ];

    for (var cust = 0; cust < sampleCustomers.length; cust++) {
      var customer = sampleCustomers[cust];
      if (existingCustomers.indexOf(customer.customer_id) === -1) {
        customersSheet.appendRow([
          customer.customer_id,
          customer.name,
          customer.whatsapp_no,
          customer.total_orders,
          customer.total_spent,
          customer.created_at,
          customer.notes
        ]);
        results.customersAdded++;
      }
    }
  }

  // F. Seed Sample Orders (24 Columns with Diverse Indonesian Provinces & Address JSON)
  var ordersSheet = ss.getSheetByName(SHEET_NAMES.ORDERS);
  if (ordersSheet) {
    var existingOrders = getExistingColumnValues(ordersSheet, 0);
    var sampleOrders = [
      {
        invoice_no: 'INV-202611-001',
        created_at: '2026-11-20 10:15:00',
        customer_id: 'CST-001',
        customer_name: 'Dimas Pratama',
        whatsapp_no: '6281234567891',
        items_json: JSON.stringify([{ product_id: 'PRD-005', name: 'Kaos Katun Tebal Oversized', name_en: 'Heavyweight Cotton Oversized Tee', variant_id: 'VAR-0019', sku: 'HTEE-WHT-M', color: 'Putih Tulang', size: 'M', quantity: 2, price: 240000, weight_gram: 250, subtotal: 480000 }]),
        subtotal: 480000, coupon_code: 'WELCOME10', coupon_discount: 48000, shipping_method: 'Reguler (JNE/J&T)', shipping_cost: 15000, grand_total: 447000,
        payment_proof_url: '', status: 'Selesai', shipping_zone: 'JABODETABEK', currency_code: 'IDR', exchange_rate: 1, utm_source: 'instagram',
        tracking_number: 'JNE8821049210', shipping_status: 'Terkirim', shipped_at: '20:11:2026', shipping_notes: 'Paket diterima langsung oleh penerima di Jakarta Selatan',
        customer_province: 'DKI Jakarta',
        customer_address_json: JSON.stringify({ country: 'Indonesia', province: 'DKI Jakarta', city: 'Jakarta Selatan', district: 'Kebayoran Baru', postal_code: '12190', street_address: 'Jl. Senopati No. 18', notes: 'Titip satpam jika tidak ada orang' })
      },
      {
        invoice_no: 'INV-202611-002',
        created_at: '2026-11-21 14:20:00',
        customer_id: 'CST-002',
        customer_name: 'Siti Rahma',
        whatsapp_no: '6281898765432',
        items_json: JSON.stringify([{ product_id: 'PRD-001', name: 'Mantel Wol Terstruktur Atelier', name_en: 'Atelier Structured Wool Coat', variant_id: 'VAR-0002', sku: 'COAT-CML-M', color: 'Camel Hangat', size: 'M', quantity: 1, price: 1250000, weight_gram: 920, subtotal: 1250000 }]),
        subtotal: 1250000, coupon_code: 'HEMAT50K', coupon_discount: 50000, shipping_method: 'Express (SiCepat/Paxel)', shipping_cost: 25000, grand_total: 1225000,
        payment_proof_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80', status: 'Bukti Diupload', shipping_zone: 'JAWA_BARAT', currency_code: 'IDR', exchange_rate: 1, utm_source: 'google_ads',
        tracking_number: '', shipping_status: 'Belum Dikirim', shipped_at: '', shipping_notes: '',
        customer_province: 'Jawa Barat',
        customer_address_json: JSON.stringify({ country: 'Indonesia', province: 'Jawa Barat', city: 'Kota Bandung', district: 'Coblong', postal_code: '40132', street_address: 'Jl. Ir. H. Juanda No. 84', notes: 'Mohon kemas rapi untuk hadiah' })
      },
      {
        invoice_no: 'INV-202611-003',
        created_at: '2026-11-22 09:40:00',
        customer_id: 'CST-003',
        customer_name: 'Aisyah Noor',
        whatsapp_no: '6581234567',
        items_json: JSON.stringify([{ product_id: 'PRD-002', name: 'Kemeja Linen Santai Minimalis', name_en: 'Minimalist Relaxed Linen Shirt', variant_id: 'VAR-0007', sku: 'LNSH-WHT-M', color: 'Putih Tulang', size: 'M', quantity: 1, price: 420000, weight_gram: 300, subtotal: 420000 }]),
        subtotal: 420000, coupon_code: '', coupon_discount: 0, shipping_method: 'International Shipping (DHL/FedEx)', shipping_cost: 120000, grand_total: 540000,
        payment_proof_url: '', status: 'Diproses', shipping_zone: 'SINGAPORE', currency_code: 'SGD', exchange_rate: 0.000085, utm_source: 'tiktok',
        tracking_number: '', shipping_status: 'Menunggu Pick-up', shipped_at: '', shipping_notes: 'Pesanan sedang dikemas di studio atelier',
        customer_province: 'Internasional (Singapura)',
        customer_address_json: JSON.stringify({ country: 'Singapore', province: 'Internasional (Singapura)', city: 'Singapore', district: 'Orchard', postal_code: '238801', street_address: '390 Orchard Road #04-12', notes: 'Leave with lobby concierge' })
      },
      {
        invoice_no: 'INV-202611-004',
        created_at: '2026-11-23 11:05:00',
        customer_id: 'CST-001',
        customer_name: 'Dimas Pratama',
        whatsapp_no: '6281234567891',
        items_json: JSON.stringify([{ product_id: 'PRD-003', name: 'Celana Lipit Wide-Leg Atelier', name_en: 'Atelier Wide-Leg Pleated Trousers', variant_id: 'VAR-0011', sku: 'PLTD-SND-M', color: 'Pasir Krem', size: 'M', quantity: 1, price: 580000, weight_gram: 420, subtotal: 580000 }]),
        subtotal: 580000, coupon_code: '', coupon_discount: 0, shipping_method: 'SiCepat REG', shipping_cost: 18000, grand_total: 598000,
        payment_proof_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80', status: 'Dikirim', shipping_zone: 'JABODETABEK', currency_code: 'IDR', exchange_rate: 1, utm_source: 'instagram',
        tracking_number: 'SICEPAT004192883', shipping_status: 'Dalam Pengiriman', shipped_at: '23:11:2026', shipping_notes: 'Paket sedang dalam perjalanan menuju hub Jakarta Selatan',
        customer_province: 'DKI Jakarta',
        customer_address_json: JSON.stringify({ country: 'Indonesia', province: 'DKI Jakarta', city: 'Jakarta Pusat', district: 'Menteng', postal_code: '10310', street_address: 'Jl. Teuku Umar No. 12', notes: '' })
      },
      {
        invoice_no: 'INV-202611-005',
        created_at: '2026-11-24 15:30:00',
        customer_id: 'CST-004',
        customer_name: 'Raka Mahendra',
        whatsapp_no: '6281330112233',
        items_json: JSON.stringify([{ product_id: 'PRD-006', name: 'Blazer Single-Breasted Terstruktur', name_en: 'Tailored Single-Breasted Blazer', variant_id: 'VAR-0024', sku: 'BLZR-NVY-M', color: 'Biru Dongker', size: 'M', quantity: 1, price: 980000, weight_gram: 780, subtotal: 980000 }]),
        subtotal: 980000, coupon_code: '', coupon_discount: 0, shipping_method: 'JNE Express REG', shipping_cost: 25000, grand_total: 1005000,
        payment_proof_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80', status: 'Selesai', shipping_zone: 'JAWA_TIMUR', currency_code: 'IDR', exchange_rate: 1, utm_source: 'linktree',
        tracking_number: 'JNE9912300412', shipping_status: 'Terkirim', shipped_at: '25:11:2026', shipping_notes: 'Diterima di Surabaya Pusat',
        customer_province: 'Jawa Timur',
        customer_address_json: JSON.stringify({ country: 'Indonesia', province: 'Jawa Timur', city: 'Kota Surabaya', district: 'Gubeng', postal_code: '60281', street_address: 'Jl. Dharmawangsa No. 45', notes: '' })
      },
      {
        invoice_no: 'INV-202611-006',
        created_at: '2026-11-25 10:45:00',
        customer_id: 'CST-005',
        customer_name: 'Ni Luh Putu Sari',
        whatsapp_no: '6281999887766',
        items_json: JSON.stringify([{ product_id: 'PRD-017', name: 'Sneakers Kanvas Low-Top Minimalis', name_en: 'Minimalist Low-Top Canvas Sneakers', variant_id: 'VAR-0065', sku: 'SNKR-WHT-41', color: 'Putih Bersih', size: '41', quantity: 1, price: 590000, weight_gram: 950, subtotal: 590000 }]),
        subtotal: 590000, coupon_code: '', coupon_discount: 0, shipping_method: 'SiCepat REG', shipping_cost: 35000, grand_total: 625000,
        payment_proof_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80', status: 'Selesai', shipping_zone: 'BALI_NTB_NTT', currency_code: 'IDR', exchange_rate: 1, utm_source: 'instagram',
        tracking_number: 'SICEPAT771200912', shipping_status: 'Terkirim', shipped_at: '26:11:2026', shipping_notes: 'Diterima oleh Ni Luh di Denpasar',
        customer_province: 'Bali',
        customer_address_json: JSON.stringify({ country: 'Indonesia', province: 'Bali', city: 'Kota Denpasar', district: 'Denpasar Selatan', postal_code: '80227', street_address: 'Jl. Danau Tamblingan No. 102', notes: '' })
      },
      {
        invoice_no: 'INV-202611-007',
        created_at: '2026-11-26 13:10:00',
        customer_id: 'CST-006',
        customer_name: 'M. Fadli Harahap',
        whatsapp_no: '6281166554433',
        items_json: JSON.stringify([{ product_id: 'PRD-010', name: 'Jaket Bomber Terracotta Atelier', name_en: 'Atelier Terracotta Bomber Jacket', variant_id: 'VAR-0037', sku: 'BMBR-TER-M', color: 'Terracotta', size: 'M', quantity: 1, price: 720000, weight_gram: 760, subtotal: 720000 }]),
        subtotal: 720000, coupon_code: '', coupon_discount: 0, shipping_method: 'J&T Express EZ', shipping_cost: 40000, grand_total: 760000,
        payment_proof_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80', status: 'Diproses', shipping_zone: 'SUMATERA', currency_code: 'IDR', exchange_rate: 1, utm_source: 'tiktok',
        tracking_number: '', shipping_status: 'Menunggu Pick-up', shipped_at: '', shipping_notes: 'Sedang dipacking di studio',
        customer_province: 'Sumatera Utara',
        customer_address_json: JSON.stringify({ country: 'Indonesia', province: 'Sumatera Utara', city: 'Kota Medan', district: 'Medan Baru', postal_code: '20153', street_address: 'Jl. Iskandar Muda No. 21', notes: '' })
      },
      {
        invoice_no: 'INV-202611-008',
        created_at: '2026-11-27 16:00:00',
        customer_id: 'CST-007',
        customer_name: 'Andi Tenri',
        whatsapp_no: '6281244556677',
        items_json: JSON.stringify([{ product_id: 'PRD-007', name: 'Celana Jeans Selvedge Potongan Lurus', name_en: 'Raw Selvedge Straight Cut Jeans', variant_id: 'VAR-0028', sku: 'SLVG-IND-M', color: 'Indigo Klasik', size: 'M', quantity: 1, price: 650000, weight_gram: 540, subtotal: 650000 }]),
        subtotal: 650000, coupon_code: '', coupon_discount: 0, shipping_method: 'JNE Express REG', shipping_cost: 55000, grand_total: 705000,
        payment_proof_url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80', status: 'Dikirim', shipping_zone: 'SULAWESI_MALUKU_PAPUA', currency_code: 'IDR', exchange_rate: 1, utm_source: 'direct',
        tracking_number: 'JNE7733110099', shipping_status: 'Dalam Pengiriman', shipped_at: '28:11:2026', shipping_notes: 'Transit menuju hub Makassar',
        customer_province: 'Sulawesi Selatan',
        customer_address_json: JSON.stringify({ country: 'Indonesia', province: 'Sulawesi Selatan', city: 'Kota Makassar', district: 'Panakkukang', postal_code: '90231', street_address: 'Jl. Boulevard Raya No. 7', notes: '' })
      }
    ];

    for (var o = 0; o < sampleOrders.length; o++) {
      var ord = sampleOrders[o];
      var ordIdx = existingOrders.indexOf(ord.invoice_no);
      if (ordIdx === -1) {
        ordersSheet.appendRow([
          ord.invoice_no, ord.created_at, ord.customer_id, ord.customer_name, ord.whatsapp_no,
          ord.items_json, ord.subtotal, ord.coupon_code, ord.coupon_discount, ord.shipping_method,
          ord.shipping_cost, ord.grand_total, ord.payment_proof_url, ord.status, ord.shipping_zone,
          ord.currency_code, ord.exchange_rate, ord.utm_source, ord.tracking_number || '',
          ord.shipping_status || 'Belum Dikirim', ord.shipped_at || '', ord.shipping_notes || '',
          ord.customer_province || '', ord.customer_address_json || '{}'
        ]);
        results.ordersAdded++;
      } else {
        var oRowNum = ordIdx + 2;
        var existingProv = ordersSheet.getRange(oRowNum, COL_ORDERS.PROVINCE + 1).getValue();
        var existingAddr = ordersSheet.getRange(oRowNum, COL_ORDERS.ADDRESS_JSON + 1).getValue();
        if (!existingProv && ord.customer_province) {
          ordersSheet.getRange(oRowNum, COL_ORDERS.PROVINCE + 1).setValue(ord.customer_province);
        }
        if (!existingAddr && ord.customer_address_json) {
          ordersSheet.getRange(oRowNum, COL_ORDERS.ADDRESS_JSON + 1).setValue(ord.customer_address_json);
        }
      }
    }
  }

  // G. Seed Sample Returns
  var returnsSheet = ss.getSheetByName(SHEET_NAMES.RETURNS);
  if (returnsSheet) {
    var existingReturns = getExistingColumnValues(returnsSheet, 0);
    if (existingReturns.indexOf('RTR-202611-001') === -1) {
      returnsSheet.appendRow([
        'RTR-202611-001', 'INV-202611-001', 'Dimas Pratama',
        'Ukuran M terlalu pas di dada, ingin mengajukan tukar ukuran ke L',
        'L', 'Diajukan', 'Menunggu konfirmasi barang retur tiba di gudang'
      ]);
      results.returnsAdded++;
    }
  }

  // H. Seed Audit Logs
  var auditSheet = ss.getSheetByName(SHEET_NAMES.AUDIT_LOGS);
  if (auditSheet && auditSheet.getLastRow() <= 1) {
    auditSheet.appendRow([
      now, 'Super Admin', 'SYSTEM',
      'Inisialisasi skema database 10 sheet dan pemuatan seed data berhasil'
    ]);
    results.auditLogsAdded++;
  }

  // I. Seed Conversion Funnel Events
  var eventSheet = ss.getSheetByName(SHEET_NAMES.EVENT_LOGS);
  if (eventSheet && eventSheet.getLastRow() <= 1) {
    var funnelEvents = [
      { name: 'product_view', payload: JSON.stringify({ product_id: 'PRD-001', session_id: 'SES-01', referrer: 'hero' }) },
      { name: 'product_view', payload: JSON.stringify({ product_id: 'PRD-005', session_id: 'SES-02', referrer: 'catalog' }) },
      { name: 'product_view', payload: JSON.stringify({ product_id: 'PRD-002', session_id: 'SES-03', referrer: 'bundle' }) },
      { name: 'add_to_cart', payload: JSON.stringify({ product_id: 'PRD-005', sku: 'HTEE-WHT-M', qty: 2, session_id: 'SES-02' }) },
      { name: 'wa_checkout', payload: JSON.stringify({ invoice_no: 'INV-202611-001', grand_total: 447000, session_id: 'SES-02' }) },
      { name: 'order_completed', payload: JSON.stringify({ invoice_no: 'INV-202611-001', status: 'Selesai', session_id: 'SES-02' }) }
    ];
    for (var ev = 0; ev < funnelEvents.length; ev++) {
      eventSheet.appendRow([now, funnelEvents[ev].name, funnelEvents[ev].payload]);
      results.eventLogsAdded++;
    }
  }

  SpreadsheetApp.flush();
  return results;
}

function getExistingColumnValues(sheet, colIndex) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];
  var data = sheet.getRange(2, colIndex + 1, lastRow - 1, 1).getDisplayValues();
  var values = [];
  for (var i = 0; i < data.length; i++) {
    values.push(data[i][0]);
  }
  return values;
}
