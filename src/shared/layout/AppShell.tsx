import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight, Bell, ChevronDown, Compass, Home, Info, Languages, LogIn, LogOut, Map, Menu, PanelLeftClose,
  PanelLeftOpen, Settings, BookMarked, GraduationCap, ShieldCheck, Sparkles, User, UserRound, Wallet, X,
} from 'lucide-react';
import { LogoMark, PlatformGlyph } from '@/shared/icons/Logo';
import { ThemeToggle } from '@/shared/components/ThemeToggle';
import { useAccounts, useGlobalAccount, useSignedInSites } from '@/shared/auth/AuthProvider';
import { AREA_LABEL } from '@/shared/courses/catalog';
import { PLATFORMS, PLATFORM_BY_ID, areaFromPath, type PlatformId, type PlatformInfo } from '@/shared/platforms';
import { useNotifications } from '@/shared/progress/notifications';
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

/**
 * The OS Academy application shell: one header, one platform switcher, one
 * account menu, one drawer and one tab bar for all three learning platforms.
 */
export function AppShell() {
  const location = useLocation();
  const area = areaFromPath(location.pathname);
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

            {inCourse ? (
              <nav className="os-platform-nav" aria-label="Your courses">
                <ul className="os-platform-nav__list">
                  <li>
                    <NavLink to="/" end className="os-platform-link" data-platform="home">
                      <Home size={15} aria-hidden />
                      Home
                    </NavLink>
                  </li>
                  {PLATFORMS.map((platform) => (
                    <li key={platform.id}>
                      <NavLink to={platform.path} className="os-platform-link" data-platform={platform.id}>
                        <span className="os-platform-dot" aria-hidden />
                        {platform.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : (
              <AcademyNav />
            )}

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
  const accounts = useAccounts();
  const academy = useGlobalAccount();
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
        <div className="os-drawer__platforms">
          {PLATFORMS.map((platform) => (
            <NavLink
              key={platform.id}
              to={platform.path}
              className="os-drawer__platform"
              data-platform={platform.id}
              onClick={onClose}
            >
              <span style={{ color: 'var(--platform-accent)' }}>
                <PlatformGlyph platform={platform.id} size={18} />
              </span>
              {platform.name}
            </NavLink>
          ))}
        </div>
        </NavGroup>

        {/* The current platform portals its navigation here. */}
        <div ref={slotRef} />

        <NavGroup title="You">
          <NavItem to="/learning" label="My Learning" icon={<Sparkles size={17} />} onNavigate={onClose} />
          <NavItem to="/my-courses" label="My courses" icon={<BookMarked size={17} />} onNavigate={onClose} />
          <NavItem to="/profile" label="Profile" icon={<User size={17} />} onNavigate={onClose} />
          <NavItem to="/settings" label="Settings" icon={<Settings size={17} />} onNavigate={onClose} />
        </NavGroup>

        {/* Learners sign in to each site; an administrator signs in once. */}
        <NavGroup title={academy ? 'Your account' : 'Sign in'}>
          {academy ? (
            <>
              <NavItem
                to={PLATFORM_BY_ID[area as PlatformId]?.accountsPath ?? '/programming/accounts'}
                label="Accounts"
                icon={<ShieldCheck size={17} />}
                onNavigate={onClose}
              />
              <NavItem to="/admin/payments" label="Payments" icon={<Wallet size={17} />} onNavigate={onClose} />
              <button
                type="button"
                className="os-nav-link w-full"
                onClick={async () => {
                  onClose();
                  await academy.logout();
                  navigate('/');
                }}
              >
                <span className="os-nav-link__icon" aria-hidden><LogOut size={17} /></span>
                <span className="os-nav-link__label text-left">Sign out of OS Academy</span>
              </button>
            </>
          ) : PLATFORMS.map((platform) => {
            const account = accounts[platform.id];
            if (account.status === 'authenticated' && account.user) {
              return (
                <button
                  key={platform.id}
                  type="button"
                  className="os-nav-link w-full"
                  onClick={async () => {
                    onClose();
                    await account.logout();
                    if (area === platform.id) navigate('/');
                  }}
                >
                  <span className="os-nav-link__icon" aria-hidden><LogOut size={17} /></span>
                  <span className="os-nav-link__label text-left">Sign out · {AREA_LABEL[platform.id]}</span>
                </button>
              );
            }
            const next = area === platform.id ? location.pathname + location.search : platform.path;
            return (
              <NavItem
                key={platform.id}
                to={`${platform.loginPath}?next=${encodeURIComponent(next)}`}
                label={AREA_LABEL[platform.id]}
                icon={<LogIn size={17} />}
                onNavigate={onClose}
              />
            );
          })}
        </NavGroup>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function AccountMenu() {
  const accounts = useAccounts();
  const academy = useGlobalAccount();
  const navigate = useNavigate();
  const location = useLocation();
  const area = areaFromPath(location.pathname);
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(container, open, close);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Inside a site the menu is about that site's account; elsewhere, about all of them.
  const here: PlatformInfo | null = area in PLATFORM_BY_ID ? PLATFORM_BY_ID[area as PlatformId] : null;
  const signedIn = PLATFORMS.filter((platform) => accounts[platform.id].status === 'authenticated' && accounts[platform.id].user);
  const shown = here
    ? (accounts[here.id].status === 'authenticated' ? accounts[here.id].user : null)
    : (signedIn[0] ? accounts[signedIn[0].id].user : null);
  const name = shown ? (shown.full_name || shown.email) : null;

  let headline: string;
  let detail: string;
  if (academy?.user) {
    // One account for the whole academy, so the menu says so once.
    headline = academy.user.full_name || academy.user.email;
    detail = `Administrator · every site · ${academy.user.email}`;
  } else if (here) {
    headline = name ?? AREA_LABEL[here.id];
    detail = shown ? `${AREA_LABEL[here.id]} · ${shown.email}` : `Not signed in to the ${AREA_LABEL[here.id].toLowerCase()}`;
  } else if (signedIn.length > 0) {
    headline = name ?? 'Signed in';
    detail = `Signed in: ${signedIn.map((platform) => AREA_LABEL[platform.id]).join(', ')}`;
  } else {
    headline = 'Sign in';
    detail = 'Choose the course you are enrolled in';
  }

  const nextFor = (platform: PlatformInfo) => encodeURIComponent(
    area === platform.id ? `${location.pathname}${location.search}` : platform.path,
  );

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

          {academy ? (
            <button
              type="button"
              role="menuitem"
              className="os-menu__item"
              onClick={async () => {
                close();
                await academy.logout();
                navigate('/');
              }}
            >
              <LogOut size={16} aria-hidden />
              <span className="min-w-0">
                <span className="block">Sign out of OS Academy</span>
                <span className="os-hint block truncate">Ends your session on every site</span>
              </span>
            </button>
          ) : PLATFORMS.map((platform) => {
            const account = accounts[platform.id];
            if (account.status === 'authenticated' && account.user) {
              return (
                <button
                  key={platform.id}
                  type="button"
                  role="menuitem"
                  className="os-menu__item"
                  onClick={async () => {
                    close();
                    await account.logout();
                    if (area === platform.id) navigate('/');
                  }}
                >
                  <PlatformGlyph platform={platform.id} size={18} />
                  <span className="min-w-0">
                    <span className="block">Sign out · {AREA_LABEL[platform.id]}</span>
                    <span className="os-hint block truncate">{account.user.email}</span>
                  </span>
                </button>
              );
            }
            return (
              <Link
                key={platform.id}
                role="menuitem"
                className="os-menu__item"
                to={`${platform.loginPath}?next=${nextFor(platform)}`}
                onClick={close}
              >
                <PlatformGlyph platform={platform.id} size={18} />
                <span className="min-w-0">
                  <span className="block">{AREA_LABEL[platform.id]}</span>
                  <span className="os-hint block">Sign in</span>
                </span>
              </Link>
            );
          })}

          <div className="os-menu__sep" />
          <Link role="menuitem" className="os-menu__item" to="/my-courses" onClick={close}>
            <BookMarked size={16} aria-hidden />
            My courses
          </Link>
          <Link role="menuitem" className="os-menu__item" to="/learning" onClick={close}>
            <Sparkles size={16} aria-hidden />
            My Learning
          </Link>
          <Link role="menuitem" className="os-menu__item" to="/profile" onClick={close}>
            <User size={16} aria-hidden />
            Profile
          </Link>
          <Link role="menuitem" className="os-menu__item" to="/settings" onClick={close}>
            <Settings size={16} aria-hidden />
            Settings
          </Link>
          {academy ? (
            <Link
              role="menuitem"
              className="os-menu__item"
              to={PLATFORM_BY_ID[area as PlatformId]?.accountsPath ?? '/programming/accounts'}
              onClick={close}
            >
              <ShieldCheck size={16} aria-hidden />
              Accounts
            </Link>
          ) : null}
          {academy ? (
            <Link role="menuitem" className="os-menu__item" to="/admin/payments" onClick={close}>
              <Wallet size={16} aria-hidden />
              Payments
            </Link>
          ) : PLATFORMS.filter((platform) => accounts[platform.id].isAdmin).map((platform) => (
            <Link key={`${platform.id}-accounts`} role="menuitem" className="os-menu__item" to={platform.accountsPath} onClick={close}>
              <ShieldCheck size={16} aria-hidden />
              Accounts · {AREA_LABEL[platform.id]}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function NotificationsMenu() {
  const notifications = useNotifications();
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(container, open, close);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const count = notifications.length;

  return (
    <div className="os-popover" ref={container}>
      <button
        type="button"
        className="os-icon-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={count ? `Notifications (${count})` : 'Notifications'}
        onClick={() => setOpen((value) => !value)}
      >
        <Bell size={18} aria-hidden />
        {count > 0 && <span className="os-icon-btn__badge" aria-hidden>{count > 9 ? '9+' : count}</span>}
      </button>

      {open && (
        <div className="os-menu" role="menu" style={{ minWidth: 300 }}>
          <div className="os-menu__header">
            <span className="os-menu__title">Notifications</span>
          </div>
          {count === 0 ? (
            <p className="os-menu__empty">You are all caught up.</p>
          ) : notifications.map((item) => {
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
              <Link key={item.id} role="menuitem" className="os-menu__item" to={item.to} onClick={close}>
                {body}
              </Link>
            ) : (
              <div key={item.id} className="os-menu__item" role="menuitem" aria-disabled="true">{body}</div>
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
  const area = areaFromPath(location.pathname);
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
        ['Python Programming', '/courses/python-programming'], ['Artificial Intelligence', '/courses/artificial-intelligence'],
        ['Cybersecurity', '/courses/cybersecurity'], ['Data Analysis', '/courses/data-analysis'],
        ['Application Development', '/courses/application-development'], ['UI Development', '/courses/user-interface-development'],
      ],
    },
    {
      title: 'Languages',
      links: [['English', '/courses/learn-english'], ['Turkish', '/courses/learn-turkish'], ['Kurdish', '/courses/learn-kurdish'], ['Coming soon', '/courses?category=languages']],
    },
    { title: 'Account', links: [['Sign in', '/login'], ['My Learning', '/learning'], ['My courses', '/my-courses'], ['Settings', '/settings']] },
    { title: 'Legal', links: [['Terms of Service', '/terms'], ['Privacy Policy', '/privacy'], ['Refund Policy', '/refunds']] },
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
