import { syntaxHighlightPython } from "./python-highlight.js";
import { byLessonOrder, inLessonOrder, isClarityTrack, reconcileUnlocks, unlockFrontiers } from "../data/lesson-order.js";

/* =========================================================
   AIGoPath — lesson engine for the curriculum tracks and the
   Concept Clarity libraries.

   Originally script.js, run on DOMContentLoaded of every category page.
   In OS Academy it is mounted by the category route and receives:

     ctx.category   the track shown on this page
     ctx.levels     the loaded tracks' levels, keyed by category
     ctx.levelIndex every lesson in the platform as { id, category, order? },
                    including tracks whose content this page did not load.
                    The XP and "Total Levels" figures span all tracks, as
                    before, and unlocks are reconciled across all of them.
     ctx.life       lifecycle: document/window listeners, timers and
                    observers registered through it are removed on unmount
   ========================================================= */
export function mountLessonEngine(root, ctx) {
  const { life } = ctx;
  const LEVELS = ctx.levels;
  const { setTimeout, clearTimeout, setInterval, clearInterval } = life;
  life.add(() => document.body.classList.remove("lesson-resizing"));

  /* =========================================================
     AlgoPath - Learn Python Through Algorithms
     Interactive Educational Frontend Logic
     ========================================================= */




  /* =========================
     1. Data Model
     ========================= */

const LEVEL_CATEGORIES = {
  PYTHON_BASICS: "python-basics",
  APPLICATION_DEVELOPMENT: "applications",
  USER_INTERFACE: "user-interface",
  ARTIFICIAL_INTELLIGENCE: "artificial-intelligence",
  CYBER_SECURITY: "cyber-security",
  DATA_ANALYSIS: "data-analysis",
  CONCEPT_FUSION: "concept-fusion",
  CONCEPT_CLARITY: "concept-clarity",
  // Concept Clarity for the other technical courses. Same mode: each
  // level is one self-contained idea, and none of them is ever locked.
  AI_CLARITY: "ai-clarity",
  SECURITY_CLARITY: "security-clarity",
  DATA_CLARITY: "data-clarity",
  APPS_CLARITY: "apps-clarity",
  UI_CLARITY: "ui-clarity"
};



const levelData = [
    // Level data now lives in the per-category files under /levels/.
    // Each levels/<category>.js file populates window.LEVELS[<category>].
    // Edit those files to change questions; this just stitches them together,
    // each track in lesson order (data/lesson-order.js).
    ...inLessonOrder(LEVELS["python-basics"] || []),
    ...inLessonOrder(LEVELS["applications"] || []),
    ...inLessonOrder(LEVELS["user-interface"] || []),
    ...inLessonOrder(LEVELS["artificial-intelligence"] || []),
    ...inLessonOrder(LEVELS["cyber-security"] || []),
    ...inLessonOrder(LEVELS["data-analysis"] || []),
    ...inLessonOrder(LEVELS["concept-fusion"] || []),
    ...inLessonOrder(LEVELS["concept-clarity"] || []),
    ...inLessonOrder(LEVELS["ai-clarity"] || []),
    ...inLessonOrder(LEVELS["security-clarity"] || []),
    ...inLessonOrder(LEVELS["data-clarity"] || []),
    ...inLessonOrder(LEVELS["apps-clarity"] || []),
    ...inLessonOrder(LEVELS["ui-clarity"] || [])
];

  // levelData is what this page can render; levelIndex is every lesson in the
  // platform as { id, category, order? }, including the concept libraries whose
  // content this page did not load. Counting and unlock reconciliation read the
  // index, so they span every track exactly as they did when all of them were
  // loaded. A caller that supplies no index gets the old behaviour.
  const levelIndex = ctx.levelIndex ?? levelData;

  /* =========================
     2. DOM References
     ========================= */
  const dom = {
    categoryGrids: {
      [LEVEL_CATEGORIES.PYTHON_BASICS]: document.getElementById("python-basics-grid"),
      [LEVEL_CATEGORIES.APPLICATION_DEVELOPMENT]: document.getElementById("applications-grid"),
      [LEVEL_CATEGORIES.USER_INTERFACE]: document.getElementById("user-interface-grid"),
      [LEVEL_CATEGORIES.ARTIFICIAL_INTELLIGENCE]: document.getElementById("artificial-intelligence-grid"),
      [LEVEL_CATEGORIES.CYBER_SECURITY]: document.getElementById("cyber-security-grid"),
      [LEVEL_CATEGORIES.DATA_ANALYSIS]: document.getElementById("data-analysis-grid"),
      [LEVEL_CATEGORIES.CONCEPT_FUSION]: document.getElementById("concept-fusion-grid"),
      [LEVEL_CATEGORIES.CONCEPT_CLARITY]: document.getElementById("concept-clarity-grid"),
      [LEVEL_CATEGORIES.AI_CLARITY]: document.getElementById("ai-clarity-grid"),
      [LEVEL_CATEGORIES.SECURITY_CLARITY]: document.getElementById("security-clarity-grid"),
      [LEVEL_CATEGORIES.DATA_CLARITY]: document.getElementById("data-clarity-grid"),
      [LEVEL_CATEGORIES.APPS_CLARITY]: document.getElementById("apps-clarity-grid"),
      [LEVEL_CATEGORIES.UI_CLARITY]: document.getElementById("ui-clarity-grid")
    },
    levelCards: [],
    lessonPanel: document.querySelector(".lesson-panel"),
    panelTitle: document.querySelector(".panel-title"),
    lessonTag: document.querySelector(".lesson-tag"),
    codeBlock: document.querySelector(".python-code code"),
    outputValue: document.getElementById("output-value"),
    outputSection: document.getElementById("code-output-section"),
    stepCounter: document.getElementById("step-counter"),
    stepProgressFill: document.getElementById("step-progress-fill"),

    copyCodeBtn: document.getElementById("copy-code-btn"),
    runBtn: document.getElementById("run-code-btn"),
    prevStepBtn: document.getElementById("prev-step-btn"),
    nextStepBtn: document.getElementById("next-step-btn"),
    prevLevelBtn: document.getElementById("prev-level-btn"),
    nextLevelBtn: document.getElementById("next-level-btn"),
    progressFill: document.querySelector(".xp-fill"),
    xpText: document.querySelector(".xp-text"),
    statBoxes: Array.from(document.querySelectorAll(".stat-box")),
    unlockText: document.querySelector(".unlock-text"),
    badgesGrid: document.querySelector(".badges-grid"),
    challengeGrid: document.querySelector(".challenges-grid"),
    visualizerCards: Array.from(document.querySelectorAll(".visualizer-card"))
  };

  /* =========================
     3. State
     ========================= */
  const STORAGE_KEY = "algopath-progress-v1";

  const state = {
    currentLevelId: 1,
    currentStepIndex: 0,

    completedLessons: new Set(),
    exploredChallenges: new Set(),
    earnedBadges: [],

    unlockedByCategory: {
      [LEVEL_CATEGORIES.PYTHON_BASICS]: 1,
      [LEVEL_CATEGORIES.APPLICATION_DEVELOPMENT]: 1,
      [LEVEL_CATEGORIES.USER_INTERFACE]: 1,
      [LEVEL_CATEGORIES.ARTIFICIAL_INTELLIGENCE]: 1,
      [LEVEL_CATEGORIES.CYBER_SECURITY]: 1,
      [LEVEL_CATEGORIES.DATA_ANALYSIS]: 1,
      [LEVEL_CATEGORIES.CONCEPT_FUSION]: 1,
      [LEVEL_CATEGORIES.CONCEPT_CLARITY]: 1,
      [LEVEL_CATEGORIES.AI_CLARITY]: 1,
      [LEVEL_CATEGORIES.SECURITY_CLARITY]: 1,
      [LEVEL_CATEGORIES.DATA_CLARITY]: 1,
      [LEVEL_CATEGORIES.APPS_CLARITY]: 1,
      [LEVEL_CATEGORIES.UI_CLARITY]: 1
    },

    predictionAttempts: 0,
    correctPredictions: 0,
    predictionRewardedLessons: new Set(),
    runCompleted: false,
    autoRunTimer: null
  };
  /* =========================
     4. Utilities
     ========================= */
  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function getLevelById(id) {
    return levelData.find((level) => level.id === id);
  }


function dedentCode(code) {
  const lines = String(code).replace(/\t/g, "    ").split("\n");

  while (lines.length && lines[0].trim() === "") {
    lines.shift();
  }

  while (lines.length && lines[lines.length - 1].trim() === "") {
    lines.pop();
  }

  // If any non-first non-empty line is already at zero indentation, the code
  // has real Python structure (e.g. function body at 4 sp, top-level at 0).
  // Don't strip — return as-is so Python indentation is preserved.
  const hasTopLevelZeroIndent = lines
    .slice(1)
    .some((line) => line.trim() !== "" && line[0] !== " ");

  if (hasTopLevelZeroIndent) {
    return lines.map((line) => line.trimEnd()).join("\n");
  }

  const indentedLinesAfterFirst = lines
    .slice(1)
    .filter((line) => line.trim() !== "")
    .map((line) => {
      const match = line.match(/^ */);
      return match ? match[0].length : 0;
    })
    .filter((indent) => indent > 0);

  if (indentedLinesAfterFirst.length === 0) {
    return lines.join("\n");
  }

  const baseIndent = Math.min(...indentedLinesAfterFirst);

  return lines
    .map((line, index) => {
      if (index === 0 || line.trim() === "") {
        return line.trimEnd();
      }

      if (line.startsWith(" ".repeat(baseIndent))) {
        return line.slice(baseIndent).trimEnd();
      }

      return line.trimEnd();
    })
    .join("\n");
}


  function clearAutoRun() {
    if (state.autoRunTimer) {
      clearInterval(state.autoRunTimer);
      state.autoRunTimer = null;
    }
    setRunningState(false);
  }

  function setRunningState(running) {
    if (dom.runBtn) {
      dom.runBtn.disabled = running;
      dom.runBtn.textContent = running ? "Running…" : "Run Code";
      dom.runBtn.classList.toggle("btn-running", running);
    }
    if (dom.nextStepBtn) dom.nextStepBtn.disabled = running;
    if (dom.prevStepBtn) dom.prevStepBtn.disabled = running;
  }

  function updatePrevStepBtn() {
    if (dom.prevStepBtn) {
      dom.prevStepBtn.disabled = state.currentStepIndex === 0;
    }
  }

  function updateStepCounter(current, total) {
    if (dom.stepCounter) {
      dom.stepCounter.textContent = total > 0
        ? `Step ${current} of ${total}`
        : "Ready";
    }
    if (dom.stepProgressFill) {
      const pct = total > 0 ? Math.round((current / total) * 100) : 0;
      dom.stepProgressFill.style.width = `${pct}%`;
    }
  }

  function showInlineAnnotation(text, lineNumber) {
    dom.codeBlock.querySelectorAll(".code-annotation").forEach(el => el.remove());
    if (!text || !lineNumber) return;
    const target = dom.codeBlock.querySelector(`[data-line="${lineNumber}"]`);
    if (!target) return;
    const el = document.createElement("div");
    el.className = "code-annotation";
    el.innerHTML = `<span class="annotation-hash">#</span><span class="annotation-text">${escapeHtml(text)}</span>`;
    target.after(el);
  }

  function clearInlineAnnotations() {
    dom.codeBlock?.querySelectorAll(".code-annotation").forEach(el => el.remove());
  }

  function saveProgress() {
    const serializable = {
      currentLevelId: state.currentLevelId,
      currentStepIndex: state.currentStepIndex,

      completedLessons: Array.from(state.completedLessons),
      exploredChallenges: Array.from(state.exploredChallenges),

      earnedBadges: state.earnedBadges,

      unlockedByCategory: state.unlockedByCategory,
      unlockedFrontier: unlockFrontiers(levelIndex, state.unlockedByCategory),

      predictionAttempts: state.predictionAttempts,
      correctPredictions: state.correctPredictions,
      predictionRewardedLessons: Array.from(state.predictionRewardedLessons)
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(serializable)
    );
  }

  function loadProgress() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;

    try {
      const data = JSON.parse(raw);

      state.currentLevelId = data.currentLevelId || 1;
      state.currentStepIndex = 0;

      state.completedLessons = new Set(data.completedLessons || []);
      state.exploredChallenges = new Set(data.exploredChallenges || []);
      state.earnedBadges = Array.isArray(data.earnedBadges) ? data.earnedBadges : [];

      state.unlockedByCategory = {
        [LEVEL_CATEGORIES.PYTHON_BASICS]: 1,
        [LEVEL_CATEGORIES.APPLICATION_DEVELOPMENT]: 1,
        [LEVEL_CATEGORIES.USER_INTERFACE]: 1,
        [LEVEL_CATEGORIES.ARTIFICIAL_INTELLIGENCE]: 1,
        [LEVEL_CATEGORIES.CYBER_SECURITY]: 1,
        [LEVEL_CATEGORIES.DATA_ANALYSIS]: 1,
        [LEVEL_CATEGORIES.CONCEPT_FUSION]: 1,
        [LEVEL_CATEGORIES.CONCEPT_CLARITY]: 1,
        [LEVEL_CATEGORIES.AI_CLARITY]: 1,
        [LEVEL_CATEGORIES.SECURITY_CLARITY]: 1,
        [LEVEL_CATEGORIES.DATA_CLARITY]: 1,
        [LEVEL_CATEGORIES.APPS_CLARITY]: 1,
        [LEVEL_CATEGORIES.UI_CLARITY]: 1,
        ...(data.unlockedByCategory || {})

      };
      // Lessons added to a track must not close lessons a learner had open,
      // and must open for learners who had finished the track.
      state.unlockedByCategory = reconcileUnlocks(
        levelIndex, state.unlockedByCategory, data.unlockedFrontier || {}, state.completedLessons
      );

      state.predictionAttempts = data.predictionAttempts || 0;
      state.correctPredictions = data.correctPredictions || 0;

      state.predictionRewardedLessons = new Set(
      data.predictionRewardedLessons || []
      );


    } catch (error) {
      console.warn("AIGoPath progress could not be loaded:", error);
    }
  }

  function showToast(message, type = "info") {
    let toast = document.getElementById("algopath-toast");

    if (!toast) {
      toast = document.createElement("div");
      toast.id = "algopath-toast";
      toast.style.position = "fixed";
      toast.style.right = "20px";
      toast.style.bottom = "20px";
      toast.style.zIndex = "9999";
      toast.style.maxWidth = "320px";
      toast.style.padding = "14px 16px";
      toast.style.borderRadius = "14px";
      toast.style.fontWeight = "600";
      toast.style.lineHeight = "1.5";
      toast.style.boxShadow = "0 16px 40px rgba(0,0,0,0.32)";
      toast.style.backdropFilter = "blur(12px)";
      toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
      toast.style.opacity = "0";
      toast.style.transform = "translateY(12px)";
      document.body.appendChild(toast);
      life.add(() => toast.remove());
    }

    const styles = {
      info: {
        background: "rgba(17, 31, 52, 0.95)",
        color: "#eef4ff",
        border: "1px solid rgba(61, 217, 255, 0.22)"
      },
      success: {
        background: "rgba(13, 34, 28, 0.96)",
        color: "#ddfff0",
        border: "1px solid rgba(76, 227, 160, 0.35)"
      },
      warning: {
        background: "rgba(39, 29, 12, 0.96)",
        color: "#fff0d6",
        border: "1px solid rgba(255, 180, 84, 0.35)"
      }
    };

    Object.assign(toast.style, styles[type] || styles.info);
    toast.textContent = message;

    requestAnimationFrame(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateY(0)";
    });

    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(12px)";
    }, 2400);
  }

  /* =========================
     5. Dynamic UI Setup
     ========================= */
  function createLessonHelperAreas() {
    if (!dom.lessonPanel) return;

    // Lesson summary
    if (!document.getElementById("lesson-summary")) {
      const summary = document.createElement("p");
      summary.id = "lesson-summary";
      summary.style.margin = "0 0 16px";
      // Token, not a literal: inline styles beat the stylesheet, so a
      // hardcoded dark-theme grey here stays dark-on-white in light mode.
      summary.style.color = "var(--text-secondary)";
      summary.style.lineHeight = "1.7";
      dom.lessonPanel.querySelector(".panel-header")?.insertAdjacentElement("afterend", summary);
    }

    // Algorithm explanation card
    const infoCards = document.querySelectorAll(".explanation-panel .info-card");
    if (infoCards[0] && !document.getElementById("algorithm-explanation")) {
      const paragraph = document.createElement("p");
      paragraph.id = "algorithm-explanation";
      paragraph.style.color = "var(--text-secondary)";
      paragraph.style.marginTop = "14px";
      paragraph.style.lineHeight = "1.7";
      infoCards[0].appendChild(paragraph);
    }

    // Prediction panel
    const controls = document.querySelector(".lesson-controls");
    if (controls && !document.getElementById("prediction-panel")) {
      const panel = document.createElement("div");
      panel.id = "prediction-panel";
      panel.style.marginTop = "16px";
      panel.style.padding = "16px";
      panel.style.borderRadius = "16px";
      panel.style.background = "rgba(255,255,255,0.03)";
      panel.style.border = "1px solid rgba(61,217,255,0.12)";
      panel.style.display = "none";

      panel.innerHTML = `
        <label for="prediction-input" style="display:block;margin-bottom:10px;font-weight:700;color:#eef4ff;">
          Predict the output before you run the code
        </label>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <input
            id="prediction-input"
            type="text"
            placeholder="Type your predicted output"
            style="flex:1;min-width:220px;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,0.1);background:rgba(8,17,31,0.9);color:#eef4ff;outline:none;"
          />
          <button
            id="submit-prediction-btn"
            type="button"
            style="padding:12px 16px;border-radius:12px;font-weight:700;background:linear-gradient(135deg,#3dd9ff 0%,#7c5cff 100%);color:#06111e;"
          >
            Check Prediction
          </button>
        </div>
        <p id="prediction-feedback" style="margin-top:12px;color:#b8c7df;"></p>
      `;

      controls.insertAdjacentElement("afterend", panel);
    }

    // Execution status block
    if (!document.getElementById("execution-status")) {
      const status = document.createElement("div");
      status.id = "execution-status";
      status.style.marginTop = "16px";
      status.style.padding = "14px 16px";
      status.style.borderRadius = "14px";
      // --tint-rgb flips white/near-black per theme, so these read correctly
      // in both. See the "Theme-aware wash" note in style.css.
      status.style.background = "rgba(var(--tint-rgb), 0.025)";
      status.style.border = "1px solid rgba(var(--tint-rgb), 0.06)";
      status.style.color = "var(--text-secondary)";
      status.textContent = "Execution has not started yet. Use Next Step or Run Code to begin.";
      dom.lessonPanel.appendChild(status);
    }
  }

function renderLevelCards() {
  Object.values(dom.categoryGrids).forEach((grid) => {
    if (grid) grid.innerHTML = "";
  });

  levelData.forEach((level) => {
    // A level must only ever render into its OWN category's grid. (Previously
    // this fell back to the python-basics grid when a level's own grid wasn't
    // on the page — which dumped every other category's levels onto the
    // python-basics page, e.g. "Level 35" followed by another category's
    // "Level 1, 2, 3". On a given category page, the other grids don't exist,
    // so those levels are simply skipped.)
    const targetGrid = dom.categoryGrids[level.category];

    if (!targetGrid) return;

    // Display level number inside its own category
    const categoryLevels = levelData.filter(
      (item) => item.category === level.category
    );

    const displayLevel =
      categoryLevels.findIndex((item) => item.id === level.id) + 1;

    const card = document.createElement("article");
    card.className = "level-card";
    card.id = `level-${level.id}`;
    card.dataset.displayLevel = displayLevel;

    card.innerHTML = `
      <div class="level-badge">Level ${displayLevel}</div>
      <h3 class="level-title">${escapeHtml(level.title)}</h3>
      <p class="level-description">${escapeHtml(level.description)}</p>
      <div class="level-details">
        <p><strong>Main Concepts:</strong> ${escapeHtml(level.concepts.join(", "))}</p>
        <p><strong>Example Topic:</strong> ${escapeHtml(level.challenge.title)}</p>
      </div>
      <button class="btn btn-outline open-lesson-btn" data-level="${level.id}">
        Open Lesson
      </button>
    `;

    targetGrid.appendChild(card);
  });

  dom.levelCards = Array.from(document.querySelectorAll(".level-card"));

  setupCategoryScrollButtons();
}

/* =========================
   Level Search / Jump Bar
   ========================= */
function setupLevelSearch() {
  document.querySelectorAll(".level-category").forEach((catBlock) => {
    const row = catBlock.querySelector(".levels-row");

    // Skip if there's no row, no cards, or a search bar was already built.
    if (!row || catBlock.querySelector(".level-search")) return;

    const cards = Array.from(row.querySelectorAll(".level-card"));
    if (!cards.length) return;

    const bar = document.createElement("div");
    bar.className = "level-search";
    bar.innerHTML = `
      <div class="level-search-field">
        <span class="level-search-icon" aria-hidden="true">🔍</span>
        <input type="search" class="level-search-input"
          placeholder="Jump to a level — type a number or keyword…"
          aria-label="Search levels by number or keyword" />
        <button type="button" class="level-search-clear" aria-label="Clear search" hidden>✕</button>
      </div>
      <button type="button" class="btn btn-secondary level-search-resume"></button>
      <span class="level-search-count" role="status" aria-live="polite"></span>
    `;

    catBlock.insertBefore(bar, catBlock.firstChild);

    const input = bar.querySelector(".level-search-input");
    const clearBtn = bar.querySelector(".level-search-clear");
    const resumeBtn = bar.querySelector(".level-search-resume");
    const countEl = bar.querySelector(".level-search-count");

    // Precompute the searchable text (number + title + concepts) for each card.
    const entries = cards.map((card) => ({
      card,
      num: card.dataset.displayLevel || "",
      text: (card.textContent || "").toLowerCase()
    }));

    function highlight(card) {
      cards.forEach((c) => c.classList.remove("is-search-hit"));
      if (!card) return;
      // Force a reflow so the pulse animation restarts on repeat jumps.
      void card.offsetWidth;
      card.classList.add("is-search-hit");
      card.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }

    function applyFilter() {
      const q = input.value.trim().toLowerCase();
      clearBtn.hidden = q === "";

      if (!q) {
        entries.forEach((e) => (e.card.style.display = ""));
        countEl.textContent = "";
        cards.forEach((c) => c.classList.remove("is-search-hit"));
        return;
      }

      const isNum = /^\d+$/.test(q);
      let visible = 0;
      let firstHit = null;

      entries.forEach((e) => {
        const match = isNum
          ? e.num === q || e.num.startsWith(q)
          : e.text.includes(q);
        e.card.style.display = match ? "" : "none";
        if (match) {
          visible++;
          if (!firstHit) firstHit = e.card;
        }
      });

      countEl.textContent = visible
        ? `${visible} level${visible === 1 ? "" : "s"} found`
        : "No levels match";

      if (firstHit) highlight(firstHit);
      else cards.forEach((c) => c.classList.remove("is-search-hit"));
    }

    input.addEventListener("input", applyFilter);

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const firstVisible = entries.find(
          (en) => en.card.style.display !== "none"
        );
        const btn = firstVisible?.card.querySelector(".open-lesson-btn");
        if (btn && !btn.disabled) btn.click();
      } else if (e.key === "Escape") {
        input.value = "";
        applyFilter();
      }
    });

    clearBtn.addEventListener("click", () => {
      input.value = "";
      applyFilter();
      input.focus();
    });

    // "Resume" jumps straight to the last level the user was on.
    const resumeCard = document.getElementById(`level-${state.currentLevelId}`);
    if (resumeCard && row.contains(resumeCard)) {
      resumeBtn.textContent = `▶ Resume Level ${resumeCard.dataset.displayLevel || ""}`;
      resumeBtn.addEventListener("click", () => {
        input.value = "";
        applyFilter();
        const card = document.getElementById(`level-${state.currentLevelId}`);
        if (!card) return;
        highlight(card);
        const btn = card.querySelector(".open-lesson-btn");
        if (btn && !btn.disabled) btn.click();
      });
    } else {
      resumeBtn.style.display = "none";
    }
  });
}

function setupCategoryScrollButtons() {
  const arrows = Array.from(document.querySelectorAll(".category-arrow"));

  arrows.forEach((arrow) => {
    if (arrow.dataset.bound === "true") return;

    arrow.dataset.bound = "true";

    arrow.addEventListener("click", () => {
      const targetId = arrow.dataset.scrollTarget;
      const direction = arrow.dataset.direction;
      const row = document.getElementById(targetId);

      if (!row) return;

      // Jump nearly a full view of cards per click (fast to move through many levels).
      const scrollAmount = Math.max(680, row.clientWidth * 0.85);

      row.scrollBy({
        left: direction === "right" ? scrollAmount : -scrollAmount,
        behavior: "smooth"
      });
    });
  });

  // Let each level row be scrolled by dragging with the mouse and by the wheel.
  Array.from(document.querySelectorAll(".levels-row")).forEach((row) => {
    if (row.dataset.dragBound === "true") return;
    row.dataset.dragBound = "true";

    // Mouse wheel (vertical) scrolls the row horizontally — flick through 50 levels fast.
    row.addEventListener(
      "wheel",
      (e) => {
        if (e.deltaY === 0 || row.scrollWidth <= row.clientWidth) return;
        e.preventDefault();
        row.scrollLeft += e.deltaY;
      },
      { passive: false }
    );

    // Click-and-drag to pan across the row.
    let isDown = false, startX = 0, startScroll = 0, moved = false;

    row.addEventListener("mousedown", (e) => {
      isDown = true;
      moved = false;
      startX = e.pageX;
      startScroll = row.scrollLeft;
      row.classList.add("is-dragging");
    });

    life.on(window, "mousemove", (e) => {
      if (!isDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 4) moved = true;
      row.scrollLeft = startScroll - dx;
    });

    life.on(window, "mouseup", () => {
      if (!isDown) return;
      isDown = false;
      row.classList.remove("is-dragging");
    });

    // If the mouse moved (a drag), swallow the click so it doesn't open a lesson.
    row.addEventListener(
      "click",
      (e) => {
        if (moved) {
          e.preventDefault();
          e.stopPropagation();
          moved = false;
        }
      },
      true
    );
  });
}

  /* =========================
     6. Level Card Interaction
     ========================= */

function isLevelUnlocked(levelId) {
  const level = getLevelById(levelId);

  if (!level) return false;

  const categoryLevels = levelData
    .filter((item) => item.category === level.category)
    .sort(byLessonOrder);

  const positionInCategory =
    categoryLevels.findIndex((item) => item.id === levelId) + 1;

  if (positionInCategory <= 0) return false;

  // Concept Clarity is a concept library: every concept stands on its own, so
  // none of them is ever locked behind the ones numbered before it.
  if (isClarityTrack(level.category)) return true;

  // Always unlock the first lesson in every category
  if (positionInCategory === 1) return true;

  const unlockedCount = Math.max(
    1,
    Number(state.unlockedByCategory[level.category] || 1)
  );

  return positionInCategory <= unlockedCount;
}

function updateLevelCardStyles() {
  dom.levelCards.forEach((card) => {
    const button = card.querySelector(".open-lesson-btn");
    const levelId = Number(button?.dataset.level || 0);

    const isActive = levelId === state.currentLevelId;
    const isUnlocked = isLevelUnlocked(levelId);
    const isComplete = state.completedLessons.has(levelId);

    card.dataset.active = isActive ? "true" : "false";
    card.dataset.locked = isUnlocked ? "false" : "true";

    card.classList.toggle("is-active", isActive);
    card.classList.toggle("is-locked", !isUnlocked);
    card.classList.toggle("is-complete", isComplete);

    card.style.cursor = isUnlocked ? "pointer" : "not-allowed";

    if (button) {
      button.disabled = !isUnlocked;
      button.textContent = isUnlocked ? "Open Lesson" : "Locked";
      button.setAttribute(
        "aria-disabled",
        isUnlocked ? "false" : "true"
      );
    }

    const badge = card.querySelector(".level-badge");

    if (badge) {
      const level = getLevelById(levelId);

      if (level) {
        const categoryLevels = levelData.filter(
          (item) => item.category === level.category
        );

        const displayLevel =
          categoryLevels.findIndex(
            (item) => item.id === level.id
          ) + 1;

        badge.textContent = isUnlocked
          ? `Level ${displayLevel}`
          : `Level ${displayLevel} • Locked`;
      }
    }
  });
}

  function attachLevelEvents() {
    dom.levelCards.forEach((card) => {
      const button = card.querySelector(".open-lesson-btn");
      const levelId = Number(button?.dataset.level || 0);

      const openLevel = () => {
        if (!isLevelUnlocked(levelId)) {
          showToast(
            `Complete the previous lesson in this category to unlock ${getLevelById(levelId)?.title || "this level"}.`,
            "warning"
          );
          return;
        }

        state.currentLevelId = levelId;
        state.currentStepIndex = 0;
        state.runCompleted = false;
        clearAutoRun();

        renderCurrentLesson();
        updateLevelCardStyles();
        saveProgress();

        document.getElementById("playground")?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      };

      card.addEventListener("click", (event) => {
        if (event.target.closest("button")) return;
        openLevel();
      });

      button?.addEventListener("click", (event) => {
        event.preventDefault();

        if (!isLevelUnlocked(levelId)) {
          showToast(
            `Complete the previous lesson in this category to unlock ${getLevelById(levelId)?.title || "this level"}.`,
            "warning"
          );
          return;
        }

        openLevel();
      });
    });
  }

  /* =========================
     7. Lesson Rendering
     ========================= */

  /* ── VS Code Terminal output renderer ──────────────────── */
  function renderTerminalOutput(raw) {
    function eh(s) {
      return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    }

    /* Tokenise a Python repr value (list / dict / tuple / set contents) */
    function tokeniseRepr(text) {
      let out = '', i = 0;
      const s = text, n = s.length;
      while (i < n) {
        const ch = s[i];
        if (ch === '"' || ch === "'") {
          const q = ch; let j = i + 1;
          while (j < n) {
            if (s[j] === '\\') { j += 2; continue; }
            if (s[j] === q)    { j++; break; }
            j++;
          }
          out += `<span style="color:#CE9178">${eh(s.slice(i,j))}</span>`;
          i = j; continue;
        }
        if (/[0-9]/.test(ch) || (ch === '-' && /[0-9]/.test(s[i+1]||''))) {
          let j = i + (ch === '-' ? 1 : 0);
          while (j < n && /[0-9._]/.test(s[j])) j++;
          if (j < n && /[eE]/.test(s[j])) {
            j++;
            if (j < n && /[+-]/.test(s[j])) j++;
            while (j < n && /[0-9]/.test(s[j])) j++;
          }
          out += `<span style="color:#B5CEA8">${eh(s.slice(i,j))}</span>`;
          i = j; continue;
        }
        const kw = ['True','False','None'].find(k => s.startsWith(k,i) && !/[a-zA-Z0-9_]/.test(s[i+k.length]||''));
        if (kw) { out += `<span style="color:#569CD6">${kw}</span>`; i += kw.length; continue; }
        out += eh(ch); i++;
      }
      return out;
    }

    /* Colour a single output line */
    function colouriseLine(line) {
      const t = line.trim();
      if (!t) return '';

      /* pure integer or float */
      if (/^-?\d+(\.\d+)?([eE][+-]?\d+)?j?$/.test(t))
        return `<span style="color:#B5CEA8">${eh(line)}</span>`;

      /* boolean or None */
      if (t === 'True' || t === 'False' || t === 'None')
        return `<span style="color:#569CD6">${eh(line)}</span>`;

      /* traceback / error lines */
      if (/^(Traceback \(|.*Error:|.*Exception:| {2}File ")/.test(t))
        return `<span style="color:#F14C4C">${eh(line)}</span>`;

      /* Python collection repr  [..] (..) {..} */
      if (/^[[({]/.test(t) && /[\])}]$/.test(t))
        return tokeniseRepr(line);

      /* default — white terminal text */
      return `<span style="color:#D4D4D4">${eh(line)}</span>`;
    }

    return String(raw)
      .split('\n')
      .map(line => `<span class="vsc-out-line">${colouriseLine(line) || '&nbsp;'}</span>`)
      .join('');
  }

  function renderCodeBlockWithLineNumbers(code, newLines) {
    const isPython = !code.trimStart().startsWith('<');
    const lines = code.split("\n");
    const newLineSet = new Set(Array.isArray(newLines) ? newLines : []);

    return lines
      .map((line, index) => {
        const formattedLine = isPython
          ? syntaxHighlightPython(line)
          : escapeHtml(line).replace(/ /g, "&nbsp;");
        const isNew = newLineSet.has(index + 1);
        return `<div class="code-execution-line${isNew ? " is-new-line" : ""}" data-line="${index + 1}" style="display:grid;grid-template-columns:40px 1fr;gap:14px;align-items:start;padding:1px 8px;border-radius:10px;transition:background 0.25s ease,box-shadow 0.25s ease;"><span style="opacity:0.45;user-select:none;">${index + 1}</span><span style="white-space:pre;">${formattedLine || "&nbsp;"}</span></div>`;
      })
      .join("");
  }

  function highlightCodeLine(lineNumber) {
    const lines = document.querySelectorAll(".code-execution-line");

    lines.forEach((line) => {
      const isMatch = Number(line.dataset.line) === Number(lineNumber);
      // Empty string (not "transparent") when not the active step, so the
      // is-new-line CSS class's own background can show through undisturbed.
      line.style.background = isMatch ? "rgba(61, 217, 255, 0.1)" : "";
      line.style.boxShadow = isMatch ? "inset 0 0 0 1px rgba(61,217,255,0.18)" : "none";
    });
  }

  function renderCurrentLesson() {
    const level = getLevelById(state.currentLevelId);
    if (!level) return;

    const summary = document.getElementById("lesson-summary");
    const algorithmExplanation = document.getElementById("algorithm-explanation");
    const executionStatus = document.getElementById("execution-status");

    dom.panelTitle.textContent = `Lesson: ${level.title}`;
    dom.lessonTag.textContent = level.tag;

    const hasNewLineMarkers = Array.isArray(level.newLines) && level.newLines.length > 0;
    dom.codeBlock.classList.toggle("has-new-line-markers", hasNewLineMarkers);
    dom.codeBlock.innerHTML = renderCodeBlockWithLineNumbers(dedentCode(level.codeExample), level.newLines);
    clearInlineAnnotations();

    if (summary) {
      summary.textContent = level.description;
    }

    if (algorithmExplanation) {
      algorithmExplanation.innerHTML = `<strong>What the algorithm does:</strong> ${level.algorithmExplanation}`;
    }

    if (dom.outputSection) dom.outputSection.style.display = "none";
    if (dom.outputValue) dom.outputValue.innerHTML = "";
    highlightCodeLine(0);
    updateStepCounter(0, level.steps.length);
    setRunningState(false);
    updatePrevStepBtn();

    if (executionStatus) {
      executionStatus.textContent =
        "Use Next Step for guided learning or Run Code for an animated walkthrough.";
    }

    renderChallengesForLevel(level);
    renderVisualizerControls();
  }

  /* =========================
     8. Execution Simulation
     ========================= */
  function getCurrentLevel() {
    return getLevelById(state.currentLevelId);
  }

  function updateExecutionView() {
    const level = getCurrentLevel();
    if (!level) return;

    updateStepCounter(state.currentStepIndex, level.steps.length);

    if (state.currentStepIndex === 0) {
      highlightCodeLine(0);
      clearInlineAnnotations();
      if (dom.outputSection) dom.outputSection.style.display = "none";
      return;
    }

    const currentStep = level.steps[state.currentStepIndex - 1];
    highlightCodeLine(currentStep?.line || 0);
    showInlineAnnotation(currentStep?.text, currentStep?.line);

    const isFinalStep = state.currentStepIndex >= level.steps.length;
    if (isFinalStep) {
      if (dom.outputSection) dom.outputSection.style.display = "block";
      if (dom.outputValue) dom.outputValue.innerHTML = renderTerminalOutput(level.output);
      markLessonComplete(level.id);
      updateLevelCardStyles();
      state.runCompleted = true;
    }
  }

  function nextStep() {
    const level = getCurrentLevel();
    if (!level) return;

    if (state.currentStepIndex < level.steps.length) {
      state.currentStepIndex += 1;
      updateExecutionView();
      updatePrevStepBtn();
      saveProgress();
    } else {
      showToast("You have already reached the final step for this lesson.", "info");
    }
  }

  function prevStep() {
    if (state.currentStepIndex <= 0) return;
    clearAutoRun();
    state.currentStepIndex -= 1;
    if (dom.outputSection) dom.outputSection.style.display = "none";
    updateExecutionView();
    updatePrevStepBtn();
  }

  function runCodeSimulation() {
    const level = getCurrentLevel();
    if (!level) return;

    clearAutoRun();

    if (state.currentStepIndex >= level.steps.length) {
      showToast("This lesson is already complete. Reset to watch it again.", "info");
      return;
    }

    setRunningState(true);
    const speed = 900;
    state.autoRunTimer = setInterval(() => {
      if (state.currentStepIndex < level.steps.length) {
        nextStep();
      } else {
        clearAutoRun();
        showToast("Execution complete! Great work following the code flow.", "success");
      }
    }, speed);
  }

  /* =========================
     10. Progress Tracking
     ========================= */
  function calculateXP() {
    const lessonXP = state.completedLessons.size * 180;
    const challengeXP = state.exploredChallenges.size * 35;
    return lessonXP + challengeXP;
  }

  function getEarnedBadges() {
    const badges = [];

    if (state.completedLessons.size >= 1) badges.push("Syntax Starter");
    if (state.completedLessons.size >= 5) badges.push("Loop Explorer");
    if (state.completedLessons.size >= 10) badges.push("Function Builder");
    if (state.completedLessons.size >= 20) badges.push("Algorithm Explorer");
    if (state.completedLessons.size >= 40) badges.push("Advanced Thinker");
    if (state.completedLessons.size >= 60) badges.push("Python Pro");
    if (state.exploredChallenges.size >= 3) badges.push("Challenge Seeker");

    return badges;
  }

  function markLessonComplete(levelId) {
    const beforeSize = state.completedLessons.size;
    const level = getLevelById(levelId);

    if (!level) return;

    state.completedLessons.add(levelId);

    const categoryLevels = levelData
      .filter((item) => item.category === level.category)
      .sort(byLessonOrder);

    const positionInCategory =
      categoryLevels.findIndex((item) => item.id === levelId) + 1;

    const nextUnlockedPosition = Math.min(
      categoryLevels.length,
      positionInCategory + 1
    );

    state.unlockedByCategory[level.category] = Math.max(
      state.unlockedByCategory[level.category] || 1,
      nextUnlockedPosition
    );

    updateProgressUI();
    updateLevelCardStyles();
    saveProgress();

    if (state.completedLessons.size > beforeSize) {
      showToast(
        `${level.title} completed. Next lesson in this category unlocked.`,
        "success"
      );
    }
  }

  function updateProgressUI() {
    const xp = calculateXP();
    state.earnedBadges = getEarnedBadges();

    const totalUnlockedLevels = Object.values(state.unlockedByCategory).reduce(
      (total, value) => total + Number(value || 0),
      0
    );

    const maxXP = levelIndex.length * 180;
    if (dom.progressFill) {
      const percent = maxXP > 0 ? Math.min(100, Math.round((xp / maxXP) * 100)) : 0;
      dom.progressFill.style.width = `${percent}%`;
    }

    if (dom.xpText) {
      dom.xpText.textContent = `${xp} XP earned — ${state.completedLessons.size} of ${levelIndex.length} lessons completed`;
    }

    if (dom.statBoxes.length >= 4) {
      dom.statBoxes[0].querySelector(".stat-number").textContent = String(levelIndex.length);
      dom.statBoxes[1].querySelector(".stat-number").textContent = String(totalUnlockedLevels);
      dom.statBoxes[2].querySelector(".stat-number").textContent = String(levelIndex.length - state.completedLessons.size);
      dom.statBoxes[3].querySelector(".stat-number").textContent = String(state.completedLessons.size);

      dom.statBoxes[0].querySelector(".stat-label").textContent = "Total Levels";
      dom.statBoxes[1].querySelector(".stat-label").textContent = "Unlocked";
      dom.statBoxes[2].querySelector(".stat-label").textContent = "Remaining";
      dom.statBoxes[3].querySelector(".stat-label").textContent = "Completed";
    }

    if (dom.unlockText) {
      dom.unlockText.innerHTML =
        `You have unlocked <strong>${totalUnlockedLevels}</strong> lessons across all categories. Each category now progresses independently.`;
    }

    renderBadges();
  }

  function renderBadges() {
    if (!dom.badgesGrid) return;

    dom.badgesGrid.innerHTML = "";

    if (state.earnedBadges.length === 0) {
      const empty = document.createElement("div");
      empty.className = "badge-item";
      empty.textContent = "Start learning to earn badges";
      dom.badgesGrid.appendChild(empty);
      return;
    }

    const BADGE_ICONS = {
      'Syntax Starter':    '🌱',
      'Loop Explorer':     '🔄',
      'Function Builder':  '⚙️',
      'Algorithm Explorer':'🗺️',
      'Advanced Thinker':  '🧠',
      'Python Pro':        '🐍',
      'Challenge Seeker':  '🎯'
    };
    state.earnedBadges.forEach((badge) => {
      const badgeEl = document.createElement("div");
      badgeEl.className = "badge-item";
      badgeEl.textContent = `${BADGE_ICONS[badge] || '⭐'} ${badge}`;
      dom.badgesGrid.appendChild(badgeEl);
    });
  }

  /* =========================
     11. Challenge Interaction
     ========================= */
  function renderChallengesForLevel(level) {
    if (!dom.challengeGrid || !level) return;

    // Pad the row with challenges from THIS category only. (Previously this
    // took levelData.slice(0, 3), which is always the first three
    // python-basics levels — so every category showed one relevant challenge
    // followed by three beginner print-statement ones.) Walk forward from the
    // current level and wrap, so the last levels in a category still fill the row.
    const sameCategory = levelData.filter((item) => item.category === level.category);
    const currentIndex = sameCategory.findIndex((item) => item.id === level.id);

    const neighbours = [];
    for (let offset = 1; neighbours.length < 3 && offset < sameCategory.length; offset++) {
      neighbours.push(sameCategory[(currentIndex + offset) % sameCategory.length]);
    }

    const challengePool = [
      level.challenge,
      ...neighbours.map((item) => item.challenge)
    ].slice(0, 4);

    dom.challengeGrid.innerHTML = "";

    challengePool.forEach((challenge, index) => {
      const challengeId = `${state.currentLevelId}-${index + 1}-${challenge.title}`;
      const card = document.createElement("article");
      card.className = "challenge-card";
      card.dataset.challengeId = challengeId;

      const difficultyClass = challenge.difficulty.toLowerCase();

      card.innerHTML = `
        <div class="challenge-top">
          <h3 class="challenge-title">${escapeHtml(challenge.title)}</h3>
          <span class="challenge-difficulty ${difficultyClass}">${escapeHtml(challenge.difficulty)}</span>
        </div>
        <p class="challenge-description">${escapeHtml(challenge.description)}</p>
        <button class="btn btn-outline challenge-toggle-btn" type="button">Reveal Hint</button>
        <div class="challenge-hint" style="display:none;margin-top:8px;padding:12px 14px;border-radius:14px;background:rgba(var(--tint-rgb),0.03);border:1px solid var(--border-color);color:var(--text-secondary);">
          <strong style="color:var(--text-primary);">Starter Hint:</strong> ${escapeHtml(challenge.hint)}
        </div>
      `;

      dom.challengeGrid.appendChild(card);
    });

    attachChallengeEvents();
  }

  function attachChallengeEvents() {
    const cards = Array.from(document.querySelectorAll(".challenge-card"));

    cards.forEach((card) => {
      const toggleBtn = card.querySelector(".challenge-toggle-btn");
      const hint = card.querySelector(".challenge-hint");
      const challengeId = card.dataset.challengeId;

      toggleBtn?.addEventListener("click", () => {
        const isVisible = hint.style.display === "block";
        hint.style.display = isVisible ? "none" : "block";
        toggleBtn.textContent = isVisible ? "Reveal Hint" : "Hide Hint";

        if (!isVisible && !state.exploredChallenges.has(challengeId)) {
          state.exploredChallenges.add(challengeId);
          updateProgressUI();
          saveProgress();
        }
      });
    });
  }

  /* =========================
     12. Algorithm Visualizers
     ========================= */
  function renderVisualizerControls() {
    if (!dom.visualizerCards.length) return;

    dom.visualizerCards.forEach((card) => {
      if (card.querySelector(".visualizer-action-btn")) return;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn btn-outline visualizer-action-btn";
      button.style.marginTop = "8px";

      const title = card.querySelector(".visualizer-title")?.textContent?.trim() || "";

      if (title.includes("Searching")) {
        button.textContent = "Simulate Search";
        button.addEventListener("click", simulateLinearSearch);
      } else if (title.includes("Sorting")) {
        button.textContent = "Simulate Sort";
        button.addEventListener("click", simulateBubbleSort);
      } else if (title.includes("Recursion")) {
        button.textContent = "Simulate Recursion";
        button.addEventListener("click", simulateRecursion);
      } else {
        button.textContent = "Simulate Return Flow";
        button.addEventListener("click", simulateReturnFlow);
      }

      card.appendChild(button);
    });
  }

  function simulateLinearSearch() {
    const items = Array.from(document.querySelectorAll(".array-item"));
    const status = document.querySelector(".visualizer-card .visual-status");
    if (!items.length) return;

    items.forEach((item) => {
      item.classList.remove("active");
      item.style.background = "rgba(255,255,255,0.04)";
      item.style.color = "";
      item.style.borderColor = "rgba(255,255,255,0.08)";
    });

    const target = "9";
    let index = 0;

    showToast("Linear search started. The algorithm checks one item at a time.", "info");

    const timer = setInterval(() => {
      if (index > 0) {
        items[index - 1].style.background = "rgba(255,255,255,0.04)";
        items[index - 1].style.borderColor = "rgba(255,255,255,0.08)";
      }

      if (index >= items.length) {
        clearInterval(timer);
        if (status) status.textContent = "Search complete.";
        return;
      }

      const current = items[index];
      current.style.background = "rgba(255,180,84,0.14)";
      current.style.borderColor = "rgba(255,180,84,0.35)";
      current.style.color = "#ffd08a";

      if (status) status.textContent = `Checking index ${index}...`;

      if (current.textContent.trim() === target) {
        current.style.background = "rgba(61,217,255,0.12)";
        current.style.borderColor = "rgba(61,217,255,0.36)";
        current.style.color = "#3dd9ff";
        if (status) status.textContent = `Target found at index ${index}.`;
        clearInterval(timer);
      }

      index += 1;
    }, 650);
  }

  function simulateBubbleSort() {
    const bars = Array.from(document.querySelectorAll(".bars-track .bar-item"));
    const statusCards = Array.from(document.querySelectorAll(".visualizer-card .visual-status"));
    const status = statusCards.find((el) => el.textContent.toLowerCase().includes("swapping")) || statusCards[1];
    if (!bars.length) return;

    const heights = bars.map((bar) => parseInt(getComputedStyle(bar).height, 10));
    let i = 0;
    let j = 0;

    showToast("Bubble sort started. Adjacent values will be compared and swapped.", "info");

    const timer = setInterval(() => {
      bars.forEach((bar) => {
        bar.style.outline = "none";
        bar.style.transform = "translateY(0)";
        bar.style.transition = "all 0.25s ease";
      });

      if (i >= heights.length - 1) {
        clearInterval(timer);
        if (status) status.textContent = "Sorting complete. Values are now in ascending order.";
        return;
      }

      if (j >= heights.length - 1 - i) {
        j = 0;
        i += 1;
        return;
      }

      bars[j].style.outline = "2px solid rgba(255,180,84,0.7)";
      bars[j + 1].style.outline = "2px solid rgba(255,180,84,0.7)";
      bars[j].style.transform = "translateY(-4px)";
      bars[j + 1].style.transform = "translateY(-4px)";

      if (status) status.textContent = `Comparing positions ${j} and ${j + 1}.`;

      if (heights[j] > heights[j + 1]) {
        [heights[j], heights[j + 1]] = [heights[j + 1], heights[j]];

        bars[j].style.height = `${heights[j]}px`;
        bars[j + 1].style.height = `${heights[j + 1]}px`;

        if (status) status.textContent = `Swapped positions ${j} and ${j + 1}.`;
      }

      j += 1;
    }, 700);
  }

  function simulateRecursion() {
    const nodes = Array.from(document.querySelectorAll(".recursion-track .flow-node"));
    const statusCards = Array.from(document.querySelectorAll(".visualizer-card .visual-status"));
    const status = statusCards.find((el) => el.textContent.toLowerCase().includes("base case")) || statusCards[2];
    if (!nodes.length) return;

    nodes.forEach((node) => {
      node.style.background = "rgba(124, 92, 255, 0.09)";
      node.style.borderColor = "rgba(124, 92, 255, 0.2)";
      node.style.color = "#d8ceff";
    });

    let index = 0;
    let phase = "down";

    showToast("Recursion simulation started. Watch the function move down to the base case.", "info");

    const timer = setInterval(() => {
      if (phase === "down") {
        if (index < nodes.length) {
          nodes[index].style.background = "rgba(255,180,84,0.12)";
          nodes[index].style.borderColor = "rgba(255,180,84,0.34)";
          nodes[index].style.color = "#ffd08a";
          if (status) status.textContent = `Calling ${nodes[index].textContent}...`;
          index += 1;
        } else {
          phase = "up";
          index = nodes.length - 1;
          if (status) status.textContent = "Base case reached. Returning upward now.";
        }
      } else {
        if (index >= 0) {
          nodes[index].style.background = "rgba(61,217,255,0.12)";
          nodes[index].style.borderColor = "rgba(61,217,255,0.34)";
          nodes[index].style.color = "#b8f3ff";
          if (status) status.textContent = `Resolved ${nodes[index].textContent} and returned a value.`;
          index -= 1;
        } else {
          clearInterval(timer);
          if (status) status.textContent = "Recursion complete. Every call returned in reverse order.";
        }
      }
    }, 800);
  }

  function simulateReturnFlow() {
    const steps = Array.from(document.querySelectorAll(".return-track .return-step"));
    const statusCards = Array.from(document.querySelectorAll(".visualizer-card .visual-status"));
    const status = statusCards[3];
    if (!steps.length) return;

    steps.forEach((step) => {
      step.style.background = "rgba(61,217,255,0.08)";
      step.style.borderColor = "rgba(61,217,255,0.18)";
      step.style.color = "#3dd9ff";
    });

    let index = 0;

    showToast("Return flow simulation started. Follow how a value moves through the program.", "info");

    const timer = setInterval(() => {
      steps.forEach((step, stepIndex) => {
        step.style.background =
          stepIndex === index ? "rgba(124,92,255,0.16)" : "rgba(61,217,255,0.08)";
        step.style.borderColor =
          stepIndex === index ? "rgba(124,92,255,0.35)" : "rgba(61,217,255,0.18)";
        step.style.color = stepIndex === index ? "#d8ceff" : "#3dd9ff";
      });

      if (status) {
        const labels = [
          "Input enters the function or expression.",
          "Processing transforms the input.",
          "Return sends the final value out.",
          "The returned value is used by print() or stored in a variable."
        ];
        status.textContent = labels[index];
      }

      index += 1;

      if (index >= steps.length) {
        clearInterval(timer);
      }
    }, 700);
  }


  function goToPrevLevel() {
    const currentLevel = getLevelById(state.currentLevelId);

    if (!currentLevel) return;

    const categoryLevels = levelData
      .filter((level) => level.category === currentLevel.category)
      .sort(byLessonOrder);

    const currentIndex = categoryLevels.findIndex(
      (level) => level.id === state.currentLevelId
    );

    const prevLevel = categoryLevels[currentIndex - 1];

    if (!prevLevel) {
      showToast(
        "You are already at the first lesson in this category.",
        "warning"
      );
      return;
    }

    state.currentLevelId = prevLevel.id;
    state.currentStepIndex = 0;
    state.runCompleted = false;
    clearAutoRun();

    renderCurrentLesson();
    updateLevelCardStyles();
    saveProgress();

    document.getElementById("playground")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  function goToNextLevel() {
    const currentLevel = getLevelById(state.currentLevelId);

    if (!currentLevel) return;

    const categoryLevels = levelData
      .filter((level) => level.category === currentLevel.category)
      .sort(byLessonOrder);

    const currentIndex = categoryLevels.findIndex(
      (level) => level.id === state.currentLevelId
    );

    const nextLevel = categoryLevels[currentIndex + 1];

    if (!nextLevel) {
      showToast(
        "You have reached the final lesson in this category.",
        "success"
      );
      return;
    }

    if (!isLevelUnlocked(nextLevel.id)) {
      showToast(
        "Complete the current lesson first to unlock the next lesson in this category.",
        "warning"
      );
      return;
    }

    state.currentLevelId = nextLevel.id;
    state.currentStepIndex = 0;
    state.runCompleted = false;
    clearAutoRun();

    renderCurrentLesson();
    updateLevelCardStyles();
    saveProgress();

    document.getElementById("playground")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }





async function copyCurrentLessonCode() {
  const level = getCurrentLevel();

  if (!level) {
    showToast("No lesson is loaded.", "warning");
    return;
  }

  const cleanCode = dedentCode(level.codeExample);

  try {
    await navigator.clipboard.writeText(cleanCode);

    if (dom.copyCodeBtn) {
      const original = dom.copyCodeBtn.textContent;
      dom.copyCodeBtn.textContent = "✓ Copied!";
      dom.copyCodeBtn.disabled = true;
      setTimeout(() => {
        dom.copyCodeBtn.textContent = original;
        dom.copyCodeBtn.disabled = false;
      }, 2000);
    }

    showToast("Code copied! Paste it into VS Code or any editor.", "success");
  } catch (error) {
    console.error("Copy failed:", error);
    showToast("Unable to copy. Try selecting the code manually.", "warning");
  }
}










  /* =========================
     13. Lesson Panel Width Resize
     ========================= */
  const PANEL_WIDTH_KEY = "algopath-lesson-width-v1";

  function setupLessonPanelResize() {
    const panel = dom.lessonPanel;
    if (!panel) return;

    const MIN_W = 420;
    const maxW = () => Math.max(MIN_W, window.innerWidth - 32);
    const clampW = (w) => Math.min(maxW(), Math.max(MIN_W, w));

    function applyWidth(w) {
      panel.style.setProperty("--lesson-panel-width", `${clampW(w)}px`);
      panel.classList.add("has-custom-width");
    }

    function resetWidth() {
      panel.classList.remove("has-custom-width");
      panel.style.removeProperty("--lesson-panel-width");
      localStorage.removeItem(PANEL_WIDTH_KEY);
    }

    // Restore the width the user chose last time (shared by every category).
    const savedWidth = Number(localStorage.getItem(PANEL_WIDTH_KEY));
    if (savedWidth) applyWidth(savedWidth);

    ["left", "right"].forEach((side) => {
      const handle = document.createElement("div");
      handle.className = `panel-resize-handle is-${side}`;
      handle.title = "Drag to resize • double-click to reset";
      panel.appendChild(handle);

      handle.addEventListener("pointerdown", (e) => {
        if (e.button != null && e.button !== 0) return;
        e.preventDefault();

        const startX = e.clientX;
        const startW = panel.offsetWidth;
        const dir = side === "right" ? 1 : -1;

        document.body.classList.add("lesson-resizing");
        panel.classList.add("is-resizing");

        // The panel stays centered, so both edges move at once — doubling
        // the drag distance keeps the dragged edge under the cursor.
        const move = (ev) => {
          applyWidth(startW + dir * (ev.clientX - startX) * 2);
        };

        const up = () => {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", up);
          document.body.classList.remove("lesson-resizing");
          panel.classList.remove("is-resizing");
          localStorage.setItem(PANEL_WIDTH_KEY, String(panel.offsetWidth));
        };

        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
      });

      handle.addEventListener("dblclick", () => {
        resetWidth();
        showToast("Code panel width reset to default.", "info");
      });
    });

    // Keep a custom width within the viewport when the window is resized.
    life.on(window, "resize", () => {
      const saved = Number(localStorage.getItem(PANEL_WIDTH_KEY));
      if (saved && panel.classList.contains("has-custom-width")) {
        applyWidth(saved);
      }
    });
  }

  /* =========================
     14. Event Bindings
     ========================= */
  function bindMainEvents() {
    dom.copyCodeBtn?.addEventListener("click", copyCurrentLessonCode);
    dom.runBtn?.addEventListener("click", runCodeSimulation);
    dom.prevStepBtn?.addEventListener("click", () => {
      if (!state.autoRunTimer) prevStep();
    });
    dom.nextStepBtn?.addEventListener("click", () => {
      clearAutoRun();
      nextStep();
    });
    dom.prevLevelBtn?.addEventListener("click", goToPrevLevel);
    dom.nextLevelBtn?.addEventListener("click", goToNextLevel);

    life.on(document, "keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || document.activeElement?.isContentEditable) return;

      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        if (!state.autoRunTimer) nextStep();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (!state.autoRunTimer) prevStep();
      }
      if (e.key === "r" || e.key === "R") {
        runCodeSimulation();
      }
    });
  }

  function setupCardRevealAnimations() {
    if (!('IntersectionObserver' in window)) return;
    const cards = document.querySelectorAll('.level-card, .progress-card');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.06 });
    life.add(() => io.disconnect());
    cards.forEach((card, i) => {
      card.classList.add('card-reveal');
      card.style.transitionDelay = `${(i % 6) * 0.07}s`;
      io.observe(card);
    });
  }

  function setupActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link[href^='#']");
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            const isMatch = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("is-active", isMatch);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });
    life.add(() => observer.disconnect());

    sections.forEach((s) => observer.observe(s));
  }

  /* =========================
     15. Initialize
     ========================= */
  // Count the levels that actually exist in each category (derived from the
  // level index, which spans every track whether or not this page loaded its
  // content) and write those numbers into the UI. Because this reads the data
  // directly, adding or removing a level automatically updates every
  // "N Levels" label and the homepage totals — no manual editing needed.
  function updateLevelCounts() {
    const counts = {};
    levelIndex.forEach((level) => {
      counts[level.category] = (counts[level.category] || 0) + 1;
    });

    // Per-category labels: <... data-level-count="python-basics">N Levels</...>
    // A label may name its own noun, which the concept libraries use.
    document.querySelectorAll("[data-level-count]").forEach((el) => {
      const key = el.getAttribute("data-level-count");
      const noun = el.getAttribute("data-count-noun") || "Levels";
      el.textContent = `${counts[key] || 0} ${noun}`;
    });

    // Homepage hero totals (number only, the word lives in a sibling label)
    const totalEl = document.querySelector("[data-level-total]");
    if (totalEl) totalEl.textContent = levelIndex.length;

    const categoryEl = document.querySelector("[data-category-total]");
    if (categoryEl) categoryEl.textContent = Object.keys(counts).length;
  }

  function init() {
    loadProgress();

    // On a category page, ensure the current level belongs to that category
    const pageCategory = ctx.category;

    // The interactive lesson system only exists on category pages. The homepage
    // loads this script purely for the level counts (already applied before
    // init runs), so stop here to avoid touching elements that don't exist.
    if (!pageCategory) return;

    if (pageCategory) {
      const currentLevel = getLevelById(state.currentLevelId);
      if (!currentLevel || currentLevel.category !== pageCategory) {
        const catLevels = levelData
          .filter(l => l.category === pageCategory)
          .sort(byLessonOrder);
        const firstUnlocked = catLevels.find(l => isLevelUnlocked(l.id)) || catLevels[0];
        if (firstUnlocked) state.currentLevelId = firstUnlocked.id;
      }
    }

    createLessonHelperAreas();
    renderLevelCards();
    setupLevelSearch();
    setupCardRevealAnimations();
    attachLevelEvents();
    bindMainEvents();
    setupLessonPanelResize();
    setupActiveNav();
    updateLevelCardStyles();
    updateProgressUI();

    // Final safety: ensure current level is actually unlocked
    if (!isLevelUnlocked(state.currentLevelId)) {
      const pool = pageCategory
        ? levelData.filter(l => l.category === pageCategory)
        : levelData;
      const firstUnlockedLevel = pool.find(level => isLevelUnlocked(level.id));
      state.currentLevelId = firstUnlockedLevel
        ? firstUnlockedLevel.id
        : (pool[0]?.id || 1);
    }

    renderCurrentLesson();
    saveProgress();
  }

  updateLevelCounts();
  init();
}
