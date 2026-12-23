/**
 * This browser's anonymous learner key.
 *
 * OS Academy has no accounts. The examinations still need to know which paper
 * is yours — one live paper at a time, your own results, nobody else's attempt
 * reachable — so the browser makes up a random key the first time an exam is
 * opened, keeps it in its own storage, and sends it with every exam request
 * (the X-OS-Learner header).
 *
 * The key is 32 random bytes and nothing else. It is not derived from the
 * visitor, the device or anything about them, it is never shown, and the
 * server stores only a hash of it. It is not sent to any other site.
 *
 * Like the lesson progress beside it, it belongs to this browser on this
 * device: another browser, a private window or cleared site data starts afresh.
 */

export const LEARNER_KEY = 'os-academy:learner';
export const LEARNER_HEADER = 'X-OS-Learner';
const VALID = /^[A-Za-z0-9_-]{32,128}$/;

let memoryKey: string | null = null;

function randomKey(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  let binary = '';
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** The key, made on first use. Falls back to memory when storage is unavailable. */
export function learnerKey(): string {
  try {
    const stored = window.localStorage.getItem(LEARNER_KEY);
    if (stored && VALID.test(stored)) return stored;
    const fresh = memoryKey ?? randomKey();
    window.localStorage.setItem(LEARNER_KEY, fresh);
    memoryKey = fresh;
    return fresh;
  } catch {
    memoryKey ??= randomKey();
    return memoryKey;
  }
}

/**
 * Forget the key, so the next exam starts as a new learner. Results already
 * stored on the server stay there, anonymous, until they are pruned; this
 * browser simply stops being able to see them.
 */
export function forgetLearnerKey(): void {
  memoryKey = null;
  try {
    window.localStorage.removeItem(LEARNER_KEY);
  } catch {
    /* storage unavailable */
  }
}
