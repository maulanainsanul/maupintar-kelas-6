import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Maximize2,
  ShieldAlert,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type {
  AnswerReviewItem,
  ExamMode,
  ShuffledQuestion,
  SubjectInfo,
  ViolationLog,
} from '../types';
import { QUESTIONS_BY_SUBJECT } from '../data/questions';
import {
  isSfxMuted,
  playBlockClick,
  playExamFinish,
  playOptionSelect,
  playWarningBeep,
  setSfxMuted,
  speakQuestionAndOptions,
  stopSpeech,
} from '../utils/sound';
import { RichText } from './RichText';

interface ExamViewProps {
  subject: SubjectInfo;
  studentName: string;
  mode: ExamMode;
  useFullscreen: boolean;
  onFinishExam: (payload: {
    reviews: AnswerReviewItem[];
    violations: ViolationLog[];
    durationSeconds: number;
  }) => void;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const ExamView: React.FC<ExamViewProps> = ({
  subject,
  studentName,
  mode,
  useFullscreen,
  onFinishExam,
}) => {
  // Shuffle questions AND options A/B/C/D once per exam session
  const questions: ShuffledQuestion[] = useMemo(() => {
    const bank = QUESTIONS_BY_SUBJECT[subject.id] || [];
    const shuffledBank = shuffleArray(bank);
    const selected = mode === 'quick' ? shuffledBank.slice(0, 10) : shuffledBank;
    return selected.map((q) => {
      const tagged = q.options.map((opt, idx) => ({
        text: opt,
        isCorrect: idx === q.correctIndex,
      }));
      const shuffledOpts = shuffleArray(tagged);
      return {
        id: q.id,
        originalNumber: q.number,
        question: q.question,
        options: shuffledOpts.map((o) => o.text),
        correctIndex: shuffledOpts.findIndex((o) => o.isCorrect),
        explanation: q.explanation,
      };
    });
  }, [subject.id, mode]);

  const totalSeconds = (mode === 'quick' ? subject.quickMinutes : subject.fullMinutes) * 60;
  const [secondsLeft, setSecondsLeft] = useState<number>(totalSeconds);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [autoDubbing, setAutoDubbing] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(isSfxMuted());
  const [violations, setViolations] = useState<ViolationLog[]>([]);
  const [warningToast, setWarningToast] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);

  const submittedRef = useRef<boolean>(false);
  const startTimeRef = useRef<number>(Date.now());
  const lastViolationTimeRef = useRef<number>(0);
  const fullscreenActiveRef = useRef<boolean>(false);

  const logViolation = useCallback(
    (type: ViolationLog['type'], detail: string) => {
      if (submittedRef.current) return;
      const now = Date.now();
      // Debounce rapid duplicate focus/visibility triggers within 1200ms
      if (now - lastViolationTimeRef.current < 1200) return;
      lastViolationTimeRef.current = now;

      const entry: ViolationLog = {
        timestamp: new Date().toISOString(),
        type,
        detail,
      };
      setViolations((prev) => [...prev, entry]);
      setWarningToast(`Peringatan Pengawas: ${detail}`);
      playWarningBeep();
    },
    []
  );

  const handleSubmitNow = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    stopSpeech();

    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }

    const durationSeconds = Math.max(
      1,
      Math.round((Date.now() - startTimeRef.current) / 1000)
    );

    const reviews: AnswerReviewItem[] = questions.map((q, idx) => {
      const selected = answers[idx] !== undefined ? answers[idx] : null;
      return {
        questionId: q.id,
        originalNumber: q.originalNumber,
        question: q.question,
        options: q.options,
        selectedIndex: selected,
        correctIndex: q.correctIndex,
        isCorrect: selected === q.correctIndex,
        explanation: q.explanation,
      };
    });

    const correctCount = reviews.filter((r) => r.isCorrect).length;
    const score = Math.round((correctCount / reviews.length) * 100);
    playExamFinish(score >= 70);

    onFinishExam({
      reviews,
      violations,
      durationSeconds,
    });
  }, [answers, onFinishExam, questions, violations]);

  // Countdown Timer
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          handleSubmitNow();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [handleSubmitNow]);

  // Request Fullscreen on mount if chosen
  useEffect(() => {
    if (!useFullscreen) return;
    const el = document.documentElement;
    if (el.requestFullscreen) {
      el.requestFullscreen()
        .then(() => {
          fullscreenActiveRef.current = true;
        })
        .catch(() => {
          // Graceful fallback inside restricted iframes
        });
    }
    return () => {
      stopSpeech();
    };
  }, [useFullscreen]);

  // Anti-cheat Listeners (Tab switch, blur, fullscreen exit, split-screen resize, copy/paste/right-click/shortcuts)
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) {
        logViolation(
          'tab-switch',
          'Berpindah tab atau meminimalkan aplikasi saat ujian berlangsung.'
        );
      }
    };

    const onWindowBlur = () => {
      logViolation(
        'window-blur',
        'Fokus layar berpindah ke aplikasi atau jendela lain di luar ujian.'
      );
    };

    const onFullscreenChange = () => {
      if (useFullscreen && fullscreenActiveRef.current && !document.fullscreenElement) {
        fullscreenActiveRef.current = false;
        logViolation(
          'fullscreen-exit',
          'Keluar dari mode layar penuh (fullscreen) sebelum ujian selesai.'
        );
      } else if (document.fullscreenElement) {
        fullscreenActiveRef.current = true;
      }
    };

    const onResize = () => {
      if (useFullscreen && window.screen?.width && window.innerWidth < window.screen.width * 0.68) {
        logViolation(
          'fullscreen-exit',
          'Layar diperkecil / mode split-screen terdeteksi saat ujian berlangsung.'
        );
      }
    };

    const onCopyOrPaste = (e: ClipboardEvent) => {
      e.preventDefault();
      logViolation('copy-paste', 'Mencoba menyalin atau menempel teks soal ujian.');
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      logViolation('right-click', 'Mencoba membuka menu klik kanan yang diblokir pengawas.');
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      if (
        e.key === 'F12' ||
        (ctrl && ['c', 'v', 'x', 'u', 's', 'a', 'p'].includes(key)) ||
        (ctrl && e.shiftKey && ['i', 'j', 'c'].includes(key))
      ) {
        e.preventDefault();
        logViolation(
          'shortcut-blocked',
          `Pintasan keyboard (${ctrl ? 'Ctrl+' : ''}${e.key.toUpperCase()}) diblokir saat ujian.`
        );
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onWindowBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('resize', onResize);
    document.addEventListener('copy', onCopyOrPaste);
    document.addEventListener('cut', onCopyOrPaste);
    document.addEventListener('paste', onCopyOrPaste);
    document.addEventListener('contextmenu', onContextMenu);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onWindowBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('copy', onCopyOrPaste);
      document.removeEventListener('cut', onCopyOrPaste);
      document.removeEventListener('paste', onCopyOrPaste);
      document.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [logViolation, useFullscreen]);

  // Auto-hide toast after 4.5s
  useEffect(() => {
    if (!warningToast) return;
    const t = window.setTimeout(() => setWarningToast(null), 4500);
    return () => window.clearTimeout(t);
  }, [warningToast]);

  const currentQuestion = questions[currentIdx];

  const handleReadAloud = useCallback(() => {
    if (!currentQuestion) return;
    setIsSpeaking(true);
    const ok = speakQuestionAndOptions(
      currentIdx + 1,
      currentQuestion.question,
      currentQuestion.options,
      subject.speechLang,
      () => setIsSpeaking(false)
    );
    if (!ok) {
      setIsSpeaking(false);
    }
  }, [currentIdx, currentQuestion, subject.speechLang]);

  // Auto-dubbing whenever question changes if enabled
  useEffect(() => {
    if (!autoDubbing || !currentQuestion) return;
    handleReadAloud();
    return () => {
      stopSpeech();
    };
  }, [autoDubbing, currentIdx, currentQuestion, handleReadAloud]);

  const answeredCount = Object.keys(answers).length;
  const unansweredCount = questions.length - answeredCount;
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const optionLetters = ['A', 'B', 'C', 'D'];

  const handleEnterFullscreenManual = () => {
    const el = document.documentElement;
    if (el.requestFullscreen) {
      el.requestFullscreen()
        .then(() => {
          fullscreenActiveRef.current = true;
        })
        .catch(() => {});
    }
  };

  return (
    <div className="space-y-5 select-none">
      {/* Warning Banner (Non-blocking Anti-Cheat Alert) */}
      {warningToast && (
        <div
          role="alert"
          className="bg-red-700 text-white border-3 border-[#181a1f] px-4 py-3 flex items-center justify-between gap-3 shadow-[0_4px_0_#181a1f]"
        >
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
            <AlertTriangle className="w-5 h-5 text-[#ffd84d] shrink-0" />
            <span>{warningToast}</span>
          </div>
          <span className="font-mono-tabular text-xs font-bold bg-black/30 px-2 py-1 shrink-0">
            Total: {violations.length}x
          </span>
        </div>
      )}

      {/* Top Exam Status Bar */}
      <div className="bg-[#181a1f] text-white border-3 border-[#0e1014] p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#ffd84d] font-bold">
            <span>{subject.name}</span>
            <span aria-hidden="true">·</span>
            <span>{studentName} (Kelas 6)</span>
            <span aria-hidden="true">·</span>
            <span>{mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat'}</span>
          </div>
          <div className="text-xs text-slate-300 mt-1 flex flex-wrap items-center gap-3">
            <span>
              Terjawab: <strong className="font-mono-tabular text-white">{answeredCount}/{questions.length}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span className={violations.length > 0 ? 'text-red-300 font-bold' : 'text-emerald-300'}>
              Pengawas Kejujuran: {violations.length} pelanggaran
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* SFX Mute Button */}
          <button
            type="button"
            onClick={() => {
              const next = !muted;
              setMuted(next);
              setSfxMuted(next);
            }}
            title={muted ? 'Aktifkan Efek Suara' : 'Matikan Efek Suara'}
            className="px-3 py-2 bg-[#252932] hover:bg-[#323743] border border-slate-600 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-[#ffd84d]" />}
            <span>Efek</span>
          </button>

          {/* Auto-Dubbing Toggle */}
          <button
            type="button"
            onClick={() => {
              playBlockClick();
              const next = !autoDubbing;
              setAutoDubbing(next);
              if (!next) {
                stopSpeech();
                setIsSpeaking(false);
              }
            }}
            className={`px-3 py-2 border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              autoDubbing
                ? 'bg-[#3b8526] border-[#62ba46] text-white'
                : 'bg-[#252932] border-slate-600 text-slate-200 hover:bg-[#323743]'
            }`}
          >
            <Volume2 className="w-4 h-4" />
            <span>Auto-Dubbing ({subject.speechLang === 'en-US' ? 'EN' : 'ID'})</span>
          </button>

          {useFullscreen && !document.fullscreenElement && (
            <button
              type="button"
              onClick={handleEnterFullscreenManual}
              className="px-3 py-2 bg-[#252932] hover:bg-[#323743] border border-slate-600 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Maximize2 className="w-4 h-4 text-[#ffd84d]" />
              <span>Layar Penuh</span>
            </button>
          )}

          {/* Countdown Timer */}
          <div
            className={`px-3.5 py-2 border-2 font-mono-tabular text-sm font-bold flex items-center gap-2 ${
              secondsLeft < 180
                ? 'bg-red-700 border-red-400 text-white'
                : 'bg-[#252932] border-[#ffd84d] text-[#ffd84d]'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formattedTime}</span>
          </div>
        </div>
      </div>

      {/* Main Two-Column Exam Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Card (Left 8 cols) */}
        <div className="lg:col-span-8 mc-panel p-5 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-[#d9d1c1]">
            <div className="flex items-center gap-2">
              <span className="font-pixel text-sm sm:text-base bg-[#181a1f] text-[#ffd84d] px-3 py-1.5">
                SOAL {currentIdx + 1} / {questions.length}
              </span>
              {flagged[currentIdx] && (
                <span className="text-xs font-bold text-amber-800 bg-amber-100 border border-amber-400 px-2 py-1">
                  Ditandai Ragu
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playBlockClick();
                  setFlagged((prev) => ({ ...prev, [currentIdx]: !prev[currentIdx] }));
                }}
                className={`px-3 py-2 text-xs font-bold border-2 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  flagged[currentIdx]
                    ? 'bg-[#ffd84d] border-[#755800] text-[#181a1f]'
                    : 'bg-white border-[#cfc6b4] text-[#4a4d55] hover:border-[#2b2d34]'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>Ragu-Ragu</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playBlockClick();
                  if (isSpeaking) {
                    stopSpeech();
                    setIsSpeaking(false);
                  } else {
                    handleReadAloud();
                  }
                }}
                className="mc-btn-gold px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>{isSpeaking ? 'Hentikan Suara' : 'Bacakan Soal'}</span>
              </button>
            </div>
          </div>

          {/* Question Text */}
          <div className="text-base sm:text-lg font-semibold text-[#181a1f] leading-relaxed">
            <RichText text={currentQuestion.question} className="whitespace-pre-line" />
          </div>

          {/* Options A B C D */}
          <div className="space-y-3">
            {currentQuestion.options.map((optText, optIdx) => {
              const isSelected = answers[currentIdx] === optIdx;
              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => {
                    playOptionSelect();
                    setAnswers((prev) => ({ ...prev, [currentIdx]: optIdx }));
                  }}
                  className={`w-full text-left p-4 border-3 flex items-start gap-3.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#e6f5df] border-[#3b8526] shadow-[0_3px_0_#1e4d12]'
                      : 'bg-white border-[#cfc6b4] hover:border-[#2b2d34] hover:bg-[#faf8f3]'
                  }`}
                >
                  <span
                    className={`font-pixel text-xs sm:text-sm w-8 h-8 flex items-center justify-center shrink-0 border-2 ${
                      isSelected
                        ? 'bg-[#3b8526] text-white border-[#1e4d12]'
                        : 'bg-[#f4f1ea] text-[#181a1f] border-[#2b2d34]'
                    }`}
                  >
                    {optionLetters[optIdx]}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[#1e2024] leading-snug pt-0.5">
                    <RichText text={optText} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Previous / Next Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-[#d9d1c1]">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => {
                playBlockClick();
                setCurrentIdx((i) => Math.max(0, i - 1));
              }}
              className="mc-btn-stone px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap disabled:opacity-45 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            {currentIdx < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  playBlockClick();
                  setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
                }}
                className="mc-btn-emerald px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <span>Soal Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playBlockClick();
                  setShowConfirmModal(true);
                }}
                className="mc-btn-gold px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Selesai & Kumpulkan</span>
              </button>
            )}
          </div>
        </div>

        {/* Question Number Grid & Finish Button (Right 4 cols) */}
        <aside className="lg:col-span-4 mc-panel p-5 space-y-5">
          <div>
            <h2 className="font-pixel text-sm text-[#181a1f]">Navigasi Nomor Soal</h2>
            <p className="text-xs text-[#5a5d66] mt-1">
              Hijau = terjawab · Kuning = ragu · Putih = belum dijawab
            </p>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {questions.map((_, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = answers[idx] !== undefined;
              const isFlagged = Boolean(flagged[idx]);

              let btnStyle = 'bg-white text-[#181a1f] border-[#cfc6b4]';
              if (isFlagged) {
                btnStyle = 'bg-[#ffd84d] text-[#181a1f] border-[#755800]';
              } else if (isAnswered) {
                btnStyle = 'bg-[#3b8526] text-white border-[#1e4d12]';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    playBlockClick();
                    setCurrentIdx(idx);
                  }}
                  className={`font-mono-tabular text-xs font-bold h-10 border-2 cursor-pointer transition-transform ${btnStyle} ${
                    isCurrent ? 'ring-3 ring-[#181a1f] scale-105' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              playBlockClick();
              setShowConfirmModal(true);
            }}
            className="mc-btn-emerald w-full py-3 px-4 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Kumpulkan Jawaban</span>
          </button>

          <div className="p-3 bg-[#faf8f3] border-2 border-[#cfc6b4] text-xs text-[#4a4d55] flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-[#b45309] shrink-0 mt-0.5" />
            <span>
              Pengawas aktif: Jangan berpindah tab, meminimalkan browser, atau menekan salin/tempel.
            </span>
          </div>
        </aside>
      </div>

      {/* Confirm Finish Modal */}
      {showConfirmModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181a1f]/80"
          role="dialog"
          aria-modal="true"
        >
          <div className="mc-panel w-full max-w-md p-6 space-y-4">
            <h3 className="font-pixel text-lg text-[#181a1f]">Kumpulkan Ujian Sekarang?</h3>
            <p className="text-sm text-[#3a3d46] leading-relaxed">
              Kamu telah menjawab{' '}
              <strong className="font-mono-tabular text-[#181a1f]">
                {answeredCount} dari {questions.length}
              </strong>{' '}
              soal.
              {unansweredCount > 0
                ? ` Masih ada ${unansweredCount} soal yang belum dijawab.`
                : ' Semua soal sudah terjawab!'}
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  playBlockClick();
                  setShowConfirmModal(false);
                }}
                className="mc-btn-stone px-4 py-2.5 text-xs font-bold cursor-pointer"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                onClick={handleSubmitNow}
                className="mc-btn-emerald px-5 py-2.5 text-xs font-bold cursor-pointer"
              >
                Ya, Kumpulkan!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
