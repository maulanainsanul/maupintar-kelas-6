import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Check,
  CheckCircle2,
  CloudUpload,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FolderOpen,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Send,
  Settings,
  ShieldAlert,
  X,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import type { ExamSubmission } from '../types';
import { SUBJECTS } from '../data/subjects';
import { APPS_SCRIPT_CODE } from '../utils/appsScriptTemplate';
import {
  getInMemoryDriveToken,
  initGoogleDriveAuth,
  signInWithGoogleForDrive,
  signOutGoogleDrive,
  syncSubmissionsViaGoogleOAuth,
  type DriveSyncSummary,
} from '../utils/firebaseDrive';
import { playBlockClick } from '../utils/sound';

interface TeacherDiagnostics {
  runtimePlatform: 'vercel' | 'netlify' | 'node';
  env: {
    hasTeacherPasscode: boolean;
    passcodeMode: 'env' | 'claimed' | 'unconfigured';
    hasAppsScriptUrl: boolean;
    appsScriptValidHttps: boolean;
    appsScriptError: string | null;
    hasServiceAccountJson: boolean;
    hasDriveFolderId: boolean;
    mode24JamAktif: boolean;
  };
}

interface TeacherPanelViewProps {
  onBackHome: () => void;
}

export const TeacherPanelView: React.FC<TeacherPanelViewProps> = ({ onBackHome }) => {
  // Teacher session token is kept strictly in React memory (never localStorage/sessionStorage)
  const [teacherToken, setTeacherToken] = useState<string | null>(null);
  const [authStatusMode, setAuthStatusMode] = useState<'env' | 'claimed' | 'unconfigured' | null>(
    null
  );
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'rekap' | 'drive-oauth' | 'settings'>('rekap');
  const [submissions, setSubmissions] = useState<ExamSubmission[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [readinessFilter, setReadinessFilter] = useState('all');
  const [inspectViolationSub, setInspectViolationSub] = useState<ExamSubmission | null>(null);

  // Diagnostics & Apps Script
  const [diagnostics, setDiagnostics] = useState<TeacherDiagnostics | null>(null);
  const [testConnResult, setTestConnResult] = useState<string | null>(null);
  const [testWriteResult, setTestWriteResult] = useState<string | null>(null);
  const [testingConn, setTestingConn] = useState(false);
  const [testingWrite, setTestingWrite] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  // Google OAuth Drive State (in-memory only)
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [hasDriveToken, setHasDriveToken] = useState<boolean>(Boolean(getInMemoryDriveToken()));
  const [oauthLoading, setOauthLoading] = useState(false);
  const [oauthError, setOauthError] = useState('');
  const [showDriveConfirmModal, setShowDriveConfirmModal] = useState(false);
  const [syncingDrive, setSyncingDrive] = useState(false);
  const [driveSyncSummary, setDriveSyncSummary] = useState<DriveSyncSummary | null>(null);

  useEffect(() => {
    fetch('/api/teacher/status')
      .then((r) => r.json())
      .then((data) => {
        if (data?.mode) setAuthStatusMode(data.mode);
      })
      .catch(() => setAuthStatusMode('env'));
  }, []);

  useEffect(() => {
    const unsub = initGoogleDriveAuth(
      (user) => {
        setGoogleUser(user);
        setHasDriveToken(Boolean(getInMemoryDriveToken()));
      },
      () => {
        setGoogleUser(null);
        setHasDriveToken(false);
      }
    );
    return () => unsub();
  }, []);

  const loadTeacherData = useCallback(async (token: string) => {
    setLoadingData(true);
    setDataError('');
    try {
      const [subRes, diagRes] = await Promise.all([
        fetch('/api/submissions', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('/api/drive/diagnostics', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      if (subRes.status === 401) {
        setTeacherToken(null);
        setAuthError('Sesi guru berakhir. Silakan masuk kembali.');
        return;
      }
      const subJson = await subRes.json();
      const diagJson = await diagRes.json();
      if (subJson.ok && Array.isArray(subJson.submissions)) {
        setSubmissions(subJson.submissions);
      } else {
        setDataError(subJson.error || 'Gagal memuat data rekap nilai.');
      }
      if (diagJson.ok) {
        setDiagnostics(diagJson);
      }
    } catch {
      setDataError('Gagal terhubung ke server.');
    } finally {
      setLoadingData(false);
    }
  }, []);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      if (authStatusMode === 'unconfigured') {
        if (passcodeInput.trim().length < 6) {
          setAuthError('Sandi guru minimal 6 karakter.');
          setAuthLoading(false);
          return;
        }
        if (passcodeInput !== confirmPasscodeInput) {
          setAuthError('Konfirmasi sandi tidak cocok.');
          setAuthLoading(false);
          return;
        }
        const setupRes = await fetch('/api/teacher/setup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ passcode: passcodeInput.trim() }),
        });
        const setupJson = await setupRes.json();
        if (!setupRes.ok || !setupJson.token) {
          setAuthError(setupJson.error || 'Gagal menyimpan sandi awal.');
          return;
        }
        setAuthStatusMode('claimed');
        setTeacherToken(setupJson.token);
        setPasscodeInput('');
        setConfirmPasscodeInput('');
        loadTeacherData(setupJson.token);
        return;
      }

      const res = await fetch('/api/teacher/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const json = await res.json();
      if (!res.ok || !json.token) {
        setAuthError(json.error || 'Sandi Panel Guru salah.');
        return;
      }
      setTeacherToken(json.token);
      setPasscodeInput('');
      loadTeacherData(json.token);
    } catch {
      setAuthError('Terjadi kesalahan jaringan saat masuk.');
    } finally {
      setAuthLoading(false);
    }
  };

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((s) => {
      if (subjectFilter !== 'all' && s.subjectId !== subjectFilter) return false;
      if (readinessFilter === 'clean' && s.cheatCount > 0) return false;
      if (readinessFilter === 'cheated' && s.cheatCount === 0) return false;
      if (
        readinessFilter === 'ready' &&
        s.readinessStatus !== 'Sudah Siap Ujian Besok'
      )
        return false;
      if (
        readinessFilter === 'remedial' &&
        s.readinessStatus !== 'Harus Belajar Lagi'
      )
        return false;
      if (dateFilter) {
        const localDate = new Date(s.submittedAt).toISOString().slice(0, 10);
        if (localDate !== dateFilter) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        if (
          !s.studentName.toLowerCase().includes(q) &&
          !s.sessionId.toLowerCase().includes(q) &&
          !s.subjectName.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [submissions, subjectFilter, readinessFilter, dateFilter, searchQuery]);

  // Analytics
  const stats = useMemo(() => {
    const total = filteredSubmissions.length;
    if (total === 0) {
      return { total: 0, avgScore: 0, readyCount: 0, totalCheats: 0 };
    }
    const sum = filteredSubmissions.reduce((acc, s) => acc + s.score, 0);
    const readyCount = filteredSubmissions.filter(
      (s) => s.readinessStatus === 'Sudah Siap Ujian Besok'
    ).length;
    const totalCheats = filteredSubmissions.reduce((acc, s) => acc + s.cheatCount, 0);
    return {
      total,
      avgScore: Math.round(sum / total),
      readyCount,
      totalCheats,
    };
  }, [filteredSubmissions]);

  const subjectAverages = useMemo(() => {
    const map = new Map<string, { name: string; total: number; count: number }>();
    for (const subj of SUBJECTS) {
      map.set(subj.id, { name: subj.shortName, total: 0, count: 0 });
    }
    for (const s of filteredSubmissions) {
      const entry = map.get(s.subjectId) || {
        name: s.subjectName,
        total: 0,
        count: 0,
      };
      entry.total += s.score;
      entry.count += 1;
      map.set(s.subjectId, entry);
    }
    return Array.from(map.entries())
      .map(([id, v]) => ({
        id,
        name: v.name,
        avg: v.count > 0 ? Math.round(v.total / v.count) : 0,
        count: v.count,
      }))
      .filter((item) => item.count > 0);
  }, [filteredSubmissions]);

  const scoreTrend = useMemo(() => {
    return [...filteredSubmissions]
      .sort((a, b) => a.submittedAt.localeCompare(b.submittedAt))
      .slice(-12);
  }, [filteredSubmissions]);

  const handleExportCsv = () => {
    playBlockClick();
    const headers = [
      'ID Sesi',
      'Nama Siswa',
      'Kelas',
      'Mata Pelajaran',
      'Mode',
      'Nilai',
      'Benar',
      'Salah',
      'Percobaan Ke',
      'Keterangan Kesiapan Besok',
      'Jumlah Pelanggaran',
      'Catatan Kecurangan',
      'Waktu Submit',
    ];
    const escapeCsv = (val: string) => `"${String(val).replace(/"/g, '""')}"`;
    const rows = filteredSubmissions.map((s) => {
      const cheatNote =
        s.violations.length === 0
          ? 'Bersih / Jujur'
          : s.violations
              .map((v) => `[${new Date(v.timestamp).toLocaleTimeString('id-ID')}] ${v.detail}`)
              .join(' | ');
      return [
        s.sessionId,
        s.studentName,
        s.grade,
        s.subjectName,
        s.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat',
        String(s.score),
        String(s.correctCount),
        String(s.wrongCount),
        String(s.attemptNumber),
        s.readinessStatus,
        String(s.cheatCount),
        cheatNote,
        new Date(s.submittedAt).toLocaleString('id-ID'),
      ]
        .map(escapeCsv)
        .join(',');
    });
    const csvContent = '\uFEFF' + [headers.map(escapeCsv).join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Rekap_SAS_Pintar_Kelas6_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleTestConnection = async () => {
    if (!teacherToken) return;
    setTestingConn(true);
    setTestConnResult(null);
    try {
      const res = await fetch('/api/drive/test-connection', {
        method: 'POST',
        headers: { Authorization: `Bearer ${teacherToken}` },
      });
      const data = await res.json();
      setTestConnResult(JSON.stringify(data, null, 2));
    } catch {
      setTestConnResult('Gagal menguji koneksi ke server.');
    } finally {
      setTestingConn(false);
    }
  };

  const handleTestWrite = async () => {
    if (!teacherToken) return;
    setTestingWrite(true);
    setTestWriteResult(null);
    try {
      const res = await fetch('/api/drive/test-write', {
        method: 'POST',
        headers: { Authorization: `Bearer ${teacherToken}` },
      });
      const data = await res.json();
      setTestWriteResult(JSON.stringify(data, null, 2));
    } catch {
      setTestWriteResult('Gagal menjalankan tes tulis ke Drive.');
    } finally {
      setTestingWrite(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setOauthError('');
    setOauthLoading(true);
    try {
      const res = await signInWithGoogleForDrive();
      setGoogleUser(res.user);
      setHasDriveToken(Boolean(res.accessToken));
    } catch (err) {
      setOauthError(
        err instanceof Error ? err.message : 'Gagal masuk dengan akun Google.'
      );
    } finally {
      setOauthLoading(false);
    }
  };

  const handleExecuteOAuthSync = async () => {
    setShowDriveConfirmModal(false);
    setSyncingDrive(true);
    setOauthError('');
    try {
      const summary = await syncSubmissionsViaGoogleOAuth(submissions);
      setDriveSyncSummary(summary);
    } catch (err) {
      setOauthError(
        err instanceof Error ? err.message : 'Gagal menyinkronkan data ke Google Drive.'
      );
    } finally {
      setSyncingDrive(false);
    }
  };

  // Unauthenticated Login Gate
  if (!teacherToken) {
    return (
      <div className="max-w-lg mx-auto py-8">
        <div className="mc-panel overflow-hidden">
          <div className="bg-[#181a1f] text-white px-6 py-4 border-b-3 border-[#ffd84d] flex items-center gap-3">
            <Lock className="w-6 h-6 text-[#ffd84d]" />
            <div>
              <h1 className="font-pixel text-lg text-[#ffd84d]">Panel Guru · MauPintar</h1>
              <p className="text-xs text-slate-300">
                Area khusus guru untuk memantau nilai, kejujuran, & sinkronisasi Google Drive.
              </p>
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
            {authStatusMode === 'unconfigured' ? (
              <div className="p-3.5 bg-[#fffbeb] border-2 border-[#b45309] text-xs text-[#78350f] leading-relaxed">
                <strong>Pengaturan Awal Diperlukan:</strong> Environment Variable{' '}
                <code>TEACHER_PASSCODE</code> belum diisi. Silakan buat sandi awal Panel Guru
                sekarang (disimpan terenkripsi di server).
              </div>
            ) : (
              <p className="text-sm text-[#3a3d46]">
                Masukkan sandi rahasia Panel Guru untuk melihat rekap nilai siswa Kelas 6 dan
                mengelola integrasi Google Drive.
              </p>
            )}

            <div className="space-y-2">
              <label htmlFor="teacher-passcode" className="block text-xs font-bold text-[#181a1f]">
                {authStatusMode === 'unconfigured' ? 'Buat Sandi Panel Guru Baru' : 'Sandi Panel Guru'}
              </label>
              <input
                id="teacher-passcode"
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="Masukkan sandi rahasia..."
                autoComplete="current-password"
                className="w-full px-4 py-3 bg-white border-2 border-[#2b2d34] text-sm font-semibold focus:outline-none focus:border-[#3b8526]"
              />
            </div>

            {authStatusMode === 'unconfigured' && (
              <div className="space-y-2">
                <label
                  htmlFor="teacher-passcode-confirm"
                  className="block text-xs font-bold text-[#181a1f]"
                >
                  Ulangi Sandi Panel Guru
                </label>
                <input
                  id="teacher-passcode-confirm"
                  type="password"
                  value={confirmPasscodeInput}
                  onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                  placeholder="Ketik ulang sandi..."
                  className="w-full px-4 py-3 bg-white border-2 border-[#2b2d34] text-sm font-semibold focus:outline-none focus:border-[#3b8526]"
                />
              </div>
            )}

            {authError && (
              <p className="text-xs font-bold text-red-700" role="alert">
                {authError}
              </p>
            )}

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  playBlockClick();
                  onBackHome();
                }}
                className="mc-btn-stone px-4 py-2.5 text-xs font-bold cursor-pointer"
              >
                Kembali ke Beranda
              </button>
              <button
                type="submit"
                disabled={authLoading}
                className="mc-btn-emerald px-5 py-2.5 text-xs font-bold cursor-pointer"
              >
                {authLoading
                  ? 'Memeriksa...'
                  : authStatusMode === 'unconfigured'
                    ? 'Simpan & Buka Panel'
                    : 'Masuk Panel Guru'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Teacher Header & Tabs */}
      <section className="mc-panel overflow-hidden">
        <div className="bg-[#181a1f] text-white px-6 py-4 border-b-3 border-[#ffd84d] flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-pixel text-lg sm:text-xl text-[#ffd84d]">
              Panel Guru · Rekap Nilai & Google Drive
            </h1>
            <p className="text-xs text-slate-300 mt-0.5">
              Pantau nilai siswa Kelas 6, percobaan ke-berapa, kesiapan ujian besok, & catatan
              kejujuran.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playBlockClick();
                if (teacherToken) loadTeacherData(teacherToken);
              }}
              className="mc-btn-dark px-3 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span>Muat Ulang</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playBlockClick();
                setTeacherToken(null);
              }}
              className="mc-btn-stone px-3 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-[#e5dfd3] px-4 pt-3 flex flex-wrap gap-2 border-b-2 border-[#2b2d34]">
          <button
            type="button"
            onClick={() => {
              playBlockClick();
              setActiveTab('rekap');
            }}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-t-2 border-x-2 inline-flex items-center gap-2 cursor-pointer ${
              activeTab === 'rekap'
                ? 'bg-[#f4f1ea] border-[#2b2d34] text-[#181a1f] -mb-[2px] pb-3'
                : 'bg-[#d4cbb8] border-transparent text-[#4a4d55] hover:text-[#181a1f]'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Rekap Nilai & Kejujuran</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playBlockClick();
              setActiveTab('drive-oauth');
            }}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-t-2 border-x-2 inline-flex items-center gap-2 cursor-pointer ${
              activeTab === 'drive-oauth'
                ? 'bg-[#f4f1ea] border-[#2b2d34] text-[#181a1f] -mb-[2px] pb-3'
                : 'bg-[#d4cbb8] border-transparent text-[#4a4d55] hover:text-[#181a1f]'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>OAuth Google Drive</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playBlockClick();
              setActiveTab('settings');
            }}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-t-2 border-x-2 inline-flex items-center gap-2 cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-[#f4f1ea] border-[#2b2d34] text-[#181a1f] -mb-[2px] pb-3'
                : 'bg-[#d4cbb8] border-transparent text-[#4a4d55] hover:text-[#181a1f]'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Pengaturan & Apps Script 24 Jam</span>
          </button>
        </div>

        {/* TAB 1: REKAP NILAI & KEJUJURAN */}
        {activeTab === 'rekap' && (
          <div className="p-5 sm:p-6 space-y-6">
            {dataError && (
              <div className="p-3 bg-red-100 border-2 border-red-500 text-xs font-bold text-red-900">
                {dataError}
              </div>
            )}

            {/* KPI Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border-2 border-[#2b2d34] p-4">
                <div className="text-xs font-bold text-[#5a5d66]">Total Pengerjaan</div>
                <div className="font-mono-tabular text-3xl font-extrabold text-[#181a1f] mt-1">
                  {stats.total}
                </div>
              </div>
              <div className="bg-white border-2 border-[#2b2d34] p-4">
                <div className="text-xs font-bold text-[#5a5d66]">Rata-Rata Nilai</div>
                <div className="font-mono-tabular text-3xl font-extrabold text-[#3b8526] mt-1">
                  {stats.avgScore}
                </div>
              </div>
              <div className="bg-white border-2 border-[#2b2d34] p-4">
                <div className="text-xs font-bold text-[#5a5d66]">Siap Ujian Besok</div>
                <div className="font-mono-tabular text-3xl font-extrabold text-emerald-700 mt-1">
                  {stats.readyCount}
                </div>
              </div>
              <div className="bg-white border-2 border-[#2b2d34] p-4">
                <div className="text-xs font-bold text-[#5a5d66]">Total Pelanggaran</div>
                <div className="font-mono-tabular text-3xl font-extrabold text-red-700 mt-1">
                  {stats.totalCheats}
                </div>
              </div>
            </div>

            {/* Charts Row: Subject Averages + Score Trend */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Bar Chart: Rata-rata Mapel */}
              <div className="bg-white border-2 border-[#2b2d34] p-5 space-y-4">
                <h2 className="text-sm font-extrabold text-[#181a1f]">
                  Grafik Rata-Rata Nilai per Mata Pelajaran
                </h2>
                {subjectAverages.length === 0 ? (
                  <p className="text-xs text-[#5a5d66]">Belum ada data untuk ditampilkan.</p>
                ) : (
                  <div className="space-y-2.5">
                    {subjectAverages.map((item) => (
                      <div key={item.id} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-[#181a1f] truncate pr-2">
                            {item.name} ({item.count}x)
                          </span>
                          <span className="font-mono-tabular font-bold text-[#3b8526]">
                            {item.avg}
                          </span>
                        </div>
                        <div className="w-full h-3.5 bg-[#e5dfd3] border border-[#2b2d34]">
                          <div
                            className="h-full bg-[#3b8526]"
                            style={{ width: `${Math.min(100, item.avg)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Trend Chart: Tren Nilai Terbaru */}
              <div className="bg-white border-2 border-[#2b2d34] p-5 space-y-4">
                <h2 className="text-sm font-extrabold text-[#181a1f]">
                  Tren Nilai Sesi Terbaru (12 Terakhir)
                </h2>
                {scoreTrend.length === 0 ? (
                  <p className="text-xs text-[#5a5d66]">Belum ada data tren nilai.</p>
                ) : (
                  <div className="space-y-3">
                    <svg
                      viewBox="0 0 400 140"
                      className="w-full h-36 bg-[#faf8f3] border border-[#cfc6b4]"
                      role="img"
                      aria-label="Grafik tren nilai siswa"
                    >
                      <line x1="0" y1="28" x2="400" y2="28" stroke="#d4cbb8" strokeDasharray="4" />
                      <line x1="0" y1="70" x2="400" y2="70" stroke="#d4cbb8" strokeDasharray="4" />
                      <line x1="0" y1="112" x2="400" y2="112" stroke="#d4cbb8" strokeDasharray="4" />
                      {scoreTrend.length > 1 && (
                        <polyline
                          fill="none"
                          stroke="#3b8526"
                          strokeWidth="3"
                          points={scoreTrend
                            .map((s, idx) => {
                              const x = 20 + (idx / (scoreTrend.length - 1)) * 360;
                              const y = 122 - (s.score / 100) * 104;
                              return `${x},${y}`;
                            })
                            .join(' ')}
                        />
                      )}
                      {scoreTrend.map((s, idx) => {
                        const x =
                          scoreTrend.length === 1
                            ? 200
                            : 20 + (idx / (scoreTrend.length - 1)) * 360;
                        const y = 122 - (s.score / 100) * 104;
                        return (
                          <g key={s.sessionId}>
                            <rect
                              x={x - 5}
                              y={y - 5}
                              width="10"
                              height="10"
                              fill={s.cheatCount > 0 ? '#dc2626' : '#ffd84d'}
                              stroke="#181a1f"
                              strokeWidth="2"
                            />
                            <text
                              x={x}
                              y={Math.max(14, y - 9)}
                              textAnchor="middle"
                              fontSize="10"
                              fontWeight="bold"
                              fill="#181a1f"
                            >
                              {s.score}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                    <p className="text-[11px] text-[#5a5d66]">
                      Kotak kuning = jujur (0 pelanggaran) · Kotak merah = ada catatan pelanggaran
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Filter Bar + CSV Export */}
            <div className="bg-[#faf8f3] border-2 border-[#cfc6b4] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
              <div className="lg:col-span-1">
                <label className="block text-xs font-bold text-[#181a1f] mb-1">
                  Cari Nama / ID Sesi
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#5a5d66] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Ketik nama siswa..."
                    className="w-full pl-9 pr-3 py-2 text-xs bg-white border-2 border-[#2b2d34]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#181a1f] mb-1">
                  Filter Mapel
                </label>
                <select
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border-2 border-[#2b2d34]"
                >
                  <option value="all">Semua Mata Pelajaran</option>
                  {SUBJECTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#181a1f] mb-1">
                  Filter Tanggal
                </label>
                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border-2 border-[#2b2d34]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#181a1f] mb-1">
                  Status Kesiapan / Jujur
                </label>
                <select
                  value={readinessFilter}
                  onChange={(e) => setReadinessFilter(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border-2 border-[#2b2d34]"
                >
                  <option value="all">Semua Status</option>
                  <option value="ready">Sudah Siap Ujian Besok</option>
                  <option value="remedial">Harus Belajar Lagi</option>
                  <option value="clean">Jujur (0 Pelanggaran)</option>
                  <option value="cheated">Ada Pelanggaran</option>
                </select>
              </div>

              <button
                type="button"
                onClick={handleExportCsv}
                className="mc-btn-gold px-4 py-2 text-xs font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer h-[38px]"
              >
                <Download className="w-4 h-4" />
                <span>Ekspor CSV</span>
              </button>
            </div>

            {/* Submissions Table */}
            <div className="bg-white border-2 border-[#2b2d34] overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[820px]">
                <thead>
                  <tr className="bg-[#181a1f] text-[#ffd84d] text-xs font-bold">
                    <th className="p-3 border-b-2 border-[#2b2d34]">Nama Siswa</th>
                    <th className="p-3 border-b-2 border-[#2b2d34]">Mapel</th>
                    <th className="p-3 border-b-2 border-[#2b2d34] text-right">Nilai</th>
                    <th className="p-3 border-b-2 border-[#2b2d34] text-center">Percobaan</th>
                    <th className="p-3 border-b-2 border-[#2b2d34]">Kesiapan Ujian Besok</th>
                    <th className="p-3 border-b-2 border-[#2b2d34]">Catatan Kejujuran</th>
                    <th className="p-3 border-b-2 border-[#2b2d34]">Waktu</th>
                  </tr>
                </thead>
                <tbody className="text-xs sm:text-sm divide-y divide-[#d9d1c1]">
                  {filteredSubmissions.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-6 text-center text-[#5a5d66]">
                        Tidak ada data ujian yang sesuai filter saat ini.
                      </td>
                    </tr>
                  ) : (
                    filteredSubmissions.map((sub) => (
                      <tr key={sub.sessionId} className="hover:bg-[#faf8f3]">
                        <td className="p-3 font-bold text-[#181a1f]">
                          <div>{sub.studentName}</div>
                          <div className="font-mono-tabular text-[11px] font-normal text-[#5a5d66]">
                            {sub.grade} · {sub.mode === 'full' ? '30 Soal' : '10 Soal'}
                          </div>
                        </td>
                        <td className="p-3 font-medium text-[#2b2d34]">{sub.subjectName}</td>
                        <td className="p-3 text-right font-mono-tabular font-extrabold text-base text-[#181a1f]">
                          {sub.score}
                        </td>
                        <td className="p-3 text-center font-mono-tabular font-bold">
                          ke-{sub.attemptNumber}
                        </td>
                        <td className="p-3">
                          <span
                            className={`text-xs font-bold ${
                              sub.readinessStatus === 'Sudah Siap Ujian Besok'
                                ? 'text-emerald-800'
                                : sub.readinessStatus === 'Harus Belajar Lagi'
                                  ? 'text-red-700'
                                  : 'text-amber-800'
                            }`}
                          >
                            {sub.readinessStatus}
                          </span>
                        </td>
                        <td className="p-3">
                          {sub.cheatCount === 0 ? (
                            <span className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Jujur (0)</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setInspectViolationSub(sub)}
                              className="text-xs font-bold text-red-700 underline inline-flex items-center gap-1 cursor-pointer"
                            >
                              <AlertTriangle className="w-3.5 h-3.5" />
                              <span>{sub.cheatCount} Pelanggaran (Lihat Log)</span>
                            </button>
                          )}
                        </td>
                        <td className="p-3 font-mono-tabular text-xs text-[#4a4d55]">
                          {new Date(sub.submittedAt).toLocaleString('id-ID', {
                            dateStyle: 'short',
                            timeStyle: 'short',
                          })}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: OAUTH GOOGLE DRIVE GURU */}
        {activeTab === 'drive-oauth' && (
          <div className="p-5 sm:p-6 space-y-6">
            <div className="bg-white border-2 border-[#2b2d34] p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <h2 className="text-base font-extrabold text-[#181a1f]">
                    Sinkronisasi Langsung ke Google Drive Guru (OAuth)
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4a4d55] leading-relaxed">
                    Masuk dengan akun Google Anda untuk membuat 1 folder utama{' '}
                    <strong>&quot;SAS Pintar - Kelas 6 MauPintar&quot;</strong> berisi 1 Spreadsheet
                    per mata pelajaran, otomatis terurut A–Z berdasarkan Nama Siswa dan anti-duplikat
                    berdasarkan ID Sesi. Token akses hanya disimpan di memori sementara browser.
                  </p>
                </div>

                {!hasDriveToken ? (
                  <button
                    type="button"
                    disabled={oauthLoading}
                    onClick={handleGoogleSignIn}
                    className="gsi-material-button shrink-0"
                  >
                    <div className="gsi-material-button-content-wrapper">
                      <div className="gsi-material-button-icon">
                        <svg viewBox="0 0 48 48" style={{ display: 'block' }}>
                          <path
                            fill="#EA4335"
                            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                          />
                          <path
                            fill="#4285F4"
                            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                          />
                          <path
                            fill="#34A853"
                            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                          />
                        </svg>
                      </div>
                      <span className="gsi-material-button-contents">
                        {oauthLoading ? 'Menghubungkan...' : 'Sign in with Google'}
                      </span>
                    </div>
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-400 px-3 py-2">
                      Terhubung: {googleUser?.email || 'Akun Google'}
                    </span>
                    <button
                      type="button"
                      onClick={() => signOutGoogleDrive()}
                      className="mc-btn-stone px-3 py-2 text-xs font-bold cursor-pointer"
                    >
                      Putuskan Google
                    </button>
                  </div>
                )}
              </div>

              {oauthError && (
                <div className="p-3 bg-red-50 border-2 border-red-400 text-xs font-bold text-red-800">
                  {oauthError}
                </div>
              )}

              {hasDriveToken && (
                <div className="pt-3 border-t-2 border-[#e5dfd3] flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#4a4d55]">
                    Siap menyinkronkan{' '}
                    <strong className="font-mono-tabular text-[#181a1f]">
                      {submissions.length}
                    </strong>{' '}
                    data ujian ke folder Drive Anda.
                  </div>
                  <button
                    type="button"
                    disabled={syncingDrive || submissions.length === 0}
                    onClick={() => {
                      playBlockClick();
                      setShowDriveConfirmModal(true);
                    }}
                    className="mc-btn-emerald px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <CloudUpload className="w-4 h-4" />
                    <span>
                      {syncingDrive
                        ? 'Menyinkronkan ke Drive...'
                        : 'Sinkronkan Folder & Spreadsheet Sekarang'}
                    </span>
                  </button>
                </div>
              )}
            </div>

            {driveSyncSummary && (
              <div className="bg-[#f0fdf4] border-2 border-[#3b8526] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-sm font-extrabold text-[#14532d] flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#3b8526]" />
                    <span>Sinkronisasi Google Drive Selesai (Urut A–Z)!</span>
                  </h3>
                  <a
                    href={driveSyncSummary.folderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mc-btn-emerald px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <FolderOpen className="w-4 h-4" />
                    <span>Buka Folder Drive</span>
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {driveSyncSummary.syncedSheets.map((sh) => (
                    <a
                      key={sh.spreadsheetId}
                      href={sh.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 p-3 bg-white border-2 border-[#3b8526] text-xs font-bold text-[#181a1f] hover:bg-emerald-50"
                    >
                      <span>
                        {sh.subjectName} ({sh.rowCount} baris)
                      </span>
                      <ExternalLink className="w-4 h-4 text-[#3b8526]" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PENGATURAN, DIAGNOSTIK ENV & APPS SCRIPT 24 JAM */}
        {activeTab === 'settings' && (
          <div className="p-5 sm:p-6 space-y-6">
            {/* Environment Diagnostics */}
            <div className="bg-white border-2 border-[#2b2d34] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-[#181a1f]">
                  Diagnostik Environment Variables & Mode 24 Jam
                </h2>
                {diagnostics && (
                  <span className="font-mono-tabular text-xs font-bold bg-[#181a1f] text-[#ffd84d] px-2.5 py-1">
                    Runtime: {diagnostics.runtimePlatform.toUpperCase()}
                  </span>
                )}
              </div>

              {diagnostics ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-[#faf8f3] border border-[#cfc6b4] flex items-center justify-between">
                    <span className="font-bold">TEACHER_PASSCODE</span>
                    <span
                      className={`font-bold ${
                        diagnostics.env.hasTeacherPasscode ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {diagnostics.env.hasTeacherPasscode
                        ? 'Aktif (Env Var)'
                        : diagnostics.env.passcodeMode === 'claimed'
                          ? 'Aktif (Setup Awal Server)'
                          : 'Belum Diatur'}
                    </span>
                  </div>

                  <div className="p-3 bg-[#faf8f3] border border-[#cfc6b4] flex items-center justify-between">
                    <span className="font-bold">APPS_SCRIPT_URL (HTTPS)</span>
                    <span
                      className={`font-bold ${
                        diagnostics.env.appsScriptValidHttps ? 'text-emerald-700' : 'text-slate-600'
                      }`}
                    >
                      {diagnostics.env.appsScriptValidHttps
                        ? 'Valid & Aktif'
                        : diagnostics.env.hasAppsScriptUrl
                          ? diagnostics.env.appsScriptError || 'Tidak Valid'
                          : 'Belum Diisi'}
                    </span>
                  </div>

                  <div className="p-3 bg-[#faf8f3] border border-[#cfc6b4] flex items-center justify-between">
                    <span className="font-bold">GOOGLE_SERVICE_ACCOUNT_JSON</span>
                    <span
                      className={`font-bold ${
                        diagnostics.env.hasServiceAccountJson ? 'text-emerald-700' : 'text-slate-600'
                      }`}
                    >
                      {diagnostics.env.hasServiceAccountJson ? 'Terpasang' : 'Tidak Diisi'}
                    </span>
                  </div>

                  <div className="p-3 bg-[#faf8f3] border border-[#cfc6b4] flex items-center justify-between">
                    <span className="font-bold">GOOGLE_DRIVE_FOLDER_ID</span>
                    <span
                      className={`font-bold ${
                        diagnostics.env.hasDriveFolderId ? 'text-emerald-700' : 'text-slate-600'
                      }`}
                    >
                      {diagnostics.env.hasDriveFolderId ? 'Terpasang' : 'Tidak Diisi'}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-[#5a5d66]">Memuat diagnostik...</p>
              )}

              {/* Test Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  disabled={testingConn}
                  onClick={handleTestConnection}
                  className="mc-btn-stone px-4 py-2 text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${testingConn ? 'animate-spin' : ''}`} />
                  <span>Uji Koneksi (Cek JSON)</span>
                </button>

                <button
                  type="button"
                  disabled={testingWrite}
                  onClick={handleTestWrite}
                  className="mc-btn-emerald px-4 py-2 text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{testingWrite ? 'Mengirim...' : 'Kirim Tes Tulis ke Drive'}</span>
                </button>
              </div>

              {testConnResult && (
                <pre className="p-3 bg-[#181a1f] text-[#7be25c] font-mono-tabular text-xs overflow-x-auto border-2 border-black">
                  {testConnResult}
                </pre>
              )}

              {testWriteResult && (
                <pre className="p-3 bg-[#181a1f] text-[#ffd84d] font-mono-tabular text-xs overflow-x-auto border-2 border-black">
                  {testWriteResult}
                </pre>
              )}
            </div>

            {/* Copy-ready Google Apps Script Web App */}
            <div className="bg-white border-2 border-[#2b2d34] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-[#181a1f]">
                    Kode Google Apps Script Web App (Mode 24 Jam Tanpa Login Guru)
                  </h2>
                  <p className="text-xs text-[#5a5d66]">
                    Lengkap dengan <code>doGet</code>, <code>doPost</code>, <code>ping</code>,{' '}
                    <code>list</code>, dan <code>submit</code> (1 Folder → 1 Spreadsheet per Mapel,
                    anti-duplikat ID Sesi, urut A–Z).
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(APPS_SCRIPT_CODE);
                    setCopiedScript(true);
                    setTimeout(() => setCopiedScript(false), 2500);
                  }}
                  className="mc-btn-gold px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedScript ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedScript ? 'Tersalin!' : 'Salin Kode Apps Script'}</span>
                </button>
              </div>

              <pre className="p-4 bg-[#181a1f] text-slate-200 font-mono-tabular text-xs overflow-x-auto max-h-80 border-2 border-black leading-relaxed">
                {APPS_SCRIPT_CODE}
              </pre>
            </div>
          </div>
        )}
      </section>

      {/* Modal Inspect Cheat Violations */}
      {inspectViolationSub && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181a1f]/80"
          role="dialog"
          aria-modal="true"
        >
          <div className="mc-panel w-full max-w-lg overflow-hidden">
            <div className="bg-[#181a1f] text-white px-5 py-3 flex items-center justify-between border-b-2 border-[#ffd84d]">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-400" />
                <span className="font-pixel text-sm text-[#ffd84d]">
                  Log Kejujuran · {inspectViolationSub.studentName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setInspectViolationSub(null)}
                className="text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              <p className="text-xs text-[#4a4d55]">
                Mata Pelajaran: <strong>{inspectViolationSub.subjectName}</strong> · Total
                Pelanggaran: <strong className="text-red-700">{inspectViolationSub.cheatCount}x</strong>
              </p>
              <ul className="space-y-2 max-h-64 overflow-y-auto">
                {inspectViolationSub.violations.map((v, idx) => (
                  <li
                    key={idx}
                    className="p-2.5 bg-red-50 border border-red-300 text-xs text-red-950 font-mono-tabular"
                  >
                    <strong>[{new Date(v.timestamp).toLocaleTimeString('id-ID')}]</strong> ({v.type}
                    ) — {v.detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Mandatory Confirmation Modal Before Writing to Google Drive via OAuth */}
      {showDriveConfirmModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181a1f]/80"
          role="dialog"
          aria-modal="true"
        >
          <div className="mc-panel w-full max-w-md p-6 space-y-4">
            <h3 className="font-pixel text-base text-[#181a1f]">
              Konfirmasi Penulisan ke Google Drive
            </h3>
            <p className="text-sm text-[#3a3d46] leading-relaxed">
              Aplikasi akan membuat atau memperbarui folder{' '}
              <strong>&quot;SAS Pintar - Kelas 6 MauPintar&quot;</strong> di Google Drive Anda dan
              menulis <strong>{submissions.length}</strong> data hasil ujian ke Spreadsheet
              masing-masing mata pelajaran (urut A–Z Nama Siswa, anti-duplikat ID Sesi).
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowDriveConfirmModal(false)}
                className="mc-btn-stone px-4 py-2 text-xs font-bold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleExecuteOAuthSync}
                className="mc-btn-emerald px-5 py-2 text-xs font-bold cursor-pointer"
              >
                Konfirmasi & Sinkronkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
