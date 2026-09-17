/* =========================================================
   AlgoPath Bug Bounty — page logic.
   Real Python execution via a Pyodide Web Worker. No simulated
   output here: every run genuinely executes in the browser.
   ========================================================= */
export function mountBugBounty(root, ctx) {
  const { life, exercises: BUG_BOUNTY_LEVELS, workerUrl, CodeMirror } = ctx;
  const { setTimeout, clearTimeout } = life;

  const STORAGE_KEY = "algopath-bugbounty-v1";
  const ENGINE_STARTED_KEY = "algopath-bugbounty-engine-started";
  const RUN_TIMEOUT_MS = 8000;

  const exercises = (BUG_BOUNTY_LEVELS || []).slice();

  const heroCountEl = document.getElementById("bb-count");
  if (heroCountEl) heroCountEl.textContent = `${exercises.length} Exercises`;

  const dom = {
    gateSection: document.getElementById("bb-gate-section"),
    gate: document.getElementById("bb-gate"),
    loading: document.getElementById("bb-loading"),
    loadingText: document.getElementById("bb-loading-text"),
    loadError: document.getElementById("bb-load-error"),
    loadErrorText: document.getElementById("bb-load-error-text"),
    startBtn: document.getElementById("bb-start-btn"),
    retryBtn: document.getElementById("bb-retry-btn"),
    exercisesSection: document.getElementById("exercises"),
    sidebar: document.getElementById("bb-sidebar"),
    progressValue: document.getElementById("bb-progress-value"),
    title: document.getElementById("bb-title"),
    difficulty: document.getElementById("bb-difficulty"),
    description: document.getElementById("bb-description"),
    concepts: document.getElementById("bb-concepts"),
    editorTextarea: document.getElementById("bb-editor"),
    runBtn: document.getElementById("bb-run-btn"),
    resetBtn: document.getElementById("bb-reset-btn"),
    hintBtn: document.getElementById("bb-hint-btn"),
    hintBox: document.getElementById("bb-hint-box"),
    result: document.getElementById("bb-result"),
    resultTitle: document.getElementById("bb-result-title"),
    resultBody: document.getElementById("bb-result-body"),
    terminalOutput: document.getElementById("bb-terminal-output"),
  };

  /* ---------- progress persistence (own key — never touches the
     main course's algopath-progress-v1 state) ---------- */
  function loadSolved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const data = raw ? JSON.parse(raw) : {};
      return new Set(Array.isArray(data.solved) ? data.solved : []);
    } catch {
      return new Set();
    }
  }

  function saveSolved(solvedSet) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ solved: Array.from(solvedSet) }));
    } catch {
      /* private-browsing or storage-disabled — progress just won't persist */
    }
  }

  const solved = loadSolved();

  /* ---------- editor abstraction: real CodeMirror, or a plain
     textarea fallback if the CDN script failed to load ---------- */
  let cm = null;

  function initEditor() {
    if (CodeMirror) {
      try {
        cm = CodeMirror.fromTextArea(dom.editorTextarea, {
          mode: "python",
          lineNumbers: true,
          indentUnit: 4,
          tabSize: 4,
          indentWithTabs: false,
          viewportMargin: Infinity,
          styleActiveLine: true,
          matchBrackets: true,
          cursorBlinkRate: 530,
        });
        return;
      } catch {
        cm = null;
      }
    }
  }

  function getCode() {
    return cm ? cm.getValue() : dom.editorTextarea.value;
  }

  function setCode(value) {
    if (cm) cm.setValue(value);
    else dom.editorTextarea.value = value;
  }

  /* ---------- worker lifecycle ---------- */
  let worker = null;
  life.add(() => { if (worker) worker.terminate(); });
  let workerReady = false;
  let runCounter = 0;
  let pendingRunId = null;
  let watchdogTimer = null;

  function createWorker() {
    return new Worker(workerUrl);
  }

  function initWorker() {
    return new Promise((resolve, reject) => {
      worker = createWorker();
      worker.onmessage = (event) => handleWorkerMessage(event, resolve, reject);
      worker.onerror = (err) => {
        reject(new Error(err.message || "Worker failed to start."));
      };
      worker.postMessage({ type: "init" });
    });
  }

  function handleWorkerMessage(event, initResolve, initReject) {
    const msg = event.data || {};

    if (msg.type === "ready") {
      workerReady = true;
      if (initResolve) initResolve();
      return;
    }

    if (msg.type === "init-error") {
      workerReady = false;
      if (initReject) initReject(new Error(msg.message || "Pyodide failed to load."));
      return;
    }

    if (msg.type === "result" && msg.runId === pendingRunId) {
      clearTimeout(watchdogTimer);
      pendingRunId = null;
      dom.runBtn.disabled = false;
      renderRunResult(msg);
    }
  }

  function restartWorker() {
    workerReady = false;
    if (worker) {
      try { worker.terminate(); } catch { /* already gone */ }
    }
    return initWorker();
  }

  /* ---------- rendering ---------- */
  function difficultyClass(diff) {
    return "diff-" + String(diff || "").toLowerCase();
  }

  function renderSidebar() {
    dom.sidebar.querySelectorAll(".bb-exercise-card").forEach((el) => el.remove());

    exercises.forEach((ex) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "bb-exercise-card";
      card.dataset.id = ex.id;
      card.innerHTML = `
        <span class="bb-exercise-check">✓</span>
        <span class="bb-exercise-info">
          <span class="bb-exercise-title">${escapeHtml(ex.title)}</span>
          <span class="bb-diff-badge ${difficultyClass(ex.difficulty)}">${escapeHtml(ex.difficulty)}</span>
        </span>
      `;
      card.addEventListener("click", () => selectExercise(ex.id));
      dom.sidebar.appendChild(card);
    });

    updateSidebarState();
  }

  function updateSidebarState() {
    dom.sidebar.querySelectorAll(".bb-exercise-card").forEach((card) => {
      const id = Number(card.dataset.id);
      card.classList.toggle("is-active", id === currentExercise?.id);
      card.classList.toggle("is-solved", solved.has(id));
    });
    dom.progressValue.textContent = `${solved.size} / ${exercises.length}`;
  }

  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = String(value ?? "");
    return div.innerHTML;
  }

  let currentExercise = null;

  function selectExercise(id) {
    const ex = exercises.find((e) => e.id === id);
    if (!ex) return;

    currentExercise = ex;
    dom.title.textContent = ex.title;
    dom.difficulty.textContent = ex.difficulty;
    dom.difficulty.className = `bb-diff-badge ${difficultyClass(ex.difficulty)}`;
    dom.description.textContent = ex.description;
    dom.concepts.innerHTML = (ex.concepts || [])
      .map((c) => `<span class="bb-concept-chip">${escapeHtml(c)}</span>`)
      .join("");

    setCode(ex.buggyCode);

    dom.hintBox.classList.remove("is-visible");
    dom.hintBox.textContent = "";
    dom.result.classList.remove("is-visible", "is-success", "is-fail", "is-crash");
    dom.terminalOutput.innerHTML = `<span class="vsc-out-line">Click "Run &amp; Check" to execute your code…</span>`;

    updateSidebarState();
  }

  function renderTerminal(stdout) {
    dom.terminalOutput.innerHTML = "";
    const lines = (stdout || "").split("\n");
    // Drop one trailing empty line produced by a final newline, if present.
    if (lines.length && lines[lines.length - 1] === "") lines.pop();

    if (lines.length === 0) {
      const empty = document.createElement("span");
      empty.className = "vsc-out-line";
      empty.textContent = "(no output)";
      dom.terminalOutput.appendChild(empty);
      return;
    }

    lines.forEach((line, i) => {
      const span = document.createElement("span");
      span.className = "vsc-out-line";
      span.textContent = line;
      if (i === lines.length - 1) {
        const cursor = document.createElement("span");
        cursor.className = "vsc-terminal-cursor";
        cursor.textContent = "█";
        span.appendChild(cursor);
      }
      dom.terminalOutput.appendChild(span);
    });
  }

  function renderRunResult(msg) {
    renderTerminal(msg.stdout);

    dom.result.classList.add("is-visible");
    dom.result.classList.remove("is-success", "is-fail", "is-crash");

    if (msg.success) {
      dom.result.classList.add("is-success");
      dom.resultTitle.textContent = "✅ Bounty collected — the fix works!";
      dom.resultBody.textContent = "Your code passed every check for this exercise.";
      if (currentExercise) {
        solved.add(currentExercise.id);
        saveSolved(solved);
        updateSidebarState();
      }
      return;
    }

    if (msg.phase === "user_code") {
      dom.result.classList.add("is-crash");
      dom.resultTitle.textContent = "💥 Your code crashed";
      dom.resultBody.textContent = msg.error || "An error occurred while running your code.";
      return;
    }

    dom.result.classList.add("is-fail");
    dom.resultTitle.textContent = "❌ Not quite yet";
    dom.resultBody.textContent = (msg.error || "The fix isn't correct yet.").replace(/^AssertionError:\s*/, "");
  }

  /* ---------- run / reset / hint ---------- */
  async function runCode() {
    if (!currentExercise || dom.runBtn.disabled) return;

    dom.runBtn.disabled = true;
    dom.result.classList.remove("is-visible", "is-success", "is-fail", "is-crash");
    dom.terminalOutput.innerHTML = `<span class="vsc-out-line">Running…</span>`;

    runCounter += 1;
    const runId = runCounter;
    pendingRunId = runId;

    if (!workerReady) {
      try {
        await restartWorker();
      } catch (e) {
        dom.runBtn.disabled = false;
        pendingRunId = null;
        showLoadError(e.message);
        return;
      }
    }

    worker.postMessage({
      type: "run",
      runId,
      userCode: getCode(),
      testCode: currentExercise.testCode,
    });

    watchdogTimer = setTimeout(async () => {
      if (pendingRunId !== runId) return; // already resolved
      pendingRunId = null;
      dom.terminalOutput.innerHTML = `<span class="vsc-out-line">(no output — took too long)</span>`;
      dom.result.classList.add("is-visible", "is-crash");
      dom.resultTitle.textContent = "⏱️ Your code took too long";
      dom.resultBody.textContent = "This usually means an infinite loop. The Python engine is restarting — try again once it's ready.";
      dom.runBtn.disabled = true;
      try {
        await restartWorker();
      } catch {
        /* handled generically — user can hit Run again to retry init */
      }
      dom.runBtn.disabled = false;
    }, RUN_TIMEOUT_MS);
  }

  function resetCode() {
    if (!currentExercise) return;
    setCode(currentExercise.buggyCode);
    dom.result.classList.remove("is-visible", "is-success", "is-fail", "is-crash");
    dom.terminalOutput.innerHTML = `<span class="vsc-out-line">Click "Run &amp; Check" to execute your code…</span>`;
  }

  function toggleHint() {
    if (!currentExercise) return;
    const willShow = !dom.hintBox.classList.contains("is-visible");
    dom.hintBox.textContent = currentExercise.hint;
    dom.hintBox.classList.toggle("is-visible", willShow);
    dom.hintBtn.textContent = willShow ? "Hide Hint" : "Reveal Hint";
  }

  /* ---------- start gate ---------- */
  function showGate() {
    dom.gate.classList.remove("bb-hidden");
    dom.loading.classList.add("bb-hidden");
    dom.loadError.classList.add("bb-hidden");
    dom.exercisesSection.classList.add("bb-hidden");
  }

  function showLoading() {
    dom.gate.classList.add("bb-hidden");
    dom.loading.classList.remove("bb-hidden");
    dom.loadError.classList.add("bb-hidden");
    dom.exercisesSection.classList.add("bb-hidden");
  }

  function showLoadError(message) {
    dom.gate.classList.add("bb-hidden");
    dom.loading.classList.add("bb-hidden");
    dom.loadError.classList.remove("bb-hidden");
    dom.exercisesSection.classList.add("bb-hidden");
    dom.loadErrorText.textContent = message
      ? `Details: ${message}`
      : "Something went wrong downloading Pyodide. Check your connection and try again.";
  }

  function showExercises() {
    dom.gateSection.classList.add("bb-hidden");
    dom.exercisesSection.classList.remove("bb-hidden");
  }

  async function startEngine() {
    showLoading();
    try {
      await initWorker();
      renderSidebar();
      showExercises();
      // CodeMirror measures gutter/character widths at creation time, so it
      // must be built only after its container is actually visible — doing
      // this while display:none produces a collapsed gutter that overlaps
      // the code (all measurements come back as 0).
      initEditor();
      if (cm) cm.refresh();
      if (exercises.length) selectExercise(exercises[0].id);
      try {
        sessionStorage.setItem(ENGINE_STARTED_KEY, "1");
      } catch {
        /* private-browsing or storage-disabled — just means the gate
           will show again next visit, which is a harmless fallback */
      }
    } catch (e) {
      showLoadError(e.message);
    }
  }

  dom.startBtn.addEventListener("click", startEngine);
  dom.retryBtn.addEventListener("click", startEngine);
  dom.runBtn.addEventListener("click", runCode);
  dom.resetBtn.addEventListener("click", resetCode);
  dom.hintBtn.addEventListener("click", toggleHint);

  let alreadyStartedThisSession = false;
  try {
    alreadyStartedThisSession = sessionStorage.getItem(ENGINE_STARTED_KEY) === "1";
  } catch {
    /* storage unavailable — fall back to showing the gate */
  }

  if (alreadyStartedThisSession) {
    startEngine();
  } else {
    showGate();
  }
}
