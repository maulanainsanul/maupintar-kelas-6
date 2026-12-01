let audioCtx: AudioContext | null = null;
let sfxMuted = false;

export function setSfxMuted(muted: boolean): void {
  sfxMuted = muted;
}

export function isSfxMuted(): boolean {
  return sfxMuted;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  durationMs: number,
  type: OscillatorType = 'square',
  volume = 0.06,
  delayMs = 0
): void {
  if (sfxMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const start = ctx.currentTime + delayMs / 1000;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + durationMs / 1000 + 0.02);
  } catch {
    // Ignore audio context errors
  }
}

export function playBlockClick(): void {
  playTone(520, 45, 'square', 0.045);
}

export function playOptionSelect(): void {
  playTone(640, 50, 'triangle', 0.06);
  playTone(840, 70, 'triangle', 0.05, 45);
}

export function playWarningBeep(): void {
  playTone(260, 120, 'sawtooth', 0.065);
  playTone(210, 160, 'sawtooth', 0.065, 130);
}

export function playExamStart(): void {
  playTone(440, 70, 'square', 0.05);
  playTone(554, 70, 'square', 0.05, 75);
  playTone(659, 110, 'square', 0.05, 150);
}

export function playExamFinish(passed: boolean): void {
  if (passed) {
    playTone(523, 80, 'triangle', 0.07);
    playTone(659, 80, 'triangle', 0.07, 85);
    playTone(784, 80, 'triangle', 0.07, 170);
    playTone(1046, 180, 'triangle', 0.07, 255);
  } else {
    playTone(440, 100, 'triangle', 0.06);
    playTone(392, 100, 'triangle', 0.06, 110);
    playTone(349, 180, 'triangle', 0.06, 220);
  }
}

export function cleanTextForSpeech(raw: string, lang: 'id-ID' | 'en-US'): string {
  let text = raw
    .replace(/^\|\s*:?-{2,}:?.*$/gm, ' ')
    .replace(/\|/g, ', ')
    .replace(/\$/g, '')
    .replace(/\\div/g, lang === 'en-US' ? ' divided by ' : ' dibagi ')
    .replace(/\\times/g, lang === 'en-US' ? ' times ' : ' dikali ')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\\s+/g, ' ')
    .replace(/O_2/g, 'O 2')
    .replace(/CO_2/g, 'C O 2')
    .replace(/H_2O/g, 'H 2 O')
    .replace(/N_2/g, 'N 2')
    .replace(/\.{3,}/g, lang === 'en-US' ? ' blank ' : ' titik-titik ')
    .replace(/\s+/g, ' ')
    .trim();

  // Strip Arabic script segments if TTS voice cannot pronounce them cleanly, or leave brief pause
  text = text.replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]+/g, ' lafaz Arab ');
  return text;
}

export function stopSpeech(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore speech synthesis errors
  }
}

export function speakQuestionAndOptions(
  questionNumber: number,
  questionText: string,
  options: string[],
  lang: 'id-ID' | 'en-US',
  onEnd?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  stopSpeech();

  const labels = ['A', 'B', 'C', 'D'];
  const prefix =
    lang === 'en-US' ? `Question number ${questionNumber}. ` : `Soal nomor ${questionNumber}. `;
  const optionPrefix = lang === 'en-US' ? 'Option ' : 'Pilihan ';

  const fullScript =
    prefix +
    cleanTextForSpeech(questionText, lang) +
    '. ' +
    options
      .map((opt, idx) => `${optionPrefix}${labels[idx]}: ${cleanTextForSpeech(opt, lang)}.`)
      .join(' ');

  try {
    const utterance = new SpeechSynthesisUtterance(fullScript);
    utterance.lang = lang;
    utterance.rate = lang === 'en-US' ? 0.92 : 0.98;
    utterance.pitch = 1.02;

    const voices = window.speechSynthesis.getVoices();
    const langPrefix = lang.split('-')[0].toLowerCase();
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
