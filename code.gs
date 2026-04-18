const SHEET_CONFIG = {
  spreadsheetId: '', // optional: leave blank to use the bound spreadsheet
  sheets: {
    clearance: 'Clearance',
    yearbook: 'Yearbook',
    pictureFrames: 'Picture Frames',
    alumni: 'Alumni Directory'
  },
  headers: {
    clearance: ['ID', 'Lastname', 'Firstname', 'Middlename', 'Batch', 'Signed Date', 'Created At', 'Updated At'],
    yearbook: ['ID', 'Lastname', 'Firstname', 'Middlename', 'Batch', 'Documentation File', 'Documentation Source', 'Documentation Path', 'Documentation Drive Link', 'Claimed Date', 'Created At', 'Updated At'],
    pictureFrames: ['ID', 'Lastname', 'Firstname', 'Middlename', 'Batch', 'Documentation File', 'Documentation Source', 'Documentation Path', 'Documentation Drive Link', 'Claimed Date', 'Created At', 'Updated At'],
    alumni: ['ID', 'Lastname', 'Firstname', 'Middlename', 'Gender', 'Birthday', 'Address', 'Email', 'Contact', 'Postion', 'Work', 'Location', 'Year Graduated', 'Campus/College', 'Course', 'Major', 'Sem Graduated', 'Created At', 'Updated At']
  },
  dateColumns: {
    clearance: [6],
    yearbook: [10],
    pictureFrames: [10],
    alumni: [6]
  }
};

function doGet(e) {
  return withJsonResponse_(function() {
    ensureAllSheets_();
    var action = getParam_(e, 'action', 'bootstrap');

    if (action === 'bootstrap') {
      return {
        success: true,
        clearance: getRecords_('clearance'),
        yearbook: getRecords_('yearbook'),
        pictureFrames: getRecords_('pictureFrames'),
        alumni: getRecords_('alumni'),
        loadedAt: new Date().toISOString()
      };
    }

    if (action === 'list') {
      var view = getParam_(e, 'view', '');
      assertView_(view);
      return {
        success: true,
        rows: getRecords_(view),
        loadedAt: new Date().toISOString()
      };
    }

    if (action === 'ping') {
      return {
        success: true,
        message: 'Apps Script service is running.',
        loadedAt: new Date().toISOString()
      };
    }

    throw new Error('Unsupported action: ' + action);
  });
}

function doPost(e) {
  return withJsonResponse_(function() {
    ensureAllSheets_();
    var body = parseJsonBody_(e);
    var action = body.action || '';

    if (action === 'saveRecord') {
      var view = body.view || '';
      assertView_(view);
      var saved = saveRecord_(view, body.record || {});
      return {
        success: true,
        record: saved,
        loadedAt: new Date().toISOString()
      };
    }

    if (action === 'deleteRecord') {
      var deleteView = body.view || '';
      assertView_(deleteView);
      deleteRecord_(deleteView, body.id);
      return {
        success: true,
        loadedAt: new Date().toISOString()
      };
    }

    throw new Error('Unsupported action: ' + action);
  });
}

function withJsonResponse_(workFn) {
  try {
    var result = workFn();
    return jsonOutput_(result);
  } catch (error) {
    return jsonOutput_({
      success: false,
      message: error && error.message ? error.message : String(error),
      stack: error && error.stack ? error.stack : ''
    });
  }
}

function parseJsonBody_(e) {
  if (!e || !e.postData || !e.postData.contents) return {};
  return JSON.parse(e.postData.contents || '{}');
}

function getParam_(e, key, fallback) {
  return e && e.parameter && e.parameter[key] ? e.parameter[key] : fallback;
}

function assertView_(view) {
  if (!SHEET_CONFIG.sheets[view]) {
    throw new Error('Unknown view: ' + view);
  }
}

function ensureAllSheets_() {
  Object.keys(SHEET_CONFIG.sheets).forEach(function(view) {
    ensureSheet_(view);
  });
}

function ensureSheet_(view) {
  assertView_(view);
  var spreadsheet = getSpreadsheet_();
  var sheetName = SHEET_CONFIG.sheets[view];
  var headers = SHEET_CONFIG.headers[view];
  var sheet = spreadsheet.getSheetByName(sheetName);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  }

  if (sheet.getMaxColumns() < headers.length) {
    sheet.insertColumnsAfter(sheet.getMaxColumns(), headers.length - sheet.getMaxColumns());
  }

  var currentHeaders = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  var hasAnyHeader = currentHeaders.some(function(value) {
    return normalizeString_(value) !== '';
  });

  if (!hasAnyHeader || headersDoNotMatch_(headers, currentHeaders)) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }

  sheet.setFrozenRows(1);
  formatSheet_(view, sheet);
  return sheet;
}

function headersDoNotMatch_(expectedHeaders, actualHeaders) {
  for (var i = 0; i < expectedHeaders.length; i += 1) {
    if (normalizeString_(expectedHeaders[i]) !== normalizeString_(actualHeaders[i])) {
      return true;
    }
  }
  return false;
}

function formatSheet_(view, sheet) {
  var headers = SHEET_CONFIG.headers[view];
  var dateColumns = SHEET_CONFIG.dateColumns[view] || [];

  sheet.getRange(1, 1, 1, headers.length)
    .setFontWeight('bold')
    .setBackground('#dff0e7');

  dateColumns.forEach(function(colIndex) {
    sheet.getRange(2, colIndex, Math.max(sheet.getMaxRows() - 1, 1), 1).setNumberFormat('yyyy-mm-dd');
  });
}

function getRecords_(view) {
  var sheet = ensureSheet_(view);
  var headers = SHEET_CONFIG.headers[view];
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];

  var values = sheet.getRange(2, 1, lastRow - 1, headers.length).getValues();
  var rows = values.map(function(rowValues) {
    return mapRowToRecord_(view, rowValues);
  });

  rows.sort(compareNameRecords_);
  return rows;
}

function saveRecord_(view, incomingRecord) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    var sheet = ensureSheet_(view);
    var headers = SHEET_CONFIG.headers[view];
    var record = normalizeIncomingRecord_(view, incomingRecord || {});
    var rowValues = mapRecordToRow_(view, record);
    var id = record.id;
    var lastRow = sheet.getLastRow();
    var idValues = lastRow > 1 ? sheet.getRange(2, 1, lastRow - 1, 1).getValues().flat() : [];
    var existingIndex = idValues.findIndex(function(value) {
      return String(value) === String(id);
    });

    if (existingIndex >= 0) {
      sheet.getRange(existingIndex + 2, 1, 1, headers.length).setValues([rowValues]);
    } else {
      sheet.getRange(lastRow + 1, 1, 1, headers.length).setValues([rowValues]);
    }

    return record;
  } finally {
    lock.releaseLock();
  }
}

function deleteRecord_(view, id) {
  if (!id) throw new Error('Record ID is required for delete.');

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    var sheet = ensureSheet_(view);
    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) return;

    var idValues = sheet.getRange(2, 1, lastRow - 1, 1).getValues().flat();
    var rowIndex = idValues.findIndex(function(value) {
      return String(value) === String(id);
    });

    if (rowIndex >= 0) {
      sheet.deleteRow(rowIndex + 2);
    }
  } finally {
    lock.releaseLock();
  }
}

function normalizeIncomingRecord_(view, incomingRecord) {
  var now = new Date().toISOString();
  var record = {
    id: incomingRecord.id || Utilities.getUuid(),
    createdAt: incomingRecord.createdAt || now,
    updatedAt: now
  };

  if (view === 'clearance') {
    record.lastname = normalizeName_(incomingRecord.lastname);
    record.firstname = normalizeName_(incomingRecord.firstname);
    record.middlename = normalizeName_(incomingRecord.middlename);
    record.batch = normalizeString_(incomingRecord.batch);
    record.signedDate = normalizeDateValue_(incomingRecord.signedDate);
    assertRequired_(record.firstname, 'Firstname is required.');
    assertRequired_(record.lastname, 'Lastname is required.');
    assertRequired_(record.batch, 'Batch is required.');
    assertRequired_(record.signedDate, 'Signed Date is required.');
    return record;
  }

  if (view === 'yearbook' || view === 'pictureFrames') {
    record.lastname = normalizeName_(incomingRecord.lastname);
    record.firstname = normalizeName_(incomingRecord.firstname);
    record.middlename = normalizeName_(incomingRecord.middlename);
    record.batch = normalizeString_(incomingRecord.batch);
    record.documentationFileName = normalizeString_(incomingRecord.documentationFileName);
    record.documentationSource = normalizeString_(incomingRecord.documentationSource);
    record.documentationPath = normalizeString_(incomingRecord.documentationPath);
    record.documentationDriveLink = normalizeString_(incomingRecord.documentationDriveLink);
    record.claimedDate = normalizeDateValue_(incomingRecord.claimedDate);
    assertRequired_(record.firstname, 'Firstname is required.');
    assertRequired_(record.lastname, 'Lastname is required.');
    assertRequired_(record.batch, 'Batch is required.');
    assertRequired_(record.claimedDate, 'Claimed Date is required.');
    return record;
  }

  if (view === 'alumni') {
    record.lastname = normalizeName_(incomingRecord.lastname);
    record.firstname = normalizeName_(incomingRecord.firstname);
    record.middlename = normalizeName_(incomingRecord.middlename);
    record.gender = normalizeString_(incomingRecord.gender);
    record.birthday = normalizeDateValue_(incomingRecord.birthday);
    record.address = normalizeString_(incomingRecord.address);
    record.email = normalizeString_(incomingRecord.email).toLowerCase();
    record.contact = normalizeContact_(incomingRecord.contact);
    record.postion = normalizeString_(incomingRecord.postion);
    record.work = normalizeString_(incomingRecord.work);
    record.location = normalizeString_(incomingRecord.location);
    record.yearGraduated = normalizeString_(incomingRecord.yearGraduated);
    record.campusCollege = normalizeString_(incomingRecord.campusCollege);
    record.course = normalizeString_(incomingRecord.course);
    record.major = normalizeString_(incomingRecord.major);
    record.semGraduated = normalizeString_(incomingRecord.semGraduated);
    assertRequired_(record.firstname, 'Firstname is required.');
    assertRequired_(record.lastname, 'Lastname is required.');
    if (record.contact && !/^\d{11}$/.test(record.contact)) {
      throw new Error('Contact number must be exactly 11 digits.');
    }
    if (record.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email)) {
      throw new Error('Please enter a valid email address.');
    }
    return record;
  }

  throw new Error('Unknown view: ' + view);
}

function assertRequired_(value, message) {
  if (!normalizeString_(value)) {
    throw new Error(message);
  }
}

function mapRecordToRow_(view, record) {
  if (view === 'clearance') {
    return [
      record.id,
      record.lastname,
      record.firstname,
      record.middlename,
      record.batch,
      record.signedDate,
      record.createdAt,
      record.updatedAt
    ];
  }

  if (view === 'yearbook' || view === 'pictureFrames') {
    return [
      record.id,
      record.lastname,
      record.firstname,
      record.middlename,
      record.batch,
      record.documentationFileName,
      record.documentationSource,
      record.documentationPath,
      record.documentationDriveLink,
      record.claimedDate,
      record.createdAt,
      record.updatedAt
    ];
  }

  if (view === 'alumni') {
    return [
      record.id,
      record.lastname,
      record.firstname,
      record.middlename,
      record.gender,
      record.birthday,
      record.address,
      record.email,
      record.contact,
      record.postion,
      record.work,
      record.location,
      record.yearGraduated,
      record.campusCollege,
      record.course,
      record.major,
      record.semGraduated,
      record.createdAt,
      record.updatedAt
    ];
  }

  throw new Error('Unknown view: ' + view);
}

function mapRowToRecord_(view, row) {
  if (view === 'clearance') {
    return {
      id: normalizeString_(row[0]),
      lastname: normalizeString_(row[1]),
      firstname: normalizeString_(row[2]),
      middlename: normalizeString_(row[3]),
      batch: normalizeString_(row[4]),
      signedDate: valueToJsonDate_(row[5]),
      createdAt: valueToJsonDateTime_(row[6]),
      updatedAt: valueToJsonDateTime_(row[7])
    };
  }

  if (view === 'yearbook' || view === 'pictureFrames') {
    return {
      id: normalizeString_(row[0]),
      lastname: normalizeString_(row[1]),
      firstname: normalizeString_(row[2]),
      middlename: normalizeString_(row[3]),
      batch: normalizeString_(row[4]),
      documentationFileName: normalizeString_(row[5]),
      documentationSource: normalizeString_(row[6]),
      documentationPath: normalizeString_(row[7]),
      documentationDriveLink: normalizeString_(row[8]),
      claimedDate: valueToJsonDate_(row[9]),
      createdAt: valueToJsonDateTime_(row[10]),
      updatedAt: valueToJsonDateTime_(row[11])
    };
  }

  if (view === 'alumni') {
    return {
      id: normalizeString_(row[0]),
      lastname: normalizeString_(row[1]),
      firstname: normalizeString_(row[2]),
      middlename: normalizeString_(row[3]),
      gender: normalizeString_(row[4]),
      birthday: valueToJsonDate_(row[5]),
      address: normalizeString_(row[6]),
      email: normalizeString_(row[7]),
      contact: normalizeString_(row[8]),
      postion: normalizeString_(row[9]),
      work: normalizeString_(row[10]),
      location: normalizeString_(row[11]),
      yearGraduated: normalizeString_(row[12]),
      campusCollege: normalizeString_(row[13]),
      course: normalizeString_(row[14]),
      major: normalizeString_(row[15]),
      semGraduated: normalizeString_(row[16]),
      createdAt: valueToJsonDateTime_(row[17]),
      updatedAt: valueToJsonDateTime_(row[18])
    };
  }

  throw new Error('Unknown view: ' + view);
}

function compareNameRecords_(a, b) {
  var byLast = String(a.lastname || '').localeCompare(String(b.lastname || ''), undefined, { sensitivity: 'base', numeric: true });
  if (byLast !== 0) return byLast;
  var byFirst = String(a.firstname || '').localeCompare(String(b.firstname || ''), undefined, { sensitivity: 'base', numeric: true });
  if (byFirst !== 0) return byFirst;
  return String(a.middlename || '').localeCompare(String(b.middlename || ''), undefined, { sensitivity: 'base', numeric: true });
}

function normalizeName_(value) {
  return normalizeString_(value)
    .split(/\s+/)
    .filter(function(part) { return part; })
    .map(function(part) {
      if (part.indexOf('.') !== -1) return part.toUpperCase();
      return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
    })
    .join(' ');
}

function normalizeContact_(value) {
  return normalizeString_(value).replace(/\D/g, '');
}

function normalizeString_(value) {
  return String(value == null ? '' : value).trim();
}

function normalizeDateValue_(value) {
  if (!value) return '';
  if (Object.prototype.toString.call(value) === '[object Date]' && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  }

  var text = normalizeString_(value);
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;

  var parsed = new Date(text);
  if (!isNaN(parsed.getTime())) {
    return Utilities.formatDate(parsed, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  }

  return text;
}

function valueToJsonDate_(value) {
  if (!value) return '';
  if (Object.prototype.toString.call(value) === '[object Date]' && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  }
  return normalizeDateValue_(value);
}

function valueToJsonDateTime_(value) {
  if (!value) return '';
  if (Object.prototype.toString.call(value) === '[object Date]' && !isNaN(value.getTime())) {
    return value.toISOString();
  }
  var text = normalizeString_(value);
  var parsed = new Date(text);
  return isNaN(parsed.getTime()) ? text : parsed.toISOString();
}

function getSpreadsheet_() {
  return SHEET_CONFIG.spreadsheetId
    ? SpreadsheetApp.openById(SHEET_CONFIG.spreadsheetId)
    : SpreadsheetApp.getActiveSpreadsheet();
}

function jsonOutput_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
