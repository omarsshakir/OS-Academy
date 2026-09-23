/**
 * OS Academy — the Legal Center's registry.
 *
 * The documents themselves are in ./documents, one file each; their shared
 * shapes, dates and the system facts they quote are in ./types. This module
 * is what the rest of the application imports: the list, the paths, and a
 * re-export of everything a page needs to render a document.
 *
 * Adding a policy means adding a file in ./documents and one entry below.
 */
import { terms } from './documents/terms';
import { privacy } from './documents/privacy';
import { courses } from './documents/courses';
import { payments } from './documents/payments';
import { exams } from './documents/exams';
import { accounts } from './documents/accounts';
import { cookies } from './documents/cookies';
import type { LegalDocument } from './types';

export * from './types';

/**
 * Every published policy, in the order the Legal Center lists them: what using
 * the academy means, then what it does with your information, then the three
 * things a learner actually does here — enrol, pay, sit examinations — then
 * the two technical policies.
 *
 * A document is here only when the behaviour it describes exists in the
 * application. There is no policy for a service OS Academy does not provide.
 */
export const LEGAL_DOCUMENTS: LegalDocument[] = [
  terms, privacy, courses, payments, exams, accounts, cookies,
];

export const LEGAL_ROOT = '/legal';

/** The path of a policy page: legalPath('terms') === '/legal/terms'. */
export const legalPath = (slug: string) => `${LEGAL_ROOT}/${slug}`;

export const findLegalDocument = (slug: string | undefined): LegalDocument | undefined =>
  LEGAL_DOCUMENTS.find((doc) => doc.slug === slug);

/**
 * The paths the Legal Center replaced. They are linked from outside the
 * application — an old email, a bookmark, a search result — so they redirect
 * rather than answer 404. /refunds became part of the payments policy, which
 * is where refunds are now described.
 */
export const LEGACY_LEGAL_PATHS: Array<[string, string]> = [
  ['/terms', legalPath('terms')],
  ['/privacy', legalPath('privacy')],
  ['/refunds', legalPath('payments')],
];
