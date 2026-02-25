/**
 * BrickLink Spreadsheet Foundation (Task 1)
 *
 * Reads LEGO set numbers from a Google Sheet column and exports them
 * to a JSON file in Google Drive so they can be used by the next steps
 * (BrickLink lookup + writeback).
 */

const DEFAULT_CONFIG = {
  sheetName: 'Sheet1',
  setNumberColumn: 'A',
  firstDataRow: 2,
  outputFilePrefix: 'bricklink-set-numbers',
};

/**
 * Adds a simple menu for beginner-friendly usage.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('BrickLink Tools')
    .addItem('Export set numbers (JSON)', 'exportSetNumbersToDrive')
    .addToUi();
}

/**
 * Main function to export set numbers from the configured column.
 *
 * @returns {{fileName: string, fileId: string, count: number}}
 */
function exportSetNumbersToDrive() {
  const setNumbers = readSetNumbers(DEFAULT_CONFIG);

  if (setNumbers.length === 0) {
    SpreadsheetApp.getUi().alert(
      'No set numbers were found. Check the configured sheet name/column and try again.'
    );
    return { fileName: '', fileId: '', count: 0 };
  }

  const payload = {
    exportedAt: new Date().toISOString(),
    spreadsheetId: SpreadsheetApp.getActiveSpreadsheet().getId(),
    sheetName: DEFAULT_CONFIG.sheetName,
    totalSetNumbers: setNumbers.length,
    setNumbers,
  };

  const fileName = `${DEFAULT_CONFIG.outputFilePrefix}-${formatDateForFileName_(new Date())}.json`;
  const file = DriveApp.createFile(
    fileName,
    JSON.stringify(payload, null, 2),
    MimeType.PLAIN_TEXT
  );

  SpreadsheetApp.getUi().alert(
    `Export complete. ${setNumbers.length} set numbers written to file: ${file.getName()}`
  );

  return {
    fileName: file.getName(),
    fileId: file.getId(),
    count: setNumbers.length,
  };
}

/**
 * Reads set numbers from a sheet and returns a cleaned list.
 *
 * @param {{sheetName: string, setNumberColumn: string, firstDataRow: number}} config
 * @returns {string[]}
 */
function readSetNumbers(config) {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = spreadsheet.getSheetByName(config.sheetName);

  if (!sheet) {
    throw new Error(`Sheet "${config.sheetName}" was not found.`);
  }

  const lastRow = sheet.getLastRow();
  if (lastRow < config.firstDataRow) {
    return [];
  }

  const range = sheet.getRange(
    `${config.setNumberColumn}${config.firstDataRow}:${config.setNumberColumn}${lastRow}`
  );

  const values = range.getValues();
  const normalized = values
    .map((row) => String(row[0]).trim())
    .filter((value) => value.length > 0)
    .filter((value) => /^[0-9]+(-[0-9]+)?$/.test(value));

  return dedupe_(normalized);
}

/**
 * Removes duplicate strings while preserving original order.
 *
 * @param {string[]} items
 * @returns {string[]}
 */
function dedupe_(items) {
  const seen = new Set();
  const result = [];

  items.forEach((item) => {
    if (!seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  });

  return result;
}

/**
 * Date formatting helper for output filenames.
 *
 * @param {Date} date
 * @returns {string}
 */
function formatDateForFileName_(date) {
  return Utilities.formatDate(date, Session.getScriptTimeZone(), 'yyyyMMdd-HHmmss');
}
