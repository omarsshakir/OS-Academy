import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/shared/theme/ThemeProvider';
import { cx } from '@/shared/utilities/format';

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];
const RAY_DELAYS = [0, 20, 40, 60, 80, 60, 40, 20];
const STARS = [
  { d: 'M8 9.4 8.8 11.6 11 12.4 8.8 13.2 8 15.4 7.2 13.2 5 12.4 7.2 11.6Z', duration: '2.6s', delay: '0s' },
  { d: 'M31.5 7.6 32.1 9.2 33.7 9.8 32.1 10.4 31.5 12 30.9 10.4 29.3 9.8 30.9 9.2Z', duration: '3.1s', delay: '.6s' },
  { d: 'M30 25.6 30.5 26.9 31.8 27.4 30.5 27.9 30 29.2 29.5 27.9 28.2 27.4 29.5 26.9Z', duration: '2.8s', delay: '1.1s' },
];
const PARTICLES = [
  { dx: '15px', dy: '-4px', delay: '0ms', r: 1.1 },
  { dx: '10px', dy: '11px', delay: '40ms', r: 0.9 },
  { dx: '-13px', dy: '-6px', delay: '20ms', r: 1 },
  { dx: '-9px', dy: '12px', delay: '70ms', r: 0.8 },
  { dx: '2px', dy: '-15px', delay: '50ms', r: 1 },
  { dx: '-2px', dy: '15px', delay: '10ms', r: 0.9 },
];

type CssVars = React.CSSProperties & Record<`--${string}`, string>;

/**
 * AIGoPath's animated moon/sun switch. One SVG; all motion is CSS
 * (see src/shared/styles/theme-toggle.css). Reduced-motion users get the
 * theme change without the choreography.
 */
export function ThemeToggle() {
  const { resolved, toggle } = useTheme();
  const [burst, setBurst] = useState(false);
  const timer = useRef<number>();
  const maskId = 'os-ttg-crescent';

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onClick = () => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      setBurst(false);
      window.requestAnimationFrame(() => setBurst(true));
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setBurst(false), 700);
    }
    toggle();
  };

  const light = resolved === 'light';

  return (
    <button
      type="button"
      className={cx('os-theme-toggle', burst && 'ttg-burst')}
      role="switch"
      aria-checked={light}
      aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
      title={light ? 'Switch to dark theme' : 'Switch to light theme'}
      onClick={onClick}
    >
      <span className="ttg-glow" aria-hidden />
      <svg className="ttg-svg" viewBox="0 0 40 40" width="20" height="20" aria-hidden focusable="false">
        <g className="ttg-stars">
          {STARS.map((star) => (
            <path
              key={star.d}
              className="ttg-star"
              style={{ '--star-duration': star.duration, '--star-delay': star.delay } as CssVars}
              d={star.d}
            />
          ))}
        </g>
        <g className="ttg-rays">
          {RAYS.map((angle, i) => (
            <rect
              key={angle}
              className="ttg-ray"
              style={{ '--ray-angle': `${angle}deg`, '--ray-delay': `${RAY_DELAYS[i]}ms` } as CssVars}
              x="18.9"
              y="1.4"
              width="2.2"
              height="5"
              rx="1.1"
            />
          ))}
        </g>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          <rect x="0" y="0" width="40" height="40" fill="#fff" />
          <circle className="ttg-mask-circle" cx="24.5" cy="15.5" r="7.4" fill="#000" />
        </mask>
        <circle className="ttg-core" cx="20" cy="20" r="8" mask={`url(#${maskId})`} />
        <g className="ttg-particles">
          {PARTICLES.map((p) => (
            <circle
              key={`${p.dx}${p.dy}`}
              className="ttg-particle"
              style={{ '--dx': p.dx, '--dy': p.dy, '--p-delay': p.delay } as CssVars}
              cx="20"
              cy="20"
              r={p.r}
            />
          ))}
        </g>
      </svg>
    </button>
  );
}
