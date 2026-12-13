(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     HERO & PROFILE HYDRATION
     ------------------------------------------------------------------------ */
  function hydrateHero() {
    const p = DATA.profile;
    $("#hero-role-pill").textContent = p.role;
    $("#hero-location-meta").innerHTML = `${escapeHtml(p.location)}<br />STATUS: ACTIVE`;
    $("#hero-vertical-tagline").textContent = p.verticalBanner;
    $("#hero-code-id").textContent = p.codeId;
    $("#hero-short-handle").textContent = p.shortHandle;
    $("#hero-tagline").textContent = p.tagline;
    $("#hero-full-name").textContent = p.name;
    $("#hero-stat-label").textContent = p.heroStatLabel;
    $("#hero-stat-value").textContent = p.heroStatValue;
    $("#hero-level").textContent = p.level;
    $("#hero-sub-meta").textContent = p.heroSubMeta;
    $("#hero-bio-text").textContent = p.bio;

    const totalStars = 6;
    const filled = Math.max(0, Math.min(totalStars, p.heroStars));
    $("#hero-stars").innerHTML =
      "★".repeat(filled) + `<span class="is-dim">${"★".repeat(totalStars - filled)}</span>`;
    $("#hero-stars").setAttribute("aria-label", `Skill rank ${filled} out of ${totalStars}`);
  }

  /* ------------------------------------------------------------------------
     AURES-OS SPOTLIGHT & TABS
     ------------------------------------------------------------------------ */
  function renderAuresTab(tabKey) {
    const a = DATA.auresOS;
    const panel = $("#aures-panel");

    if (tabKey === "overview") {
      panel.innerHTML = `
        <ul class="aures-list">
          ${a.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      `;
    } else if (tabKey === "specs") {
      panel.innerHTML = `
        <div class="aures-specs-grid">
          ${a.specs
            .map(
              (s) => `
            <div class="spec-cell">
              <div class="spec-cell__label">${escapeHtml(s.label)}</div>
              <div class="spec-cell__val">${escapeHtml(s.value)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    } else if (tabKey === "packages") {
      panel.innerHTML = `
        <div class="aures-specs-grid">
          ${a.isoPackages
            .map(
              (item) => `
            <div class="spec-cell">
              <div class="spec-cell__label">${escapeHtml(item.pkg)}</div>
              <div class="spec-cell__val">${escapeHtml(item.role)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }
  }

  function hydrateAuresOS() {
    const a = DATA.auresOS;
    $("#aures-status-banner").textContent = `FEATURED PROJECT // ${a.status}`;
    $("#aures-title").textContent = a.codename;
    $("#aures-version").textContent = a.version;
    $("#aures-tagline").textContent = a.tagline;
    $("#aures-arch-badge").textContent = a.architecture.toUpperCase();
    $("#aures-repo-link").href = a.downloadUrl;

    $("#aures-ascii-art").innerHTML = [
      `<span class="red">   ___   __  __ ____  _____ ____    ___  ____  </span>`,
      `<span class="red">  / _ | / / / // __ \\/ ___// __/   / _ \\/ __/  </span>`,
      `<span class="red"> / __ |/ /_/ // /_/ / /___/\\ \\    / // /\\ \\    </span>`,
      `<span class="red">/_/ |_|\\____//_.___/\\___//___/    \\___/___/    </span>`,
      ``,
      `<span class="red">OS:</span>        ${escapeHtml(a.codename)} (${escapeHtml(a.architecture)})`,
      `<span class="red">BASE:</span>      ${escapeHtml(a.base)}`,
      `<span class="red">DE:</span>        ${escapeHtml(a.desktop)}`,
      `<span class="red">INSTALLER:</span> ${escapeHtml(a.installer)}`,
      `<span class="red">REQ:</span>       ${escapeHtml(a.requirements)}`,
      `<span class="red">DEV-KIT:</span>   gcc/g++, python3, openjdk, codium, docker, node`,
      `<span class="red">SEC-KIT:</span>   wireshark, nmap, ghidra, hashcat, burpsuite`
    ].join("\n");

    renderAuresTab("overview");

    $$(".aures-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".aures-tab-btn").forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        renderAuresTab(btn.dataset.auresTab);
      });
    });
  }

  /* ------------------------------------------------------------------------
     CTF CRYPTOGRAPHY WRITEUPS READER
     ------------------------------------------------------------------------ */
  function renderWriteupReader(w) {
    const reader = $("#writeup-reader");
    reader.innerHTML = `
      <div class="writeup-reader__head">
        <div class="writeup-reader__meta">
          <span class="project-code">${escapeHtml(w.code)}</span>
          <span class="ctf-rank-tag">${escapeHtml(w.difficulty)}</span>
          <span class="rail-meta">${escapeHtml(w.event)}</span>
        </div>
        <h3 class="writeup-reader__title">${escapeHtml(w.title)}</h3>
        <p class="writeup-reader__summary">${escapeHtml(w.summary)}</p>
        <div class="tag-row">
          ${w.tags.map((t) => `<span class="stack-tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>

      <div class="writeup-reader__section">
        <div class="writeup-label">// VULNERABILITY</div>
        <p class="writeup-text">${escapeHtml(w.vulnerability)}</p>
      </div>

      <div class="writeup-reader__section">
        <div class="writeup-label">// MATHEMATICAL WALKTHROUGH</div>
        <ol class="writeup-math-list">
          ${w.mathWalkthrough.map((step) => `<li><code>${escapeHtml(step)}</code></li>`).join("")}
        </ol>
      </div>

      <div class="writeup-reader__code-wrap">
        <div class="writeup-code-bar">
          <span><span class="dot-crimson"></span>solve.py</span>
          <div class="writeup-code-actions">
            <button type="button" class="copy-chip" id="copy-writeup-code">COPY SOLVE</button>
            <button type="button" class="copy-chip" id="term-writeup-btn">&gt;_ TERMINAL</button>
          </div>
        </div>
        <pre class="writeup-code"><code>${escapeHtml(w.exploitCode)}</code></pre>
      </div>
    `;

    $("#copy-writeup-code").addEventListener("click", () => copyText(w.exploitCode, `${w.code} SOLVE`));
    $("#term-writeup-btn").addEventListener("click", () => openTerminal(`writeups ${w.id}`));
  }

  function renderWriteupsList(items, list) {
    list.innerHTML = items
      .map(
        (w, idx) => `
      <button
        type="button"
        class="writeup-nav-card ${idx === 0 ? "is-active" : ""}"
        role="tab"
        aria-selected="${idx === 0 ? "true" : "false"}"
        data-writeup-id="${escapeHtml(w.id)}"
      >
        <div class="writeup-nav-card__top">
          <span class="project-code">${escapeHtml(w.code)}</span>
          <span class="project-cat">${escapeHtml(w.category || "CRYPTO")} · ${escapeHtml(w.difficulty)}</span>
        </div>
        <div class="writeup-nav-card__title">${escapeHtml(w.title)}</div>
        <div class="writeup-nav-card__tags">${escapeHtml(w.tags.join(" · "))}</div>
      </button>
    `
      )
      .join("");

    renderWriteupReader(items[0]);

    $$(".writeup-nav-card", list).forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = items.find((w) => w.id === btn.dataset.writeupId);
        if (!chosen) return;
        $$(".writeup-nav-card", list).forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        renderWriteupReader(chosen);
      });
    });
  }

  function hydrateWriteups() {
    const items = DATA.ctf.cryptoWriteups || [];
    const list = $("#writeups-list");
    const filtersEl = $("#writeup-filters");
    if (!items.length || !list) return;

    const categories = ["ALL", ...new Set(items.map((w) => w.category).filter(Boolean))];
    if (filtersEl) {
      filtersEl.innerHTML = categories
        .map((cat, idx) => {
          const count = cat === "ALL" ? items.length : items.filter((w) => w.category === cat).length;
          return `
            <button
              type="button"
              class="writeup-filter-btn ${idx === 0 ? "is-active" : ""}"
              role="tab"
              aria-selected="${idx === 0 ? "true" : "false"}"
              data-filter-cat="${escapeHtml(cat)}"
            >
              ${escapeHtml(cat)} (${count})
            </button>
          `;
        })
        .join("");

      $$(".writeup-filter-btn", filtersEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          const cat = btn.dataset.filterCat;
          const filtered = cat === "ALL" ? items : items.filter((w) => w.category === cat);
          if (!filtered.length) return;
          $$(".writeup-filter-btn", filtersEl).forEach((b) => {
            b.classList.remove("is-active");
            b.setAttribute("aria-selected", "false");
          });
          btn.classList.add("is-active");
          btn.setAttribute("aria-selected", "true");
          renderWriteupsList(filtered, list);
        });
      });
    }

    renderWriteupsList(items, list);
  }

  /* ------------------------------------------------------------------------
     CTF & COMPETITIVE PROGRAMMING
     ------------------------------------------------------------------------ */
  function hydrateArena() {
    const ctf = DATA.ctf;
    $("#ctf-team-name").textContent = `TEAM // ${ctf.teamName}`;

    $("#ctf-mini-stats").innerHTML = ctf.stats
      .map(
        (s) => `
      <div class="ctf-mini-stat">
        <div class="ctf-mini-stat__val">${escapeHtml(s.value)}</div>
        <div class="ctf-mini-stat__lbl">${escapeHtml(s.label)}</div>
      </div>
    `
      )
      .join("");

    $("#ctf-category-bars").innerHTML = ctf.categoryBreakdown
      .map(
        (c) => `
      <div>
        <div class="skill-bar__row">
          <span>${escapeHtml(c.name)}</span>
          <span>${c.pct}%</span>
        </div>
        <div class="skill-bar__track">
          <div class="skill-bar__fill" style="width: ${c.pct}%"></div>
        </div>
      </div>
    `
      )
      .join("");

    const tracksEl = $("#ctf-events-list");
    if (tracksEl && Array.isArray(ctf.cryptoTracks)) {
      tracksEl.innerHTML = ctf.cryptoTracks
        .map(
          (tr) => `
        <article class="ctf-event-card">
          <div class="ctf-event-card__top">
            <span class="ctf-event-card__name">${escapeHtml(tr.name)}</span>
            <span class="ctf-rank-tag">${escapeHtml(tr.tag)}</span>
          </div>
          <div class="ctf-event-card__meta">${escapeHtml(tr.meta)}</div>
          <p class="ctf-event-card__note">${escapeHtml(tr.note)}</p>
        </article>
      `
        )
        .join("");
    }

    // Competitive Programming
    const cp = DATA.competitiveProgramming;
    $("#cp-handle").textContent = `HANDLE // ${cp.primaryHandle}`;
    $("#cp-primary-lang").textContent = cp.languages.slice(0, 2).join(" // ");
    $("#cp-primary-rating").textContent = cp.platforms[0].rating.split(" ")[0];

    $("#cp-platforms").innerHTML = cp.platforms
      .map(
        (pl) => `
      <div class="cp-platform-row">
        <strong>${escapeHtml(pl.name)}</strong>
        <span>${escapeHtml(pl.rating)}</span>
        <span class="ctf-rank-tag" style="background: var(--black);">${escapeHtml(pl.solved)}</span>
      </div>
    `
      )
      .join("");

    $("#cp-strengths-list").innerHTML = cp.strengths
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
  }

  /* ------------------------------------------------------------------------
     EDUCATION & CERTIFICATIONS
     ------------------------------------------------------------------------ */
  function hydrateEducation() {
    $("#edu-grid").innerHTML = DATA.educationAndCerts
      .map(
        (item) => `
      <article class="edu-card">
        <div class="edu-card__head">
          <span class="edu-type-badge">${escapeHtml(item.type)}</span>
          <span class="edu-period">${escapeHtml(item.period)}</span>
        </div>
        <h3 class="edu-card__title">${escapeHtml(item.title)}</h3>
        <div class="edu-card__org">${escapeHtml(item.org)}</div>
        <p class="edu-card__details">${escapeHtml(item.details)}</p>
      </article>
    `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     CONTACT & HANDLES + CLIPBOARD TOAST
     ------------------------------------------------------------------------ */
  let toastTimer;
  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} COPIED`);
    } catch {
      showToast(`${label}: ${text}`);
    }
  }

  function hydrateContact() {
    const p = DATA.profile;
    $("#contact-availability").textContent = p.availability;
    $("#contact-email").textContent = p.links.email;
    $("#contact-pgp").textContent = p.pgpFingerprint;

    $("#copy-email-btn").addEventListener("click", () => copyText(p.links.email, "EMAIL"));
    $("#copy-pgp-btn").addEventListener("click", () => copyText(p.pgpFingerprint, "PGP FINGERPRINT"));

    const handles = [
      { label: "GITHUB", url: p.links.github },
      { label: "CRYPTOHACK", url: p.links.cryptohack },
      { label: "CTFTIME", url: p.links.ctftime },
      { label: "CODEFORCES", url: p.links.codeforces },
      { label: "LINKEDIN", url: p.links.linkedin },
      { label: "AURESOS ISO", url: DATA.auresOS.downloadUrl }
    ];

    $("#handles-grid").innerHTML = handles
      .map(
        (h) => `
      <a href="${escapeHtml(h.url)}" target="_blank" rel="noopener noreferrer" class="handle-link">
        <span>${escapeHtml(h.label)}</span>
        <span>↗</span>
      </a>
    `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     NAVIGATION SYNC (Top Tabs + Side Rail)
     ------------------------------------------------------------------------ */
  function setActiveNav(sectionId) {
    $$("[data-nav]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.nav === sectionId);
    });
  }

  function setupScrollSpy() {
    const ids = ["overview", "aures-os", "arena", "writeups", "education", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible && visible.target.id) {
          setActiveNav(visible.target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    ids.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE TERMINAL HUD
     ------------------------------------------------------------------------ */
  const termDrawer = $("#terminal-drawer");
  const termOutput = $("#terminal-output");
  const termInput = $("#terminal-input");
  const cmdHistory = [];
  let historyIdx = -1;

  function appendTermLine(text, cls = "") {
    const div = document.createElement("div");
    div.className = `term-line ${cls}`.trim();
    div.textContent = text;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function runCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    cmdHistory.unshift(trimmed);
    historyIdx = -1;
    appendTermLine(`amine@brik-sec:~$ ${trimmed}`, "term-line--cmd");

    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);
    const p = DATA.profile;
    const a = DATA.auresOS;

    switch (cmd) {
      case "help":
        appendTermLine(
          [
            "AVAILABLE COMMANDS:",
            "  whoami     — Identity & academic status",
            "  neofetch   — AuresOS system summary card",
            "  aures      — AuresOS project details & specs",
            "  ctf        — Capture The Flag record & categories",
            "  writeups   — CTF cryptography writeups (optional: writeups <id>)",
            "  cp         — Competitive programming ratings & topics",
            "  edu        — Education & certifications log",
            "  pgp        — Email & PGP fingerprint",
            "  goto <id>  — Jump to section (overview|aures-os|arena|writeups|education|contact)",
            "  clear      — Clear terminal buffer"
          ].join("\n")
        );
        break;

      case "whoami":
        appendTermLine(`${p.name} (${p.role})\n${p.tagline}\n${p.bio}`);
        break;

      case "neofetch":
        appendTermLine(
          [
            `OS:        ${a.codename} (${a.version})`,
            `ARCH:      ${a.architecture}`,
            `BASE:      ${a.base}`,
            `DESKTOP:   ${a.desktop}`,
            `INSTALLER: ${a.installer}`,
            `HOST:      ${p.name} [${p.level}]`
          ].join("\n")
        );
        break;

      case "aures":
        appendTermLine(
          [
            `[${a.codename}] — ${a.status}`,
            a.tagline,
            "",
            ...a.highlights.map((h) => ` * ${h}`),
            "",
            ...a.specs.map((s) => ` ${s.label.padEnd(14, " ")}: ${s.value}`)
          ].join("\n")
        );
        break;

      case "projects":
        appendTermLine(
          `SOLE FEATURED PROJECT: ${a.codename} (${a.version})\n${a.tagline}\nRun 'aures' for full specs.`
        );
        break;

      case "writeups":
      case "crypto": {
        const list = DATA.ctf.cryptoWriteups || [];
        const query = args[0];
        if (query) {
          const match = list.find(
            (w) => w.id.toLowerCase() === query || w.code.toLowerCase() === query
          );
          if (match) {
            appendTermLine(
              [
                `[${match.code}] ${match.title} (${match.category || "CRYPTO"} · ${match.difficulty})`,
                `TRACK: ${match.event}`,
                `VULNERABILITY: ${match.vulnerability}`,
                "",
                ...match.mathWalkthrough.map((step, i) => ` ${i + 1}. ${step}`)
              ].join("\n")
            );
          } else {
            appendTermLine(`Writeup '${query}' not found. Try: ${list.map((w) => w.id).join(", ")}`, "term-line--muted");
          }
        } else {
          appendTermLine(
            [
              `CTF CRYPTOGRAPHY WRITEUPS (${list.length}):`,
              ...list.map((w) => ` * [${w.code}] (${w.id}) ${w.title}`),
              "",
              "Tip: run 'writeups <id>' (e.g. 'writeups aes-gcm-forbidden') to view walkthrough."
            ].join("\n")
          );
        }
        break;
      }

      case "ctf":
        appendTermLine(
          [
            `TEAM: ${DATA.ctf.teamName}`,
            `ROLES: ${DATA.ctf.primaryRoles.join(" · ")}`,
            ...DATA.ctf.stats.map((s) => ` * ${s.label}: ${s.value}`),
            "",
            "CATEGORIES:",
            ...DATA.ctf.categoryBreakdown.map((c) => ` * ${c.name} — ${c.pct}%`),
            "",
            "CRYPTO FOCUS TRACKS:",
            ...(DATA.ctf.cryptoTracks || []).map((t) => ` * [${t.tag}] ${t.name} (${t.meta})`),
            "",
            "Tip: run 'writeups' to read CTF cryptography writeups."
          ].join("\n")
        );
        break;

      case "cp":
        appendTermLine(
          [
            `HANDLE: ${DATA.competitiveProgramming.primaryHandle}`,
            ...DATA.competitiveProgramming.platforms.map(
              (pl) => ` * ${pl.name}: ${pl.rating} (${pl.solved})`
            ),
            `LANGUAGES: ${DATA.competitiveProgramming.languages.join(", ")}`
          ].join("\n")
        );
        break;

      case "edu":
        appendTermLine(
          DATA.educationAndCerts
            .map((ed) => `[${ed.period}] ${ed.title} @ ${ed.org}`)
            .join("\n")
        );
        break;

      case "contact":
      case "pgp":
        appendTermLine(
          `EMAIL: ${p.links.email}\nPGP:   ${p.pgpFingerprint}\nGITHUB:${p.links.github}`
        );
        break;

      case "goto": {
        const target = args[0];
        const el = target ? document.getElementById(target) : null;
        if (el) {
          closeTerminal();
          el.scrollIntoView({ behavior: "smooth" });
        } else {
          appendTermLine("Usage: goto <overview|aures-os|arena|writeups|education|contact>", "term-line--muted");
        }
        break;
      }

      case "clear":
        termOutput.innerHTML = "";
        break;

      default:
        appendTermLine(`Command not found: '${cmd}'. Type 'help' for commands.`, "term-line--muted");
    }
  }

  function openTerminal(initialCmd = null) {
    termDrawer.classList.add("is-open");
    if (termOutput.childElementCount === 0) {
      appendTermLine("BRIK-SH v1.0 // BRIK Mohamed Amine Cybersecurity Portfolio HUD", "term-line--muted");
      appendTermLine("Type 'help' or click a command chip above.", "term-line--muted");
    }
    if (initialCmd) runCommand(initialCmd);
    setTimeout(() => termInput.focus(), 40);
  }

  function closeTerminal() {
    termDrawer.classList.remove("is-open");
  }

  function setupTerminal() {
    $("#open-terminal-btn").addEventListener("click", () => openTerminal());
    $("#hero-terminal-btn").addEventListener("click", () => openTerminal("neofetch"));
    $("#inspect-aures-btn").addEventListener("click", () => openTerminal("aures"));
    $("#ctf-terminal-btn").addEventListener("click", () => openTerminal("ctf"));
    $("#cp-terminal-btn").addEventListener("click", () => openTerminal("cp"));
    $("#close-terminal-btn").addEventListener("click", closeTerminal);

    termDrawer.addEventListener("click", (e) => {
      if (e.target === termDrawer) closeTerminal();
    });

    $$(".term-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        runCommand(chip.dataset.cmd);
        termInput.focus();
      });
    });

    $("#terminal-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = termInput.value;
      termInput.value = "";
      runCommand(val);
    });

    termInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (historyIdx + 1 < cmdHistory.length) {
          historyIdx += 1;
          termInput.value = cmdHistory[historyIdx];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIdx > 0) {
          historyIdx -= 1;
          termInput.value = cmdHistory[historyIdx];
        } else {
          historyIdx = -1;
          termInput.value = "";
        }
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && termDrawer.classList.contains("is-open")) {
        closeTerminal();
      } else if (
        (e.key === "`" || e.key === "~" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) &&
        document.activeElement !== termInput
      ) {
        e.preventDefault();
        if (termDrawer.classList.contains("is-open")) closeTerminal();
        else openTerminal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  hydrateHero();
  hydrateAuresOS();
  hydrateArena();
  hydrateWriteups();
  hydrateEducation();
  hydrateContact();
  setupScrollSpy();
  setupTerminal();
})();
