/**
 * The two optional services the site can use, each a Cloudflare Worker run
 * by the academy outside this repository:
 *
 *   VITE_TUTOR_URL        the programming course's AI chat tutor
 *   VITE_KURDISH_TTS_URL  the KurdishTTS relay, for natural Kurdish speech
 *
 * The site works fully without either. A build that is not given an address
 * (an https:// one) has no tutor and speaks Kurdish with the browser's own
 * voices, and sends nothing to any outside service. A Worker answers only the
 * origins it allows, so before setting an address, add the site's origin
 * (https://<user>.github.io for GitHub Pages) to that Worker's ALLOWED_ORIGIN.
 *
 * Read through a cast so content scripts that bundle this module for Node
 * (where import.meta.env does not exist) see both as off.
 */
const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};

const httpsOnly = (value: string | undefined) => {
  const trimmed = String(value ?? '').trim();
  return /^https:\/\//.test(trimmed) ? trimmed : '';
};

export const TUTOR_URL = httpsOnly(env.VITE_TUTOR_URL);
export const KURDISH_TTS_URL = httpsOnly(env.VITE_KURDISH_TTS_URL);
export const HAS_TUTOR = TUTOR_URL !== '';
