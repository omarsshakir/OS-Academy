import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle, ArrowLeft, CheckCircle2, Clock, CreditCard, ExternalLink, Info, MailWarning,
} from 'lucide-react';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { ApiError, type SiteId } from '@/shared/auth/api';
import { ErrorState, LoadingState } from '@/shared/components/States';
import { PlatformGlyph } from '@/shared/icons/Logo';
import { PLATFORM_BY_ID } from '@/shared/platforms';
import { productListing } from '@/shared/courses/catalog';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import {
  cancelPurchase, formatDateTime, formatUsd, getCatalogue, getPurchase, isOpen, resendVerification,
  startCheckout, submitTxHash, type Catalogue, type Product, type Purchase,
  getPackageQuote, type PackageQuote,
} from '@/shared/commerce/api';
import { CopyField, QrCode } from '@/shared/commerce/components';
import { legalPath } from '@/shared/legal/registry';

/**
 * /checkout/:slug             the order summary, and "Continue to payment"
 * /checkout/:slug/:purchase   payment instructions and live status
 *
 * Everything shown about money comes from the server: the price, the exact
 * amount, the network and the address. The page only displays it, and never
 * says a payment succeeded until the server says the purchase is confirmed.
 */

function useProduct(slug: string | undefined) {
  const [catalogue, setCatalogue] = useState<Catalogue | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    getCatalogue().then(setCatalogue).catch(() => setError('The course could not be loaded.'));
  }, []);
  const product = catalogue?.products.find((p) => p.slug === slug) ?? null;
  return { catalogue, product, error };
}

/** Signed in to the product's site, or sent to its sign-in page. */
function useBuyer(site: SiteId | undefined) {
  const auth = useSiteAuth(site ?? 'programming');
  const { status, restoreTried, recheck } = auth;
  useEffect(() => {
    if (site && status === 'anonymous' && !restoreTried) void recheck();
  }, [site, status, restoreTried, recheck]);
  return auth;
}

function Frame({ product, children }: { product: Product; children: React.ReactNode }) {
  return (
    <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform={product.site}>
      <Link to={productListing(product).page} className="os-btn os-btn--ghost os-btn--sm mb-4">
        <ArrowLeft size={15} aria-hidden /> Course details
      </Link>
      <div className="os-checkout">{children}</div>
    </main>
  );
}

function Summary({ product, purchase, network, windowHours, quote }: {
  product: Product; purchase?: Purchase; network: string; windowHours: number;
  quote?: PackageQuote | null;
}) {
  const listing = productListing(product);
  // An upgrade: earlier purchases credited against the package price. Shown
  // only when the server says there is credit — it is the only thing that
  // decides, and the arithmetic below is its arithmetic, not ours.
  const credited = quote && Number.parseFloat(quote.credit_usd) > 0;
  return (
    <section className="os-summary" aria-label="Order summary">
      <div className="mb-2 flex items-center gap-3">
        <PlatformGlyph platform={product.site} size={40} />
        <div>
          <h1 className="os-course-card__title">{listing.title}</h1>
          <p className="os-course-card__meta">{listing.description}</p>
        </div>
      </div>
      <div className="os-summary__row"><span className="os-summary__label">Price</span>
        <span className="os-summary__value">{formatUsd(purchase?.price_usd ?? product.price_usd)} {product.currency}</span></div>
      {/* What this payment is one of, and what the whole thing opens. The
          amount above is a single instalment; the total, the count and the
          condition all come from the server's own product record. */}
      {credited && quote && (
        <>
          <div className="os-summary__row"><span className="os-summary__label">Package price</span>
            <span className="os-summary__value">{formatUsd(quote.price_usd)} {product.currency}</span></div>
          <div className="os-summary__row">
            <span className="os-summary__label">Credit for courses you own</span>
            <span className="os-summary__value os-summary__value--credit">
              &minus;{formatUsd(quote.credit_usd)} {product.currency}
            </span></div>
          <div className="os-summary__row os-summary__row--total">
            <span className="os-summary__label">Remaining package balance</span>
            <span className="os-summary__value">{formatUsd(quote.remaining_usd)} {product.currency}</span></div>
          <p className="os-summary__note">
            You already own {quote.owned.length} of the {(product.courses ?? []).length} technology
            courses. Your earlier purchases are credited towards this package, so you pay the
            difference rather than buying them again.
          </p>
        </>
      )}
      {product.installment_terms && (
        <>
          <div className="os-summary__row"><span className="os-summary__label">Payment plan</span>
            <span className="os-summary__value">
              {formatUsd(product.installment_terms.installment_usd)} &times;{' '}
              {product.installment_terms.installments} payments, one a day
            </span></div>
          <div className="os-summary__row"><span className="os-summary__label">Package total</span>
            <span className="os-summary__value">{formatUsd(product.price_usd)} {product.currency}</span></div>
          <p className="os-summary__note">
            You are enrolling in the complete {(product.courses ?? []).length}-course technology
            curriculum. Each payment is sent by you — nothing is charged automatically — and the
            courses open once the whole {formatUsd(product.price_usd)} has been verified. Courses
            still in preparation are included in your enrolment and open as they are released,
            with no second payment.
          </p>
        </>
      )}
      <div className="os-summary__row"><span className="os-summary__label">Payment method</span>
        <span className="os-summary__value">USDT (Tether)</span></div>
      <div className="os-summary__row"><span className="os-summary__label">Network</span>
        <span className="os-summary__value">{purchase?.network_label ?? network}</span></div>
      <div className="os-summary__row"><span className="os-summary__label">Payment window</span>
        <span className="os-summary__value">{purchase ? `until ${formatDateTime(purchase.expires_at)}` : `${windowHours} hours`}</span></div>
      {purchase && (
        <div className="os-summary__row"><span className="os-summary__label">Purchase</span>
          <span className="os-summary__value os-mono">{purchase.id}</span></div>
      )}
    </section>
  );
}

// --------------------------------------------------------------------------
// /checkout/:slug
// --------------------------------------------------------------------------
/**
 * What the server says this learner would pay for this product.
 *
 * Asked only for a package (a product opening more than one course) and only
 * when signed in, because credit is personal. A quote that will not load
 * simply is not shown: the amount the learner is actually charged is decided
 * when checkout is created, on the server, whatever this page displays.
 */
function useQuote(site: SiteId | undefined, product: Product | null, signedIn: boolean) {
  const [quote, setQuote] = useState<PackageQuote | null>(null);
  const slug = product?.slug;
  const isPackage = (product?.courses ?? []).length > 1;
  useEffect(() => {
    if (!site || !slug || !isPackage || !signedIn) {
      setQuote(null);
      return undefined;
    }
    let live = true;
    getPackageQuote(site, slug)
      .then((row) => { if (live) setQuote(row); })
      .catch(() => { if (live) setQuote(null); });
    return () => { live = false; };
  }, [site, slug, isPackage, signedIn]);
  return quote;
}

export function CheckoutPage() {
  const { slug } = useParams();
  const { catalogue, product, error } = useProduct(slug);
  const auth = useBuyer(product?.site);
  const location = useLocation();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [resent, setResent] = useState<string | null>(null);
  const quote = useQuote(product?.site, product ?? null, Boolean(auth.user));
  useDocumentTitle(product ? `Checkout · ${productListing(product).title}` : 'Checkout');

  if (error) return <main id="os-main" className="os-page"><ErrorState message={error} /></main>;
  if (!catalogue) return <main id="os-main" className="os-page"><LoadingState label="Loading checkout…" /></main>;
  if (!product) return <main id="os-main" className="os-page"><ErrorState title="No such course" message="This course does not exist." /></main>;
  if (auth.status === 'loading' || (auth.status === 'anonymous' && !auth.restoreTried)) {
    return <main id="os-main" className="os-page"><LoadingState label="Checking your account…" /></main>;
  }
  const platform = PLATFORM_BY_ID[product.site];
  if (auth.status !== 'authenticated' || !auth.user) {
    return <Navigate to={`${platform.loginPath}?next=${encodeURIComponent(location.pathname)}`} replace />;
  }
  const user = auth.user;
  const payments = catalogue.payments;
  const unverified = user.signup_source === 'self' && !user.email_verified_at;

  const pay = async () => {
    setBusy(true);
    setFailure(null);
    try {
      const purchase = await startCheckout(product.site, product.slug);
      navigate(`/checkout/${product.slug}/${purchase.id}`);
    } catch (err) {
      setFailure(err instanceof ApiError ? err.detail : 'The checkout could not be opened. Try again.');
      setBusy(false);
    }
  };

  return (
    <Frame product={product}>
      {payments.enabled && payments.environment === 'test' && (
        <p className="os-testmode" role="note">TEST MODE — payments here are simulated. Do not send real funds.</p>
      )}
      <Summary product={product} network={payments.network_label} windowHours={payments.window_hours} quote={quote} />

      {user.has_course_access ? (
        <div className="os-alert os-alert--success" role="status">
          <CheckCircle2 size={18} aria-hidden />
          <div>
            <p className="os-alert__title">Your account already includes {platform.brand}</p>
            <Link to={platform.path} className="os-link">Open {platform.brand}</Link>
          </div>
        </div>
      ) : !payments.enabled || !product.on_sale ? (
        <div className="os-alert os-alert--warning" role="status">
          <Info size={18} aria-hidden />
          <p>Purchases are not open yet. Please check back soon.</p>
        </div>
      ) : unverified ? (
        <div className="os-alert os-alert--warning" role="status">
          <MailWarning size={18} aria-hidden />
          <div>
            <p className="os-alert__title">Verify your email address first</p>
            <p>We send your payment confirmation there. Open the link we sent to {user.email}.</p>
            {resent ? <p className="mt-2">{resent}</p> : (
              <button type="button" className="os-btn os-btn--outline os-btn--sm mt-2" onClick={async () => {
                try {
                  setResent((await resendVerification(product.site)).detail);
                } catch (err) {
                  setResent(err instanceof ApiError ? err.detail : 'Could not send the email.');
                }
              }}>Send the link again</button>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="os-alert" role="note">
            <Info size={18} aria-hidden />
            <p>
              Next you&apos;ll see the exact amount to send — {formatUsd(product.price_usd)} plus a small identifier under
              $1 that marks the payment as yours — and the address to send it to. Your enrollment is activated after
              the payment is independently verified.
            </p>
          </div>
          {failure && (
            <div className="os-alert os-alert--error" role="alert">
              <AlertTriangle size={18} aria-hidden /><p>{failure}</p>
            </div>
          )}
          <button type="button" className="os-btn os-btn--platform os-btn--lg" onClick={pay} disabled={busy}>
            <CreditCard size={18} aria-hidden /> {busy ? 'Preparing…' : 'Continue to payment'}
          </button>
          <p className="os-hint">
            By continuing you accept the{' '}
            <Link className="os-link" to={legalPath('terms')}>Terms of Service</Link> and the{' '}
            <Link className="os-link" to={legalPath('payments')}>Payments &amp; Refund Policy</Link>. Your
            information is handled as described in the{' '}
            <Link className="os-link" to={legalPath('privacy')}>Privacy Policy</Link>.
          </p>
        </>
      )}
    </Frame>
  );
}

// --------------------------------------------------------------------------
// /checkout/:slug/:purchase
// --------------------------------------------------------------------------
const STEPS: Array<{ key: string; label: string }> = [
  { key: 'pending', label: 'Waiting for payment' },
  { key: 'detected', label: 'Payment detected' },
  { key: 'confirming', label: 'Confirming on the blockchain' },
  { key: 'confirmed', label: 'Payment confirmed — course unlocked' },
];
const STEP_INDEX: Record<string, number> = { pending: 0, detected: 1, confirming: 2, confirmed: 3 };

function Countdown({ until }: { until: string }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const left = Math.max(0, Math.floor((new Date(until).getTime() - now) / 1000));
  const h = Math.floor(left / 3600);
  const m = Math.floor((left % 3600) / 60);
  const s = left % 60;
  return (
    <span className="os-countdown">
      {h}:{String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}
    </span>
  );
}

export function PurchasePage() {
  const { slug, purchaseId } = useParams();
  const { catalogue, product, error } = useProduct(slug);
  const auth = useBuyer(product?.site);
  const { reloadUser } = auth;
  const location = useLocation();
  const [purchase, setPurchase] = useState<Purchase | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [tx, setTx] = useState('');
  const [txMessage, setTxMessage] = useState<string | null>(null);
  useDocumentTitle(product ? `Payment · ${productListing(product).title}` : 'Payment');

  const site = product?.site;
  const signedIn = auth.status === 'authenticated' && Boolean(auth.user);

  const load = useCallback(async () => {
    if (!site || !purchaseId) return;
    try {
      const next = await getPurchase(site, purchaseId);
      setPurchase(next);
      setLoadError(null);
    } catch (err) {
      setLoadError(err instanceof ApiError ? err.detail : 'The purchase could not be loaded.');
    }
  }, [site, purchaseId]);

  useEffect(() => {
    if (signedIn) void load();
  }, [signedIn, load]);

  // While the checkout is open the server is watching for the payment; ask
  // it how things stand every ten seconds (every thirty during a review).
  const status = purchase?.status;
  useEffect(() => {
    if (!status || !signedIn) return undefined;
    const every = ['pending', 'detected', 'confirming'].includes(status) ? 10_000
      : status === 'manual_review' ? 30_000 : 0;
    if (!every) return undefined;
    const id = window.setInterval(() => void load(), every);
    return () => window.clearInterval(id);
  }, [status, signedIn, load]);

  // The moment the server confirms, re-read the account so the course opens.
  useEffect(() => {
    if (status === 'confirmed') void reloadUser().catch(() => undefined);
  }, [status, reloadUser]);

  if (error) return <main id="os-main" className="os-page"><ErrorState message={error} /></main>;
  if (!catalogue) return <main id="os-main" className="os-page"><LoadingState label="Loading…" /></main>;
  if (!product) return <main id="os-main" className="os-page"><ErrorState title="No such course" message="This course does not exist." /></main>;
  if (auth.status === 'loading' || (auth.status === 'anonymous' && !auth.restoreTried)) {
    return <main id="os-main" className="os-page"><LoadingState label="Checking your account…" /></main>;
  }
  const platform = PLATFORM_BY_ID[product.site];
  if (!signedIn) {
    return <Navigate to={`${platform.loginPath}?next=${encodeURIComponent(location.pathname)}`} replace />;
  }
  if (loadError) return <main id="os-main" className="os-page"><ErrorState message={loadError} onRetry={() => void load()} /></main>;
  if (!purchase) return <main id="os-main" className="os-page"><LoadingState label="Loading your purchase…" /></main>;

  const open = isOpen(purchase);
  const step = STEP_INDEX[purchase.status] ?? -1;
  const [whole, digits = ''] = purchase.amount_due.split('.');

  const claim = async (event: FormEvent) => {
    event.preventDefault();
    setTxMessage(null);
    try {
      setPurchase(await submitTxHash(product.site, purchase.id, tx.trim()));
      setTxMessage('Thank you — we will use it to find your payment. It does not confirm the payment by itself.');
      setTx('');
    } catch (err) {
      setTxMessage(err instanceof ApiError ? err.detail : 'Could not save it. Try again.');
    }
  };

  return (
    <Frame product={product}>
      {purchase.environment === 'test' && (
        <p className="os-testmode" role="note">TEST MODE — payments here are simulated. Do not send real funds.</p>
      )}
      <Summary product={product} purchase={purchase} network={purchase.network_label} windowHours={0} />

      <section className="os-summary" aria-label="Payment status">
        <p className="os-section-title mb-2">Status: <span data-testid="purchase-status">{purchase.status_label}</span></p>
        {step >= 0 && (
          <ol className="os-steps">
            {STEPS.map((item, index) => (
              <li key={item.key} className={`os-step${index < step || purchase.status === 'confirmed' ? ' os-step--done' : ''}${index === step && purchase.status !== 'confirmed' ? ' os-step--active' : ''}`}>
                <span className="os-step__dot" aria-hidden /> {item.label}
              </li>
            ))}
          </ol>
        )}
        {purchase.payment && (
          <p className="os-hint mt-3">
            Received {purchase.payment.amount} {purchase.token}
            {purchase.payment.confirmations ? ` · ${purchase.payment.confirmations} confirmations` : ''}
            {purchase.payment.tx_hash && <> · <span className="os-mono">{purchase.payment.tx_hash}</span></>}
          </p>
        )}
      </section>

      {purchase.status === 'confirmed' && (
        <div className="os-alert os-alert--success" role="status">
          <CheckCircle2 size={18} aria-hidden />
          <div>
            <p className="os-alert__title">Payment confirmed — {platform.brand} is unlocked</p>
            <p>Your payment was independently verified. The course is part of your account from now on.</p>
            <Link to={platform.path} className="os-btn os-btn--platform os-btn--sm mt-2">
              <ExternalLink size={15} aria-hidden /> Open {platform.brand}
            </Link>
          </div>
        </div>
      )}
      {purchase.status === 'manual_review' && (
        <div className="os-alert os-alert--warning" role="status">
          <Info size={18} aria-hidden />
          <div>
            <p className="os-alert__title">Your payment requires additional review</p>
            <p>Something about it did not match this checkout exactly (the amount, the network or the timing). An
              administrator will review it — please do not pay again.</p>
          </div>
        </div>
      )}
      {purchase.status === 'expired' && (
        <div className="os-alert os-alert--warning" role="status">
          <Clock size={18} aria-hidden />
          <div>
            <p className="os-alert__title">This checkout has expired</p>
            <p>No payment arrived in time. If you did pay, it will be reviewed — do not pay again. Otherwise,{' '}
              <Link className="os-link" to={`/checkout/${product.slug}`}>start a new checkout</Link>.</p>
          </div>
        </div>
      )}
      {['failed', 'cancelled', 'refunded', 'refund_requested', 'refund_pending'].includes(purchase.status) && (
        <div className="os-alert" role="status">
          <Info size={18} aria-hidden />
          <p>{purchase.status_label}{purchase.status_reason ? ` — ${purchase.status_reason}` : ''}</p>
        </div>
      )}

      {open && purchase.receiving_address && (
        <section className="os-paybox" aria-label="Payment instructions">
          <QrCode value={purchase.receiving_address} label={`QR code of the receiving address for ${purchase.network_label}`} />
          <div className="grid gap-4">
            <CopyField id="pay-amount" label={`Amount to send (${purchase.token})`} value={purchase.amount_due} large />
            <p className="os-hint">
              Send <strong>exactly {purchase.amount_due} {purchase.token}</strong>: the last digits (.{digits}) identify your
              payment. If your wallet or exchange takes its fee from the amount, add the fee so that exactly
              {' '}{whole}.{digits} arrives. The network fee is paid by your wallet.
            </p>
            <div className="os-summary__row"><span className="os-summary__label">Token</span>
              <span className="os-summary__value">{purchase.token} (Tether)</span></div>
            <div className="os-summary__row"><span className="os-summary__label">Network</span>
              <span className="os-summary__value" data-testid="pay-network">{purchase.network_label}</span></div>
            <CopyField id="pay-address" label="Receiving address" value={purchase.receiving_address} />
            <p className="os-hint">
              Pay before <Countdown until={purchase.expires_at} /> runs out ({formatDateTime(purchase.expires_at)}).
            </p>
            <div className="os-alert os-alert--warning" role="note">
              <AlertTriangle size={18} aria-hidden />
              <p>
                Send only {purchase.token} on {purchase.network_label}. Another token or network cannot be matched to
                this checkout and may be lost. A payment from another OKX account may arrive as an internal transfer,
                which is checked by hand and takes longer.
              </p>
            </div>
            <p className="os-hint">
              You can close this page: your payment is checked on our side, and you&apos;ll get an email when it is
              confirmed. Your enrollment is activated after the payment is independently verified.
            </p>
          </div>
        </section>
      )}

      {(open || purchase.status === 'manual_review' || purchase.status === 'expired') && (
        <form className="os-summary" onSubmit={claim}>
          <label className="os-label" htmlFor="tx-hash">Already paid? Transaction hash (optional)</label>
          <div className="os-copyfield">
            <input id="tx-hash" className="os-input" value={tx} maxLength={130}
              onChange={(event) => setTx(event.target.value)} placeholder="e.g. 7c1f…" />
            <button type="submit" className="os-btn os-btn--outline os-btn--sm" disabled={tx.trim().length < 10}>Send</button>
          </div>
          <p className="os-hint">It helps us find your payment sooner. It never confirms a payment on its own.</p>
          {purchase.claimed_tx_hash && <p className="os-hint">Received: <span className="os-mono">{purchase.claimed_tx_hash}</span></p>}
          {txMessage && <p className="os-hint">{txMessage}</p>}
        </form>
      )}

      {purchase.status === 'pending' && (
        <button type="button" className="os-btn os-btn--ghost os-btn--sm"
          onClick={async () => {
            if (!window.confirm('Cancel this checkout? Only do this if you have not paid.')) return;
            try {
              setPurchase(await cancelPurchase(product.site, purchase.id));
            } catch (err) {
              setLoadError(err instanceof ApiError ? err.detail : 'Could not cancel.');
            }
          }}>
          Cancel this checkout (I have not paid)
        </button>
      )}
      <p className="os-hint">
        <Link className="os-link" to="/learning">My Learning</Link>
        {' · '}
        <Link className="os-link" to="/profile#purchases">Purchase history</Link>
      </p>
    </Frame>
  );
}
