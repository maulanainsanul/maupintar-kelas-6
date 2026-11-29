import type { ExamSubmission } from '../types';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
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

export async function generateScoreCertificatePng(
  submission: ExamSubmission
): Promise<string> {
  const width = 1080;
  const height = 1420;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Sky & Grass Pixel Backdrop
  ctx.fillStyle = '#cbe6ff';
  ctx.fillRect(0, 0, width, height);

  // Subtle pixel grid
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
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
  const cardY = 48;
  const cardW = width - 112;
  const cardH = height - 168;

  // Drop shadow
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(cardX + 10, cardY + 10, cardW, cardH);

  // Parchment background
  ctx.fillStyle = '#f4f1ea';
  ctx.fillRect(cardX, cardY, cardW, cardH);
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

  // Load MauPintar Logo
  const logo = await loadImage('/assets/aistudio/logo_maupintar_282e2273.png');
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
  ctx.fillText('UJIAN MAU PINTAR', cardX + 188, cardY + 74);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText('KARTU BUKTI HASIL SIMULASI SAS GANJIL', cardX + 188, cardY + 114);

  ctx.fillStyle = '#9be57e';
  ctx.font = 'bold 20px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText('MAUPINTAR BIMBINGAN BELAJAR · KELAS 6 SD', cardX + 188, cardY + 148);

  // Student Info Box
  let y = cardY + headerH + 46;
  ctx.fillStyle = '#faf8f3';
  ctx.fillRect(cardX + 36, y, cardW - 72, 198);
  ctx.strokeStyle = '#2b2d34';
  ctx.lineWidth = 3;
  ctx.strokeRect(cardX + 36, y, cardW - 72, 198);

  const infoRows: Array<[string, string]> = [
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
  ];

  let rowY = y + 42;
  for (const [label, value] of infoRows) {
    ctx.fillStyle = '#5a5d66';
    ctx.font = 'bold 20px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(label, cardX + 60, rowY);

    ctx.fillStyle = '#181a1f';
    ctx.font = 'bold 22px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(`: ${value}`, cardX + 275, rowY);
    rowY += 42;
  }

  // Score Hero Box
  y += 224;
  const scoreBoxH = 230;
  const isPass = submission.score >= 80 && submission.cheatCount === 0;
  const isMid = submission.score >= 70 && !isPass;

  ctx.fillStyle = isPass ? '#3b8526' : isMid ? '#b45309' : '#b91c1c';
  ctx.fillRect(cardX + 36, y, cardW - 72, scoreBoxH);
  ctx.strokeStyle = '#181a1f';
  ctx.lineWidth = 4;
  ctx.strokeRect(cardX + 36, y, cardW - 72, scoreBoxH);

  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 22px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('NILAI AKHIR UJIAN', width / 2, y + 44);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 104px "JetBrains Mono", monospace';
  ctx.fillText(String(submission.score), width / 2, y + 150);

  ctx.fillStyle = '#f4f1ea';
  ctx.font = 'bold 22px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(
    `Benar: ${submission.correctCount}   ·   Salah: ${submission.wrongCount}   ·   Total Soal: ${submission.totalQuestions}`,
    width / 2,
    y + 198
  );
  ctx.textAlign = 'left';

  // Readiness Status Box
  y += scoreBoxH + 26;
  ctx.fillStyle = isPass ? '#e6f5df' : isMid ? '#fef3c7' : '#fee2e2';
  ctx.fillRect(cardX + 36, y, cardW - 72, 126);
  ctx.strokeStyle = '#181a1f';
  ctx.lineWidth = 3;
  ctx.strokeRect(cardX + 36, y, cardW - 72, 126);

  ctx.fillStyle = '#4a4d55';
  ctx.font = 'bold 19px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('KETERANGAN KESIAPAN UJIAN BESOK', width / 2, y + 38);

  ctx.fillStyle = isPass ? '#1e4d12' : isMid ? '#78350f' : '#7f1d1d';
  ctx.font = 'bold 32px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(submission.readinessStatus.toUpperCase(), width / 2, y + 88);
  ctx.textAlign = 'left';

  // Honesty / Cheat Report Box
  y += 150;
  const cheatBoxH = 220;
  ctx.fillStyle = submission.cheatCount === 0 ? '#f0fdf4' : '#fff1f2';
  ctx.fillRect(cardX + 36, y, cardW - 72, cheatBoxH);
  ctx.strokeStyle = '#2b2d34';
  ctx.lineWidth = 3;
  ctx.strokeRect(cardX + 36, y, cardW - 72, cheatBoxH);

  ctx.fillStyle = '#181a1f';
  ctx.font = 'bold 21px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(
    `CATATAN KEJUJURAN (PENGAWAS UJIAN): ${submission.cheatCount} PELANGGARAN`,
    cardX + 60,
    y + 42
  );

  ctx.font = '500 19px "Plus Jakarta Sans", Arial, sans-serif';
  if (submission.cheatCount === 0) {
    ctx.fillStyle = '#166534';
    ctx.fillText(
      'Bersih & Jujur! Tidak ditemukan perpindahan tab, keluar layar penuh, atau salin-tempel.',
      cardX + 60,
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
    let ly = y + 82;
    for (const line of lines) {
      ctx.fillText(line, cardX + 60, ly);
      ly += 30;
    }
  }

  // Footer ID
  ctx.fillStyle = '#5a5d66';
  ctx.font = 'bold 17px "JetBrains Mono", monospace';
  ctx.fillText(
    `ID Sesi: ${submission.sessionId} · Backup Resmi Kartu Nilai SAS Pintar`,
    cardX + 36,
    cardY + cardH - 28
  );

  return canvas.toDataURL('image/png');
}

export function triggerDownloadPng(dataUrl: string, submission: ExamSubmission): void {
  if (!dataUrl) return;
  const safeName = submission.studentName
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
  const safeSubject = submission.subjectName
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
  const filename = `UJIAN_MAU_PINTAR_${safeName || 'Siswa'}_Kelas6_${safeSubject}_Percobaan${submission.attemptNumber}.png`;
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
