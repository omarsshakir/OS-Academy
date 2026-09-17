import type { ReactNode } from 'react';
import { cx } from '@/shared/utilities/format';

export function ProgressBar({
  value,
  label,
  size = 'md',
  className,
}: {
  value: number;
  /** Accessible name, e.g. "Turkish progress". */
  label: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));
  return (
    <div
      className={cx('os-progress', size === 'sm' && 'os-progress--sm', size === 'lg' && 'os-progress--lg', className)}
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="os-progress__fill" style={{ width: `${clamped}%` }} />
    </div>
  );
}

export function ProgressRing({
  value,
  size = 104,
  stroke = 9,
  label,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label: string;
  children?: ReactNode;
}) {
  const clamped = Math.min(100, Math.max(0, value));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  return (
    <div
      className="os-ring"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label}: ${Math.round(clamped)}%`}
    >
      <svg width={size} height={size} aria-hidden>
        <circle className="os-ring__track" cx={size / 2} cy={size / 2} r={radius} strokeWidth={stroke} />
        <circle
          className="os-ring__fill"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (clamped / 100) * circumference}
        />
      </svg>
      <span className="os-ring__label">{children ?? `${Math.round(clamped)}%`}</span>
    </div>
  );
}
