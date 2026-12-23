import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Headphones, LineChart, Repeat, ScrollText, TerminalSquare } from 'lucide-react';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { COURSE_BY_SLUG, TECHNOLOGY_COURSES, type Course } from '@/shared/courses/catalog';
import { CourseVisual, accentStyle, levelRange } from '@/shared/courses/components';
import {
  FinalCta, HowItWorks, LearningJourney, LearningLevels, SectionHead, WhyAcademy,
} from '@/app/academy/sections';

/**
 * The academy's own pages: /how-it-works, /learning-paths and /about. They
 * reuse the home page's sections, and describe only what the application does.
 */

function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <header className="ac-page-hero">
      <div className="os-container">
        <p className="ac-eyebrow">{eyebrow}</p>
        <h1 className="ac-page-hero__title">{title}</h1>
        <p className="ac-page-hero__lead">{lead}</p>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------------ */

export function HowItWorksPage() {
  useDocumentTitle('How it works');
  return (
    <main id="os-main" tabIndex={-1} className="outline-none">
      <PageHero
        eyebrow="How it works"
        title="How OS Academy works"
        lead="From choosing a course to mastering it — what happens at each step, and what you get."
      />
      <section className="ac-section" aria-labelledby="steps-title">
        <div className="os-container">
          <SectionHead id="steps-title" eyebrow="Four steps" title="Choose, start, learn, master" />
          <HowItWorks />
        </div>
      </section>

      <section className="ac-section ac-section--tint" aria-labelledby="open-title">
        <div className="os-container ac-prose-grid">
          <SectionHead id="open-title" eyebrow="Open to everyone" title="Starting a course">
            Every course page shows the curriculum before you start.
          </SectionHead>
          <div>
            <LearningJourney />
            <ul className="ac-ticks mt-6">
              <li>Every course, lesson, exercise and examination is open to every visitor.</li>
              <li>There is no account, no sign-in, no password and no enrolment.</li>
              <li>Lessons are open in any order; each course suggests the order that works best.</li>
              <li>Your progress is saved in this browser only. It is not synchronised across browsers or devices, and clearing this site&apos;s data in the browser erases it.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="ac-section" aria-labelledby="learn-title">
        <div className="os-container">
          <SectionHead id="learn-title" eyebrow="Learning" title="How you learn here" />
          <WhyAcademy />
        </div>
      </section>
      <FinalCta />
    </main>
  );
}

/* ------------------------------------------------------------------------ */

function PathStep({ course }: { course: Course }) {
  return (
    <Link to={`/courses/${course.slug}`} className="ac-path__course" style={accentStyle(course.visual)}>
      <span className="ac-path__art"><CourseVisual visual={course.visual} slug={course.slug} /></span>
      <span className="ac-path__name">{course.title}</span>
      <span className="ac-path__level">{levelRange(course)}</span>
    </Link>
  );
}

export function LearningPathsPage() {
  useDocumentTitle('Learning paths');
  const python = COURSE_BY_SLUG['python-programming'];
  const specialisms = TECHNOLOGY_COURSES.filter((course) => course.status === 'available' && course.slug !== python.slug);
  return (
    <main id="os-main" tabIndex={-1} className="outline-none">
      <PageHero
        eyebrow="Learning paths"
        title="Find your path"
        lead="Where to start, and where each course leads — in technology and in languages."
      />

      <section className="ac-section" aria-labelledby="tech-path-title">
        <div className="os-container">
          <SectionHead id="tech-path-title" eyebrow="Technology" title="Start with Python, then specialise">
            Python Programming Basics starts from zero. Every specialist course builds on it — choose the one that
            matches your goal, or take them all: every technology course is open.
          </SectionHead>
          <div className="ac-path">
            <div className="ac-path__start">
              <p className="ac-path__label">Start here</p>
              <PathStep course={python} />
            </div>
            <ArrowRight className="ac-path__arrow" size={28} aria-hidden />
            <div className="ac-path__branches">
              <p className="ac-path__label">Then specialise</p>
              <div className="ac-path__grid">
                {specialisms.map((course) => <PathStep key={course.slug} course={course} />)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ac-section ac-section--tint" aria-labelledby="lang-path-title">
        <div className="os-container">
          <SectionHead id="lang-path-title" eyebrow="Languages" title="Climb the levels">
            Turkish and English take you from A1 to C1+, with a graded examination at every level. Kurdish
            is organised by topic, from the alphabet to listening.
          </SectionHead>
          <div className="ac-path__grid ac-path__grid--three">
            {['learn-turkish', 'learn-english', 'learn-kurdish'].map((slug) => (
              <PathStep key={slug} course={COURSE_BY_SLUG[slug]} />
            ))}
          </div>
        </div>
      </section>

      <section className="ac-section" aria-labelledby="levels-title">
        <div className="os-container">
          <SectionHead id="levels-title" eyebrow="Levels" title="Level by level" />
          <LearningLevels />
        </div>
      </section>
      <FinalCta />
    </main>
  );
}

/* ------------------------------------------------------------------------ */

const METHODS = [
  { icon: TerminalSquare, title: 'Real code, line by line', text: 'Technology lessons step through complete Python programs line by line; the debugging exercises and the Exam Hall run real Python in your browser.' },
  { icon: Code2, title: 'A challenge in every lesson', text: 'Each technology lesson ends with a challenge, and the debugging exercises are graded by tests.' },
  { icon: Repeat, title: 'Review that keeps what you learn', text: 'Turkish and English use spaced repetition, so vocabulary comes back just before you would forget it.' },
  { icon: Headphones, title: 'Pronunciation and listening', text: 'Language courses include pronunciation guides, audio and listening practice.' },
  { icon: ScrollText, title: 'Graded examinations', text: 'Language courses have a practice examination at every level, timed and marked in your browser; the Exam Hall has question papers for programming.' },
  { icon: LineChart, title: 'Progress kept in your browser', text: 'Your progress is saved in this browser and shown in My Learning, so you can pick up where you left off. It is not sent anywhere and does not follow you to another device.' },
];

export function AboutPage() {
  useDocumentTitle('About');
  return (
    <main id="os-main" tabIndex={-1} className="outline-none">
      <PageHero
        eyebrow="About"
        title="About OS Academy"
        lead="An online academy for technology and languages, built around structured courses and hands-on practice."
      />
      <section className="ac-section" aria-labelledby="mission-title">
        <div className="os-container ac-prose-grid">
          <SectionHead id="mission-title" eyebrow="Our approach" title="Learn. Practice. Build. Master." />
          <div className="ac-prose">
            <p>
              OS Academy brings technology and language education together in one place. Every course has a
              clear structure — levels, modules and topics — so you always know where you are and what comes
              next.
            </p>
            <p>
              We believe people learn by doing. Each course in technology is made of complete, working programs,
              each with a challenge; each language course combines lessons, vocabulary, pronunciation, exercises
              and practice. Assessments let you check your understanding as you go.
            </p>
          </div>
        </div>
      </section>
      <section className="ac-section ac-section--tint" aria-labelledby="methods-title">
        <div className="os-container">
          <SectionHead id="methods-title" eyebrow="How courses are built" title="What learning here looks like" />
          <ul className="ac-reasons">
            {METHODS.map((method) => (
              <li key={method.title} className="ac-reason">
                <span className="ac-reason__icon"><method.icon size={22} aria-hidden /></span>
                <h3 className="ac-reason__title">{method.title}</h3>
                <p className="ac-reason__text">{method.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </main>
  );
}
