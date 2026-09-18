# -*- coding: utf-8 -*-
"""USDT payments to the academy's own OKX deposit address.

  amounts.py    the exact amount each checkout asks for, reserved to it alone
  checkout.py   opening and cancelling a checkout
  okx.py        a read-only client for the OKX API (signed requests)
  provider.py   where deposits come from: OKX, or the test environment's simulation
  checks.py     verifying the OKX account before any payment is accepted
  processor.py  matching deposits to checkouts, and every rule a payment must meet
  reconcile.py  checking confirmed purchases against the provider's records
  jobs.py       the background jobs that tie it together

The application holds no private key, seed phrase, OKX password or withdrawal
permission, and cannot move funds: it reads deposits, nothing more.
"""
