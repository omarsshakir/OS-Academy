import { FACTS, type LegalDocument } from '../types';

/**
 * Privacy Policy — written from the database schema and the routers, not from
 * a template.
 *
 * Every category listed under "Information we collect" corresponds to columns
 * that exist (backend/app/models.py); every recipient under "Who else sees it"
 * corresponds to a call the software actually makes. Nothing is listed because
 * websites usually list it: there is no analytics section because there is no
 * analytics, and no advertising section because nothing here advertises.
 */
export const privacy: LegalDocument = {
  slug: 'privacy',
  title: 'Privacy Policy',
  shortTitle: 'Privacy Policy',
  description: 'What information OS Academy collects, why it collects it, and how it is protected.',
  intro:
    'This policy describes the information OS Academy holds about you and what it does with it. It is '
    + 'written from what the software actually records — every category below exists because the '
    + 'application stores it, and nothing is listed merely because websites often list it. OS Academy '
    + 'does not run advertising, does not use tracking or profiling services, and does not sell '
    + 'personal information.',
  sections: [
    {
      id: 'collect',
      heading: '1. Information we collect',
      blocks: [
        { kind: 'facts', lead: 'Your account', rows: [
          ['Name', 'The name you give when you register, used to address you in the interface and in email.'],
          ['Email address', 'Your sign-in identity, and how we reach you about your account.'],
          ['Password', 'Stored only as a cryptographic hash. The password itself is never written down — see section 3.'],
          ['Account status', 'Whether the account is active, whether the email address has been confirmed, '
            + 'whether a password change is required, and whether the account was created by you or by an administrator.'],
          ['Consent record', 'The date and time you accepted these policies at sign-up.'],
          ['Sign-in record', 'When the account was created, when it last signed in, recent failed sign-in '
            + 'attempts, and whether it is temporarily locked after too many of them.'],
        ] },
        { kind: 'facts', lead: 'Your learning', rows: [
          ['Course enrolments', 'Which courses your account holds, how it came to hold them — a purchase or '
            + 'an administrator’s grant — and whether each is active or has been withdrawn.'],
          ['Progress', 'What you have completed in each course, saved against your account so it follows you '
            + 'between devices. It is the same record your browser keeps locally.'],
          ['Examination results', 'Each attempt: the course and level, the questions drawn, the answers given, '
            + 'the mark, the percentage, whether it passed, and when it started and finished.'],
        ] },
        { kind: 'facts', lead: 'Your purchases', rows: [
          ['Purchase record', 'The course bought, the price, the exact amount due, the status of the purchase, '
            + 'and the name and email address of the account that made it.'],
          ['Payment record', 'The transaction reference and, where the network provides it, the blockchain '
            + 'transaction identifier; the token, the network, the amount, the receiving address, the number '
            + 'of confirmations and the times involved.'],
          ['Review record', 'Where a payment could not be matched automatically, a record of why, so an '
            + 'administrator can resolve it.'],
        ] },
        { kind: 'facts', lead: 'Security and administration', rows: [
          ['Administrative actions', 'Who did what to which account, when, and from which IP address: granting '
            + 'or withdrawing a course, resetting progress, deactivating an account. This is how an '
            + 'administrative decision can later be checked.'],
          ['Sessions', 'A record of the sign-in sessions your account currently has, so they can be ended. '
            + 'Only a hash of each session token is stored, never the token itself.'],
          ['Email links', 'For a verification or password-reset link: a hash of the link, the address it was '
            + 'sent to, when it was issued, when it expires and whether it has been used.'],
          ['Queued email', 'Messages the academy has sent you — the address, the subject and the text — while '
            + 'they are queued and for a period afterwards, so a message that failed can be retried and '
            + 'diagnosed.'],
        ] },
        { kind: 'text', text:
          'Your IP address is recorded with administrative actions and is used transiently to apply rate '
          + 'limits to sign-in, sign-up and password-reset requests. It is not used to build a profile of you, '
          + 'and browsing the courses is not logged against your account.' },
        { kind: 'note', title: 'What we do not collect', text:
          'OS Academy does not ask for or store your date of birth, your postal address, your telephone '
          + 'number, your government identifiers, your bank details or your payment-card details. It does not '
          + 'run analytics, advertising or tracking services, and it sets no cookie for any of those purposes.' },
      ],
    },
    {
      id: 'use',
      heading: '2. How we use it',
      blocks: [
        { kind: 'list', items: [
          'To create your account and let you sign in to it.',
          'To confirm that an email address belongs to you, and to let you recover your account if you forget '
            + 'your password.',
          'To decide what you may open: the server checks your enrolments on every request for course material.',
          'To save your progress and return it to you on your next device.',
          'To run examinations — drawing a paper, recording answers, marking it and keeping the result.',
          'To take payment, to match a payment to the purchase it belongs to, and to activate the enrolment it '
            + 'paid for.',
          'To answer you when you write to us about your account.',
          'To keep the academy secure: rate limits, account lockout after repeated failed sign-ins, and a '
            + 'record of administrative actions that can be reviewed.',
          'To detect and investigate fraudulent payment and abuse of the service.',
          'To understand which parts of a course learners complete, so the material can be improved. This uses '
            + 'the progress already saved for your own benefit; no separate tracking is added for it.',
        ] },
        { kind: 'text', text:
          'We do not use your information to advertise to you, and we do not make decisions about you by '
          + 'automated means beyond the mechanical ones described here — marking an examination against its '
          + 'answer key, matching a payment to its amount, and locking an account after repeated failed '
          + 'sign-ins. Each of those can be reviewed by a person.' },
      ],
    },
    {
      id: 'passwords',
      heading: '3. Your password',
      blocks: [
        { kind: 'text', text:
          'Your password is never stored. What is stored is an Argon2id hash of it: a value computed from the '
          + 'password that cannot be turned back into it. When you sign in, the password you type is put '
          + 'through the same computation and the results are compared.' },
        { kind: 'list', lead: 'This has consequences worth stating plainly:', items: [
          'Nobody at OS Academy can tell you what your password is, because nobody has it. Administrators see '
            + 'no password field — not the current one, not a previous one.',
          'A password can only be replaced, not recovered. That is what the reset link does.',
          'If the database were ever copied, the passwords in it would not be usable as passwords.',
          'Changing your password ends the other sessions signed in to your account.',
        ] },
        { kind: 'text', text:
          'Password-reset and email-verification links are treated the same way: only a hash of the link is '
          + `stored, each works once, and a reset link expires after ${FACTS.resetMinutes} minutes `
          + `(a verification link after ${FACTS.verifyHours} hours).` },
      ],
    },
    {
      id: 'payments',
      heading: '4. Payment information',
      blocks: [
        { kind: 'text', text:
          'OS Academy is paid in cryptocurrency, not by card. It does not ask for, receive or store card '
          + 'numbers, bank account details or any other banking credential, and there is no card processor '
          + 'involved in a purchase.' },
        { kind: 'list', lead: 'What a purchase records is:', items: [
          'The course, the price, and the exact amount to send — the price plus a small identifier below one '
            + 'unit, which is what lets an incoming payment be recognised as yours.',
          'The name and email address of the account that made the purchase.',
          'The status of the purchase, and the times at which it changed.',
        ] },
        { kind: 'list', lead: 'What a payment records is what the academy can see of a transaction that arrived:', items: [
          `The token (${FACTS.paymentToken}), the network (${FACTS.paymentNetwork}), the amount, and the `
            + 'receiving address it was sent to.',
          'The transaction reference, and the blockchain transaction identifier where one is available.',
          'The number of confirmations, and the times the academy first saw it and considered it final.',
          'Where a transfer was made inside the exchange rather than on the blockchain, the masked sender '
            + 'reference the exchange reports — it is the exchange that masks it, and the academy stores what '
            + 'it is given.',
        ] },
        { kind: 'note', title: 'A public ledger is public', text:
          'A blockchain transaction is visible to anyone, permanently, and OS Academy cannot change or remove '
          + 'it. What it reveals — the addresses involved, the amount and the time — is a property of the '
          + 'network you chose to pay on, not something the academy publishes. Your name and email address are '
          + 'never put on the blockchain.' },
      ],
    },
    {
      id: 'verification',
      heading: '5. How a payment is verified',
      blocks: [
        { kind: 'text', text:
          'Verification happens on the server, and only on the server. The academy holds a read-only '
          + 'credential for the exchange account that receives payments, and uses it to ask that account what '
          + 'deposits have arrived. It matches an arriving deposit to a purchase by the exact amount, and '
          + 'activates the enrolment. Your browser is never trusted to say that a payment was made.' },
        { kind: 'text', text:
          'No personal information about you is sent to the exchange in order to verify a payment. The academy '
          + 'reads its own deposit records; it does not tell the exchange who a deposit belongs to.' },
        { kind: 'text', text:
          'The credentials and addresses involved in this are operational secrets. They are held on the server '
          + 'and are not published here, and no part of them is ever sent to a browser.' },
      ],
    },
    {
      id: 'sharing',
      heading: '6. Who else sees your information',
      blocks: [
        { kind: 'text', text:
          'OS Academy does not sell personal information and does not share it for anyone else’s marketing. '
          + 'It is shared only where providing the service requires it:' },
        { kind: 'facts', rows: [
          ['The hosting provider', 'Runs the servers and the database on which the academy operates.'],
          ['The email provider', 'Delivers the messages the academy sends you. It receives your email address '
            + 'and the contents of that message — a verification link, a password-reset link, a notice that a '
            + 'course has opened.'],
          ['The cryptocurrency exchange', 'Receives payments on the academy’s behalf and reports the '
            + 'deposits that arrive. The academy reads its own deposit records from it; it sends the exchange '
            + 'no information about you.'],
          ['Cloudflare', 'Runs the AI tutor on the technology lesson pages, and the speech service used by the '
            + 'Kurdish course. What reaches them is described in section 7.'],
          ['Google Fonts', 'Serves the typefaces the academy is set in. Your browser fetches the font files '
            + 'directly, so that service sees your IP address and the address of the page you are on. It is '
            + 'sent nothing else about you, and it sets no cookie.'],
          ['A software distribution network', 'Serves the Python engine that runs inside your browser for the '
            + 'debugging exercises and the Exam Hall. It sees your IP address when the engine is downloaded. '
            + 'The code you write runs on your own device and is not sent to it or to us.'],
        ] },
        { kind: 'text', text:
          'Any file your browser fetches from another service necessarily reveals your IP address to it — '
          + 'that is how a request works, not a choice the academy makes on your behalf. The two entries above '
          + 'are listed for that reason: they receive no information about you beyond what any such request '
          + 'carries, and neither is used to identify or follow you.' },
        { kind: 'text', text:
          'Information may also be disclosed where the law requires it, or where it is necessary to establish '
          + 'or defend a legal claim, or to prevent fraud or a threat to someone’s safety. If OS Academy '
          + 'were ever transferred to another operator, accounts and their information would transfer with it, '
          + 'and you would be told before that happened.' },
      ],
    },
    {
      id: 'tutor',
      heading: '7. The AI tutor and the speech service',
      blocks: [
        { kind: 'text', text:
          'The AI tutor on the technology lesson pages answers questions about the lesson you are on. When you '
          + 'send it a message, your browser sends that message, the earlier messages in the same conversation '
          + 'and the code of the current lesson to a Cloudflare Worker, which passes them to a language model '
          + 'running on Cloudflare’s infrastructure and returns the answer.' },
        { kind: 'list', lead: 'What this means for you:', items: [
          'Your name, your email address and your account identity are not sent with the question. The request '
            + 'carries no session and no cookie.',
          'The conversation is not saved to your account. It lives in the page, and closing it ends it.',
          'Anything you type into the tutor does leave the academy, so do not put personal information, '
            + 'credentials or anything confidential into it.',
        ] },
        { kind: 'text', text:
          'The Kurdish course can read text aloud. When it does, the text to be spoken is sent through a '
          + 'Cloudflare Worker to the speech service that produces the audio; no account information goes with '
          + 'it. If the service is unavailable, the course falls back to the speech built into your browser, '
          + 'and nothing leaves your device at all.' },
      ],
    },
    {
      id: 'retention',
      heading: '8. How long it is kept',
      blocks: [
        { kind: 'text', text:
          'Your account and the information attached to it are kept while the account exists, because that is '
          + 'what makes your courses, your progress and your results available to you. Some records have a '
          + 'lifetime fixed by the software:' },
        { kind: 'facts', rows: [
          ['Sign-in sessions', `A session expires after ${FACTS.refreshDays} days, and sooner if you sign out `
            + 'or change your password.'],
          ['Password-reset links', `${FACTS.resetMinutes} minutes, and one use.`],
          ['Email-verification links', `${FACTS.verifyHours} hours, and one use.`],
          ['Account lockout', `Cleared ${FACTS.lockoutMinutes} minutes after it is applied, or on a successful `
            + 'sign-in.'],
        ] },
        { kind: 'text', text:
          'When an account is deleted, what belongs to it is deleted with it: its progress, its examination '
          + 'attempts and answers, its sessions and its pending links. Two things deliberately survive. '
          + 'Purchase and payment records are kept as financial records of a transaction that happened. '
          + 'Administrative records are kept so that an action taken on an account remains reviewable after the '
          + 'account is gone — which is the only thing that makes such a record worth having.' },
        { kind: 'note', title: 'Records that outlive an account', text:
          'Purchase and payment records are kept for as long as the accounting and tax law that applies to '
          + 'OS Academy requires financial records to be kept, and no longer than that. Administrative '
          + 'records are kept for as long as an action taken on an account could still need to be reviewed. '
          + 'Neither is kept indefinitely, and neither is used for any purpose beyond the one it was created '
          + 'for. If you want to know what is still held about you after closing an account, ask and we will '
          + 'tell you.' },
      ],
    },
    {
      id: 'security',
      heading: '9. How it is protected',
      blocks: [
        { kind: 'list', items: [
          'Traffic between your browser and the academy is encrypted in transit.',
          'Passwords are hashed with Argon2id, and session tokens and email links are stored only as hashes.',
          'The session cookie cannot be read by JavaScript, and is sent only over an encrypted connection.',
          'Course material is served only to an account enrolled in that course; the check is made by the '
            + 'server on every request, including for lesson files.',
          'Administrative functions are refused to anyone who is not an administrator, and every '
            + 'administrative action is recorded.',
          'Repeated failed sign-ins lock an account temporarily, and sign-in, sign-up and password-reset '
            + 'requests are rate limited.',
          'Access to the servers and the database is restricted to the people who operate the academy.',
        ] },
        { kind: 'text', text:
          'No service can promise that it will never be breached. If a breach affected your information, we '
          + 'would tell the account holders concerned, describe what happened and what to do about it, and '
          + 'notify the authorities the law requires us to notify.' },
      ],
    },
    {
      id: 'rights',
      heading: '10. Your choices and your rights',
      blocks: [
        { kind: 'list', lead: 'You can do these yourself, from your account:', items: [
          'See what we hold about you: your profile, your enrolments, your purchase history and your progress '
            + 'are all shown in the application.',
          'Change your password, in Settings.',
          'Reset your progress in one course without touching the others, in Settings. This clears it from the '
            + 'browser and from your account, and it cannot be undone.',
          'Sign out, which ends that session.',
        ] },
        { kind: 'text', text:
          'For anything else — correcting your name or email address, closing your account, or asking for a '
          + 'copy of what we hold \u2014 write to {{contactEmail|us}} from the address your account is '
          + 'registered to. '
          + 'These requests are handled by an administrator rather than by a self-service tool, and we will '
          + 'answer without undue delay.' },
        { kind: 'text', text:
          'Depending on where you live, you may have rights over your personal information under local law, '
          + 'including rights of access, correction, deletion, restriction, objection and portability, and a '
          + 'right to complain to a supervisory authority. OS Academy does not claim to have determined which '
          + 'regime applies to it; the four requests above are honoured for every learner regardless.' },
      ],
    },
    {
      id: 'children',
      heading: '11. Children',
      blocks: [
        { kind: 'text', text:
          'OS Academy is intended for adults and for older learners studying independently. It is not designed '
          + 'for young children, it does not market to them, and it does not knowingly create accounts for '
          + 'them.' },
        { kind: 'text', text:
          'A learner below the age at which they can agree to these terms on their own should have a parent or '
          + 'guardian hold the account and agree on their behalf. If you believe a child has an account here '
          + 'without that agreement, write to {{contactEmail|us}} and we will look into it and remove the '
          + 'account '
          + 'if appropriate.' },
      ],
    },
    {
      id: 'changes',
      heading: '12. Changes to this policy',
      blocks: [
        { kind: 'text', text:
          'This policy may be updated as the academy changes. Each version carries the version number and the '
          + 'effective date shown on this page. If a change materially affects how your information is used, '
          + 'account holders will be told by email or in the application before it takes effect.' },
      ],
    },
    {
      id: 'contact',
      heading: '13. Contact',
      blocks: [
        { kind: 'text', text:
          'The information described here is held by {{legalEntity|OS Academy}}, which is responsible for '
          + 'it. Questions about this policy, and requests about your own information, can be sent to '
          + '{{contactEmail|us}}.' },
      ],
    },
  ],
};
