import {
  BookOpen, ClipboardCheck, Flame, GraduationCap, Headphones, Home, Layers, Library,
  ListChecks, Mic, Repeat, Settings as SettingsIcon, Sparkles, Star,
  TrendingUp, Volume2,
} from 'lucide-react';
import { NavGroup, NavItem, PlatformIdentity } from '@/shared/layout/SidebarNav';
import { LEVELS, COUNTS, lessonsAt } from '@/EnglishPath/content';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';

/**
 * EnglishPath's navigation: Learn, Practise, Progress.
 *
 * The level list is the spine of the site, so it sits in the sidebar with its
 * own progress: a learner should always be able to see how far through A2 they
 * are without opening a page to find out.
 */
export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { progress, due, streak } = useEnglish();
  const completed = new Set(progress.completedLessons);

  return (
    <>
      <PlatformIdentity
        platform="english"
        name="English"
        subtitle="Learn English · A1 → C1+"
        to="/english"
        onNavigate={onNavigate}
      />

      <NavGroup title="Learn" aside="تعلّم" asideLang="ar">
        <NavItem to="/english" end label="Dashboard" icon={<Home size={17} />} onNavigate={onNavigate} />
        <NavItem to="/english/levels" label="Levels" icon={<GraduationCap size={17} />} meta={`${completed.size}/${COUNTS.lessons}`} onNavigate={onNavigate} />
        <NavItem to="/english/vocabulary" label="Vocabulary" icon={<BookOpen size={17} />} meta={COUNTS.words} onNavigate={onNavigate} />
        <NavItem to="/english/grammar" label="Grammar" icon={<Layers size={17} />} meta={COUNTS.grammar} onNavigate={onNavigate} />
        <NavItem to="/english/pronunciation" label="Pronunciation" icon={<Volume2 size={17} />} meta={COUNTS.sounds} onNavigate={onNavigate} />
        <NavItem to="/english/verbs" label="Irregular verbs" icon={<Library size={17} />} meta={COUNTS.verbs} onNavigate={onNavigate} />
      </NavGroup>

      <NavGroup title="The levels" aside="المستويات" asideLang="ar">
        {LEVELS.map((level) => {
          // By the level's own lessons, not by an id prefix: "c1" would
          // otherwise swallow every "c1plus" lesson.
          const lessons = lessonsAt(level.id);
          const done = lessons.filter((lesson) => completed.has(lesson.id)).length;
          return (
            <NavItem
              key={level.id}
              to={`/english/levels/${level.id}`}
              label={`${level.code} · ${level.name}`}
              icon={<span className="ep-level-chip">{level.code}</span>}
              meta={`${done}/${lessons.length}`}
              onNavigate={onNavigate}
            />
          );
        })}
      </NavGroup>

      <NavGroup title="Practise" aside="تدرّب" asideLang="ar">
        <NavItem to="/english/review" label="Today's review" icon={<Repeat size={17} />} badge={due.length} onNavigate={onNavigate} />
        <NavItem to="/english/practice/vocabulary" label="Vocabulary practice" icon={<ListChecks size={17} />} onNavigate={onNavigate} />
        <NavItem to="/english/practice/listening" label="Listening" icon={<Headphones size={17} />} onNavigate={onNavigate} />
        <NavItem to="/english/practice/speaking" label="Speaking" icon={<Mic size={17} />} onNavigate={onNavigate} />
        <NavItem to="/english/reading" label="Reading" icon={<Sparkles size={17} />} onNavigate={onNavigate} />
        <NavItem to="/english/exams" label="Examinations" icon={<ClipboardCheck size={17} />} onNavigate={onNavigate} />
      </NavGroup>

      <NavGroup title="You" aside="أنت" asideLang="ar">
        <NavItem to="/english/progress" label="My progress" icon={<TrendingUp size={17} />} meta={streak ? <span className="inline-flex items-center gap-1"><Flame size={13} style={{ color: 'var(--os-english-2)' }} aria-hidden />{streak}</span> : undefined} onNavigate={onNavigate} />
        <NavItem to="/english/favourites" label="Favourites" icon={<Star size={17} />} meta={progress.favourites.length || undefined} onNavigate={onNavigate} />
        <NavItem to="/english/settings" label="Settings" icon={<SettingsIcon size={17} />} onNavigate={onNavigate} />
      </NavGroup>

    </>
  );
}
