import { FACTS, type LegalDocument } from '../types';

/**
 * Cookie & Technology Policy.
 *
 * The short version, which is also the whole version: one cookie, and it is
 * the one that keeps you signed in. Everything else the academy keeps in your
 * browser is ordinary storage holding your own work and preferences, and none
 * of it is sent anywhere to identify you.
 *
 * There is no consent banner here, and this document explains why rather than
 * apologising for it: there is nothing to consent to. If an optional
 * technology is ever added, section 5 is where it goes, and a banner would
 * have to come with it.
 */
export const cookies: LegalDocument = {
  slug: 'cookies',
  title: 'Cookie & Technology Policy',
  shortTitle: 'Cookies & Technology',
  description: 'The cookies and browser storage OS Academy uses, and the ones it does not.',
  intro:
    'OS Academy uses one cookie, and it is the one that keeps you signed in. It sets no advertising '
    + 'cookie, no analytics cookie and no tracking cookie of any kind, and it embeds no third-party '
    + 'trackers. This policy describes exactly what is stored in your browser and why.',
  sections: [
    {
      id: 'essential',
      heading: '1. The cookie we use',
      blocks: [
        { kind: 'facts', rows: [
          ['What it does', 'Keeps your account signed in, so you are not asked for your password on every '
            + 'page.'],
          ['What it contains', 'A random session identifier. It holds no personal information, and only a '
            + 'hash of it is kept on the server.'],
          ['How long it lasts', `Up to ${FACTS.refreshDays} days, and less if you sign out or change your `
            + 'password — either of which ends the session immediately.'],
          ['Protection', 'It cannot be read by JavaScript in the page, it is restricted to requests that come '
            + 'from the academy’s own pages, and in production it is sent only over an encrypted '
            + 'connection.'],
          ['When it is set', 'When you sign in, and not before. Browsing the public pages of the academy sets '
            + 'no cookie at all.'],
        ] },
        { kind: 'text', text:
          'This cookie is strictly necessary: without it there is no way to stay signed in, and no way to open '
          + 'a course you are enrolled in. It is not used to follow you, and it means nothing to any other '
          + 'website.' },
        { kind: 'text', text:
          'For historical reasons a session may be carried by a cookie named for the course you signed in '
          + 'from rather than for the academy as a whole. They do the same job under different names, and '
          + 'never more than one session at a time.' },
      ],
    },
    {
      id: 'storage',
      heading: '2. What is kept in your browser',
      blocks: [
        { kind: 'text', text:
          'Besides the cookie, the academy keeps some things in your browser’s own storage. This is not a '
          + 'cookie: it is never sent to the server automatically, and it is not readable by any other site. '
          + 'It stays on the device you are using.' },
        { kind: 'facts', rows: [
          ['Your progress', 'What you have completed in each course, so a lesson keeps working if the '
            + 'connection drops and picks up where you left off. When you are signed in, this is also '
            + 'synchronised to your account so it follows you to another device.'],
          ['Your preferences', 'Small choices about how the interface looks — the light or dark theme, whether '
            + 'the sidebar is open, the width you dragged the code panel to.'],
          ['A sign-in hint', 'A note that this browser has a session, so the application knows to check rather '
            + 'than showing you a signed-out page first. It contains no credential.'],
        ] },
        { kind: 'text', text:
          'Each course keeps its own storage under its own prefix, so resetting one course’s progress '
          + 'cannot touch another’s. You can reset the progress of a single learning area from Settings, '
          + 'and clearing your browser’s site data removes all of it — your account keeps whatever had '
          + 'already been synchronised to it.' },
      ],
    },
    {
      id: 'third-party',
      heading: '3. Third-party technologies',
      blocks: [
        { kind: 'text', text:
          'Four things are fetched from, or sent to, a service outside the academy. None of them sets a '
          + 'cookie, and none of them is given your name, your email address or your account identity. Each '
          + 'is listed with what actually leaves your browser.' },
        { kind: 'facts', rows: [
          ['Typefaces', 'The fonts the academy is set in are served by Google Fonts, on every page. Your '
            + 'browser asks that service for the font files, which means it sees your IP address and the '
            + 'address of the page asking. It is sent nothing else, and it sets no cookie.'],
          ['The Python runtime', 'The debugging exercises and the Exam Hall run real Python inside your '
            + 'browser. The engine that does this is downloaded from a public software distribution network '
            + 'the first time you need it. That network sees your IP address; your code is run on your own '
            + 'device and is never sent anywhere.'],
          ['The AI tutor', 'On technology lesson pages. Your question, the conversation it belongs to and the '
            + 'code of the current lesson are sent to a Cloudflare Worker, which passes them to a language '
            + 'model and returns the answer. No account information, no session and no cookie goes with the '
            + 'request, and the conversation is not saved.'],
          ['Kurdish speech', 'On the Kurdish course. The text to be read aloud is sent through a Cloudflare '
            + 'Worker to the speech service that produces the audio. Nothing identifying you goes with it, and '
            + 'if the service is unavailable the course uses the speech built into your browser instead.'],
        ] },
        { kind: 'text', text:
          'Apart from those four, everything the academy serves comes from its own servers. It embeds no '
          + 'social media buttons, no comment widgets, no chat widgets, no video players from other sites and '
          + 'no advertising of any kind.' },
      ],
    },
    {
      id: 'not-used',
      heading: '4. What we do not use',
      blocks: [
        { kind: 'list', items: [
          'No analytics service of any kind. No page view of yours is sent anywhere to be counted, by us or '
            + 'by anyone else.',
          'No advertising network, and no advertising cookie or pixel.',
          'No tracking pixels, including in the email the academy sends you.',
          'No profiling of learners, and no sale or sharing of information for anyone’s marketing.',
          'No cross-site tracking. The cookie the academy sets is meaningless to every other website.',
          'No fingerprinting of your device.',
        ] },
        { kind: 'text', text:
          'We can state this as flatly as we do because it is verifiable: there is no third-party analytics '
          + 'or advertising code in the pages the academy serves.' },
      ],
    },
    {
      id: 'choices',
      heading: '5. Your choices',
      blocks: [
        { kind: 'text', text:
          'You will not find a cookie banner here, because there is nothing optional to consent to. Every '
          + 'technology described above is either strictly necessary to sign you in, or holds your own work '
          + 'and preferences on your own device.' },
        { kind: 'list', lead: 'You remain in control of all of it:', items: [
          'Signing out ends the session and clears the cookie.',
          'Your browser can block or delete cookies for this site. Blocking the session cookie means you '
            + 'cannot stay signed in, and courses will not open.',
          'Clearing your browser’s site data removes the stored progress and preferences from that device.',
          'Settings lets you reset the progress of one learning area without touching the others.',
        ] },
        { kind: 'text', text:
          'If OS Academy ever adds an optional technology — anything that is not needed to run the service — '
          + 'it will be listed in this section, it will be off until you turn it on, and this policy will be '
          + 'updated before it is used.' },
      ],
    },
    {
      id: 'contact',
      heading: '6. Contact',
      blocks: [
        { kind: 'text', text:
          'Questions about anything on this page can be sent to {{contactEmail|us}}. How the information '
          + 'involved is '
          + 'handled more broadly is described in the Privacy Policy.' },
      ],
    },
  ],
};
