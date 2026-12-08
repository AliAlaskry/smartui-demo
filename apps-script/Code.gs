/**
 * SmartUI demo feedback endpoint (Google Apps Script, bound to a Google Sheet).
 * Receives one JSON response per visitor from the demo page and appends it as a row.
 * Setup: see FEEDBACK_SETUP.md in the repository root.
 */

const SHEET_NAME = 'Responses';
const HEADERS = ['Time', 'Rating', 'Suggestions', 'Price shown ($)', 'Price fair', 'Why not fair', 'Suggested price ($)', 'Email', 'Notify consent', 'Solved problems', 'Language', 'Session'];
const LIMITS = { suggestions: 2000, why: 500, email: 254, session: 64 };

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Honeypot: real visitors never fill this hidden field.
    if (data.website) return json({ ok: true });

    const error = check(data);
    if (error) return json({ ok: false, error: error });

    // One response per browser session (6 hours).
    const cache = CacheService.getScriptCache();
    const key = 's_' + clean(data.session, LIMITS.session);
    if (cache.get(key)) return json({ ok: false, error: 'duplicate' });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sheet().appendRow([
        new Date(),
        Number(data.rating),
        clean(data.suggestions, LIMITS.suggestions),
        Number(data.priceShown) || '',
        data.priceFair === 'yes' ? 'Yes' : 'No',
        clean(data.why, LIMITS.why),
        data.suggestedPrice === '' || data.suggestedPrice == null ? '' : Number(data.suggestedPrice),
        clean(data.email, LIMITS.email),
        data.consent ? 'Yes' : 'No',
        clean((data.solved || []).join(', '), 20),
        data.lang === 'ar' ? 'ar' : 'en',
        clean(data.session, LIMITS.session)
      ]);
    } finally {
      lock.releaseLock();
    }

    cache.put(key, '1', 21600);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: 'server' });
  }
}

/** Lets you open the web-app URL in a browser to check that it is deployed. */
function doGet() {
  return json({ ok: true, service: 'SmartUI demo feedback' });
}

function check(d) {
  const rating = Number(d.rating);
  if (!(rating >= 1 && rating <= 5 && Math.floor(rating) === rating)) return 'rating';
  if (d.priceFair !== 'yes' && d.priceFair !== 'no') return 'priceFair';
  if (d.suggestedPrice !== '' && d.suggestedPrice != null) {
    const p = Number(d.suggestedPrice);
    if (!(p >= 0 && p <= 10000)) return 'suggestedPrice';
  }
  if (d.email) {
    if (String(d.email).length > LIMITS.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.email))) return 'email';
    if (!d.consent) return 'consent';
  }
  if (!d.session) return 'session';
  return '';
}

/** Trims, limits length, and stops text from being read as a spreadsheet formula. */
function clean(value, max) {
  let s = String(value == null ? '' : value).trim().slice(0, max);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function sheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sh = book.getSheetByName(SHEET_NAME);
  if (!sh) sh = book.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
