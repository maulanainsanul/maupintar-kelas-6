import React from 'react';
import { BookOpen, Play, Printer, UserCheck, Compass, Sparkles } from 'lucide-react';
import type { SubjectInfo } from '../types';
import { SUBJECTS } from '../data/subjects';
import { playBlockClick } from '../utils/sound';

interface HomeViewProps {
  studentName: string;
  onChangeName: (name: string) => void;
  nameError: string;
  attemptsBySubject: Record<string, number>;
  bestScoreBySubject: Record<string, number>;
  onSelectSubjectForExam: (subject: SubjectInfo) => void;
  onOpenMateri: (subject: SubjectInfo) => void;
  onPrintAllMateri: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  studentName,
  onChangeName,
  nameError,
  attemptsBySubject,
  bestScoreBySubject,
  onSelectSubjectForExam,
  onOpenMateri,
  onPrintAllMateri,
}) => {
  const completedSubjectsCount = Object.keys(attemptsBySubject).filter(
    (id) => (attemptsBySubject[id] || 0) > 0
  ).length;

  return (
    <div className="space-y-8">
      {/* Hero Banner Panel */}
      <section className="mc-panel p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#3b8526]">
              <span>MAUPINTAR BIMBINGAN BELAJAR</span>
              <span aria-hidden="true">·</span>
              <span>KHUSUS KELAS 6 SD (KURIKULUM MERDEKA)</span>
            </div>

            <h1 className="font-pixel text-2xl sm:text-3xl lg:text-[2rem] leading-tight text-[#181a1f] [text-wrap:balance]">
              Siap Taklukkan SAS Ganjil Kelas 6 Bersama MauPintar!
            </h1>

            <p className="text-sm sm:text-base text-[#3a3d46] leading-relaxed max-w-2xl">
              Pelajari ringkasan Materi Inti resmi Kemendikbud, latih kecepatanmu dengan{' '}
              {SUBJECTS.length * 30} soal lengkap dari {SUBJECTS.length} mata pelajaran Kabupaten
              Sidoarjo, dan dapatkan kartu bukti nilai otomatis sebagai bekal persiapan ujian esok
              hari.
            </p>

            {/* Student Name Input Card */}
            <div className="mc-panel-subtle p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="student-name-input"
                  className="text-sm font-bold text-[#181a1f] flex items-center gap-2"
                >
                  <UserCheck className="w-4 h-4 text-[#3b8526]" />
                  <span>Nama Lengkap Siswa</span>
                </label>
                <span className="font-mono-tabular text-xs font-bold text-[#181a1f] bg-[#ffd84d] px-2.5 py-1 border-2 border-[#755800]">
                  Otomatis: Kelas 6 SD
                </span>
              </div>

              <input
                id="student-name-input"
                type="text"
                value={studentName}
                onChange={(e) => onChangeName(e.target.value)}
                placeholder="Ketik nama lengkapmu di sini (contoh: Aisyah Putri)..."
                maxLength={80}
                className="w-full px-4 py-3 text-base font-semibold bg-white text-[#181a1f] border-2 border-[#2b2d34] focus:outline-none focus:border-[#3b8526] focus:ring-2 focus:ring-[#3b8526]/25"
              />

              {nameError ? (
                <p className="text-xs font-bold text-red-700" role="alert">
                  {nameError}
                </p>
              ) : (
                <p className="text-xs text-[#5a5d66]">
                  Namamu otomatis diingat saat berpindah mata pelajaran dan dicatat pada kartu nilai
                  PNG serta rekap Guru.
                </p>
              )}
            </div>
          </div>

          {/* Right Brand & Progress Summary */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full bg-[#181a1f] border-3 border-[#0e1014] shadow-[4px_4px_0_rgba(14,16,20,0.45)] p-5 text-[#f4f1ea] space-y-4 mc-pixel-texture">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/aistudio/logo_maupintar_282e2273.png"
                  alt="Logo MauPintar Bimbingan Belajar"
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 object-contain bg-white p-1 border-3 border-[#ffd84d] shadow-[3px_3px_0_#0e1014] shrink-0 mc-float"
                />
                <div>
                  <p className="font-pixel text-sm text-[#ffd84d]">MISI BELAJAR</p>
                  <p className="text-lg font-bold text-white leading-snug">
                    {SUBJECTS.length} Mapel · {SUBJECTS.length * 30} Soal SAS
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    Modul lengkap per bab, pembaca soal, & pengawas kejujuran otomatis.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-700 text-center">
                <div className="mc-slot p-2.5">
                  <div className="font-mono-tabular text-xl font-bold text-[#ffd84d]">
                    {SUBJECTS.length}
                  </div>
                  <div className="text-[11px] text-slate-300">Mata Pelajaran</div>
                </div>
                <div className="mc-slot p-2.5">
                  <div className="font-mono-tabular text-xl font-bold text-[#7be25c]">
                    {SUBJECTS.length * 30}
                  </div>
                  <div className="text-[11px] text-slate-300">Bank Soal</div>
                </div>
                <div className="mc-slot p-2.5">
                  <div className="font-mono-tabular text-xl font-bold text-white">
                    {completedSubjectsCount}/{SUBJECTS.length}
                  </div>
                  <div className="text-[11px] text-slate-300">Mapel Dicoba</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subject Selection Grid */}
      <section className="space-y-4">
        <div className="mc-panel px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-pixel text-lg sm:text-xl text-[#181a1f] flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#3b8526] shrink-0" />
              <span>Pilih Mata Pelajaran Kelas 6</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#3a3d46] font-medium mt-0.5">
              Pelajari Modul Belajar per bab terlebih dahulu atau langsung klik Mulai Ujian pada mapel pilihanmu.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onPrintAllMateri}
              className="mc-btn-gold px-4 py-2 text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>Print Out Semua Materi (.PDF)</span>
            </button>
            <div className="text-xs font-bold text-[#14161a] bg-white px-3 py-1.5 border-2 border-[#14161a] whitespace-nowrap">
              1 File · Maks. 2 Hal/Mapel
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SUBJECTS.map((subject, index) => {
            const attempts = attemptsBySubject[subject.id] || 0;
            const bestScore = bestScoreBySubject[subject.id];

            return (
              <article
                key={subject.id}
                className="mc-panel mc-card-interactive flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Pixel Block Header Strip */}
                  <div
                    className="px-4 py-3 flex items-center justify-between border-b-3 border-[#14161a] text-white mc-pixel-texture"
                    style={{ backgroundColor: subject.blockColor }}
                  >
                    <span className="font-pixel text-xs tracking-wide drop-shadow-[1px_1px_0_rgba(0,0,0,0.65)]">
                      {String(index + 1).padStart(2, '0')}. {subject.code}
                    </span>
                    <span className="font-mono-tabular text-xs font-bold bg-[#14161a]/80 border border-white/20 px-2 py-0.5">
                      30 Soal · {subject.speechLang === 'en-US' ? 'Audio EN' : 'Audio ID'}
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <h3 className="text-lg font-extrabold text-[#181a1f] leading-snug">
                      {subject.name}
                    </h3>
                    <p className="text-sm text-[#4a4d55] leading-relaxed">
                      {subject.description}
                    </p>

                    <div className="pt-1 flex items-center gap-2 text-xs font-semibold text-[#5a5d66]">
                      {attempts > 0 ? (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-[#3b8526]" />
                          <span className="text-[#1e4d12] font-bold">
                            Percobaan: {attempts}x
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tabular text-[#181a1f]">
                            Nilai terbaik: {bestScore}
                          </span>
                        </>
                      ) : (
                        <span>
                          Modul {subject.materi.modulBab?.length || 3} Bab · Simulasi Penuh & 10 Soal
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      playBlockClick();
                      onOpenMateri(subject);
                    }}
                    className="mc-btn-stone flex-1 py-2.5 px-3 text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span>Materi Inti</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playBlockClick();
                      onSelectSubjectForExam(subject);
                    }}
                    className="mc-btn-emerald flex-1 py-2.5 px-3 text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-4 h-4 shrink-0" />
                    <span>Mulai Ujian</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
