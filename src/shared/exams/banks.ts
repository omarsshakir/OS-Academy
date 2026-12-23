/**
 * The language examination banks, as the build bundles them.
 *
 * `npm run exams:generate` writes them from the curricula into
 * src/generated/exam-banks/ (git-ignored), one file per course and level, and
 * `npm run build` runs it first. Each level becomes its own file in the site,
 * downloaded only when that level is sat; the manifest of question counts is
 * small and comes with the examination pages, so the hall can show every
 * level without loading any bank.
 *
 * A checkout that has not generated the banks still builds and runs: every
 * level then shows as not ready.
 */
import type { BankQuestion } from './engine';
import type { ExamLevelId, ExamSite } from './types';

type Manifest = Partial<Record<ExamSite, Partial<Record<ExamLevelId, number>>>>;

const manifests = import.meta.glob<Manifest>('/src/generated/exam-banks/manifest.json', {
  eager: true, import: 'default',
});
const MANIFEST: Manifest = Object.values(manifests)[0] ?? {};

const LEVEL_FILES = import.meta.glob<BankQuestion[]>('/src/generated/exam-banks/*/*.json', {
  import: 'default',
});

export const levelCount = (site: ExamSite, level: ExamLevelId): number => MANIFEST[site]?.[level] ?? 0;

export async function loadLevel(site: ExamSite, level: ExamLevelId): Promise<BankQuestion[]> {
  const load = LEVEL_FILES[`/src/generated/exam-banks/${site}/${level}.json`];
  return load ? load() : [];
}
