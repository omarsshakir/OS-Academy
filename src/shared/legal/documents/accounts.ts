import { FACTS, type LegalDocument } from '../types';

/**
 * Account & Security Policy.
 *
 * Deliberately short. It covers who is responsible for what, and it states one
 * thing loudly because learners are so often told the opposite by other
 * services: nobody here can read your password. That is a consequence of
 * Argon2id hashing, not a promise about staff conduct, which is why it can be
 * stated without qualification.
 */
export const accounts: LegalDocument = {
  slug: 'accounts',
  title: 'Account & Security Policy',
  shortTitle: 'Account & Security',
  description: 'Your responsibilities, ours, and how accounts and sessions are protected.',
  intro:
    'This policy sets out how OS Academy accounts are protected, what we ask of you, and what '
    + 'administrators can and cannot do. It is short on purpose: the security of your account rests on a '
    + 'few things, and they are worth stating clearly rather than burying.',
  sections: [
    {
      id: 'ownership',
      heading: '1. Your account is yours',
      blocks: [
        { kind: 'text', text:
          'One OS Academy account belongs to one person and holds everything that person does here: the '
          + 'courses they are enrolled in, their progress and their examination results. You are responsible '
          + 'for what is done under your account.' },
        { kind: 'text', text:
          'Keep the email address on the account current. It is how you sign in, how we reach you about your '
          + 'account, and the only way you can recover access if you forget your password.' },
        { kind: 'text', text:
          'Do not share your credentials. Course material is licensed to you personally, and an account whose '
          + 'password is passed around is an account whose owner can no longer say what happened under it.' },
      ],
    },
    {
      id: 'passwords',
      heading: '2. Passwords',
      blocks: [
        { kind: 'note', title: 'Nobody at OS Academy can see your password', text:
          'Your password is never stored. What is stored is an Argon2id hash — a value computed from the '
          + 'password that cannot be turned back into it. Administrators have no way to read a password, '
          + 'current or past, and no screen in the academy shows one. If anyone ever tells you your password, '
          + 'or asks you for it, they are not OS Academy.' },
        { kind: 'list', lead: 'What we ask of you:', items: [
          'At least 12 characters. Length is what resists cracking, so it is the requirement that matters; a '
            + 'long passphrase is better than a short complicated one.',
          'A password you do not use on any other service. Most account takeovers begin with a password '
            + 'reused from somewhere that was breached.',
          'Change it if you have any reason to think someone else knows it.',
        ] },
        { kind: 'text', text:
          'Changing your password signs out the other sessions on your account, so someone who had access '
          + 'loses it immediately.' },
      ],
    },
    {
      id: 'recovery',
      heading: '3. Resetting a forgotten password',
      blocks: [
        { kind: 'text', text:
          'Because nobody can read your password, nobody can tell it to you. A forgotten password is replaced, '
          + 'not recovered.' },
        { kind: 'list', items: [
          'Ask for a reset from the sign-in page, and we email a single-use link to the address on the account.',
          `The link is valid for ${FACTS.resetMinutes} minutes and works once. Following it, or letting it `
            + 'expire, makes it useless to anyone who sees it later.',
          'Only a hash of the link is stored, so a copy of the database does not yield a working reset link.',
          'The page will not tell you whether an address has an account. That is deliberate: it stops the '
            + 'reset form being used to find out who has an account here.',
          'Setting a new password ends every other session on the account.',
        ] },
        { kind: 'text', text:
          'If a reset link arrives that you did not ask for, you do not need to do anything — unused links '
          + 'expire by themselves. If it keeps happening, tell us.' },
      ],
    },
    {
      id: 'sessions',
      heading: '4. Sessions and signing in',
      blocks: [
        { kind: 'facts', rows: [
          ['Staying signed in', `A sign-in cookie keeps your account signed in for up to ${FACTS.refreshDays} `
            + 'days. It cannot be read by JavaScript, and in production it is sent only over an encrypted '
            + 'connection.'],
          ['Session lifetime', `The working credential behind each request lasts ${FACTS.accessMinutes} `
            + 'minutes and is renewed quietly while you are using the academy.'],
          ['Signing out', 'Ends that session immediately, on the server as well as in the browser.'],
          ['Repeated failures', `After ${FACTS.maxFailedLogins} wrong passwords an account is locked for `
            + `${FACTS.lockoutMinutes} minutes. This protects the account from guessing; waiting it out costs `
            + 'the real owner a few minutes.'],
        ] },
        { kind: 'text', text:
          'Sign-in, sign-up and password-reset requests are rate limited, and sign-in is refused to a request '
          + 'that did not come from the academy’s own pages. Use a device you trust, and sign out when you '
          + 'finish on a shared one.' },
      ],
    },
    {
      id: 'administrators',
      heading: '5. What administrators can and cannot do',
      blocks: [
        { kind: 'text', text:
          'OS Academy has two kinds of account: learners and administrators. There is no third, higher role, '
          + 'and administrative functions are refused by the server to anyone who is not an administrator.' },
        { kind: 'list', lead: 'An administrator can:', items: [
          'Create an account, and give it a one-time password that the new holder must change at first '
            + 'sign-in.',
          'Grant a course to an account, withdraw it, and restore it — each with a recorded reason.',
          'Deactivate an account so it cannot sign in, and reactivate it.',
          'Set a new password for an account, where a learner cannot use the email reset.',
          'Clear the Exam Hall results held for an account.',
          'See enrolments, purchases and examination results, which is what answering a question about them '
            + 'requires.',
        ] },
        { kind: 'list', lead: 'An administrator cannot:', items: [
          'See your password. No password is stored, so there is nothing to see.',
          'Sign in as you, or act inside your account as though they were you.',
          'Change a result to something other than what the marking produced.',
          'Take any of the actions above without it being recorded.',
        ] },
        { kind: 'text', text:
          'Every administrative action records who took it, on which account, when, from which address, and '
          + 'the reason given. That record survives the deletion of the account it concerns, because a record '
          + 'that disappears with its subject is no safeguard at all.' },
      ],
    },
    {
      id: 'reporting',
      heading: '6. Reporting a problem',
      blocks: [
        { kind: 'text', text:
          'If you think someone has access to your account, change your password first — that ends their '
          + 'sessions — and then write to us so we can check what was done under it.' },
        { kind: 'text', text:
          'If you find a security weakness in OS Academy, please report it to {{contactEmail|us}} rather than '
          + 'demonstrating it. Tell us what you found and how to reproduce it, and give us a reasonable time '
          + 'to fix it before telling anyone else.' },
        { kind: 'list', lead: 'When you report in good faith, we ask that you:', items: [
          'Use only your own account, and stop as soon as you have confirmed the problem exists.',
          'Do not access, change or keep anyone else’s information.',
          'Do not degrade the service for other learners, and do not run denial-of-service or bulk automated '
            + 'testing against it.',
        ] },
        { kind: 'text', text:
          'Research conducted that way is welcome, and we will not treat it as a breach of the Terms of '
          + 'Service. OS Academy does not currently operate a paid bug-bounty programme, and no reward is '
          + 'offered or implied.' },
      ],
    },
    {
      id: 'suspension',
      heading: '7. Suspension for abuse',
      blocks: [
        { kind: 'text', text:
          'An account may be deactivated where it is being used to attack the academy or its learners, where '
          + 'payment was fraudulent, or for the other serious breaches described in the Terms of Service. You '
          + 'will be told the reason, the action will be proportionate, and you may ask for it to be reviewed.' },
        { kind: 'text', text:
          'Deactivation does not delete anything. Progress, results and enrolments are kept, so an account '
          + 'that is reactivated finds its work as it was.' },
      ],
    },
    {
      id: 'ours',
      heading: '8. What we are responsible for',
      blocks: [
        { kind: 'list', items: [
          'Hashing passwords with Argon2id, and storing session tokens and email links only as hashes.',
          'Encrypting traffic between your browser and the academy.',
          'Checking your enrolment on the server for every request, including for lesson files.',
          'Keeping administrative functions closed to learners, and recording every administrative action.',
          'Limiting sign-in attempts, and locking an account that is being guessed at.',
          'Restricting access to the servers and the database to the people who operate the academy.',
          'Telling you, if your information were ever exposed in a breach, what happened and what to do.',
        ] },
      ],
    },
    {
      id: 'contact',
      heading: '9. Contact',
      blocks: [
        { kind: 'text', text:
          'Write to {{contactEmail|us}} from the address your account is registered to. Never send your '
          + 'password, '
          + 'a wallet private key or a seed phrase to anyone, including to us: we will never ask for them, and '
          + 'we never need them.' },
      ],
    },
  ],
};
