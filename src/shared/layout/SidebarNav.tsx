import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { PlatformGlyph } from '@/shared/icons/Logo';
import type { PlatformId } from '@/shared/platforms';

/**
 * The building blocks of every platform sidebar. One look for the three
 * platforms; each supplies its own groups and links.
 */

export function PlatformIdentity({
  platform,
  name,
  subtitle,
  to,
  onNavigate,
}: {
  platform: PlatformId;
  name: string;
  subtitle: string;
  to: string;
  onNavigate?: () => void;
}) {
  return (
    <Link to={to} className="os-identity" onClick={onNavigate}>
      <span className="os-identity__icon">
        <PlatformGlyph platform={platform} size={24} />
      </span>
      <span className="min-w-0">
        <span className="os-identity__name">{name}</span>
        <span className="os-identity__sub">{subtitle}</span>
      </span>
    </Link>
  );
}

export function NavGroup({
  title,
  aside,
  asideLang,
  children,
}: {
  title: string;
  aside?: string;
  asideLang?: string;
  children: ReactNode;
}) {
  return (
    <div className="os-nav-group" role="group" aria-label={title}>
      <div className="os-nav-group__title">
        <span>{title}</span>
        {aside && (
          <span className="os-nav-group__aside" dir="rtl" lang={asideLang}>
            {aside}
          </span>
        )}
      </div>
      <div className="os-nav-list">{children}</div>
    </div>
  );
}

export function NavItem({
  to,
  label,
  icon,
  meta,
  aside,
  asideLang,
  badge,
  end,
  locked,
  onNavigate,
  lang,
}: {
  to: string;
  label: string;
  icon?: ReactNode;
  meta?: ReactNode;
  aside?: string;
  asideLang?: string;
  badge?: number;
  end?: boolean;
  locked?: boolean;
  onNavigate?: () => void;
  lang?: string;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      className="os-nav-link"
      data-locked={locked ? 'true' : undefined}
    >
      {icon && <span className="os-nav-link__icon" aria-hidden>{icon}</span>}
      <span className="os-nav-link__label" lang={lang}>{label}</span>
      {badge !== undefined && badge > 0 && <span className="os-nav-badge">{badge}</span>}
      {meta !== undefined && <span className="os-nav-link__meta">{meta}</span>}
      {locked && <Lock size={12} className="os-nav-link__meta" aria-label="Locked" />}
      {aside && (
        <span className="os-nav-link__aside hidden xl:block" dir="rtl" lang={asideLang}>
          {aside}
        </span>
      )}
    </NavLink>
  );
}
