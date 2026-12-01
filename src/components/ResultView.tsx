import React, { useState } from 'react';
import {
  CheckCircle2,
  CloudCheck,
  Download,
  Eye,
  Home,
  Lock,
  Share2,
  ShieldAlert,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import type { LocalExamResult } from '../types';
import { playBlockClick } from '../utils/sound';
import {
  canSharePngFile,
  shareOrSavePngOnMobile,
  triggerDownloadPng,
} from '../utils/certificatePng';
import { RichText } from './RichText';

interface ResultViewProps {
  result: LocalExamResult;
  onFinishToHome: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ result, onFinishToHome }) => {
  const [showPreviewModal, setShowPreviewModal] = useState<boolean>(false);
  const [filterReview, setFilterReview] = useState<'all' | 'wrong'>('all');
  const [actionNotice, setActionNotice] = useState<string>('');
  const supportsMobileShare = canSharePngFile();

  const isPass = result.score >= 80 && result.cheatCount === 0;
  const isMid = result.score >= 70 && !isPass;
  const optionLetters = ['A', 'B', 'C', 'D'];

  const filteredReviews =
    filterReview === 'wrong'
      ? result.reviews.filter((r) => !r.isCorrect)
      : result.reviews;

  return (
    <div className="space-y-6">
      {/* Main Score Summary Panel */}
      <section className="mc-panel overflow-hidden">
        <div className="bg-[#181a1f] mc-pixel-texture text-white px-6 py-5 border-b-3 border-[#ffd84d] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/logo_maupintar_282e2273.png"
              alt="Logo MauPintar"
              referrerPolicy="no-referrer"
              className="w-12 h-12 object-contain bg-white p-0.5 border-2 border-[#ffd84d] mc-float"
            />
            <div>
              <div className="font-pixel text-sm sm:text-base text-[#ffd84d]">
                HASIL SIMULASI SAS · UJIAN MAU PINTAR
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                {result.studentName} (Kelas 6 SD) · {result.subjectName} · Percobaan ke-
                {result.attemptNumber}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold">
            <CloudCheck
              className={`w-4 h-4 ${
                result.syncedToDrive
                  ? 'text-[#7be25c]'
                  : result.isSyncingToServer
                    ? 'text-[#ffd84d] animate-pulse'
                    : 'text-[#ffd84d]'
              }`}
            />
            <span className="text-slate-200">
              {result.syncedToDrive
                ? 'Tersinkronisasi ke Google Drive'
                : result.isSyncingToServer
                  ? 'Menyimpan & Menyinkronkan ke Server...'
                  : 'Tersimpan di Server & Cadangan Lokal'}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Score Block */}
          <div
            className={`lg:col-span-4 p-6 text-center border-3 border-[#14161a] text-white mc-pixel-texture shadow-[4px_4px_0_rgba(20,22,26,0.3)] ${
              isPass ? 'bg-[#3b8526]' : isMid ? 'bg-amber-700' : 'bg-red-700'
            }`}
          >
            <div className="text-xs font-bold text-[#ffd84d] uppercase tracking-wider">
              Nilai Akhir Kamu
            </div>
            <div className="font-mono-tabular text-6xl sm:text-7xl font-extrabold my-2">
              {result.score}
            </div>
            <div className="text-sm font-semibold">
              Benar <span className="font-mono-tabular">{result.correctCount}</span> · Salah{' '}
              <span className="font-mono-tabular">{result.wrongCount}</span> dari{' '}
              <span className="font-mono-tabular">{result.totalQuestions}</span> soal
            </div>
          </div>

          {/* Readiness & Honesty & PNG Actions */}
          <div className="lg:col-span-8 space-y-4">
            <div
              className={`p-4 border-2 ${
                isPass
                  ? 'bg-[#f0fdf4] border-[#166534] text-[#14532d]'
                  : isMid
                    ? 'bg-[#fffbeb] border-[#b45309] text-[#78350f]'
                    : 'bg-[#fef2f2] border-[#991b1b] text-[#7f1d1d]'
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-wide opacity-80">
                Keterangan Kesiapan Ujian Besok
              </div>
              <div className="font-pixel text-lg sm:text-xl mt-1">{result.readinessStatus}</div>
              <p className="text-xs sm:text-sm mt-1">
                {isPass
                  ? 'Pertahankan fokus, kejujuran, dan ketelitianmu saat SAS besok!'
                  : isMid
                    ? 'Nilaimu sudah cukup baik, perbaiki soal yang masih keliru dan jaga kejujuran tanpa berpindah tab.'
                    : 'Ayo baca ulang Materi Inti dan coba simulasi kembali agar nilaimu minimal 80.'}
              </p>
            </div>

            {/* Honesty Log Box */}
            <div className="p-4 bg-[#faf8f3] border-2 border-[#cfc6b4] space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#181a1f] flex items-center gap-2">
                  {result.cheatCount === 0 ? (
                    <ShieldCheck className="w-5 h-5 text-[#3b8526]" />
                  ) : (
                    <ShieldAlert className="w-5 h-5 text-red-700" />
                  )}
                  <span>Laporan Kejujuran (Pengawas Ujian)</span>
                </span>
                <span
                  className={`font-mono-tabular text-xs font-bold px-2.5 py-1 border ${
                    result.cheatCount === 0
                      ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
                      : 'bg-red-100 text-red-900 border-red-400'
                  }`}
                >
                  {result.cheatCount} Pelanggaran
                </span>
              </div>

              {result.cheatCount === 0 ? (
                <p className="text-xs text-emerald-800 font-medium">
                  Luar biasa! Tidak tercatat keluar tab, keluar layar penuh, atau penyalinan teks
                  selama ujian berlangsung.
                </p>
              ) : (
                <ul className="space-y-1 text-xs text-red-800 max-h-28 overflow-y-auto">
                  {result.violations.map((v, idx) => (
                    <li key={idx} className="font-mono-tabular">
                      [{new Date(v.timestamp).toLocaleTimeString('id-ID')}] {v.detail}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Sealed PNG Proof Notice & Inline Thumbnail */}
            {result.pngDataUrl && (
              <div className="p-3.5 bg-[#f4f1ea] border-2 border-[#2b2d34] flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    playBlockClick();
                    setShowPreviewModal(true);
                  }}
                  className="shrink-0 border-2 border-[#181a1f] bg-white hover:opacity-90 transition-opacity cursor-pointer"
                  title="Klik untuk memperbesar kartu bukti nilai tersegel"
                >
                  <img
                    src={result.pngDataUrl}
                    alt="Kartu Bukti Nilai Tersegel MauPintar"
                    className="w-20 h-26 object-cover"
                  />
                </button>
                <div className="flex-1 space-y-1 text-xs text-[#2b2d34]">
                  <div className="font-bold text-[#181a1f] flex flex-wrap items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#1b3b8c]" />
                    <span>
                      {result.autoDownloadStatus === 'downloaded'
                        ? 'Foto Bukti (.PNG) Otomatis Diunduh & Tersegel Stempel MauPintar'
                        : 'Kartu Bukti (.PNG) Siap Diunduh (Tersegel Stempel MauPintar)'}
                    </span>
                  </div>
                  <p className="text-[#4a4d55] leading-relaxed">
                    Dilengkapi stempel resmi MauPintar, watermark berlapis, dan kode segel{' '}
                    <span className="font-mono-tabular font-bold text-[#1b3b8c]">
                      {result.securitySealCode || 'TERVERIFIKASI'}
                    </span>{' '}
                    anti-edit AI. Jika unduhan otomatis ditahan browser HP, tekan tombol{' '}
                    <strong>Unduh Foto (.PNG)</strong> atau tekan tahan gambar pratinjau.
                  </p>
                  {actionNotice && (
                    <p className="font-bold text-[#3b8526]">{actionNotice}</p>
                  )}
                </div>
              </div>
            )}

            {/* PNG Backup + Main Back Action */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {result.pngDataUrl && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      playBlockClick();
                      setShowPreviewModal(true);
                    }}
                    className="mc-btn-stone px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Pratinjau Kartu Nilai</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playBlockClick();
                      if (result.pngDataUrl) {
                        const dl = triggerDownloadPng(result.pngDataUrl, result);
                        setActionNotice(
                          dl.triggered
                            ? `Unduhan dimulai: ${dl.filename}`
                            : 'Browser menahan unduhan. Coba tombol Simpan/Bagikan atau tekan tahan pratinjau.'
                        );
                      }
                    }}
                    className="mc-btn-gold px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Unduh Foto (.PNG)</span>
                  </button>
                  {supportsMobileShare && (
                    <button
                      type="button"
                      onClick={() => {
                        playBlockClick();
                        if (result.pngDataUrl) {
                          void shareOrSavePngOnMobile(result.pngDataUrl, result).then((status) => {
                            if (status === 'shared') {
                              setActionNotice('Foto berhasil dibagikan / disimpan melalui menu HP.');
                            } else if (status === 'downloaded') {
                              setActionNotice('Unduhan foto (.PNG) telah dijalankan.');
                            }
                          });
                        }
                      }}
                      className="mc-btn-stone px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>Simpan / Bagikan HP</span>
                    </button>
                  )}
                </>
              )}

              <button
                type="button"
                onClick={() => {
                  playBlockClick();
                  onFinishToHome();
                }}
                className="mc-btn-emerald px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer ml-auto"
              >
                <Home className="w-4 h-4" />
                <span>Selesai / Ganti Mapel</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full Question-by-Question Review & Explanation */}
      <section className="mc-panel p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-[#d9d1c1]">
          <div>
            <h2 className="font-pixel text-lg sm:text-xl text-[#181a1f]">
              Pembahasan Lengkap Per Soal
            </h2>
            <p className="text-xs sm:text-sm text-[#5a5d66]">
              Pelajari kunci jawaban dan penjelasan setiap soal agar makin paham.
            </p>
          </div>

          <div className="flex items-center gap-1 bg-[#e5dfd3] p-1 border-2 border-[#2b2d34]">
            <button
              type="button"
              onClick={() => setFilterReview('all')}
              className={`px-3 py-1.5 text-xs font-bold cursor-pointer ${
                filterReview === 'all' ? 'bg-[#181a1f] text-[#ffd84d]' : 'text-[#181a1f]'
              }`}
            >
              Semua ({result.reviews.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterReview('wrong')}
              className={`px-3 py-1.5 text-xs font-bold cursor-pointer ${
                filterReview === 'wrong' ? 'bg-red-700 text-white' : 'text-[#181a1f]'
              }`}
            >
              Hanya Salah ({result.wrongCount})
            </button>
          </div>
        </div>

        {filteredReviews.length === 0 ? (
          <div className="p-6 text-center bg-[#f0fdf4] border-2 border-[#3b8526] text-sm font-bold text-[#14532d]">
            Hebat! Tidak ada jawaban yang salah pada sesi ini.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredReviews.map((item, idx) => (
              <article
                key={`${item.questionId}-${idx}`}
                className="bg-white border-2 border-[#cfc6b4] p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tabular text-xs font-bold bg-[#181a1f] text-white px-2.5 py-1">
                    Soal #{item.originalNumber}
                  </span>
                  {item.isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Jawaban Benar</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-red-700">
                      <XCircle className="w-4 h-4 text-red-600" />
                      <span>
                        {item.selectedIndex === null ? 'Tidak Dijawab' : 'Jawaban Kurang Tepat'}
                      </span>
                    </span>
                  )}
                </div>

                <div className="text-sm sm:text-base font-semibold text-[#181a1f] leading-relaxed whitespace-pre-line">
                  <RichText text={item.question} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                  {item.options.map((opt, oIdx) => {
                    const isAnswer = oIdx === item.correctIndex;
                    const isUserPick = oIdx === item.selectedIndex;
                    let cls = 'bg-[#faf8f3] border-[#d9d1c1] text-[#3a3d46]';
                    if (isAnswer) {
                      cls = 'bg-[#e6f5df] border-[#3b8526] text-[#14532d] font-bold';
                    } else if (isUserPick && !isAnswer) {
                      cls = 'bg-red-50 border-red-400 text-red-900 font-semibold';
                    }
                    return (
                      <div key={oIdx} className={`p-2.5 border-2 flex items-start gap-2 ${cls}`}>
                        <span className="font-mono-tabular font-bold shrink-0">
                          {optionLetters[oIdx]}.
                        </span>
                        <span>
                          <RichText text={opt} />
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="p-3 bg-[#fffbeb] border border-amber-300 text-xs sm:text-sm text-[#451a03] leading-relaxed">
                  <strong>Pembahasan: </strong>
                  <RichText text={item.explanation} />
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* PNG Preview Modal */}
      {showPreviewModal && result.pngDataUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181a1f]/85 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="mc-panel w-full max-w-lg overflow-hidden my-auto">
            <div className="bg-[#181a1f] text-white px-5 py-3 flex items-center justify-between">
              <span className="font-pixel text-sm text-[#ffd84d]">
                Pratinjau Kartu Nilai (.PNG)
              </span>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="p-1 text-slate-300 hover:text-white cursor-pointer"
                aria-label="Tutup pratinjau"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-[#e5dfd3] flex justify-center">
              <img
                src={result.pngDataUrl}
                alt="Pratinjau Kartu Bukti Nilai Ujian Mau Pintar"
                className="max-h-[70vh] w-auto border-2 border-[#181a1f]"
              />
            </div>
            <div className="p-4 flex items-center justify-end gap-3 bg-[#f4f1ea] border-t-2 border-[#cfc6b4]">
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="mc-btn-stone px-4 py-2 text-xs font-bold cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  if (result.pngDataUrl) triggerDownloadPng(result.pngDataUrl, result);
                }}
                className="mc-btn-emerald px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Unduh Foto (.PNG)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
