import { Fragment, type ReactNode } from 'react';
import { OWNER, OWNER_LABELS, type OwnerToken } from './types';

/**
 * Rendering the parts of a policy that depend on facts only the owner has.
 *
 * A document writes {{contactEmail|us}}: the name of an OWNER field, and after
 * the bar the wording to use while that field is unset. Configured, the value
 * is printed and the reader never knows a token was there; unconfigured, the
 * fallback is printed and the sentence still reads as ordinary prose.
 *
 * The fallback is never a guess at the missing fact. It is a neutral phrasing
 * that stays true without it — "write to us" rather than an invented address,
 * "OS Academy" rather than an invented company. Where no such phrasing exists,
 * the claim is left out of the document altogether rather than dressed up: the
 * Terms carry no governing-law clause, because a governing law that has not
 * been decided cannot be stated, and a placeholder standing in for one would
 * be worse than its absence.
 *
 * A token with no fallback still renders as a marked gap. Nothing ships in
 * that state — it is there so that a missing fallback is obvious in
 * development rather than silently dropping words from a policy.
 */

const TOKEN = /\{\{(\w+)(?:\|([^{}]*))?\}\}/g;

const isOwnerToken = (name: string): name is OwnerToken => name in OWNER_LABELS;

/** One string of policy text, with any {{token}} resolved. */
export function LegalText({ text }: { text: string }): ReactNode {
  const parts: ReactNode[] = [];
  let index = 0;
  let match: RegExpExecArray | null;
  TOKEN.lastIndex = 0;

  while ((match = TOKEN.exec(text)) !== null) {
    if (match.index > index) parts.push(text.slice(index, match.index));
    const [, name, fallback] = match;
    if (isOwnerToken(name)) {
      const value = OWNER[name] ?? fallback;
      parts.push(value
        ? <Fragment key={`${name}-${match.index}`}>{value}</Fragment>
        : (
          <span key={`${name}-${match.index}`} className="os-doc__gap">
            [{OWNER_LABELS[name]} — to be provided]
          </span>
        ));
    } else {
      parts.push(match[0]);
    }
    index = match.index + match[0].length;
  }
  if (index < text.length) parts.push(text.slice(index));
  return <>{parts}</>;
}
