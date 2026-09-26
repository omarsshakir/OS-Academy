import { Link } from 'react-router-dom';
import { ArrowRight, Layers, PlayCircle, Sparkles } from 'lucide-react';
import { useSignedInSites } from '@/shared/auth/AuthProvider';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import {
  COURSE_BY_SLUG, LANGUAGE_COURSES, TECHNOLOGY_COURSES, courseKicker, type Course,
} from '@/shared/courses/catalog';
import { CourseCard, CourseVisual, accentStyle, levelRange } from '@/shared/courses/components';
import { formatCents, packageOf, useCatalogue } from '@/shared/courses/useCatalogue';
import { productArtworkFor } from '@/shared/courses/artwork';
import { formatUsd, type Catalogue } from '@/shared/commerce/api';
import {
  FinalCta, HowItWorks, LearningLevels, SectionHead, WhyAcademy,
} from '@/app/academy/sections';

/**
 * The OS Academy home page: an academy of courses, not a list of sites.
 *
 * Course-first: what you can learn, what each course contains, what it costs
 * (from the server), and how to start. The four learning environments behind
 * the courses are never named here, and neither are the catalogue's own
 * counts: what a course contains belongs on the course, not in a scoreboard.
 */

/**
 * Where the home page suggests starting.
 *
 * The technology package leads, because somebody who wants the whole
 * technology path should not have to find it inside a course page. Python is
 * still the first course of that path — it is simply reached through the
 * package or the catalogue rather than promoted here as well.
 */
const FEATURED = ['artificial-intelligence', 'learn-turkish'];

export default function HomePage() {
  useDocumentTitle(undefined);
  const signedIn = useSignedInSites();
  const { catalogue, prices } = useCatalogue();

  const technology = TECHNOLOGY_COURSES.filter((course) => course.status === 'available');
  const upcomingTechnology = TECHNOLOGY_COURSES.filter((course) => course.status !== 'available');
  const languages = LANGUAGE_COURSES.filter((course) => course.status === 'available');
  const upcomingLanguages = LANGUAGE_COURSES.filter((course) => course.status !== 'available');
  const techAvailable = technology.length;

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
            <FeaturedPackage catalogue={catalogue} prices={prices}
              signedIn={signedIn.includes('programming')} />
            {FEATURED.map((slug) => <FeaturedCourse key={slug} course={COURSE_BY_SLUG[slug]} />)}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- technology */}
      <section id="technology" className="ac-section ac-section--tint" aria-labelledby="technology-title">
        <div className="os-container">
          <div className="ac-head-row">
            <SectionHead id="technology-title" eyebrow="Technology" title="Courses in technology">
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
          {upcomingTechnology.length > 0 && (
            <div className="ac-upcoming" aria-label="Technology courses in preparation">
              <span className="ac-upcoming__label">Coming soon</span>
              <ul className="ac-upcoming__list">
                {upcomingTechnology.map((course) => (
                  <li key={course.slug} style={accentStyle(course.visual)}>
                    <Link to={`/courses/${course.slug}`} className="ac-upcoming__item">{course.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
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

/**
 * The technology package, as a starting point.
 *
 * Everything shown here comes from the server's own product record — the
 * price, the number of courses, the instalment terms. Nothing about the
 * package is written into this file, so a price change on the server changes
 * the card, and the card can never disagree with what checkout will charge.
 *
 * It renders nothing at all until the catalogue answers, and nothing if the
 * environment has no package: a card that guesses is worse than no card.
 */
function FeaturedPackage({ catalogue, prices, signedIn }: {
  catalogue: Catalogue | null; prices: Record<string, string>; signedIn: boolean;
}) {
  const offer = packageOf('programming', catalogue, prices);
  if (!offer) return null;

  const { product, courses, installments, individually, saving, availableNow } = offer;
  const upcoming = courses.length - availableNow;
  const open = Boolean(catalogue?.payments.enabled && product.on_sale);
  const checkout = `/checkout/${product.slug}`;
  // The same door the course pages use: signed in, straight to checkout;
  // signed out, make the account first and come back to it.
  const to = open
    ? (signedIn ? checkout : `/signup?next=${encodeURIComponent(checkout)}`)
    : '/courses?category=technology';

  return (
    <Link to={to} className="ac-feature ac-feature--package" style={accentStyle('python')}>
      {/* The package's own picture, not one of its courses': borrowing a
          course's artwork would make the package look like that course. */}
      <span className="ac-feature__art">
        <CourseVisual visual="python" src={productArtworkFor(product.slug)} />
      </span>
      <span className="ac-feature__body">
        <span className="ac-feature__kicker">
          <span><Layers size={13} aria-hidden /> Technology</span>
          <span className="ac-card__range">Complete path</span>
        </span>
        <span className="ac-feature__title">{product.title}</span>
        <span className="ac-feature__text">
          Enrol in the complete {courses.length}-course technology curriculum.
        </span>
        <span className="ac-feature__price">
          <b>{formatUsd(product.price_usd)}</b>
          {installments && (
            <span>
              or {formatUsd(installments.installment_usd)}/day &times;{' '}
              {installments.installments} payments
            </span>
          )}
        </span>
        {/* The comparison, drawn only when the server has published a price
            for every course in the package — otherwise the total would be a
            guess, and a saving nobody can check is a marketing claim. */}
        {individually !== null && saving !== null && (
          <span className="ac-feature__saving">
            <s>{formatCents(individually)}</s> bought one at a time —{' '}
            <strong>save {formatCents(saving)}</strong>
          </span>
        )}
        <span className="ac-feature__note">
          {availableNow} of the {courses.length} are open now; the other {upcoming} are included in
          your enrolment and open as they are released, with no second payment.
          {installments ? ` Each payment is sent by you, nothing is charged automatically, and the
            courses open once all ${formatCents(offer.together)} has been verified.` : ''}
        </span>
        <span className="ac-feature__cta ac-feature__cta--enroll">
          {open ? 'Enroll Now' : 'See technology courses'}
          <ArrowRight size={16} aria-hidden />
        </span>
      </span>
    </Link>
  );
}

function FeaturedCourse({ course }: { course: Course }) {
  const [primary, ...rest] = course.facts;
  return (
    <Link to={`/courses/${course.slug}`} className="ac-feature" style={accentStyle(course.visual)}>
      <span className="ac-feature__art"><CourseVisual visual={course.visual} slug={course.slug} /></span>
      <span className="ac-feature__body">
        <span className="ac-feature__kicker">
          <span>{courseKicker(course)}</span>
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
