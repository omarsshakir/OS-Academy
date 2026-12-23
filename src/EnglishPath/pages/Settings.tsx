import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Languages, Trash2, Volume2 } from 'lucide-react';
import { englishVoices, speak } from '@/EnglishPath/lib/speech';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';
import { Modal } from '@/shared/components/Modal';

/** EnglishPath's own settings. Theme and browser data live in the academy's settings. */
export default function Settings() {
  const { settings, updateSettings, resetProgress, progress } = useEnglish();
  const [confirming, setConfirming] = useState(false);
  const voices = englishVoices();

  return (
    <div className="grid gap-5">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">Settings</p>
          <h1 className="os-page-title">EnglishPath settings</h1>
          <p className="os-page-desc">
            Voice, speed and translations. Theme and this browser's saved data live in{' '}
            <Link to="/settings">the academy&apos;s settings</Link>.
          </p>
        </div>
      </header>

      <section className="os-card os-card--pad grid gap-4">
        <div className="os-card__head">
          <div>
            <h2 className="os-card__title">Voice</h2>
            <p className="os-card__subtitle">
              {voices.length > 0
                ? `${voices.length} English voice${voices.length === 1 ? '' : 's'} on this device.`
                : 'No English voice is installed on this device, so nothing will be spoken.'}
            </p>
          </div>
          <Volume2 size={18} aria-hidden style={{ color: 'var(--platform-accent)' }} />
        </div>

        <div className="os-field">
          <span className="os-label">Accent</span>
          <div className="flex flex-wrap gap-2">
            {(['uk', 'us'] as const).map((accent) => (
              <button
                key={accent}
                type="button"
                className={`os-btn os-btn--sm ${settings.accent === accent ? 'os-btn--platform' : 'os-btn--outline'}`}
                aria-pressed={settings.accent === accent}
                onClick={() => {
                  updateSettings({ accent });
                  speak(accent === 'uk' ? 'British English' : 'American English', { accent });
                }}
              >
                {accent === 'uk' ? 'British' : 'American'}
              </button>
            ))}
          </div>
        </div>

        <div className="os-field">
          <label className="os-label" htmlFor="rate">Speed — {settings.rate.toFixed(2)}×</label>
          <input
            id="rate"
            type="range"
            min={0.5}
            max={1.3}
            step={0.05}
            value={settings.rate}
            onChange={(event) => updateSettings({ rate: Number(event.target.value) })}
          />
          <button
            type="button"
            className="os-btn os-btn--outline os-btn--sm justify-self-start"
            onClick={() => speak('This is how fast I will read your lessons.', { accent: settings.accent, rate: settings.rate })}
          >
            Try it
          </button>
        </div>

        <label className="flex items-center gap-2 text-sm" style={{ color: 'var(--os-text-secondary)' }}>
          <input
            type="checkbox"
            checked={settings.autoSpeak}
            onChange={(event) => updateSettings({ autoSpeak: event.target.checked })}
          />
          Read new words aloud automatically when a lesson shows them
        </label>
      </section>

      <section className="os-card os-card--pad grid gap-3">
        <div className="os-card__head">
          <div>
            <h2 className="os-card__title">Arabic</h2>
            <p className="os-card__subtitle">
              Translations sit beside the English. Hide them once a level stops needing them — that
              moment is part of learning.
            </p>
          </div>
          <Languages size={18} aria-hidden style={{ color: 'var(--platform-accent)' }} />
        </div>
        <label className="flex items-center gap-2 text-sm" style={{ color: 'var(--os-text-secondary)' }}>
          <input
            type="checkbox"
            checked={settings.showArabic}
            onChange={(event) => updateSettings({ showArabic: event.target.checked })}
          />
          Show Arabic translations
        </label>
      </section>

      <section className="os-card os-card--pad grid gap-3">
        <div className="os-card__head">
          <div>
            <h2 className="os-card__title">Your data</h2>
            <p className="os-card__subtitle">
              {progress.completedLessons.length} lessons, {progress.learnedWords.length} words and{' '}
              {Object.keys(progress.cards).length} review cards are stored in this browser only. They
              are not copied to any server, so another browser or device starts fresh.
            </p>
          </div>
        </div>
        <div>
          <button type="button" className="os-btn os-btn--danger os-btn--sm" onClick={() => setConfirming(true)}>
            <Trash2 size={14} aria-hidden />
            Reset my English progress
          </button>
        </div>
      </section>

      <Modal
        open={confirming}
        title="Reset EnglishPath progress?"
        onClose={() => setConfirming(false)}
        actions={(
          <>
            <button type="button" className="os-btn os-btn--outline" onClick={() => setConfirming(false)}>Cancel</button>
            <button
              type="button"
              className="os-btn os-btn--danger"
              onClick={() => {
                resetProgress();
                setConfirming(false);
              }}
            >
              Reset everything
            </button>
          </>
        )}
      >
        <p className="flex gap-2">
          <AlertTriangle size={18} aria-hidden style={{ color: 'var(--os-english-2)', flex: 'none' }} />
          <span>
            Lessons, known words, favourites and the whole review deck are cleared. Your other sites
            are not affected, and this cannot be undone.
          </span>
        </p>
      </Modal>
    </div>
  );
}
