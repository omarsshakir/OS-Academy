import { useCallback, useMemo } from 'react';
import { Link, Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom';
import {
  Boxes, BookOpen, Bug, ClipboardCheck, Home, LayoutDashboard, Library,
} from 'lucide-react';
import { PlatformLayout } from '@/shared/layout/PlatformLayout';
import { NavGroup, NavItem, PlatformIdentity } from '@/shared/layout/SidebarNav';
import { LegacyPage, type LegacyRender } from '@/shared/legacy/LegacyPage';
import { PROGRAMMING_LEGACY_API } from '@/shared/api/client';
import { EmptyState } from '@/shared/components/States';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { readProgrammingProgress } from '@/shared/progress/summaries';
import { useStorageVersion } from '@/shared/progress/useStorageVersion';
import { readJson } from '@/shared/utilities/storage';
import {
  COURSE_CATEGORIES, PROGRAMMING_CATALOG, PROGRAMMING_CATEGORIES,
  clarityCompanion, courseOfCategory, courseParts, programmingAsset,
  type ProgrammingCategory, type ProgrammingCategoryId,
} from './catalog';
import {
  mountBugBounty, mountChatTutor, mountExamHall, mountLessonEngine, mountProgrammingHome,
  mountReferenceDetail, mountReferenceList, type ProgrammingMount,
} from './legacy/index.js';
import { loadBugBounty, loadCodeMirror, loadLevels, loadReference } from './data/loaders.js';
import { PROGRAMMING_ASSETS, PYODIDE_WORKER_URL, withAssets } from './styles';
import ProgrammingDashboard from './pages/ProgrammingDashboard';

import homeHtml from './legacy/fragments/home.html?raw';
import fundamentalsHtml from './legacy/fragments/fundamentals.html?raw';
import objectsHtml from './legacy/fragments/objects.html?raw';
import librariesHtml from './legacy/fragments/libraries.html?raw';
import referenceDetailHtml from './legacy/fragments/reference-detail.html?raw';
import bugBountyHtml from './legacy/fragments/bug-bounty.html?raw';
import examHtml from './legacy/fragments/exam.html?raw';

/**
 * AIGoPath inside OS Academy, mounted at /programming and open to every
 * visitor: no sign-in, no enrollment. Lesson progress stays in this browser;
 * the Exam Hall's papers are kept by the server for this browser's anonymous
 * learner key (src/shared/api/learner.ts).
 *
 * Every page is AIGoPath's own markup and logic — the lesson player with its
 * step-through execution and terminal, the AI Tutor, the three reference
 * libraries, Bug Bounty and the Exam Hall with real Python in the browser.
 * The React layer supplies routing, the shared shell, lifecycle cleanup and
 * on-demand loading of the lesson data.
 */

const TRACK_FRAGMENTS = import.meta.glob('./legacy/fragments/track-*.html', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const trackHtml = (id: ProgrammingCategoryId) => withAssets(TRACK_FRAGMENTS[`./legacy/fragments/track-${id}.html`] ?? '');

const loadingGrid = (html: string) => withAssets(html).replace(
  '<div class="fc-grid" id="fc-grid"></div>',
  '<div class="fc-grid" id="fc-grid"><p class="ap-loading" role="status">Loading…</p></div>',
);

const LEVEL_COUNTS = Object.fromEntries(
  Object.entries(PROGRAMMING_CATALOG.categories).map(([id, ids]) => [id, ids.length]),
);

type ReferenceId = 'fundamentals' | 'objects' | 'libraries';

interface ReferenceConfig {
  id: ReferenceId;
  listPath: string;
  section: string;
  noun: string;
  nounPlural: string;
  countLabel: string;
  emptyHint: string;
  whyLabel: string;
  stripParens: boolean;
  /** AIGoPath's page category, which the AI Tutor reports as context. */
  category: string;
  listHtml: string;
}

const REFERENCES: Record<ReferenceId, ReferenceConfig> = {
  fundamentals: {
    id: 'fundamentals',
    listPath: '/programming/fundamentals',
    section: 'Python Fundamentals',
    noun: 'Concept',
    nounPlural: 'concepts',
    countLabel: 'Concepts',
    emptyHint: 'Try a simpler word like “loop”, “list”, or “function”.',
    whyLabel: 'Why does Python have it?',
    stripParens: true,
    category: 'python-fundamentals',
    listHtml: loadingGrid(fundamentalsHtml),
  },
  objects: {
    id: 'objects',
    listPath: '/programming/objects',
    section: 'Objects & Data Model',
    noun: 'Concept',
    nounPlural: 'concepts',
    countLabel: 'Concepts',
    emptyHint: 'Try a simpler word like “class”, “operator”, or “iteration”.',
    whyLabel: 'Why does Python have it?',
    stripParens: true,
    category: 'python-objects',
    listHtml: loadingGrid(objectsHtml),
  },
  libraries: {
    id: 'libraries',
    listPath: '/programming/libraries',
    section: 'Python Libraries',
    noun: 'Library',
    nounPlural: 'libraries',
    countLabel: 'Libraries',
    emptyHint: 'Try a simpler word like “plot”, “hash”, or “array”.',
    whyLabel: 'Why does it matter?',
    stripParens: false,
    category: 'python-libraries',
    listHtml: loadingGrid(librariesHtml),
  },
};

/** Which palette each route uses (the section's own accent colours). */
function themeFor(segment: string): string | undefined {
  if ((PROGRAMMING_CATEGORIES as Array<{ id: string }>).some((c) => c.id === segment)) return segment;
  if (segment === 'fundamentals' || segment === 'libraries') return 'fundamentals';
  if (segment === 'objects' || segment === 'bug-bounty' || segment === 'exam') return segment;
  return undefined;
}

interface PageNeeds {
  levels?: boolean;
  reference?: ReferenceConfig;
  bugBounty?: boolean;
  codeMirror?: boolean;
  tutor?: boolean;
}

const TRACK_NEEDS: PageNeeds = { levels: true, tutor: true };
const HOME_NEEDS: PageNeeds = { tutor: true };
const BUG_BOUNTY_NEEDS: PageNeeds = { bugBounty: true, codeMirror: true };
const EXAM_NEEDS: PageNeeds = { codeMirror: true };
const referenceNeeds = Object.fromEntries(
  Object.values(REFERENCES).map((reference) => [reference.id, { reference, tutor: true }]),
) as Record<ReferenceId, PageNeeds>;

function ProgrammingPage({
  html, title, category, mount, needs,
}: {
  html: string;
  title: string;
  category?: string;
  mount: ProgrammingMount;
  needs: PageNeeds;
}) {
  const params = useParams();
  const location = useLocation();
  useDocumentTitle(title);

  const render = useCallback<LegacyRender>(async (container, legacy) => {
    const [lessons, items, exercises, CodeMirror] = await Promise.all([
      needs.levels ? loadLevels(category) : undefined,
      needs.reference ? loadReference(needs.reference.id) : undefined,
      needs.bugBounty ? loadBugBounty() : undefined,
      needs.codeMirror ? loadCodeMirror() : undefined,
    ]);
    if (!legacy.life.active) return;
    // Track pages keep their placeholder until the lesson engine fills the grid.
    if (!needs.levels) container.querySelectorAll('.ap-loading').forEach((node) => node.remove());

    const context = {
      ...legacy,
      category,
      levels: lessons?.levels,
      // Every lesson as id and track, including the concept libraries this
      // page did not load. The engine counts every track's lessons with it.
      levelIndex: lessons?.index,
      counts: LEVEL_COUNTS,
      exercises,
      CodeMirror,
      api: PROGRAMMING_LEGACY_API,
      assets: PROGRAMMING_ASSETS,
      workerUrl: PYODIDE_WORKER_URL,
      // List and entry pages share one path: /programming/fundamentals and /programming/fundamentals/:id.
      reference: needs.reference && items
        ? { ...needs.reference, detailPath: needs.reference.listPath, items }
        : undefined,
    };
    mount(container, context);
    if (needs.tutor) mountChatTutor(container, context);
  }, [category, mount, needs]);

  return <LegacyPage key={location.pathname} html={html} render={render} params={params} />;
}

/**
 * Which standalone course a page belongs to.
 *
 * Python, Artificial Intelligence, Cybersecurity, Data Analysis, Application
 * Development and User Interface Development are six separate courses that
 * happen to share one learning environment, so every page is read as part of
 * exactly one of them: a concept library belongs to the course it explains,
 * and Concept Fusion belongs to Python. Outside a course — the reference
 * libraries, practice, the home page — there is no course, and the sidebar
 * lists every course instead.
 */
function courseOf(pathname: string): ProgrammingCategory | undefined {
  const segment = pathname.replace(/^\/programming\/?/, '').split('/')[0] ?? '';
  return courseOfCategory(segment as ProgrammingCategoryId);
}

function ProgrammingSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation();
  const version = useStorageVersion((key) => key?.startsWith('algopath-') ?? false);
  const course = courseOf(location.pathname);

  const progress = useMemo(() => {
    void version;
    const completed = new Set(readProgrammingProgress().completedLessons ?? []);
    const byTrack = Object.fromEntries(PROGRAMMING_CATEGORIES.map((category) => {
      const ids = PROGRAMMING_CATALOG.categories[category.id] ?? [];
      return [category.id, `${ids.filter((id) => completed.has(id)).length}/${ids.length}`];
    }));
    const solved = readJson<{ solved?: number[] }>('algopath-bugbounty-v1', {}).solved?.length ?? 0;
    return { byTrack, solved };
  }, [version]);

  const reference = (
    <NavGroup title="Reference">
      <NavItem to="/programming/fundamentals" icon={<BookOpen size={17} />} label="Python Fundamentals" onNavigate={onNavigate} />
      <NavItem to="/programming/objects" icon={<Boxes size={17} />} label="Objects & Data Model" onNavigate={onNavigate} />
      <NavItem to="/programming/libraries" icon={<Library size={17} />} label="Python Libraries" onNavigate={onNavigate} />
    </NavGroup>
  );
  const practice = (
    <NavGroup title="Practice">
      <NavItem
        to="/programming/bug-bounty"
        icon={<Bug size={17} />}
        label="Bug Bounty"
        meta={`${progress.solved}/${PROGRAMMING_CATALOG.bugBounty.length}`}
        onNavigate={onNavigate}
      />
      <NavItem to="/programming/exam" icon={<ClipboardCheck size={17} />} label="Exam Hall" onNavigate={onNavigate} />
    </NavGroup>
  );

  if (course) {
    const clarity = clarityCompanion(course.id);
    const others = COURSE_CATEGORIES.filter((category) => category.id !== course.id);
    return (
      <>
        <PlatformIdentity
          platform="programming"
          name={course.title}
          subtitle="OS Academy course"
          to={`/programming/${course.id}`}
          onNavigate={onNavigate}
        />
        <NavGroup title={course.title}>
          <NavItem
            to={`/programming/${course.id}`}
            icon={<img src={programmingAsset(course.image)} alt="" loading="lazy" />}
            label="Curriculum"
            meta={progress.byTrack[course.id]}
            onNavigate={onNavigate}
          />
          {courseParts(course.id).map((part) => (
            <NavItem
              key={part.id}
              to={`/programming/${part.id}`}
              icon={<img src={programmingAsset(part.image)} alt="" loading="lazy" />}
              label={part.title}
              meta={progress.byTrack[part.id]}
              onNavigate={onNavigate}
            />
          ))}
          {clarity && (
            <NavItem
              to={`/programming/${clarity.id}`}
              icon={<img src={programmingAsset(clarity.image)} alt="" loading="lazy" />}
              label="Concept Clarity"
              meta={progress.byTrack[clarity.id]}
              onNavigate={onNavigate}
            />
          )}
          <NavItem
            to={`/programming/${course.id}/progress`}
            icon={<LayoutDashboard size={17} />}
            label="My progress"
            onNavigate={onNavigate}
          />
        </NavGroup>
        {practice}
        {reference}
        <NavGroup title="More courses">
          {others.map((category) => (
            <NavItem
              key={category.id}
              to={`/programming/${category.id}`}
              icon={<img src={programmingAsset(category.image)} alt="" loading="lazy" />}
              label={category.title}
              meta={progress.byTrack[category.id]}
              onNavigate={onNavigate}
            />
          ))}
        </NavGroup>
      </>
    );
  }

  return (
    <>
      <PlatformIdentity
        platform="programming"
        name="Technology courses"
        subtitle="OS Academy"
        to="/programming"
        onNavigate={onNavigate}
      />
      <NavGroup title="Overview">
        <NavItem to="/programming" end icon={<Home size={17} />} label="Home" onNavigate={onNavigate} />
        <NavItem to="/programming/dashboard" icon={<LayoutDashboard size={17} />} label="All my progress" onNavigate={onNavigate} />
      </NavGroup>
      <NavGroup title="Courses">
        {COURSE_CATEGORIES.map((category) => (
          <NavItem
            key={category.id}
            to={`/programming/${category.id}`}
            icon={<img src={programmingAsset(category.image)} alt="" loading="lazy" />}
            label={category.title}
            meta={progress.byTrack[category.id]}
            onNavigate={onNavigate}
          />
        ))}
      </NavGroup>
      {practice}
      {reference}
    </>
  );
}

function ProgrammingLayout() {
  const location = useLocation();
  const segment = location.pathname.replace(/^\/programming\/?/, '').split('/')[0] ?? '';
  const course = courseOf(location.pathname);
  return (
    <PlatformLayout
      platform="programming"
      label={course ? `${course.title} navigation` : 'Technology courses'}
      lang="en"
      visitTitle={course?.title ?? 'OS Academy'}
      contentClassName="ap-scope"
      contentAttributes={{ 'data-ap-theme': themeFor(segment) }}
      sidebar={(close) => <ProgrammingSidebar onNavigate={close} />}
    >
      <Outlet />
    </PlatformLayout>
  );
}

function ProgrammingNotFound() {
  useDocumentTitle('Not found');
  return (
    <div className="container" data-not-found>
      <EmptyState
        headingLevel={1}
        title="This page does not exist"
        message="Pick a course from the sidebar, or go back to the technology courses."
        action={<Link className="os-btn os-btn--platform" to="/programming">Technology courses</Link>}
      />
    </div>
  );
}

const HOME_HTML = withAssets(homeHtml);
const DETAIL_HTML = withAssets(referenceDetailHtml);
const BUG_BOUNTY_HTML = withAssets(bugBountyHtml);
const EXAM_HTML = withAssets(examHtml);

export default function ProgrammingApp() {
  return (
    <Routes>
      <Route element={<ProgrammingLayout />}>
        <Route
          index
          element={<ProgrammingPage html={HOME_HTML} title="Technology courses" mount={mountProgrammingHome} needs={HOME_NEEDS} category="home" />}
        />
        <Route path="dashboard" element={<ProgrammingDashboard />} />

        {PROGRAMMING_CATEGORIES.map((category) => (
          <Route
            key={category.id}
            path={category.id}
            element={(
              <ProgrammingPage
                html={trackHtml(category.id)}
                title={category.title}
                category={category.id}
                mount={mountLessonEngine}
                needs={TRACK_NEEDS}
              />
            )}
          />
        ))}

        {/* Each course keeps its own progress page, under its own address. */}
        {COURSE_CATEGORIES.map((category) => (
          <Route
            key={`${category.id}-progress`}
            path={`${category.id}/progress`}
            element={<ProgrammingDashboard course={category.id} />}
          />
        ))}

        {Object.values(REFERENCES).map((reference) => [
          <Route
            key={reference.id}
            path={reference.id}
            element={(
              <ProgrammingPage
                html={reference.listHtml}
                title={reference.section}
                category={reference.category}
                mount={mountReferenceList}
                needs={referenceNeeds[reference.id]}
              />
            )}
          />,
          <Route
            key={`${reference.id}-detail`}
            path={`${reference.id}/:id`}
            element={(
              <ProgrammingPage
                html={DETAIL_HTML}
                title={reference.section}
                category={reference.category}
                mount={mountReferenceDetail}
                needs={referenceNeeds[reference.id]}
              />
            )}
          />,
        ])}

        <Route
          path="bug-bounty"
          element={<ProgrammingPage html={BUG_BOUNTY_HTML} title="Bug Bounty" category="bug-bounty" mount={mountBugBounty} needs={BUG_BOUNTY_NEEDS} />}
        />
        <Route
          path="exam"
          element={<ProgrammingPage html={EXAM_HTML} title="Exam Hall" category="python-exam" mount={mountExamHall} needs={EXAM_NEEDS} />}
        />
        <Route path="*" element={<ProgrammingNotFound />} />
      </Route>
    </Routes>
  );
}
