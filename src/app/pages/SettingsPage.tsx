import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardCheck, HardDrive, Monitor, Moon, Palette, SlidersHorizontal, Sun, Trash2,
} from 'lucide-react';
import { useTheme, type ThemePreference } from '@/shared/theme/ThemeProvider';
import { Modal } from '@/shared/components/Modal';
import { AREA_LABEL } from '@/shared/courses/catalog';
import { PLATFORMS, type PlatformId } from '@/shared/platforms';
import { forgetLearnerKey } from '@/shared/api/learner';
import { resetPlatformProgress } from '@/shared/progress/reset';
import { removeKey } from '@/shared/utilities/storage';
import { useDocumentTitle, useScrollToHash } from '@/shared/utilities/hooks';

/** Settings: appearance, each course's own settings, and this browser's saved progress. */
export default function SettingsPage() {
  useDocumentTitle('Settings');
  useScrollToHash(true);
  return (
    <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="academy">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">Settings</p>
          <h1 className="os-page-title">Settings</h1>
          <p className="os-page-desc">
            Appearance applies to the whole academy. There is no account: everything below is kept in
            this browser.
          </p>
        </div>
      </header>

      <div className="os-settings">
        <AppearanceSection />
        <StorageSection />
        <PlatformSection />
        <DataSection />
        <ExamSection />
      </div>
    </main>
  );
}

function Section({ id, icon, title, subtitle, children }: {
  id?: string;
  icon: ReactNode;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="os-card os-card--pad" aria-labelledby={`${id ?? title}-title`}>
      <div className="mb-4 flex items-start gap-3">
        <span className="os-list-item__icon" aria-hidden>{icon}</span>
        <div>
          <h2 id={`${id ?? title}-title`} className="os-card__title">{title}</h2>
          {subtitle && <p className="os-card__subtitle">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

function AppearanceSection() {
  const { preference, setPreference } = useTheme();
  const options: Array<[ThemePreference, string, typeof Sun]> = [
    ['light', 'Light', Sun],
    ['dark', 'Dark', Moon],
    ['system', 'System', Monitor],
  ];
  return (
    <Section id="appearance" icon={<Palette size={18} />} title="Appearance" subtitle="Applies to every course alike.">
      <div className="os-segmented" role="group" aria-label="Theme">
        {options.map(([value, label, Icon]) => (
          <button
            key={value}
            type="button"
            className="os-segmented__item"
            aria-pressed={preference === value}
            onClick={() => setPreference(value)}
          >
            <Icon size={15} aria-hidden />
            {label}
          </button>
        ))}
      </div>
      <p className="os-hint mt-3">
        Animations follow your device&apos;s reduced-motion setting automatically.
      </p>
    </Section>
  );
}

function StorageSection() {
  return (
    <Section id="storage" icon={<HardDrive size={18} />} title="Saved in this browser">
      <p className="os-hint">
        Your lessons, scores, favourites, achievements and settings are saved in this browser on this
        device. They are not sent to a server, not linked to you, and not synchronised across browsers
        or devices: another browser, a private window or another device starts afresh. Clearing this
        site&apos;s data in your browser erases them.
      </p>
    </Section>
  );
}

function PlatformSection() {
  const [resetWidth, setResetWidth] = useState(false);
  return (
    <Section id="platforms" icon={<SlidersHorizontal size={18} />} title="Course settings">
      <div className="os-list">
        <div className="os-list-item" data-platform="turkish">
          <span className="os-list-item__body">
            <span className="os-list-item__title block">Turkish course</span>
            <span className="os-list-item__meta">Translation language (Arabic or Sorani), audio voice and speed, pronunciation guide, teacher mode.</span>
          </span>
          <Link to="/turkish/settings" className="os-btn os-btn--outline os-btn--sm">Open</Link>
        </div>
        <div className="os-list-item" data-platform="programming">
          <span className="os-list-item__body">
            <span className="os-list-item__title block">Technology</span>
            <span className="os-list-item__meta">Applies to every technology course: the lesson code panel remembers the width you drag it to.</span>
          </span>
          <button
            type="button"
            className="os-btn os-btn--outline os-btn--sm"
            onClick={() => {
              removeKey('algopath-lesson-width-v1');
              setResetWidth(true);
            }}
          >
            {resetWidth ? 'Reset' : 'Reset panel width'}
          </button>
        </div>
        <div className="os-list-item" data-platform="kurdish">
          <span className="os-list-item__body">
            <span className="os-list-item__title block">Kurdish course</span>
            <span className="os-list-item__meta">Kurdish pronunciation uses the KurdishTTS relay, falling back to your browser&apos;s voices.</span>
          </span>
        </div>
      </div>
    </Section>
  );
}

function DataSection() {
  const [target, setTarget] = useState<PlatformId | null>(null);
  const [done, setDone] = useState<PlatformId | null>(null);

  const confirmReset = () => {
    if (!target) return;
    resetPlatformProgress(target);
    setDone(target);
    setTarget(null);
  };

  return (
    <Section id="data" icon={<Trash2 size={18} />} title="Progress data" subtitle="Reset one learning area without touching the others.">
      <div className="os-list">
        {PLATFORMS.map((platform) => (
          <div key={platform.id} className="os-list-item" data-platform={platform.id}>
            <span className="os-list-item__body">
              <span className="os-list-item__title block">{AREA_LABEL[platform.id]}</span>
              <span className="os-list-item__meta">
                {done === platform.id ? 'Progress reset.' : 'Clears this progress from this browser.'}
              </span>
            </span>
            <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => setTarget(platform.id)}>
              Reset
            </button>
          </div>
        ))}
      </div>

      <Modal
        open={target !== null}
        title={target ? `Reset your ${AREA_LABEL[target].toLowerCase()} progress?` : ''}
        onClose={() => setTarget(null)}
        actions={(
          <>
            <button type="button" className="os-btn os-btn--outline" onClick={() => setTarget(null)}>Cancel</button>
            <button type="button" className="os-btn os-btn--danger" onClick={confirmReset}>
              Reset progress
            </button>
          </>
        )}
      >
        <p>
          Completed lessons, exercise results, favourites and review history for this learning area will
          be deleted from this browser. Your other courses are not affected. There is no other copy, so
          this cannot be undone.
        </p>
      </Modal>
    </Section>
  );
}

function ExamSection() {
  const [confirming, setConfirming] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <Section
      id="exams"
      icon={<ClipboardCheck size={18} />}
      title="Examination history"
      subtitle="Papers you sit are marked on the OS Academy server."
    >
      <p className="os-hint">
        To keep your examination papers apart from everyone else&apos;s, this browser holds a random key
        that is sent with each examination request. It is not linked to you or to this device, and the
        server keeps only a scrambled copy of it. Forgetting it starts the examinations afresh here: papers
        already sat stay on the server, anonymous, until old records are cleared, and this browser can no
        longer see them.
      </p>
      <div className="mt-3">
        <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => setConfirming(true)}>
          {done ? 'Forgotten' : 'Forget this browser\'s examination history'}
        </button>
      </div>
      <Modal
        open={confirming}
        title="Forget this browser's examination history?"
        onClose={() => setConfirming(false)}
        actions={(
          <>
            <button type="button" className="os-btn os-btn--outline" onClick={() => setConfirming(false)}>Cancel</button>
            <button
              type="button"
              className="os-btn os-btn--danger"
              onClick={() => {
                forgetLearnerKey();
                try { window.sessionStorage.removeItem('algopath-exam-engine-started'); } catch { /* unavailable */ }
                setDone(true);
                setConfirming(false);
              }}
            >
              Forget it
            </button>
          </>
        )}
      >
        <p>
          Your examination results and any paper in progress will no longer be shown in this browser.
          Lesson progress is not affected. This cannot be undone.
        </p>
      </Modal>
    </Section>
  );
}
