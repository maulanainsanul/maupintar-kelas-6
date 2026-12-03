import { jsPDF } from 'jspdf';
import { SUBJECTS } from '../data/subjects';
import type { ModulBab, SubjectInfo } from '../types';
import { preloadCertificateLogo } from './certificatePng';

const A4_WIDTH_PX = 1240; // ~150 DPI A4 width
const A4_HEIGHT_PX = 1754; // ~150 DPI A4 height
const MARGIN_X = 32;
const CONTENT_W = A4_WIDTH_PX - MARGIN_X * 2; // 1176 px
const FOOTER_H = 34;

const ARABIC_RUN_RE =
  /([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:\s+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*)/g;

export const PRINT_MATERI_FILENAME = 'Modul_Print_Out_Lengkap_SAS_Kelas6_MauPintar.pdf';

export interface SubjectPageSummary {
  subjectId: string;
  subjectCode: string;
  subjectName: string;
  pages: number;
}

export interface GeneratedMateriPdf {
  blob: Blob;
  filename: string;
  totalPages: number;
  subjectSummaries: SubjectPageSummary[];
}

export function cleanPrintText(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/\$([^$]+)\$/g, (_, inner: string) =>
      inner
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
        .replace(/N_2/g, 'N₂')
        .trim()
    )
    .replace(/\\div/g, '÷')
    .replace(/\\times/g, '×')
    .replace(/\\implies/g, '⇒')
    .replace(/O_2/g, 'O₂')
    .replace(/CO_2/g, 'CO₂')
    .replace(/H_2O/g, 'H₂O')
    .replace(/N_2/g, 'N₂')
    .replace(/->/g, '→')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((ln) => ln.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

interface TextSegment {
  text: string;
  isArabic: boolean;
}

interface WrappedLine {
  segments: TextSegment[];
  width: number;
}

function splitMixedSegments(text: string): TextSegment[] {
  const cleaned = cleanPrintText(text);
  if (!cleaned) return [];
  const rawParts = cleaned.split(ARABIC_RUN_RE);
  const result: TextSegment[] = [];
  for (const part of rawParts) {
    if (!part) continue;
    const isArabic = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(
      part
    );
    if (isArabic) {
      result.push({ text: part.trim(), isArabic: true });
    } else {
      result.push({ text: part, isArabic: false });
    }
  }
  return result;
}

function makeFont(fontPx: number, bold = false, isArabic = false, mono = false): string {
  const weight = bold ? '700' : '500';
  if (isArabic) {
    return `600 ${Math.round(fontPx * 1.18)}px "Noto Naskh Arabic", "Times New Roman", serif`;
  }
  if (mono) {
    return `${weight} ${fontPx}px "JetBrains Mono", monospace`;
  }
  return `${weight} ${fontPx}px "Plus Jakarta Sans", Arial, sans-serif`;
}

function tokenizeSegmentsForWrap(segments: TextSegment[]): TextSegment[] {
  const tokens: TextSegment[] = [];
  for (const seg of segments) {
    if (seg.isArabic) {
      tokens.push(seg);
      continue;
    }
    const words = seg.text.split(/(\s+)/);
    for (const w of words) {
      if (w) tokens.push({ text: w, isArabic: false });
    }
  }
  return tokens;
}

function measureAndWrapMixedText(
  ctx: CanvasRenderingContext2D,
  rawText: string,
  maxWidth: number,
  fontPx: number,
  bold = false,
  mono = false
): WrappedLine[] {
  const cleaned = cleanPrintText(rawText);
  if (!cleaned) return [];

  const paragraphs = cleaned.split('\n');
  const allLines: WrappedLine[] = [];

  const measureSeg = (seg: TextSegment): number => {
    ctx.font = makeFont(fontPx, bold, seg.isArabic, mono);
    const pad = seg.isArabic ? 6 : 0;
    return ctx.measureText(seg.text).width + pad;
  };

  for (const para of paragraphs) {
    const trimmedPara = para.trim();
    if (!trimmedPara) {
      allLines.push({ segments: [], width: 0 });
      continue;
    }

    const tokens = tokenizeSegmentsForWrap(splitMixedSegments(trimmedPara));
    if (tokens.length === 0) continue;

    let currentSegments: TextSegment[] = [];
    let currentWidth = 0;

    for (const token of tokens) {
      const isSpaceOnly = !token.isArabic && /^\s+$/.test(token.text);
      if (isSpaceOnly && currentSegments.length === 0) continue;

      const tokenWidth = measureSeg(token);

      if (currentSegments.length > 0 && currentWidth + tokenWidth > maxWidth) {
        while (
          currentSegments.length > 0 &&
          !currentSegments[currentSegments.length - 1].isArabic &&
          /^\s+$/.test(currentSegments[currentSegments.length - 1].text)
        ) {
          const removed = currentSegments.pop()!;
          currentWidth -= measureSeg(removed);
        }
        allLines.push({ segments: currentSegments, width: Math.max(0, currentWidth) });
        currentSegments = [];
        currentWidth = 0;
        if (isSpaceOnly) continue;
      }

      if (token.isArabic && currentSegments.length > 0) {
        const prev = currentSegments[currentSegments.length - 1];
        if (prev.isArabic || !/\s$/.test(prev.text)) {
          const sp: TextSegment = { text: ' ', isArabic: false };
          const spW = measureSeg(sp);
          currentSegments.push(sp);
          currentWidth += spW;
        }
      }

      currentSegments.push(token);
      currentWidth += tokenWidth;
    }

    if (currentSegments.length > 0) {
      while (
        currentSegments.length > 0 &&
        !currentSegments[currentSegments.length - 1].isArabic &&
        /^\s+$/.test(currentSegments[currentSegments.length - 1].text)
      ) {
        const removed = currentSegments.pop()!;
        currentWidth -= measureSeg(removed);
      }
      if (currentSegments.length > 0) {
        allLines.push({ segments: currentSegments, width: Math.max(0, currentWidth) });
      }
    }
  }

  return allLines;
}

function drawWrappedLines(
  ctx: CanvasRenderingContext2D,
  lines: WrappedLine[],
  startX: number,
  startY: number,
  lineHeight: number,
  fontPx: number,
  color: string,
  bold = false,
  mono = false,
  arabicColor = '#064e3b'
): void {
  ctx.save();
  ctx.textBaseline = 'top';
  let y = startY;

  for (const line of lines) {
    let x = startX;
    for (const seg of line.segments) {
      ctx.font = makeFont(fontPx, bold, seg.isArabic, mono);
      if (seg.isArabic) {
        const m = ctx.measureText(seg.text).width;
        ctx.fillStyle = arabicColor;
        ctx.direction = 'rtl';
        ctx.textAlign = 'right';
        ctx.fillText(seg.text, x + m + 3, y - fontPx * 0.14);
        ctx.direction = 'ltr';
        ctx.textAlign = 'left';
        x += m + 6;
      } else {
        ctx.fillStyle = color;
        ctx.direction = 'ltr';
        ctx.textAlign = 'left';
        ctx.fillText(seg.text, x, y);
        x += ctx.measureText(seg.text).width;
      }
    }
    y += lineHeight;
  }
  ctx.restore();
}

// Atomic flow blocks so chapters can split gracefully at item boundaries across Page 1 -> Page 2
type FlowBlock =
  | { kind: 'overview'; text: string }
  | { kind: 'bab_header'; babIndex: number; totalBabs: number; bab: ModulBab }
  | { kind: 'bab_table'; babIndex: number; title?: string; headers: string[]; rows: string[][] }
  | { kind: 'bab_detail'; numLabel: string; text: string }
  | { kind: 'bab_examples'; examples: Array<{ judul: string; isi: string }> }
  | { kind: 'bab_rules'; babIndex: number; rules: string[] }
  | { kind: 'poin_kunci'; points: string[] }
  | { kind: 'rumus_pola'; rumus: string[]; pola: string[] }
  | { kind: 'sumber_resmi'; sources: Array<{ title: string; publisher: string; url: string }> };

function buildSubjectFlowBlocks(subject: SubjectInfo): FlowBlock[] {
  const blocks: FlowBlock[] = [];
  const { materi } = subject;

  blocks.push({ kind: 'overview', text: materi.ringkasan });

  const babs = materi.modulBab || [];
  babs.forEach((bab, idx) => {
    blocks.push({
      kind: 'bab_header',
      babIndex: idx,
      totalBabs: babs.length,
      bab,
    });
    if (bab.tabelMateri && bab.tabelMateri.rows.length > 0) {
      blocks.push({
        kind: 'bab_table',
        babIndex: idx,
        title: bab.tabelMateri.judul,
        headers: bab.tabelMateri.headers,
        rows: bab.tabelMateri.rows,
      });
    } else {
      if (bab.materiDetail && bab.materiDetail.length > 0) {
        bab.materiDetail.forEach((detail, dIdx) => {
          blocks.push({
            kind: 'bab_detail',
            numLabel: String(dIdx + 1).padStart(2, '0'),
            text: detail,
          });
        });
      }
      if (bab.contohNyata && bab.contohNyata.length > 0) {
        blocks.push({
          kind: 'bab_examples',
          examples: bab.contohNyata,
        });
      }
    }
    if (bab.rumusAtauAturan && bab.rumusAtauAturan.length > 0) {
      blocks.push({
        kind: 'bab_rules',
        babIndex: idx,
        rules: bab.rumusAtauAturan,
      });
    }
  });

  if ((materi.poinKunci?.length ?? 0) > 0) {
    blocks.push({ kind: 'poin_kunci', points: materi.poinKunci });
  }

  if ((materi.rumusAturan?.length ?? 0) > 0 || (materi.polaPikir?.length ?? 0) > 0) {
    blocks.push({
      kind: 'rumus_pola',
      rumus: materi.rumusAturan || [],
      pola: materi.polaPikir || [],
    });
  }

  if ((materi.sumberResmi?.length ?? 0) > 0) {
    blocks.push({ kind: 'sumber_resmi', sources: materi.sumberResmi });
  }

  return blocks;
}

interface RenderMetrics {
  bodyPx: number;
  lineH: number;
  smallPx: number;
  smallLineH: number;
  titlePx: number;
  pad: number;
  gap: number;
}

function getMetrics(scale: number): RenderMetrics {
  const bodyPx = Math.max(11.5, 22.9 * scale);
  const smallPx = Math.max(10.8, 20.8 * scale);
  return {
    bodyPx,
    lineH: Math.round(bodyPx * 1.15 * 10) / 10,
    smallPx,
    smallLineH: Math.round(smallPx * 1.15 * 10) / 10,
    titlePx: Math.max(13, 22.5 * scale),
    pad: Math.max(4, Math.round(6.5 * scale)),
    gap: Math.max(3, Math.round(5.5 * scale)),
  };
}

function measureOrDrawBlock(
  ctx: CanvasRenderingContext2D,
  block: FlowBlock,
  x: number,
  y: number,
  w: number,
  m: RenderMetrics,
  subject: SubjectInfo,
  draw: boolean
): number {
  const radiusPad = m.pad;

  if (block.kind === 'overview') {
    const headerH = Math.round(m.smallPx + 6);
    const lines = measureAndWrapMixedText(ctx, block.text, w - radiusPad * 2, m.bodyPx, false);
    const boxH = radiusPad * 2 + headerH + lines.length * m.lineH;

    if (draw) {
      ctx.fillStyle = '#faf8f3';
      ctx.fillRect(x, y, w, boxH);
      ctx.fillStyle = subject.blockColor;
      ctx.fillRect(x, y, 6, boxH);
      ctx.strokeStyle = '#2b2d34';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, w, boxH);

      ctx.fillStyle = subject.accentHex;
      ctx.font = makeFont(m.smallPx * 0.92, true);
      ctx.textBaseline = 'top';
      ctx.fillText('GAMBARAN UMUM MODUL SEMESTER GANJIL', x + radiusPad + 4, y + radiusPad - 2);

      drawWrappedLines(
        ctx,
        lines,
        x + radiusPad + 4,
        y + radiusPad + headerH,
        m.lineH,
        m.bodyPx,
        '#1e2024',
        false
      );
    }
    return boxH;
  }

  if (block.kind === 'bab_header') {
    const titleLines = measureAndWrapMixedText(
      ctx,
      block.bab.babTitle,
      w - radiusPad * 2 - 110,
      m.titlePx,
      true
    );
    const subLines = measureAndWrapMixedText(
      ctx,
      block.bab.subtitle,
      w - radiusPad * 2,
      m.smallPx,
      true
    );
    const ringkasLines = measureAndWrapMixedText(
      ctx,
      `Inti Bab: ${block.bab.ringkasanBab}`,
      w - radiusPad * 2,
      m.smallPx,
      false
    );

    const bandH =
      radiusPad * 1.4 +
      titleLines.length * (m.titlePx * 1.25) +
      subLines.length * (m.smallPx * 1.25);
    const subBoxH = radiusPad * 1.3 + ringkasLines.length * m.smallLineH;
    const totalH = bandH + subBoxH;

    if (draw) {
      // Colored chapter banner
      ctx.fillStyle = subject.blockColor;
      ctx.fillRect(x, y, w, bandH);
      ctx.strokeStyle = '#181a1f';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x, y, w, bandH);

      // Badge BAB X/Y top-right
      const badgeW = 94;
      const badgeH = Math.round(m.smallPx + 8);
      ctx.fillStyle = '#181a1f';
      ctx.fillRect(x + w - badgeW - radiusPad, y + radiusPad * 0.65, badgeW, badgeH);
      ctx.strokeStyle = '#ffd84d';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + w - badgeW - radiusPad, y + radiusPad * 0.65, badgeW, badgeH);

      ctx.fillStyle = '#ffd84d';
      ctx.font = makeFont(m.smallPx * 0.88, true, false, true);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        `BAB ${block.babIndex + 1}/${block.totalBabs}`,
        x + w - badgeW / 2 - radiusPad,
        y + radiusPad * 0.65 + badgeH / 2
      );
      ctx.textAlign = 'left';

      drawWrappedLines(
        ctx,
        titleLines,
        x + radiusPad,
        y + radiusPad * 0.65,
        m.titlePx * 1.25,
        m.titlePx,
        '#ffffff',
        true,
        false,
        '#ffd84d'
      );

      drawWrappedLines(
        ctx,
        subLines,
        x + radiusPad,
        y + radiusPad * 0.65 + titleLines.length * (m.titlePx * 1.25) + 2,
        m.smallPx * 1.25,
        m.smallPx,
        '#fef08a',
        true,
        false,
        '#fef08a'
      );

      // Ringkasan strip directly below band
      ctx.fillStyle = '#f4f1ea';
      ctx.fillRect(x, y + bandH, w, subBoxH);
      ctx.strokeStyle = '#2b2d34';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y + bandH, w, subBoxH);

      drawWrappedLines(
        ctx,
        ringkasLines,
        x + radiusPad,
        y + bandH + radiusPad * 0.65,
        m.smallLineH,
        m.smallPx,
        '#181a1f',
        false
      );
    }

    return totalH;
  }

  if (block.kind === 'bab_table') {
    const numCols = Math.max(1, block.headers.length);
    // Proportional column distribution
    let ratios: number[] = [];
    if (numCols === 4) {
      ratios = [0.15, 0.23, 0.36, 0.26];
    } else if (numCols === 3) {
      ratios = [0.24, 0.44, 0.32];
    } else if (numCols === 2) {
      ratios = [0.36, 0.64];
    } else {
      ratios = Array(numCols).fill(1 / numCols);
    }

    const colWidths: number[] = [];
    let allocatedW = 0;
    for (let c = 0; c < numCols - 1; c += 1) {
      const cw = Math.floor(w * ratios[c]);
      colWidths.push(cw);
      allocatedW += cw;
    }
    colWidths.push(w - allocatedW);

    const cellPadX = Math.max(4, Math.round(5 * (m.bodyPx / 18)));
    const cellPadY = Math.max(2.5, Math.round(3.2 * (m.bodyPx / 18)));
    const tableFontPx = Math.max(10.5, m.bodyPx * 0.96);
    // Single line spacing (spasi 1 = 1.15)
    const tableLineH = Math.round(tableFontPx * 1.15 * 10) / 10;
    const headerFontPx = Math.max(10.5, m.smallPx * 0.94);
    const headerLineH = Math.round(headerFontPx * 1.15 * 10) / 10;

    // Optional table title
    let titleH = 0;
    let titleLines: WrappedLine[] = [];
    if (block.title) {
      titleLines = measureAndWrapMixedText(ctx, block.title, w - radiusPad * 2, headerFontPx, true);
      titleH = Math.max(Math.round(headerFontPx * 1.4), titleLines.length * headerLineH + cellPadY * 2);
    }

    // Measure Header Row
    const headerColLines = block.headers.map((h, c) => {
      const availW = colWidths[c] - cellPadX * 2;
      return measureAndWrapMixedText(ctx, h, availW, headerFontPx, true);
    });
    const headerMaxLines = Math.max(...headerColLines.map((ls) => ls.length), 1);
    const headerRowH = Math.max(Math.round(headerFontPx * 1.5), headerMaxLines * headerLineH + cellPadY * 2);

    // Measure Data Rows
    interface MeasuredRow {
      colLines: WrappedLine[][];
      rowH: number;
    }
    const measuredRows: MeasuredRow[] = block.rows.map((row) => {
      const colLines = block.headers.map((_, c) => {
        const text = row[c] || '';
        const availW = colWidths[c] - cellPadX * 2;
        const isBold = c === 0;
        return measureAndWrapMixedText(ctx, text, availW, tableFontPx, isBold);
      });
      const maxLines = Math.max(...colLines.map((ls) => ls.length), 1);
      const rowH = maxLines * tableLineH + cellPadY * 2;
      return { colLines, rowH };
    });

    const totalTableH = titleH + headerRowH + measuredRows.reduce((acc, r) => acc + r.rowH, 0);

    if (draw) {
      let curY = y;

      // Draw Title Bar if present
      if (block.title && titleH > 0) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(x, curY, w, titleH);
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x, curY, w, titleH);

        drawWrappedLines(
          ctx,
          titleLines,
          x + cellPadX * 1.5,
          curY + cellPadY,
          headerLineH,
          headerFontPx,
          '#ffd84d',
          true
        );
        curY += titleH;
      }

      // Draw Header Row
      ctx.fillStyle = '#181a1f';
      ctx.fillRect(x, curY, w, headerRowH);

      let colX = x;
      for (let c = 0; c < numCols; c += 1) {
        const cw = colWidths[c];
        const ls = headerColLines[c];

        drawWrappedLines(
          ctx,
          ls,
          colX + cellPadX,
          curY + cellPadY,
          headerLineH,
          headerFontPx,
          '#ffd84d',
          true
        );

        // Header column vertical separator
        if (c < numCols - 1) {
          ctx.strokeStyle = '#374151';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(colX + cw, curY);
          ctx.lineTo(colX + cw, curY + headerRowH);
          ctx.stroke();
        }

        colX += cw;
      }

      // Outer border around header
      ctx.strokeStyle = '#181a1f';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, curY, w, headerRowH);
      curY += headerRowH;

      // Draw Data Rows with alternating zebra fill
      measuredRows.forEach((r, rIdx) => {
        const isEven = rIdx % 2 === 0;
        ctx.fillStyle = isEven ? '#ffffff' : '#f8fafc';
        ctx.fillRect(x, curY, w, r.rowH);

        let rowColX = x;
        for (let c = 0; c < numCols; c += 1) {
          const cw = colWidths[c];
          const ls = r.colLines[c];
          const isConceptCol = c === 0;
          const fontColor = isConceptCol ? '#1b5e20' : '#1e293b';

          drawWrappedLines(
            ctx,
            ls,
            rowColX + cellPadX,
            curY + cellPadY,
            tableLineH,
            tableFontPx,
            fontColor,
            isConceptCol
          );

          // Vertical separator
          if (c < numCols - 1) {
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(rowColX + cw, curY);
            ctx.lineTo(rowColX + cw, curY + r.rowH);
            ctx.stroke();
          }

          rowColX += cw;
        }

        // Horizontal row divider
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, curY + r.rowH);
        ctx.lineTo(x + w, curY + r.rowH);
        ctx.stroke();

        curY += r.rowH;
      });

      // Outer border around entire table
      ctx.strokeStyle = '#181a1f';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(x, y, w, totalTableH);
    }

    return totalTableH;
  }

  if (block.kind === 'bab_detail') {
    const badgeW = Math.max(26, Math.round(m.smallPx * 2.1));
    const textW = w - radiusPad * 2 - badgeW - 10;
    const lines = measureAndWrapMixedText(ctx, block.text, textW, m.bodyPx, false);
    const minBadgeH = Math.round(m.smallPx + 8);
    const contentH = Math.max(minBadgeH, lines.length * m.lineH);
    const boxH = contentH + radiusPad * 1.1;

    if (draw) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x, y, w, boxH);
      ctx.strokeStyle = '#d1c8b7';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, w, boxH);

      // Left number chip
      const chipY = y + radiusPad * 0.55;
      ctx.fillStyle = '#181a1f';
      ctx.fillRect(x + radiusPad * 0.8, chipY, badgeW, minBadgeH);
      ctx.fillStyle = '#ffd84d';
      ctx.font = makeFont(m.smallPx * 0.86, true, false, true);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(block.numLabel, x + radiusPad * 0.8 + badgeW / 2, chipY + minBadgeH / 2);
      ctx.textAlign = 'left';

      drawWrappedLines(
        ctx,
        lines,
        x + radiusPad * 0.8 + badgeW + 10,
        y + radiusPad * 0.52,
        m.lineH,
        m.bodyPx,
        '#181a1f',
        false
      );
    }
    return boxH;
  }

  if (block.kind === 'bab_examples') {
    const cols = block.examples.length > 1 ? 2 : 1;
    const colGap = 10;
    const colW = cols === 2 ? (w - colGap) / 2 : w;

    const measuredCards = block.examples.map((ex) => {
      const titleLines = measureAndWrapMixedText(ctx, ex.judul, colW - radiusPad * 1.6, m.smallPx, true);
      const bodyLines = measureAndWrapMixedText(ctx, ex.isi, colW - radiusPad * 1.6, m.smallPx, false);
      const h =
        radiusPad * 1.2 +
        titleLines.length * m.smallLineH +
        4 +
        bodyLines.length * m.smallLineH;
      return { ex, titleLines, bodyLines, h };
    });

    let totalH = 0;
    const rowCount = Math.ceil(measuredCards.length / cols);
    for (let r = 0; r < rowCount; r += 1) {
      const left = measuredCards[r * cols];
      const right = cols === 2 ? measuredCards[r * cols + 1] : undefined;
      const rowH = Math.max(left.h, right ? right.h : 0);
      if (draw) {
        const pair = right ? [left, right] : [left];
        pair.forEach((card, cIdx) => {
          const cx = x + cIdx * (colW + colGap);
          const cy = y + totalH;
          ctx.fillStyle = '#fefce8';
          ctx.fillRect(cx, cy, colW, rowH);
          ctx.strokeStyle = '#ca8a04';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(cx, cy, colW, rowH);

          drawWrappedLines(
            ctx,
            card.titleLines,
            cx + radiusPad * 0.8,
            cy + radiusPad * 0.55,
            m.smallLineH,
            m.smallPx,
            '#854d0e',
            true
          );
          drawWrappedLines(
            ctx,
            card.bodyLines,
            cx + radiusPad * 0.8,
            cy + radiusPad * 0.55 + card.titleLines.length * m.smallLineH + 3,
            m.smallLineH,
            m.smallPx,
            '#1e2024',
            false
          );
        });
      }
      totalH += rowH + (r < rowCount - 1 ? 8 : 0);
    }
    return totalH;
  }

  if (block.kind === 'bab_rules') {
    const headerH = Math.round(m.smallPx * 1.3);
    const wrappedRules = block.rules.map((r) =>
      measureAndWrapMixedText(ctx, `▸ ${r}`, w - radiusPad * 2, m.smallPx, true)
    );
    const rulesLinesH = wrappedRules.reduce((acc, ls) => acc + ls.length * m.smallLineH + 2, 0);
    const boxH = radiusPad * 1.2 + headerH + rulesLinesH;

    if (draw) {
      ctx.fillStyle = '#fffbeb';
      ctx.fillRect(x, y, w, boxH);
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(x, y, w, boxH);

      ctx.fillStyle = '#92400e';
      ctx.font = makeFont(m.smallPx * 0.9, true);
      ctx.textBaseline = 'top';
      ctx.fillText(`RUMUS & CATATAN KUNCI BAB ${block.babIndex + 1}`, x + radiusPad, y + radiusPad * 0.5);

      let ry = y + radiusPad * 0.5 + headerH;
      for (const ls of wrappedRules) {
        drawWrappedLines(ctx, ls, x + radiusPad, ry, m.smallLineH, m.smallPx, '#451a03', true);
        ry += ls.length * m.smallLineH + 2;
      }
    }
    return boxH;
  }

  if (block.kind === 'poin_kunci') {
    const titleH = Math.round(m.smallPx * 1.45);
    const colGap = 10;
    const colW = (w - colGap) / 2;
    const badgeW = Math.max(22, Math.round(m.smallPx * 1.8));
    const textW = colW - radiusPad * 1.5 - badgeW - 8;

    const items = block.points.map((pt, idx) => {
      const lines = measureAndWrapMixedText(ctx, pt, textW, m.smallPx, false);
      const h = Math.max(m.smallLineH + 4, lines.length * m.smallLineH) + radiusPad * 0.95;
      return { num: String(idx + 1).padStart(2, '0'), lines, h };
    });

    let rowsH = 0;
    const rowCount = Math.ceil(items.length / 2);
    const rowHeights: number[] = [];
    for (let r = 0; r < rowCount; r += 1) {
      const a = items[r * 2];
      const b = items[r * 2 + 1];
      const rh = Math.max(a.h, b ? b.h : 0);
      rowHeights.push(rh);
      rowsH += rh + (r < rowCount - 1 ? 6 : 0);
    }

    const totalH = titleH + 6 + rowsH;

    if (draw) {
      ctx.fillStyle = '#3b8526';
      ctx.fillRect(x, y, w, titleH);
      ctx.fillStyle = '#ffffff';
      ctx.font = makeFont(m.smallPx * 0.96, true);
      ctx.textBaseline = 'middle';
      ctx.fillText('RANGKUMAN KILAT: POIN WAJIB HAFAL SEBELUM SAS', x + 10, y + titleH / 2);

      let cy = y + titleH + 6;
      for (let r = 0; r < rowCount; r += 1) {
        const rh = rowHeights[r];
        const pair = [items[r * 2], items[r * 2 + 1]].filter(Boolean);
        pair.forEach((it, cIdx) => {
          const cx = x + cIdx * (colW + colGap);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(cx, cy, colW, rh);
          ctx.strokeStyle = '#86efac';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(cx, cy, colW, rh);

          ctx.fillStyle = '#166534';
          ctx.fillRect(cx + 6, cy + 6, badgeW, Math.round(m.smallPx + 6));
          ctx.fillStyle = '#ffffff';
          ctx.font = makeFont(m.smallPx * 0.82, true, false, true);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(it.num, cx + 6 + badgeW / 2, cy + 6 + (m.smallPx + 6) / 2);
          ctx.textAlign = 'left';

          drawWrappedLines(
            ctx,
            it.lines,
            cx + 6 + badgeW + 8,
            cy + radiusPad * 0.45,
            m.smallLineH,
            m.smallPx,
            '#181a1f',
            false
          );
        });
        cy += rh + 6;
      }
    }

    return totalH;
  }

  if (block.kind === 'rumus_pola') {
    const colGap = 12;
    const colW = (w - colGap) / 2;
    const headerH = Math.round(m.smallPx * 1.4);

    const rumusWrapped = block.rumus.map((r) =>
      measureAndWrapMixedText(ctx, `• ${r}`, colW - radiusPad * 1.6, m.smallPx, false)
    );
    const polaWrapped = block.pola.map((p) =>
      measureAndWrapMixedText(ctx, `✓ ${p}`, colW - radiusPad * 1.6, m.smallPx, false)
    );

    const hLeft =
      radiusPad * 1.2 +
      headerH +
      rumusWrapped.reduce((s, ls) => s + ls.length * m.smallLineH + 3, 0);
    const hRight =
      radiusPad * 1.2 +
      headerH +
      polaWrapped.reduce((s, ls) => s + ls.length * m.smallLineH + 3, 0);
    const boxH = Math.max(hLeft, hRight);

    if (draw) {
      // Left: Rumus & Aturan Inti
      ctx.fillStyle = '#fffbeb';
      ctx.fillRect(x, y, colW, boxH);
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(x, y, colW, boxH);
      ctx.fillStyle = '#78350f';
      ctx.font = makeFont(m.smallPx * 0.94, true);
      ctx.textBaseline = 'top';
      ctx.fillText('RUMUS & ATURAN INTI', x + radiusPad * 0.8, y + radiusPad * 0.55);

      let ly = y + radiusPad * 0.55 + headerH;
      for (const ls of rumusWrapped) {
        drawWrappedLines(ctx, ls, x + radiusPad * 0.8, ly, m.smallLineH, m.smallPx, '#451a03', false);
        ly += ls.length * m.smallLineH + 3;
      }

      // Right: Pola Pikir & Trik SAS
      const rx = x + colW + colGap;
      ctx.fillStyle = '#f0fdf4';
      ctx.fillRect(rx, y, colW, boxH);
      ctx.strokeStyle = '#166534';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(rx, y, colW, boxH);
      ctx.fillStyle = '#14532d';
      ctx.font = makeFont(m.smallPx * 0.94, true);
      ctx.textBaseline = 'top';
      ctx.fillText('POLA PIKIR & TRIK MENJAWAB SAS', rx + radiusPad * 0.8, y + radiusPad * 0.55);

      let ry = y + radiusPad * 0.55 + headerH;
      for (const ls of polaWrapped) {
        drawWrappedLines(ctx, ls, rx + radiusPad * 0.8, ry, m.smallLineH, m.smallPx, '#14532d', false);
        ry += ls.length * m.smallLineH + 3;
      }
    }

    return boxH;
  }

  // block.kind === 'sumber_resmi'
  const headerH = Math.round(m.smallPx * 1.35);
  const rows = block.sources.map((src) => {
    const lineText = `${src.title} (${src.publisher}) — ${src.url}`;
    const ls = measureAndWrapMixedText(ctx, `• ${lineText}`, w - radiusPad * 1.8, m.smallPx * 0.9, false);
    return ls;
  });
  const totalLinesH = rows.reduce((acc, ls) => acc + ls.length * (m.smallLineH * 0.92) + 2, 0);
  const boxH = radiusPad * 1.1 + headerH + totalLinesH;

  if (draw) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x, y, w, boxH);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x, y, w, boxH);

    ctx.fillStyle = '#0f172a';
    ctx.font = makeFont(m.smallPx * 0.88, true);
    ctx.textBaseline = 'top';
    ctx.fillText(
      'SUMBER BUKU RESMI KEMENDIKBUD / KEMENAG & REFERENSI TERPERCAYA',
      x + radiusPad * 0.9,
      y + radiusPad * 0.5
    );

    let sy = y + radiusPad * 0.5 + headerH;
    for (const ls of rows) {
      drawWrappedLines(
        ctx,
        ls,
        x + radiusPad * 0.9,
        sy,
        m.smallLineH * 0.92,
        m.smallPx * 0.9,
        '#334155',
        false
      );
      sy += ls.length * (m.smallLineH * 0.92) + 2;
    }
  }
  return boxH;
}

function drawPageHeader(
  ctx: CanvasRenderingContext2D,
  subject: SubjectInfo,
  subjectIndex: number,
  pageWithinSubject: number,
  totalSubjectPages: number,
  logo: HTMLImageElement | null
): number {
  if (pageWithinSubject === 1) {
    const headerH = 86;
    // Top crisp header bar
    ctx.fillStyle = '#181a1f';
    ctx.fillRect(0, 0, A4_WIDTH_PX, headerH);

    // Subject color accent strip below header
    ctx.fillStyle = subject.blockColor;
    ctx.fillRect(0, headerH, A4_WIDTH_PX, 7);

    // Logo badge on left
    if (logo) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(MARGIN_X, 13, 60, 60);
      ctx.strokeStyle = '#ffd84d';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(MARGIN_X, 13, 60, 60);
      ctx.drawImage(logo, MARGIN_X + 3, 16, 54, 54);
    }

    const textStartX = MARGIN_X + (logo ? 76 : 0);
    ctx.fillStyle = '#ffd84d';
    ctx.font = makeFont(13, true);
    ctx.textBaseline = 'top';
    ctx.fillText(
      `MAUPINTAR BIMBINGAN BELAJAR  ·  MODUL CETAK SAS GANJIL KELAS 6 SD (KURIKULUM MERDEKA)`,
      textStartX,
      14
    );

    ctx.fillStyle = '#ffffff';
    ctx.font = makeFont(26, true);
    ctx.fillText(
      `${String(subjectIndex + 1).padStart(2, '0')}. ${subject.name.toUpperCase()}`,
      textStartX,
      36
    );

    // Right page pill badge
    const badgeW = 176;
    ctx.fillStyle = subject.blockColor;
    ctx.fillRect(A4_WIDTH_PX - MARGIN_X - badgeW, 18, badgeW, 50);
    ctx.strokeStyle = '#ffd84d';
    ctx.lineWidth = 2;
    ctx.strokeRect(A4_WIDTH_PX - MARGIN_X - badgeW, 18, badgeW, 50);

    ctx.fillStyle = '#ffffff';
    ctx.font = makeFont(13, true);
    ctx.textAlign = 'center';
    ctx.fillText('KODE ' + subject.code, A4_WIDTH_PX - MARGIN_X - badgeW / 2, 26);
    ctx.fillStyle = '#ffd84d';
    ctx.font = makeFont(15, true, false, true);
    ctx.fillText(
      `HALAMAN ${pageWithinSubject} / ${totalSubjectPages}`,
      A4_WIDTH_PX - MARGIN_X - badgeW / 2,
      45
    );
    ctx.textAlign = 'left';

    return headerH + 16;
  }

  // Continuation Page 2 compact crisp header
  const headerH = 44;
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(0, 0, A4_WIDTH_PX, headerH);
  ctx.fillStyle = subject.blockColor;
  ctx.fillRect(0, headerH, A4_WIDTH_PX, 5);

  ctx.fillStyle = '#ffd84d';
  ctx.font = makeFont(14, true);
  ctx.textBaseline = 'middle';
  ctx.fillText(
    `MODUL CETAK MAUPINTAR  ·  ${String(subjectIndex + 1).padStart(2, '0')}. ${subject.name.toUpperCase()} (LANJUTAN)`,
    MARGIN_X,
    headerH / 2
  );

  ctx.fillStyle = '#ffffff';
  ctx.font = makeFont(14, true, false, true);
  ctx.textAlign = 'right';
  ctx.fillText(
    `HALAMAN ${pageWithinSubject} / ${totalSubjectPages}`,
    A4_WIDTH_PX - MARGIN_X,
    headerH / 2
  );
  ctx.textAlign = 'left';

  return headerH + 14;
}

function drawPageFooter(
  ctx: CanvasRenderingContext2D,
  subject: SubjectInfo,
  subjectIndex: number,
  pageWithinSubject: number,
  totalSubjectPages: number,
  globalPageNum: number
): void {
  const y = A4_HEIGHT_PX - FOOTER_H;
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(MARGIN_X, y);
  ctx.lineTo(A4_WIDTH_PX - MARGIN_X, y);
  ctx.stroke();

  ctx.fillStyle = '#475569';
  ctx.font = makeFont(11.5, true);
  ctx.textBaseline = 'middle';
  ctx.fillText(
    `SAS Pintar · MauPintar Bimbingan Belajar · Mapel ${subjectIndex + 1}/${SUBJECTS.length}: ${subject.name} (Hal. ${pageWithinSubject}/${totalSubjectPages})`,
    MARGIN_X,
    y + FOOTER_H / 2
  );

  ctx.textAlign = 'right';
  ctx.font = makeFont(11.5, true, false, true);
  ctx.fillText(`Hal. Dokumen #${globalPageNum}`, A4_WIDTH_PX - MARGIN_X, y + FOOTER_H / 2);
  ctx.textAlign = 'left';
}

interface PaginatedSubjectPlan {
  scale: number;
  pages: Array<{ blocks: FlowBlock[] }>;
}

function splitTableBlockForRemainingHeight(
  ctx: CanvasRenderingContext2D,
  block: Extract<FlowBlock, { kind: 'bab_table' }>,
  availH: number,
  w: number,
  m: RenderMetrics,
  subject: SubjectInfo
): {
  firstPart: Extract<FlowBlock, { kind: 'bab_table' }> | null;
  secondPart: Extract<FlowBlock, { kind: 'bab_table' }> | null;
} {
  if (block.rows.length <= 1) {
    return { firstPart: null, secondPart: block };
  }
  // Try taking largest k rows (at least 1) that fit in availH
  for (let k = block.rows.length - 1; k >= 1; k -= 1) {
    const candidate: Extract<FlowBlock, { kind: 'bab_table' }> = {
      ...block,
      rows: block.rows.slice(0, k),
    };
    const h = measureOrDrawBlock(ctx, candidate, MARGIN_X, 0, w, m, subject, false);
    if (h <= availH) {
      const rest: Extract<FlowBlock, { kind: 'bab_table' }> = {
        ...block,
        title: block.title ? `${block.title} (Lanjutan)` : undefined,
        rows: block.rows.slice(k),
      };
      return { firstPart: candidate, secondPart: rest };
    }
  }
  return { firstPart: null, secondPart: block };
}

function computeSubjectPagination(
  ctx: CanvasRenderingContext2D,
  subject: SubjectInfo,
  blocks: FlowBlock[]
): PaginatedSubjectPlan {
  const scaleSteps = [
    1.0, 0.96, 0.92, 0.88, 0.84, 0.8, 0.77, 0.74, 0.71, 0.68, 0.65, 0.62, 0.59, 0.56, 0.53, 0.5,
    0.46, 0.42,
  ];
  const p1MaxY = A4_HEIGHT_PX - FOOTER_H - 10;
  const p2MaxY = A4_HEIGHT_PX - FOOTER_H - 10;
  const p1StartY = 102;
  const p2StartY = 58;

  for (const scale of scaleSteps) {
    const m = getMetrics(scale);
    const pages: Array<{ blocks: FlowBlock[] }> = [{ blocks: [] }];
    let pageIdx = 0;
    let curY = p1StartY;
    let maxY = p1MaxY;
    let fitsTwoPages = true;

    for (let i = 0; i < blocks.length; i += 1) {
      const b = blocks[i];
      const bHeight = measureOrDrawBlock(ctx, b, MARGIN_X, curY, CONTENT_W, m, subject, false);

      // Avoid stranding a bab_header at bottom of Page 1 without at least part of its content
      if (b.kind === 'bab_header' && i + 1 < blocks.length) {
        const nextBlock = blocks[i + 1];
        if (nextBlock.kind === 'bab_table') {
          const singleRowCandidate: FlowBlock = {
            ...nextBlock,
            rows: nextBlock.rows.slice(0, 1),
          };
          const minNeeded =
            bHeight +
            m.gap +
            measureOrDrawBlock(ctx, singleRowCandidate, MARGIN_X, curY, CONTENT_W, m, subject, false);
          if (pages[pageIdx].blocks.length > 0 && curY + minNeeded > maxY) {
            pageIdx += 1;
            if (pageIdx >= 2) {
              fitsTwoPages = false;
              break;
            }
            pages.push({ blocks: [] });
            curY = p2StartY;
            maxY = p2MaxY;
          }
        } else {
          const nextH = measureOrDrawBlock(ctx, nextBlock, MARGIN_X, curY, CONTENT_W, m, subject, false);
          if (pages[pageIdx].blocks.length > 0 && curY + bHeight + m.gap + nextH > maxY) {
            pageIdx += 1;
            if (pageIdx >= 2) {
              fitsTwoPages = false;
              break;
            }
            pages.push({ blocks: [] });
            curY = p2StartY;
            maxY = p2MaxY;
          }
        }
      }

      if (pages[pageIdx].blocks.length > 0 && curY + bHeight > maxY) {
        // If it's a table on Page 1, try splitting cleanly between rows
        if (pageIdx === 0 && b.kind === 'bab_table') {
          const split = splitTableBlockForRemainingHeight(
            ctx,
            b,
            maxY - curY,
            CONTENT_W,
            m,
            subject
          );
          if (split.firstPart && split.secondPart) {
            pages[0].blocks.push(split.firstPart);
            pageIdx = 1;
            pages.push({ blocks: [] });
            curY = p2StartY;
            maxY = p2MaxY;
            const secondH = measureOrDrawBlock(
              ctx,
              split.secondPart,
              MARGIN_X,
              curY,
              CONTENT_W,
              m,
              subject,
              false
            );
            pages[1].blocks.push(split.secondPart);
            curY += secondH + m.gap;
            continue;
          }
        }

        pageIdx += 1;
        if (pageIdx >= 2) {
          fitsTwoPages = false;
          break;
        }
        pages.push({ blocks: [] });
        curY = p2StartY;
        maxY = p2MaxY;
      }

      pages[pageIdx].blocks.push(b);
      curY += bHeight + m.gap;
    }

    if (fitsTwoPages && curY <= maxY + 4) {
      return { scale, pages };
    }
  }

  // Absolute safety fallback: distribute across 2 pages cleanly at compact scale 0.42
  const fallbackScale = 0.42;
  const m = getMetrics(fallbackScale);
  const p1: FlowBlock[] = [];
  const p2: FlowBlock[] = [];
  let y = p1StartY;
  let onSecond = false;
  for (const b of blocks) {
    const h = measureOrDrawBlock(ctx, b, MARGIN_X, y, CONTENT_W, m, subject, false);
    if (!onSecond && p1.length > 0 && y + h > p1MaxY) {
      if (b.kind === 'bab_table') {
        const split = splitTableBlockForRemainingHeight(ctx, b, p1MaxY - y, CONTENT_W, m, subject);
        if (split.firstPart && split.secondPart) {
          p1.push(split.firstPart);
          p2.push(split.secondPart);
          onSecond = true;
          continue;
        }
      }
      onSecond = true;
    }
    if (!onSecond) {
      p1.push(b);
      y += h + m.gap;
    } else {
      p2.push(b);
    }
  }
  return { scale: fallbackScale, pages: p2.length > 0 ? [{ blocks: p1 }, { blocks: p2 }] : [{ blocks: p1 }] };
}

export async function generateAllMateriPdf(
  onProgress?: (current: number, total: number, subjectName: string) => void
): Promise<GeneratedMateriPdf> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 1800)),
      ]);
    } catch {
      // Proceed cleanly if font API rejects
    }
  }

  const logo = await preloadCertificateLogo();

  const canvas = document.createElement('canvas');
  canvas.width = A4_WIDTH_PX;
  canvas.height = A4_HEIGHT_PX;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Gagal membuat kanvas PDF.');
  }

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const subjectSummaries: SubjectPageSummary[] = [];
  let globalPageCount = 0;

  for (let sIdx = 0; sIdx < SUBJECTS.length; sIdx += 1) {
    const subject = SUBJECTS[sIdx];
    onProgress?.(sIdx + 1, SUBJECTS.length, subject.name);

    // Let browser paint progress UI smoothly
    await new Promise((resolve) => window.setTimeout(resolve, 12));

    const blocks = buildSubjectFlowBlocks(subject);
    const plan = computeSubjectPagination(ctx, subject, blocks);
    const totalSubjectPages = Math.min(2, plan.pages.length);
    const m = getMetrics(plan.scale);

    for (let pIdx = 0; pIdx < totalSubjectPages; pIdx += 1) {
      if (globalPageCount > 0) {
        doc.addPage('a4', 'portrait');
      }
      globalPageCount += 1;

      // Crisp clean white printable page background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, A4_WIDTH_PX, A4_HEIGHT_PX);

      let y = drawPageHeader(
        ctx,
        subject,
        sIdx,
        pIdx + 1,
        totalSubjectPages,
        logo
      );

      for (const block of plan.pages[pIdx].blocks) {
        const usedH = measureOrDrawBlock(
          ctx,
          block,
          MARGIN_X,
          y,
          CONTENT_W,
          m,
          subject,
          true
        );
        y += usedH + m.gap;
      }

      drawPageFooter(
        ctx,
        subject,
        sIdx,
        pIdx + 1,
        totalSubjectPages,
        globalPageCount
      );

      const pageDataUrl = canvas.toDataURL('image/jpeg', 0.9);
      doc.addImage(pageDataUrl, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
    }

    subjectSummaries.push({
      subjectId: subject.id,
      subjectCode: subject.code,
      subjectName: subject.name,
      pages: totalSubjectPages,
    });
  }

  const blob = doc.output('blob');
  return {
    blob,
    filename: PRINT_MATERI_FILENAME,
    totalPages: globalPageCount,
    subjectSummaries,
  };
}

export function triggerDownloadMateriPdf(
  blob: Blob,
  filename: string = PRINT_MATERI_FILENAME
): boolean {
  if (typeof document === 'undefined' || typeof URL === 'undefined') return false;
  try {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.style.display = 'none';
    link.rel = 'noopener';
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    window.setTimeout(() => {
      if (link.parentNode) link.parentNode.removeChild(link);
      URL.revokeObjectURL(url);
    }, 30000);
    return true;
  } catch {
    return false;
  }
}

export function canSharePdfFile(): boolean {
  try {
    if (typeof navigator === 'undefined' || !navigator.share || !navigator.canShare) {
      return false;
    }
    const testFile = new File([new Uint8Array([37, 80, 68, 70])], 'test.pdf', {
      type: 'application/pdf',
    });
    return navigator.canShare({ files: [testFile] });
  } catch {
    return false;
  }
}

export async function shareOrSavePdfOnMobile(
  blob: Blob,
  filename: string = PRINT_MATERI_FILENAME
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  if (canSharePdfFile()) {
    try {
      const file = new File([blob], filename, { type: 'application/pdf' });
      await navigator.share({
        files: [file],
        title: 'Modul Print Out Materi SAS Kelas 6 - MauPintar',
        text: `Paket lengkap ${SUBJECTS.length} Mapel Materi Inti Kelas 6 SD Kurikulum Merdeka (Maks. 2 halaman/mapel).`,
      });
      return 'shared';
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'cancelled';
      }
    }
  }
  triggerDownloadMateriPdf(blob, filename);
  return 'downloaded';
}
