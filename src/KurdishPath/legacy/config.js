import { KURDISH_TTS_URL } from "@/shared/optionalServices";

// Central configuration for the Kurdish TTS provider.
// Never hardcode credentials anywhere else in the app — always import CONFIG.
export const CONFIG = {
  // kurdishtts.com's API only sends Access-Control-Allow-Origin:
  // https://kurdishtts.com, so browsers block calling it directly from any
  // other site — routed instead through a Cloudflare Worker relay (its
  // source is kept outside this repository) which calls kurdishtts.com
  // server-to-server and returns the audio with CORS headers for the site.
  //
  // Optional: the relay's address is given to the build (VITE_KURDISH_TTS_URL;
  // README, "Optional services"), and the relay must allow the site's origin.
  // Without it, Kurdish is spoken with the browser's own voices and no text
  // is sent anywhere.
  TTS_API_URL: KURDISH_TTS_URL,
  // The real kurdishtts.com API key lives only in the Cloudflare Worker's
  // secret store — never put it here, it would be visible to anyone who
  // views source on the deployed site.
  TTS_VOICE: "sorani_85",
  ENABLE_REMOTE_TTS: KURDISH_TTS_URL !== "",
};
