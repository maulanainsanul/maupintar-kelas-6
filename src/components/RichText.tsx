import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

function formatMathSegment(raw: string, keyPrefix: string): React.ReactNode {
  const cleaned = raw
    .replace(/\\div/g, '÷')
    .replace(/\\times/g, '×')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\\s+/g, ' ')
    .replace(/O_2/g, 'O₂')
    .replace(/CO_2/g, 'CO₂')
    .replace(/H_2O/g, 'H₂O')
    .replace(/N_2/g, 'N₂');

  return (
    <span key={keyPrefix} className="font-mono-tabular font-semibold">
      {cleaned}
    </span>
  );
}

function renderWithArabic(segment: string, keyPrefix: string): React.ReactNode[] {
  const parts = segment.split(/([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\s]*[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\s]*)/g);
  return parts.map((part, idx) => {
    if (/[\u0600-\u06FF]/.test(part)) {
      return (
        <span
          key={`${keyPrefix}-ar-${idx}`}
          dir="rtl"
          lang="ar"
          className="inline-block font-semibold text-[1.2em] leading-relaxed px-1 text-emerald-950"
        >
          {part}
        </span>
      );
    }
    return <React.Fragment key={`${keyPrefix}-tx-${idx}`}>{part}</React.Fragment>;
  });
}

export const RichText: React.FC<RichTextProps> = ({ text, className = '' }) => {
  const segments = text.split(/(\$[^$]+\$)/g);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.startsWith('$') && seg.endsWith('$') && seg.length >= 2) {
          return formatMathSegment(seg.slice(1, -1), `m-${idx}`);
        }
        return <React.Fragment key={`t-${idx}`}>{renderWithArabic(seg, `a-${idx}`)}</React.Fragment>;
      })}
    </span>
  );
};
