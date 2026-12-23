import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import {
  CATEGORY_LABEL, COURSES, type Course, type CourseCategory,
} from '@/shared/courses/catalog';
import { CourseCard } from '@/shared/courses/components';
import { LearningJourney, SectionHead } from '@/app/academy/sections';

/**
 * /courses — the catalogue: search and filter every course.
 *
 * The filters live in the URL (?q=&category=&level=&lang=&soon=), so a
 * filtered view can be linked to. Every course listed as available is open to
 * every visitor.
 */

const SUGGESTIONS = ['Python', 'Cybersecurity', 'Turkish', 'Artificial Intelligence'];

// Built from the catalogue's own families, so a new one appears here by
// existing rather than by being added in two places.
const CATEGORIES = [
  { id: '', label: 'All courses' },
  ...(Object.keys(CATEGORY_LABEL) as CourseCategory[])
    .map((id) => ({ id, label: CATEGORY_LABEL[id] })),
];

const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'A1', 'A2', 'B1', 'B2', 'C1', 'C1+'];
const INSTRUCTION = ['English', 'Arabic', 'Kurdish (Sorani)'];

function matches(course: Course, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    course.title, course.summary, course.topic, ...course.skills, ...course.keywords,
    ...course.modules.map((module) => module.title),
  ].join(' ').toLowerCase();
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export default function CoursesPage() {
  const [params, setParams] = useSearchParams();
  useDocumentTitle('Courses');

  const query = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const level = params.get('level') ?? '';
  const lang = params.get('lang') ?? '';
  const includeSoon = params.get('soon') !== '0';

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => COURSES.filter((course) => (
    (!category || course.category === category)
    && (!level || course.levels.includes(level))
    && (!lang || course.instruction.includes(lang))
    && (includeSoon || course.status === 'available')
    && matches(course, query)
  )).sort((a, b) => Number(b.status === 'available') - Number(a.status === 'available')),
  [category, level, lang, includeSoon, query]);

  const filtered = Boolean(query || category || level || lang || !includeSoon);
  // Open courses and announced ones are different offers, so they are shown
  // as different sections rather than one grid sorted by availability.
  const open = results.filter((course) => course.status === 'available');
  const soon = results.filter((course) => course.status !== 'available');
  const clear = () => setParams(new URLSearchParams(), { replace: true });

  return (
    <main id="os-main" tabIndex={-1} className="outline-none ac-catalogue">
      <header className="ac-page-hero">
        <div className="os-container">
          <p className="ac-eyebrow">Courses</p>
          <h1 className="ac-page-hero__title">Explore our courses</h1>
          <p className="ac-page-hero__lead">
            Every course the academy teaches, with its curriculum and level — all open, with no
            sign-in — and the subjects being prepared next.
          </p>

          <form className="ac-search" role="search" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="course-search" className="sr-only">What do you want to learn?</label>
            <Search size={20} aria-hidden className="ac-search__icon" />
            <input
              id="course-search"
              type="search"
              className="ac-search__input"
              placeholder="What do you want to learn?"
              value={query}
              onChange={(event) => set('q', event.target.value)}
              autoComplete="off"
            />
            {query && (
              <button type="button" className="ac-search__clear" aria-label="Clear the search" onClick={() => set('q', '')}>
                <X size={18} aria-hidden />
              </button>
            )}
          </form>
          <p className="ac-suggest">
            <span className="ac-suggest__label">Try:</span>
            {SUGGESTIONS.map((word) => (
              <button key={word} type="button" className="ac-chip" onClick={() => set('q', word)}>{word}</button>
            ))}
          </p>
        </div>
      </header>

      <div className="os-container ac-catalogue__body">
        <div className="ac-filters" role="group" aria-label="Filter courses">
          <div className="ac-segmented" role="group" aria-label="Category">
            {CATEGORIES.map((item) => (
              <button
                key={item.id || 'all'}
                type="button"
                aria-pressed={category === item.id}
                className={`ac-segmented__item${category === item.id ? ' is-active' : ''}`}
                onClick={() => set('category', item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <label className="ac-select">
            <span className="ac-select__label">Level</span>
            <select value={level} onChange={(event) => set('level', event.target.value)}>
              <option value="">All levels</option>
              {LEVELS.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="ac-select">
            <span className="ac-select__label">Taught in</span>
            <select value={lang} onChange={(event) => set('lang', event.target.value)}>
              <option value="">Any language</option>
              {INSTRUCTION.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="ac-toggle">
            <input type="checkbox" checked={includeSoon} onChange={(event) => set('soon', event.target.checked ? '' : '0')} />
            <span>Show upcoming courses</span>
          </label>
        </div>

        <div className="ac-results-bar">
          <p className="ac-results" role="status" aria-live="polite">
            {results.length === 1 ? '1 course' : `${results.length} courses`}
            {filtered ? ' match your search' : ''}
          </p>
          {filtered && (
            <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={clear}>Clear filters</button>
          )}
        </div>

        {results.length > 0 ? (
          <>
            {open.length > 0 && (
              <div className="ac-grid">
                {open.map((course) => (
                  <CourseCard key={course.slug} course={course} headingLevel={2} />
                ))}
              </div>
            )}

            {/* Announced courses get a section of their own rather than a
                greyed-out tail to the grid: the academy is still being built,
                and saying so deliberately reads better than hiding it. */}
            {soon.length > 0 && (
              <section className="ac-section ac-section--compact ac-soon" aria-labelledby="soon-title">
                <SectionHead id="soon-title" eyebrow="In preparation" title="Coming soon">
                  These courses are being written now and are not taught yet.
                </SectionHead>
                <div className="ac-grid">
                  {soon.map((course) => (
                    <CourseCard key={course.slug} course={course} headingLevel={2} />
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          <div className="ac-empty">
            <p className="ac-empty__title">No course matches that yet.</p>
            <p className="os-hint">Try another word, or clear the filters to see every course.</p>
            <button type="button" className="os-btn os-btn--outline" onClick={clear}>Show all courses</button>
          </div>
        )}

        <section className="ac-section ac-section--compact" aria-labelledby="journey-title">
          <SectionHead id="journey-title" eyebrow="Open to everyone" title="From choosing to learning">
            Open any course and start: there is no account, sign-in or enrolment. Your progress is
            kept in this browser.{' '}
            <Link className="os-link" to="/how-it-works">How it works</Link>
          </SectionHead>
          <LearningJourney />
        </section>
      </div>
    </main>
  );
}
