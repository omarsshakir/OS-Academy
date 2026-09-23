/**
 * A password an administrator can hand to a learner.
 *
 * Generated in the browser from `crypto.getRandomValues` — never `Math.random`,
 * which is predictable — with at least one character of each kind the server's
 * policy asks for, then shuffled so the kinds are not in a fixed order. The
 * server hashes it (argon2id) and stores only the hash; this plain text lives
 * in the page until the administrator closes the dialog, and nowhere else.
 *
 * Ambiguous characters (0/O, 1/l/I) are left out: this password gets read
 * aloud, typed from a note, and copied into a message.
 */
const SETS = [
  'abcdefghijkmnpqrstuvwxyz',
  'ABCDEFGHJKLMNPQRSTUVWXYZ',
  '23456789',
  '!#$%&*+-?@',
] as const;

const LENGTH = 20;

function randomBelow(limit: number): number {
  return crypto.getRandomValues(new Uint32Array(1))[0] % limit;
}

const pick = (chars: string) => chars[randomBelow(chars.length)];

export function generatePassword(): string {
  const all = SETS.join('');
  const chars = [
    ...SETS.map(pick),
    ...Array.from({ length: LENGTH - SETS.length }, () => pick(all)),
  ];
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = randomBelow(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}
