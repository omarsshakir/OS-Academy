import { useEffect, useState } from 'react';
import { Volume2, Turtle } from 'lucide-react';
import { onVoicesReady, speak, speechAvailable } from '@/EnglishPath/lib/speech';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';

/**
 * A button that says the text beside it, in the learner's chosen accent.
 *
 * If the device has no English voice, the button says so rather than doing
 * nothing when pressed — silence with no explanation is the worst outcome for
 * a learner who is trying to hear a word.
 */
export function Speak({
  text,
  slow = false,
  label,
  size = 15,
  className = 'os-btn os-btn--ghost os-btn--sm',
}: {
  text: string;
  slow?: boolean;
  label?: string;
  size?: number;
  className?: string;
}) {
  const { settings } = useEnglish();
  const [ready, setReady] = useState(speechAvailable());

  useEffect(() => onVoicesReady(() => setReady(speechAvailable())), []);

  if (!ready) {
    return (
      <span className="os-hint" title="This browser has no English voice installed.">
        no voice
      </span>
    );
  }

  return (
    <button
      type="button"
      className={className}
      aria-label={label ?? `Listen: ${text}`}
      onClick={() => speak(text, { accent: settings.accent, rate: slow ? 0.7 : settings.rate })}
    >
      {slow ? <Turtle size={size} aria-hidden /> : <Volume2 size={size} aria-hidden />}
      {label && <span>{label}</span>}
    </button>
  );
}

/** Normal speed and slow, side by side — what a pronunciation page needs. */
export function SpeakPair({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-1">
      <Speak text={text} />
      <Speak text={text} slow />
    </span>
  );
}
