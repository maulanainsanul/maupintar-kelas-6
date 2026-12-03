import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Layers,
  Lightbulb,
  Play,
  Printer,
  ScrollText,
  Sparkles,
  Table,
} from 'lucide-react';
import type { ModulBab, SubjectInfo } from '../types';
import { SUBJECTS } from '../data/subjects';
import { playBlockClick } from '../utils/sound';
import { RichText } from './RichText';

interface MateriIntiViewProps {
  subject: SubjectInfo;
  onBack: () => void;
  onSwitchSubject: (subject: SubjectInfo) => void;
  onStartExam: (subject: SubjectInfo) => void;
  onPrintAllMateri: () => void;
}

const BabCard: React.FC<{
  bab: ModulBab;
  babIndex: number;
  totalBabs: number;
  blockColor: string;
}> = ({ bab, babIndex, totalBabs, blockColor }) => {
  return (
    <article className="mc-panel overflow-hidden">
      {/* Crisp Pixel Chapter Header */}
      <div
        className="px-5 sm:px-6 py-4 text-white border-b-3 border-[#14161a] mc-pixel-texture flex flex-wrap items-center justify-between gap-3"
        style={{ backgroundColor: blockColor }}
      >
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#ffd84d]">
            <span className="font-mono-tabular bg-[#14161a]/80 px-2 py-0.5 border border-[#ffd84d]/50">
              BAB {babIndex + 1} / {totalBabs}
            </span>
            <span>{bab.subtitle}</span>
          </div>
          <h2 className="font-pixel text-lg sm:text-xl leading-snug text-white drop-shadow-[1px_1px_0_rgba(0,0,0,0.65)]">
            {bab.babTitle}
          </h2>
        </div>
      </div>

      <div className="p-5 sm:p-7 space-y-6">
        {/* Ringkasan Bab */}
        <div className="mc-panel-subtle p-4 sm:p-5 space-y-1.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#3b8526] flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Inti Pembahasan Bab Ini</span>
          </div>
          <p className="text-sm sm:text-base text-[#1e2024] leading-relaxed font-medium">
            <RichText text={bab.ringkasanBab} />
          </p>
        </div>

        {/* TABEL INTI MATERI WAJIB HAFAL (1 Tarikan Napas) */}
        {bab.tabelMateri && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#181a1f] uppercase tracking-wider flex items-center gap-2">
                <Table className="w-4 h-4 text-[#3b8526] shrink-0" />
                <span>{bab.tabelMateri.judul || `Tabel Inti Wajib Hafal Bab ${babIndex + 1}`}</span>
              </h3>
              <span className="text-[11px] font-bold text-[#3b8526] bg-[#eaf5e5] px-2 py-0.5 border border-[#3b8526]/40">
                1 Tarikan Napas
              </span>
            </div>

            <div className="overflow-x-auto border-2 border-[#181a1f] shadow-[3px_3px_0_rgba(24,26,31,0.2)] bg-white">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#181a1f] text-[#ffd84d]">
                    {bab.tabelMateri.headers.map((h, hIdx) => (
                      <th
                        key={hIdx}
                        className="px-3.5 py-2.5 font-extrabold border-b-2 border-r border-[#333845] last:border-r-0 whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bab.tabelMateri.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className={rIdx % 2 === 0 ? 'bg-white hover:bg-[#fbf9f4]' : 'bg-[#f4f1ea] hover:bg-[#ede7da]'}
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3.5 py-2.5 text-[#181a1f] border-b border-r border-[#cfc6b4] last:border-r-0 align-top leading-snug ${
                            cIdx === 0
                              ? 'font-bold text-[#2f6b1e] min-w-[125px] max-w-[190px]'
                              : 'font-medium min-w-[165px]'
                          }`}
                        >
                          <RichText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Penjelasan Tambahan / Materi Detail */}
        {bab.materiDetail && bab.materiDetail.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm sm:text-base font-extrabold text-[#181a1f] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#3b8526] shrink-0" />
              <span>Poin Penting & Pembahasan Tambahan</span>
            </h3>
            <ul className="space-y-2.5">
              {bab.materiDetail.map((detail, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 bg-white p-3.5 sm:p-4 border-2 border-[#2b2d34] shadow-[2px_2px_0_#cfc5b2] text-sm sm:text-base text-[#181a1f] leading-relaxed"
                >
                  <span className="font-mono-tabular font-bold text-xs bg-[#181a1f] text-[#ffd84d] border border-[#14161a] px-2 py-0.5 shrink-0 mt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <RichText text={detail} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Contoh Nyata / Penerapan Soal */}
        {bab.contohNyata && bab.contohNyata.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm sm:text-base font-extrabold text-[#181a1f] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#b45309] shrink-0" />
              <span>Contoh Nyata & Penerapan Soal SAS</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bab.contohNyata.map((contoh, idx) => (
                <div
                  key={idx}
                  className="bg-[#faf8f3] border-2 border-[#2b2d34] shadow-[3px_3px_0_rgba(20,22,26,0.18)] p-4 space-y-1.5"
                >
                  <div className="font-bold text-xs sm:text-sm text-[#181a1f] bg-[#ffd84d]/35 px-2.5 py-1 border border-[#b45309]/40 inline-block">
                    {contoh.judul}
                  </div>
                  <p className="text-xs sm:text-sm text-[#2b2d34] leading-relaxed pt-1">
                    <RichText text={contoh.isi} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Rumus / Aturan Kunci Bab Ini */}
        {bab.rumusAtauAturan && bab.rumusAtauAturan.length > 0 && (
          <div className="bg-[#fffbeb] border-2 border-[#b45309] p-4 sm:p-5 space-y-2.5 shadow-[3px_3px_0_rgba(180,83,9,0.2)]">
            <h3 className="text-sm font-extrabold text-[#78350f] flex items-center gap-2">
              <ScrollText className="w-4 h-4 shrink-0" />
              <span>Rumus, Kaidah & Catatan Emas Bab {babIndex + 1}</span>
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#451a03] leading-relaxed">
              {bab.rumusAtauAturan.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-mono-tabular font-bold text-[#b45309] shrink-0">▸</span>
                  <span>
                    <RichText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
};

export const MateriIntiView: React.FC<MateriIntiViewProps> = ({
  subject,
  onBack,
  onSwitchSubject,
  onStartExam,
  onPrintAllMateri,
}) => {
  const { materi } = subject;
  const modulBab = materi.modulBab || [];
  const [selectedBabIdx, setSelectedBabIdx] = useState<number>(0);
  const [viewAllBabs, setViewAllBabs] = useState<boolean>(false);

  // Reset active chapter cleanly when switching subject
  useEffect(() => {
    setSelectedBabIdx(0);
    setViewAllBabs(false);
  }, [subject.id]);

  const activeBabIdx = Math.min(selectedBabIdx, Math.max(0, modulBab.length - 1));
  const currentBab = modulBab[activeBabIdx];

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            playBlockClick();
            onBack();
          }}
          className="mc-btn-stone px-4 py-2 text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Mapel</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onPrintAllMateri}
            className="mc-btn-gold px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Out Semua Materi (.PDF)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playBlockClick();
              onStartExam(subject);
            }}
            className="mc-btn-emerald px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>Siap, Mulai Ujian {subject.shortName}</span>
          </button>
        </div>
      </div>

      {/* Subject Switcher Strip */}
      <div className="mc-panel p-3 flex flex-wrap gap-2">
        {SUBJECTS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              playBlockClick();
              onSwitchSubject(s);
            }}
            className={`px-3 py-1.5 text-xs font-bold border-2 whitespace-nowrap cursor-pointer transition-colors ${
              s.id === subject.id
                ? 'bg-[#181a1f] text-[#ffd84d] border-[#14161a] shadow-[inset_2px_2px_0_#3a4152]'
                : 'bg-white text-[#181a1f] border-[#cfc6b4] hover:border-[#2b2d34]'
            }`}
          >
            {s.shortName}
          </button>
        ))}
      </div>

      {/* Main Module Banner & Overview */}
      <section className="mc-panel overflow-hidden">
        <div
          className="px-6 py-5 text-white border-b-3 border-[#14161a] mc-pixel-texture"
          style={{ backgroundColor: subject.blockColor }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#ffd84d]">
              <span>MODUL BELAJAR KELAS 6 SD</span>
              <span aria-hidden="true">·</span>
              <span>KURIKULUM MERDEKA</span>
            </div>
            <span className="mc-slot px-2.5 py-1 font-mono-tabular text-xs font-bold text-[#ffd84d]">
              {modulBab.length} Bab Lengkap
            </span>
          </div>
          <h1 className="font-pixel text-2xl sm:text-3xl leading-snug drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)]">
            {subject.name}
          </h1>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <div className="space-y-1.5">
            <h2 className="text-sm sm:text-base font-extrabold text-[#181a1f] flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#3b8526] shrink-0" />
              <span>Gambaran Umum Modul Semester Ganjil</span>
            </h2>
            <p className="text-sm sm:text-base text-[#2b2d34] leading-relaxed bg-[#faf8f3] p-4 border-2 border-[#cfc6b4]">
              <RichText text={materi.ringkasan} />
            </p>
          </div>

          {/* Interactive Chapter Selector Bar */}
          {modulBab.length > 0 && (
            <div className="pt-2 border-t-2 border-[#e0d8c8] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#181a1f]">
                  Pilih Bab Modul untuk Dipelajari:
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playBlockClick();
                    setViewAllBabs((prev) => !prev);
                  }}
                  className={`px-3 py-1 text-xs font-bold border-2 whitespace-nowrap cursor-pointer transition-colors ${
                    viewAllBabs
                      ? 'bg-[#ffd84d] text-[#14161a] border-[#14161a]'
                      : 'bg-white text-[#181a1f] border-[#2b2d34] hover:bg-[#faf8f3]'
                  }`}
                >
                  {viewAllBabs ? 'Mode Fokus Per Bab' : `Lihat Semua ${modulBab.length} Bab`}
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {modulBab.map((bab, idx) => {
                  const isActive = !viewAllBabs && idx === activeBabIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        playBlockClick();
                        setViewAllBabs(false);
                        setSelectedBabIdx(idx);
                      }}
                      className={`px-3.5 py-2 text-xs font-bold border-2 text-left cursor-pointer transition-all ${
                        isActive
                          ? 'bg-[#3b8526] text-white border-[#14161a] shadow-[0_3px_0_#14161a] -translate-y-0.5'
                          : 'bg-[#ebe5d9] text-[#181a1f] border-[#2b2d34] hover:bg-white'
                      }`}
                    >
                      <span className="font-mono-tabular">
                        Bab {idx + 1}: {bab.babTitle.replace(/^Bab \d+:\s*/i, '').replace(/^Unit \d+:\s*/i, '').replace(/^Pasinaon \d+:\s*/i, '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Rendered Chapters (Single Focus or All Chapters) */}
      {modulBab.length > 0 && (
        <div className="space-y-6">
          {viewAllBabs ? (
            modulBab.map((bab, idx) => (
              <BabCard
                key={idx}
                bab={bab}
                babIndex={idx}
                totalBabs={modulBab.length}
                blockColor={subject.blockColor}
              />
            ))
          ) : (
            currentBab && (
              <>
                <BabCard
                  bab={currentBab}
                  babIndex={activeBabIdx}
                  totalBabs={modulBab.length}
                  blockColor={subject.blockColor}
                />

                {/* Chapter Prev / Next Bar */}
                <div className="mc-panel p-4 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={activeBabIdx === 0}
                    onClick={() => {
                      playBlockClick();
                      setSelectedBabIdx((i) => Math.max(0, i - 1));
                      window.scrollTo({ top: 180, behavior: 'smooth' });
                    }}
                    className="mc-btn-stone px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Bab Sebelumnya</span>
                  </button>

                  <span className="font-mono-tabular text-xs font-bold text-[#4a4d55]">
                    Membaca Bab {activeBabIdx + 1} dari {modulBab.length}
                  </span>

                  {activeBabIdx < modulBab.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        playBlockClick();
                        setSelectedBabIdx((i) => Math.min(modulBab.length - 1, i + 1));
                        window.scrollTo({ top: 180, behavior: 'smooth' });
                      }}
                      className="mc-btn-gold px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <span>Lanjut Bab {activeBabIdx + 2}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        playBlockClick();
                        onStartExam(subject);
                      }}
                      className="mc-btn-emerald px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <Play className="w-4 h-4" />
                      <span>Tamat! Mulai Ujian</span>
                    </button>
                  )}
                </div>
              </>
            )
          )}
        </div>
      )}

      {/* Quick Cheat Sheet: Poin Kunci, Trik SAS & Sumber Resmi */}
      <section className="mc-panel p-6 sm:p-8 space-y-6">
        {/* Poin Kunci Ringkas */}
        <div className="space-y-3">
          <h2 className="text-base sm:text-lg font-extrabold text-[#181a1f] flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#3b8526] shrink-0" />
            <span>Rangkuman Kilat: Poin Wajib Hafal Sebelum Ujian</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {materi.poinKunci.map((poin, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 bg-white p-3.5 border-2 border-[#d4cbb8] text-xs sm:text-sm text-[#1e2024] leading-relaxed"
              >
                <span className="font-mono-tabular font-bold text-xs bg-[#3b8526] text-white px-2 py-0.5 shrink-0 mt-0.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>
                  <RichText text={poin} />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Rumus & Pola Pikir */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#fffbeb] border-2 border-[#b45309] p-5 space-y-3">
            <h2 className="text-base font-extrabold text-[#78350f] flex items-center gap-2">
              <ScrollText className="w-5 h-5 shrink-0" />
              <span>Rumus & Aturan Inti</span>
            </h2>
            <ul className="space-y-2 text-sm text-[#451a03] leading-relaxed">
              {materi.rumusAturan.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-bold text-[#b45309]">•</span>
                  <span>
                    <RichText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#f0fdf4] border-2 border-[#166534] p-5 space-y-3">
            <h2 className="text-base font-extrabold text-[#14532d] flex items-center gap-2">
              <Lightbulb className="w-5 h-5 shrink-0" />
              <span>Pola Pikir & Trik Menjawab Soal SAS</span>
            </h2>
            <ul className="space-y-2 text-sm text-[#14532d] leading-relaxed">
              {materi.polaPikir.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-bold text-[#16a34a]">✓</span>
                  <span>
                    <RichText text={tip} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sumber Resmi Kemendikbud / Kemenag */}
        <div className="pt-4 border-t-2 border-[#d9d1c1] space-y-3">
          <h2 className="text-sm font-extrabold text-[#181a1f] uppercase tracking-wide">
            Sumber Buku & Referensi Resmi Terpercaya
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {materi.sumberResmi.map((src, idx) => (
              <a
                key={idx}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-3.5 bg-white border-2 border-[#2b2d34] hover:bg-[#ffd84d]/25 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#181a1f] truncate">{src.title}</p>
                  <p className="text-xs text-[#5a5d66] truncate">{src.publisher}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-[#3b8526] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
