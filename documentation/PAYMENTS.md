# Courses and payments

How OS Academy sells its courses, how a USDT payment is verified before a course opens, and what must
be configured and checked before real payments are switched on.

**Payments are off by default** (`PAYMENTS_ENABLED=false`). While off, no payment instructions are
shown, no checkout is created, and nothing is granted from a payment. Keep them off until every item
in [Before enabling payments](#before-enabling-payments) is done and verified.

---

## The products

A course is one whole OS Academy site. Four products, each **300 USD**, stored in the `products`
table (not in code — an administrator can change a price, withdraw a product or add one from the
payments console):

| Product | Opens |
|---|---|
| AIGoPath — Programming, AI & Cybersecurity | the whole of `/programming`, including the Exam Hall |
| TurkishPath — Turkish | the whole of `/turkish`, including the graded examinations |
| EnglishPath — English | the whole of `/english`, including the graded examinations |
| KurdishPath — Sorani Kurdish | the whole of `/kurdish`, including the graded examinations |

Access is an **enrollment** (`course_enrollments`): `purchase` (a verified payment) or `admin_granted`.
Every learner account that existed before the commercial system was given an `admin_granted`
enrollment by migration 0004, with an audit record and a ledger entry each — nobody lost access.
Accounts an administrator creates (console, `manage.py`, seeder) still open their site, recorded the
same way. Accounts learners create themselves open nothing until the course is bought.

The server enforces access everywhere content leaves it: the page guard (the site's pages, its code
chunks under `/assets/<site>/`, its data files), the language examinations' API, and the Exam Hall's
API. Hiding buttons in the browser is only a courtesy.

## How a payment works

```
learner ── signs up on the site, verifies the email address
        └─ Checkout: server fixes price 300 USD, network USDT-TRC20, the academy's address,
           and an exact amount: 300 + a unique identifier under $1, e.g. 300.437 USDT
learner's wallet ── 300.437 USDT on TRON ──▶ the academy's OKX deposit address
OKX ── credits the academy's account
worker (every ~20 s) ── reads OKX deposit history with a READ-ONLY API key
        └─ checks every rule below ──▶ purchase CONFIRMED ──▶ enrollment ACTIVE ──▶ email
```

No payment gateway sits in between and the application never holds funds: they go straight from the
learner's wallet to the academy's own OKX account. The application holds no private key, no seed
phrase, no OKX password or 2FA, and no key that can trade, transfer or withdraw.

### Why an exact amount

Everyone pays the same address, and OKX's deposit records do not name the sender of an on-chain
deposit, so the amount is what ties a deposit to a checkout. Each checkout gets its own amount, chosen
by the server: the price plus 0.001 to 0.999. The amount is reserved to that checkout for its 24-hour
window **and 24 hours more**, so a late payment is never credited to a newer checkout that happens to
reuse it. With 999 identifiers per price, that is about 999 checkouts per 48 hours per price; beyond
that, checkout answers "busy" rather than ever reusing an amount early.

The amount is a correlation, not proof. A deposit opens a course **automatically only when all of
these hold**, as reported by OKX:

| Rule | |
|---|---|
| token | USDT |
| network | the configured chain (`USDT-TRC20`) |
| destination | `PAYMENT_RECEIVING_ADDRESS` |
| source | an on-chain deposit (not an internal OKX transfer) |
| amount | exactly one checkout's amount |
| arrival | inside that checkout's payment window |
| purchase | still payable (pending / detected / confirming) |
| transaction | not already used to settle any purchase |
| OKX state | `2` — "deposit successful" (credited and withdrawable) |
| confirmations | at least OKX's `minWdUnlockConfirm` for the chain, or `PAYMENT_CONFIRMATIONS_REQUIRED` if higher |

Anything else goes to the **review queue** and opens nothing by itself: exactly 300.000, too little,
too much, a late payment, the wrong network, token or address, an internal OKX transfer, a second
payment for a paid checkout, a reused transaction, a deposit OKX is holding. The deposit is always
recorded; nothing is silently rejected.

### Idempotency

The same deposit is seen on every poll, and several workers may run at once. One deposit is one
`payments` row (unique per OKX deposit id); attaching it to a purchase and confirming the purchase are
conditional updates; partial unique indexes forbid one payment settling two purchases, a purchase
being settled twice and a transaction settling more than one purchase; the enrollment is unique per
learner and product; reviews and emails are deduplicated. The payment load test
(`scripts/load/payment-load-test.py`) races six workers over 100 deposits and checks all of it.

### States

Purchase: `pending` → `detected` → `confirming` → `confirmed`; or `manual_review`, `failed`,
`expired`, `cancelled`; refunds `refund_requested` → `refund_pending` → `refunded` (recorded by an
administrator; the refund itself is paid by hand).

**Outages.** If OKX cannot be reached, the poll fails and says so on the dashboard; it backs off
(up to 5 minutes) and retries. Nothing is marked failed and nothing is marked paid. A checkout is only
called expired once OKX has answered after its deadline, so an outage never expires a checkout whose
payment arrived in time. After 15 minutes without OKX a `provider_issue` review is opened.

**The learner can close the page.** Verification runs in the worker, not in the browser; the
purchase page shows the state the server holds whenever it is opened again.

## Fees

| | |
|---|---|
| Course price | 300 USD |
| Payment amount | 300 USD + the identifier (under $1), shown before paying |
| Network fee | paid by the learner's wallet, on top — never deducted from the price |
| Processor fee | none (no third party) |
| OKX deposit fee | check your account's fee schedule |
| Net received | what OKX credits — shown in the console separately from gross sales |

If a learner's exchange takes its withdrawal fee out of the amount, less than the exact amount
arrives and the payment goes to review (the page tells the learner to add the fee).

## Administrators

`/admin/payments` (administrators only, enforced by the server):

- **Overview** — whether payments are on, the configuration and OKX check, background services,
  purchases by state, gross confirmed sales, settlement for those sales, everything received at the
  address, amounts in review, refunds, and sales by course. Sales and settlement are shown separately
  on purpose.
- **Review queue** — confirm a recorded payment against a checkout, reject it, or dismiss a notice.
  Every decision needs a written reason.
- **Purchases / Payments** — filters by date, course, site, status, payment method, transaction;
  a purchase's full history.
- **Enrollments** — grant a course without payment (reason required), or revoke one.
- **Products** — prices and availability (a new price applies to new checkouts only).
- **Ledger** — `commerce_events`, append-only: database triggers refuse UPDATE, DELETE and TRUNCATE.

Every administrative change is recorded twice: in the ledger (administrator, time, previous state,
new state, reason) and in the audit log.

## Configuration

| Variable | Default | |
|---|---|---|
| `PAYMENTS_ENABLED` | `false` | the switch |
| `PAYMENT_ENVIRONMENT` | `test` | `test` or `production`; see below |
| `PAYMENT_PROVIDER` | `okx` in production, else `simulated` | `simulated` is refused in production |
| `PAYMENT_TOKEN` | `USDT` | |
| `PAYMENT_NETWORK` | `TRC20` | one network, explicitly; never replaced by another |
| `PAYMENT_RECEIVING_ADDRESS` | — | your OKX USDT-TRC20 deposit address (public) |
| `PAYMENT_WINDOW_HOURS` | `24` | |
| `PAYMENT_RESERVATION_HOURS` | `24` | extra time an amount stays reserved |
| `PAYMENT_POLL_INTERVAL_S` | `20` | OKX allows 6 requests per second on deposit history |
| `PAYMENT_CONFIRMATIONS_REQUIRED` | `0` | 0 = OKX's figure for the chain; higher raises it |
| `OKX_API_BASE` | `https://openapi.okx.com` | `us.okx.com` (US/AU), `eea.okx.com` (EEA) |
| `OKX_API_KEY`, `OKX_API_SECRET`, `OKX_API_PASSPHRASE` | — | a READ-ONLY key; server secret store only |
| `ALGOPATH_PUBLIC_URL` | — | `https://…`, for links in emails |
| `ALGOPATH_SMTP_*`, `ALGOPATH_EMAIL_FROM` | — | email; see `backend/.env.example` |

**Test and production are separate.** Every purchase, payment and payment-granted enrollment carries
its environment; an enrollment from a TEST payment never opens a course on a server taking production
payments. The OKX check refuses an address that the other environment has already used. Tests use a
simulated provider and deliberately invalid addresses — never a real address or transaction. Use a
separate database for a staging server.

## Before enabling payments

Do these in order. If any cannot be completed or verified, **leave `PAYMENTS_ENABLED=false`**.

1. **Your OKX account's region.** Which OKX entity is the account with? Global (`openapi.okx.com`),
   US/AU (`us.okx.com`), EEA (`eea.okx.com`), OKX TR, or another.
   - EEA: OKX states that USDT deposits by EEA users arrive **frozen** (MiCA). USDT cannot be accepted;
     the check refuses it.
   - OKX TR: its API domain is not in OKX's global API documentation — confirm with OKX TR first.
2. **The API endpoint** for that region → `OKX_API_BASE`.
3. **USDT deposits are available** to the account (identity verification level; OKX limits deposits
   for lower levels).
4. **USDT-TRC20 is available** for deposit on this account. In the OKX app: Assets → Deposit → USDT →
   check TRC20 is listed. The server checks it too (`GET /api/v5/asset/currencies`, `canDep`).
5. **The receiving address**: copy the account's USDT-TRC20 deposit address (no memo/tag) into
   `PAYMENT_RECEIVING_ADDRESS`. The server checks it is one of the account's own deposit addresses.
6. **A read-only API key**: in OKX, create an API key with **Read** permission only (no Trade, no
   Withdraw), bound to the server's IP address. Put key, secret and passphrase in the server's secret
   store — never in the repository, never in the browser, never in an email or chat. The server
   refuses a key with trade or withdraw permission, or (in production) without an IP binding.
7. **Account and payment terms**: confirm OKX's terms allow receiving customer payments into this
   account (personal vs. business/institutional account).
8. **Local legal, tax and business requirements** for selling courses for cryptocurrency, invoicing,
   consumer refund rights.
9. **Policies**: write and approve the final Terms of Service, Privacy Policy and Refund Policy and
   replace the draft pages at `/terms`, `/privacy`, `/refunds` (they are marked "Draft — not the final
   policy" and are not legal text).
10. **Email**: configure SMTP (`ALGOPATH_SMTP_HOST`, `ALGOPATH_EMAIL_FROM`, credentials) and
    `ALGOPATH_PUBLIC_URL`; send yourself a password reset to test it.
11. **Production environment**: HTTPS, PostgreSQL, `manage.py migrate`, the worker running as its
    own service (`backend/worker.py`), backups (documentation/DEPLOYMENT.md).
12. **Run the checks** on the server, with `PAYMENTS_ENABLED=false` and
    `PAYMENT_ENVIRONMENT=production`:
    - `python backend/manage.py payments-check` must print PASSED;
    - `python backend/manage.py email-check --send-to <your address>` must print PASSED, and the
      message must arrive;
    - `python backend/manage.py go-live-check` must pass every gate except "Real controlled purchase
      confirmed" (PENDING). It then says so and exits with code 3. Any FAIL means stop here.
13. **The controlled purchase.** There is no staff-only or test checkout in production, on purpose,
    so this is done with payments switched on, before the courses are announced:
    1. set `PAYMENTS_ENABLED=true` and restart the server and the worker;
    2. with a staff learner account, buy one course at its real price and pay exactly the amount
       shown, on TRC20, to the address shown;
    3. confirm it end to end: checkout → deposit detected → confirmed → the course opens → the
       confirmation email arrives, and the deposit in the OKX app shows the same amount, network,
       address and transaction id;
    4. `go-live-check` must now pass every gate (exit 0).

    If any step fails, set `PAYMENTS_ENABLED=false` again at once and find out why before trying
    again. Record the refund by hand afterwards if you want the money back. Do not create a cheap
    "test" product for this: a product opens its whole site, at whatever price it has.

Then complete the manual items `go-live-check` lists, and announce the courses. The worker
re-checks the OKX configuration every hour; if a check fails, checkout closes again on its own.

## What the application stores — and never stores

| Stored | Where |
|---|---|
| OKX API key, secret, passphrase (read-only key) | the server's environment / secret store only |
| receiving address (public) | the environment, and copied onto each purchase |
| SMTP password | the server's environment only |
| deposits as OKX reports them (amount, chain, address, transaction, state, confirmations) | `payments` |
| one-time email links | `account_tokens`, as SHA-256 hashes only |

**Never stored anywhere in the application:** private keys, seed or recovery phrases, the OKX
password, 2FA secrets, and any API key with trade, transfer or withdraw permission. The application
cannot move funds; refunds are paid by hand.
