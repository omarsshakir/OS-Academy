import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import kurdishCatalog from '@/generated/kurdish-catalog.json';
import { kurdishSummary } from '@/shared/progress/summaries';
import { useStorageVersion } from '@/shared/progress/useStorageVersion';
import { readJson } from '@/shared/utilities/storage';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { percent } from '@/shared/utilities/format';

/**
 * KurdishPath progress, in the platform's own Arabic interface.
 *
 * KurdishPath already recorded every exercise result, favourite, difficult
 * word and answer streak; it had no page that showed them together. Every
 * figure below is read from that saved data.
 */

const SECTION_LABELS: Record<string, string> = {
  grammar: 'القواعد',
  numbers: 'دروس الأرقام',
  games: 'ألعاب الأرقام',
  listening: 'الاستماع',
};

type ExerciseStats = Record<string, { attempts: number; correct: number }>;

export default function KurdishProgressPage() {
  useDocumentTitle('التقدّم · Kurdish');
  const version = useStorageVersion((key) => key?.startsWith('skk:v1:') ?? true);

  const data = useMemo(() => {
    void version;
    const stats = readJson<ExerciseStats>('skk:v1:exerciseStats', {});
    const attempts = Object.values(stats).reduce((sum, s) => sum + (s.attempts ?? 0), 0);
    const correct = Object.values(stats).reduce((sum, s) => sum + (s.correct ?? 0), 0);
    const allIds = kurdishCatalog.topics.flatMap((topic) => topic.exercises);
    return {
      summary: kurdishSummary(),
      mastered: allIds.filter((id) => (stats[id]?.correct ?? 0) > 0).length,
      totalExercises: allIds.length,
      stats,
      attempts,
      correct,
      favorites: readJson<string[]>('skk:v1:favoriteWordIds', []).length,
      difficult: readJson<string[]>('skk:v1:difficultWordIds', []).length,
      streak: readJson<{ current: number; best: number }>('skk:v1:streak', { current: 0, best: 0 }),
    };
  }, [version]);

  const tiles = [
    { label: 'إجمالي التقدّم', value: `${data.summary.percent ?? 0}%` },
    { label: 'محاولات الإجابة', value: String(data.attempts) },
    { label: 'الدقة', value: data.attempts ? `${percent(data.correct, data.attempts)}%` : '—' },
    { label: 'الكلمات المفضلة', value: String(data.favorites) },
    { label: 'الكلمات الصعبة', value: String(data.difficult) },
    { label: 'أفضل سلسلة إجابات صحيحة', value: String(data.streak.best ?? 0) },
  ];

  const sections = ['grammar', 'numbers', 'games', 'listening'];

  return (
    <div className="page fade-in">
      <div className="page-header">
        <span className="eyebrow">تقدّمي</span>
        <h1>تقدّمك في تعلّم الكردية</h1>
        <p className="text-secondary">
          أجبت إجابة صحيحة عن {data.mastered} من أصل {data.totalExercises} تمرينًا. يُحفظ تقدّمك في هذا
          المتصفح، ويُزامَن مع حسابك في OS Academy عند تسجيل الدخول.
        </p>
      </div>

      <div className="grid grid-cards stagger-in">
        {tiles.map((tile) => (
          <div key={tile.label} className="card card-pad">
            <p className="hint">{tile.label}</p>
            <p className="hero-stat-value tabular-nums" style={{ marginTop: 'var(--space-2)' }}>{tile.value}</p>
          </div>
        ))}
      </div>

      {sections.map((section) => {
        const topics = kurdishCatalog.topics.filter((topic) => topic.section === section);
        return (
          <section key={section} style={{ marginTop: 'var(--space-12)' }}>
            <div className="page-toolbar">
              <h2 className="section-title" style={{ marginBottom: 0 }}>{SECTION_LABELS[section]}</h2>
            </div>
            <div className="grid grid-cards">
              {topics.map((topic) => {
                const done = topic.exercises.filter((id) => (data.stats[id]?.correct ?? 0) > 0).length;
                const value = percent(done, topic.exercises.length);
                return (
                  <Link key={topic.id} to={topic.path} className="card card-pad section-card" style={{ padding: 'var(--space-6)' }}>
                    <h3 style={{ fontSize: 'var(--text-md)' }}>{topic.title}</h3>
                    <p className="hint">{done} من {topic.exercises.length} مكتمل</p>
                    <div className="timer-bar-track" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={topic.title}>
                      <div className="timer-bar-fill" style={{ width: `${value}%` }} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
