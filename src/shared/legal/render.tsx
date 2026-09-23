import { Fragment, type ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';
import { OWNER, OWNER_LABELS, pendingOwnerDetails, type OwnerToken } from './types';

/**
 * Rendering the parts of a policy that depend on facts only the owner has.
 *
 * A document writes {{contactEmail}} where it needs one. If the value is
 * configured in OWNER it is printed as ordinary text and the reader never
 * knows a token was there. If it is not, the gap is printed in words —
 * "[a contact address for legal and privacy enquiries — to be provided]" —
 * rather than being quietly dropped or filled with something plausible.
 *
 * The gap is marked visually as well, but the sentence reads correctly with
 * styling off and in a screen reader: the meaning is in the text, never in the
 * colour.
 */

const TOKEN = /\{\{(\w+)\}\}/g;

const isOwnerToken = (name: string): name is OwnerToken => name in OWNER_LABELS;

/** One string of policy text, with any {{token}} resolved. */
export function LegalText({ text }: { text: string }): ReactNode {
  const parts: ReactNode[] = [];
  let index = 0;
  let match: RegExpExecArray | null;
  TOKEN.lastIndex = 0;

  while ((match = TOKEN.exec(text)) !== null) {
    if (match.index > index) parts.push(text.slice(index, match.index));
    const name = match[1];
    if (isOwnerToken(name)) {
      const value = OWNER[name];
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

/**
 * The notice shown at the top of the Legal Center while any owner detail is
 * missing.
 *
 * It exists so that nobody — learner, administrator or the academy's owner —
 * has to read seven documents to discover that the policies are not finished.
 * When OWNER is filled in, it disappears on its own.
 */
export function PendingDetailsNotice() {
  const pending = pendingOwnerDetails();
  if (pending.length === 0) return null;
  return (
    <div className="os-alert os-alert--warning os-doc__pending" role="note">
      <AlertTriangle size={18} aria-hidden />
      <div>
        <p className="os-alert__title">These policies are not finished</p>
        <p>
          The documents below describe how OS Academy actually works and are accurate about it. They are
          still missing the details that only the academy&apos;s operator can supply, and each one is marked
          in the text where it belongs:
        </p>
        <ul className="os-doc__pending-list">
          {pending.map((key) => <li key={key}>{OWNER_LABELS[key]}</li>)}
        </ul>
        <p>
          They should also be reviewed by a qualified adviser before OS Academy takes payments from the
          public. Nothing here is legal advice.
        </p>
      </div>
    </div>
  );
}
