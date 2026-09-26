import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Hourglass, Sparkles } from 'lucide-react';
import { ErrorState } from '@/shared/components/States';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import {
  AVAILABLE, CATEGORY_LABEL, COURSE_BY_SLUG, COURSE_FOR_PRODUCT, type Course,
} from '@/shared/courses/catalog';
import {
  CourseCard, CourseVisual, EnrollPanel, LevelTrack, PriceTag, accentStyle, levelRange,
} from '@/shared/courses/components';
import { NotifyMe } from '@/shared/courses/NotifyMe';
import { useCatalogue } from '@/shared/courses/useCatalogue';
import { EnrollmentJourney } from '@/app/academy/sections';

/**
 * /courses/:slug — one course: what it is, who it is for, the curriculum,
 * what is included, the price (from the server) and how to enroll.
 *
 * The product URLs of the earlier shop (/courses/turkishpath, …) redirect to
 * their course, so old links keep working.
 */
export default function CourseDetailPage() {
  const { slug = '' } = useParams();
  const course = COURSE_BY_SLUG[slug];
  useDocumentTitle(course ? `${course.title} · Courses` : 'Courses');

  if (!course) {
    if (slug === 'aigopath') return <Navigate to="/courses?category=technology" replace />;
    if (COURSE_FOR_PRODUCT[slug]) return <Navigate to={`/courses/${COURSE_FOR_PRODUCT[slug]}`} replace />;
    return (
      <main id="os-main" tabIndex={-1} className="os-page outline-none">
        <ErrorState title="Course not found" message="There is no course at this address." />
        <p className="mt-4 text-center"><Link className="os-link" to="/courses">Browse all courses</Link></p>
      </main>
    );
  }
  return course.status === 'available' ? <AvailableCourse course={course} /> : <UpcomingCourse course={course} />;
}

const SINGULAR: Record<string, string> = {
  lessons: 'lesson', levels: 'level', exercises: 'exercise', concepts: 'concept', libraries: 'library',
  letters: 'letter', words: 'word', topics: 'topic', activities: 'activity',
};
const singular = (unit = '') => SINGULAR[unit] ?? unit;

function Breadcrumbs({ course }: { course: Course }) {
  const section = CATEGORY_LABEL[course.category];
  return (
    <nav className="ac-crumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link to="/courses">Courses</Link><ChevronRight size={14} aria-hidden /></li>
        <li><Link to={`/courses?category=${course.category}`}>{section}</Link><ChevronRight size={14} aria-hidden /></li>
        <li aria-current="page">{course.title}</li>
      </ol>
    </nav>
  );
}

function AvailableCourse({ course }: { course: Course }) {
  const { catalogue } = useCatalogue();
  const related = AVAILABLE
    .filter((other) => other.slug !== course.slug && other.category === course.category)
    .slice(0, 3);

  return (
    <main id="os-main" tabIndex={-1} className="outline-none ac-course" style={accentStyle(course.visual)}>
      <header className="ac-course__hero">
        <div className="os-container">
          <Breadcrumbs course={course} />
          <div className="ac-course__hero-grid">
            <div>
              <p className="ac-eyebrow">{course.category === 'languages' ? 'Language course' : course.topic}</p>
              <h1 className="ac-course__title">{course.title}</h1>
              <p className="ac-course__tagline">{course.tagline}</p>
              <dl className="ac-course__meta">
                <div><dt>Level</dt><dd>{levelRange(course)}</dd></div>
                <div><dt>Taught in</dt><dd>{course.instruction.join(' or ')}</dd></div>
                {course.facts.slice(0, 2).map((fact) => (
                  <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
                ))}
              </dl>
              <LevelTrack course={course} />
            </div>
            <div className="ac-course__art"><CourseVisual visual={course.visual} slug={course.slug} eager /></div>
          </div>
        </div>
      </header>

      <div className="os-container ac-course__layout">
        <div className="ac-course__main">
          <section aria-labelledby="overview-title" className="ac-course__block">
            <h2 id="overview-title" className="ac-course__h2">Course overview</h2>
            {course.overview.map((paragraph) => <p key={paragraph} className="ac-course__p">{paragraph}</p>)}
            <ul className="ac-tags" aria-label="Skills covered">
              {course.skills.map((skill) => <li key={skill} className="ac-tag">{skill}</li>)}
            </ul>
          </section>

          <div className="ac-course__two">
            <section aria-labelledby="audience-title" className="ac-course__block ac-panel">
              <h2 id="audience-title" className="ac-course__h3">Who this course is for</h2>
              <ul className="ac-ticks">
                {course.audience.map((item) => <li key={item}><CheckCircle2 size={16} aria-hidden />{item}</li>)}
              </ul>
            </section>
            <section aria-labelledby="prereq-title" className="ac-course__block ac-panel">
              <h2 id="prereq-title" className="ac-course__h3">Prerequisites</h2>
              <ul className="ac-ticks">
                {course.prerequisites.map((item) => <li key={item}><CheckCircle2 size={16} aria-hidden />{item}</li>)}
              </ul>
            </section>
          </div>

          <section aria-labelledby="learn-title" className="ac-course__block">
            <h2 id="learn-title" className="ac-course__h2">What you&apos;ll learn</h2>
            <p className="ac-course__p ac-muted">
              {course.modules.length} {course.levelKind === 'cefr' ? 'levels' : 'modules'}, in the order the course teaches them.
            </p>
            <ol className="ac-modules">
              {course.modules.map((module, index) => (
                <li key={module.title} className="ac-module">
                  <span className="ac-module__num" aria-hidden>{String(index + 1).padStart(2, '0')}</span>
                  <div className="ac-module__body">
                    <h3 className="ac-module__title">{module.title}</h3>
                    <p className="ac-module__detail">{module.detail}</p>
                  </div>
                  {module.count !== undefined && (
                    <span className="ac-module__count">
                      {module.count.toLocaleString('en-US')} {module.count === 1 ? singular(module.unit) : module.unit}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="structure-title" className="ac-course__block">
            <h2 id="structure-title" className="ac-course__h2">Course structure</h2>
            <dl className="ac-facts">
              {course.facts.map((fact) => (
                <div key={fact.label} className="ac-fact"><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
              ))}
            </dl>
            <h3 className="ac-course__h3 mt-6">Included with the course</h3>
            <ul className="ac-ticks ac-ticks--grid">
              {course.includes.map((item) => <li key={item}><Sparkles size={16} aria-hidden />{item}</li>)}
            </ul>
          </section>

          <section aria-labelledby="enrol-steps-title" className="ac-course__block">
            <h2 id="enrol-steps-title" className="ac-course__h2">How enrollment works</h2>
            <p className="ac-course__p ac-muted">
              Enroll, pay once, and the course opens in My Learning as soon as your payment is verified.
            </p>
            <EnrollmentJourney />
          </section>
        </div>

        <div className="ac-course__aside">
          <EnrollPanel course={course} catalogue={catalogue} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="ac-section ac-section--tint" aria-labelledby="related-title">
          <div className="os-container">
            <div className="ac-head-row">
              <div className="ac-head">
                <p className="ac-eyebrow">Keep exploring</p>
                <h2 id="related-title" className="ac-head__title">
                  More {CATEGORY_LABEL[course.category].toLowerCase()} courses
                </h2>
              </div>
              <Link to="/courses" className="os-btn os-btn--outline">All courses <ArrowRight size={16} aria-hidden /></Link>
            </div>
            <div className="ac-grid ac-grid--three">
              {related.map((other) => <CourseCard key={other.slug} course={other} catalogue={catalogue} />)}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function UpcomingCourse({ course }: { course: Course }) {
  const { catalogue } = useCatalogue();
  return (
    <main id="os-main" tabIndex={-1} className="outline-none ac-course" style={accentStyle(course.visual)}>
      <header className="ac-course__hero">
        <div className="os-container">
          <Breadcrumbs course={course} />
          <div className="ac-course__hero-grid">
            <div>
              <p className="ac-eyebrow"><Hourglass size={14} aria-hidden /> Coming soon</p>
              <h1 className="ac-course__title">{course.title}</h1>
              <p className="ac-course__tagline">{course.tagline}</p>
              {course.overview.map((paragraph) => <p key={paragraph} className="ac-course__p">{paragraph}</p>)}
              {/* What it will cost, which the academy has decided, next to the
                  fact that it cannot be bought, which is what the absence of a
                  product means. Saying the price is not offering the course. */}
              <PriceTag course={course} catalogue={catalogue} size="lg" />
              {/* The one thing this page can honestly offer: to say when the
                  course opens. There is no product behind it, so there is no
                  checkout here and nothing to pay. */}
              <NotifyMe course={course} />
              <div className="ac-hero__actions">
                <Link to={`/courses?category=${course.category}`} className="os-btn os-btn--primary os-btn--lg">
                  See available {CATEGORY_LABEL[course.category].toLowerCase()} courses
                  <ArrowRight size={18} aria-hidden />
                </Link>
                <Link to="/courses" className="os-btn os-btn--secondary os-btn--lg"><ArrowLeft size={18} aria-hidden /> All courses</Link>
              </div>
            </div>
            <div className="ac-course__art"><CourseVisual visual={course.visual} slug={course.slug} eager /></div>
          </div>
        </div>
      </header>
    </main>
  );
}
