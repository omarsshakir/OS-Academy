import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Lock, Search, X } from 'lucide-react';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import {
  CATEGORY_LABEL, COURSES, SITE_COURSE_PAGE, type Course, type CourseCategory,
} from '@/shared/courses/catalog';
import { CourseCard } from '@/shared/courses/components';
import { useCatalogue } from '@/shared/courses/useCatalogue';
import type { PlatformId } from '@/shared/platforms';
import { enrollmentFor, useMyEnrollments } from '@/shared/commerce/enrollments';
import { EnrollmentJourney, SectionHead } from '@/app/academy/sections';
import { SHOWCASE } from '@/shared/showcase';

/**
 * /courses — the catalogue: search and filter every course.
 *
 * The filters live in the URL (?q=&category=&level=&lang=&soon=), so a
 * filtered view can be linked to. A learner the server sent here from a
 * course their account does not hold (?site=…&locked=1) is told so plainly —
 * and told when access was withdrawn rather than never held.
 */

const LOCKED_NOUN: Record<PlatformId, string> = {
  programming: 'the technology courses',
  turkish: 'the Turkish course',
  english: 'the English course',
  kurdish: 'the Kurdish course',
};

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
  const { failed } = useCatalogue();
  useDocumentTitle('Courses');

  const query = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const level = params.get('level') ?? '';
  const lang = params.get('lang') ?? '';
  const includeSoon = params.get('soon') !== '0';
  const lockedSite = params.get('locked') ? params.get('site') : null;
  const locked = lockedSite && lockedSite in LOCKED_NOUN
    ? { noun: LOCKED_NOUN[lockedSite as PlatformId], to: SITE_COURSE_PAGE[lockedSite as PlatformId] }
    : null;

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
  const clear = () => {
    const next = new URLSearchParams();
    if (lockedSite) { next.set('site', lockedSite); next.set('locked', '1'); }
    setParams(next, { replace: true });
  };

  return (
    <main id="os-main" tabIndex={-1} className="outline-none ac-catalogue">
      <header className="ac-page-hero">
        <div className="os-container">
          <p className="ac-eyebrow">Courses</p>
          <h1 className="ac-page-hero__title">Explore our courses</h1>
          <p className="ac-page-hero__lead">
            Every course the academy teaches, with its curriculum and level — and the subjects being
            prepared next.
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
        {locked && lockedSite && <LockedNotice site={lockedSite as PlatformId} noun={locked.noun} to={locked.to} />}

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

        {failed && (
          <p className="os-hint mb-4" role="note">Course availability could not be loaded right now — course details are still available.</p>
        )}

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
                  {/* The showcase has no accounts, so no way to ask to be told. */}
                  {SHOWCASE
                    ? 'These courses are being written now and are not taught yet.'
                    : 'These courses are being written now and are not taught yet — ask to be told when one opens and we will write to you once it does.'}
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
          <SectionHead id="journey-title" eyebrow="Enrollment" title="From choosing to learning">
            The academy administrator provides your student account and assigns your courses to it;
            they are waiting in My Learning when you first sign in.{' '}
            <Link className="os-link" to="/how-it-works">How enrollment works</Link>
          </SectionHead>
          <EnrollmentJourney />
        </section>
      </div>
    </main>
  );
}

/** Why a course did not open: never enrolled, or access withdrawn. */
function LockedNotice({ site, noun, to }: { site: PlatformId; noun: string; to: string }) {
  const mine = useMyEnrollments();
  const product = COURSES.find((course) => course.site === site && course.productSlug)?.productSlug;
  const withdrawn = product ? enrollmentFor(mine.enrollments, product)?.status === 'revoked' : false;
  return (
    <div className="os-alert os-alert--warning mb-6" role="status">
      <Lock size={18} aria-hidden />
      {withdrawn ? (
        <div>
          <p className="os-alert__title">Access to {noun} is unavailable</p>
          <p>
            Your access to {noun} has been withdrawn. Your progress is kept and returns if access is restored —
            ask the academy administrator if you think this is a mistake.
          </p>
        </div>
      ) : (
        <div>
          <p className="os-alert__title">Your account does not include {noun} yet</p>
          <p>
            Ask the academy administrator to assign it to your account.{' '}
            <Link className="os-link" to={to}>See what&apos;s included</Link>
          </p>
        </div>
      )}
    </div>
  );
}
