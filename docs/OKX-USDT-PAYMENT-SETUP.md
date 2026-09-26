# OKX USDT Payment Setup

**Who this is for:** the person deploying OS Academy to a real domain and server, and turning on
real payments for the first time.

This is the step-by-step operator guide. It tells you exactly what to create in OKX, exactly which
settings to put on the server, and exactly how to prove that a customer's USDT reached *your*
account before you let the site take real money.

`README.md` is the reference: it lists every variable and the go-live checklist. This document is
the walkthrough that uses them in order. Where the two overlap, the code is the authority and both
documents are written from it.

---

## Read this first: which OKX thing you are configuring

OKX offers several products, and this is the single most common way to lose money here. The four
things below are **not** interchangeable.

| Thing | What it is | Does OS Academy use it? |
|---|---|---|
| **OKX Exchange account deposit address** | An address belonging to your OKX *exchange* account. Deposits to it appear in your OKX account balance and in the account's deposit history. | **Yes — this is the one.** |
| **OKX Web3 Wallet address** | A self-custody wallet. You hold the keys; OKX does not see it as an account deposit. | **No.** Payments sent here will **never verify**. See the warning below. |
| **OKX API credentials** | Key, secret and passphrase that let software *read* your account. | **Yes — read-only.** |
| **Seed phrase / private key** | Control of the funds themselves. | **Never. The application does not have one and cannot use one.** |

> ### ⚠️ Do not use an OKX Web3 Wallet address
>
> OS Academy confirms a payment by reading your OKX **exchange** account's deposit history
> (`GET /api/v5/asset/deposit-history`), and it refuses to start unless
> `PAYMENT_RECEIVING_ADDRESS` is one of the addresses that same account returns from
> `GET /api/v5/asset/deposit-address`.
>
> A Web3 Wallet address is not an exchange deposit address. If you configure one:
> the startup check fails with *"PAYMENT_RECEIVING_ADDRESS is not one of this OKX account's
> deposit addresses"*, payments stay enabled-off, and any USDT a customer sent would sit in your
> Web3 wallet **without ever granting the course**.
>
> Use **Assets → Deposit → USDT → TRC20** in your OKX exchange account.

Verified in `backend/app/payments/okx.py` and `backend/app/payments/checks.py`.

---

## What the application will and will not hold

**It will hold** (as server environment variables, never in Git):

- a **public** deposit address — this is not a secret in the cryptographic sense, but keep it out of
  the repository so it cannot be changed by a code edit;
- an OKX API key, secret and passphrase with **Read permission only**.

**It will never hold, and never asks for:**

- your seed phrase or recovery phrase
- any private key
- your OKX account password
- your 2FA secret or codes
- an API key with **Trade** or **Withdraw** permission

The server actively refuses a key that can trade or withdraw — it reads the key's own permissions
from `GET /api/v5/account/config` and stops if they are anything other than `read_only`
(`backend/app/payments/checks.py`). **The application cannot move your funds, by construction.**

Never paste any of the forbidden items into `.env`, `.env.production`, the frontend, a Docker
image, a log, an issue, a chat message, or this repository.

---

## Payment Architecture

```
Product (price, in the database)
      ↓
Checkout            server copies the price onto a Purchase
      ↓
Exact amount        server adds a unique identifier: e.g. 300.437 USDT
      ↓
Receiving address   from PAYMENT_RECEIVING_ADDRESS, never from the browser
      ↓
Customer sends USDT on TRC20, from any wallet or exchange they like
      ↓
Blockchain          the transaction settles on TRON
      ↓
Worker              reads YOUR OKX deposit history and matches the exact amount
      ↓
Verified payment    OKX state "successful" + enough confirmations
      ↓
Entitlement         the course or package opens
      ↓
Funds stay in your OKX account
```

The **server** is authoritative for the product, the price, the amount, the token, the network, the
receiving address, the deadline, the verification result and the entitlement. The browser displays
what the server decided and is never believed about any of it. No endpoint accepts a price, an
amount or a payment status from the client; a transaction id a learner types is treated as a hint
for a human, never as proof.

**There is no intermediate wallet.** OS Academy never takes custody of customer funds. Its job is to
create the payment request, display the instructions, watch your account, record what happened and
grant access. The USDT goes straight from the customer to your OKX account.

---

## Step 1 — Prepare the OKX account

1. Sign in to your OKX **exchange** account (the one whose balance you want the money in).
2. Complete identity verification if you have not. OKX restricts deposits per account entity, and
   the go-live check reads whether your account may deposit on the chain you configure.
3. If you are creating a new wallet for other purposes, OKX's own guides are the reference:
   - Create or import an OKX Wallet — <https://www.okx.com/en-us/help/how-do-i-create-import-an-okx-wallet>
   - What is OKX Web3 Wallet — <https://www.okx.com/en-us/help/what-is-okx-web3-wallet>
   - Manage your wallet — <https://www.okx.com/en-gb/help/how-do-i-manage-my-wallet-web>

   Remember: a Web3 Wallet is **not** what this application reads. Step 3 is the address you need.

> **Store your seed phrase offline.** Write it down, keep it somewhere physically safe, and never
> type it into any website, including this one. OS Academy will never ask for it.

---

## Step 2 — Confirm the USDT network

USDT exists on many blockchains. **The customer must send on the exact network the checkout shows,
and that network must be the one your deposit address belongs to.** Sending on the wrong network
can mean the funds are not credited and may be permanently lost.

OS Academy is configured for one network, explicitly, and never switches:

```
Asset:                 USDT
Blockchain:            TRON
Token standard:        TRC-20
OKX chain identifier:  USDT-TRC20      (PAYMENT_TOKEN + "-" + PAYMENT_NETWORK)
Receiving address:     <your OKX exchange USDT TRC20 deposit address>
```

`PAYMENT_TOKEN` defaults to `USDT` and `PAYMENT_NETWORK` to `TRC20`; the application joins them
into OKX's chain name (`settings.payment_chain`). Only deposits whose chain matches exactly are
considered.

Before go-live, confirm in OKX that USDT-TRC20 deposits are open for your account — the startup
check does this for you by reading `canDep` from `GET /api/v5/asset/currencies`, and refuses to
enable payments if deposits are closed.

> **EEA accounts:** the startup check refuses `USDT` on the `eea.okx.com` domain, because OKX
> restricts USDT for its EEA entity. If your account is registered there, you cannot use USDT
> through this configuration.

OKX's token/network compatibility guide:
<https://www.okx.com/en-gb/help/how-to-check-if-tokens-from-a-web3-wallet-are-supported-by-okx>

---

## Step 3 — Get the receiving address

In the OKX **exchange** app or website:

```
OKX  →  Assets  →  Deposit  →  select USDT  →  select network TRC20  →  copy the address
```

Before you use it, check all three:

- [ ] **Asset** is USDT
- [ ] **Network** is TRC20 (TRON)
- [ ] **No memo or tag is required.** This payment system does not send memos. If OKX shows a
      required memo/tag for the address, it cannot be used — the startup check rejects it.

Copy the address somewhere safe for Step 4. You never need to give it to anyone but your own
server, and you never put it in the repository.

> OKX changes its interface from time to time. If the menu path above does not match what you see,
> follow OKX's current deposit instructions for USDT on TRC20 — the requirement is only that the
> address is a deposit address of the same OKX account whose API key you configure.

---

## Step 4 — Create a read-only API key

OS Academy needs to *read* your account to see deposits. It needs nothing else.

1. In OKX, go to **API management** and create a key.
2. Permission: **Read** only. Do **not** tick Trade. Do **not** tick Withdraw.
3. Choose a passphrase — this is the API key's passphrase, not your account password.
4. **Bind the key to your server's public IP address.** In production the application refuses a key
   with no IP binding.
5. Copy the key, secret and passphrase. The secret is shown once.

OKX API reference: <https://www.okx.com/docs-v5/en/>

The application calls exactly four read endpoints, all `GET`:

| Endpoint | Why |
|---|---|
| `/api/v5/account/config` | reads the key's own permissions and IP binding, and refuses anything but read-only |
| `/api/v5/asset/currencies` | confirms the chain is open for deposits and reads OKX's confirmation requirement |
| `/api/v5/asset/deposit-address` | confirms your configured address really belongs to this account |
| `/api/v5/asset/deposit-history` | finds the customer's deposit |

There is no write call anywhere in the payment code.

> **Is the API key optional?** No — not for production. Verification is done by reading OKX's
> deposit history, so a key is required. What is *not* required is any permission beyond Read.
> A withdrawal-enabled key must never be used, and the server will refuse one.

---

## Step 5 — Configure the server

OS Academy reads configuration from **environment variables**. In production these live in the
server's environment file, referenced by the systemd units — `README.md` uses
`/etc/os-academy/os-academy.env`. Keep that file owned by root, mode `600`, and outside the
repository.

### Payment variables

| Variable | Purpose | Example / production value | Secret? |
|---|---|---|---|
| `PAYMENTS_ENABLED` | The master switch. Nothing is shown, created or granted while it is off. | `false` until go-live, then `true` | no |
| `PAYMENT_ENVIRONMENT` | `test` or `production`. Recorded on every purchase; a test-granted enrollment never opens a course in production. | `production` | no |
| `PAYMENT_PROVIDER` | `okx` or `simulated`. `simulated` is refused outside `test`. | `okx` (the default when environment is `production`) | no |
| `PAYMENT_TOKEN` | The only token accepted. | `USDT` | no |
| `PAYMENT_NETWORK` | The only network accepted. | `TRC20` | no |
| `PAYMENT_RECEIVING_ADDRESS` | Your OKX **exchange** USDT TRC20 deposit address. | `<YOUR_USDT_TRC20_DEPOSIT_ADDRESS>` | public value — keep out of Git |
| `PAYMENT_WINDOW_HOURS` | How long a checkout stays payable. | `24` (default) | no |
| `PAYMENT_RESERVATION_HOURS` | How long that checkout's exact amount stays reserved *after* the window, so a late payment is not credited to someone else. | `24` (default) | no |
| `PAYMENT_POLL_INTERVAL_S` | How often the worker asks OKX. | `20` (default) | no |
| `PAYMENT_CONFIRMATIONS_REQUIRED` | Extra confirmations on top of OKX's own figure. `0` means use OKX's `minWdUnlockConfirm` for the chain. A larger number raises the bar; it never lowers it. | `0` (default) | no |
| `PAYMENT_EXPIRY_GRACE_MIN` | How long past the deadline the server waits before calling a checkout expired, so a last-minute deposit is still seen. | `30` (default) | no |

### OKX API variables

| Variable | Purpose | Example | Secret? |
|---|---|---|---|
| `OKX_API_BASE` | The API domain for **your account's entity**. | `https://openapi.okx.com` · `https://us.okx.com` (US, AU) · `https://eea.okx.com` (EEA) | no |
| `OKX_API_KEY` | The read-only key. | — | **yes** |
| `OKX_API_SECRET` | Its secret. | — | **yes** |
| `OKX_API_PASSPHRASE` | The passphrase you chose for the key. | — | **yes** |
| `OKX_TIMEOUT_S` | HTTP timeout for OKX calls. | `15` (default) | no |

### Worker

| Variable | Purpose | Production |
|---|---|---|
| `ALGOPATH_IN_PROCESS_WORKER` | Runs background work inside the web process. Convenient in development. | leave unset/false — run `backend/worker.py` as its own service |

**Payment verification only happens when the worker runs.** If the worker is not running, deposits
are never seen and purchases stay pending.

### Example environment file

Real values go on the server only. Never commit this file.

```bash
# /etc/os-academy/os-academy.env   (root:root, chmod 600)

# --- payments -------------------------------------------------------------
PAYMENTS_ENABLED=false                 # flip to true only after the go-live checklist
PAYMENT_ENVIRONMENT=production
PAYMENT_PROVIDER=okx
PAYMENT_TOKEN=USDT
PAYMENT_NETWORK=TRC20
PAYMENT_RECEIVING_ADDRESS=<YOUR_USDT_TRC20_DEPOSIT_ADDRESS>

# Defaults shown; set them only if you want to change them.
# PAYMENT_WINDOW_HOURS=24
# PAYMENT_RESERVATION_HOURS=24
# PAYMENT_POLL_INTERVAL_S=20
# PAYMENT_CONFIRMATIONS_REQUIRED=0
# PAYMENT_EXPIRY_GRACE_MIN=30

# --- OKX API: READ permission only, bound to this server's IP -------------
OKX_API_BASE=https://openapi.okx.com
OKX_API_KEY=<READ_ONLY_API_KEY>
OKX_API_SECRET=<API_SECRET>
OKX_API_PASSPHRASE=<API_PASSPHRASE>
```

### What the application guarantees about the address and the amount

- The **backend** chooses the receiving address, from configuration. The frontend only displays what
  the backend returned; there is no request field that can change it.
- The **backend** chooses the exact amount: the product's price plus a unique identifier between
  0.001 and 0.999 USDT (for example `300.437`). Two open checkouts never share an amount, and an
  amount stays reserved for the window plus `PAYMENT_RESERVATION_HOURS`.
- A customer cannot declare that they paid. Nothing they submit marks a payment successful.

---

## Step 6 — Verify the configuration before enabling payments

The application will not accept a payment until its own configuration check passes. With the
variables set and the service running, open the administrator payments page and run the check, or
restart the service and read the log.

The check refuses to pass if any of these is true:

- `PAYMENT_RECEIVING_ADDRESS` is empty
- the address was already used by the *other* payment environment
- `PAYMENT_PROVIDER=simulated` outside the `test` environment
- `OKX_API_BASE` is not an OKX API domain
- the account is EEA and the token is USDT
- the API key's permissions are anything other than `read_only`
- the key has no IP binding (production)
- the account does not list `USDT-TRC20`, or deposits on it are closed
- **the configured address is not one of this account's deposit addresses**
- the address requires a memo or tag
- a course price is below OKX's minimum deposit for the network

Only when the check passes may you set `PAYMENTS_ENABLED=true`.

---

## Step 7 — Make one small real payment

Do this **before** announcing the site, and with a **small** amount. Do not test with a large sum.

1. `PAYMENTS_ENABLED=true`; worker running; configuration check passing.
2. Open the site and sign in with an ordinary test account (not an administrator — administrators
   already have every course and cannot check out).
3. Start a checkout for the cheapest course.
4. On the checkout page, check with your own eyes:
   - [ ] the **address** shown matches your OKX deposit address, character for character
   - [ ] the **network** shown is TRC20
   - [ ] the **amount** shown has the odd trailing fraction (e.g. `100.437`), not a round number
5. From a wallet or exchange **you control**, send **exactly** the amount shown, as USDT on TRC20.
6. Keep the transaction hash.
7. Wait. The worker polls every `PAYMENT_POLL_INTERVAL_S` seconds; the payment moves
   `pending → detected → confirming → confirmed` as OKX reports it and confirmations accumulate.
8. Confirm the course opened for that account.
9. Confirm in `/admin/payments` that the purchase is **confirmed** and the deposit is matched once.
10. Poll again (or wait a cycle) and confirm the same deposit does **not** settle a second purchase.

> **Send the exact amount.** The fraction is how the server knows which checkout the deposit belongs
> to. A round `100.000` matches no checkout and goes to manual review.

---

## Step 8 — Prove the money reached your wallet

Check all four, and satisfy yourself that they are the same address:

```
address shown on the checkout page
        =
PAYMENT_RECEIVING_ADDRESS on the server
        =
the deposit address in your OKX account (Assets → Deposit → USDT → TRC20)
        =
the recipient of the on-chain transaction
```

For the last one, look the transaction hash up on a TRON block explorer of your choosing and read
the recipient and the amount. This project does not link to or depend on any particular explorer, so
use one you trust. Then confirm the balance actually arrived in your OKX account — the explorer
proves the chain, your OKX balance proves the credit.

---

## How installments and the Full Technology Courses package are paid

The package is sold as an early enrolment in the whole technology curriculum, paid in instalments.
Nothing about the payment path is different — **each instalment is an ordinary payment**, with its
own exact amount, its own window and the same verification.

| | |
|---|---|
| Package price | $3,000 (the product's price, in the database) |
| Instalments | 10, one per day |
| One instalment | the remaining balance ÷ 10 — $300 for a new customer |
| Upgrade credit | earlier verified course purchases are credited against the $3,000 |
| Access | granted **only** when the whole balance has been verified |

What this means operationally:

- A learner opens a checkout, pays one instalment, and comes back the next day for the next one.
  **Nothing is charged automatically.** The academy cannot take money from anybody — it has no
  withdrawal permission and no keys — so every instalment is a payment the learner sends.
- A part-paid plan grants nothing. Until the final instalment verifies there is no enrollment row
  at all, so no course can open by any route.
- If the learner already bought some technology courses, what they actually paid is credited and
  the instalments are smaller (for example, six courses already paid at $1,800 leaves $1,200, so
  ten instalments of $120). The credit is calculated on the server from verified, non-refunded
  purchases, and each purchase can be credited only once.

In `/admin/payments` and on the learner's account you can see the plan: instalments paid, amount
verified, amount remaining, and the credit that was applied.

> **Course prices are set in the database**, not in this file. Administrators change them in
> `/admin/payments`, and a new price applies to new checkouts only — an existing purchase keeps the
> amount it was made at.

---

## Development, staging and production

| | Development | Production |
|---|---|---|
| `PAYMENT_ENVIRONMENT` | `test` | `production` |
| `PAYMENT_PROVIDER` | `simulated` (default in test) | `okx` |
| Deposits come from | the `test_deposits` table | your real OKX account |
| OKX credentials | none needed | required, read-only |
| Worker | in-process (`ALGOPATH_IN_PROCESS_WORKER`) | its own service |

The separation is enforced, not conventional:

- `simulated` is **refused** unless `PAYMENT_ENVIRONMENT=test`.
- Every purchase, payment and payment-granted enrollment records the environment it was made in,
  and an enrollment granted by a test payment **never opens a course** while the server runs in
  production.
- The configuration check refuses a receiving address that has already been used by the other
  environment, so a development database cannot quietly point at your real address.

Do not remove these guards, and do not put production OKX credentials into a development
environment.

---

## Troubleshooting

### Payment shows pending

The deposit has not been matched yet. Check, in order:

- Is the **worker running**? No worker, no verification.
- Has the transaction actually settled on TRON?
- Enough **confirmations**? The bar is OKX's own figure for the chain, plus
  `PAYMENT_CONFIRMATIONS_REQUIRED`.
- Right **network**? A deposit on any chain but USDT-TRC20 is not a match.
- Right **amount**? It must be the exact amount shown, fraction included.
- Is the checkout **still open**? Past its window plus the grace period it expires.
- Is **OKX reachable**? During an outage the worker backs off and retries; purchases stay pending
  and nothing is marked failed or paid. The health dashboard shows the provider state.

### Payment detected but not verified

Compare the deposit against the checkout: transaction hash, receiving address, token, network,
exact amount, OKX state and confirmation count. Then read the worker log and `/admin/payments` —
if the deposit was classified rather than matched, the review entry says exactly why.

### Funds arrived but the course did not open

- Check the purchase status in `/admin/payments`. Only `confirmed` grants anything.
- **If it is a package instalment, this is expected until the plan is paid off.** A package grants
  nothing until the whole balance is verified.
- Check the worker is running and the deposit is matched to that purchase and not to another.
- Check the payment environment recorded on the purchase matches the server's.

### Customer sent on the wrong network

The application does not treat a wrong-network transaction as a valid payment, and never will
automatically. The deposit will not match, and the purchase stays unpaid. Recovery is a matter
between the customer, their wallet and OKX — whether the funds are recoverable depends on the chain
and OKX's own support, not on this application.

### Customer underpaid

Not accepted. The amount must match a checkout's exact amount. A smaller amount is recorded and
raised for **manual review**, with the shortfall stated. Nothing opens. An administrator decides
what to do and records a written reason.

### Customer overpaid

The same: recorded, raised for manual review, nothing opened automatically. Overpayment is not
treated as payment, and change is not sent automatically — the application cannot send anything.

### Customer sent the round price (e.g. exactly 300.000)

Also manual review. The fraction is the only thing that identifies which checkout a deposit belongs
to, so a round amount matches nothing. The review entry names this case explicitly.

### Payment expired

Past its window plus `PAYMENT_EXPIRY_GRACE_MIN`, a checkout is marked expired. Its exact amount
stays reserved for `PAYMENT_RESERVATION_HOURS` longer, so a **late** payment is still recognised as
belonging to that learner — it goes to manual review rather than being credited to a newer
checkout, and never to a different learner.

### Duplicate or repeated deposit

One deposit settles at most one purchase, and one transaction settles once — enforced by unique
database indexes, not only by code. A deposit seen a hundred times confirms once, enrolls once and
emails once.

### Refunds

Refunds are **manual**: paid by hand from your OKX account, then recorded in `/admin/payments`. The
application holds no keys and cannot send funds.

---

## Security checklist

Before you set `PAYMENTS_ENABLED=true`:

- [ ] Seed phrase never stored in the application, and never typed into any website
- [ ] Private key never stored in the application
- [ ] OKX account password never stored in the application
- [ ] 2FA secret never stored in the application
- [ ] No wallet material of any kind in Git, the frontend, a Docker image or a log
- [ ] OKX API key has **Read permission only** — not Trade, not Withdraw
- [ ] API key bound to the server's public IP address
- [ ] Environment file owned by root, mode `600`, outside the repository
- [ ] HTTPS enabled; port 80 redirects; the app and database listen on localhost only
- [ ] `PAYMENT_TOKEN=USDT` and `PAYMENT_NETWORK=TRC20` set explicitly
- [ ] `PAYMENT_RECEIVING_ADDRESS` is an **OKX exchange deposit address**, memo/tag-free, and yours
- [ ] Configuration check passes
- [ ] Worker running as its own service
- [ ] Server selects the payment amount; the browser cannot influence it
- [ ] Server verifies every deposit against OKX; the browser cannot mark anything paid
- [ ] Duplicate and replayed deposits rejected
- [ ] Expired, late, under- and over-payments go to manual review
- [ ] Entitlement granted only after verified payment
- [ ] PostgreSQL in production, with backups and a tested restore
- [ ] One small real payment completed end to end, and seen in your OKX balance

---

## Production deployment checklist

**Server**

- [ ] Linux server, domain pointed at it, HTTPS with a valid certificate
- [ ] PostgreSQL (not SQLite) with automated backups and a restore you have actually tested
- [ ] Firewall: only 22, 80 and 443 open; application and database bound to 127.0.0.1
- [ ] Clock synchronised — OKX request signing is time-sensitive
- [ ] Environment file in place, mode `600`
- [ ] Web service and **worker service** both running and restarting on failure
- [ ] Logs collected, and checked not to contain secrets

**Payments**

- [ ] All variables from Step 5 set
- [ ] Configuration check passing
- [ ] `PAYMENTS_ENABLED=true` only after everything above
- [ ] One small real payment verified end to end (Step 7) and confirmed in OKX (Step 8)

The full production procedure, including the service units and the restore drill, is in
`README.md` under **Production Go-Live Checklist**.

---

## References

- OKX API documentation — <https://www.okx.com/docs-v5/en/>
- Create or import an OKX Wallet — <https://www.okx.com/en-us/help/how-do-i-create-import-an-okx-wallet>
- What is OKX Web3 Wallet — <https://www.okx.com/en-us/help/what-is-okx-web3-wallet>
- Manage your wallet — <https://www.okx.com/en-gb/help/how-do-i-manage-my-wallet-web>
- Token/network compatibility — <https://www.okx.com/en-gb/help/how-to-check-if-tokens-from-a-web3-wallet-are-supported-by-okx>

OKX changes its interface, its entities and its supported networks from time to time. **Re-check the
current OKX documentation and the live interface before you deploy**, and treat this document's menu
paths as a guide rather than a guarantee. The requirements that will not change are the ones the
application enforces: an exchange deposit address belonging to the account whose read-only API key
you configured, on the token and network you configured, with no memo.
