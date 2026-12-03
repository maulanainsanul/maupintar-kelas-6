import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

function formatMathSegment(raw: string, keyPrefix: string): React.ReactNode {
  const cleaned = raw
    .replace(/\\div/g, '÷')
    .replace(/\\times/g, '×')
    .replace(/\\implies/g, '⇒')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\approx/g, '≈')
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
  const parts = segment.split(
    /([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\s]*[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\s]*)/g
  );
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

function renderInlineRich(text: string, keyPrefix = 'rt'): React.ReactNode {
  const segments = text.split(/(\$[^$]+\$)/g);
  return segments.map((seg, idx) => {
    if (seg.startsWith('$') && seg.endsWith('$') && seg.length >= 2) {
      return formatMathSegment(seg.slice(1, -1), `${keyPrefix}-m-${idx}`);
    }
    return (
      <React.Fragment key={`${keyPrefix}-t-${idx}`}>
        {renderWithArabic(seg, `${keyPrefix}-a-${idx}`)}
      </React.Fragment>
    );
  });
}

type ParsedBlock =
  | { kind: 'text'; content: string }
  | { kind: 'table'; headers: string[]; rows: string[][] };

function isTableSeparatorLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.startsWith('|')) return false;
  const cells = trimmed
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|');
  return cells.length > 0 && cells.every((c) => /^\s*:?-{2,}:?\s*$/.test(c));
}

function parsePipeRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function parseBlocks(text: string): ParsedBlock[] {
  const lines = text.split('\n');
  const blocks: ParsedBlock[] = [];
  let textBuffer: string[] = [];

  const flushText = () => {
    const joined = textBuffer.join('\n').trim();
    if (joined) blocks.push({ kind: 'text', content: joined });
    textBuffer = [];
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const nextLine = i + 1 < lines.length ? lines[i + 1] : '';

    if (line.trim().startsWith('|') && isTableSeparatorLine(nextLine)) {
      flushText();
      const headers = parsePipeRow(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parsePipeRow(lines[i]));
        i += 1;
      }
      blocks.push({ kind: 'table', headers, rows });
      continue;
    }

    textBuffer.push(line);
    i += 1;
  }

  flushText();
  return blocks;
}

export const RichText: React.FC<RichTextProps> = ({ text, className = '' }) => {
  const hasMarkdownTable = text.includes('\n|') || text.trimStart().startsWith('|');

  if (!hasMarkdownTable) {
    return <span className={`whitespace-pre-line ${className}`}>{renderInlineRich(text)}</span>;
  }

  const blocks = parseBlocks(text);
  const onlyText = blocks.every((b) => b.kind === 'text');
  if (onlyText) {
    return <span className={`whitespace-pre-line ${className}`}>{renderInlineRich(text)}</span>;
  }

  return (
    <div className={`space-y-3 ${className}`}>
      {blocks.map((block, bIdx) => {
        if (block.kind === 'text') {
          return (
            <p key={`blk-${bIdx}`} className="whitespace-pre-line">
              {renderInlineRich(block.content, `b-${bIdx}`)}
            </p>
          );
        }

        return (
          <div key={`tbl-${bIdx}`} className="overflow-x-auto border-2 border-[#181a1f] shadow-[3px_3px_0_rgba(24,26,31,0.18)]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#181a1f] text-[#ffd84d]">
                  {block.headers.map((header, hIdx) => (
                    <th
                      key={`h-${hIdx}`}
                      className="px-3 py-2 font-bold border-b-2 border-r border-[#333845] last:border-r-0"
                    >
                      {renderInlineRich(header, `th-${bIdx}-${hIdx}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rIdx) => (
                  <tr
                    key={`r-${rIdx}`}
                    className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#f4f1ea]'}
                  >
                    {block.headers.map((_, cIdx) => (
                      <td
                        key={`c-${cIdx}`}
                        className="px-3 py-2 text-[#181a1f] font-medium border-b border-r border-[#cfc6b4] last:border-r-0 align-top"
                      >
                        {renderInlineRich(row[cIdx] ?? '', `td-${bIdx}-${rIdx}-${cIdx}`)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
};
