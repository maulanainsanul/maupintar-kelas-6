export type ExamMode = 'full' | 'quick';

export type ReadinessStatus =
  | 'Sudah Siap Ujian Besok'
  | 'Nilai Cukup, Jaga Kejujuran Besok'
  | 'Harus Belajar Lagi';

export interface OfficialResource {
  title: string;
  publisher: string;
  url: string;
}

export interface ModulTabel {
  judul?: string;
  headers: string[];
  rows: string[][];
}

export interface ModulBab {
  babTitle: string;
  subtitle: string;
  ringkasanBab: string;
  tabelMateri?: ModulTabel;
  materiDetail?: string[];
  contohNyata?: {
    judul: string;
    isi: string;
  }[];
  rumusAtauAturan?: string[];
}

export interface MateriInti {
  ringkasan: string;
  modulBab: ModulBab[];
  poinKunci: string[];
  rumusAturan: string[];
  polaPikir: string[];
  sumberResmi: OfficialResource[];
}

export interface SubjectInfo {
  id: string;
  name: string;
  shortName: string;
  code: string;
  speechLang: 'id-ID' | 'en-US';
  blockColor: string;
  accentHex: string;
  description: string;
  fullMinutes: number;
  quickMinutes: number;
  materi: MateriInti;
}

export interface ViolationLog {
  timestamp: string;
  type: 'tab-switch' | 'window-blur' | 'fullscreen-exit' | 'copy-paste' | 'shortcut-blocked' | 'right-click';
  detail: string;
}

export interface ShuffledQuestion {
  id: string;
  originalNumber: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AnswerReviewItem {
  questionId: string;
  originalNumber: number;
  question: string;
  options: string[];
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  explanation: string;
}

export interface ExamSubmission {
  sessionId: string;
  studentName: string;
  grade: string;
  subjectId: string;
  subjectName: string;
  mode: ExamMode;
  score: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  attemptNumber: number;
  readinessStatus: ReadinessStatus;
  cheatCount: number;
  violations: ViolationLog[];
  durationSeconds: number;
  submittedAt: string;
  syncedToDrive?: boolean;
  driveMessage?: string;
}

export interface LocalExamResult extends ExamSubmission {
  reviews: AnswerReviewItem[];
  pngDataUrl?: string;
  securitySealCode?: string;
  autoDownloadStatus?: 'downloaded' | 'blocked' | 'failed';
  autoDownloadFilename?: string;
  isSyncingToServer?: boolean;
}
