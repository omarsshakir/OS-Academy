/* =========================================================
   AIGoPath content, loaded on demand.

   The lesson data is megabytes of hand-written material (Concept Fusion
   alone is 1.4 MB, the Python Libraries reference 3 MB). Each file is its
   own chunk and is fetched only by the page that needs it, then cached for
   the rest of the session.
   ========================================================= */

const LEVEL_FILES = {
  "python-basics": () => import("./levels/python-basics.js"),
  applications: () => import("./levels/applications.js"),
  "user-interface": () => import("./levels/user-interface.js"),
  "artificial-intelligence": () => import("./levels/artificial-intelligence.js"),
  "cyber-security": () => import("./levels/cyber-security.js"),
  "data-analysis": () => import("./levels/data-analysis.js"),
  "concept-fusion": () => import("./levels/concept-fusion.js"),
  "concept-clarity": () => import("./levels/concept-clarity.js"),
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

/**
 * Every track's levels, keyed by category. The lesson engine needs all of
 * them: its XP bar and "Total Levels" count span every track, as they did on
 * AIGoPath.
 */
export const loadAllLevels = cached(async () => {
  const entries = await Promise.all(
    Object.entries(LEVEL_FILES).map(async ([id, load]) => [id, (await load()).default]),
  );
  return Object.fromEntries(entries);
});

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
