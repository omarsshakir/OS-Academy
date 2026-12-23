import {
  createContext, useCallback, useContext, useEffect, useMemo, useState,
  type ReactNode,
} from 'react';
import type { SupportLang } from '@/TurkishPath/types/content';
import { STORAGE_KEYS, readStore, writeStore } from '@/TurkishPath/lib/storage';
import { audio, type SpeechRate } from '@/TurkishPath/lib/audio';
import { useTheme } from '@/shared/theme/ThemeProvider';

export interface Settings {
  /** Which translation the student reads: Arabic or Sorani Kurdish. */
  lang: SupportLang;
  /** Show both translations side by side instead of just the active one. */
  showBoth: boolean;
  /**
   * The academy-wide theme. TurkishPath used to own this; OS Academy's
   * ThemeProvider does now, so every platform shares one switch. It stays on
   * the Settings shape so the Turkish settings page keeps working unchanged.
   */
  theme: 'light' | 'dark' | 'system';
  /** Default speech rate for every audio button. */
  rate: SpeechRate;
  /** Chosen browser voice, or null for "best Turkish available". */
  voiceURI: string | null;
  /** Speak a word automatically when its detail panel opens. */
  autoplay: boolean;
  /** Show the pronunciation guide under Turkish text. */
  showPronunciation: boolean;
  /** Teacher mode shows the teacher tools (lessons and words authored in this browser). */
  teacherMode: boolean;
}

type StoredSettings = Omit<Settings, 'theme'>;

const DEFAULTS: StoredSettings = {
  lang: 'ar',
  showBoth: false,
  rate: 'normal',
  voiceURI: null,
  autoplay: false,
  showPronunciation: true,
  teacherMode: false,
};

interface SettingsValue extends Settings {
  set: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  toggleLang: () => void;
  reset: () => void;
  /** Resolved theme after applying the system preference. */
  resolvedTheme: 'light' | 'dark';
}

const SettingsContext = createContext<SettingsValue | null>(null);

function readStoredSettings(): StoredSettings {
  const stored = readStore<Partial<Settings>>(STORAGE_KEYS.settings, {});
  const { theme, ...rest } = stored;
  void theme; // migrated into the academy theme on first load (see ThemeProvider)
  return { ...DEFAULTS, ...rest };
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const academyTheme = useTheme();
  const [settings, setSettings] = useState<StoredSettings>(readStoredSettings);

  useEffect(() => {
    writeStore(STORAGE_KEYS.settings, settings);
    audio.webSpeechProvider.setPreferredVoice(settings.voiceURI);
  }, [settings]);

  const { setPreference } = academyTheme;

  const set = useCallback(<K extends keyof Settings>(key: K, value: Settings[K]) => {
    if (key === 'theme') {
      setPreference(value as Settings['theme']);
      return;
    }
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, [setPreference]);

  const toggleLang = useCallback(() => {
    setSettings((prev) => ({ ...prev, lang: prev.lang === 'ar' ? 'ku' : 'ar' }));
  }, []);

  const reset = useCallback(() => setSettings(DEFAULTS), []);

  const value = useMemo<SettingsValue>(
    () => ({
      ...settings,
      theme: academyTheme.preference,
      resolvedTheme: academyTheme.resolved,
      set,
      toggleLang,
      reset,
    }),
    [settings, academyTheme.preference, academyTheme.resolved, set, toggleLang, reset],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside <SettingsProvider>');
  return ctx;
}

/** Shorthand for reading the active translation out of a bilingual value. */
export function useT() {
  const { lang, showBoth } = useSettings();
  return useMemo(
    () => ({
      lang,
      showBoth,
      t: (value: { ar: string; ku: string }) => (lang === 'ar' ? value.ar : value.ku),
      other: (value: { ar: string; ku: string }) => (lang === 'ar' ? value.ku : value.ar),
      otherLang: (lang === 'ar' ? 'ku' : 'ar') as SupportLang,
    }),
    [lang, showBoth],
  );
}
