import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import type { ExamSubmission, ReadinessStatus, ViolationLog } from '../src/types';
import {
  fetchSubmissionsFallbackFromDrive,
  parseServiceAccountJson,
  pingDriveConnection,
  syncSubmissionToDrive24H,
  validatePublicAppsScriptUrl,
} from './driveSync';

const SESSION_SECRET =
  process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

interface StoredTeacherAuth {
  salt: string;
  hash: string;
  claimedAt: string;
}

// Strict path confinement using process.cwd() (no import.meta.url for Netlify/Vercel compatibility)
function getSafeDataPath(filename: string): { primary: string; tmp: string } {
  const baseDir = path.resolve(process.cwd(), 'data');
  const primary = path.resolve(baseDir, filename);
  if (!primary.startsWith(baseDir + path.sep)) {
    throw new Error('Invalid data file path');
  }
  const tmpDir = path.resolve('/tmp', 'sas-pintar-data');
  const tmp = path.resolve(tmpDir, filename);
  if (!tmp.startsWith(tmpDir + path.sep)) {
    throw new Error('Invalid tmp file path');
  }
  return { primary, tmp };
}

function readJsonFileSafe<T>(filename: string, fallback: T): T {
  const { primary, tmp } = getSafeDataPath(filename);
  for (const candidate of [tmp, primary]) {
    try {
      if (fs.existsSync(candidate)) {
        const raw = fs.readFileSync(candidate, 'utf8');
        return JSON.parse(raw) as T;
      }
    } catch {
      // Try next candidate
    }
  }
  return fallback;
}

function writeJsonFileSafe(filename: string, data: unknown): void {
  const { primary, tmp } = getSafeDataPath(filename);
  const json = JSON.stringify(data, null, 2);
  try {
    fs.mkdirSync(path.dirname(primary), { recursive: true });
    fs.writeFileSync(primary, json, 'utf8');
    return;
  } catch {
    // Fallback to /tmp in read-only serverless environments (Vercel / Netlify)
  }
  try {
    fs.mkdirSync(path.dirname(tmp), { recursive: true });
    fs.writeFileSync(tmp, json, 'utf8');
  } catch {
    // In-memory store still retains data
  }
}

let inMemorySubmissions: ExamSubmission[] | null = null;
let driveFallbackChecked = false;

async function getAllSubmissions(): Promise<ExamSubmission[]> {
  if (inMemorySubmissions === null) {
    const local = readJsonFileSafe<ExamSubmission[]>('submissions.json', []);
    inMemorySubmissions = Array.isArray(local) ? local : [];
  }

  if (!driveFallbackChecked) {
    driveFallbackChecked = true;
    const driveItems = await fetchSubmissionsFallbackFromDrive();
    if (driveItems.length > 0) {
      const byId = new Map<string, ExamSubmission>();
      for (const item of inMemorySubmissions) {
        byId.set(item.sessionId, item);
      }
      for (const item of driveItems) {
        if (!byId.has(item.sessionId)) {
          byId.set(item.sessionId, item);
        }
      }
      inMemorySubmissions = Array.from(byId.values());
    }
  }

  return inMemorySubmissions;
}

function saveAllSubmissions(items: ExamSubmission[]): void {
  inMemorySubmissions = items;
  writeJsonFileSafe('submissions.json', items);
}

function getEnvPasscode(): string {
  const val = process.env.TEACHER_PASSCODE?.trim() || '';
  if (!val || val === 'GANTI_DENGAN_SANDI_GURU_RAHASIA') {
    return '';
  }
  return val;
}

function getClaimedAuth(): StoredTeacherAuth | null {
  return readJsonFileSafe<StoredTeacherAuth | null>('teacher_auth.json', null);
}

function constantTimeMatch(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function verifyPasscode(input: string): boolean {
  const envPass = getEnvPasscode();
  if (envPass) {
    return constantTimeMatch(input, envPass);
  }
  const claimed = getClaimedAuth();
  if (!claimed) return false;
  const derived = crypto.scryptSync(input, claimed.salt, 64).toString('hex');
  const bufA = Buffer.from(derived, 'hex');
  const bufB = Buffer.from(claimed.hash, 'hex');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function signTeacherToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000;
  const payload = Buffer.from(
    JSON.stringify({ role: 'teacher', exp: expiresAt })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function verifyTeacherToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const bufA = Buffer.from(sig);
  const bufB = Buffer.from(expectedSig);
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
    return false;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'teacher' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function requireTeacherAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match || !verifyTeacherToken(match[1])) {
    res.status(401).json({
      ok: false,
      error: 'Akses ditolak. Silakan masuk menggunakan sandi Panel Guru terlebih dahulu.',
    });
    return;
  }
  next();
}

function computeReadiness(score: number, cheatCount: number): ReadinessStatus {
  if (score >= 80 && cheatCount === 0) return 'Sudah Siap Ujian Besok';
  if (score >= 70) return 'Nilai Cukup, Jaga Kejujuran Besok';
  return 'Harus Belajar Lagi';
}

function normalizeName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLowerCase();
}

export function createApp() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      app: 'SAS Pintar - MauPintar Bimbingan Belajar',
      grade: 'Kelas 6',
      timestamp: new Date().toISOString(),
    });
  });

  // Safe student progress lookup (only for the named student's own attempt count)
  app.get('/api/student/attempts', async (req: Request, res: Response) => {
    const rawName = typeof req.query.name === 'string' ? req.query.name : '';
    const norm = normalizeName(rawName);
    if (!norm) {
      res.json({ ok: true, attemptsBySubject: {}, bestScoreBySubject: {} });
      return;
    }
    const items = await getAllSubmissions();
    const attemptsBySubject: Record<string, number> = {};
    const bestScoreBySubject: Record<string, number> = {};
    for (const item of items) {
      if (normalizeName(item.studentName) === norm) {
        attemptsBySubject[item.subjectId] = (attemptsBySubject[item.subjectId] || 0) + 1;
        bestScoreBySubject[item.subjectId] = Math.max(
          bestScoreBySubject[item.subjectId] || 0,
          item.score
        );
      }
    }
    res.json({ ok: true, attemptsBySubject, bestScoreBySubject });
  });

  app.post('/api/submit-exam', async (req: Request, res: Response) => {
    try {
      const body = req.body as Partial<ExamSubmission>;
      const studentName =
        typeof body.studentName === 'string'
          ? body.studentName.trim().replace(/\s+/g, ' ').slice(0, 100)
          : '';
      const subjectId = typeof body.subjectId === 'string' ? body.subjectId.trim() : '';
      const subjectName = typeof body.subjectName === 'string' ? body.subjectName.trim() : '';
      const sessionId =
        typeof body.sessionId === 'string' && body.sessionId.trim()
          ? body.sessionId.trim().slice(0, 80)
          : `SES-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;

      if (!studentName || !subjectId || !subjectName) {
        res.status(400).json({ ok: false, error: 'Data siswa dan mata pelajaran wajib diisi.' });
        return;
      }

      const totalQuestions = Math.max(1, Math.min(100, Number(body.totalQuestions) || 30));
      const correctCount = Math.max(0, Math.min(totalQuestions, Number(body.correctCount) || 0));
      const wrongCount = Math.max(0, totalQuestions - correctCount);
      const score = Math.round((correctCount / totalQuestions) * 100);
      const violations: ViolationLog[] = Array.isArray(body.violations)
        ? body.violations.slice(0, 100).map((v) => ({
            timestamp: typeof v?.timestamp === 'string' ? v.timestamp : new Date().toISOString(),
            type: v?.type || 'tab-switch',
            detail: typeof v?.detail === 'string' ? v.detail.slice(0, 200) : 'Pelanggaran tercatat',
          }))
        : [];
      const cheatCount = Math.max(violations.length, Number(body.cheatCount) || 0);

      const currentItems = await getAllSubmissions();
      const existingSameSession = currentItems.find((s) => s.sessionId === sessionId);
      if (existingSameSession) {
        res.json({
          ok: true,
          duplicate: true,
          submission: existingSameSession,
        });
        return;
      }

      const previousAttempts = currentItems.filter(
        (s) =>
          normalizeName(s.studentName) === normalizeName(studentName) &&
          s.subjectId === subjectId
      ).length;
      const attemptNumber = Math.max(
        previousAttempts + 1,
        Number(body.attemptNumber) || 1
      );

      const submission: ExamSubmission = {
        sessionId,
        studentName,
        grade: 'Kelas 6',
        subjectId,
        subjectName,
        mode: body.mode === 'quick' ? 'quick' : 'full',
        score,
        correctCount,
        wrongCount,
        totalQuestions,
        attemptNumber,
        readinessStatus: computeReadiness(score, cheatCount),
        cheatCount,
        violations,
        durationSeconds: Math.max(0, Number(body.durationSeconds) || 0),
        submittedAt:
          typeof body.submittedAt === 'string' ? body.submittedAt : new Date().toISOString(),
        syncedToDrive: false,
      };

      const driveResult = await syncSubmissionToDrive24H(submission);
      submission.syncedToDrive = driveResult.synced;
      submission.driveMessage = driveResult.message;

      const updated = [submission, ...currentItems];
      saveAllSubmissions(updated);

      res.json({
        ok: true,
        submission,
        drive: driveResult,
      });
    } catch (err) {
      res.status(500).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Gagal menyimpan hasil ujian.',
      });
    }
  });

  // Teacher Auth Status (never exposes passcode)
  app.get('/api/teacher/status', (_req: Request, res: Response) => {
    const envPass = getEnvPasscode();
    if (envPass) {
      res.json({ ok: true, configured: true, mode: 'env' });
      return;
    }
    const claimed = getClaimedAuth();
    if (claimed) {
      res.json({ ok: true, configured: true, mode: 'claimed' });
      return;
    }
    res.json({ ok: true, configured: false, mode: 'unconfigured' });
  });

  // One-time first-run passcode setup (only if TEACHER_PASSCODE env var is unset and not claimed yet)
  app.post('/api/teacher/setup', (req: Request, res: Response) => {
    if (getEnvPasscode() || getClaimedAuth()) {
      res.status(403).json({
        ok: false,
        error: 'Sandi guru sudah diatur. Gunakan halaman login Panel Guru.',
      });
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (passcode.length < 6) {
      res.status(400).json({
        ok: false,
        error: 'Sandi minimal terdiri dari 6 karakter.',
      });
      return;
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(passcode, salt, 64).toString('hex');
    writeJsonFileSafe('teacher_auth.json', {
      salt,
      hash,
      claimedAt: new Date().toISOString(),
    });
    const session = signTeacherToken();
    res.json({ ok: true, token: session.token, expiresAt: session.expiresAt });
  });

  app.post('/api/teacher/login', (req: Request, res: Response) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!passcode) {
      res.status(400).json({ ok: false, error: 'Masukkan sandi Panel Guru.' });
      return;
    }
    if (!getEnvPasscode() && !getClaimedAuth()) {
      res.status(400).json({
        ok: false,
        error: 'Sandi guru belum diatur. Silakan buat sandi awal terlebih dahulu.',
      });
      return;
    }
    if (!verifyPasscode(passcode)) {
      res.status(401).json({ ok: false, error: 'Sandi Panel Guru tidak sesuai.' });
      return;
    }
    const session = signTeacherToken();
    res.json({ ok: true, token: session.token, expiresAt: session.expiresAt });
  });

  // Protected Teacher Endpoints
  app.get('/api/submissions', requireTeacherAuth, async (_req: Request, res: Response) => {
    const items = await getAllSubmissions();
    res.json({
      ok: true,
      total: items.length,
      submissions: items,
    });
  });

  app.get('/api/drive/diagnostics', requireTeacherAuth, (_req: Request, res: Response) => {
    const appsScriptCheck = validatePublicAppsScriptUrl(process.env.APPS_SCRIPT_URL);
    const saCreds = parseServiceAccountJson(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
    const hasFolderId = Boolean(process.env.GOOGLE_DRIVE_FOLDER_ID?.trim());

    let runtimePlatform: 'vercel' | 'netlify' | 'node' = 'node';
    if (process.env.VERCEL === '1') runtimePlatform = 'vercel';
    else if (process.env.NETLIFY === 'true') runtimePlatform = 'netlify';

    res.json({
      ok: true,
      runtimePlatform,
      env: {
        hasTeacherPasscode: Boolean(getEnvPasscode()),
        passcodeMode: getEnvPasscode() ? 'env' : getClaimedAuth() ? 'claimed' : 'unconfigured',
        hasAppsScriptUrl: Boolean(process.env.APPS_SCRIPT_URL?.trim()),
        appsScriptValidHttps: appsScriptCheck.valid,
        appsScriptError: appsScriptCheck.valid ? null : appsScriptCheck.reason || null,
        hasServiceAccountJson: Boolean(saCreds),
        hasDriveFolderId: hasFolderId,
        mode24JamAktif: appsScriptCheck.valid || (Boolean(saCreds) && hasFolderId),
      },
    });
  });

  app.post('/api/drive/test-connection', requireTeacherAuth, async (_req: Request, res: Response) => {
    try {
      const result = await pingDriveConnection();
      res.json(result);
    } catch (err) {
      res.status(500).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Gagal menguji koneksi Drive.',
      });
    }
  });

  app.post('/api/drive/test-write', requireTeacherAuth, async (_req: Request, res: Response) => {
    try {
      const testSub: ExamSubmission = {
        sessionId: `TEST-${Date.now()}`,
        studentName: '[TES KONEKSI GURU]',
        grade: 'Kelas 6',
        subjectId: 'matematika',
        subjectName: 'Matematika',
        mode: 'quick',
        score: 100,
        correctCount: 10,
        wrongCount: 0,
        totalQuestions: 10,
        attemptNumber: 1,
        readinessStatus: 'Sudah Siap Ujian Besok',
        cheatCount: 0,
        violations: [],
        durationSeconds: 60,
        submittedAt: new Date().toISOString(),
      };
      const result = await syncSubmissionToDrive24H(testSub);
      res.json({
        ok: result.synced,
        provider: result.provider,
        message: result.message,
        testSessionId: testSub.sessionId,
      });
    } catch (err) {
      res.status(500).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Gagal mengirim tes tulis ke Drive.',
      });
    }
  });

  return app;
}
