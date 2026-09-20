/* =========================================================
   AIGoPath content, loaded on demand.

   The lesson data is megabytes of hand-written material (Concept Fusion
   alone is 1.4 MB, the Python Libraries reference 3 MB). Each file is its
   own chunk and is fetched only by the page that needs it, then cached for
   the rest of the session.
   ========================================================= */
import catalog from "@/generated/programming-catalog.json";
import { inLessonOrder, isClarityTrack } from "./lesson-order.js";

const LEVEL_FILES = {
  "python-basics": () => import("./levels/python-basics.js"),
  applications: () => import("./levels/applications.js"),
  "user-interface": () => import("./levels/user-interface.js"),
  "artificial-intelligence": () => import("./levels/artificial-intelligence.js"),
  "cyber-security": () => import("./levels/cyber-security.js"),
  "data-analysis": () => import("./levels/data-analysis.js"),
  "concept-fusion": () => import("./levels/concept-fusion.js"),
  "concept-clarity": () => import("./levels/concept-clarity.js"),
  "ai-clarity": () => import("./levels/ai-clarity.js"),
  "security-clarity": () => import("./levels/security-clarity.js"),
  "data-clarity": () => import("./levels/data-clarity.js"),
  "apps-clarity": () => import("./levels/apps-clarity.js"),
  "ui-clarity": () => import("./levels/ui-clarity.js"),
};

const REFERENCES = {
  fundamentals: () => import("./fundamentals-data.js"),
  objects: () => import("./oop-data.js"),
  libraries: () => import("./libraries-data.js"),
};

function cached(factory) {
  let promise;
  return () => {
    if (!promise) {
      promise = factory();
      promise.catch(() => { promise = undefined; });
    }
    return promise;
  };
}

const levelCache = {};
const loadTrack = (id) => (levelCache[id] ??= LEVEL_FILES[id]().then((m) => m.default));

/**
 * The lesson data a track page needs, and an index of everything else.
 *
 * The engine reads every track for three things -- the total lesson count,
 * the count per track, and unlock reconciliation -- and none of them looks
 * at a lesson's content. The curriculum tracks are loaded in full, because
 * reconciling a count saved before a track gained ordered lessons needs to
 * know which of its lessons are the original ones. A concept library needs
 * neither: nothing in it is ever locked, so only its ids in order matter,
 * and those are already in the generated catalogue. So a library's 90-200 kB
 * of examples is fetched when that library is the page being read, and not
 * before.
 *
 *   levels  the loaded tracks, keyed by category, for rendering
 *   index   every lesson in the platform as it is read by
 *           reconcileUnlocks(), unlockFrontiers() and the counters
 */
export async function loadLevels(category) {
  const wanted = Object.keys(LEVEL_FILES)
    .filter((id) => !isClarityTrack(id) || id === category);
  const loaded = Object.fromEntries(await Promise.all(
    wanted.map(async (id) => [id, await loadTrack(id)]),
  ));

  const index = [];
  for (const id of Object.keys(LEVEL_FILES)) {
    if (loaded[id]) index.push(...inLessonOrder(loaded[id]));
    else for (const levelId of catalog.categories[id] ?? []) index.push({ id: levelId, category: id });
  }
  return { levels: loaded, index };
}

const referenceLoaders = Object.fromEntries(
  Object.entries(REFERENCES).map(([id, load]) => [id, cached(async () => (await load()).default)]),
);

export function loadReference(id) {
  return referenceLoaders[id]();
}

export const loadBugBounty = cached(async () => (await import("./bug-bounty-data.js")).default);

/** CodeMirror 5 with the Python mode and bracket matching, as AIGoPath used from its CDN. */
export const loadCodeMirror = cached(async () => {
  const [core] = await Promise.all([import("codemirror"), import("codemirror/lib/codemirror.css")]);
  await Promise.all([
    import("codemirror/mode/python/python.js"),
    import("codemirror/addon/edit/matchbrackets.js"),
  ]);
  return core.default ?? core;
});
