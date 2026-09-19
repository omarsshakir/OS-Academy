import { Link } from 'react-router-dom';
import { ArrowRight, PlayCircle, Sparkles } from 'lucide-react';
import { useSignedInSites } from '@/shared/auth/AuthProvider';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { formatNumber } from '@/shared/utilities/format';
import {
  AVAILABLE, COURSE_BY_SLUG, LANGUAGE_COURSES, TECHNOLOGY_COURSES, type Course,
} from '@/shared/courses/catalog';
import { CourseCard, CourseVisual, accentStyle, levelRange } from '@/shared/courses/components';
import { useCatalogue } from '@/shared/courses/useCatalogue';
import {
  FinalCta, HowItWorks, InterestGrid, LearningLevels, SectionHead, WhyAcademy,
} from '@/app/academy/sections';
import programmingCatalog from '@/generated/programming-catalog.json';
import turkishCatalog from '@/generated/turkish-catalog.json';
import kurdishCatalog from '@/generated/kurdish-catalog.json';
import englishCatalog from '@/generated/english-catalog.json';

/**
 * The OS Academy home page: an academy of courses, not a list of sites.
 *
 * Course-first: what you can learn, what each course contains, what it costs
 * (from the server), and how to start. The four learning environments behind
 * the courses are never named here. Every number is read from the content.
 */

const FEATURED = ['python-programming', 'artificial-intelligence', 'learn-turkish'];

export default function HomePage() {
  useDocumentTitle(undefined);
  const signedIn = useSignedInSites();
  const { catalogue } = useCatalogue();

  const technology = TECHNOLOGY_COURSES;
  const languages = LANGUAGE_COURSES.filter((course) => course.status === 'available');
  const upcomingLanguages = LANGUAGE_COURSES.filter((course) => course.status !== 'available');
  const techAvailable = technology.filter((course) => course.status === 'available').length;

  const words = turkishCatalog.counts.words + englishCatalog.counts.words + kurdishCatalog.counts.words;
  const highlights = [
    { value: String(AVAILABLE.length), label: 'courses available' },
    { value: formatNumber(programmingCatalog.levels), label: 'hands-on coding levels' },
    { value: formatNumber(words), label: 'words across three languages' },
    { value: String(turkishCatalog.levels.length), label: 'CEFR levels, A1 to C1+' },
  ];

  return (
    <main id="os-main" tabIndex={-1} className="outline-none ac-home">
      {/* ---------------------------------------------------------------- hero */}
      <section className="ac-hero" aria-labelledby="home-title">
        <div className="os-container ac-hero__grid">
          <div className="ac-hero__copy">
            <p className="ac-eyebrow ac-hero__eyebrow">OS Academy · Learn. Practice. Build. Master.</p>
            <h1 id="home-title" className="ac-hero__title">
              Learn skills that <span className="ac-hero__accent">build your future</span>
            </h1>
            <p className="ac-hero__lead">
              Master programming, artificial intelligence, cybersecurity, data and languages through
              structured courses designed for real learning — hands-on lessons, practice, assessments
              and progress you can see.
            </p>
            <div className="ac-hero__actions">
              <Link to="/courses" className="os-btn os-btn--primary os-btn--lg">
                Explore courses <ArrowRight size={18} aria-hidden />
              </Link>
              {signedIn.length > 0 ? (
                <Link to="/learning" className="os-btn os-btn--secondary os-btn--lg">
                  <Sparkles size={18} aria-hidden /> Continue learning
                </Link>
              ) : (
                <Link to="/how-it-works" className="os-btn os-btn--secondary os-btn--lg">
                  How OS Academy works
                </Link>
              )}
            </div>
            <dl className="ac-hero__highlights">
              {highlights.map((item) => (
                <div key={item.label} className="ac-hero__highlight">
                  <dt className="sr-only">{item.label}</dt>
                  <dd>
                    <span className="ac-hero__value">{item.value}</span>
                    <span className="ac-hero__label" aria-hidden>{item.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <HeroScene />
        </div>
      </section>

      {/* ------------------------------------------------------------ featured */}
      <section className="ac-section" aria-labelledby="featured-title">
        <div className="os-container">
          <SectionHead id="featured-title" eyebrow="Start learning" title="Popular places to begin">
            Three strong starting points — or browse every course.
          </SectionHead>
          <div className="ac-featured">
            {FEATURED.map((slug) => <FeaturedCourse key={slug} course={COURSE_BY_SLUG[slug]} />)}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ interests */}
      <section className="ac-section ac-section--tint" aria-labelledby="interests-title">
        <div className="os-container">
          <SectionHead id="interests-title" eyebrow="Explore by interest" title="What do you want to learn?" />
          <InterestGrid />
        </div>
      </section>

      {/* ----------------------------------------------------------- technology */}
      <section id="technology" className="ac-section" aria-labelledby="technology-title">
        <div className="os-container">
          <div className="ac-head-row">
            <SectionHead id="technology-title" eyebrow="Technology" title="Technology courses">
              Programming, AI, cybersecurity, data and application development — {techAvailable} courses,
              opened together by one enrollment.
            </SectionHead>
            <Link to="/courses?category=technology" className="os-btn os-btn--outline">
              All technology courses <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="ac-grid">
            {technology.map((course) => <CourseCard key={course.slug} course={course} catalogue={catalogue} />)}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ languages */}
      <section id="languages" className="ac-section ac-section--languages" aria-labelledby="languages-title">
        <div className="os-container">
          <div className="ac-head-row">
            <SectionHead id="languages-title" eyebrow="Language academy" title="Languages">
              Structured language courses from your first words to confident fluency, with graded
              examinations along the way.
            </SectionHead>
            <Link to="/courses?category=languages" className="os-btn os-btn--outline">
              All language courses <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="ac-grid ac-grid--three">
            {languages.map((course) => <CourseCard key={course.slug} course={course} catalogue={catalogue} />)}
          </div>
          {upcomingLanguages.length > 0 && (
            <div className="ac-upcoming" aria-label="Language courses in preparation">
              <span className="ac-upcoming__label">Coming soon</span>
              <ul className="ac-upcoming__list">
                {upcomingLanguages.map((course) => (
                  <li key={course.slug} style={accentStyle(course.visual)}>
                    <Link to={`/courses/${course.slug}`} className="ac-upcoming__item">{course.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ------------------------------------------------------------ how it works */}
      <section id="how-it-works" className="ac-section ac-section--tint" aria-labelledby="how-title">
        <div className="os-container">
          <SectionHead id="how-title" eyebrow="How it works" title="How OS Academy works" align="center">
            Four steps from choosing a course to mastering it.
          </SectionHead>
          <HowItWorks />
        </div>
      </section>

      {/* ------------------------------------------------------------ why */}
      <section className="ac-section" aria-labelledby="why-title">
        <div className="os-container">
          <SectionHead id="why-title" eyebrow="Why OS Academy" title="Built for real learning">
            A clear structure, practice in every lesson, and progress you can follow.
          </SectionHead>
          <WhyAcademy />
        </div>
      </section>

      {/* ------------------------------------------------------------ levels */}
      <section className="ac-section ac-section--tint" aria-labelledby="levels-title">
        <div className="os-container">
          <SectionHead id="levels-title" eyebrow="Learning levels" title="Grow level by level">
            Every course tells you where it starts and where it takes you.
          </SectionHead>
          <LearningLevels />
        </div>
      </section>

      <FinalCta />
    </main>
  );
}

/* ------------------------------------------------------------------------ */

function FeaturedCourse({ course }: { course: Course }) {
  const [primary, ...rest] = course.facts;
  return (
    <Link to={`/courses/${course.slug}`} className="ac-feature" style={accentStyle(course.visual)}>
      <span className="ac-feature__art"><CourseVisual visual={course.visual} /></span>
      <span className="ac-feature__body">
        <span className="ac-feature__kicker">
          <span>{course.category === 'technology' ? course.topic : 'Language'}</span>
          <span className="ac-card__range">{levelRange(course)}</span>
        </span>
        <span className="ac-feature__title">{course.title}</span>
        <span className="ac-feature__text">{course.tagline}</span>
        <span className="ac-feature__meta">
          {primary && <span><b>{primary.value}</b> {primary.label}</span>}
          {rest[0] && <span><b>{rest[0].value}</b> {rest[0].label}</span>}
        </span>
        <span className="ac-feature__cta">View course <ArrowRight size={16} aria-hidden /></span>
      </span>
    </Link>
  );
}

/**
 * The hero illustration: three glimpses of learning here — code, a language,
 * a course in progress. Decorative; the animation stops for reduced motion.
 */
function HeroScene() {
  return (
    <div className="ac-scene" aria-hidden="true">
      <div className="ac-scene__glow" />
      <div className="ac-scene__card ac-scene__card--code" style={accentStyle('python')}>
        <span className="ac-scene__bar"><i /><i /><i /><b>lesson.py</b></span>
        <pre className="ac-scene__code">
          <span className="k">def</span> <span className="f">learn</span>(skill):{'\n'}
          {'    '}<span className="k">for</span> step <span className="k">in</span> skill.levels:{'\n'}
          {'        '}practice(step){'\n'}
          {'    '}<span className="k">return</span> <span className="s">&quot;mastered&quot;</span>
        </pre>
        <span className="ac-scene__run"><PlayCircle size={16} /> Run</span>
      </div>
      <div className="ac-scene__card ac-scene__card--lang" style={accentStyle('turkish')}>
        <span className="ac-scene__tag">Turkish · A1</span>
        <span className="ac-scene__word">Merhaba</span>
        <span className="ac-scene__gloss">Hello · مرحبا · سڵاو</span>
      </div>
      <div className="ac-scene__card ac-scene__card--progress" style={accentStyle('ai')}>
        <span className="ac-scene__tag">Artificial Intelligence</span>
        <span className="ac-scene__module">Deep Learning</span>
        <span className="ac-scene__track"><span className="ac-scene__fill" /></span>
        <span className="ac-scene__caption">Module 2 of 6</span>
      </div>
    </div>
  );
}
