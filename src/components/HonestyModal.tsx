import React, { useState } from 'react';
import { BookOpen, Maximize2, Play, ShieldAlert, X } from 'lucide-react';
import type { ExamMode, SubjectInfo } from '../types';
import { playBlockClick, playExamStart } from '../utils/sound';

interface HonestyModalProps {
  subject: SubjectInfo;
  studentName: string;
  onClose: () => void;
  onReadMateri: (subject: SubjectInfo) => void;
  onStartExam: (subject: SubjectInfo, mode: ExamMode, useFullscreen: boolean) => void;
}

const PLEDGES = [
  'Saya berjanji mengerjakan seluruh soal secara mandiri dan jujur tanpa membuka buku, catatan, atau mencari jawaban di internet.',
  'Saya tidak akan berpindah tab, membuka aplikasi lain, menyalin teks soal, atau keluar dari layar ujian selama simulasi berlangsung.',
  'Saya siap menerima nilai apa adanya serta laporan pengawas kejujuran sebagai cerminan kesiapan ujian saya esok hari.',
];

export const HonestyModal: React.FC<HonestyModalProps> = ({
  subject,
  studentName,
  onClose,
  onReadMateri,
  onStartExam,
}) => {
  const [checked, setChecked] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [mode, setMode] = useState<ExamMode>('full');
  const [useFullscreen, setUseFullscreen] = useState<boolean>(true);

  const allChecked = checked[0] && checked[1] && checked[2];

  const toggleCheck = (index: 0 | 1 | 2) => {
    playBlockClick();
    setChecked((prev) => {
      const next: [boolean, boolean, boolean] = [...prev] as [boolean, boolean, boolean];
      next[index] = !next[index];
      return next;
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181a1f]/80 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="honesty-modal-title"
    >
      <div className="mc-panel w-full max-w-2xl overflow-hidden my-auto">
        {/* Modal Header */}
        <div className="bg-[#181a1f] text-white px-6 py-4 flex items-center justify-between border-b-3 border-[#ffd84d]">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-6 h-6 text-[#ffd84d] shrink-0" />
            <div>
              <h2 id="honesty-modal-title" className="font-pixel text-base sm:text-lg text-[#ffd84d]">
                Ikrar Kejujuran & Aturan Ujian
              </h2>
              <p className="text-xs text-slate-300">
                {studentName} (Kelas 6) · {subject.name}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              playBlockClick();
              onClose();
            }}
            aria-label="Tutup modal aturan ujian"
            className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* 3 Mandatory Pledges */}
          <div className="space-y-2.5">
            <p className="text-sm font-bold text-[#181a1f]">
              Centang ketiga ikrar kejujuran berikut sebelum memulai ujian:
            </p>
            {PLEDGES.map((text, idx) => {
              const i = idx as 0 | 1 | 2;
              return (
                <label
                  key={idx}
                  className={`flex items-start gap-3 p-3 border-2 cursor-pointer transition-colors ${
                    checked[i]
                      ? 'bg-[#e6f5df] border-[#3b8526]'
                      : 'bg-white border-[#cfc6b4] hover:border-[#2b2d34]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked[i]}
                    onChange={() => toggleCheck(i)}
                    className="mt-0.5 w-5 h-5 accent-[#3b8526] shrink-0 cursor-pointer"
                  />
                  <span className="text-xs sm:text-sm font-medium text-[#1e2024] leading-snug">
                    {text}
                  </span>
                </label>
              );
            })}
          </div>

          {/* Mode Selection */}
          <div className="space-y-2">
            <p className="text-sm font-bold text-[#181a1f]">Pilih Mode Ujian:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  playBlockClick();
                  setMode('full');
                }}
                className={`p-3.5 text-left border-3 cursor-pointer transition-all ${
                  mode === 'full'
                    ? 'bg-[#ffd84d]/35 border-[#3b8526] shadow-[0_3px_0_#1e4d12]'
                    : 'bg-white border-[#cfc6b4] hover:border-[#2b2d34]'
                }`}
              >
                <div className="font-bold text-sm text-[#181a1f]">Simulasi Penuh (30 Soal)</div>
                <div className="text-xs text-[#4a4d55] mt-0.5">
                  Seluruh soal SAS {subject.shortName} · Durasi {subject.fullMinutes} menit
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  playBlockClick();
                  setMode('quick');
                }}
                className={`p-3.5 text-left border-3 cursor-pointer transition-all ${
                  mode === 'quick'
                    ? 'bg-[#ffd84d]/35 border-[#3b8526] shadow-[0_3px_0_#1e4d12]'
                    : 'bg-white border-[#cfc6b4] hover:border-[#2b2d34]'
                }`}
              >
                <div className="font-bold text-sm text-[#181a1f]">Latihan Cepat (10 Soal)</div>
                <div className="text-xs text-[#4a4d55] mt-0.5">
                  10 soal acak terpilih · Durasi {subject.quickMinutes} menit
                </div>
              </button>
            </div>
          </div>

          {/* Fullscreen Toggle */}
          <label className="flex items-center justify-between gap-3 p-3 bg-[#faf8f3] border-2 border-[#cfc6b4] cursor-pointer">
            <div className="flex items-center gap-2.5">
              <Maximize2 className="w-4 h-4 text-[#3b8526] shrink-0" />
              <div>
                <div className="text-xs sm:text-sm font-bold text-[#181a1f]">
                  Aktifkan Mode Layar Penuh (Fullscreen)
                </div>
                <div className="text-[11px] text-[#5a5d66]">
                  Membantu fokus saat ujian. Keluar dari layar penuh akan dicatat pengawas.
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={useFullscreen}
              onChange={(e) => {
                playBlockClick();
                setUseFullscreen(e.target.checked);
              }}
              className="w-5 h-5 accent-[#3b8526] cursor-pointer"
            />
          </label>

          {/* Footer Buttons */}
          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t-2 border-[#d9d1c1]">
            <button
              type="button"
              onClick={() => {
                playBlockClick();
                onReadMateri(subject);
              }}
              className="mc-btn-stone px-4 py-3 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Baca Materi Inti Dulu</span>
            </button>

            <button
              type="button"
              disabled={!allChecked}
              onClick={() => {
                playExamStart();
                onStartExam(subject, mode, useFullscreen);
              }}
              className="mc-btn-emerald px-6 py-3 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>Siap, Mulai Ujian!</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
