/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * The programming chat tutor's address (a Cloudflare Worker), or empty for
   * no tutor. The Worker answers only the origins it is told to allow.
   */
  readonly VITE_TUTOR_URL?: string;
  /**
   * The KurdishTTS relay's address (a Cloudflare Worker), or empty to speak
   * Kurdish with the browser's own voices only.
   */
  readonly VITE_KURDISH_TTS_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/** The Exam Hall's question bank, chosen by the build (vite.config.ts). */
declare module '@exam-hall-bank' {
  const questions: unknown[];
  export default questions;
}
