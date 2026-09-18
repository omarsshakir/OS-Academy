import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, ExternalLink, LogIn, ShoppingCart, UserPlus } from 'lucide-react';
import qrcode from 'qrcode-generator';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { PLATFORM_BY_ID } from '@/shared/platforms';
import type { Product } from './api';

/**
 * A QR code of the receiving address, drawn as SVG rectangles by React — no
 * generated markup is injected into the page. It encodes the address only:
 * TRON has no standard payment link that carries an amount, so the amount is
 * shown (and copied) separately, where the learner can check it.
 */
export function QrCode({ value, label }: { value: string; label: string }) {
  const cells = useMemo(() => {
    const code = qrcode(0, 'M');
    code.addData(value);
    code.make();
    const size = code.getModuleCount();
    const dark: Array<[number, number]> = [];
    for (let row = 0; row < size; row += 1) {
      for (let col = 0; col < size; col += 1) {
        if (code.isDark(row, col)) dark.push([col, row]);
      }
    }
    return { size, dark };
  }, [value]);
  return (
    <div className="os-qr">
      <svg viewBox={`0 0 ${cells.size} ${cells.size}`} role="img" aria-label={label} shapeRendering="crispEdges">
        {cells.dark.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#000" />)}
      </svg>
    </div>
  );
}

/** A value with a copy button; copying never changes what is shown. */
export function CopyField({ id, label, value, large = false }: {
  id: string; label: string; value: string; large?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="os-field">
      <span className="os-label" id={`${id}-label`}>{label}</span>
      <div className="os-copyfield">
        <output
          className={`os-copyfield__value${large ? ' os-copyfield__value--amount' : ''}`}
          aria-labelledby={`${id}-label`}
          data-testid={id}
        >
          {value}
        </output>
        <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={copy}
          aria-label={`Copy ${label.toLowerCase()}`}>
          {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  );
}

/**
 * What a learner can do about a course, given their session on its site:
 * open it, buy it, or sign up / sign in first. The buttons only navigate —
 * whether the course actually opens is decided by the server.
 */
export function CourseAction({ product, paymentsOpen }: { product: Product; paymentsOpen: boolean }) {
  const platform = PLATFORM_BY_ID[product.site];
  const { status, user } = useSiteAuth(product.site);
  const checkoutPath = `/checkout/${product.slug}`;

  if (status === 'authenticated' && user) {
    if (user.has_course_access) {
      return (
        <Link to={platform.path} className="os-btn os-btn--platform os-btn--block" data-platform={product.site}>
          <ExternalLink size={16} aria-hidden /> Open {platform.brand}
        </Link>
      );
    }
    if (!paymentsOpen || !product.on_sale) {
      return <p className="os-hint">Purchases are not open yet. Please check back soon.</p>;
    }
    return (
      <Link to={checkoutPath} className="os-btn os-btn--platform os-btn--block" data-platform={product.site}>
        <ShoppingCart size={16} aria-hidden /> Buy course
      </Link>
    );
  }

  const next = encodeURIComponent(checkoutPath);
  return (
    <div className="grid gap-2" data-platform={product.site}>
      <Link to={`/${product.site}/signup?next=${next}`} className="os-btn os-btn--platform os-btn--block">
        <UserPlus size={16} aria-hidden /> Create an account
      </Link>
      <Link to={`${platform.loginPath}?next=${next}`} className="os-btn os-btn--outline os-btn--block">
        <LogIn size={16} aria-hidden /> Sign in to {platform.brand}
      </Link>
    </div>
  );
}
