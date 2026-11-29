export const APPS_SCRIPT_CODE = `// ============================================================================
// GOOGLE APPS SCRIPT WEB APP - SAS PINTAR MAUPINTAR (KELAS 6 SD)
// Fitur: 1 Folder Utama -> 1 Spreadsheet per Mapel, Urut A-Z Nama Siswa, Anti-Duplikat ID Sesi
// Cara Deploy:
// 1. Buka https://script.google.com -> Proyek Baru -> Tempel kode ini
// 2. Klik Terapkan (Deploy) -> Deployment Baru -> Jenis: Aplikasi Web
// 3. Jalankan sebagai: Saya (Me) | Yang memiliki akses: Siapa saja (Anyone)
// 4. Salin URL Web App ke Environment Variable APPS_SCRIPT_URL di Vercel/Netlify
// ============================================================================

const MAIN_FOLDER_NAME = 'SAS Pintar - Kelas 6 MauPintar';
const HEADERS = [
  'ID Sesi',
  'Nama Siswa',
  'Kelas',
  'Mata Pelajaran',
  'Mode',
  'Nilai',
  'Benar',
  'Salah',
  'Total Soal',
  'Percobaan Ke',
  'Keterangan Kesiapan',
  'Jumlah Pelanggaran',
  'Catatan Kecurangan',
  'Waktu Submit',
];

function getOrCreateMainFolder_() {
  const folders = DriveApp.getFoldersByName(MAIN_FOLDER_NAME);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(MAIN_FOLDER_NAME);
}

function getOrCreateSubjectSpreadsheet_(folder, subjectName) {
  const fileName = 'Rekap Nilai - ' + subjectName + ' (Kelas 6)';
  const files = folder.getFilesByName(fileName);
  if (files.hasNext()) {
    return SpreadsheetApp.openById(files.next().getId());
  }
  const ss = SpreadsheetApp.create(fileName);
  const file = DriveApp.getFileById(ss.getId());
  folder.addFile(file);
  DriveApp.getRootFolder().removeFile(file);
  const sheet = ss.getSheets()[0];
  sheet.appendRow(HEADERS);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  sheet.setFrozenRows(1);
  return ss;
}

function formatCheatDetail_(sub) {
  const violations = Array.isArray(sub.violations) ? sub.violations : [];
  if (violations.length === 0) return 'Bersih / Jujur (0 pelanggaran)';
  return violations
    .map(function (v) {
      return '[' + (v.timestamp || '') + '] ' + (v.type || '') + ': ' + (v.detail || '');
    })
    .join(' | ');
}

function upsertAndSortSubmission_(sub) {
  const folder = getOrCreateMainFolder_();
  const subjectName = String(sub.subjectName || 'Umum').trim();
  const ss = getOrCreateSubjectSpreadsheet_(folder, subjectName);
  const sheet = ss.getSheets()[0];

  const lastRow = sheet.getLastRow();
  if (lastRow === 0) {
    sheet.appendRow(HEADERS);
  }

  const sessionId = String(sub.sessionId || '').trim();
  if (sessionId && sheet.getLastRow() > 1) {
    const existingIds = sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues();
    for (var i = 0; i < existingIds.length; i++) {
      if (String(existingIds[i][0]).trim() === sessionId) {
        return { duplicate: true, spreadsheetUrl: ss.getUrl(), folderUrl: folder.getUrl() };
      }
    }
  }

  const row = [
    sessionId,
    String(sub.studentName || ''),
    String(sub.grade || 'Kelas 6'),
    subjectName,
    sub.mode === 'quick' ? 'Latihan Cepat' : 'Simulasi Penuh',
    Number(sub.score || 0),
    Number(sub.correctCount || 0),
    Number(sub.wrongCount || 0),
    Number(sub.totalQuestions || 30),
    Number(sub.attemptNumber || 1),
    String(sub.readinessStatus || ''),
    Number(sub.cheatCount || 0),
    formatCheatDetail_(sub),
    String(sub.submittedAt || new Date().toISOString()),
  ];

  sheet.appendRow(row);

  // Urutkan otomatis A-Z berdasarkan Kolom B (Nama Siswa), lalu Kolom N (Waktu)
  if (sheet.getLastRow() > 2) {
    const dataRange = sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.length);
    dataRange.sort([
      { column: 2, ascending: true },
      { column: 14, ascending: true },
    ]);
  }

  return { duplicate: false, spreadsheetUrl: ss.getUrl(), folderUrl: folder.getUrl() };
}

function listAllSubmissions_() {
  const folder = getOrCreateMainFolder_();
  const files = folder.getFilesByType(MimeType.GOOGLE_SHEETS);
  const results = [];
  while (files.hasNext()) {
    const file = files.next();
    const ss = SpreadsheetApp.openById(file.getId());
    const sheet = ss.getSheets()[0];
    const values = sheet.getDataRange().getValues();
    for (var i = 1; i < values.length; i++) {
      const r = values[i];
      if (!r[0] || String(r[0]).indexOf('TEST-') === 0) continue;
      results.push({
        sessionId: String(r[0]),
        studentName: String(r[1]),
        grade: String(r[2] || 'Kelas 6'),
        subjectId: String(r[3] || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        subjectName: String(r[3]),
        mode: String(r[4]).indexOf('Cepat') >= 0 ? 'quick' : 'full',
        score: Number(r[5] || 0),
        correctCount: Number(r[6] || 0),
        wrongCount: Number(r[7] || 0),
        totalQuestions: Number(r[8] || 30),
        attemptNumber: Number(r[9] || 1),
        readinessStatus: String(r[10] || 'Harus Belajar Lagi'),
        cheatCount: Number(r[11] || 0),
        violations: [],
        durationSeconds: 0,
        submittedAt: String(r[13] || new Date().toISOString()),
        syncedToDrive: true,
      });
    }
  }
  return results;
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'ping';
  if (action === 'ping') {
    const folder = getOrCreateMainFolder_();
    return jsonOut_({
      ok: true,
      status: 'connected',
      folderName: MAIN_FOLDER_NAME,
      folderUrl: folder.getUrl(),
      timestamp: new Date().toISOString(),
    });
  }
  if (action === 'list') {
    return jsonOut_({
      ok: true,
      submissions: listAllSubmissions_(),
    });
  }
  return jsonOut_({ ok: false, message: 'Action tidak dikenal: ' + action });
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const action = body.action || 'submit';
    if (action === 'submit' && body.submission) {
      const result = upsertAndSortSubmission_(body.submission);
      return jsonOut_({
        ok: true,
        duplicate: result.duplicate,
        message: result.duplicate
          ? 'ID Sesi sudah ada (anti-duplikat).'
          : 'Berhasil disimpan & diurutkan A-Z di Drive.',
        spreadsheetUrl: result.spreadsheetUrl,
        folderUrl: result.folderUrl,
      });
    }
    return jsonOut_({ ok: false, message: 'Payload tidak valid.' });
  } catch (err) {
    return jsonOut_({ ok: false, message: String(err) });
  }
}
`;
