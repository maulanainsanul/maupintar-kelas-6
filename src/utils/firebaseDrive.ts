import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import type { ExamSubmission } from '../types';

const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);

export const GOOGLE_DRIVE_SCOPES = [
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/spreadsheets',
];

const provider = new GoogleAuthProvider();
for (const scope of GOOGLE_DRIVE_SCOPES) {
  provider.addScope(scope);
}

// Keep Google OAuth access token strictly in JS memory (NEVER localStorage/sessionStorage)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export function initGoogleDriveAuth(
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthCleared?: () => void
) {
  return onAuthStateChanged(auth, (user) => {
    if (user && cachedAccessToken) {
      onAuthSuccess?.(user, cachedAccessToken);
    } else if (!isSigningIn) {
      cachedAccessToken = null;
      onAuthCleared?.();
    }
  });
}

export async function signInWithGoogleForDrive(): Promise<{
  user: User;
  accessToken: string;
}> {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Token akses Google Drive tidak diterima. Silakan coba lagi.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export function getInMemoryDriveToken(): string | null {
  return cachedAccessToken;
}

export async function signOutGoogleDrive(): Promise<void> {
  cachedAccessToken = null;
  await signOut(auth);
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

function toRow(sub: ExamSubmission): string[] {
  const cheatText =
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
    cheatText,
    sub.submittedAt,
  ];
}

async function findOrCreateMainFolder(
  token: string,
  folderName: string
): Promise<{ id: string; webViewLink?: string }> {
  const q = `name = '${folderName.replace(/'/g, "\\'")}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`;
  const searchRes = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,webViewLink)`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  if (!searchRes.ok) {
    throw new Error('Gagal mencari folder di Google Drive.');
  }
  const searchData = (await searchRes.json()) as {
    files?: Array<{ id: string; webViewLink?: string }>;
  };
  if (searchData.files && searchData.files.length > 0) {
    return searchData.files[0];
  }

  const createRes = await fetch(
    'https://www.googleapis.com/drive/v3/files?fields=id,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: folderName,
        mimeType: 'application/vnd.google-apps.folder',
      }),
    }
  );
  if (!createRes.ok) {
    throw new Error('Gagal membuat folder utama di Google Drive.');
  }
  return (await createRes.json()) as { id: string; webViewLink?: string };
}

async function findOrCreateSubjectSheet(
  token: string,
  folderId: string,
  subjectName: string
): Promise<{ id: string; webViewLink?: string }> {
  const title = `Rekap Nilai - ${subjectName} (Kelas 6)`;
  const q = `name = '${title.replace(/'/g, "\\'")}' and '${folderId}' in parents and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false`;
  const searchRes = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,webViewLink)`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  const searchData = (await searchRes.json()) as {
    files?: Array<{ id: string; webViewLink?: string }>;
  };
  if (searchRes.ok && searchData.files && searchData.files.length > 0) {
    return searchData.files[0];
  }

  const createRes = await fetch(
    'https://www.googleapis.com/drive/v3/files?fields=id,webViewLink',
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
  if (!createRes.ok) {
    throw new Error(`Gagal membuat Spreadsheet untuk ${subjectName}.`);
  }
  return (await createRes.json()) as { id: string; webViewLink?: string };
}

export interface DriveSyncSummary {
  folderId: string;
  folderUrl: string;
  syncedSheets: Array<{
    subjectName: string;
    spreadsheetId: string;
    url: string;
    rowCount: number;
  }>;
}

export async function syncSubmissionsViaGoogleOAuth(
  submissions: ExamSubmission[],
  folderName = 'SAS Pintar - Kelas 6 MauPintar'
): Promise<DriveSyncSummary> {
  const token = getInMemoryDriveToken();
  if (!token) {
    throw new Error('Silakan Sign in with Google terlebih dahulu.');
  }

  const folder = await findOrCreateMainFolder(token, folderName);
  const grouped = new Map<string, ExamSubmission[]>();
  for (const sub of submissions) {
    const list = grouped.get(sub.subjectName) || [];
    list.push(sub);
    grouped.set(sub.subjectName, list);
  }

  const syncedSheets: DriveSyncSummary['syncedSheets'] = [];

  for (const [subjectName, subjectSubs] of grouped.entries()) {
    const file = await findOrCreateSubjectSheet(token, folder.id, subjectName);

    // Fetch first tab name dynamically
    const metaRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${file.id}?fields=sheets(properties(title))`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const metaJson = (await metaRes.json()) as {
      sheets?: Array<{ properties?: { title?: string } }>;
    };
    const sheetTitle = metaJson.sheets?.[0]?.properties?.title || 'Sheet1';

    const valRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${file.id}/values/${encodeURIComponent(`${sheetTitle}!A1:N`)}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const valJson = (await valRes.json()) as { values?: string[][] };
    const existingRows = valJson.values || [];
    const bodyRows =
      existingRows.length > 0 && existingRows[0][0] === 'ID Sesi'
        ? existingRows.slice(1)
        : existingRows;

    const bySession = new Map<string, string[]>();
    for (const r of bodyRows) {
      if (r[0]) bySession.set(r[0], r);
    }
    for (const sub of subjectSubs) {
      bySession.set(sub.sessionId, toRow(sub));
    }

    const sortedRows = Array.from(bySession.values()).sort((a, b) => {
      const cmp = (a[1] || '').localeCompare(b[1] || '', 'id', { sensitivity: 'base' });
      if (cmp !== 0) return cmp;
      return (a[13] || '').localeCompare(b[13] || '');
    });

    const updateRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${file.id}/values/${encodeURIComponent(`${sheetTitle}!A1`)}?valueInputOption=USER_ENTERED`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ values: [SHEET_HEADERS, ...sortedRows] }),
      }
    );
    if (!updateRes.ok) {
      throw new Error(`Gagal memperbarui Spreadsheet ${subjectName}.`);
    }

    syncedSheets.push({
      subjectName,
      spreadsheetId: file.id,
      url: file.webViewLink || `https://docs.google.com/spreadsheets/d/${file.id}`,
      rowCount: sortedRows.length,
    });
  }

  return {
    folderId: folder.id,
    folderUrl: folder.webViewLink || `https://drive.google.com/drive/folders/${folder.id}`,
    syncedSheets,
  };
}
