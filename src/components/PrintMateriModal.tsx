import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileText,
  Loader2,
  Printer,
  Share2,
  X,
} from 'lucide-react';
import type { GeneratedMateriPdf } from '../utils/printMateriPdf';
import {
  canSharePdfFile,
  shareOrSavePdfOnMobile,
  triggerDownloadMateriPdf,
} from '../utils/printMateriPdf';
import { playBlockClick } from '../utils/sound';

interface PrintMateriModalProps {
  isOpen: boolean;
  isGenerating: boolean;
  progressCurrent: number;
  progressTotal: number;
  progressSubjectName: string;
  generatedPdf: GeneratedMateriPdf | null;
  errorMessage: string;
  onClose: () => void;
  onRetry: () => void;
}

export const PrintMateriModal: React.FC<PrintMateriModalProps> = ({
  isOpen,
  isGenerating,
  progressCurrent,
  progressTotal,
  progressSubjectName,
  generatedPdf,
  errorMessage,
  onClose,
  onRetry,
}) => {
  const [actionMsg, setActionMsg] = useState<string>('');
  const supportsShare = useMemo(() => canSharePdfFile(), []);

  if (!isOpen) return null;

  const pct =
    progressTotal > 0 ? Math.min(100, Math.round((progressCurrent / progressTotal) * 100)) : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-materi-title"
    >
      <div className="mc-panel w-full max-w-xl overflow-hidden animate-in fade-in duration-150">
        {/* Dark Header */}
        <div className="bg-[#181a1f] mc-pixel-texture text-white px-5 py-4 border-b-4 border-[#0e1014] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Printer className="w-5 h-5 text-[#ffd84d] shrink-0" />
            <h2
              id="print-materi-title"
              className="font-pixel text-sm sm:text-base text-[#ffd84d] truncate"
            >
              Print Out Materi Lengkap (.PDF)
            </h2>
          </div>
          {!isGenerating && (
            <button
              type="button"
              onClick={() => {
                playBlockClick();
                onClose();
              }}
              aria-label="Tutup jendela Print Out Materi"
              className="p-1 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          {isGenerating && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Loader2 className="w-6 h-6 text-[#3b8526] animate-spin shrink-0" />
                <div>
                  <p className="text-sm sm:text-base font-bold text-[#181a1f]">
                    Menyusun 1 File PDF Seluruh {progressTotal || 13} Mata Pelajaran...
                  </p>
                  <p className="text-xs text-[#5a5d66]">
                    Memformat materi: <strong className="text-[#181a1f]">{progressSubjectName}</strong>{' '}
                    ({progressCurrent}/{progressTotal}) · Maksimal 2 halaman per mapel
                  </p>
                </div>
              </div>

              <div className="w-full h-5 bg-[#e6dfd1] border-2 border-[#181a1f] overflow-hidden">
                <div
                  className="h-full bg-[#3b8526] transition-all duration-150"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <p className="text-xs text-[#4a4d55] font-mono-tabular text-right font-bold">
                {pct}% selesai
              </p>
            </div>
          )}

          {!isGenerating && errorMessage && (
            <div className="space-y-4">
              <div className="bg-red-50 border-2 border-red-700 p-4 text-sm text-red-900 font-semibold">
                {errorMessage}
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playBlockClick();
                    onClose();
                  }}
                  className="mc-btn-stone px-4 py-2 text-xs font-bold cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playBlockClick();
                    onRetry();
                  }}
                  className="mc-btn-emerald px-4 py-2 text-xs font-bold cursor-pointer"
                >
                  Coba Lagi
                </button>
              </div>
            </div>
          )}

          {!isGenerating && !errorMessage && generatedPdf && (
            <div className="space-y-4">
              <div className="bg-[#f0fdf4] border-2 border-[#166534] p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#166534] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs sm:text-sm text-[#14532d]">
                  <p className="font-bold">
                    1 File PDF Berhasil Disusun & Diunduh Otomatis!
                  </p>
                  <p className="font-mono-tabular text-xs break-all text-[#1e4d12]">
                    {generatedPdf.filename} · Total {generatedPdf.totalPages} Halaman A4 (Maks. 2
                    halaman per mapel)
                  </p>
                </div>
              </div>

              {/* Compact per-subject page verification grid */}
              <div className="mc-panel-subtle p-3.5 space-y-2">
                <p className="text-xs font-extrabold text-[#181a1f] flex items-center gap-1.5 uppercase tracking-wide">
                  <FileText className="w-4 h-4 text-[#3b8526]" />
                  <span>
                    Ringkasan Halaman {generatedPdf.subjectSummaries.length} Mapel di Dalam File
                    PDF:
                  </span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                  {generatedPdf.subjectSummaries.map((item, idx) => (
                    <div
                      key={item.subjectId}
                      className="flex items-center justify-between bg-white px-2.5 py-1.5 border border-[#cfc6b4]"
                    >
                      <span className="font-semibold text-[#181a1f] truncate pr-2">
                        {String(idx + 1).padStart(2, '0')}. {item.subjectName}
                      </span>
                      <span className="font-mono-tabular font-bold text-[#166534] shrink-0">
                        {item.pages} Hal.
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {actionMsg && (
                <p className="text-xs font-bold text-[#166534]" role="status">
                  {actionMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    playBlockClick();
                    onClose();
                  }}
                  className="mc-btn-stone px-4 py-2 text-xs font-bold cursor-pointer"
                >
                  Selesai / Tutup
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  {supportsShare && (
                    <button
                      type="button"
                      onClick={async () => {
                        playBlockClick();
                        const res = await shareOrSavePdfOnMobile(
                          generatedPdf.blob,
                          generatedPdf.filename
                        );
                        if (res === 'shared') {
                          setActionMsg('File PDF berhasil dikirim / disimpan melalui menu HP.');
                        } else if (res === 'downloaded') {
                          setActionMsg('File PDF sedang diunduh ulang ke penyimpanan HP.');
                        }
                      }}
                      className="mc-btn-gold px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>Simpan / Bagikan HP</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      playBlockClick();
                      triggerDownloadMateriPdf(generatedPdf.blob, generatedPdf.filename);
                      setActionMsg('File PDF sedang diunduh ulang ke perangkat.');
                    }}
                    className="mc-btn-emerald px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Unduh Ulang (.PDF)</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
