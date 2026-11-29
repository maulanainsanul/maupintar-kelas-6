import crypto from 'node:crypto';
import net from 'node:net';
import type { ExamSubmission } from '../src/types';

const DRIVE_TIMEOUT_MS = 20_000; // >= 18s timeout aman untuk Apps Script & Drive API

interface ServiceAccountCreds {
  client_email: string;
  private_key: string;
  token_uri?: string;
}

const ALLOWED_APPS_SCRIPT_HOSTS = new Set([
  'script.google.com',
  'script.googleusercontent.com',
]);

export function validatePublicAppsScriptUrl(rawUrl: string | undefined): {
  valid: boolean;
  url?: URL;
  reason?: string;
} {
  if (!rawUrl || !rawUrl.trim()) {
    return { valid: false, reason: 'APPS_SCRIPT_URL belum diatur.' };
  }
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return { valid: false, reason: 'Format APPS_SCRIPT_URL tidak valid.' };
  }
  if (parsed.protocol !== 'https:') {
    return { valid: false, reason: 'APPS_SCRIPT_URL wajib menggunakan HTTPS.' };
  }
  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host === '169.254.169.254' ||
    net.isIP(host) !== 0
  ) {
    return { valid: false, reason: 'Host privat/loopback tidak diizinkan.' };
  }
  if (!ALLOWED_APPS_SCRIPT_HOSTS.has(host)) {
    return {
      valid: false,
      reason: 'Domain harus berupa script.google.com atau script.googleusercontent.com.',
    };
  }
  return { valid: true, url: parsed };
}

export function parseServiceAccountJson(raw: string | undefined): ServiceAccountCreds | null {
  if (!raw || !raw.trim()) return null;
  try {
    const parsed = JSON.parse(raw.trim()) as Partial<ServiceAccountCreds>;
    if (
      typeof parsed.client_email === 'string' &&
      parsed.client_email.includes('@') &&
      typeof parsed.private_key === 'string' &&
      parsed.private_key.includes('BEGIN')
    ) {
      return {
        client_email: parsed.client_email,
        private_key: parsed.private_key.replace(/\\n/g, '\n'),
        token_uri: parsed.token_uri || 'https://oauth2.googleapis.com/token',
      };
    }
    return null;
  } catch {
    return null;
  }
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = DRIVE_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

async function getServiceAccountAccessToken(creds: ServiceAccountCreds): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64UrlEncode(
    JSON.stringify({
      iss: creds.client_email,
      scope:
        'https://www.googleapis.com/auth/drive https://www.googleapis.com/auth/spreadsheets',
      aud: creds.token_uri || 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })
  );
  const signingInput = `${header}.${claim}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signingInput);
  const signature = base64UrlEncode(signer.sign(creds.private_key));
  const jwt = `${signingInput}.${signature}`;

  const tokenRes = await fetchWithTimeout(
    creds.token_uri || 'https://oauth2.googleapis.com/token',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: jwt,
      }).toString(),
    }
  );

  const tokenJson = (await tokenRes.json()) as { access_token?: string; error?: string };
  if (!tokenRes.ok || !tokenJson.access_token) {
    throw new Error(tokenJson.error || 'Gagal mendapatkan token Service Account Google.');
  }
  return tokenJson.access_token;
}

const SHEET_HEADERS = [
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

function submissionToRow(sub: ExamSubmission): string[] {
  const cheatDetail =
    sub.violations.length === 0
      ? 'Bersih / Jujur (0 pelanggaran)'
      : sub.violations
          .map(
            (v) =>
              `[${new Date(v.timestamp).toLocaleTimeString('id-ID')}] ${v.type}: ${v.detail}`
          )
          .join(' | ');
  return [
    sub.sessionId,
    sub.studentName,
    sub.grade,
    sub.subjectName,
    sub.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat',
    String(sub.score),
    String(sub.correctCount),
    String(sub.wrongCount),
    String(sub.totalQuestions),
    String(sub.attemptNumber),
    sub.readinessStatus,
    String(sub.cheatCount),
    cheatDetail,
    sub.submittedAt,
  ];
}

async function findOrCreateSubjectSpreadsheetSA(
  token: string,
  folderId: string,
  subjectName: string
): Promise<string> {
  const title = `Rekap Nilai - ${subjectName} (Kelas 6)`;
  const q = `name = '${title.replace(/'/g, "\\'")}' and '${folderId.replace(/'/g, "\\'")}' in parents and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false`;
  const searchRes = await fetchWithTimeout(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)&supportsAllDrives=true&includeItemsFromAllDrives=true`,
    {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  const searchJson = (await searchRes.json()) as { files?: Array<{ id: string; name: string }> };
  if (searchRes.ok && searchJson.files && searchJson.files.length > 0) {
    return searchJson.files[0].id;
  }

  const createRes = await fetchWithTimeout(
    'https://www.googleapis.com/drive/v3/files?fields=id&supportsAllDrives=true',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: title,
        mimeType: 'application/vnd.google-apps.spreadsheet',
        parents: [folderId],
      }),
    }
  );
  const createJson = (await createRes.json()) as { id?: string; error?: { message?: string } };
  if (!createRes.ok || !createJson.id) {
    throw new Error(createJson.error?.message || 'Gagal membuat Spreadsheet mapel di Drive.');
  }
  return createJson.id;
}

async function syncSubmissionViaServiceAccount(
  sub: ExamSubmission,
  creds: ServiceAccountCreds,
  folderId: string
): Promise<{ ok: boolean; message: string }> {
  const token = await getServiceAccountAccessToken(creds);
  const spreadsheetId = await findOrCreateSubjectSpreadsheetSA(
    token,
    folderId,
    sub.subjectName
  );

  // Get first sheet name dynamically
  const metaRes = await fetchWithTimeout(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?fields=sheets(properties(title))`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  const metaJson = (await metaRes.json()) as {
    sheets?: Array<{ properties?: { title?: string } }>;
  };
  const sheetTitle = metaJson.sheets?.[0]?.properties?.title || 'Sheet1';
  const range = `${sheetTitle}!A1:N`;

  const valuesRes = await fetchWithTimeout(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  const valuesJson = (await valuesRes.json()) as { values?: string[][] };
  const existingRows = valuesJson.values || [];

  const dataRows =
    existingRows.length > 0 && existingRows[0][0] === 'ID Sesi'
      ? existingRows.slice(1)
      : existingRows;

  // Anti-duplikat berdasarkan ID Sesi (kolom 0)
  const filtered = dataRows.filter((r) => r[0] !== sub.sessionId);
  filtered.push(submissionToRow(sub));

  // Urut A-Z berdasarkan Nama Siswa (kolom 1), lalu Waktu Submit (kolom 13)
  filtered.sort((a, b) => {
    const nameCmp = (a[1] || '').localeCompare(b[1] || '', 'id', { sensitivity: 'base' });
    if (nameCmp !== 0) return nameCmp;
    return (a[13] || '').localeCompare(b[13] || '');
  });

  const finalRows = [SHEET_HEADERS, ...filtered];
  const updateRes = await fetchWithTimeout(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(`${sheetTitle}!A1`)}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ values: finalRows }),
    }
  );
  if (!updateRes.ok) {
    const errText = await updateRes.text();
    throw new Error(`Sheets update error: ${errText}`);
  }
  return { ok: true, message: `Tersimpan ke Spreadsheet ${sub.subjectName} (urut A-Z).` };
}

export async function syncSubmissionToDrive24H(sub: ExamSubmission): Promise<{
  synced: boolean;
  provider: 'apps-script' | 'service-account' | 'none';
  message: string;
}> {
  const appsScriptCheck = validatePublicAppsScriptUrl(process.env.APPS_SCRIPT_URL);
  if (appsScriptCheck.valid && appsScriptCheck.url) {
    try {
      const res = await fetchWithTimeout(appsScriptCheck.url.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        redirect: 'follow',
        body: JSON.stringify({
          action: 'submit',
          submission: sub,
        }),
      });
      const text = await res.text();
      let parsed: { ok?: boolean; status?: string; message?: string } = {};
      try {
        parsed = JSON.parse(text);
      } catch {
        // Apps Script may return HTML or plain text on misconfiguration
      }
      if (res.ok && (parsed.ok === true || parsed.status === 'ok' || text.includes('"ok"'))) {
        return {
          synced: true,
          provider: 'apps-script',
          message: parsed.message || 'Sinkronisasi 24 jam via Apps Script berhasil.',
        };
      }
      return {
        synced: false,
        provider: 'apps-script',
        message: parsed.message || `Apps Script merespons status ${res.status}.`,
      };
    } catch (err) {
      return {
        synced: false,
        provider: 'apps-script',
        message:
          err instanceof Error
            ? `Gagal menghubungi Apps Script: ${err.message}`
            : 'Gagal menghubungi Apps Script.',
      };
    }
  }

  const saCreds = parseServiceAccountJson(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID?.trim();
  if (saCreds && folderId) {
    try {
      const result = await syncSubmissionViaServiceAccount(sub, saCreds, folderId);
      return { synced: result.ok, provider: 'service-account', message: result.message };
    } catch (err) {
      return {
        synced: false,
        provider: 'service-account',
        message: err instanceof Error ? err.message : 'Gagal menulis via Service Account.',
      };
    }
  }

  return {
    synced: false,
    provider: 'none',
    message: 'Sinkronisasi Drive 24 jam belum dikonfigurasi (disimpan di server & lokal).',
  };
}

export async function fetchSubmissionsFallbackFromDrive(): Promise<ExamSubmission[]> {
  const appsScriptCheck = validatePublicAppsScriptUrl(process.env.APPS_SCRIPT_URL);
  if (appsScriptCheck.valid && appsScriptCheck.url) {
    try {
      const url = new URL(appsScriptCheck.url.toString());
      url.searchParams.set('action', 'list');
      const res = await fetchWithTimeout(url.toString(), {
        method: 'GET',
        redirect: 'follow',
      });
      if (!res.ok) return [];
      const data = (await res.json()) as {
        ok?: boolean;
        submissions?: ExamSubmission[];
        data?: ExamSubmission[];
      };
      const items = data.submissions || data.data;
      return Array.isArray(items) ? items : [];
    } catch {
      return [];
    }
  }

  const saCreds = parseServiceAccountJson(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID?.trim();
  if (saCreds && folderId) {
    try {
      const token = await getServiceAccountAccessToken(saCreds);
      const q = `'${folderId.replace(/'/g, "\\'")}' in parents and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false`;
      const listRes = await fetchWithTimeout(
        `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)&supportsAllDrives=true&includeItemsFromAllDrives=true`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!listRes.ok) return [];
      const listJson = (await listRes.json()) as { files?: Array<{ id: string; name: string }> };
      const files = listJson.files || [];
      const results: ExamSubmission[] = [];
      for (const file of files) {
        const metaRes = await fetchWithTimeout(
          `https://sheets.googleapis.com/v4/spreadsheets/${file.id}?fields=sheets(properties(title))`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const metaJson = (await metaRes.json()) as {
          sheets?: Array<{ properties?: { title?: string } }>;
        };
        const sheetTitle = metaJson.sheets?.[0]?.properties?.title || 'Sheet1';
        const valRes = await fetchWithTimeout(
          `https://sheets.googleapis.com/v4/spreadsheets/${file.id}/values/${encodeURIComponent(`${sheetTitle}!A2:N`)}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!valRes.ok) continue;
        const valJson = (await valRes.json()) as { values?: string[][] };
        for (const row of valJson.values || []) {
          if (!row[0] || row[0].startsWith('TEST-')) continue;
          results.push({
            sessionId: row[0],
            studentName: row[1] || 'Siswa',
            grade: row[2] || 'Kelas 6',
            subjectId: (row[3] || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            subjectName: row[3] || file.name,
            mode: (row[4] || '').includes('Cepat') ? 'quick' : 'full',
            score: Number(row[5]) || 0,
            correctCount: Number(row[6]) || 0,
            wrongCount: Number(row[7]) || 0,
            totalQuestions: Number(row[8]) || 30,
            attemptNumber: Number(row[9]) || 1,
            readinessStatus:
              (row[10] as ExamSubmission['readinessStatus']) || 'Harus Belajar Lagi',
            cheatCount: Number(row[11]) || 0,
            violations: [],
            durationSeconds: 0,
            submittedAt: row[13] || new Date().toISOString(),
            syncedToDrive: true,
          });
        }
      }
      return results;
    } catch {
      return [];
    }
  }

  return [];
}

export async function pingDriveConnection(): Promise<{
  ok: boolean;
  provider: 'apps-script' | 'service-account' | 'none';
  details: unknown;
}> {
  const appsScriptCheck = validatePublicAppsScriptUrl(process.env.APPS_SCRIPT_URL);
  if (process.env.APPS_SCRIPT_URL?.trim() && !appsScriptCheck.valid) {
    return {
      ok: false,
      provider: 'apps-script',
      details: { error: appsScriptCheck.reason },
    };
  }
  if (appsScriptCheck.valid && appsScriptCheck.url) {
    const pingUrl = new URL(appsScriptCheck.url.toString());
    pingUrl.searchParams.set('action', 'ping');
    const res = await fetchWithTimeout(pingUrl.toString(), {
      method: 'GET',
      redirect: 'follow',
    });
    const text = await res.text();
    let json: unknown = text;
    try {
      json = JSON.parse(text);
    } catch {
      // Keep raw snippet
    }
    return {
      ok: res.ok,
      provider: 'apps-script',
      details: json,
    };
  }

  const saCreds = parseServiceAccountJson(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID?.trim();
  if (saCreds && folderId) {
    const token = await getServiceAccountAccessToken(saCreds);
    const folderRes = await fetchWithTimeout(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(folderId)}?fields=id,name,mimeType&supportsAllDrives=true`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const folderJson = await folderRes.json();
    return {
      ok: folderRes.ok,
      provider: 'service-account',
      details: folderJson,
    };
  }

  return {
    ok: false,
    provider: 'none',
    details: {
      message:
        'Belum ada APPS_SCRIPT_URL ataupun GOOGLE_SERVICE_ACCOUNT_JSON + GOOGLE_DRIVE_FOLDER_ID pada Environment Variables.',
    },
  };
}
