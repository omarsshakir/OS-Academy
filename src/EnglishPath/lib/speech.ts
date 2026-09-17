/**
 * Hearing and saying English, using what the browser already has.
 *
 * EnglishPath ships no audio files. Every voice on this site is the browser's
 * own speech synthesis, which means every word, example and exercise can be
 * heard — not only the handful someone found time to record. The trade-off is
 * that the voice depends on the device, so the accent picker offers whatever
 * British and American voices are installed and falls back gracefully.
 *
 * Speaking practice uses the Web Speech API's recogniser where it exists
 * (Chrome and Edge). Where it does not, the exercise still works: the learner
 * hears the model, says it, and marks themselves — which is honest, rather
 * than pretending to score something that was never heard.
 */

export type Accent = 'uk' | 'us';

export interface SpeakOptions {
  accent?: Accent;
  /** 0.5 slow, 1 normal. */
  rate?: number;
  onEnd?: () => void;
}

const synth = (): SpeechSynthesis | null => (
  typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null
);

export const speechAvailable = (): boolean => synth() !== null;

let cachedVoices: SpeechSynthesisVoice[] = [];

export function englishVoices(): SpeechSynthesisVoice[] {
  const engine = synth();
  if (!engine) return [];
  const voices = engine.getVoices();
  if (voices.length > 0) cachedVoices = voices;
  return cachedVoices.filter((voice) => voice.lang.toLowerCase().startsWith('en'));
}

/** Loads voices, which several browsers only publish asynchronously. */
export function onVoicesReady(callback: () => void): () => void {
  const engine = synth();
  if (!engine) return () => undefined;
  englishVoices();
  const handler = () => {
    englishVoices();
    callback();
  };
  engine.addEventListener('voiceschanged', handler);
  return () => engine.removeEventListener('voiceschanged', handler);
}

function pickVoice(accent: Accent): SpeechSynthesisVoice | undefined {
  const voices = englishVoices();
  if (voices.length === 0) return undefined;
  const wanted = accent === 'uk' ? 'en-gb' : 'en-us';
  return (
    voices.find((voice) => voice.lang.toLowerCase() === wanted)
    ?? voices.find((voice) => voice.lang.toLowerCase().startsWith(wanted.slice(0, 2)))
    ?? voices[0]
  );
}

/** Says a word or sentence. Cancels anything already speaking, so taps do not queue up. */
export function speak(text: string, { accent = 'uk', rate = 1, onEnd }: SpeakOptions = {}): void {
  const engine = synth();
  if (!engine || !text.trim()) return;
  engine.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(accent);
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang ?? (accent === 'uk' ? 'en-GB' : 'en-US');
  utterance.rate = rate;
  if (onEnd) {
    utterance.addEventListener('end', onEnd);
    utterance.addEventListener('error', onEnd);
  }
  engine.speak(utterance);
}

export function stopSpeaking(): void {
  synth()?.cancel();
}

/* ------------------------------------------------------------ listening -- */

interface RecognitionResultLike {
  0: { transcript: string; confidence: number };
  isFinal: boolean;
  length: number;
}

interface RecognitionLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: { results: ArrayLike<RecognitionResultLike> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

type RecognitionConstructor = new () => RecognitionLike;

const recogniser = (): RecognitionConstructor | null => {
  if (typeof window === 'undefined') return null;
  const scope = window as unknown as {
    SpeechRecognition?: RecognitionConstructor;
    webkitSpeechRecognition?: RecognitionConstructor;
  };
  return scope.SpeechRecognition ?? scope.webkitSpeechRecognition ?? null;
};

export const recognitionAvailable = (): boolean => recogniser() !== null;

export interface Heard {
  transcript: string;
  confidence: number;
}

/**
 * Listens once and resolves with what was heard. Rejects with a short reason
 * the interface can show: 'unsupported', 'no-speech', 'not-allowed'.
 */
export function listenOnce(accent: Accent = 'uk', timeoutMs = 8000): Promise<Heard> {
  const Recognition = recogniser();
  if (!Recognition) return Promise.reject(new Error('unsupported'));

  return new Promise<Heard>((resolve, reject) => {
    const recognition = new Recognition();
    recognition.lang = accent === 'uk' ? 'en-GB' : 'en-US';
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    let settled = false;
    const finish = (fn: () => void) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      try {
        recognition.abort();
      } catch {
        /* already stopped */
      }
      fn();
    };

    const timer = window.setTimeout(() => finish(() => reject(new Error('no-speech'))), timeoutMs);

    recognition.onresult = (event) => {
      const best = event.results[0]?.[0];
      finish(() => (best
        ? resolve({ transcript: best.transcript, confidence: best.confidence })
        : reject(new Error('no-speech'))));
    };
    recognition.onerror = (event) => finish(() => reject(new Error(event.error || 'error')));
    recognition.onend = () => finish(() => reject(new Error('no-speech')));

    try {
      recognition.start();
    } catch {
      finish(() => reject(new Error('error')));
    }
  });
}
