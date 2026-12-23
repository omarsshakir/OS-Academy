/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * The GitHub Pages showcase only: where the full platform runs (for
   * example https://academy.example.org), so the showcase can link to its
   * lessons and examinations. Empty when it is not deployed anywhere public.
   */
  readonly VITE_APP_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
