import { useEffect } from 'react';
import { useContent } from '@/TurkishPath/state/ContentContext';
import { useProgress } from '@/TurkishPath/state/ProgressContext';
import { readStore, writeStore } from '@/TurkishPath/lib/storage';
import { SUMMARY_STORAGE_KEY, computeTurkishSummary, type TurkishSummary } from '@/TurkishPath/lib/summary';

/**
 * Publishes TurkishPath's progress summary for the rest of OS Academy while
 * the Turkish platform is open, so the home page and the learning page can show it
 * without loading the Turkish curriculum. Renders nothing.
 */
export function SummaryPublisher() {
  const progress = useProgress();
  const { visibleLessons, vocabulary, sentencePacks } = useContent();

  useEffect(() => {
    if (!progress.ready) return undefined;
    const id = window.setTimeout(() => {
      const next = computeTurkishSummary(progress, { visibleLessons, vocabulary, sentencePacks });
      const current = readStore<TurkishSummary | null>(SUMMARY_STORAGE_KEY, null);
      const unchanged = current
        && current.source === next.source
        && current.overall === next.overall
        && current.currentLevel === next.currentLevel
        && current.nextLesson?.id === next.nextLesson?.id
        && current.lessons.total === next.lessons.total;
      if (!unchanged) writeStore(SUMMARY_STORAGE_KEY, next);
    }, 800);
    return () => window.clearTimeout(id);
  }, [progress, visibleLessons, vocabulary, sentencePacks]);

  return null;
}
