/* =========================================================
   AIGoPath — reference library detail page.

   One renderer for a single Python Fundamentals concept, Objects & Data
   Model concept or Python library — previously three identical copies
   (concept.js, oop-concept.js, library.js). Each entry has its own route,
   so the browser Back button returns to the list.
   ========================================================= */
import { highlightCode } from "./python-highlight.js";

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function exampleHTML(ex) {
  const outHTML = escapeHtml(ex.output).replace(/\n/g, "<br>");
  return (
    '<div class="fc-demo">' +
      '<div class="fc-demo-label">' + escapeHtml(ex.label) + "</div>" +
      '<div class="code-display-box">' +
        '<div class="code-display-topbar fc-codebar">' +
          '<span class="window-dot dot-red"></span>' +
          '<span class="window-dot dot-yellow"></span>' +
          '<span class="window-dot dot-green"></span>' +
          '<span class="code-filename">example.py</span>' +
          '<button class="fc-copy" type="button">Copy</button>' +
        "</div>" +
        '<pre class="python-code"><code>' + highlightCode(ex.code) + "</code></pre>" +
        '<div class="vsc-terminal" style="display:none;">' +
          '<div class="vsc-terminal-bar"><div class="vsc-terminal-tabs">' +
            '<span class="vsc-terminal-dot vsc-dot-red"></span>' +
            '<span class="vsc-terminal-dot vsc-dot-yellow"></span>' +
            '<span class="vsc-terminal-dot vsc-dot-green"></span>' +
            '<span class="vsc-terminal-tab-label">TERMINAL</span></div>' +
            '<span class="vsc-terminal-cmd">python&nbsp;example.py</span></div>' +
          '<div class="vsc-terminal-body">' +
            '<div class="vsc-terminal-prompt-row"><span class="vsc-term-ps">PS</span>' +
              '<span class="vsc-term-path">&nbsp;C:\\AIGoPath&gt;</span>' +
              '<span class="vsc-term-cmd">&nbsp;python example.py</span></div>' +
            '<div class="vsc-terminal-output">' + outHTML + "</div>" +
            '<div class="vsc-terminal-cursor-row"><span class="vsc-term-ps">PS</span>' +
              '<span class="vsc-term-path">&nbsp;C:\\AIGoPath&gt;</span>' +
              '<span class="vsc-terminal-cursor">▋</span></div>' +
          "</div>" +
        "</div>" +
      "</div>" +
      '<button class="fc-run" type="button">▶ Run Code</button>' +
    "</div>"
  );
}

function fallbackCopy(text, done) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); done(); } catch { /* ignore */ }
  ta.remove();
}

/**
 * @param {HTMLElement} root
 * @param {{ params: { id?: string }, life: import("../../shared/legacy/lifecycle").Lifecycle, reference: {
 *   items: Array<any>, listPath: string, section: string, noun: string, nounPlural: string,
 *   whyLabel: string, stripParens: boolean,
 * } }} ctx
 */
export function mountReferenceDetail(root, ctx) {
  const { items, listPath, section, noun, nounPlural, whyLabel, stripParens } = ctx.reference;
  const { setTimeout } = ctx.life;
  const detailView = root.querySelector("#fc-detail");
  if (!detailView) return;

  const detailURL = (id) => listPath + "/" + encodeURIComponent(id);

  function renderDetail(entry) {
    const idx = items.indexOf(entry);
    const prev = items[idx - 1];
    const next = items[idx + 1];
    const standsName = stripParens ? entry.name.replace(/\(\)$/, "") : entry.name;

    document.title = entry.name + " · " + section + " — OS Academy";

    detailView.innerHTML =
      '<a class="fc-back" href="' + listPath + '">← All ' + escapeHtml(nounPlural) + "</a>" +
      '<div class="fc-detail-head">' +
        '<h1 class="fc-detail-name">' + escapeHtml(entry.name) + "</h1>" +
        '<span class="fc-detail-tag">' + escapeHtml(entry.tag) + "</span>" +
      "</div>" +
      '<p class="fc-detail-stands"><strong>' + escapeHtml(standsName) + "</strong> stands for <strong>" + escapeHtml(entry.stands) + "</strong></p>" +

      '<div class="fc-section">' +
        '<h2><span class="fc-ico" aria-hidden="true">💡</span> What is it?</h2>' +
        "<p>" + escapeHtml(entry.what) + "</p>" +
        "<p><strong>" + escapeHtml(whyLabel) + "</strong> " + escapeHtml(entry.why) + "</p>" +
      "</div>" +

      '<div class="fc-section">' +
        '<h2><span class="fc-ico" aria-hidden="true">🛠️</span> How &amp; when to use it</h2>' +
        "<p><strong>How:</strong> " + escapeHtml(entry.how) + "</p>" +
        "<p><strong>When:</strong> " + escapeHtml(entry.when) + "</p>" +
      "</div>" +

      '<div class="fc-section">' +
        '<h2><span class="fc-ico" aria-hidden="true">⚠️</span> Common beginner mistakes</h2>' +
        '<ul class="fc-mistakes">' + entry.mistakes.map((m) => "<li>" + escapeHtml(m) + "</li>").join("") + "</ul>" +
      "</div>" +

      '<div class="fc-section">' +
        '<h2><span class="fc-ico" aria-hidden="true">▶️</span> Try it yourself</h2>' +
        entry.examples.map(exampleHTML).join("") +
      "</div>" +

      '<nav class="fc-pager" aria-label="' + escapeHtml(nounPlural) + '">' +
        (prev
          ? '<a class="fc-pager-btn" href="' + detailURL(prev.id) + '">' +
              '<span class="fc-pg-label">← Previous</span>' +
              '<span class="fc-pg-name">' + escapeHtml(prev.name) + "</span></a>"
          : '<button class="fc-pager-btn" type="button" disabled><span class="fc-pg-label">← Previous</span><span class="fc-pg-name">—</span></button>') +
        (next
          ? '<a class="fc-pager-btn" href="' + detailURL(next.id) + '">' +
              '<span class="fc-pg-label">Next →</span>' +
              '<span class="fc-pg-name">' + escapeHtml(next.name) + "</span></a>"
          : '<button class="fc-pager-btn" type="button" disabled><span class="fc-pg-label">Next →</span><span class="fc-pg-name">—</span></button>') +
      "</nav>";

    detailView.classList.add("is-open");
  }

  function renderNotFound(id) {
    document.title = noun + " not found — OS Academy";
    detailView.innerHTML =
      '<a class="fc-back" href="' + listPath + '">← All ' + escapeHtml(nounPlural) + "</a>" +
      '<div class="fc-section">' +
        '<h1><span class="fc-ico" aria-hidden="true">🤔</span> ' + escapeHtml(noun) + " not found</h1>" +
        "<p>We couldn't find a " + escapeHtml(noun.toLowerCase()) + " called <code>" + escapeHtml(id || "") + "</code>.</p>" +
        '<p><a class="fc-card-open" href="' + listPath + '">Browse all ' + escapeHtml(nounPlural) + " →</a></p>" +
      "</div>";
    detailView.classList.add("is-open");
  }

  // Run / Copy inside the showcase (event delegation)
  detailView.addEventListener("click", (e) => {
    const runBtn = e.target.closest(".fc-run");
    if (runBtn) {
      const box = runBtn.previousElementSibling; // .code-display-box
      const term = box && box.querySelector(".vsc-terminal");
      if (term) {
        term.style.display = "block";
        runBtn.textContent = "✓ Output shown";
        setTimeout(() => { runBtn.textContent = "▶ Run Again"; }, 1200);
      }
      return;
    }
    const copyBtn = e.target.closest(".fc-copy");
    if (copyBtn) {
      const codeEl = copyBtn.closest(".code-display-box").querySelector("code");
      // The highlighter renders spaces as &nbsp; so indentation survives;
      // textContent resolves those to U+00A0, which a Python interpreter
      // rejects, so they are turned back into ordinary spaces.
      const text = codeEl ? codeEl.textContent.replace(/\u00a0/g, " ") : "";
      const done = () => {
        copyBtn.textContent = "✓ Copied";
        copyBtn.classList.add("is-copied");
        setTimeout(() => { copyBtn.textContent = "Copy"; copyBtn.classList.remove("is-copied"); }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
      } else {
        fallbackCopy(text, done);
      }
    }
  });

  const id = ctx.params.id;
  const entry = items.find((c) => c.id === id);
  if (entry) renderDetail(entry);
  else renderNotFound(id);
}
