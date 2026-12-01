import React, { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, Home, Printer, ShieldCheck } from 'lucide-react';
import type {
  AnswerReviewItem,
  ExamMode,
  LocalExamResult,
  ReadinessStatus,
  SubjectInfo,
  ViolationLog,
} from './types';
import { SUBJECTS } from './data/subjects';
import { HomeView } from './components/HomeView';
import { MateriIntiView } from './components/MateriIntiView';
import { HonestyModal } from './components/HonestyModal';
import { ExamView } from './components/ExamView';
import { ResultView } from './components/ResultView';
import { TeacherPanelView } from './components/TeacherPanelView';
import { PrintMateriModal } from './components/PrintMateriModal';
import {
  computeCertificateSealCode,
  generateScoreCertificatePng,
  preloadCertificateLogo,
  triggerDownloadPng,
} from './utils/certificatePng';
import {
  generateAllMateriPdf,
  triggerDownloadMateriPdf,
  type GeneratedMateriPdf,
} from './utils/printMateriPdf';
import { playBlockClick, stopSpeech } from './utils/sound';

type AppPage = 'home' | 'materi' | 'exam' | 'result' | 'teacher';

const STORAGE_NAME_KEY = 'sas_pintar_student_name_k6';
const STORAGE_RESULTS_KEY = 'sas_pintar_local_results_k6';

function computeReadinessLocal(score: number, cheatCount: number): ReadinessStatus {
  if (score >= 80 && cheatCount === 0) return 'Sudah Siap Ujian Besok';
  if (score >= 70) return 'Nilai Cukup, Jaga Kejujuran Besok';
  return 'Harus Belajar Lagi';
}

function normalizeStudentName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLowerCase();
}

export default function App() {
  const [page, setPage] = useState<AppPage>('home');
  const [studentName, setStudentName] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_NAME_KEY) || '';
    } catch {
      return '';
    }
  });
  const [nameError, setNameError] = useState<string>('');

  const [localHistory, setLocalHistory] = useState<LocalExamResult[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_RESULTS_KEY);
      return raw ? (JSON.parse(raw) as LocalExamResult[]) : [];
    } catch {
      return [];
    }
  });

  const [serverAttempts, setServerAttempts] = useState<Record<string, number>>({});
  const [serverBestScores, setServerBestScores] = useState<Record<string, number>>({});

  const [activeSubject, setActiveSubject] = useState<SubjectInfo>(SUBJECTS[0]);
  const [modalSubject, setModalSubject] = useState<SubjectInfo | null>(null);
  const [examConfig, setExamConfig] = useState<{ mode: ExamMode; fullscreen: boolean }>({
    mode: 'full',
    fullscreen: true,
  });
  const [latestResult, setLatestResult] = useState<LocalExamResult | null>(null);

  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfProgress, setPdfProgress] = useState({ current: 0, total: SUBJECTS.length, name: '' });
  const [generatedPdf, setGeneratedPdf] = useState<GeneratedMateriPdf | null>(null);
  const [pdfError, setPdfError] = useState('');

  // Preload MauPintar logo for instant zero-latency PNG stamping on finish
  useEffect(() => {
    void preloadCertificateLogo();
  }, []);

  // Remember student name in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NAME_KEY, studentName);
    } catch {
      // Ignore storage quota errors
    }
  }, [studentName]);

  // Fetch student's own attempt counts safely when name changes
  useEffect(() => {
    const trimmed = studentName.trim();
    if (!trimmed) {
      setServerAttempts({});
      setServerBestScores({});
      return;
    }
    const timer = window.setTimeout(() => {
      fetch(`/api/student/attempts?name=${encodeURIComponent(trimmed)}`)
        .then((r) => r.json())
        .then((data) => {
          if (data?.ok) {
            setServerAttempts(data.attemptsBySubject || {});
            setServerBestScores(data.bestScoreBySubject || {});
          }
        })
        .catch(() => {});
    }, 300);
    return () => window.clearTimeout(timer);
  }, [studentName]);

  // Merge localStorage + server attempt stats for current student
  const normCurrent = normalizeStudentName(studentName);
  const mergedAttempts: Record<string, number> = { ...serverAttempts };
  const mergedBest: Record<string, number> = { ...serverBestScores };
  if (normCurrent) {
    const localCountBySubj: Record<string, number> = {};
    for (const item of localHistory) {
      if (normalizeStudentName(item.studentName) === normCurrent) {
        localCountBySubj[item.subjectId] = (localCountBySubj[item.subjectId] || 0) + 1;
        mergedBest[item.subjectId] = Math.max(mergedBest[item.subjectId] || 0, item.score);
      }
    }
    for (const [subjId, cnt] of Object.entries(localCountBySubj)) {
      mergedAttempts[subjId] = Math.max(mergedAttempts[subjId] || 0, cnt);
    }
  }

  const validateStudentName = (): boolean => {
    if (studentName.trim().length < 2) {
      setNameError('Isi Nama Lengkap Siswa terlebih dahulu sebelum memulai ujian.');
      const inputEl = document.getElementById('student-name-input');
      inputEl?.focus();
      inputEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }
    setNameError('');
    return true;
  };

  const handleRequestStartExam = (subject: SubjectInfo) => {
    if (!validateStudentName()) return;
    setModalSubject(subject);
  };

  const handleOpenMateri = (subject: SubjectInfo) => {
    stopSpeech();
    setActiveSubject(subject);
    setModalSubject(null);
    setPage('materi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBeginExamSession = (
    subject: SubjectInfo,
    mode: ExamMode,
    useFullscreen: boolean
  ) => {
    setActiveSubject(subject);
    setExamConfig({ mode, fullscreen: useFullscreen });
    setModalSubject(null);
    setPage('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrintAllMateri = async () => {
    if (page === 'exam' || isGeneratingPdf) return;
    playBlockClick();
    stopSpeech();
    setPrintModalOpen(true);
    setPdfError('');

    // Reuse cached PDF if already generated this session and re-trigger download immediately
    if (generatedPdf) {
      triggerDownloadMateriPdf(generatedPdf.blob, generatedPdf.filename);
      return;
    }

    setIsGeneratingPdf(true);
    setPdfProgress({ current: 0, total: SUBJECTS.length, name: SUBJECTS[0].name });
    try {
      const result = await generateAllMateriPdf((current, total, subjectName) => {
        setPdfProgress({ current, total, name: subjectName });
      });
      setGeneratedPdf(result);
      triggerDownloadMateriPdf(result.blob, result.filename);
    } catch (err) {
      setPdfError(
        err instanceof Error
          ? err.message
          : 'Gagal menyusun file PDF materi. Silakan coba lagi.'
      );
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleFinishExam = async (payload: {
    reviews: AnswerReviewItem[];
    violations: ViolationLog[];
    durationSeconds: number;
  }) => {
    const cleanName = studentName.trim().replace(/\s+/g, ' ');
    const totalQuestions = payload.reviews.length;
    const correctCount = payload.reviews.filter((r) => r.isCorrect).length;
    const wrongCount = totalQuestions - correctCount;
    const score = Math.round((correctCount / totalQuestions) * 100);
    const cheatCount = payload.violations.length;
    const priorAttempts = mergedAttempts[activeSubject.id] || 0;
    const localAttempt = priorAttempts + 1;
    const sessionId = `SES-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

    const baseSubmission: LocalExamResult = {
      sessionId,
      studentName: cleanName,
      grade: 'Kelas 6',
      subjectId: activeSubject.id,
      subjectName: activeSubject.name,
      mode: examConfig.mode,
      score,
      correctCount,
      wrongCount,
      totalQuestions,
      attemptNumber: localAttempt,
      readinessStatus: computeReadinessLocal(score, cheatCount),
      cheatCount,
      violations: payload.violations,
      durationSeconds: payload.durationSeconds,
      submittedAt: new Date().toISOString(),
      reviews: payload.reviews,
      syncedToDrive: false,
      isSyncingToServer: true,
    };
    baseSubmission.securitySealCode = computeCertificateSealCode(baseSubmission);

    // 1. Generate sealed PNG & trigger Blob auto-download IMMEDIATELY while tap/click gesture is still active
    //    (prevents Android Chrome / iOS Safari from blocking download after a slow network wait!)
    try {
      const pngUrl = await generateScoreCertificatePng(baseSubmission);
      baseSubmission.pngDataUrl = pngUrl;
      const dlResult = triggerDownloadPng(pngUrl, baseSubmission);
      baseSubmission.autoDownloadStatus = dlResult.triggered ? 'downloaded' : 'blocked';
      baseSubmission.autoDownloadFilename = dlResult.filename;
    } catch {
      baseSubmission.autoDownloadStatus = 'failed';
    }

    // 2. Save immediate local backup & show ResultView right away
    const initialStorable: LocalExamResult = {
      ...baseSubmission,
      pngDataUrl: undefined,
      isSyncingToServer: undefined,
    };
    setLocalHistory((prev) => {
      const next = [initialStorable, ...prev.filter((item) => item.sessionId !== sessionId)].slice(
        0,
        40
      );
      try {
        localStorage.setItem(STORAGE_RESULTS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });

    setServerAttempts((prev) => ({
      ...prev,
      [activeSubject.id]: baseSubmission.attemptNumber,
    }));
    setServerBestScores((prev) => ({
      ...prev,
      [activeSubject.id]: Math.max(prev[activeSubject.id] || 0, baseSubmission.score),
    }));

    setLatestResult(baseSubmission);
    setPage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 3. Submit to backend + Google Drive 24h in background without blocking mobile download gesture
    try {
      const res = await fetch('/api/submit-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: baseSubmission.sessionId,
          studentName: baseSubmission.studentName,
          grade: 'Kelas 6',
          subjectId: baseSubmission.subjectId,
          subjectName: baseSubmission.subjectName,
          mode: baseSubmission.mode,
          score: baseSubmission.score,
          correctCount: baseSubmission.correctCount,
          wrongCount: baseSubmission.wrongCount,
          totalQuestions: baseSubmission.totalQuestions,
          attemptNumber: baseSubmission.attemptNumber,
          cheatCount: baseSubmission.cheatCount,
          violations: baseSubmission.violations,
          durationSeconds: baseSubmission.durationSeconds,
          submittedAt: baseSubmission.submittedAt,
        }),
      });
      const json = await res.json();
      if (res.ok && json?.submission) {
        let updatedResult: LocalExamResult = {
          ...baseSubmission,
          ...json.submission,
          reviews: payload.reviews,
          isSyncingToServer: false,
        };
        updatedResult.securitySealCode = computeCertificateSealCode(updatedResult);

        // If server incremented attemptNumber (e.g., concurrent submission on another HP), refresh preview PNG cleanly
        if (updatedResult.attemptNumber !== baseSubmission.attemptNumber) {
          try {
            updatedResult.pngDataUrl = await generateScoreCertificatePng(updatedResult);
          } catch {
            // Keep prior pngDataUrl on canvas fallback
          }
        }

        const updatedStorable: LocalExamResult = {
          ...updatedResult,
          pngDataUrl: undefined,
          isSyncingToServer: undefined,
        };
        setLocalHistory((prev) => {
          const next = [
            updatedStorable,
            ...prev.filter((item) => item.sessionId !== sessionId),
          ].slice(0, 40);
          try {
            localStorage.setItem(STORAGE_RESULTS_KEY, JSON.stringify(next));
          } catch {
            // Ignore storage quota errors
          }
          return next;
        });
        setServerAttempts((prev) => ({
          ...prev,
          [activeSubject.id]: updatedResult.attemptNumber,
        }));
        setLatestResult((prev) =>
          prev && prev.sessionId === sessionId ? updatedResult : prev
        );
        return;
      }
    } catch {
      // Offline / network fallback keeps local submission intact
    }

    setLatestResult((prev) =>
      prev && prev.sessionId === sessionId ? { ...prev, isSyncingToServer: false } : prev
    );
  };

  return (
    <div className="min-h-screen flex flex-col mc-world-bg">
      {/* Dark Minecraft Top Header (3-Zone Contract) */}
      <header className="bg-[#181a1f] mc-pixel-texture text-white border-b-4 border-[#0e1014] sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              if (page === 'exam') return;
              playBlockClick();
              stopSpeech();
              setPage('home');
            }}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer"
          >
            <img
              src="/assets/aistudio/logo_maupintar_282e2273.png"
              alt="Logo MauPintar"
              referrerPolicy="no-referrer"
              className="w-9 h-9 object-contain bg-white p-0.5 border-2 border-[#ffd84d]"
            />
            <span className="font-pixel text-sm sm:text-base text-[#ffd84d] tracking-tight">
              SAS Pintar
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          {page !== 'exam' && (
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-200">
              <button
                type="button"
                onClick={() => {
                  playBlockClick();
                  stopSpeech();
                  setPage('home');
                }}
                className={`hover:text-[#ffd84d] transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                  page === 'home' ? 'text-[#ffd84d] underline underline-offset-4' : ''
                }`}
              >
                <Home className="w-4 h-4" />
                <span>Beranda</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playBlockClick();
                  stopSpeech();
                  setPage('materi');
                }}
                className={`hover:text-[#ffd84d] transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                  page === 'materi' ? 'text-[#ffd84d] underline underline-offset-4' : ''
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Materi Inti</span>
              </button>
              <button
                type="button"
                onClick={handlePrintAllMateri}
                className="hover:text-[#ffd84d] transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 text-[#ffd84d]"
              >
                <Printer className="w-4 h-4" />
                <span>Print Out Materi</span>
              </button>
            </nav>
          )}

          {/* Zone 3: Primary Actions */}
          <div className="flex items-center gap-2 shrink-0">
            {page === 'exam' ? (
              <span className="font-mono-tabular text-xs font-bold text-[#ffd84d] whitespace-nowrap">
                Mode Ujian Aktif
              </span>
            ) : page === 'teacher' ? (
              <button
                type="button"
                onClick={() => {
                  playBlockClick();
                  setPage('home');
                }}
                className="mc-btn-gold px-3.5 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Mode Siswa</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handlePrintAllMateri}
                  className="md:hidden mc-btn-gold px-2.5 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer inline-flex items-center gap-1"
                  title="Print Out Materi Seluruh Mapel (.PDF)"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playBlockClick();
                    stopSpeech();
                    setPage('teacher');
                  }}
                  className="mc-btn-dark px-3.5 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4 text-[#ffd84d]" />
                  <span>Panel Guru</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Minecraft Grass & Dirt Pixel Strip */}
      <div aria-hidden="true">
        <div className="mc-grass-strip" />
        <div className="mc-dirt-strip" />
      </div>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {page === 'home' && (
          <HomeView
            studentName={studentName}
            onChangeName={(val) => {
              setStudentName(val);
              if (nameError && val.trim().length >= 2) setNameError('');
            }}
            nameError={nameError}
            attemptsBySubject={mergedAttempts}
            bestScoreBySubject={mergedBest}
            onSelectSubjectForExam={handleRequestStartExam}
            onOpenMateri={handleOpenMateri}
            onPrintAllMateri={handlePrintAllMateri}
          />
        )}

        {page === 'materi' && (
          <MateriIntiView
            subject={activeSubject}
            onBack={() => setPage('home')}
            onSwitchSubject={(subj) => setActiveSubject(subj)}
            onStartExam={handleRequestStartExam}
            onPrintAllMateri={handlePrintAllMateri}
          />
        )}

        {page === 'exam' && (
          <ExamView
            subject={activeSubject}
            studentName={studentName.trim()}
            mode={examConfig.mode}
            useFullscreen={examConfig.fullscreen}
            onFinishExam={handleFinishExam}
          />
        )}

        {page === 'result' && latestResult && (
          <ResultView
            result={latestResult}
            onFinishToHome={() => {
              setPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {page === 'teacher' && (
          <TeacherPanelView
            onBackHome={() => {
              setPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {/* Honesty Rules Modal */}
      {modalSubject && (
        <HonestyModal
          subject={modalSubject}
          studentName={studentName.trim()}
          onClose={() => setModalSubject(null)}
          onReadMateri={handleOpenMateri}
          onStartExam={handleBeginExamSession}
        />
      )}

      {/* Print Out Materi Modal */}
      <PrintMateriModal
        isOpen={printModalOpen}
        isGenerating={isGeneratingPdf}
        progressCurrent={pdfProgress.current}
        progressTotal={pdfProgress.total}
        progressSubjectName={pdfProgress.name}
        generatedPdf={generatedPdf}
        errorMessage={pdfError}
        onClose={() => setPrintModalOpen(false)}
        onRetry={() => {
          setGeneratedPdf(null);
          void handlePrintAllMateri();
        }}
      />

      {/* Clean Grounded Footer */}
      <footer className="bg-[#181a1f] text-slate-300 border-t-4 border-[#0e1014] py-4 px-4 mt-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <span>
            © {new Date().getFullYear()} SAS Pintar · MauPintar Bimbingan Belajar (Kelas 6 SD
            Kurikulum Merdeka)
          </span>
          <span>
            {SUBJECTS.length} Mata Pelajaran · {SUBJECTS.length * 30} Soal Persiapan SAS Ganjil
            Kabupaten Sidoarjo
          </span>
        </div>
      </footer>
    </div>
  );
}
