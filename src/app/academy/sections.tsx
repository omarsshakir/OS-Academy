import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BarChart3, BookOpenCheck, ClipboardCheck, Compass, CreditCard, GraduationCap, Hammer,
  Languages, Layers3, PlayCircle, Sparkles, UserPlus,
} from 'lucide-react';
import turkishCatalog from '@/generated/turkish-catalog.json';
import { AVAILABLE, INTERESTS } from '@/shared/courses/catalog';
import { CourseVisual, accentStyle } from '@/shared/courses/components';

/**
 * The sections the public academy pages share: the home page uses all of
 * them, and /how-it-works, /learning-paths and /about reuse the relevant ones.
 * Every claim here describes something the application actually does.
 */

export function SectionHead({ id, eyebrow, title, children, align = 'left' }: {
  id: string; eyebrow: string; title: string; children?: ReactNode; align?: 'left' | 'center';
}) {
  return (
    <div className={`ac-head${align === 'center' ? ' ac-head--center' : ''}`}>
      <p className="ac-eyebrow">{eyebrow}</p>
      <h2 id={id} className="ac-head__title">{title}</h2>
      {children && <p className="ac-head__desc">{children}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------------ */

export function InterestGrid() {
  return (
    <ul className="ac-interests">
      {INTERESTS.map((interest) => (
        <li key={interest.id} style={accentStyle(interest.visual)}>
          <Link to={interest.to} className="ac-interest">
            <span className="ac-interest__art"><CourseVisual visual={interest.visual} /></span>
            <span className="ac-interest__text">
              <span className="ac-interest__label">{interest.label}</span>
              <span className="ac-interest__hint">{interest.hint}</span>
            </span>
            <ArrowRight size={18} aria-hidden className="ac-interest__arrow" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------------ */

const STEPS = [
  { icon: Compass, title: 'Choose a course', text: 'Explore the academy and find the skill you want to learn — every course page shows its curriculum, level and price.' },
  { icon: UserPlus, title: 'Enroll', text: 'Create your account and complete enrollment. Your course opens as soon as your payment is verified.' },
  { icon: BookOpenCheck, title: 'Learn', text: 'Follow structured lessons, hands-on exercises, projects and assessments, at your own pace.' },
  { icon: GraduationCap, title: 'Master', text: 'Track your progress in My Learning, test yourself, and complete the course level by level.' },
];

export function HowItWorks() {
  return (
    <ol className="ac-steps">
      {STEPS.map((step, index) => (
        <li key={step.title} className="ac-step">
          <span className="ac-step__num" aria-hidden>{index + 1}</span>
          <step.icon className="ac-step__icon" size={24} aria-hidden />
          <h3 className="ac-step__title">{step.title}</h3>
          <p className="ac-step__text">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** The enrollment journey, as the learner experiences it. */
export function EnrollmentJourney() {
  const stages = [
    { icon: Compass, label: 'Choose a course' },
    { icon: UserPlus, label: 'Create your account' },
    { icon: CreditCard, label: 'Pay once' },
    { icon: ClipboardCheck, label: 'Payment verified' },
    { icon: PlayCircle, label: 'Start learning' },
  ];
  return (
    <ol className="ac-journey">
      {stages.map((stage) => (
        <li key={stage.label} className="ac-journey__stage">
          <span className="ac-journey__icon"><stage.icon size={18} aria-hidden /></span>
          {stage.label}
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------------ */

const REASONS = [
  { icon: Layers3, title: 'Structured learning', text: 'Every course is organised into clear stages — levels, modules and topics — so you always know what comes next.' },
  { icon: Hammer, title: 'Practical skills', text: 'Every technology lesson is a complete, working program with a challenge; language courses are full of exercises and practice.' },
  { icon: BarChart3, title: 'Progress tracking', text: 'Your progress is saved to your account and shown in My Learning, with where to continue.' },
  { icon: ClipboardCheck, title: 'Assessments', text: 'Test your understanding with graded examinations in the language courses and question papers in the Exam Hall.' },
  { icon: Languages, title: 'Multiple disciplines', text: 'Technology and language education in one academy, with one consistent way of learning.' },
  { icon: Sparkles, title: 'Learn at your own pace', text: 'No fixed schedule: open your courses whenever you want and pick up exactly where you left off.' },
];

export function WhyAcademy() {
  return (
    <ul className="ac-reasons">
      {REASONS.map((reason) => (
        <li key={reason.title} className="ac-reason">
          <span className="ac-reason__icon"><reason.icon size={22} aria-hidden /></span>
          <h3 className="ac-reason__title">{reason.title}</h3>
          <p className="ac-reason__text">{reason.text}</p>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------------ */

/** The level ladders the courses actually use. */
export function LearningLevels() {
  const cefr = turkishCatalog.levels.map((level) => ({ code: level.code, name: level.nameEn }));
  return (
    <div className="ac-ladders">
      <div className="ac-ladder" style={accentStyle('python')}>
        <p className="ac-ladder__kicker">Technology</p>
        <ol className="ac-ladder__steps">
          {['Beginner', 'Intermediate', 'Advanced'].map((level, index) => (
            <li key={level} className="ac-ladder__step" style={{ '--i': index } as CSSProperties}>
              <span className="ac-ladder__code">{level}</span>
            </li>
          ))}
        </ol>
        <p className="ac-ladder__note">
          Python starts from zero; the specialist courses build on it, from intermediate to advanced
          lessons and a capstone project.
        </p>
      </div>
      <div className="ac-ladder" style={accentStyle('turkish')}>
        <p className="ac-ladder__kicker">Languages</p>
        <ol className="ac-ladder__steps">
          {cefr.map((level, index) => (
            <li key={level.code} className="ac-ladder__step" style={{ '--i': index } as CSSProperties}>
              <span className="ac-ladder__code">{level.code}</span>
              <span className="ac-ladder__name">{level.name}</span>
            </li>
          ))}
        </ol>
        <p className="ac-ladder__note">
          Turkish and English follow the CEFR levels, with a graded examination at each; Kurdish is
          organised by topic.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */

export function FinalCta() {
  return (
    <section className="ac-final" aria-labelledby="final-cta-title">
      <div className="os-container ac-final__inner">
        <h2 id="final-cta-title" className="ac-final__title">Ready to start learning?</h2>
        <p className="ac-final__text">
          Choose from {AVAILABLE.length} courses in technology and languages, and begin your journey today.
        </p>
        <div className="ac-final__actions">
          <Link to="/courses" className="os-btn os-btn--primary os-btn--lg">
            Explore all courses <ArrowRight size={18} aria-hidden />
          </Link>
          <Link to="/how-it-works" className="os-btn os-btn--secondary os-btn--lg">How OS Academy works</Link>
        </div>
      </div>
    </section>
  );
}
