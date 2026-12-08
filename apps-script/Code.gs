/**
 * SmartUI demo feedback endpoint (Google Apps Script, bound to a Google Sheet).
 * Each visitor has one row: the first answer adds it, later answers from the same browser update it.
 * A "الملخص" (summary) sheet with live formulas is built by setupSummary().
 * Setup: see FEEDBACK_SETUP.md in the repository root.
 */

const SHEET_NAME = 'Responses';
const SUMMARY_NAME = 'الملخص';
const HEADERS = ['Time', 'Rating', 'Suggestions', 'Price shown ($)', 'Price fair', 'Why not fair', 'Suggested price ($)', 'Email', 'Notify consent', 'Solved problems', 'Language', 'Respondent', 'Updated'];
const COL = { respondent: 12, updated: 13 };
const LIMITS = { suggestions: 2000, why: 500, email: 254, respondent: 64 };
const MIN_SECONDS_BETWEEN_SENDS = 10;

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Honeypot: real visitors never fill this hidden field.
    if (data.website) return json({ ok: true });

    const error = check(data);
    if (error) return json({ ok: false, error: error });

    const id = clean(data.respondent, LIMITS.respondent);
    const cache = CacheService.getScriptCache();
    if (cache.get('r_' + id)) return json({ ok: false, error: 'too_fast' });

    const now = new Date();
    const values = [
      Number(data.rating),
      clean(data.suggestions, LIMITS.suggestions),
      Number(data.priceShown) || '',
      data.priceFair === 'yes' ? 'Yes' : 'No',
      clean(data.why, LIMITS.why),
      data.suggestedPrice === '' || data.suggestedPrice == null ? '' : Number(data.suggestedPrice),
      clean(data.email, LIMITS.email),
      data.consent ? 'Yes' : 'No',
      clean((data.solved || []).join(', '), 20),
      data.lang === 'ar' ? 'ar' : 'en'
    ];

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    let updated = false;
    try {
      const sh = responsesSheet();
      const row = findRow(sh, id);
      if (row) {
        // Same visitor again: replace their answers, keep the first time.
        sh.getRange(row, 2, 1, values.length).setValues([values]);
        sh.getRange(row, COL.updated).setValue(now);
        updated = true;
      } else {
        sh.appendRow([now].concat(values, [id, now]));
      }
    } finally {
      lock.releaseLock();
    }

    cache.put('r_' + id, '1', MIN_SECONDS_BETWEEN_SENDS);
    return json({ ok: true, updated: updated });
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
  if (!d.respondent) return 'respondent';
  return '';
}

/** Trims, limits length, and stops text from being read as a spreadsheet formula. */
function clean(value, max) {
  let s = String(value == null ? '' : value).trim().slice(0, max);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function findRow(sh, id) {
  const last = sh.getLastRow();
  if (last < 2 || !id) return 0;
  const cell = sh.getRange(2, COL.respondent, last - 1, 1).createTextFinder(id).matchEntireCell(true).findNext();
  return cell ? cell.getRow() : 0;
}

function responsesSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sh = book.getSheetByName(SHEET_NAME);
  if (!sh) sh = book.insertSheet(SHEET_NAME);
  const head = sh.getLastRow() === 0 ? [] : sh.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  if (head.join('|') !== HEADERS.join('|')) {
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ---------------------------------------------------------------------------------------------
// Summary sheet (Arabic). Formulas update by themselves with every new or edited response.

function onOpen() {
  SpreadsheetApp.getUi().createMenu('SmartUI').addItem('Rebuild summary', 'setupSummary').addToUi();
}

function setupSummary() {
  responsesSheet(); // make sure the responses sheet and its headers exist
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sh = book.getSheetByName(SUMMARY_NAME);
  if (!sh) sh = book.insertSheet(SUMMARY_NAME, 0);
  sh.getCharts().forEach(c => sh.removeChart(c));
  sh.clear();
  sh.setRightToLeft(true);

  const R = n => `Responses!${n}2:${n}`; // a whole response column, without the header
  const prices = `FILTER(${R('G')},${R('G')}<>"")`;
  const rows = [
    ['ملخص آراء SmartUI', ''],
    ['', ''],
    ['أرقام عامة', ''],
    ['عدد الردود', `=COUNTA(${R('A')})`],
    ['آخر رد أو تعديل', `=IF(B4=0,"",MAX(${R('A')},${R('M')}))`],
    ['', ''],
    ['التقييم', ''],
    ['متوسط التقييم (من 5)', `=IFERROR(ROUND(AVERAGE(${R('B')}),2),"")`],
    ['النجوم', 'العدد', 'النسبة'],
    ['5 نجوم', `=COUNTIF(${R('B')},5)`, '=IFERROR(B10/$B$4,0)'],
    ['4 نجوم', `=COUNTIF(${R('B')},4)`, '=IFERROR(B11/$B$4,0)'],
    ['3 نجوم', `=COUNTIF(${R('B')},3)`, '=IFERROR(B12/$B$4,0)'],
    ['نجمتين', `=COUNTIF(${R('B')},2)`, '=IFERROR(B13/$B$4,0)'],
    ['نجمة واحدة', `=COUNTIF(${R('B')},1)`, '=IFERROR(B14/$B$4,0)'],
    ['', ''],
    ['السعر', ''],
    ['السعر المعروض ($)', `=IFERROR(MAX(${R('D')}),"")`],
    ['قالوا مناسب', `=COUNTIF(${R('E')},"Yes")`, '=IFERROR(B18/$B$4,0)'],
    ['قالوا مش مناسب', `=COUNTIF(${R('E')},"No")`, '=IFERROR(B19/$B$4,0)'],
    ['متوسط السعر المقترح ($)', `=IFERROR(ROUND(AVERAGE(${prices}),2),"")`],
    ['الوسيط ($)', `=IFERROR(MEDIAN(${prices}),"")`],
    ['أقل سعر مقترح ($)', `=IFERROR(MIN(${prices}),"")`],
    ['أعلى سعر مقترح ($)', `=IFERROR(MAX(${prices}),"")`],
    ['', ''],
    ['حل المشاكل', ''],
    ['حلّوا المشكلة A', `=COUNTIF(${R('J')},"*A*")`],
    ['حلّوا المشكلة B', `=COUNTIF(${R('J')},"*B*")`],
    ['حلّوا الاتنين', `=COUNTIF(${R('J')},"A, B")`],
    ['محلّوش ولا مشكلة', `=B4-COUNTIF(${R('J')},"?*")`],
    ['', ''],
    ['الإيميلات', ''],
    ['وافقوا على إيميل الإطلاق', `=COUNTIF(${R('I')},"Yes")`]
  ];
  rows.forEach((r, i) => sh.getRange(i + 1, 1, 1, r.length).setValues([r]));

  // Lists on the side, newest first.
  sh.getRange('E1').setValue('كل المقترحات (الأحدث أولاً)');
  sh.getRange('E2:G2').setValues([['التاريخ', 'التقييم', 'المقترح']]);
  sh.getRange('E3').setFormula(`=IFERROR(SORT(FILTER({${R('M')},${R('B')},${R('C')}},${R('C')}<>""),1,FALSE),"لا يوجد")`);

  sh.getRange('I1').setValue('ليه السعر مش مناسب');
  sh.getRange('I2:J2').setValues([['السبب', 'السعر المقترح ($)']]);
  sh.getRange('I3').setFormula(`=IFERROR(FILTER({${R('F')},${R('G')}},${R('E')}="No"),"لا يوجد")`);

  sh.getRange('L1').setValue('إيميلات الإطلاق');
  sh.getRange('L3').setFormula(`=IFERROR(FILTER(${R('H')},${R('I')}="Yes"),"لا يوجد")`);

  // Formatting
  sh.getRange('A1').setFontSize(16).setFontWeight('bold');
  ['A3', 'A7', 'A16', 'A25', 'A31', 'E1', 'I1', 'L1'].forEach(a => sh.getRange(a).setFontWeight('bold').setFontColor('#1a73e8'));
  ['A9:C9', 'E2:G2', 'I2:J2'].forEach(a => sh.getRange(a).setFontWeight('bold').setBackground('#f1f3f4'));
  sh.getRange('C10:C14').setNumberFormat('0%');
  sh.getRange('C18:C19').setNumberFormat('0%');
  sh.getRange('B5').setNumberFormat('yyyy-mm-dd hh:mm');
  sh.getRange('E3:E').setNumberFormat('yyyy-mm-dd hh:mm');
  sh.getRange('G3:G').setWrap(true);
  sh.getRange('I3:I').setWrap(true);
  sh.setColumnWidth(1, 190); sh.setColumnWidths(2, 2, 80); sh.setColumnWidth(4, 30);
  sh.setColumnWidth(5, 130); sh.setColumnWidth(6, 60); sh.setColumnWidth(7, 320);
  sh.setColumnWidth(8, 30); sh.setColumnWidth(9, 260); sh.setColumnWidth(10, 110);
  sh.setColumnWidth(11, 30); sh.setColumnWidth(12, 220);

  // Rating chart
  const chart = sh.newChart()
    .setChartType(Charts.ChartType.COLUMN)
    .addRange(sh.getRange('A9:B14'))
    .setNumHeaders(1)
    .setOption('title', 'توزيع التقييمات')
    .setOption('legend', { position: 'none' })
    .setPosition(34, 1, 0, 0)
    .build();
  sh.insertChart(chart);

  book.setActiveSheet(sh);
}
