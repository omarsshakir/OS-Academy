/* =========================================================
   AIGoPath home page.

   On AIGoPath the home page loaded every track's lesson file (~2.7 MB) just
   to print how many levels each track has. The counts now come from the
   generated catalog, so the page stays light.
   ========================================================= */
export function mountProgrammingHome(root, ctx) {
  const counts = ctx.counts || {};
  root.querySelectorAll("[data-level-count]").forEach((el) => {
    const key = el.getAttribute("data-level-count");
    el.textContent = `${counts[key] || 0} Levels`;
  });
}
