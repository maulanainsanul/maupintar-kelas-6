import type { ExamSubmission } from '../types';

const LOGO_PATH = '/assets/aistudio/logo_maupintar_282e2273.png';

let cachedLogo: HTMLImageElement | null = null;
let logoPromise: Promise<HTMLImageElement | null> | null = null;

export function preloadCertificateLogo(): Promise<HTMLImageElement | null> {
  if (cachedLogo && cachedLogo.complete && cachedLogo.naturalWidth > 0) {
    return Promise.resolve(cachedLogo);
  }
  if (!logoPromise) {
    logoPromise = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        cachedLogo = img;
        resolve(img);
      };
      img.onerror = () => {
        logoPromise = null;
        resolve(null);
      };
      img.src = LOGO_PATH;
    });
  }
  return logoPromise;
}

function fnv1a32(input: string, seed = 0x811c9dc5): number {
  let hash = seed >>> 0;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

export function computeCertificateSealCode(submission: ExamSubmission): string {
  const payload = [
    submission.sessionId,
    submission.studentName.trim().replace(/\s+/g, ' ').toUpperCase(),
    submission.subjectId,
    submission.score,
    submission.correctCount,
    submission.wrongCount,
    submission.totalQuestions,
    submission.attemptNumber,
    submission.cheatCount,
    submission.submittedAt,
  ].join('|');

  const h1 = fnv1a32(payload, 0x811c9dc5).toString(36).toUpperCase().padStart(6, '0').slice(-4);
  const h2 = fnv1a32(`MP-SEAL-${payload}`, 0x9e3779b9)
    .toString(36)
    .toUpperCase()
    .padStart(6, '0')
    .slice(-4);
  const h3 = fnv1a32(`${submission.score}:${submission.cheatCount}:${payload}`, 0x85ebca6b)
    .toString(16)
    .toUpperCase()
    .padStart(4, '0')
    .slice(-4);

  return `MP-${h1}-${h2}-${h3}`;
}

function buildChecksumBits(submission: ExamSubmission, sealCode: string): number[] {
  const seedA = fnv1a32(`${sealCode}|A|${submission.studentName}|${submission.score}`, 0x811c9dc5);
  const seedB = fnv1a32(`${sealCode}|B|${submission.sessionId}|${submission.cheatCount}`, 0x1b873593);
  const bits: number[] = [];
  for (let i = 0; i < 32; i += 1) {
    bits.push((seedA >>> i) & 1);
  }
  for (let i = 0; i < 32; i += 1) {
    bits.push((seedB >>> i) & 1);
  }
  return bits;
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawCurvedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number,
  flipBottom = false
): void {
  if (!text.length) return;
  const totalSpan = endAngle - startAngle;
  const step = text.length > 1 ? totalSpan / (text.length - 1) : 0;

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const angle = startAngle + i * step;
    ctx.save();
    ctx.translate(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
    ctx.rotate(angle + (flipBottom ? -Math.PI / 2 : Math.PI / 2));
    ctx.fillText(char, 0, 0);
    ctx.restore();
  }

  ctx.restore();
}

function drawGuillocheWaves(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  stepY = 22,
  amplitude = 9,
  freq = 0.025
): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.strokeStyle = color;
  ctx.lineWidth = 1.25;

  for (let row = y - 20; row <= y + h + 20; row += stepY) {
    ctx.beginPath();
    for (let px = x; px <= x + w; px += 12) {
      const py = row + Math.sin(px * freq + row * 0.08) * amplitude;
      if (px === x) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawDiagonalMicroWatermarks(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  text: string,
  color: string,
  logo: HTMLImageElement | null
): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate((-24 * Math.PI) / 180);

  ctx.fillStyle = color;
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';

  const span = Math.max(w, h) * 1.6;
  const colSpacing = Math.max(360, ctx.measureText(text).width + 44);
  let rowIdx = 0;

  for (let wy = -span; wy <= span; wy += 76) {
    const offset = rowIdx % 2 === 0 ? 0 : colSpacing * 0.5;
    for (let wx = -span - offset; wx <= span; wx += colSpacing) {
      ctx.fillText(text, wx, wy);
      if (logo && (rowIdx + Math.round(wx / colSpacing)) % 3 === 0) {
        ctx.save();
        ctx.globalAlpha = 0.055;
        ctx.drawImage(logo, wx - 42, wy - 26, 34, 34);
        ctx.restore();
      }
    }
    rowIdx += 1;
  }

  ctx.restore();
}

function drawChecksumMatrix(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  bits: number[],
  sealCode: string
): void {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x, y, size, size);
  ctx.strokeStyle = '#1b3b8c';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(x, y, size, size);

  const pad = 8;
  const grid = 8;
  const cell = (size - pad * 2) / grid;

  for (let r = 0; r < grid; r += 1) {
    for (let c = 0; c < grid; c += 1) {
      const bit = bits[r * grid + c] ?? 0;
      const isCornerFinder =
        (r < 2 && c < 2) || (r < 2 && c >= grid - 2) || (r >= grid - 2 && c < 2);
      if (isCornerFinder) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#1b3b8c' : '#d97706';
        ctx.fillRect(x + pad + c * cell, y + pad + r * cell, cell - 1, cell - 1);
      } else if (bit === 1) {
        ctx.fillStyle = '#181a1f';
        ctx.fillRect(x + pad + c * cell, y + pad + r * cell, cell - 1, cell - 1);
      } else {
        ctx.fillStyle = '#efeadd';
        ctx.fillRect(x + pad + c * cell, y + pad + r * cell, cell - 1, cell - 1);
      }
    }
  }

  ctx.fillStyle = '#1b3b8c';
  ctx.font = 'bold 11px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(sealCode, x + size / 2, y + size + 15);
  ctx.restore();
}

function drawMauPintarOfficialStamp(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  logo: HTMLImageElement | null,
  submission: ExamSubmission,
  sealCode: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((-12 * Math.PI) / 180);

  // Subtle translucent ink wash so background edges bleed faintly through
  ctx.globalAlpha = 0.9;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 253, 245, 0.82)';
  ctx.fill();

  // Outer serrated/notched seal ring (royal stamp ink)
  const inkPrimary = '#1b3b8c';
  const inkAccent = '#b45309';
  const teeth = 36;
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i += 1) {
    const r = i % 2 === 0 ? radius : radius - 5;
    const a = (i * Math.PI) / teeth;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.strokeStyle = inkPrimary;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Concentric official stamp rings
  ctx.beginPath();
  ctx.arc(0, 0, radius - 10, 0, Math.PI * 2);
  ctx.strokeStyle = inkPrimary;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, radius - 35, 0, Math.PI * 2);
  ctx.strokeStyle = inkPrimary;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, radius - 41, 0, Math.PI * 2);
  ctx.strokeStyle = inkAccent;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Curved top & bottom stamp lettering
  ctx.fillStyle = inkPrimary;
  ctx.font = 'bold 13px "Plus Jakarta Sans", Arial, sans-serif';
  drawCurvedText(
    ctx,
    '★ STEMPEL RESMI MAU PINTAR ★',
    0,
    0,
    radius - 23,
    (-156 * Math.PI) / 180,
    (-24 * Math.PI) / 180,
    false
  );

  ctx.font = 'bold 11.5px "Plus Jakarta Sans", Arial, sans-serif';
  drawCurvedText(
    ctx,
    'BIMBINGAN BELAJAR · ASLI',
    0,
    0,
    radius - 20,
    (136 * Math.PI) / 180,
    (44 * Math.PI) / 180,
    true
  );

  // Subtle radial burst inside center circle
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, radius - 42, 0, Math.PI * 2);
  ctx.clip();

  ctx.strokeStyle = 'rgba(27, 59, 140, 0.12)';
  ctx.lineWidth = 1.5;
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 10) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
    ctx.stroke();
  }

  // Draw crisp MauPintar Logo in the center of the stamp
  if (logo) {
    const logoSize = (radius - 46) * 1.48;
    ctx.globalAlpha = 0.96;
    ctx.drawImage(logo, -logoSize / 2, -logoSize / 2 - 12, logoSize, logoSize);
  }
  ctx.restore();

  // Integrated Tamper-Proof Security Ribbon inside inner stamp width (keeps curved border text 100% clear)
  const ribbonW = radius * 1.48;
  const ribbonH = 32;
  const ribbonY = 20;

  ctx.fillStyle = inkPrimary;
  ctx.fillRect(-ribbonW / 2, ribbonY, ribbonW, ribbonH);
  ctx.strokeStyle = '#ffd84d';
  ctx.lineWidth = 2;
  ctx.strokeRect(-ribbonW / 2, ribbonY, ribbonW, ribbonH);

  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    `SAH · SKOR ${submission.score} · P${submission.attemptNumber} · ${submission.cheatCount} PLG`,
    0,
    ribbonY + 10
  );

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
  ctx.fillText(sealCode, 0, ribbonY + 23);

  // Subtle weathered ink micro-dots over the stamp so it blends naturally
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  for (let i = 0; i < 45; i += 1) {
    const angle = (i * 2.39996) % (Math.PI * 2);
    const dist = ((i * 37) % Math.max(10, radius - 8));
    ctx.fillRect(Math.cos(angle) * dist, Math.sin(angle) * dist, 1.8, 1.8);
  }

  ctx.restore();
}

export async function generateScoreCertificatePng(
  submission: ExamSubmission
): Promise<string> {
  const width = 1080;
  const height = 1480;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const sealCode = computeCertificateSealCode(submission);
  const checksumBits = buildChecksumBits(submission, sealCode);

  // Use cached logo cleanly (zero network latency once preloaded)
  const logo = await preloadCertificateLogo();

  // Sky & Grass Pixel Backdrop
  ctx.fillStyle = '#cbe6ff';
  ctx.fillRect(0, 0, width, height);

  // Subtle pixel grid
  ctx.strokeStyle = 'rgba(255,255,255,0.38)';
  ctx.lineWidth = 2;
  for (let x = 0; x < width; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Bottom Minecraft grass + dirt blocks
  ctx.fillStyle = '#79553a';
  ctx.fillRect(0, height - 70, width, 70);
  ctx.fillStyle = '#3b8526';
  ctx.fillRect(0, height - 96, width, 26);
  for (let x = 0; x < width; x += 48) {
    ctx.fillStyle = x % 96 === 0 ? '#52a62e' : '#3b8526';
    ctx.fillRect(x, height - 96, 48, 26);
  }

  // Main Parchment Card Frame
  const cardX = 56;
  const cardY = 44;
  const cardW = width - 112;
  const cardH = height - 168;

  // Drop shadow
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(cardX + 10, cardY + 10, cardW, cardH);

  // Parchment background
  ctx.fillStyle = '#f4f1ea';
  ctx.fillRect(cardX, cardY, cardW, cardH);

  // Continuous Guilloche security mesh & diagonal watermarks across entire parchment
  drawGuillocheWaves(
    ctx,
    cardX + 6,
    cardY + 188,
    cardW - 12,
    cardH - 194,
    'rgba(27, 59, 140, 0.08)',
    20,
    8,
    0.024
  );

  const watermarkLine = `UJIAN MAU PINTAR · ${submission.studentName.toUpperCase()} · SKOR ${submission.score} (${submission.correctCount}/${submission.totalQuestions}) · PLG ${submission.cheatCount} · ${sealCode}`;
  drawDiagonalMicroWatermarks(
    ctx,
    cardX + 6,
    cardY + 188,
    cardW - 12,
    cardH - 194,
    watermarkLine,
    'rgba(27, 59, 140, 0.075)',
    logo
  );

  // Outer card frame border
  ctx.strokeStyle = '#181a1f';
  ctx.lineWidth = 6;
  ctx.strokeRect(cardX, cardY, cardW, cardH);

  // Dark Header Band
  const headerH = 176;
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(cardX, cardY, cardW, headerH);

  // Gold accent strip below header
  ctx.fillStyle = '#ffd84d';
  ctx.fillRect(cardX, cardY + headerH, cardW, 12);

  // Load MauPintar Logo in Header
  if (logo) {
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cardX + 36, cardY + 26, 124, 124);
    ctx.strokeStyle = '#ffd84d';
    ctx.lineWidth = 4;
    ctx.strokeRect(cardX + 36, cardY + 26, 124, 124);
    ctx.drawImage(logo, cardX + 42, cardY + 32, 112, 112);
    ctx.restore();
  }

  // Header Titles
  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 40px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText('UJIAN MAU PINTAR', cardX + 188, cardY + 70);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 23px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText('KARTU BUKTI HASIL SIMULASI SAS GANJIL', cardX + 188, cardY + 110);

  ctx.fillStyle = '#9be57e';
  ctx.font = 'bold 19px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText('MAUPINTAR BIMBINGAN BELAJAR · KELAS 6 SD · TERSEGEL', cardX + 188, cardY + 144);

  // Student Info Box
  let y = cardY + headerH + 38;
  const infoBoxH = 228;
  ctx.fillStyle = 'rgba(250, 248, 243, 0.88)';
  ctx.fillRect(cardX + 36, y, cardW - 72, infoBoxH);

  // Subtle guilloche inside Student Info Box
  drawGuillocheWaves(
    ctx,
    cardX + 38,
    y + 2,
    cardW - 76,
    infoBoxH - 4,
    'rgba(27, 59, 140, 0.065)',
    18,
    6,
    0.03
  );

  ctx.strokeStyle = '#2b2d34';
  ctx.lineWidth = 3;
  ctx.strokeRect(cardX + 36, y, cardW - 72, infoBoxH);

  // Visual Checksum Security Badge in Info Box top-right corner
  drawChecksumMatrix(ctx, cardX + cardW - 166, y + 26, 102, checksumBits, sealCode);

  const infoRows: Array<[string, string, boolean?]> = [
    ['Nama Siswa', `${submission.studentName} (Kelas 6 SD)`],
    ['Mata Pelajaran', submission.subjectName],
    [
      'Mode & Percobaan',
      `${submission.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat'} · Percobaan ke-${submission.attemptNumber}`,
    ],
    [
      'Waktu Selesai',
      new Date(submission.submittedAt).toLocaleString('id-ID', {
        dateStyle: 'long',
        timeStyle: 'short',
      }),
    ],
    ['Kode Segel Resmi', sealCode, true],
  ];

  let rowY = y + 40;
  for (const [label, value, highlight] of infoRows) {
    ctx.fillStyle = '#5a5d66';
    ctx.font = 'bold 19px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(label, cardX + 58, rowY);

    ctx.fillStyle = highlight ? '#1b3b8c' : '#181a1f';
    ctx.font = highlight
      ? 'bold 20px "JetBrains Mono", monospace'
      : 'bold 21px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(`: ${value}`, cardX + 262, rowY);
    rowY += 40;
  }

  // Score Hero Box
  y += infoBoxH + 22;
  const scoreBoxH = 248;
  const isPass = submission.score >= 80 && submission.cheatCount === 0;
  const isMid = submission.score >= 70 && !isPass;

  ctx.fillStyle = isPass ? '#3b8526' : isMid ? '#b45309' : '#b91c1c';
  ctx.fillRect(cardX + 36, y, cardW - 72, scoreBoxH);

  // Guilloche wave + repeating security text inside Score Hero Box (hardens score digits against AI edit)
  drawGuillocheWaves(
    ctx,
    cardX + 38,
    y + 2,
    cardW - 76,
    scoreBoxH - 4,
    'rgba(255, 255, 255, 0.13)',
    18,
    7,
    0.032
  );
  drawDiagonalMicroWatermarks(
    ctx,
    cardX + 38,
    y + 2,
    cardW - 76,
    scoreBoxH - 4,
    `MAUPINTAR · SKOR=${submission.score} · ${submission.studentName.toUpperCase()} · ${sealCode}`,
    'rgba(255, 255, 255, 0.11)',
    logo
  );

  // Ghosted central MauPintar watermark right behind the large score number
  if (logo) {
    ctx.save();
    ctx.globalAlpha = 0.12;
    ctx.drawImage(logo, width / 2 - 90, y + 26, 180, 180);
    ctx.restore();
  }

  ctx.strokeStyle = '#181a1f';
  ctx.lineWidth = 4;
  ctx.strokeRect(cardX + 36, y, cardW - 72, scoreBoxH);

  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 22px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('NILAI AKHIR UJIAN', width / 2, y + 40);

  // Score digits with crisp drop shadow
  ctx.fillStyle = 'rgba(24, 26, 31, 0.45)';
  ctx.font = 'bold 104px "JetBrains Mono", monospace';
  ctx.fillText(String(submission.score), width / 2 + 4, y + 144);

  ctx.fillStyle = '#ffffff';
  ctx.fillText(String(submission.score), width / 2, y + 140);

  ctx.fillStyle = '#f4f1ea';
  ctx.font = 'bold 22px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(
    `Benar: ${submission.correctCount}   ·   Salah: ${submission.wrongCount}   ·   Total Soal: ${submission.totalQuestions}`,
    width / 2,
    y + 186
  );

  // Embedded Security Micro-Ribbon inside Score Box bottom (left-aligned cleanly clear of stamp)
  ctx.fillStyle = 'rgba(24, 26, 31, 0.78)';
  ctx.fillRect(cardX + 38, y + scoreBoxH - 38, cardW - 76, 36);
  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(
    `SEGEL ANTI-EDIT: SKOR=${submission.score} | B=${submission.correctCount}/${submission.totalQuestions} | PLG=${submission.cheatCount} | P=${submission.attemptNumber} | ${sealCode}`,
    cardX + 54,
    y + scoreBoxH - 14
  );

  // Readiness Status Box
  y += scoreBoxH + 22;
  const readinessBoxH = 128;
  ctx.fillStyle = isPass
    ? 'rgba(230, 245, 223, 0.9)'
    : isMid
      ? 'rgba(254, 243, 199, 0.9)'
      : 'rgba(254, 226, 226, 0.9)';
  ctx.fillRect(cardX + 36, y, cardW - 72, readinessBoxH);

  drawGuillocheWaves(
    ctx,
    cardX + 38,
    y + 2,
    cardW - 76,
    readinessBoxH - 4,
    'rgba(24, 26, 31, 0.06)',
    16,
    5,
    0.035
  );

  ctx.strokeStyle = '#181a1f';
  ctx.lineWidth = 3;
  ctx.strokeRect(cardX + 36, y, cardW - 72, readinessBoxH);

  ctx.fillStyle = '#4a4d55';
  ctx.font = 'bold 18px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('KETERANGAN KESIAPAN UJIAN BESOK', width / 2, y + 38);

  ctx.fillStyle = isPass ? '#1e4d12' : isMid ? '#78350f' : '#7f1d1d';
  ctx.font = 'bold 31px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(submission.readinessStatus.toUpperCase(), width / 2, y + 88);
  ctx.textAlign = 'left';

  // Honesty / Cheat Report Box
  y += readinessBoxH + 22;
  const cheatBoxH = 222;
  ctx.fillStyle =
    submission.cheatCount === 0
      ? 'rgba(240, 253, 244, 0.9)'
      : 'rgba(255, 241, 242, 0.92)';
  ctx.fillRect(cardX + 36, y, cardW - 72, cheatBoxH);

  drawDiagonalMicroWatermarks(
    ctx,
    cardX + 38,
    y + 2,
    cardW - 76,
    cheatBoxH - 4,
    `PENGAWAS KEJUJURAN · ${submission.cheatCount} PELANGGARAN · ${sealCode}`,
    submission.cheatCount === 0 ? 'rgba(22, 101, 52, 0.07)' : 'rgba(153, 27, 27, 0.08)',
    null
  );

  ctx.strokeStyle = '#2b2d34';
  ctx.lineWidth = 3;
  ctx.strokeRect(cardX + 36, y, cardW - 72, cheatBoxH);

  ctx.fillStyle = '#181a1f';
  ctx.font = 'bold 21px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(
    `CATATAN KEJUJURAN (PENGAWAS UJIAN): ${submission.cheatCount} PELANGGARAN`,
    cardX + 58,
    y + 42
  );

  ctx.font = '500 18.5px "Plus Jakarta Sans", Arial, sans-serif';
  if (submission.cheatCount === 0) {
    ctx.fillStyle = '#166534';
    ctx.fillText(
      'Bersih & Jujur! Tidak ditemukan perpindahan tab, keluar layar penuh, atau salin-tempel.',
      cardX + 58,
      y + 84
    );
  } else {
    ctx.fillStyle = '#991b1b';
    const summaryText = submission.violations
      .slice(0, 4)
      .map(
        (v, idx) =>
          `${idx + 1}. [${new Date(v.timestamp).toLocaleTimeString('id-ID')}] ${v.detail}`
      )
      .join('  ');
    const lines = wrapLines(ctx, summaryText, cardW - 120).slice(0, 4);
    let ly = y + 80;
    for (const line of lines) {
      ctx.fillText(line, cardX + 58, ly);
      ly += 30;
    }
  }

  // Official MauPintar Security Stamp overlapping Score Box right edge + Readiness Box right edge + Parchment
  drawMauPintarOfficialStamp(
    ctx,
    cardX + cardW - 134,
    766,
    112,
    logo,
    submission,
    sealCode
  );

  // Footer ID & Verification Strip
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(cardX + 36, cardY + cardH - 56, cardW - 72, 34);
  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 14.5px "JetBrains Mono", monospace';
  ctx.fillText(
    `ID SESI: ${submission.sessionId}  ·  KODE SEGEL: ${sealCode}  ·  DOKUMEN RESMI MAUPINTAR`,
    cardX + 52,
    cardY + cardH - 34
  );

  return canvas.toDataURL('image/png');
}

export function buildCertificateFilename(submission: ExamSubmission): string {
  const safeName = submission.studentName
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
  const safeSubject = submission.subjectName
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
  return `UJIAN_MAU_PINTAR_${safeName || 'Siswa'}_Kelas6_${safeSubject}_Percobaan${submission.attemptNumber}.png`;
}

export function pngDataUrlToBlob(dataUrl: string): Blob | null {
  try {
    const parts = dataUrl.split(',');
    if (parts.length !== 2) return null;
    const mimeMatch = parts[0].match(/:(.*?);/);
    const mime = mimeMatch ? mimeMatch[1] : 'image/png';
    const binary = atob(parts[1]);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: mime });
  } catch {
    return null;
  }
}

export interface DownloadPngResult {
  triggered: boolean;
  method: 'blob' | 'dataurl' | 'failed';
  filename: string;
}

export function triggerDownloadPng(
  dataUrl: string,
  submission: ExamSubmission
): DownloadPngResult {
  const filename = buildCertificateFilename(submission);
  if (!dataUrl || typeof document === 'undefined') {
    return { triggered: false, method: 'failed', filename };
  }

  try {
    const blob = pngDataUrlToBlob(dataUrl);
    const link = document.createElement('a');
    link.style.display = 'none';
    link.rel = 'noopener';
    link.download = filename;

    if (blob && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      const blobUrl = URL.createObjectURL(blob);
      link.href = blobUrl;
      document.body.appendChild(link);
      link.click();

      // Keep object URL & anchor alive long enough for mobile Chrome/Safari download manager
      window.setTimeout(() => {
        if (link.parentNode) link.parentNode.removeChild(link);
        URL.revokeObjectURL(blobUrl);
      }, 30000);

      return { triggered: true, method: 'blob', filename };
    }

    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    window.setTimeout(() => {
      if (link.parentNode) link.parentNode.removeChild(link);
    }, 10000);

    return { triggered: true, method: 'dataurl', filename };
  } catch {
    return { triggered: false, method: 'failed', filename };
  }
}

export function canSharePngFile(): boolean {
  try {
    if (typeof navigator === 'undefined' || !navigator.share || !navigator.canShare) {
      return false;
    }
    const testFile = new File([new Uint8Array([137, 80, 78, 71])], 'test.png', {
      type: 'image/png',
    });
    return navigator.canShare({ files: [testFile] });
  } catch {
    return false;
  }
}

export async function shareOrSavePngOnMobile(
  dataUrl: string,
  submission: ExamSubmission
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const filename = buildCertificateFilename(submission);
  const blob = pngDataUrlToBlob(dataUrl);

  if (blob && canSharePngFile()) {
    try {
      const file = new File([blob], filename, { type: 'image/png' });
      await navigator.share({
        files: [file],
        title: 'Kartu Nilai Ujian Mau Pintar',
        text: `Bukti Nilai ${submission.studentName} (${submission.subjectName}): ${submission.score}`,
      });
      return 'shared';
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to standard Blob download if share fails for non-cancel reasons
    }
  }

  triggerDownloadPng(dataUrl, submission);
  return 'downloaded';
}
