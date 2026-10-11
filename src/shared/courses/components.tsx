import { useId, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, CheckCircle2, Clock3, Layers, Lock, LogIn, PlayCircle, ShieldCheck,
} from 'lucide-react';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { PLATFORM_BY_ID } from '@/shared/platforms';
import { type Catalogue } from '@/shared/commerce/api';
import { enrollmentFor, useMyEnrollments } from '@/shared/commerce/enrollments';
import { courseKicker, type Course, type CourseVisual as VisualKind } from './catalog';
import { ARTWORK_IS_DECORATIVE, artworkFor } from './artwork';
import { packageFor, productFor } from './useCatalogue';
import { NotifyMe } from './NotifyMe';

/* ------------------------------------------------------------------------ */
/* Colour identity per course                                                */
/* ------------------------------------------------------------------------ */

const ACCENTS: Record<VisualKind, [string, string]> = {
  python: ['#3dd9ff', '#7c5cff'],
  ai: ['#8b7bff', '#d08bff'],
  security: ['#34d399', '#3dd9ff'],
  data: ['#f5b041', '#fb7185'],
  applications: ['#60a5fa', '#3dd9ff'],
  interface: ['#f472b6', '#8b7bff'],
  web: ['#38bdf8', '#818cf8'],
  automation: ['#a3e635', '#34d399'],
  turkish: ['#2dd4bf', '#f0b35a'],
  english: ['#fb7185', '#60a5fa'],
  kurdish: ['#fbbf24', '#34d399'],
  arabic: ['#34d399', '#fbbf24'],
  spanish: ['#fb923c', '#facc15'],
  // An announced course, in the academy's own colours rather than a
  // subject's: it has no identity of its own yet.
  planned: ['#3dd9ff', '#7c5cff'],
};

export function accentStyle(visual: VisualKind): CSSProperties {
  const [a, b] = ACCENTS[visual];
  return { '--c1': a, '--c2': b } as CSSProperties;
}

/* ------------------------------------------------------------------------ */
/* Visuals: small inline SVGs, no images to download                        */
/* ------------------------------------------------------------------------ */

const WORD: Partial<Record<VisualKind, { text: string; sub: string; rtl?: boolean }>> = {
  turkish: { text: 'Merhaba', sub: 'ç · ğ · ı · ö · ş · ü' },
  english: { text: 'Hello', sub: '/həˈləʊ/' },
  kurdish: { text: 'سڵاو', sub: 'ڕ · ڵ · ێ · ۆ', rtl: true },
  arabic: { text: 'مرحبا', sub: 'أ · ب · ت · ث', rtl: true },
  spanish: { text: 'Hola', sub: 'á · é · ñ · ¿' },
};

/**
 * A course's picture, wherever a course is drawn.
 *
 * Given a slug it draws that course's canonical artwork; given none, or a
 * course that has no artwork yet, it falls back to the generated figure below,
 * which is what every course used to have. The fallback is deliberately still
 * here — a course added without artwork should render something rather than a
 * hole — but no course in the catalogue reaches it, and a test says so.
 *
 * `eager` is for the one instance that is above the fold on its own page: the
 * course hero. Everything else is a card in a grid and loads lazily.
 */
export function CourseVisual({ visual, slug, src, className, eager = false }: {
  visual: VisualKind; slug?: string; src?: string; className?: string; eager?: boolean;
}) {
  // `src` is for a picture that belongs to something other than a course —
  // the technology package has its own. Everything below it is unchanged, so
  // a package picture is drawn, sized and hidden from screen readers exactly
  // as a course's is.
  const art = src ?? artworkFor(slug);
  if (!art) return <GeneratedVisual visual={visual} className={className} />;
  return (
    <img
      className={className}
      src={art}
      alt={ARTWORK_IS_DECORATIVE}
      loading={eager ? 'eager' : 'lazy'}
      // The picture is decorative and its slot is already sized by the card
      // around it, so it never moves the layout while it arrives.
      decoding="async"
      draggable={false}
    />
  );
}

/** The drawn stand-in, for a course whose artwork has not been made yet. */
function GeneratedVisual({ visual, className }: { visual: VisualKind; className?: string }) {
  const word = WORD[visual];
  // Unique per instance: two cards with the same visual must not share ids.
  const gid = `g${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg className={className} viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" style={accentStyle(visual)}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--c1)" />
          <stop offset="1" stopColor="var(--c2)" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#${gid})`} opacity="0.13" />
      <circle cx="286" cy="22" r="64" fill="var(--c2)" opacity="0.10" />
      <circle cx="30" cy="170" r="54" fill="var(--c1)" opacity="0.10" />
      {word ? (
        <g>
          <text x="160" y="98" textAnchor="middle" className="ac-visual__word" fill={`url(#${gid})`}
            direction={word.rtl ? 'rtl' : 'ltr'}>{word.text}</text>
          <text x="160" y="132" textAnchor="middle" className="ac-visual__sub" fill="var(--c1)">{word.sub}</text>
        </g>
      ) : (
        <Figure visual={visual} gid={gid} />
      )}
    </svg>
  );
}

function Figure({ visual, gid }: { visual: VisualKind; gid: string }) {
  const fill = `url(#${gid})`;
  const stroke = { stroke: fill, strokeWidth: 2.5, fill: 'none', strokeLinecap: 'round' as const };
  switch (visual) {
    case 'python':
      return (
        <g>
          <rect x="70" y="36" width="180" height="108" rx="12" fill="var(--c1)" opacity="0.10" />
          {[[92, 60, 70], [106, 76, 96], [106, 92, 62], [120, 108, 80], [92, 124, 54]].map(([x, y, w]) => (
            <rect key={y} x={x} y={y} width={w} height="7" rx="3.5" fill={fill} opacity="0.85" />
          ))}
          <circle cx="232" cy="120" r="14" fill={fill} />
          <path d="M228 113 L238 120 L228 127 Z" fill="#fff" />
        </g>
      );
    case 'ai': {
      const layers = [[60, [60, 90, 120]], [160, [45, 75, 105, 135]], [260, [70, 110]]] as const;
      const lines: ReactNode[] = [];
      layers.slice(0, -1).forEach(([x, ys], i) => {
        const [nx, nys] = layers[i + 1];
        ys.forEach((y) => nys.forEach((ny) => lines.push(
          <line key={`${x}-${y}-${ny}`} x1={x} y1={y} x2={nx} y2={ny} stroke="var(--c1)" strokeWidth="1.2" opacity="0.35" />,
        )));
      });
      return (
        <g>
          {lines}
          {layers.flatMap(([x, ys]) => ys.map((y) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill={fill} />
          )))}
        </g>
      );
    }
    case 'security':
      return (
        <g>
          {[70, 52, 34].map((r, i) => (
            <circle key={r} cx="160" cy="90" r={r} {...stroke} opacity={0.35 + i * 0.25} />
          ))}
          {[[160, 20], [230, 90], [160, 160], [90, 90]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill={fill} />
          ))}
          <path d="M146 90 l10 10 l20 -22" {...stroke} strokeWidth={4} />
        </g>
      );
    case 'data':
      return (
        <g>
          {[[80, 70], [110, 45], [140, 88], [170, 60], [200, 100], [230, 76]].map(([x, h]) => (
            <rect key={x} x={x} y={150 - h} width="18" height={h} rx="5" fill={fill} opacity="0.8" />
          ))}
          <polyline points="89,72 119,98 149,58 179,86 209,44 239,66" {...stroke} stroke="var(--c2)" />
        </g>
      );
    case 'applications':
      return (
        <g>
          <rect x="84" y="34" width="120" height="84" rx="10" fill="var(--c1)" opacity="0.18" />
          <rect x="116" y="58" width="120" height="84" rx="10" fill="var(--c2)" opacity="0.22" />
          <rect x="116" y="58" width="120" height="16" rx="8" fill={fill} />
          {[88, 104, 120].map((y) => <rect key={y} x="130" y={y} width={y === 104 ? 64 : 88} height="7" rx="3.5" fill="var(--c1)" opacity="0.8" />)}
        </g>
      );
    case 'interface':
      return (
        <g>
          <rect x="62" y="30" width="196" height="120" rx="12" {...stroke} />
          <rect x="62" y="30" width="196" height="18" rx="9" fill={fill} opacity="0.7" />
          <rect x="74" y="58" width="40" height="80" rx="6" fill="var(--c1)" opacity="0.25" />
          {[[124, 58], [190, 58], [124, 100], [190, 100]].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="56" height="36" rx="7" fill="var(--c2)" opacity="0.3" />
          ))}
        </g>
      );
    case 'web':
      return (
        <g>
          <rect x="62" y="34" width="196" height="112" rx="12" {...stroke} />
          <line x1="62" y1="56" x2="258" y2="56" {...stroke} />
          {[76, 88, 100].map((x) => <circle key={x} cx={x} cy="45" r="3.5" fill="var(--c1)" />)}
          <text x="160" y="112" textAnchor="middle" className="ac-visual__code" fill={fill}>&lt;/&gt;</text>
        </g>
      );
    case 'automation':
      return (
        <g>
          {[[90, 90], [160, 50], [230, 90], [160, 130]].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x - 16} y={y - 16} width="32" height="32" rx="9" fill={fill} />
          ))}
          <path d="M106 80 L144 58 M176 58 L214 80 M214 100 L176 122 M144 122 L106 100" {...stroke} />
        </g>
      );
    default:
      return null;
  }
}

/* ------------------------------------------------------------------------ */
/* Levels                                                                    */
/* ------------------------------------------------------------------------ */

const SKILL_LADDER = ['Beginner', 'Intermediate', 'Advanced'];

export function levelRange(course: Course): string {
  if (!course.levels.length) return '';
  if (course.levelKind === 'topics') return 'By topic';
  return course.levels.length === 1 ? course.levels[0] : `${course.levels[0]} → ${course.levels[course.levels.length - 1]}`;
}

export function LevelTrack({ course }: { course: Course }) {
  if (course.levelKind === 'topics') {
    return (
      <ol className="ac-levels" aria-label="Course sections">
        {course.levels.map((level) => <li key={level} className="ac-levels__step is-on">{level}</li>)}
      </ol>
    );
  }
  const ladder = course.levelKind === 'skill' ? SKILL_LADDER : course.levels;
  return (
    <ol className="ac-levels" aria-label={`Levels: ${levelRange(course)}`}>
      {ladder.map((level) => (
        <li key={level} className={`ac-levels__step${course.levels.includes(level) ? ' is-on' : ''}`}>{level}</li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------------ */
/* Price                                                                     */
/* ------------------------------------------------------------------------ */

/**
 * Whether a course is taught now, or still being prepared.
 *
 * This is where a price used to be. Nothing is sold here, so a figure beside
 * a course would describe a transaction that cannot happen; what a visitor
 * needs is whether the course exists yet.
 */
export function AvailabilityTag({ course }: { course: Course }) {
  if (course.status !== 'available') {
    return <span className="os-badge os-badge--muted">Coming soon</span>;
  }
  return null;
}

/* ------------------------------------------------------------------------ */
/* Course card                                                               */
/* ------------------------------------------------------------------------ */

export function CourseCard({ course, headingLevel = 3 }: {
  course: Course; headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const soon = course.status !== 'available';
  const facts = course.facts.slice(0, 2);
  return (
    <article className={`ac-card${soon ? ' ac-card--soon' : ''}`} style={accentStyle(course.visual)}>
      <div className="ac-card__visual">
        <CourseVisual visual={course.visual} slug={course.slug} />
      </div>
      <div className="ac-card__body">
        <p className="ac-card__kicker">
          <span>{courseKicker(course)}</span>
          {!soon && levelRange(course) && <span className="ac-card__range">{levelRange(course)}</span>}
        </p>
        <Heading className="ac-card__title">
          <Link to={`/courses/${course.slug}`} className="ac-card__link">{course.title}</Link>
        </Heading>
        <p className="ac-card__summary">{course.summary}</p>
        {facts.length > 0 && (
          <ul className="ac-card__facts">
            {facts.map((fact) => (
              <li key={fact.label}><b>{fact.value}</b> {fact.label}</li>
            ))}
          </ul>
        )}
        <div className="ac-card__foot">
          <AvailabilityTag course={course} />
          <span className="ac-card__cta" aria-hidden>
            {soon ? 'Learn more' : 'View course'} <ArrowRight size={16} />
          </span>
        </div>
        {/* A course that is not open cannot be bought, so it offers the one
            thing it honestly can: to tell the learner when it is. */}
        {soon && <NotifyMe course={course} />}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------------ */
/* Enrolment                                                                 */
/* ------------------------------------------------------------------------ */

/**
 * What a visitor can do about a course, from the account's access to the
 * course's learning environment and what the server says about the product:
 *
 *   Continue Learning    the account holds the course (or is an administrator)
 *   Access unavailable   the account's enrollment was withdrawn
 *   Sign in              the visitor has no session
 *   Enrollment opens…    it is not on sale yet
 *
 * Every button only navigates: enrollment itself is decided by the server,
 * and access only ever follows a payment verified there (or an
 * administrator's grant).
 */
export function EnrollPanel({ course, catalogue }: { course: Course; catalogue: Catalogue | null }) {
  const site = course.site ?? 'programming';
  const platform = PLATFORM_BY_ID[site];
  const { status, user } = useSiteAuth(site);
  const mine = useMyEnrollments();
  const product = productFor(course, catalogue);
  // The technology programme this course belongs to, if any, so a visitor can
  // see the whole of what it covers.
  const pack = packageFor(course, catalogue);
  const coursePath = `/courses/${course.slug}`;
  const entry = course.entryPath ?? platform.path;
  const open = Boolean(product?.on_sale);
  const signedIn = status === 'authenticated' && Boolean(user);
  const enrollment = course.productSlug ? enrollmentFor(mine.enrollments, course.productSlug) : undefined;
  const withdrawn = signedIn && !user?.has_course_access && enrollment?.status === 'revoked';

  let actions: ReactNode;
  if (signedIn && user?.has_course_access) {
    actions = (
      <Link to={entry} className="os-btn os-btn--primary os-btn--block os-btn--lg">
        <PlayCircle size={18} aria-hidden /> Continue Learning
      </Link>
    );
  } else if (withdrawn) {
    actions = (
      <>
        <button type="button" className="os-btn os-btn--outline os-btn--block os-btn--lg" disabled aria-describedby={`withdrawn-${course.slug}`}>
          <Lock size={18} aria-hidden /> Access unavailable
        </button>
        <p id={`withdrawn-${course.slug}`} className="os-hint">
          Your access to this course has been withdrawn. Your progress is kept and returns if access
          is restored — ask your teacher if you think this is a mistake.
        </p>
      </>
    );
  } else if (!product) {
    actions = <p className="os-hint">{catalogue ? 'This course is not taught yet.' : 'Loading…'}</p>;
  } else if (open) {
    // Nothing is bought here. A course opens when the teacher assigns it, so
    // the only thing to offer is a way in for someone who already has an
    // account, and an explanation for everyone else.
    actions = signedIn ? (
      <p className="os-hint">
        This course has not been assigned to your account. Ask your teacher to add it.
      </p>
    ) : (
      <>
        <Link to={`/login?next=${encodeURIComponent(coursePath)}`} className="os-btn os-btn--primary os-btn--block os-btn--lg">
          <LogIn size={16} aria-hidden /> Sign in
        </Link>
        <p className="os-hint">
          Accounts are created by the teacher, who assigns the courses you will study.
        </p>
      </>
    );
  } else {
    actions = (
      <>
        <button type="button" className="os-btn os-btn--primary os-btn--block os-btn--lg" disabled aria-describedby={`soon-${course.slug}`}>
          Not taught yet
        </button>
        <p id={`soon-${course.slug}`} className="os-hint">
          This course is being prepared and is not taught yet. Ask to be told when it opens and we
          will write to you once it does.
        </p>
        <NotifyMe course={course} />
        {!signedIn && (
          <Link to={`/login?next=${encodeURIComponent(entry)}`} className="os-btn os-btn--outline os-btn--block">
            <LogIn size={16} aria-hidden /> Already enrolled? Sign in
          </Link>
        )}
      </>
    );
  }

  return (
    <aside className="ac-enroll" aria-labelledby={`enroll-${course.slug}`} style={accentStyle(course.visual)}>
      <h2 id={`enroll-${course.slug}`} className="sr-only">Enrollment</h2>
      <AvailabilityTag course={course} />
      <p className="ac-enroll__terms">Assigned by your teacher</p>
      <div className="ac-enroll__actions">{actions}</div>
      {/* The technology courses are taught as one programme, and a student
          given it holds all of them. The list is worth showing so a visitor
          can see what that covers; there is nothing to price. */}
      {pack && (
        <div className="ac-enroll__bundle">
          <p className="ac-enroll__bundle-title">
            <Layers size={16} aria-hidden /> Part of all {pack.courses.length} technology courses
          </p>
          <ul>
            {pack.courses.map((included) => (
              <li key={included.slug} className={included.slug === course.slug ? 'is-current' : undefined}>
                <CheckCircle2 size={14} aria-hidden />
                {included.slug === course.slug
                  ? included.title
                  : <Link to={`/courses/${included.slug}`}>{included.title}</Link>}
              </li>
            ))}
          </ul>
          {open && (
            <Link to={`/courses/${pack.product.slug}`} className="os-btn os-btn--outline os-btn--block os-btn--sm">
              Get the complete bundle{' '}
              <ArrowRight size={15} aria-hidden />
            </Link>
          )}
        </div>
      )}
      <ul className="ac-enroll__assurances">
        <li><ShieldCheck size={16} aria-hidden /> Access opens after your payment is verified</li>
        <li><BookOpen size={16} aria-hidden /> Every lesson, exercise and assessment in the course</li>
        <li><Clock3 size={16} aria-hidden /> Learn at your own pace</li>
      </ul>
    </aside>
  );
}

