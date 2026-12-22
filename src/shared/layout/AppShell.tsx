import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight, Bell, ChevronDown, Compass, Home, Info, KeyRound, Languages, LayoutDashboard, LogIn, LogOut, Map,
  Menu, PanelLeftClose, PanelLeftOpen, Settings, GraduationCap, Sparkles, User, UserRound, X,
} from 'lucide-react';
import { LogoMark, PlatformGlyph } from '@/shared/icons/Logo';
import { ThemeToggle } from '@/shared/components/ThemeToggle';
import { useAccount, useSignedInSites } from '@/shared/auth/AuthProvider';
import { AVAILABLE } from '@/shared/courses/catalog';
import { PLATFORM_BY_ID, areaFromPath, type AreaId, type PlatformId } from '@/shared/platforms';
import { useNotifications } from '@/shared/progress/notifications';
import { SHOWCASE } from '@/shared/showcase';
import { cx, initials } from '@/shared/utilities/format';
import { readRaw, writeRaw } from '@/shared/utilities/storage';
import { useDismiss } from '@/shared/utilities/hooks';
import { ShellContext, type ShellValue } from './ShellContext';
import { NavGroup, NavItem } from './SidebarNav';

const SIDEBAR_KEY = 'os-academy:sidebar';

/** The public academy's navigation: courses and the academy, never the sites behind them. */
const ACADEMY_NAV = [
  { to: '/courses', label: 'Courses', icon: GraduationCap },
  { to: '/learning-paths', label: 'Learning Paths', icon: Map },
  { to: '/courses?category=languages', label: 'Languages', icon: Languages },
  { to: '/how-it-works', label: 'How It Works', icon: Compass },
  { to: '/about', label: 'About', icon: Info },
] as const;

/** Whether an academy nav item is the current page (Courses and Languages share /courses). */
/**
 * Which part of the academy a path belongs to, as the shell draws it. The
 * GitHub Pages showcase has no course environments: a course's address shows
 * the student-area page, which belongs under the academy's own header.
 */
function shellArea(pathname: string): AreaId {
  const area = areaFromPath(pathname);
  return SHOWCASE && area in PLATFORM_BY_ID ? 'account' : area;
}

function isCurrent(to: string, pathname: string, search: string): boolean {
  const [path, query] = to.split('?');
  if (path === '/courses') {
    const languages = new URLSearchParams(search).get('category') === 'languages';
    if (query) return pathname === '/courses' && languages;
    return (pathname === '/courses' && !languages) || pathname.startsWith('/courses/');
  }
  return pathname === path;
}

function AcademyNav() {
  const { pathname, search } = useLocation();
  return (
    <nav className="ac-nav" aria-label="Academy">
      <ul className="ac-nav__list">
        {ACADEMY_NAV.map((item) => {
          const current = isCurrent(item.to, pathname, search);
          return (
            <li key={item.to}>
              <Link to={item.to} className={cx('ac-nav__link', current && 'is-active')} aria-current={current ? 'page' : undefined}>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

interface MyCourse {
  slug: string;
  title: string;
  to: string;
  site: PlatformId;
}

/**
 * The courses this account may open, one entry per course.
 *
 * Access is an entitlement over a learning area — one technology enrolment
 * opens six technology courses — but a learner navigates to a course, not to
 * an entitlement, so this expands the areas the account holds into the
 * individual courses inside them. Python and Cybersecurity are two courses
 * here, and the learner never meets the thing that opened both.
 */
function useMyCourses(): MyCourse[] {
  const { courseAccess } = useAccount();
  return useMemo(() => AVAILABLE
    .filter((course) => course.site && courseAccess[course.site])
    .map((course) => ({
      slug: course.slug,
      title: course.title,
      to: course.entryPath ?? `/${course.site}`,
      site: course.site as PlatformId,
    })), [courseAccess]);
}

/**
 * Inside a course: the way back to My Learning, and the learner's own other
 * courses by name — never the whole catalogue, and never one entry standing
 * for six. A course the account does not hold is not a place it can go, so it
 * is not in the navigation.
 */
function CourseNav() {
  const mine = useMyCourses();
  const list = useRef<HTMLUListElement>(null);
  const { pathname } = useLocation();

  // With seven courses the row is wider than the header and scrolls inside
  // itself. Bring the course the learner is in into view, so the row always
  // shows where they are rather than starting at the first course every time.
  useEffect(() => {
    const here = list.current?.querySelector('[aria-current="page"]');
    here?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [pathname, mine.length]);

  return (
    <nav className="os-platform-nav" aria-label="Your courses">
      <ul className="os-platform-nav__list" ref={list}>
        <li>
          <NavLink to="/learning" className="os-platform-link" data-platform="account">
            <Sparkles size={15} aria-hidden />
            My Learning
          </NavLink>
        </li>
        {mine.map((course) => (
          <li key={course.slug}>
            <NavLink to={course.to} className="os-platform-link" data-platform={course.site}>
              <span className="os-platform-dot" aria-hidden />
              {course.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * The OS Academy application shell: one header, one course switcher, one
 * account menu, one drawer and one tab bar for every learning area.
 */
export function AppShell() {
  const location = useLocation();
  const area = shellArea(location.pathname);
  const isPlatform = area === 'programming' || area === 'turkish' || area === 'kurdish';
  // Inside a course's learning environment the header switches between courses;
  // everywhere else it is the academy's navigation.
  const inCourse = area in PLATFORM_BY_ID;
  const signedIn = useSignedInSites();
  // A site's sign-in page wears the site's colours but has no sidebar.
  const onSitePages = isPlatform && !/^\/(programming|turkish|kurdish)\/login\/?$/.test(location.pathname);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSlot, setDrawerSlot] = useState<HTMLElement | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => readRaw(SIDEBAR_KEY) === 'collapsed');
  const menuButton = useRef<HTMLButtonElement>(null);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((current) => {
      writeRaw(SIDEBAR_KEY, current ? 'expanded' : 'collapsed');
      return !current;
    });
  }, []);

  // Close the drawer on navigation; start each page at the top unless a
  // fragment asks for a specific place.
  useEffect(() => {
    setDrawerOpen(false);
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const button = menuButton.current;
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      button?.focus();
    };
  }, [drawerOpen]);

  const shell = useMemo<ShellValue>(() => ({
    drawerSlot,
    drawerOpen,
    closeDrawer,
    sidebarCollapsed,
    toggleSidebar,
  }), [drawerSlot, drawerOpen, closeDrawer, sidebarCollapsed, toggleSidebar]);

  return (
    <ShellContext.Provider value={shell}>
      <div className="os-app" data-platform={area}>
        <a href="#os-main" className="os-skip-link" lang="en">Skip to content</a>

        {/* The shell is English; each platform sets the document language. */}
        <header className="os-header" lang="en">
          <div className="os-header__inner">
            <button
              ref={menuButton}
              type="button"
              className="os-icon-btn os-header__menu"
              aria-label="Open navigation"
              aria-expanded={drawerOpen}
              aria-controls="os-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={20} aria-hidden />
            </button>

            {onSitePages && (
              <button
                type="button"
                className="os-icon-btn os-header__collapse"
                aria-label={sidebarCollapsed ? 'Show the sidebar' : 'Hide the sidebar'}
                aria-pressed={!sidebarCollapsed}
                title={sidebarCollapsed ? 'Show the sidebar' : 'Hide the sidebar'}
                onClick={toggleSidebar}
              >
                {sidebarCollapsed ? <PanelLeftOpen size={18} aria-hidden /> : <PanelLeftClose size={18} aria-hidden />}
              </button>
            )}

            <Link to="/" className="os-brand" aria-label="OS Academy home">
              <LogoMark className="os-brand__mark" />
              <span className="os-brand__text">
                <span className="os-brand__name"><b>OS</b> Academy</span>
                <span className="os-brand__tag">Learn · Practice · Build · Master</span>
              </span>
            </Link>

            {inCourse ? <CourseNav /> : <AcademyNav />}

            <div className="os-header__actions">
              {signedIn.length > 0 ? (
                <Link to="/learning" className="ac-header-link">
                  <Sparkles size={16} aria-hidden /> My Learning
                </Link>
              ) : (
                !inCourse && (
                  <Link to="/courses" className="os-btn os-btn--primary os-btn--sm ac-header-cta">
                    Explore courses
                  </Link>
                )
              )}
              <NotificationsMenu />
              <ThemeToggle />
              <AccountMenu />
            </div>
          </div>
        </header>

        <div className="os-body">
          {SHOWCASE && (
            <p className="os-showcase-bar" role="note" lang="en">
              <Info size={15} aria-hidden />
              <span>
                This is the OS Academy showcase. Student sign-in, lessons and examinations run on the
                academy&apos;s own server.
              </span>
            </p>
          )}
          <Outlet />
        </div>

        <Footer compact={onSitePages} />
        <MobileTabBar />
      </div>

      {drawerOpen && (
        <>
          <div className="os-scrim" onClick={closeDrawer} aria-hidden />
          <Drawer area={area} onClose={closeDrawer} slotRef={setDrawerSlot} />
        </>
      )}
    </ShellContext.Provider>
  );
}

/* -------------------------------------------------------------------------- */

function Drawer({ area, onClose, slotRef }: {
  area: string;
  onClose: () => void;
  slotRef: (node: HTMLElement | null) => void;
}) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const account = useAccount();
  const mine = useMyCourses();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    closeButton.current?.focus();
  }, []);

  return (
    // Rendered outside .os-app, so it carries the platform itself: the portalled
    // platform navigation needs the same accent variables as the sidebar.
    <div id="os-drawer" className="os-drawer" role="dialog" aria-modal="true" aria-label="Navigation" data-platform={area} lang="en">
      <div className="os-drawer__head">
        <Link to="/" className="os-brand" onClick={onClose}>
          <LogoMark className="os-brand__mark" />
          <span className="os-brand__name"><b>OS</b> Academy</span>
        </Link>
        <button ref={closeButton} type="button" className="os-icon-btn" aria-label="Close navigation" onClick={onClose}>
          <X size={18} aria-hidden />
        </button>
      </div>

      <div className="os-drawer__body">
        <NavGroup title="Academy">
          <NavItem to="/" label="Home" icon={<Home size={17} />} onNavigate={onClose} />
          {ACADEMY_NAV.map((item) => (
            <NavItem key={item.to} to={item.to} label={item.label} icon={<item.icon size={17} />} onNavigate={onClose} />
          ))}
        </NavGroup>

        <NavGroup title="Your courses">
          {mine.length > 0 ? (
            <div className="os-drawer__platforms">
              {mine.map((course) => (
                <NavLink
                  key={course.slug}
                  to={course.to}
                  className="os-drawer__platform"
                  data-platform={course.site}
                  onClick={onClose}
                >
                  <span style={{ color: 'var(--platform-accent)' }}>
                    <PlatformGlyph platform={course.site} size={18} />
                  </span>
                  {course.title}
                </NavLink>
              ))}
            </div>
          ) : (
            <NavItem to="/courses" label="Find a course" icon={<Compass size={17} />} onNavigate={onClose} />
          )}
        </NavGroup>

        {/* The current platform portals its navigation here. */}
        <div ref={slotRef} />

        <NavGroup title="You">
          <NavItem to="/learning" label="My Learning" icon={<Sparkles size={17} />} onNavigate={onClose} />
          <NavItem to="/profile" label="Profile" icon={<User size={17} />} onNavigate={onClose} />
          <NavItem to="/settings#security" label="Security" icon={<KeyRound size={17} />} onNavigate={onClose} />
          <NavItem to="/settings" label="Settings" icon={<Settings size={17} />} onNavigate={onClose} />
        </NavGroup>

        {account.isAdmin && (
          <NavGroup title="Administration">
            <NavItem to="/admin" label="Admin Dashboard" icon={<LayoutDashboard size={17} />} onNavigate={onClose} />
          </NavGroup>
        )}

        <NavGroup title="Account">
          {account.user ? (
            <button
              type="button"
              className="os-nav-link w-full"
              onClick={async () => {
                onClose();
                await account.signOut();
                navigate('/');
              }}
            >
              <span className="os-nav-link__icon" aria-hidden><LogOut size={17} /></span>
              <span className="os-nav-link__label text-left">Sign out</span>
            </button>
          ) : (
            <NavItem
              to={`/login?next=${encodeURIComponent(signInReturn(area, location.pathname, location.search))}`}
              label="Sign in"
              icon={<LogIn size={17} />}
              onNavigate={onClose}
            />
          )}
        </NavGroup>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

/**
 * Where signing in returns to: the page the visitor is on, unless it is an
 * account page (signing in from the sign-in page returns to My Learning).
 */
function signInReturn(area: string, pathname: string, search: string): string {
  if (area === 'account' && /^\/(login|forgot-password|reset-password|verify-email)\b/.test(pathname)) return '/learning';
  if (/^\/[a-z]+\/(login|forgot-password|reset-password|verify-email)\b/.test(pathname)) return '/learning';
  return `${pathname}${search}`;
}

/** The account menu: one account for every course, and its pages. */
function AccountMenu() {
  const account = useAccount();
  const navigate = useNavigate();
  const location = useLocation();
  const area = shellArea(location.pathname);
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(container, open, close);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const user = account.user;
  const name = user ? (user.full_name || user.email) : null;
  const headline = name ?? (account.status === 'loading' ? 'Checking…' : 'Not signed in');
  const detail = user
    ? `${account.isAdmin ? 'Administrator · ' : ''}${user.email}`
    : 'One account for every OS Academy course';

  return (
    <div className="os-popover" ref={container}>
      <button
        type="button"
        className="os-user__button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={name ? `Account menu for ${name}` : 'Account menu'}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="os-avatar" aria-hidden>
          {name ? initials(name) : <UserRound size={16} />}
        </span>
        <span className="os-user__name">{name ?? 'Sign in'}</span>
        <ChevronDown size={14} aria-hidden />
      </button>

      {open && (
        <div className="os-menu" role="menu">
          <div className="os-menu__header">
            <span className="os-avatar" aria-hidden>
              {name ? initials(name) : <UserRound size={16} />}
            </span>
            <div className="min-w-0">
              <div className="truncate font-semibold">{headline}</div>
              <div className="os-hint truncate">{detail}</div>
            </div>
          </div>

          {user ? (
            <>
              <Link role="menuitem" className="os-menu__item" to="/learning" onClick={close}>
                <Sparkles size={16} aria-hidden />
                My Learning
              </Link>
              <Link role="menuitem" className="os-menu__item" to="/profile" onClick={close}>
                <User size={16} aria-hidden />
                Profile
              </Link>
              <Link role="menuitem" className="os-menu__item" to="/settings#security" onClick={close}>
                <KeyRound size={16} aria-hidden />
                Security
              </Link>
              <Link role="menuitem" className="os-menu__item" to="/settings" onClick={close}>
                <Settings size={16} aria-hidden />
                Settings
              </Link>
              {account.isAdmin && (
                <>
                  <div className="os-menu__sep" />
                  <Link role="menuitem" className="os-menu__item" to="/admin" onClick={close}>
                    <LayoutDashboard size={16} aria-hidden />
                    Admin Dashboard
                  </Link>
                </>
              )}
              <div className="os-menu__sep" />
              <button
                type="button"
                role="menuitem"
                className="os-menu__item"
                onClick={async () => {
                  close();
                  await account.signOut();
                  navigate('/');
                }}
              >
                <LogOut size={16} aria-hidden />
                <span className="min-w-0">
                  <span className="block">Sign out</span>
                  <span className="os-hint block truncate">Ends your session on every course</span>
                </span>
              </button>
            </>
          ) : (
            <>
              <Link
                role="menuitem"
                className="os-menu__item"
                to={`/login?next=${encodeURIComponent(signInReturn(area, location.pathname, location.search))}`}
                onClick={close}
              >
                <LogIn size={16} aria-hidden />
                Sign in
              </Link>
              <div className="os-menu__sep" />
              <Link role="menuitem" className="os-menu__item" to="/settings" onClick={close}>
                <Settings size={16} aria-hidden />
                Settings
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function NotificationsMenu() {
  const { items, unread, markRead, markAllRead } = useNotifications();
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(container, open, close);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Opening the menu is reading what is in it: the badge clears, and the
  // items stay listed until the conditions behind them are actually resolved.
  useEffect(() => {
    if (open) markAllRead();
  }, [open, markAllRead]);

  const count = items.length;

  return (
    <div className="os-popover" ref={container}>
      <button
        type="button"
        className="os-icon-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={unread ? `Notifications (${unread} unread)` : 'Notifications'}
        onClick={() => setOpen((value) => !value)}
      >
        <Bell size={18} aria-hidden />
        {unread > 0 && <span className="os-icon-btn__badge" aria-hidden>{unread > 9 ? '9+' : unread}</span>}
      </button>

      {open && (
        <div className="os-menu" role="menu" style={{ minWidth: 300 }}>
          <div className="os-menu__header">
            <span className="os-menu__title">Notifications</span>
          </div>
          {count === 0 ? (
            <p className="os-menu__empty">You are all caught up.</p>
          ) : items.map((item) => {
            const body = (
              <>
                <span className="os-list-item__icon" data-platform={item.platform ?? 'home'} aria-hidden>
                  {item.icon}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-[color:var(--os-text)]">{item.title}</span>
                  <span className="block text-xs">{item.detail}</span>
                </span>
              </>
            );
            return item.to ? (
              <Link
                key={item.id}
                role="menuitem"
                className="os-menu__item"
                to={item.to}
                data-read={item.read ? 'true' : 'false'}
                onClick={() => { markRead(item.id); close(); }}
              >
                {body}
              </Link>
            ) : (
              <div
                key={item.id}
                className="os-menu__item"
                role="menuitem"
                aria-disabled="true"
                data-read={item.read ? 'true' : 'false'}
              >
                {body}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function MobileTabBar() {
  const location = useLocation();
  const area = shellArea(location.pathname);
  const here = area in PLATFORM_BY_ID ? PLATFORM_BY_ID[area as PlatformId] : null;
  const languages = location.pathname === '/courses' && new URLSearchParams(location.search).get('category') === 'languages';
  return (
    <nav className="os-tabbar" aria-label="Main" lang="en">
      <NavLink to="/" end className="os-tabbar__item" data-platform="home">
        <span className="os-tabbar__icon"><Home size={20} aria-hidden /></span>
        Home
      </NavLink>
      <Link
        to="/courses"
        className="os-tabbar__item"
        data-platform="account"
        aria-current={location.pathname.startsWith('/courses') && !languages ? 'page' : undefined}
      >
        <span className="os-tabbar__icon"><GraduationCap size={20} aria-hidden /></span>
        Courses
      </Link>
      <Link
        to="/courses?category=languages"
        className="os-tabbar__item"
        data-platform="account"
        aria-current={languages ? 'page' : undefined}
      >
        <span className="os-tabbar__icon"><Languages size={20} aria-hidden /></span>
        Languages
      </Link>
      {here && (
        <NavLink to={here.path} className="os-tabbar__item" data-platform={here.id}>
          <span className="os-tabbar__icon"><PlatformGlyph platform={here.id} size={20} /></span>
          {here.name}
        </NavLink>
      )}
      <Link
        to="/learning"
        className="os-tabbar__item"
        data-platform="account"
        aria-current={location.pathname === '/learning' ? 'page' : undefined}
      >
        <span className="os-tabbar__icon"><Sparkles size={20} aria-hidden /></span>
        My Learning
      </Link>
    </nav>
  );
}

/* -------------------------------------------------------------------------- */

function Footer({ compact }: { compact: boolean }) {
  const year = new Date().getFullYear();

  if (compact) {
    return (
      <footer className="os-footer os-footer--compact" lang="en">
        <div className="os-container os-footer__bottom">
          <span>© {year} OS Academy</span>
          <span>Learn. Practice. Build. Master.</span>
        </div>
      </footer>
    );
  }

  const columns: Array<{ title: string; links: Array<[string, string]> }> = [
    { title: 'Academy', links: [['About', '/about'], ['Courses', '/courses'], ['Learning Paths', '/learning-paths'], ['How It Works', '/how-it-works']] },
    {
      title: 'Technology',
      links: [
        ['Python Programming Basics', '/courses/python-programming'], ['Artificial Intelligence', '/courses/artificial-intelligence'],
        ['Cybersecurity', '/courses/cybersecurity'], ['Data Analysis', '/courses/data-analysis'],
        ['Application Development', '/courses/application-development'], ['UI Development', '/courses/user-interface-development'],
      ],
    },
    {
      title: 'Languages',
      links: [['English', '/courses/learn-english'], ['Turkish', '/courses/learn-turkish'], ['Kurdish', '/courses/learn-kurdish'], ['Coming soon', '/courses?category=languages']],
    },
    { title: 'Account', links: [['Sign in', '/login'], ['My Learning', '/learning'], ['Profile', '/profile'], ['Settings', '/settings']] },
  ];

  return (
    <footer className="os-footer ac-footer" lang="en">
      <div className="os-container ac-footer__inner">
        <div className="ac-footer__brand">
          <Link to="/" className="os-brand" aria-label="OS Academy home">
            <LogoMark className="os-brand__mark" />
            <span className="os-brand__name"><b>OS</b> Academy</span>
          </Link>
          <p className="os-footer__statement">
            An online academy for technology and languages: structured courses, hands-on practice and
            progress you can see.
          </p>
          <Link to="/courses" className="os-btn os-btn--primary os-btn--sm">
            Explore courses <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="os-footer__heading">{column.title}</h2>
            <ul className="os-footer__list">
              {column.links.map(([label, to]) => <li key={label}><Link to={to}>{label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className={cx('os-container', 'os-footer__bottom')}>
        <span>© {year} OS Academy</span>
        <span>Learn. Practice. Build. Master.</span>
      </div>
    </footer>
  );
}
