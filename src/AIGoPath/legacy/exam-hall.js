/* =========================================================
   AlgoPath Exam Hall — page logic.

   Built ON the Bug Bounty machinery: the same Pyodide worker file, the same
   editor shell, the same panel CSS. What differs is the goal. Bug Bounty
   asks you to repair a program and grades the repair. The Exam Hall shows
   you a working program and asks whether you know what it does.

   THE INTERPRETER IS SEALED UNTIL YOU COMMIT
   ------------------------------------------
   "What does this print?" answers itself the moment you press Run, so
   running first is not studying, it is copying. The order is fixed:

       predict  →  answer  →  then run, edit, break, verify

   While a question is sealed its program cannot be run, edited, selected,
   copied or dragged out. Answering unlocks all of it — that is the moment
   experimenting actually teaches, because you now have a claim to test.
   "Reveal output" is the escape hatch, and it costs the point.

   THE ANSWER KEY IS NOT HERE
   --------------------------
   This file has no idea which option is correct. The paper arrives from
   /api/exam/paper carrying only the question and its options; grading
   happens in the API, which returns the correct index and the explanation
   in its reply to a submitted answer, and only then. Nothing a student can
   read in the browser tells them an answer they have not earned.
   ========================================================= */
export function mountExamHall(root, ctx) {
  const { life, api: API, navigate, logout, workerUrl, CodeMirror, loginPath } = ctx;
  const { setTimeout, clearTimeout } = life;
  life.add(() => document.body.classList.remove("ex-modal-open"));
  const ENGINE_STARTED_KEY = "algopath-exam-engine-started";
  const RUN_TIMEOUT_MS = 8000;

  const $ = (id) => document.getElementById(id);

  /* ---------- state ---------------------------------------------------
     Everything authoritative lives on the server; this is a view of it. */
  const state = {
    user: null,
    paper: null,          // {paper_id, code, size, bank_size, ...}
    questions: [],        // the 30, easy to hard
    answers: new Map(),   // question_id -> {choice_index, is_correct}
    revealed: new Set(),
    keys: new Map(),      // question_id -> {answer, explanation} once earned
  };

  const dom = {
    gateSection: $("ex-gate-section"),
    gate: $("ex-gate"),
    loading: $("ex-loading"),
    loadError: $("ex-load-error"),
    loadErrorText: $("ex-load-error-text"),
    startBtn: $("ex-start-btn"),
    retryBtn: $("ex-retry-btn"),
    examSection: $("exam"),

    cardList: $("ex-card-list"),
    filters: $("ex-filters"),
    empty: $("ex-empty"),
    progressValue: $("ex-progress-value"),
    scoreBar: $("ex-score-bar"),
    summaryAnswered: $("ex-summary-answered"),
    summaryAccuracy: $("ex-summary-accuracy"),
    progressBtn: $("ex-progress-btn"),
    paperCode: $("ex-paper-code"),
    newPaperBtn: $("ex-new-paper-btn"),
    poolNote: $("ex-pool-note"),
    whoami: $("ex-whoami"),
    signOutBtn: $("ex-signout-btn"),
    adminLink: $("ex-admin-link"),

    title: $("ex-title"),
    difficulty: $("ex-difficulty"),
    description: $("ex-description"),
    concepts: $("ex-concepts"),
    editorShell: $("ex-editor-shell"),
    editorTextarea: $("ex-editor"),
    lockBadge: $("ex-lock-badge"),
    runBtn: $("ex-run-btn"),
    resetBtn: $("ex-reset-btn"),
    revealBtn: $("ex-reveal-btn"),
    sealNote: $("ex-seal-note"),
    sealNoteText: $("ex-seal-note-text"),
    sealNoteIcon: $("ex-seal-note-icon"),
    terminalOutput: $("ex-terminal-output"),
    questionText: $("ex-question-text"),
    options: $("ex-options"),
    submitBtn: $("ex-submit-btn"),
    nextBtn: $("ex-next-btn"),
    verdict: $("ex-verdict"),
    verdictTitle: $("ex-verdict-title"),
    verdictBody: $("ex-verdict-body"),
    dirtyNote: $("ex-dirty-note"),

    modal: $("ex-modal"),
    modalClose: $("ex-modal-close"),
    modalBackdrop: $("ex-modal-backdrop"),
    ringFill: $("ex-ring-fill"),
    ringPct: $("ex-ring-pct"),
    ringSub: $("ex-ring-sub"),
    stats: $("ex-stats"),
    map: $("ex-map"),
    diffBars: $("ex-diff-bars"),
    topicBars: $("ex-topic-bars"),
    allTimeStats: $("ex-alltime-stats"),
    allTimeBars: $("ex-alltime-bars"),
  };

  const total = () => state.questions.length;

  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = String(value === undefined || value === null ? "" : value);
    return div.innerHTML;
  }

  const difficultyClass = (d) => "diff-" + String(d || "").toLowerCase();

  const unaidedCount = () => {
    let n = 0;
    state.answers.forEach((a, qid) => {
      if (a.is_correct && !state.revealed.has(qid)) n += 1;
    });
    return n;
  };

  /* ---------- editor ---------------------------------------------------- */
  let cm = null;

  function initEditor() {
    if (!CodeMirror) return;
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
      cm.on("change", markDirty);
    } catch {
      cm = null;
    }
  }

  const getCode = () => (cm ? cm.getValue() : dom.editorTextarea.value);

  function setCode(value) {
    if (cm) cm.setValue(value);
    else dom.editorTextarea.value = value;
  }

  /* "nocursor" rather than plain true: CodeMirror then refuses focus, so its
     hidden input never becomes a place to press Ctrl+A and lift the program
     out. Answering hands the editor over completely. */
  function setEditorReadOnly(ro) {
    if (cm) cm.setOption("readOnly", ro ? "nocursor" : false);
    else dom.editorTextarea.readOnly = ro;
    dom.editorShell.classList.toggle("is-sealed", ro);
  }

  function markDirty() {
    if (!currentQuestion) return;
    dom.dirtyNote.classList.toggle("is-visible", getCode() !== currentQuestion.code);
  }

  /* ---------- the copy lock --------------------------------------------
     Not unbreakable — nothing rendered in a browser is — but enough that
     reaching for an AI is no longer the path of least resistance. Guards
     run in the capture phase so CodeMirror's own copy handling never sees
     the event; a guard that runs after the thing it guards is no guard. */
  const isSealed = () => dom.editorShell.classList.contains("is-sealed");

  let flashTimer = null;
  function flashSeal() {
    dom.sealNote.classList.remove("is-flash");
    void dom.sealNote.offsetWidth;
    dom.sealNote.classList.add("is-flash");
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => dom.sealNote.classList.remove("is-flash"), 1400);
  }

  ["contextmenu", "dragstart", "selectstart", "copy", "cut"].forEach((type) => {
    dom.editorShell.addEventListener(type, (e) => {
      if (!isSealed()) return;
      e.preventDefault();
      e.stopPropagation();
      if (type === "copy" || type === "cut" || type === "contextmenu") flashSeal();
    }, true);
  });

  function selectionTouchesSeal() {
    if (!isSealed()) return false;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return false;
    for (let i = 0; i < sel.rangeCount; i++) {
      if (sel.getRangeAt(i).intersectsNode(dom.editorShell)) return true;
    }
    return false;
  }

  ["copy", "cut"].forEach((type) => {
    life.on(document, type, (e) => {
      if (!selectionTouchesSeal()) return;
      e.preventDefault();
      flashSeal();
    });
  });

  dom.editorShell.addEventListener("keydown", (e) => {
    if (!isSealed()) return;
    const k = e.key.toLowerCase();
    if (((e.ctrlKey || e.metaKey) && (k === "c" || k === "x" || k === "a")) ||
        (e.ctrlKey && e.key === "Insert")) {
      e.preventDefault();
      e.stopPropagation();
      flashSeal();
    }
  }, true);

  /* ---------- Pyodide worker (shared with Bug Bounty) ------------------- */
  let worker = null;
  life.add(() => { if (worker) worker.terminate(); });
  let workerReady = false;
  let runCounter = 0;
  let pendingRunId = null;
  let watchdogTimer = null;

  function initWorker() {
    return new Promise((resolve, reject) => {
      worker = new Worker(workerUrl);
      worker.onmessage = (event) => handleWorkerMessage(event, resolve, reject);
      worker.onerror = (err) => reject(new Error(err.message || "Worker failed to start."));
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
      if (isUnsealed()) dom.runBtn.disabled = false;
      renderRunResult(msg);
    }
  }

  function restartWorker() {
    workerReady = false;
    if (worker) { try { worker.terminate(); } catch { /* already gone */ } }
    return initWorker();
  }

  /* ---------- question state -------------------------------------------- */
  let currentQuestion = null;
  let selectedIndex = null;
  let locked = false;
  let activeFilter = "all";
  let servedAt = 0;

  const isAnswered = (qid) => state.answers.has(qid);

  const isUnsealed = () =>
    !!currentQuestion &&
    (locked || isAnswered(currentQuestion.id) || state.revealed.has(currentQuestion.id));

  function stateOf(id) {
    const a = state.answers.get(id);
    if (a && a.is_correct) return state.revealed.has(id) ? "revealed" : "solved";
    if (a) return "missed";
    if (state.revealed.has(id)) return "revealed";
    return "todo";
  }

  const STATE_LABEL = {
    solved: "Solved unaided",
    revealed: "Answered after a reveal",
    missed: "Missed — worth another look",
    todo: "Not answered yet",
  };
  const STATE_GLYPH = { solved: "✓", revealed: "👁", missed: "!", todo: "" };

  /* =========================================================
     SIDEBAR
     ========================================================= */
  function renderPaperMeta() {
    const heroCount = $("ex-count");
    if (heroCount) heroCount.textContent = total() + " Questions";
    if (dom.paperCode) dom.paperCode.textContent = "Paper " + state.paper.code;
    if (dom.poolNote) {
      dom.poolNote.textContent =
        total() + " drawn from a bank of " + state.paper.bank_size + ", easy to hard";
    }
    if (dom.whoami && state.user) {
      dom.whoami.textContent = state.user.full_name || state.user.email;
      dom.whoami.title = state.user.email;
    }
    if (dom.adminLink) {
      dom.adminLink.classList.toggle("bb-hidden",
        !state.user || state.user.role !== "admin");
    }
  }

  function renderSidebar() {
    dom.cardList.innerHTML = "";
    state.questions.forEach((q, i) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "ex-card";
      card.dataset.id = q.id;
      card.innerHTML =
        '<span class="ex-card-num">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<span class="ex-card-body">' +
          '<span class="ex-card-title">' + escapeHtml(q.title) + "</span>" +
          '<span class="ex-card-meta">' +
            '<span class="bb-diff-badge ' + difficultyClass(q.difficulty) + '">' +
              escapeHtml(q.difficulty) + "</span>" +
            '<span class="ex-card-topic">' + escapeHtml(q.topic || "") + "</span>" +
          "</span>" +
        "</span>" +
        '<span class="ex-card-state" aria-hidden="true"></span>';
      card.addEventListener("click", () => selectQuestion(q.id));
      dom.cardList.appendChild(card);
    });
    updateSidebarState();
  }

  function updateSidebarState() {
    const counts = { all: total(), todo: 0, missed: 0, solved: 0 };

    dom.cardList.querySelectorAll(".ex-card").forEach((card) => {
      const id = Number(card.dataset.id);
      const s = stateOf(id);

      card.classList.remove("is-solved", "is-missed", "is-revealed", "is-todo");
      card.classList.add("is-" + s);
      card.classList.toggle("is-active", currentQuestion !== null && id === currentQuestion.id);
      card.querySelector(".ex-card-state").textContent = STATE_GLYPH[s];
      card.title = STATE_LABEL[s];

      if (s === "todo") counts.todo += 1;
      else if (s === "missed") counts.missed += 1;
      else counts.solved += 1;

      const shown =
        activeFilter === "all" ||
        (activeFilter === "todo" && s === "todo") ||
        (activeFilter === "missed" && s === "missed") ||
        (activeFilter === "solved" && (s === "solved" || s === "revealed"));
      card.classList.toggle("is-filtered-out", !shown);
    });

    dom.filters.querySelectorAll(".ex-filter").forEach((b) => {
      const badge = b.querySelector(".ex-filter-n");
      if (badge) badge.textContent = counts[b.dataset.filter];
      b.classList.toggle("is-active", b.dataset.filter === activeFilter);
    });

    const visible = dom.cardList.querySelectorAll(".ex-card:not(.is-filtered-out)").length;
    dom.empty.classList.toggle("bb-hidden", visible > 0);

    const unaided = unaidedCount();
    const n = total();
    dom.progressValue.textContent = unaided + " / " + n;
    if (dom.scoreBar) dom.scoreBar.style.width = (n ? (unaided / n) * 100 : 0) + "%";
    dom.summaryAnswered.textContent = state.answers.size + " answered";

    let right = 0;
    state.answers.forEach((a) => { if (a.is_correct) right += 1; });
    dom.summaryAccuracy.textContent = state.answers.size
      ? Math.round((right / state.answers.size) * 100) + "% accuracy"
      : "not started";
  }

  dom.filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".ex-filter");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    updateSidebarState();
  });

  /* =========================================================
     QUESTION PANEL
     ========================================================= */
  function renderOptions(q) {
    dom.options.innerHTML = q.options
      .map((opt, i) => {
        const key = q.type === "truefalse"
          ? (i === 0 ? "T" : "F")
          : String.fromCharCode(65 + i);
        const codeCls = q.codeOptions ? " is-code" : "";
        return '<button type="button" class="ex-option' + codeCls + '" data-index="' + i + '">' +
          '<span class="ex-option-key">' + key + "</span>" +
          '<span class="ex-option-text">' + escapeHtml(opt) + "</span>" +
          '<span class="ex-option-mark" aria-hidden="true"></span>' +
        "</button>";
      })
      .join("");
    dom.options.classList.toggle("is-truefalse", q.type === "truefalse");
  }

  function applySealState() {
    const unsealed = isUnsealed();
    const wasRevealed = currentQuestion && state.revealed.has(currentQuestion.id);

    dom.runBtn.disabled = !unsealed || pendingRunId !== null;
    dom.runBtn.textContent = unsealed ? "▶ Run code" : "🔒 Run code";
    dom.resetBtn.disabled = !unsealed;
    setEditorReadOnly(!unsealed);

    dom.revealBtn.classList.toggle("bb-hidden", unsealed);
    dom.lockBadge.classList.toggle("bb-hidden", unsealed);

    dom.sealNote.classList.remove("is-open", "is-revealed");
    if (!unsealed) {
      dom.sealNoteIcon.textContent = "🔒";
      dom.sealNoteText.innerHTML =
        "<strong>The interpreter is sealed, and so is the text.</strong> Read the program and " +
        "work out what it does — running it would hand you the answer, and copying it would hand " +
        "the question to something else. While it is sealed the code cannot be selected, copied " +
        "or dragged out. Submit your answer and the editor unlocks completely: then you can run " +
        "it, change it and break it to see whether you were right for the right reason.";
    } else if (wasRevealed) {
      dom.sealNote.classList.add("is-revealed");
      dom.sealNoteIcon.textContent = "👁";
      dom.sealNoteText.innerHTML =
        "<strong>You revealed the output.</strong> Run and edit freely — but this question no " +
        "longer counts toward your unaided score, and it stays flagged in your progress so you " +
        "know to come back to it.";
    } else {
      dom.sealNote.classList.add("is-open");
      dom.sealNoteIcon.textContent = "🔓";
      dom.sealNoteText.innerHTML =
        "<strong>Unlocked.</strong> Now is the useful moment: run it, delete a dunder method, " +
        "change a value, run it again. You have a claim to test, so the interpreter can tell you " +
        "something you didn't already know.";
    }
  }

  function selectQuestion(id) {
    const q = state.questions.find((e) => e.id === id);
    if (!q) return;

    currentQuestion = q;
    selectedIndex = null;
    locked = isAnswered(q.id);
    servedAt = Date.now();

    const index = state.questions.indexOf(q);
    dom.title.textContent = (index + 1) + ". " + q.title;
    dom.difficulty.textContent = q.difficulty;
    dom.difficulty.className = "bb-diff-badge " + difficultyClass(q.difficulty);
    dom.description.textContent = q.description;
    dom.concepts.innerHTML = (q.concepts || [])
      .map((c) => '<span class="bb-concept-chip">' + escapeHtml(c) + "</span>")
      .join("");

    setCode(q.code);
    dom.dirtyNote.classList.remove("is-visible");

    dom.questionText.textContent = q.question;
    renderOptions(q);

    dom.verdict.classList.remove("is-visible", "is-right", "is-wrong");
    dom.terminalOutput.innerHTML =
      '<span class="vsc-out-line">' +
      (isUnsealed() ? "Press “Run code” to execute this program…" : "Sealed until you answer.") +
      "</span>";

    if (locked) {
      const given = state.answers.get(q.id);
      const key = state.keys.get(q.id) || {};
      dom.submitBtn.disabled = true;
      dom.submitBtn.textContent = "Answered";
      dom.options.querySelectorAll(".ex-option").forEach((o) => {
        const i = Number(o.dataset.index);
        if (key.answer !== undefined && i === key.answer) o.classList.add("is-correct");
        else if (given && i === given.choice_index) o.classList.add("is-wrong");
        o.disabled = true;
      });
      dom.verdict.classList.add("is-visible");
      dom.verdict.classList.toggle("is-right", !!(given && given.is_correct));
      dom.verdict.classList.toggle("is-wrong", !(given && given.is_correct));
      dom.verdictTitle.textContent = given && given.is_correct
        ? "✓ You answered this correctly" : "✗ You missed this one";
      dom.verdictBody.textContent = key.explanation || "";
      dom.nextBtn.classList.toggle("bb-hidden", index >= total() - 1);
    } else {
      dom.submitBtn.disabled = true;
      dom.submitBtn.textContent = "Submit answer";
      dom.nextBtn.classList.add("bb-hidden");
    }

    applySealState();
    updateSidebarState();

    const card = dom.cardList.querySelector('.ex-card[data-id="' + q.id + '"]');
    if (card) card.scrollIntoView({ block: "nearest" });
  }

  /* =========================================================
     TERMINAL
     ========================================================= */
  function renderTerminal(stdout) {
    dom.terminalOutput.innerHTML = "";
    const lines = (stdout || "").split("\n");
    if (lines.length && lines[lines.length - 1] === "") lines.pop();

    if (lines.length === 0) {
      const empty = document.createElement("span");
      empty.className = "vsc-out-line";
      empty.textContent = "(no output)";
      dom.terminalOutput.appendChild(empty);
      return;
    }
    lines.forEach((line) => {
      const span = document.createElement("span");
      span.className = "vsc-out-line";
      span.textContent = line;
      dom.terminalOutput.appendChild(span);
    });
  }

  function renderRunResult(msg) {
    renderTerminal(msg.stdout);
    if (!msg.success && msg.error) {
      const span = document.createElement("span");
      span.className = "vsc-out-line ex-traceback";
      span.textContent = msg.error;
      dom.terminalOutput.appendChild(span);
    }
    const caret = document.createElement("span");
    caret.className = "vsc-out-line";
    const cursor = document.createElement("span");
    cursor.className = "vsc-terminal-cursor";
    cursor.textContent = "█";
    caret.appendChild(cursor);
    dom.terminalOutput.appendChild(caret);
  }

  /* =========================================================
     RUNNING
     ========================================================= */
  async function runCode() {
    if (!currentQuestion || !isUnsealed() || pendingRunId !== null) return;

    dom.runBtn.disabled = true;
    dom.terminalOutput.innerHTML = '<span class="vsc-out-line">Running…</span>';

    runCounter += 1;
    const runId = runCounter;
    pendingRunId = runId;

    if (!workerReady) {
      try {
        await restartWorker();
      } catch (e) {
        pendingRunId = null;
        applySealState();
        showLoadError(e.message);
        return;
      }
    }

    worker.postMessage({ type: "run", runId, userCode: getCode(), testCode: "" });

    watchdogTimer = setTimeout(async () => {
      if (pendingRunId !== runId) return;
      pendingRunId = null;
      dom.terminalOutput.innerHTML =
        '<span class="vsc-out-line ex-traceback">Timed out — usually an infinite loop. ' +
        "Restarting the engine…</span>";
      try { await restartWorker(); } catch { /* Run to retry */ }
      applySealState();
    }, RUN_TIMEOUT_MS);
  }

  function resetCode() {
    if (!currentQuestion || !isUnsealed()) return;
    setCode(currentQuestion.code);
    dom.dirtyNote.classList.remove("is-visible");
    dom.terminalOutput.innerHTML =
      '<span class="vsc-out-line">Press “Run code” to execute this program…</span>';
  }

  async function revealOutput() {
    if (!currentQuestion || isUnsealed()) return;
    const ok = window.confirm(
      "Reveal the output?\n\n" +
      "You can still answer and you'll still get the explanation, but this question " +
      "won't count toward your unaided score, and it will stay flagged in your progress.\n\n" +
      "If you have any prediction at all, answering first is worth more — a wrong answer " +
      "you understand teaches more than a right one you copied."
    );
    if (!ok) return;

    try {
      await API.post("/api/exam/reveal", { question_id: currentQuestion.id });
    } catch (e) {
      window.alert(e.detail || "Could not record that. Check your connection.");
      return;
    }
    state.revealed.add(currentQuestion.id);
    applySealState();
    updateSidebarState();
    runCode();
  }

  /* =========================================================
     ANSWERING
     ========================================================= */
  dom.options.addEventListener("click", (e) => {
    const btn = e.target.closest(".ex-option");
    if (!btn || locked) return;
    selectedIndex = Number(btn.dataset.index);
    dom.options.querySelectorAll(".ex-option").forEach((o) => {
      o.classList.toggle("is-picked", o === btn);
    });
    dom.submitBtn.disabled = false;
  });

  async function submitAnswer() {
    if (!currentQuestion || selectedIndex === null || locked) return;

    const q = currentQuestion;
    const chosen = selectedIndex;
    dom.submitBtn.disabled = true;
    dom.submitBtn.textContent = "Checking…";

    let result;
    try {
      result = await API.post("/api/exam/answer", {
        question_id: q.id,
        choice_index: chosen,
        elapsed_ms: Math.min(Date.now() - servedAt, 86400000),
      });
    } catch (e) {
      dom.submitBtn.disabled = false;
      dom.submitBtn.textContent = "Submit answer";
      window.alert(e.detail || "Could not submit that answer. Check your connection.");
      return;
    }

    locked = true;
    dom.submitBtn.textContent = "Answered";
    state.answers.set(q.id, { choice_index: chosen, is_correct: result.is_correct });
    state.keys.set(q.id, { answer: result.correct_index, explanation: result.explanation });

    // Both the right answer and the one that was picked are marked, so a
    // wrong guess teaches something instead of just going red.
    dom.options.querySelectorAll(".ex-option").forEach((o) => {
      const i = Number(o.dataset.index);
      o.classList.remove("is-picked");
      if (i === result.correct_index) o.classList.add("is-correct");
      else if (i === chosen) o.classList.add("is-wrong");
      o.disabled = true;
    });

    updateSidebarState();

    dom.verdict.classList.add("is-visible");
    dom.verdict.classList.toggle("is-right", result.is_correct);
    dom.verdict.classList.toggle("is-wrong", !result.is_correct);
    dom.verdictTitle.textContent = result.is_correct ? "✓ Correct" : "✗ Not this time";
    dom.verdictBody.textContent = result.explanation;

    applySealState();
    dom.terminalOutput.innerHTML =
      '<span class="vsc-out-line">Editor unlocked — press “Run code” to check it yourself…</span>';

    if (state.questions.indexOf(q) < total() - 1) dom.nextBtn.classList.remove("bb-hidden");
  }

  function nextQuestion() {
    if (!currentQuestion) return;
    const next = state.questions[state.questions.indexOf(currentQuestion) + 1];
    if (!next) return;
    selectQuestion(next.id);
    dom.examSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* =========================================================
     PAPERS
     ========================================================= */
  function adoptPaper(paper) {
    state.paper = paper;
    state.questions = paper.questions || [];
    state.answers = new Map();
    state.revealed = new Set(paper.revealed || []);
    state.keys = new Map();

    (paper.answers || []).forEach((a) => {
      state.answers.set(a.question_id, {
        choice_index: a.choice_index, is_correct: a.is_correct,
      });
    });
    // Answered questions arrive with their key attached; unanswered ones
    // never do, which is the whole point of grading on the server.
    state.questions.forEach((q) => {
      if (q.answer !== null && q.answer !== undefined) {
        state.keys.set(q.id, { answer: q.answer, explanation: q.explanation });
      }
    });
  }

  async function startNewPaper() {
    const answered = state.answers.size;
    if (answered > 0 && !window.confirm(
        `Draw a new paper?\n\nA different ${total()} questions will be selected from the bank ` +
        `of ${state.paper.bank_size}, and this paper's ${answered} answered question` +
        `${answered === 1 ? "" : "s"} will be set aside.\n\n` +
        `Your all-time statistics are kept.`)) {
      return;
    }
    try {
      adoptPaper(await API.post("/api/exam/paper/new"));
    } catch (e) {
      window.alert(e.detail || "Could not draw a new paper.");
      return;
    }
    renderPaperMeta();
    renderSidebar();
    if (total()) selectQuestion(state.questions[0].id);
    dom.examSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* =========================================================
     PROGRESS DASHBOARD
     ========================================================= */
  const RING_CIRCUMFERENCE = 2 * Math.PI * 52;

  function bar(label, done, of) {
    const pct = of ? (done / of) * 100 : 0;
    return '<div class="ex-bar">' +
      '<div class="ex-bar-head">' +
        '<span class="ex-bar-label">' + escapeHtml(label) + "</span>" +
        '<span class="ex-bar-value">' + done + " / " + of + "</span>" +
      "</div>" +
      '<div class="ex-bar-track">' +
        '<span class="ex-bar-fill" style="width:' + pct + '%"></span>' +
      "</div>" +
    "</div>";
  }

  function tiles(target, rows) {
    target.innerHTML = rows.map((t) =>
      '<div class="ex-stat" title="' + escapeHtml(t[2]) + '">' +
        '<div class="ex-stat-value">' + escapeHtml(String(t[1])) + "</div>" +
        '<div class="ex-stat-label">' + escapeHtml(t[0]) + "</div>" +
      "</div>"
    ).join("");
  }

  async function renderProgress() {
    let p;
    try {
      p = await API.get("/api/exam/progress");
    } catch {
      return;                       // the modal still shows the paper map
    }

    const pct = p.size ? p.unaided / p.size : 0;
    dom.ringFill.style.strokeDasharray = RING_CIRCUMFERENCE;
    dom.ringFill.style.strokeDashoffset = RING_CIRCUMFERENCE * (1 - pct);
    dom.ringPct.textContent = Math.round(pct * 100) + "%";
    dom.ringSub.textContent = p.unaided + " of " + p.size + " unaided";

    const revealedCorrect = p.correct - p.unaided;
    tiles(dom.stats, [
      ["Answered", p.answered + " / " + p.size, "Questions you have committed to"],
      ["Accuracy", p.answered ? Math.round((p.correct / p.answered) * 100) + "%" : "—",
       "Right answers out of answers given"],
      ["Solved unaided", p.unaided, "Answered right with the interpreter still sealed"],
      ["After a reveal", revealedCorrect, "Right, but you unsealed the output first"],
      ["Missed", p.answered - p.correct, "Answered wrong — worth another look"],
      ["Untouched", p.size - p.answered, "Not answered yet"],
    ]);

    dom.map.innerHTML = state.questions.map((q, i) => {
      const s = stateOf(q.id);
      return '<button type="button" class="ex-map-cell is-' + s + '" data-id="' + q.id + '" ' +
        'title="' + escapeHtml((i + 1) + ". " + q.title + " — " + STATE_LABEL[s]) + '">' +
        (i + 1) + "</button>";
    }).join("");

    // The server reports these over the whole bank; the paper-level bars
    // are computed here from what this sitting actually contains.
    const paperGroup = (key) => {
      const buckets = new Map();
      state.questions.forEach((q) => {
        const k = key(q);
        if (!buckets.has(k)) buckets.set(k, [0, 0]);
        const b = buckets.get(k);
        b[1] += 1;
        if (stateOf(q.id) === "solved") b[0] += 1;
      });
      return buckets;
    };

    const diff = paperGroup((q) => q.difficulty);
    dom.diffBars.innerHTML = ["Beginner", "Intermediate", "Advanced"]
      .filter((d) => diff.has(d))
      .map((d) => bar(d, diff.get(d)[0], diff.get(d)[1]))
      .join("");

    dom.topicBars.innerHTML = Array.from(paperGroup((q) => q.topic || "—").entries())
      .sort((a, b) => (b[1][0] / b[1][1]) - (a[1][0] / a[1][1]) || b[1][1] - a[1][1])
      .map(([name, g]) => bar(name, g[0], g[1]))
      .join("");

    tiles(dom.allTimeStats, [
      ["Bank seen", p.lifetime_seen + " / " + p.bank_size,
       "Questions you have answered at least once"],
      ["Solved unaided", p.lifetime_unaided, "Right, with the interpreter still sealed"],
      ["Papers sat", p.papers_sat, "Sittings started on this account"],
    ]);
    dom.allTimeBars.innerHTML = p.by_topic
      .map((t) => bar(t.topic, t.solved, t.total)).join("");
  }

  let lastFocus = null;

  async function openProgress() {
    lastFocus = document.activeElement;
    dom.modal.classList.remove("bb-hidden");
    document.body.classList.add("ex-modal-open");
    dom.modalClose.focus();
    await renderProgress();
  }

  function closeProgress() {
    dom.modal.classList.add("bb-hidden");
    document.body.classList.remove("ex-modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  dom.progressBtn.addEventListener("click", openProgress);
  dom.modalClose.addEventListener("click", closeProgress);
  dom.modalBackdrop.addEventListener("click", closeProgress);
  dom.map.addEventListener("click", (e) => {
    const cell = e.target.closest(".ex-map-cell");
    if (!cell) return;
    closeProgress();
    selectQuestion(Number(cell.dataset.id));
    dom.examSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* =========================================================
     KEYBOARD
     ========================================================= */
  life.on(document, "keydown", (e) => {
    if (!dom.modal.classList.contains("bb-hidden")) {
      if (e.key === "Escape") closeProgress();
      return;
    }
    // e.target is `document` itself when nothing is focused, and document
    // has no .closest — so the guard has to be checked, not assumed.
    const t = e.target;
    if (t && typeof t.closest === "function" &&
        (t.closest(".CodeMirror") || /^(input|textarea|select)$/i.test(t.tagName))) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (dom.examSection.classList.contains("bb-hidden") || !currentQuestion) return;

    const opts = dom.options.querySelectorAll(".ex-option");
    const key = e.key.toLowerCase();
    const letter = "abcd".indexOf(key);
    const digit = "1234".indexOf(key);
    const idx = letter >= 0 ? letter : digit;

    if (idx >= 0 && idx < opts.length && !locked) {
      e.preventDefault();
      opts[idx].click();
    } else if (key === "enter" && !dom.submitBtn.disabled) {
      e.preventDefault();
      submitAnswer();
    } else if (key === "n" && !dom.nextBtn.classList.contains("bb-hidden")) {
      e.preventDefault();
      nextQuestion();
    } else if (key === "r" && isUnsealed() && !dom.runBtn.disabled) {
      e.preventDefault();
      runCode();
    } else if (key === "p") {
      e.preventDefault();
      openProgress();
    }
  });

  /* =========================================================
     GATE
     ========================================================= */
  function showGate() {
    dom.gate.classList.remove("bb-hidden");
    dom.loading.classList.add("bb-hidden");
    dom.loadError.classList.add("bb-hidden");
    dom.examSection.classList.add("bb-hidden");
  }

  function showLoading() {
    dom.gate.classList.add("bb-hidden");
    dom.loading.classList.remove("bb-hidden");
    dom.loadError.classList.add("bb-hidden");
    dom.examSection.classList.add("bb-hidden");
  }

  function showLoadError(message) {
    dom.gateSection.classList.remove("bb-hidden");
    dom.gate.classList.add("bb-hidden");
    dom.loading.classList.add("bb-hidden");
    dom.loadError.classList.remove("bb-hidden");
    dom.examSection.classList.add("bb-hidden");
    dom.loadErrorText.textContent = message
      ? "Details: " + message
      : "Something went wrong. Check your connection and try again.";
  }

  function showExam() {
    dom.gateSection.classList.add("bb-hidden");
    dom.examSection.classList.remove("bb-hidden");
  }

  async function startEngine() {
    showLoading();
    try {
      // The paper is fetched first: if the session has lapsed there is no
      // point downloading 7MB of Pyodide before finding out.
      const paper = await API.get("/api/exam/paper");
      await initWorker();
      adoptPaper(paper);
      renderPaperMeta();
      renderSidebar();
      showExam();
      // CodeMirror measures its gutter at creation time, so it can only be
      // built once its container is visible.
      initEditor();
      if (cm) cm.refresh();
      if (total()) {
        const nextUp = state.questions.find((q) => !isAnswered(q.id)) || state.questions[0];
        selectQuestion(nextUp.id);
      }
      try { sessionStorage.setItem(ENGINE_STARTED_KEY, "1"); } catch { /* fine */ }
    } catch (e) {
      if (e && e.status === 401) {
        navigate(loginPath + "?next=" + encodeURIComponent(window.location.pathname), { replace: true });
        return;
      }
      showLoadError(e && (e.detail || e.message));
    }
  }

  dom.startBtn.addEventListener("click", startEngine);
  dom.retryBtn.addEventListener("click", startEngine);
  dom.runBtn.addEventListener("click", runCode);
  dom.resetBtn.addEventListener("click", resetCode);
  dom.revealBtn.addEventListener("click", revealOutput);
  dom.submitBtn.addEventListener("click", submitAnswer);
  dom.nextBtn.addEventListener("click", nextQuestion);
  if (dom.newPaperBtn) dom.newPaperBtn.addEventListener("click", startNewPaper);
  if (dom.signOutBtn) {
    dom.signOutBtn.addEventListener("click", async () => {
      await logout();
      navigate(loginPath, { replace: true });
    });
  }
  if (dom.editorTextarea) dom.editorTextarea.addEventListener("input", markDirty);

  /* =========================================================
     BOOT
     ========================================================= */
  (async () => {
    const user = ctx.user;
    if (!user) return;
    state.user = user;
    renderPaperMeta_safe();

    let alreadyStarted = false;
    try { alreadyStarted = sessionStorage.getItem(ENGINE_STARTED_KEY) === "1"; } catch { /* fine */ }
    if (alreadyStarted) startEngine();
    else showGate();
  })();

  // Before a paper exists only the identity part of the header can be drawn.
  function renderPaperMeta_safe() {
    if (dom.whoami && state.user) {
      dom.whoami.textContent = state.user.full_name || state.user.email;
      dom.whoami.title = state.user.email;
    }
    if (dom.adminLink) {
      dom.adminLink.classList.toggle("bb-hidden",
        !state.user || state.user.role !== "admin");
    }
  }
}
