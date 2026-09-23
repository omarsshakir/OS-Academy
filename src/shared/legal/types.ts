/**
 * OS Academy — the shapes, dates and system facts every policy is built from.
 *
 * Kept apart from ./registry so a document can import what it needs without
 * importing the list it is a member of.
 *
 * Two rules govern the content of the documents:
 *
 *  1. They describe what the software actually does. Every factual claim in
 *     them — a password is never stored, an examination draws 40 questions, a
 *     payment is matched by its exact amount — is a claim someone can check
 *     against the code. Where behaviour is configurable, the number comes from
 *     FACTS below rather than from the prose, so a changed setting is a
 *     changed number in one place rather than a policy that quietly became
 *     untrue.
 *
 *  2. They invent nothing. Facts only the academy's owner can supply — who
 *     operates it, where to write to it, which law governs it, what its
 *     commercial refund terms are — are declared in OWNER and left null. A
 *     document that needs one writes {{token}}; the renderer prints a visible,
 *     marked gap rather than a plausible-looking invention, and the Legal
 *     Center lists everything still outstanding. Fill OWNER in and every gap
 *     closes at once.
 */

/* -------------------------------------------------------------------------- */
/* Owner-supplied details                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Facts about the business behind OS Academy. The application cannot know any
 * of these, so none of them is guessed.
 *
 * Set a value to a string and it appears everywhere the documents refer to it.
 * Leave it null and the Legal Center says, in plain sight, that it is still to
 * be provided. Do not invent values here to make the pages look finished: a
 * policy that names the wrong company, or promises a refund window nobody
 * agreed to, is worse than one that is visibly incomplete.
 */
export interface LegalOwnerDetails {
  /** The legal person operating OS Academy, e.g. a registered company name. */
  legalEntity: string | null;
  /** The address learners write to about these policies and their information. */
  contactEmail: string | null;
  /** A postal address, if the academy publishes one. */
  postalAddress: string | null;
  /** The law these terms are governed by, and where disputes are heard. */
  governingLaw: string | null;
  /** The commercial refund terms: when a purchase can be refunded, and by when. */
  refundTerms: string | null;
}

export const OWNER: LegalOwnerDetails = {
  legalEntity: null,
  contactEmail: null,
  postalAddress: null,
  governingLaw: null,
  refundTerms: null,
};

export type OwnerToken = keyof LegalOwnerDetails;

/** How each detail is described, to the owner filling it and to a learner reading a gap. */
export const OWNER_LABELS: Record<OwnerToken, string> = {
  legalEntity: 'the name of the business operating OS Academy',
  contactEmail: 'a contact address for legal and privacy enquiries',
  postalAddress: 'a postal address',
  governingLaw: 'the governing law and the place disputes are heard',
  refundTerms: 'the commercial refund terms',
};

/** Which details are still to be supplied, in the order the owner would fill them. */
export function pendingOwnerDetails(owner: LegalOwnerDetails = OWNER): OwnerToken[] {
  return (Object.keys(OWNER_LABELS) as OwnerToken[]).filter((key) => !owner[key]);
}

/* -------------------------------------------------------------------------- */
/* Document structure                                                         */
/* -------------------------------------------------------------------------- */

/**
 * A paragraph, a list, a table of plain facts, or a callout.
 *
 * Any `text`, list item or fact may contain {{token}} for a key of
 * LegalOwnerDetails; the renderer substitutes the configured value or marks
 * the gap.
 */
export type LegalBlock =
  | { kind: 'text'; text: string }
  | { kind: 'list'; lead?: string; items: string[] }
  /** Rows of term → meaning, for the places a policy states concrete values. */
  | { kind: 'facts'; lead?: string; rows: Array<[string, string]> }
  | { kind: 'note'; title: string; text: string };

export interface LegalSection {
  /** A stable anchor: /legal/terms#accounts. The table of contents links to it. */
  id: string;
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalDocument {
  /** The last segment of the path: /legal/<slug>. */
  slug: string;
  /** The page heading and the document's own title. */
  title: string;
  /** A shorter form, for navigation, the footer and the document switcher. */
  shortTitle: string;
  /** One sentence: the card on /legal, and the page's meta description. */
  description: string;
  /** The opening paragraph, above the table of contents. */
  intro: string;
  sections: LegalSection[];
}

/* -------------------------------------------------------------------------- */
/* Version and dates                                                          */
/* -------------------------------------------------------------------------- */

/**
 * Every document carries the same version and the same dates: they are
 * published as one set and revised as one set, so there is nothing for a
 * learner to reconcile between two pages. Raise LEGAL_VERSION and set
 * LEGAL_LAST_UPDATED together when wording changes in a way that affects what
 * a learner agreed to.
 */
export const LEGAL_VERSION = '1.0';
export const LEGAL_EFFECTIVE_DATE = '2026-09-23';
export const LEGAL_LAST_UPDATED = '2026-09-23';

/** "23 September 2026" — one formatting of a date, used by every page. */
export function formatLegalDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
}

/* -------------------------------------------------------------------------- */
/* Facts taken from the running system                                        */
/* -------------------------------------------------------------------------- */

/**
 * The values the documents quote, kept beside the setting each comes from.
 *
 * These are the shipped defaults in backend/app/config.py. An operator who
 * changes one of those settings on their server should change it here too —
 * that is the point of collecting them. A policy quoting "45 minutes" is a
 * promise, and a promise belongs next to the thing that makes it true.
 */
export const FACTS = {
  /** ALGOPATH_EXAM_SIZE — questions drawn for one language examination. */
  examQuestions: 40,
  /** ALGOPATH_EXAM_BANK_TARGET — the bank each paper is drawn from, per level. */
  examBank: 300,
  /** ALGOPATH_EXAM_MINUTES — the time limit for a language examination. */
  examMinutes: 45,
  /** ALGOPATH_EXAM_PASS_MARK — the percentage needed to pass. */
  examPassMark: 60,
  /** ALGOPATH_EXAM_GRACE — seconds a late submission is still accepted. */
  examGraceSeconds: 30,
  /** ALGOPATH_PAPER_SIZE — questions in an Exam Hall paper on the technology courses. */
  examHallQuestions: 30,
  /** ALGOPATH_ACCESS_MINUTES — the lifetime of a signed-in session's access token. */
  accessMinutes: 30,
  /** ALGOPATH_REFRESH_DAYS — how long the sign-in cookie can keep an account signed in. */
  refreshDays: 14,
  /** ALGOPATH_MAX_FAILED_LOGINS — wrong passwords before an account is locked. */
  maxFailedLogins: 8,
  /** ALGOPATH_LOCKOUT_MINUTES — how long that lock lasts. */
  lockoutMinutes: 15,
  /** ALGOPATH_RESET_TOKEN_MINUTES — the lifetime of a password-reset link. */
  resetMinutes: 60,
  /** ALGOPATH_VERIFY_TOKEN_HOURS — the lifetime of an email-verification link. */
  verifyHours: 48,
  /** PAYMENT_WINDOW_HOURS — how long a checkout accepts its payment. */
  paymentWindowHours: 24,
  /** PAYMENT_TOKEN and PAYMENT_NETWORK — the one token and one network accepted. */
  paymentToken: 'USDT',
  paymentNetwork: 'TRC20',
} as const;
