/* =========================================================
   AlgoPath — administration console.

   Everything shown here comes from /api/admin/*, which is gated on the
   server by require_admin. This page hides controls a non-admin should not
   see, but that is presentation, not security: the API refuses the calls
   regardless of what the page renders.

   All text from the server is inserted with textContent or escaped before
   it reaches innerHTML. Names and emails are user-supplied data, and a
   console that renders them as markup is an XSS hole aimed squarely at the
   one account that can create users.
   ========================================================= */
export function mountAdminConsole(root, ctx) {
  const { life, api: API, navigate, logout, loginPath } = ctx;
  const { setTimeout, clearTimeout } = life;
  const $ = (id) => document.getElementById(id);

  const dom = {
    who: $("ad-who"),
    notice: $("ad-notice"),
    stats: $("ad-stats"),
    users: $("ad-users"),
    usersEmpty: $("ad-users-empty"),
    audit: $("ad-audit"),
    refresh: $("ad-refresh"),
    signout: $("ad-signout"),

    addToggle: $("ad-add-toggle"),
    addPanel: $("ad-add-panel"),
    addForm: $("ad-add-form"),
    addSubmit: $("ad-add-submit"),
    generate: $("ad-generate"),
    newEmail: $("ad-new-email"),
    newName: $("ad-new-name"),
    newPassword: $("ad-new-password"),
    newRole: $("ad-new-role"),
    newSite: $("ad-new-site"),
    newSiteHint: $("ad-new-site-hint"),
    newMustChange: $("ad-new-must-change"),

    modal: $("ad-modal"),
    modalPanel: $("ad-modal-panel"),
    modalClose: $("ad-modal-close"),
    modalBackdrop: $("ad-modal-backdrop"),
    modalTitle: $("ad-modal-title"),
    modalSub: $("ad-modal-sub"),
    detailStats: $("ad-detail-stats"),
    detailTopics: $("ad-detail-topics"),
    detailDifficulty: $("ad-detail-difficulty"),
    detailPapers: $("ad-detail-papers"),
    detailRecent: $("ad-detail-recent"),
  };

  // Accounts are academy-wide (one per person), so this console lists and
  // creates every account. A site name here marks one of the few accounts that
  // could not be made academy-wide; COURSE_NAMES names the course a new
  // learner is enrolled in.
  const SITE_NAMES = {
    all: "Academy-wide",
    programming: "Technology only",
    turkish: "Turkish only",
    kurdish: "Kurdish only",
    english: "English only",
  };
  const COURSE_NAMES = {
    programming: "the technology courses",
    turkish: "the Turkish course",
    kurdish: "the Kurdish course",
    english: "the English course",
  };

  let me = null;
  let users = [];

  /* ---------- small helpers ---------- */
  function esc(value) {
    const d = document.createElement("div");
    d.textContent = String(value === undefined || value === null ? "" : value);
    return d.innerHTML;
  }

  let noticeTimer = null;
  function notify(message, kind = "ok") {
    dom.notice.textContent = message;
    dom.notice.className = "ad-notice is-visible is-" + kind;
    clearTimeout(noticeTimer);
    if (kind === "ok") {
      noticeTimer = setTimeout(() => dom.notice.classList.remove("is-visible"), 6000);
    }
  }

  function when(iso) {
    if (!iso) return "never";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "—";
    const days = (Date.now() - d.getTime()) / 86400000;
    if (days < 1) return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    if (days < 7) return Math.floor(days) + "d ago";
    return d.toLocaleDateString();
  }

  function bar(label, done, of) {
    const pct = of ? (done / of) * 100 : 0;
    return '<div>' +
      '<div class="ad-bar-head">' +
        '<span class="ad-bar-label">' + esc(label) + "</span>" +
        '<span class="ad-bar-value">' + done + " / " + of + "</span>" +
      "</div>" +
      '<div class="ad-bar-track"><span class="ad-bar-fill" style="width:' + pct + '%"></span></div>' +
    "</div>";
  }

  function statCards(target, rows) {
    target.innerHTML = rows.map((r) =>
      '<div class="ad-stat" title="' + esc(r[2] || "") + '">' +
        '<div class="ad-stat-value">' + esc(r[1]) + "</div>" +
        '<div class="ad-stat-label">' + esc(r[0]) + "</div>" +
      "</div>").join("");
  }

  /* A readable password that is still hard to guess: 4 words of random
     letters plus digits and a symbol, comfortably past the 12-char floor. */
  function generatePassword() {
    const lower = "abcdefghijkmnopqrstuvwxyz";
    const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    const digits = "23456789";
    const symbols = "!@#$%&*?";
    const pick = (set, n) => {
      const out = [];
      const buf = new Uint32Array(n);
      crypto.getRandomValues(buf);
      for (let i = 0; i < n; i++) out.push(set[buf[i] % set.length]);
      return out.join("");
    };
    return `${pick(upper, 1)}${pick(lower, 5)}-${pick(digits, 3)}-${pick(lower, 5)}${pick(symbols, 1)}`;
  }

  /* ---------- tabs ---------- */
  function showView(name) {
    document.querySelectorAll(".ad-view").forEach((v) => {
      v.classList.toggle("bb-hidden", v.id !== "view-" + name);
    });
    document.querySelectorAll(".ad-tab").forEach((t) => {
      t.classList.toggle("is-active", t.dataset.view === name);
    });
    try { localStorage.setItem("algopath-admin-view", name); } catch { /* fine */ }
  }

  document.getElementById("ad-tabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".ad-tab");
    if (tab) showView(tab.dataset.view);
  });

  /* ---------- load ---------- */
  async function loadAll() {
    dom.refresh.disabled = true;
    try {
      // One dashboard call plus the two table feeds. The dashboard endpoint
      // bundles what used to be five requests, because this reloads after
      // every action and five round trips per action reads as a flicker.
      const [dash, list, audit] = await Promise.all([
        API.get("/api/admin/dashboard"),
        API.get("/api/admin/users"),
        API.get("/api/admin/audit?limit=60"),
      ]);
      users = list;
      renderOverview(dash.overview);
      renderChart(dash.days);
      renderLeaderboard(dash.leaderboard);
      renderCohort(dash.weakest_topics, dash.by_difficulty);
      renderUsers(list);
      renderAudit(audit);
    } catch (e) {
      notify(e.detail || "Could not load the console.", "error");
    } finally {
      dom.refresh.disabled = false;
    }
  }

  /* ---------- the 14-day chart ----------
     Hand-built bars rather than a charting library: it is fourteen values,
     and a dependency for that would cost more than it saves. Each column is
     the day's answers, split into the part that was correct and the part
     that was not. */
  function renderChart(days) {
    const host = document.getElementById("ad-chart");
    const peak = Math.max(1, ...days.map((d) => d.answers));

    host.innerHTML = days.map((d) => {
      const h = (d.answers / peak) * 100;
      const rightShare = d.answers ? (d.correct / d.answers) * 100 : 0;
      const title = d.answers
        ? `${d.label}: ${d.answers} answered, ${d.correct} correct, ${d.users} student${d.users === 1 ? "" : "s"}`
        : `${d.label}: nothing answered`;
      return '<div class="ad-col" title="' + esc(title) + '">' +
        '<div class="ad-col-bar" style="height:' + h + '%">' +
          '<div class="ad-col-correct" style="height:' + rightShare + '%"></div>' +
        "</div>" +
        '<div class="ad-col-n">' + (d.answers || "") + "</div>" +
        '<div class="ad-col-label">' + esc(d.label) + "</div>" +
      "</div>";
    }).join("");

    const total = days.reduce((n, d) => n + d.answers, 0);
    if (!total) {
      host.innerHTML = '<div class="ad-empty">No answers recorded in the last 14 days.</div>';
    }
  }

  function renderLeaderboard(rows) {
    const host = document.getElementById("ad-leaderboard");
    if (!rows.length) {
      host.innerHTML = '<tr><td colspan="6" class="ad-empty">No students yet.</td></tr>';
      return;
    }
    host.innerHTML = rows.map((r, i) => {
      const rank = r.answered ? i + 1 : "—";
      return '<tr data-id="' + r.id + '" class="ad-clickable">' +
        '<td class="ad-rank">' + rank + "</td>" +
        '<td><div class="ad-email">' + esc(r.name) + "</div>" +
          '<div class="ad-name">' + esc(r.email) + "</div></td>" +
        '<td class="ad-num"><b>' + r.unaided + "</b></td>" +
        '<td class="ad-num">' + r.answered + "</td>" +
        '<td class="ad-num">' + (r.accuracy === null ? "—" : r.accuracy + "%") + "</td>" +
        '<td class="ad-num">' + r.coverage + "%</td>" +
      "</tr>";
    }).join("");
  }

  document.getElementById("ad-leaderboard").addEventListener("click", async (e) => {
    const row = e.target.closest("tr[data-id]");
    if (!row) return;
    try { await openDetail(Number(row.dataset.id)); }
    catch (err) { notify(err.detail || "Could not open that student.", "error"); }
  });

  function renderCohort(topics, difficulty) {
    const accBar = (r) => {
      const pct = r.accuracy === null ? 0 : r.accuracy;
      const weak = pct < 60;
      return '<div>' +
        '<div class="ad-bar-head">' +
          '<span class="ad-bar-label">' + esc(r.topic) + "</span>" +
          '<span class="ad-bar-value">' +
            (r.accuracy === null ? "no answers" : r.accuracy + "% · " + r.solved + "/" + r.total) +
          "</span>" +
        "</div>" +
        '<div class="ad-bar-track"><span class="ad-bar-fill' + (weak ? " is-weak" : "") +
          '" style="width:' + pct + '%"></span></div>' +
      "</div>";
    };
    document.getElementById("ad-weakest").innerHTML = topics.length
      ? topics.map(accBar).join("")
      : '<div class="ad-empty">Nothing answered yet.</div>';
    document.getElementById("ad-cohort-difficulty").innerHTML =
      difficulty.map(accBar).join("");
  }

  function renderOverview(o) {
    statCards(dom.stats, [
      ["Users", o.users, "Accounts on the system"],
      ["Active", o.active_users, "Accounts that can sign in"],
      ["Administrators", o.admins, ""],
      ["Question bank", o.bank_size, "Questions available to draw from"],
      ["Papers sat", o.papers_sat, "Sittings started across all users"],
      ["Answers recorded", o.answers_recorded, ""],
      ["Overall accuracy", o.overall_accuracy === null ? "—" : o.overall_accuracy + "%",
       "Right answers out of every answer given"],
      ["Active this week", o.active_last_7d, "Users who answered something in the last 7 days"],
    ]);
  }

  function renderUsers(list) {
    dom.usersEmpty.classList.toggle("bb-hidden", list.length > 0);
    dom.users.innerHTML = list.map((u) => {
      const status = !u.is_active
        ? '<span class="ad-pill ad-pill-off">Disabled</span>'
        : u.is_locked
          ? '<span class="ad-pill ad-pill-warn">Locked</span>'
          : '<span class="ad-pill ad-pill-ok">Active</span>';
      const mustChange = u.must_change_password
        ? ' <span class="ad-pill ad-pill-warn">Must change</span>' : "";
      const self = u.id === me.id;

      return "<tr data-id=" + u.id + ">" +
        '<td><div class="ad-email">' + esc(u.email) + "</div>" +
          (u.full_name ? '<div class="ad-name">' + esc(u.full_name) + "</div>" : "") + "</td>" +
        "<td>" + esc(SITE_NAMES[u.site] || u.site) + "</td>" +
        '<td><span class="ad-pill ad-pill-' + esc(u.role) + '">' + esc(u.role) + "</span></td>" +
        "<td>" + status + mustChange + "</td>" +
        '<td class="ad-num">' + u.papers_sat + "</td>" +
        '<td class="ad-num">' + u.answered + "</td>" +
        '<td class="ad-num">' + (u.accuracy === null ? "—" : u.accuracy + "%") + "</td>" +
        "<td>" + (u.current_paper
          ? esc(u.current_paper) + ' <span class="ad-name">' + esc(u.current_score || "") + "</span>"
          : '<span class="ad-name">none</span>') + "</td>" +
        "<td>" + esc(when(u.last_login_at)) + "</td>" +
        '<td><div class="ad-actions">' +
          '<button class="ad-btn ad-btn-sm" data-act="detail">Progress</button>' +
          '<button class="ad-btn ad-btn-sm" data-act="password">Password</button>' +
          (u.is_locked ? '<button class="ad-btn ad-btn-sm" data-act="unlock">Unlock</button>' : "") +
          (self ? "" :
            '<button class="ad-btn ad-btn-sm" data-act="toggle">' +
              (u.is_active ? "Disable" : "Enable") + "</button>" +
            '<button class="ad-btn ad-btn-sm ad-btn-danger" data-act="delete">Delete</button>') +
        "</div></td>" +
      "</tr>";
    }).join("");
  }

  function renderAudit(rows) {
    if (!rows.length) {
      dom.audit.innerHTML = '<tr><td colspan="5" class="ad-empty">Nothing yet.</td></tr>';
      return;
    }
    dom.audit.innerHTML = rows.map((r) => {
      const detail = Object.keys(r.detail || {}).length
        ? Object.entries(r.detail).map(([k, v]) => k + "=" + v).join(", ") : "";
      return "<tr>" +
        "<td>" + esc(when(r.created_at)) + "</td>" +
        "<td>" + esc(r.actor_email || "system") + "</td>" +
        "<td>" + esc(r.action) + "</td>" +
        "<td>" + esc(r.target_email || "—") + "</td>" +
        '<td class="ad-name">' + esc(detail) + "</td>" +
      "</tr>";
    }).join("");
  }

  /* ---------- row actions ---------- */
  dom.users.addEventListener("click", async (e) => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const row = btn.closest("tr");
    const id = Number(row.dataset.id);
    const user = users.find((u) => u.id === id);
    if (!user) return;

    const act = btn.dataset.act;
    try {
      if (act === "detail") {
        await openDetail(id);
      } else if (act === "toggle") {
        await API.patch("/api/admin/users/" + id, { is_active: !user.is_active });
        notify(`${user.email} ${user.is_active ? "disabled" : "enabled"}.`);
        await loadAll();
      } else if (act === "unlock") {
        await API.post("/api/admin/users/" + id + "/unlock");
        notify(`${user.email} unlocked.`);
        await loadAll();
      } else if (act === "password") {
        const suggested = generatePassword();
        const next = window.prompt(
          `New password for ${user.email}\n\n` +
          "At least 12 characters. It is stored as an argon2id hash and cannot be " +
          "read back, so copy it before you press OK.",
          suggested);
        if (!next) return;
        await API.post("/api/admin/users/" + id + "/password",
                       { new_password: next, must_change_password: true });
        notify(`Password reset for ${user.email}. All of their sessions were signed out.`);
        await loadAll();
      } else if (act === "delete") {
        const typed = window.prompt(
          `Delete ${user.email} permanently?\n\n` +
          "Their papers, answers and progress go too. This cannot be undone.\n\n" +
          "Type the email address to confirm:");
        if (typed === null) return;
        if (typed.trim().toLowerCase() !== user.email.toLowerCase()) {
          notify("That did not match — nothing was deleted.", "error");
          return;
        }
        await API.del("/api/admin/users/" + id);
        notify(`${user.email} deleted.`);
        await loadAll();
      }
    } catch (err) {
      notify(err.detail || "That action failed.", "error");
    }
  });

  /* ---------- create ---------- */
  dom.addToggle.addEventListener("click", () => {
    const hidden = dom.addPanel.classList.toggle("bb-hidden");
    dom.addToggle.textContent = hidden ? "+ Add user" : "Cancel";
    if (!hidden) dom.newEmail.focus();
  });

  dom.generate.addEventListener("click", () => {
    dom.newPassword.value = generatePassword();
    dom.newPassword.select();
  });

  dom.newRole.addEventListener("change", () => {
    const admin = dom.newRole.value === "admin";
    dom.newSite.disabled = admin;
    dom.newSiteHint.textContent = admin
      ? "An administrator opens every course with one password."
      : "One account for the whole academy, enrolled in this course.";
  });

  dom.addForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    dom.addSubmit.disabled = true;
    try {
      const created = await API.post("/api/admin/users", {
        email: dom.newEmail.value.trim(),
        full_name: dom.newName.value.trim(),
        password: dom.newPassword.value,
        role: dom.newRole.value,
        // An administrator opens every course; a student is enrolled in the
        // course chosen here (more can be added from the Admin Dashboard).
        site: dom.newRole.value === "admin" ? "all" : dom.newSite.value,
        must_change_password: dom.newMustChange.checked,
      });
      const enrolled = created.role === "admin" ? "" : ` and enrolled them in ${COURSE_NAMES[dom.newSite.value] || "the course"}`;
      notify(`Created ${created.email}${enrolled}. `
        + "Give them the password now — it cannot be shown again.");
      dom.addForm.reset();
      dom.newMustChange.checked = true;
      dom.addPanel.classList.add("bb-hidden");
      dom.addToggle.textContent = "+ Add user";
      await loadAll();
    } catch (err) {
      notify(err.detail || "Could not create that account.", "error");
    } finally {
      dom.addSubmit.disabled = false;
    }
  });

  /* ---------- detail drawer ---------- */
  async function openDetail(id) {
    const d = await API.get("/api/admin/users/" + id);
    const u = d.user;

    dom.modalTitle.textContent = u.full_name || u.email;
    dom.modalSub.textContent =
      `${u.email} · ${u.role} · joined ${new Date(u.created_at).toLocaleDateString()} · ` +
      `last sign-in ${when(u.last_login_at)}`;

    statCards(dom.detailStats, [
      ["Papers sat", u.papers_sat, ""],
      ["Answered", u.answered, "Questions answered across every paper"],
      ["Correct", u.correct, ""],
      ["Revealed", u.revealed, "Questions where the output was unsealed first"],
      ["Accuracy", u.accuracy === null ? "—" : u.accuracy + "%", ""],
      ["Current paper", u.current_score || "—", u.current_paper || "No active paper"],
    ]);

    dom.detailTopics.innerHTML = d.by_topic.map((t) => bar(t.topic, t.solved, t.total)).join("");
    dom.detailDifficulty.innerHTML =
      d.by_difficulty.map((t) => bar(t.topic, t.solved, t.total)).join("");

    dom.detailPapers.innerHTML = d.papers.length
      ? d.papers.map((p) =>
          "<tr><td>" + esc(p.code) + "</td>" +
          "<td>" + esc(new Date(p.created_at).toLocaleString()) + "</td>" +
          '<td class="ad-num">' + p.answered + " / " + p.size + "</td>" +
          '<td class="ad-num">' + p.unaided + "</td>" +
          '<td class="ad-num">' + p.revealed + "</td>" +
          "<td>" + (p.is_active
            ? '<span class="ad-pill ad-pill-ok">Current</span>'
            : (p.completed_at ? "Finished" : "Set aside")) + "</td></tr>").join("")
      : '<tr><td colspan="6" class="ad-empty">No papers yet.</td></tr>';

    dom.detailRecent.innerHTML = d.recent.length
      ? d.recent.map((r) => {
          const cls = r.revealed ? "rev" : (r.is_correct ? "ok" : "no");
          const mark = r.revealed ? "👁" : (r.is_correct ? "✓" : "✗");
          return '<div class="ad-activity-row">' +
            '<span class="ad-activity-mark ' + cls + '">' + mark + "</span>" +
            '<span class="ad-activity-title">' + esc(r.title) +
              ' <span class="ad-name">· ' + esc(r.topic) + "</span></span>" +
            '<span class="ad-activity-when">' + esc(when(r.answered_at)) + "</span>" +
          "</div>";
        }).join("")
      : '<div class="ad-empty">Nothing answered yet.</div>';

    dom.modal.classList.remove("bb-hidden");
    dom.modalClose.focus();
  }

  const closeDetail = () => dom.modal.classList.add("bb-hidden");
  dom.modalClose.addEventListener("click", closeDetail);
  dom.modalBackdrop.addEventListener("click", closeDetail);
  life.on(document, "keydown", (e) => {
    if (e.key === "Escape" && !dom.modal.classList.contains("bb-hidden")) closeDetail();
  });

  dom.refresh.addEventListener("click", loadAll);
  dom.signout.addEventListener("click", async () => {
    await logout();
    navigate(loginPath, { replace: true });
  });

  /* ---------- boot ---------- */
  (async () => {
    me = ctx.user;
    if (!me) return;
    dom.who.textContent = me.full_name || me.email;
    dom.who.title = me.email;

    // Come back to the tab you were on, so a refresh after editing a user
    // does not throw you back to the dashboard.
    let view = "dashboard";
    try { view = localStorage.getItem("algopath-admin-view") || "dashboard"; } catch { /* fine */ }
    if (document.getElementById("view-" + view)) showView(view);

    await loadAll();
  })();
}
