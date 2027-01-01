/* ==========================================================================
   VBA 131 Matematik I — İnteraktif Çalışma Rehberi Uygulama Mantığı
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "vba131_study_state_v1";
  const PAGE_SIZE = 30;

  const FONT_STEPS = [90, 100, 110, 120, 130];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          theme: parsed.theme === "dark" ? "dark" : "light",
          fontScale: FONT_STEPS.includes(parsed.fontScale) ? parsed.fontScale : 100,
          readSections: parsed.readSections || {},
          masteredQuestions: parsed.masteredQuestions || {},
          quizAnswers: parsed.quizAnswers || {}
        };
      }
    } catch (_) { /* ignore storage errors */ }
    return {
      theme: "light",
      fontScale: 100,
      readSections: {},
      masteredQuestions: {},
      quizAnswers: {}
    };
  }

  function applyFontScale(scale) {
    state.fontScale = scale;
    const basePx = (16.5 * scale) / 100;
    document.documentElement.style.fontSize = `${basePx}px`;
    const lbl = document.getElementById("font-size-label");
    if (lbl) lbl.textContent = `${scale}%`;
    saveState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) { /* ignore quota errors */ }
  }

  const state = loadState();
  let currentView = "hafta10";

  // Filter state for Questions view
  const qFilter = {
    week: "all",
    category: "all",
    topic: "all",
    mastery: "all",
    search: "",
    limit: PAGE_SIZE
  };

  /* ------------------------------------------------------------------------
     Data Access Helpers
     ------------------------------------------------------------------------ */
  function getData() {
    const d = window.VBA131_DATA || {};
    const h10Konu = d.hafta10Konu || null;
    const h11Konu = d.hafta11Konu || null;
    const h12Konu = d.hafta12Konu || null;
    const h13Konu = d.hafta13Konu || null;
    const h10Sorular = Array.isArray(d.hafta10Sorular) ? d.hafta10Sorular : [];
    const h11Sorular = Array.isArray(d.hafta11Sorular) ? d.hafta11Sorular : [];
    const h12Sorular = Array.isArray(d.hafta12Sorular) ? d.hafta12Sorular : [];
    const h13Sorular = Array.isArray(d.hafta13Sorular) ? d.hafta13Sorular : [];
    const allSorular = h10Sorular.concat(h11Sorular, h12Sorular, h13Sorular);
    return { h10Konu, h11Konu, h12Konu, h13Konu, h10Sorular, h11Sorular, h12Sorular, h13Sorular, allSorular };
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(str) {
    if (!str) return "";
    // Preserve KaTeX delimiters while escaping HTML and supporting **bold**, *italic*, `code` and line breaks
    let safe = escapeHtml(str);
    safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
    safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/(^|[^\*])\*([^\*\n]+?)\*(?!\*)/g, "$1<em>$2</em>");
    safe = safe.replace(/\n/g, "<br>");
    return safe;
  }

  function formatDisplayMath(latex) {
    if (!latex) return "";
    const trimmed = String(latex).trim();
    if (
      (trimmed.startsWith("$$") && trimmed.endsWith("$$")) ||
      (trimmed.startsWith("\\[") && trimmed.endsWith("\\]")) ||
      (trimmed.startsWith("$") && trimmed.endsWith("$"))
    ) {
      return escapeHtml(trimmed);
    }
    return `$$${escapeHtml(trimmed)}$$`;
  }

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false,
        strict: false
      });
    } catch (_) { /* graceful fallback */ }
  }

  /* ------------------------------------------------------------------------
     Theme Management
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    document.querySelectorAll(".theme-icon").forEach((el) => {
      el.textContent = isDark ? "☀️" : "🌙";
    });
    const txt = document.getElementById("theme-toggle-text");
    if (txt) txt.textContent = isDark ? "Aydınlık Tema" : "Karanlık Tema";
    saveState();
    if (window.VBA131_VISUALS && typeof window.VBA131_VISUALS.rerenderAll === "function") {
      window.VBA131_VISUALS.rerenderAll();
    }
  }

  /* ------------------------------------------------------------------------
     Progress Calculation & Sidebar Sublists
     ------------------------------------------------------------------------ */
  function getAllQuizzes(data) {
    const quizzes = [];
    [data.h10Konu, data.h11Konu, data.h12Konu, data.h13Konu].forEach((wk) => {
      if (!wk || !Array.isArray(wk.sections)) return;
      wk.sections.forEach((sec) => {
        if (Array.isArray(sec.quiz)) {
          sec.quiz.forEach((q) => quizzes.push(q));
        }
      });
    });
    return quizzes;
  }

  function updateProgressUI() {
    const data = getData();
    const h10Secs = (data.h10Konu && data.h10Konu.sections) || [];
    const h11Secs = (data.h11Konu && data.h11Konu.sections) || [];
    const h12Secs = (data.h12Konu && data.h12Konu.sections) || [];
    const h13Secs = (data.h13Konu && data.h13Konu.sections) || [];
    const allSecs = h10Secs.concat(h11Secs, h12Secs, h13Secs);

    const h10Read = h10Secs.filter((s) => state.readSections[s.id]).length;
    const h11Read = h11Secs.filter((s) => state.readSections[s.id]).length;
    const h12Read = h12Secs.filter((s) => state.readSections[s.id]).length;
    const h13Read = h13Secs.filter((s) => state.readSections[s.id]).length;
    const totalSecs = allSecs.length;
    const readCount = h10Read + h11Read + h12Read + h13Read;

    const totalQ = data.allSorular.length;
    const masteredCount = data.allSorular.filter((q) => state.masteredQuestions[q.id]).length;

    const allQuizzes = getAllQuizzes(data);
    const totalQuiz = allQuizzes.length;
    const correctQuiz = allQuizzes.filter((q) => state.quizAnswers[q.id] === q.correctIndex).length;

    // Weighted overall progress: 40% sections + 40% questions + 20% quizzes
    let pct = 0;
    const parts = [];
    if (totalSecs > 0) parts.push({ w: 0.4, v: readCount / totalSecs });
    if (totalQ > 0) parts.push({ w: 0.4, v: masteredCount / totalQ });
    if (totalQuiz > 0) parts.push({ w: 0.2, v: correctQuiz / totalQuiz });
    const wSum = parts.reduce((acc, p) => acc + p.w, 0);
    if (wSum > 0) {
      pct = Math.round((parts.reduce((acc, p) => acc + p.w * p.v, 0) / wSum) * 100);
    }

    const pctEl = document.getElementById("overall-progress-pct");
    const fillEl = document.getElementById("overall-progress-fill");
    const trackEl = document.getElementById("overall-progress-track");
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;
    if (trackEl) trackEl.setAttribute("aria-valuenow", String(pct));

    const statSec = document.getElementById("stat-sections");
    const statQ = document.getElementById("stat-questions");
    const statQuiz = document.getElementById("stat-quiz");
    if (statSec) statSec.textContent = `${readCount}/${totalSecs}`;
    if (statQ) statQ.textContent = `${masteredCount}/${totalQ}`;
    if (statQuiz) statQuiz.textContent = `${correctQuiz}/${totalQuiz}`;

    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText("pill-h10", `${h10Read}/${h10Secs.length}`);
    setText("pill-h11", `${h11Read}/${h11Secs.length}`);
    setText("pill-h12", `${h12Read}/${h12Secs.length}`);
    setText("pill-h13", `${h13Read}/${h13Secs.length}`);
    setText("pill-sorular", String(totalQ));
    const labCount = (window.VBA131_VISUALS && window.VBA131_VISUALS.catalog && window.VBA131_VISUALS.catalog.length) || 10;
    setText("pill-labs", String(labCount));

    buildSublists(data);
  }

  function buildSublists(data) {
    renderSublist("sublist-hafta10", "hafta10", data.h10Konu);
    renderSublist("sublist-hafta11", "hafta11", data.h11Konu);
    renderSublist("sublist-hafta12", "hafta12", data.h12Konu);
    renderSublist("sublist-hafta13", "hafta13", data.h13Konu);
  }

  function renderSublist(containerId, viewName, weekData) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.classList.toggle("expanded", currentView === viewName);
    if (!weekData) {
      el.innerHTML = "";
      return;
    }

    let html = "";
    (weekData.sections || []).forEach((sec) => {
      const isRead = Boolean(state.readSections[sec.id]);
      html += `
        <button type="button" class="nav-sublink${isRead ? " is-read" : ""}" data-jump-view="${viewName}" data-jump-id="sec-${escapeHtml(sec.id)}">
          <span class="sub-dot"></span>
          <span>${escapeHtml(sec.number)}. ${escapeHtml(sec.title)}</span>
        </button>
      `;
    });

    if (Array.isArray(weekData.mistakes) && weekData.mistakes.length) {
      html += `
        <button type="button" class="nav-sublink" data-jump-view="${viewName}" data-jump-id="mistakes-${viewName}">
          <span class="sub-dot"></span>
          <span>⚠️ Sık Yapılan Hatalar</span>
        </button>
      `;
    }
    if (Array.isArray(weekData.cheatSheet) && weekData.cheatSheet.length) {
      html += `
        <button type="button" class="nav-sublink" data-jump-view="${viewName}" data-jump-id="cheatsheet-${viewName}">
          <span class="sub-dot"></span>
          <span>📋 Özet Formüller</span>
        </button>
      `;
    }

    el.innerHTML = html;
    el.querySelectorAll("[data-jump-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetView = btn.dataset.jumpView;
        const targetId = btn.dataset.jumpId;
        if (currentView !== targetView) {
          switchView(targetView, false);
        }
        closeMobileSidebar();
        requestAnimationFrame(() => {
          const target = document.getElementById(targetId);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Week Lesson View Renderer (Hafta 10 & Hafta 11)
     ------------------------------------------------------------------------ */
  function renderDiagramSVG(diagramId) {
    if (diagramId === "sarrus-rule") {
      return `
        <svg viewBox="0 0 460 190" class="concept-svg" role="img" aria-label="Sarrus kuralı şeması">
          <defs>
            <marker id="arrPos" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <polygon points="0 0, 7 3.5, 0 7" fill="#0f766e"/>
            </marker>
            <marker id="arrNeg" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <polygon points="0 0, 7 3.5, 0 7" fill="#dc2626"/>
            </marker>
          </defs>
          <!-- Matrix divider for copied columns -->
          <line x1="252" y1="22" x2="252" y2="152" stroke="currentColor" stroke-opacity="0.25" stroke-dasharray="5 4" stroke-width="1.5"/>
          <!-- Positive diagonals -->
          <line x1="88" y1="36" x2="220" y2="138" stroke="#0f766e" stroke-width="2.5" stroke-opacity="0.8" marker-end="url(#arrPos)"/>
          <line x1="158" y1="36" x2="290" y2="138" stroke="#0f766e" stroke-width="2.5" stroke-opacity="0.8" marker-end="url(#arrPos)"/>
          <line x1="228" y1="36" x2="360" y2="138" stroke="#0f766e" stroke-width="2.5" stroke-opacity="0.8" marker-end="url(#arrPos)"/>
          <!-- Negative diagonals -->
          <line x1="220" y1="36" x2="88" y2="138" stroke="#dc2626" stroke-width="2.2" stroke-opacity="0.72" marker-end="url(#arrNeg)"/>
          <line x1="290" y1="36" x2="158" y2="138" stroke="#dc2626" stroke-width="2.2" stroke-opacity="0.72" marker-end="url(#arrNeg)"/>
          <line x1="360" y1="36" x2="228" y2="138" stroke="#dc2626" stroke-width="2.2" stroke-opacity="0.72" marker-end="url(#arrNeg)"/>
          <!-- Letters -->
          <g font-family="ui-monospace, Menlo, monospace" font-size="18" font-weight="700" text-anchor="middle" fill="currentColor">
            <text x="82" y="42">a</text><text x="152" y="42">b</text><text x="222" y="42">c</text><text x="292" y="42" opacity="0.58">a</text><text x="362" y="42" opacity="0.58">b</text>
            <text x="82" y="92">d</text><text x="152" y="92">e</text><text x="222" y="92">f</text><text x="292" y="92" opacity="0.58">d</text><text x="362" y="92" opacity="0.58">e</text>
            <text x="82" y="142">g</text><text x="152" y="142">h</text><text x="222" y="142">i</text><text x="292" y="142" opacity="0.58">g</text><text x="362" y="142" opacity="0.58">h</text>
          </g>
          <!-- Legend -->
          <text x="150" y="176" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e">+ (aei + bfg + cdh)</text>
          <text x="322" y="176" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">− (ceg + bdi + afh)</text>
        </svg>
      `;
    }
    if (diagramId === "h12-concept-map") {
      return `
        <svg viewBox="0 0 640 225" class="concept-svg" role="img" aria-label="Hafta 12 Kavram Haritası">
          <defs>
            <marker id="cmArr12" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="currentColor" opacity="0.6"/>
            </marker>
          </defs>
          <!-- Edges -->
          <g stroke="currentColor" stroke-opacity="0.55" stroke-width="2" fill="none" marker-end="url(#cmArr12)">
            <line x1="168" y1="45" x2="232" y2="45"/>
            <line x1="388" y1="45" x2="452" y2="45"/>
            <line x1="286" y1="68" x2="180" y2="108"/>
            <line x1="510" y1="68" x2="510" y2="100"/>
            <line x1="210" y1="125" x2="262" y2="125"/>
            <line x1="378" y1="125" x2="430" y2="125"/>
            <line x1="320" y1="148" x2="320" y2="173"/>
          </g>
          <!-- Nodes -->
          <g font-size="13.5" font-weight="700" text-anchor="middle">
            <rect x="28" y="22" width="140" height="46" rx="12" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.6"/>
            <text x="98" y="50" fill="currentColor">Lineer Sistem</text>

            <rect x="238" y="22" width="150" height="46" rx="12" fill="rgba(217,119,6,0.16)" stroke="#d97706" stroke-width="1.6"/>
            <text x="313" y="50" fill="currentColor">Gauss Elimin.</text>

            <rect x="458" y="22" width="110" height="46" rx="12" fill="rgba(220,38,38,0.14)" stroke="#dc2626" stroke-width="1.6"/>
            <text x="513" y="50" fill="currentColor">RREF</text>

            <rect x="108" y="102" width="102" height="46" rx="12" fill="rgba(5,150,105,0.16)" stroke="#059669" stroke-width="1.6"/>
            <text x="159" y="130" fill="currentColor">Pivot</text>

            <rect x="268" y="102" width="110" height="46" rx="12" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="1.6"/>
            <text x="323" y="130" fill="currentColor">Rank</text>

            <rect x="436" y="102" width="154" height="46" rx="12" fill="rgba(15,118,110,0.16)" stroke="#0f766e" stroke-width="1.6"/>
            <text x="513" y="130" fill="currentColor">Çözüm Durumu</text>

            <rect x="220" y="176" width="206" height="40" rx="12" fill="rgba(217,119,6,0.14)" stroke="#d97706" stroke-width="1.6"/>
            <text x="323" y="201" fill="currentColor">Lineer Bağımsızlık</text>
          </g>
        </svg>
      `;
    }
    if (diagramId === "h13-concept-map") {
      return `
        <svg viewBox="0 0 640 220" class="concept-svg" role="img" aria-label="Hafta 13 Kavram Haritası">
          <defs>
            <marker id="cmArr13" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="currentColor" opacity="0.6"/>
            </marker>
          </defs>
          <g stroke="currentColor" stroke-opacity="0.55" stroke-width="2" fill="none" marker-end="url(#cmArr13)">
            <line x1="162" y1="45" x2="232" y2="45"/>
            <line x1="382" y1="45" x2="452" y2="45"/>
            <line x1="524" y1="68" x2="524" y2="98"/>
            <line x1="274" y1="68" x2="152" y2="105"/>
            <line x1="286" y1="68" x2="152" y2="170"/>
            <line x1="194" y1="120" x2="246" y2="120"/>
            <line x1="194" y1="184" x2="246" y2="184"/>
          </g>
          <g font-size="13.5" font-weight="700" text-anchor="middle">
            <rect x="30" y="22" width="132" height="46" rx="12" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="1.6"/>
            <text x="96" y="50" fill="currentColor">Kare Matris</text>

            <rect x="238" y="22" width="144" height="46" rx="12" fill="rgba(217,119,6,0.16)" stroke="#d97706" stroke-width="1.6"/>
            <text x="310" y="50" fill="currentColor">Determinant</text>

            <rect x="458" y="22" width="136" height="46" rx="12" fill="rgba(220,38,38,0.14)" stroke="#dc2626" stroke-width="1.6"/>
            <text x="526" y="50" fill="currentColor">Ters Matris</text>

            <rect x="450" y="102" width="154" height="46" rx="12" fill="rgba(15,118,110,0.16)" stroke="#0f766e" stroke-width="1.6"/>
            <text x="527" y="130" fill="currentColor">Sistem Çözümü</text>

            <rect x="74" y="98" width="120" height="42" rx="12" fill="rgba(5,150,105,0.16)" stroke="#059669" stroke-width="1.6"/>
            <text x="134" y="124" fill="currentColor">det ≠ 0</text>

            <rect x="252" y="98" width="148" height="42" rx="12" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="1.6"/>
            <text x="326" y="124" fill="currentColor">Terslenebilir</text>

            <rect x="74" y="162" width="120" height="42" rx="12" fill="rgba(217,119,6,0.16)" stroke="#d97706" stroke-width="1.6"/>
            <text x="134" y="188" fill="currentColor">det = 0</text>

            <rect x="252" y="162" width="110" height="42" rx="12" fill="rgba(220,38,38,0.15)" stroke="#dc2626" stroke-width="1.6"/>
            <text x="307" y="188" fill="currentColor">Tekil</text>
          </g>
        </svg>
      `;
    }
    return "";
  }

  function renderBlockHTML(block, idx) {
    const type = block.type || "concept";
    const bodyText = block.content || block.text || block.body || block.description || "";
    const bullets = Array.isArray(block.bullets) ? block.bullets : (Array.isArray(block.items) ? block.items : null);

    const bulletsHtml = bullets
      ? `<ul>${bullets.map((b) => `<li>${formatRichText(b)}</li>`).join("")}</ul>`
      : "";

    if (type === "eli5") {
      return `
        <div class="block block-eli5">
          <div class="eli5-badge">🐣 Sıfırdan &amp; Çok Basit</div>
          ${block.title ? `<h4 class="block-title">${formatRichText(block.title)}</h4>` : ""}
          ${bodyText ? `<p>${formatRichText(bodyText)}</p>` : ""}
          ${bulletsHtml}
        </div>
      `;
    }

    if (type === "diagram") {
      return `
        <div class="block block-diagram">
          ${block.title ? `<h4 class="block-title">🗺️ ${formatRichText(block.title)}</h4>` : ""}
          ${block.description ? `<p class="diagram-desc">${formatRichText(block.description)}</p>` : ""}
          <div class="diagram-wrap">${renderDiagramSVG(block.diagramId)}</div>
        </div>
      `;
    }

    if (type === "story") {
      return `
        <div class="block block-story">
          ${block.title ? `<h4 class="block-title">✨ ${formatRichText(block.title)}</h4>` : ""}
          ${bodyText ? `<p>${formatRichText(bodyText)}</p>` : ""}
          ${bulletsHtml}
        </div>
      `;
    }

    if (type === "concept") {
      return `
        <div class="block block-concept">
          ${block.title ? `<h4 class="block-title">📘 ${formatRichText(block.title)}</h4>` : ""}
          ${bodyText ? `<p>${formatRichText(bodyText)}</p>` : ""}
          ${bulletsHtml}
        </div>
      `;
    }

    if (type === "formula") {
      return `
        <div class="block block-formula">
          ${block.title ? `<h4 class="block-title">📐 ${formatRichText(block.title)}</h4>` : ""}
          <div class="formula-display">${formatDisplayMath(block.latex || "")}</div>
          ${block.explanation ? `<p class="formula-explanation">${formatRichText(block.explanation)}</p>` : ""}
        </div>
      `;
    }

    if (type === "warning") {
      return `
        <div class="block block-warning">
          <h4 class="block-title">⚠️ ${formatRichText(block.title || "Dikkat!")}</h4>
          ${bodyText ? `<p>${formatRichText(bodyText)}</p>` : ""}
          ${bulletsHtml}
        </div>
      `;
    }

    if (type === "tip") {
      return `
        <div class="block block-tip">
          <h4 class="block-title">💡 ${formatRichText(block.title || "İpucu")}</h4>
          ${bodyText ? `<p>${formatRichText(bodyText)}</p>` : ""}
          ${bulletsHtml}
        </div>
      `;
    }

    if (type === "example") {
      const steps = Array.isArray(block.steps) ? block.steps : [];
      const stepsHtml = steps.map((st, sIdx) => {
        if (typeof st === "string") {
          return `<div class="example-step"><span class="step-badge">${sIdx + 1}</span><div>${formatRichText(st)}</div></div>`;
        }
        return `
          <div class="example-step">
            <span class="step-badge">${sIdx + 1}</span>
            <div>${st.label ? `<strong>${formatRichText(st.label)}:</strong> ` : ""}${formatRichText(st.detail || st.text || "")}</div>
          </div>
        `;
      }).join("");

      return `
        <div class="block block-example">
          <h4 class="block-title">✏️ ${formatRichText(block.title || "Çözümlü Örnek")}</h4>
          ${block.question ? `<div class="example-question">${formatRichText(block.question)}</div>` : ""}
          <div class="example-steps">${stepsHtml}</div>
          ${block.answer ? `<div class="example-answer">Sonuç: ${formatRichText(block.answer)}</div>` : ""}
        </div>
      `;
    }

    if (type === "visual") {
      return `
        <div class="block block-visual">
          <div class="visual-header">
            <div class="visual-header-text">
              <h4>🔬 ${formatRichText(block.title || "İnteraktif Laboratuvar")}</h4>
              ${block.description ? `<p>${formatRichText(block.description)}</p>` : ""}
            </div>
          </div>
          <div class="visual-mount" data-visual-id="${escapeHtml(block.visualId || "")}" data-visual-idx="${idx}"></div>
        </div>
      `;
    }

    return `
      <div class="block block-concept">
        ${block.title ? `<h4 class="block-title">${formatRichText(block.title)}</h4>` : ""}
        ${bodyText ? `<p>${formatRichText(bodyText)}</p>` : ""}
        ${bulletsHtml}
      </div>
    `;
  }

  function renderQuizHTML(section) {
    const quiz = section.quiz;
    if (!Array.isArray(quiz) || quiz.length === 0) return "";
    const letters = ["A", "B", "C", "D", "E"];
    const answeredCorrect = quiz.filter((q) => state.quizAnswers[q.id] === q.correctIndex).length;

    const itemsHtml = quiz.map((q, qIdx) => {
      const chosen = state.quizAnswers[q.id];
      const hasAnswered = chosen !== undefined;
      const isCorrect = hasAnswered && chosen === q.correctIndex;

      const optsHtml = (q.options || []).map((opt, oIdx) => {
        let cls = "quiz-opt";
        if (hasAnswered) {
          if (oIdx === q.correctIndex) cls += " is-correct";
          else if (oIdx === chosen) cls += " is-wrong";
        }
        return `
          <button type="button" class="${cls}" data-quiz-id="${escapeHtml(q.id)}" data-opt-idx="${oIdx}" data-correct-idx="${q.correctIndex}">
            <span class="quiz-opt-letter">${letters[oIdx] || oIdx + 1}</span>
            <span>${formatRichText(opt)}</span>
          </button>
        `;
      }).join("");

      const fbClass = hasAnswered ? (isCorrect ? "quiz-feedback show correct" : "quiz-feedback show wrong") : "quiz-feedback";
      const fbLead = hasAnswered ? (isCorrect ? "✓ Doğru! " : "✕ Yanlış. ") : "";

      return `
        <div class="quiz-item" data-quiz-wrap="${escapeHtml(q.id)}">
          <p class="quiz-q">${qIdx + 1}. ${formatRichText(q.question)}</p>
          <div class="quiz-options">${optsHtml}</div>
          <div class="${fbClass}" data-quiz-fb="${escapeHtml(q.id)}">
            <strong>${fbLead}</strong>${formatRichText(q.explanation || "")}
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="quiz-box" data-sec-quiz="${escapeHtml(section.id)}">
        <div class="quiz-header">
          <h3>🎯 Bölüm ${escapeHtml(section.number)} Hızlı Kontrol Quizi</h3>
          <span class="quiz-score-pill" data-quiz-score="${escapeHtml(section.id)}">Skor: ${answeredCorrect}/${quiz.length}</span>
        </div>
        ${itemsHtml}
      </div>
    `;
  }

  function renderWeekView(root, weekKey, weekData) {
    if (!weekData) {
      root.innerHTML = `
        <div class="empty-state">
          <h2>İçerik henüz yüklenmedi</h2>
          <p><code>data/${weekKey}_konu.js</code> dosyası hazır olduğunda bu bölüm otomatik olarak görünecektir.</p>
        </div>
      `;
      return;
    }

    const objectivesHtml = Array.isArray(weekData.objectives) && weekData.objectives.length
      ? `
        <div class="objectives-box">
          <h3 class="objectives-title">Bu Hafta Neler Öğreneceksin?</h3>
          <ul class="objectives-list">
            ${weekData.objectives.map((obj) => `<li><span>${formatRichText(obj)}</span></li>`).join("")}
          </ul>
        </div>
      `
      : "";

    let html = `
      <section class="week-hero">
        <div class="hero-eyebrow">OSTİM Teknik Üniversitesi · VBA 131 Matematik I</div>
        <h1>${formatRichText(weekData.title)}</h1>
        ${weekData.subtitle ? `<p class="hero-subtitle">${formatRichText(weekData.subtitle)}</p>` : ""}
        ${weekData.intro ? `<p class="hero-intro">${formatRichText(weekData.intro)}</p>` : ""}
        ${objectivesHtml}
      </section>
    `;

    (weekData.sections || []).forEach((sec) => {
      const isRead = Boolean(state.readSections[sec.id]);
      const blocksHtml = (sec.blocks || []).map((b, i) => renderBlockHTML(b, i)).join("");
      const quizHtml = renderQuizHTML(sec);

      html += `
        <article class="lesson-section" id="sec-${escapeHtml(sec.id)}">
          <header class="section-header">
            <div class="section-title-wrap">
              <div class="section-num">${escapeHtml(sec.number)}</div>
              <div>
                <h2>${formatRichText(sec.title)}</h2>
                ${sec.summary ? `<p class="section-summary">${formatRichText(sec.summary)}</p>` : ""}
              </div>
            </div>
            <button type="button" class="mark-read-btn${isRead ? " is-read" : ""}" data-read-sec="${escapeHtml(sec.id)}">
              ${isRead ? "✓ Okundu" : "○ Okundu İşaretle"}
            </button>
          </header>
          <div class="blocks-stack">${blocksHtml}</div>
          ${quizHtml}
        </article>
      `;
    });

    if (Array.isArray(weekData.mistakes) && weekData.mistakes.length) {
      html += `
        <article class="lesson-section" id="mistakes-${weekKey}">
          <header class="section-header">
            <div class="section-title-wrap">
              <div class="section-num" style="background:var(--danger-soft); color:var(--danger);">!</div>
              <div>
                <h2>Sık Yapılan Hatalar</h2>
                <p class="section-summary">Sınavlarda en çok puan kaybettiren tuzaklara karşı hızlı kontrol listesi.</p>
              </div>
            </div>
          </header>
          <div class="mistakes-grid">
            ${weekData.mistakes.map((m) => `
              <div class="mistake-card">
                <div class="mistake-title">${formatRichText(m.title)}</div>
                <div class="mistake-wrong"><strong>✕ Yanlış:</strong> ${formatRichText(m.wrong)}</div>
                <div class="mistake-right"><strong>✓ Doğru:</strong> ${formatRichText(m.right)}</div>
              </div>
            `).join("")}
          </div>
        </article>
      `;
    }

    if (Array.isArray(weekData.cheatSheet) && weekData.cheatSheet.length) {
      html += `
        <article class="lesson-section" id="cheatsheet-${weekKey}">
          <header class="section-header">
            <div class="section-title-wrap">
              <div class="section-num">Σ</div>
              <div>
                <h2>Özet Formüller (Cheat Sheet)</h2>
                <p class="section-summary">Tek bakışta tekrar için bu haftanın tüm temel formülleri.</p>
              </div>
            </div>
          </header>
          <div class="cheat-grid">
            ${weekData.cheatSheet.map((c) => `
              <div class="cheat-card">
                <div class="cheat-name">${formatRichText(c.name)}</div>
                <div class="cheat-formula">${formatDisplayMath(c.formula)}</div>
                ${c.note ? `<div class="cheat-note">${formatRichText(c.note)}</div>` : ""}
              </div>
            `).join("")}
          </div>
        </article>
      `;
    }

    if (Array.isArray(weekData.resources) && weekData.resources.length) {
      html += `
        <article class="lesson-section" id="resources-${weekKey}">
          <header class="section-header">
            <div class="section-title-wrap">
              <div class="section-num" style="background:var(--info-soft); color:var(--info);">📚</div>
              <div>
                <h2>Ek Kaynaklar ve Okumalar</h2>
                <p class="section-summary">Ders kitabındaki ilgili bölümler ve sayfa aralıkları.</p>
              </div>
            </div>
          </header>
          <ul class="resource-list">
            ${weekData.resources.map((r) => `<li>${formatRichText(r)}</li>`).join("")}
          </ul>
          ${weekData.nextWeek ? `
            <div class="next-week-box">
              <strong>➡️ ${formatRichText(weekData.nextWeek.title)}</strong>
              <ul>${(weekData.nextWeek.bullets || []).map((b) => `<li>${formatRichText(b)}</li>`).join("")}</ul>
            </div>
          ` : ""}
        </article>
      `;
    }

    const weekOrder = [
      { key: "hafta10", label: "Hafta 10: Vektörler" },
      { key: "hafta11", label: "Hafta 11: Matrisler" },
      { key: "hafta12", label: "Hafta 12: Eliminasyon" },
      { key: "hafta13", label: "Hafta 13: Ters & Det" }
    ];
    const wIdx = weekOrder.findIndex((w) => w.key === weekKey);
    const prevW = wIdx > 0 ? weekOrder[wIdx - 1] : null;
    const nextW = wIdx >= 0 && wIdx < weekOrder.length - 1 ? weekOrder[wIdx + 1] : null;
    html += `
      <nav class="week-pager" aria-label="Haftalar arası geçiş">
        ${prevW ? `<button type="button" class="pager-btn" data-go-view="${prevW.key}"><span>← Önceki Hafta</span><strong>${prevW.label}</strong></button>` : `<div></div>`}
        <button type="button" class="pager-btn center" data-go-view="sorular"><span>📝 Soru Bankası</span><strong>Tüm Çözümlü Sorular</strong></button>
        ${nextW ? `<button type="button" class="pager-btn right" data-go-view="${nextW.key}"><span>Sonraki Hafta →</span><strong>${nextW.label}</strong></button>` : `<button type="button" class="pager-btn right" data-go-view="labs"><span>🔬 Pratik Yap →</span><strong>İnteraktif Laboratuvarlar</strong></button>`}
      </nav>
    `;

    root.innerHTML = html;

    root.querySelectorAll("[data-go-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.goView));
    });

    // Mount interactive visuals embedded in sections
    if (window.VBA131_VISUALS) {
      window.VBA131_VISUALS.clearRegistry();
      root.querySelectorAll(".visual-mount[data-visual-id]").forEach((mountEl) => {
        window.VBA131_VISUALS.mount(mountEl.dataset.visualId, mountEl);
      });
    }

    // Bind "Mark as read" buttons
    root.querySelectorAll("[data-read-sec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const secId = btn.dataset.readSec;
        if (state.readSections[secId]) {
          delete state.readSections[secId];
        } else {
          state.readSections[secId] = true;
        }
        const isRead = Boolean(state.readSections[secId]);
        btn.classList.toggle("is-read", isRead);
        btn.textContent = isRead ? "✓ Okundu" : "○ Okundu İşaretle";
        saveState();
        updateProgressUI();
      });
    });

    // Bind Quiz buttons
    root.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qId = btn.dataset.quizId;
        const optIdx = parseInt(btn.dataset.optIdx, 10);
        const correctIdx = parseInt(btn.dataset.correctIdx, 10);
        state.quizAnswers[qId] = optIdx;
        saveState();

        const wrap = root.querySelector(`[data-quiz-wrap="${CSS.escape(qId)}"]`);
        if (wrap) {
          wrap.querySelectorAll(".quiz-opt").forEach((oBtn) => {
            const idx = parseInt(oBtn.dataset.optIdx, 10);
            oBtn.classList.remove("is-correct", "is-wrong");
            if (idx === correctIdx) oBtn.classList.add("is-correct");
            else if (idx === optIdx) oBtn.classList.add("is-wrong");
          });
          const fb = wrap.querySelector(`[data-quiz-fb="${CSS.escape(qId)}"]`);
          if (fb) {
            const isOk = optIdx === correctIdx;
            fb.className = `quiz-feedback show ${isOk ? "correct" : "wrong"}`;
            const strong = fb.querySelector("strong");
            if (strong) strong.textContent = isOk ? "✓ Doğru! " : "✕ Yanlış. ";
          }
        }

        // Update section score pill
        const quizBox = btn.closest("[data-sec-quiz]");
        if (quizBox) {
          const secId = quizBox.dataset.secQuiz;
          const secObj = (weekData.sections || []).find((s) => s.id === secId);
          if (secObj && Array.isArray(secObj.quiz)) {
            const ok = secObj.quiz.filter((q) => state.quizAnswers[q.id] === q.correctIndex).length;
            const scoreEl = quizBox.querySelector(`[data-quiz-score="${CSS.escape(secId)}"]`);
            if (scoreEl) scoreEl.textContent = `Skor: ${ok}/${secObj.quiz.length}`;
          }
        }

        updateProgressUI();
      });
    });

    renderMath(root);
  }

  /* ------------------------------------------------------------------------
     Questions Bank View (130 Solved Questions)
     ------------------------------------------------------------------------ */
  function getFilteredQuestions(allSorular) {
    const query = qFilter.search.trim().toLowerCase();
    return allSorular.filter((q) => {
      if (qFilter.week !== "all" && String(q.week) !== String(qFilter.week)) return false;
      if (qFilter.category !== "all" && q.category !== qFilter.category) return false;
      if (qFilter.topic !== "all" && q.topic !== qFilter.topic) return false;
      const isMastered = Boolean(state.masteredQuestions[q.id]);
      if (qFilter.mastery === "mastered" && !isMastered) return false;
      if (qFilter.mastery === "todo" && isMastered) return false;

      if (query) {
        const hay = [q.code, q.title, q.question, q.topic, q.category, q.answer, q.hint]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }

  function renderQuestionCardHTML(q) {
    const isMastered = Boolean(state.masteredQuestions[q.id]);
    const steps = Array.isArray(q.steps) ? q.steps : [];
    const stepsHtml = steps.map((st, idx) => {
      if (typeof st === "string") {
        return `
          <div class="sol-step">
            <span class="step-badge">${idx + 1}</span>
            <div class="sol-step-detail">${formatRichText(st)}</div>
          </div>
        `;
      }
      return `
        <div class="sol-step">
          <span class="step-badge">${idx + 1}</span>
          <div>
            ${st.label ? `<div class="sol-step-label">${formatRichText(st.label)}</div>` : ""}
            <div class="sol-step-detail">${formatRichText(st.detail || st.text || "")}</div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <article class="q-card${isMastered ? " is-mastered" : ""}" data-qid="${escapeHtml(q.id)}">
        <div class="q-badges">
          <span class="q-badge week">Hafta ${escapeHtml(q.week)}</span>
          ${q.category ? `<span class="q-badge cat">${escapeHtml(q.category)}</span>` : ""}
          ${q.topic ? `<span class="q-badge topic">${escapeHtml(q.topic)}</span>` : ""}
          ${q.code ? `<span class="q-badge slide">${escapeHtml(q.code)}</span>` : ""}
          ${q.slide ? `<span class="q-badge slide">Slayt ${escapeHtml(q.slide)}</span>` : ""}
        </div>

        ${q.title ? `<h3 class="q-title">${formatRichText(q.title)}</h3>` : ""}
        <div class="q-text">${formatRichText(q.question)}</div>

        <div class="q-actions">
          ${q.hint ? `<button type="button" class="btn btn-hint" data-toggle-hint>💡 İpucu Göster</button>` : ""}
          <button type="button" class="btn btn-primary" data-toggle-sol>📖 Adım Adım Çözümü Göster</button>
          <button type="button" class="btn btn-master${isMastered ? " is-mastered" : ""}" data-toggle-master="${escapeHtml(q.id)}">
            ${isMastered ? "✓ Anladım" : "○ Anladım"}
          </button>
        </div>

        ${q.hint ? `<div class="q-hint-box" hidden><strong>💡 İpucu:</strong> ${formatRichText(q.hint)}</div>` : ""}

        <div class="q-solution-box" hidden>
          <div class="sol-steps">${stepsHtml}</div>
          ${q.answer ? `<div class="sol-answer">✅ Sonuç: ${formatRichText(q.answer)}</div>` : ""}
        </div>
      </article>
    `;
  }

  function renderQuestionsView(root) {
    const { allSorular } = getData();
    if (!allSorular.length) {
      root.innerHTML = `
        <div class="empty-state">
          <h2>Soru bankası henüz yüklenmedi</h2>
          <p><code>data/hafta10_sorular.js</code> ve <code>data/hafta11_sorular.js</code> dosyaları hazır olduğunda sorular burada listelenecektir.</p>
        </div>
      `;
      return;
    }

    const categories = Array.from(new Set(allSorular.map((q) => q.category).filter(Boolean)));
    const topicsPool = qFilter.week === "all"
      ? allSorular
      : allSorular.filter((q) => String(q.week) === String(qFilter.week));
    const topics = Array.from(new Set(topicsPool.map((q) => q.topic).filter(Boolean)));
    if (qFilter.topic !== "all" && !topics.includes(qFilter.topic)) {
      qFilter.topic = "all";
    }

    root.innerHTML = `
      <section class="week-hero" style="padding:24px 28px; margin-bottom:20px;">
        <div class="hero-eyebrow">Adım Adım Çözümlü Soru Bankası</div>
        <h1>Tüm Çözümlü Sorular (${allSorular.length} Soru)</h1>
        <p class="hero-subtitle" style="margin-bottom:0;">Hafta, kategori, konu veya anahtar kelimeyle filtrele; önce ipucuna bak, sonra adım adım çözümü aç ve "Anladım" olarak işaretle.</p>
      </section>

      <section class="filter-panel">
        <div class="filter-row">
          <div class="search-input-wrap">
            <span class="search-icon">🔍</span>
            <input type="search" id="q-search-input" placeholder="Soru, konu, kod veya kavram ara (örn: iç çarpım, transpoz, 14)..." value="${escapeHtml(qFilter.search)}">
          </div>
          <select id="q-topic-select" class="filter-select" aria-label="Konu filtresi">
            <option value="all">Tüm Konular (${topics.length})</option>
            ${topics.map((t) => `<option value="${escapeHtml(t)}"${qFilter.topic === t ? " selected" : ""}>${escapeHtml(t)}</option>`).join("")}
          </select>
          <select id="q-mastery-select" class="filter-select" aria-label="Durum filtresi">
            <option value="all"${qFilter.mastery === "all" ? " selected" : ""}>Tüm Durumlar</option>
            <option value="todo"${qFilter.mastery === "todo" ? " selected" : ""}>Henüz Anlamadıklarım</option>
            <option value="mastered"${qFilter.mastery === "mastered" ? " selected" : ""}>Anladıklarım ✓</option>
          </select>
        </div>

        <div class="filter-row">
          <div class="pill-group" role="group" aria-label="Hafta filtresi">
            <button type="button" class="filter-pill${qFilter.week === "all" ? " active" : ""}" data-f-week="all">Tümü</button>
            <button type="button" class="filter-pill${qFilter.week === "10" ? " active" : ""}" data-f-week="10">Hafta 10</button>
            <button type="button" class="filter-pill${qFilter.week === "11" ? " active" : ""}" data-f-week="11">Hafta 11</button>
            <button type="button" class="filter-pill${qFilter.week === "12" ? " active" : ""}" data-f-week="12">Hafta 12</button>
            <button type="button" class="filter-pill${qFilter.week === "13" ? " active" : ""}" data-f-week="13">Hafta 13</button>
          </div>
          <div style="width:1px; height:22px; background:var(--border);"></div>
          <div class="pill-group" role="group" aria-label="Kategori filtresi">
            <button type="button" class="filter-pill${qFilter.category === "all" ? " active" : ""}" data-f-cat="all">Tüm Kategoriler</button>
            ${categories.map((cat) => `<button type="button" class="filter-pill${qFilter.category === cat ? " active" : ""}" data-f-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`).join("")}
          </div>
        </div>

        <div class="filter-meta">
          <span id="q-result-count"></span>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn" id="q-expand-all" style="padding:5px 10px; font-size:0.78rem;">Görünen Çözümleri Aç</button>
            <button type="button" class="btn" id="q-collapse-all" style="padding:5px 10px; font-size:0.78rem;">Kapat</button>
          </div>
        </div>
      </section>

      <div id="q-list-container" class="question-list"></div>
      <div id="q-pagination" style="text-align:center; margin-top:20px;"></div>
    `;

    const listEl = root.querySelector("#q-list-container");
    const countEl = root.querySelector("#q-result-count");
    const pagEl = root.querySelector("#q-pagination");

    function paintList() {
      const filtered = getFilteredQuestions(allSorular);
      const visible = filtered.slice(0, qFilter.limit);
      countEl.textContent = `${filtered.length} soru bulundu (gösterilen: ${visible.length})`;

      if (!visible.length) {
        listEl.innerHTML = `<div class="empty-state">Seçili filtrelere uygun soru bulunamadı. Arama veya filtreleri temizlemeyi deneyin.</div>`;
        pagEl.innerHTML = "";
        return;
      }

      listEl.innerHTML = visible.map(renderQuestionCardHTML).join("");
      bindQuestionCardEvents(listEl);
      renderMath(listEl);

      if (filtered.length > visible.length) {
        const rem = filtered.length - visible.length;
        pagEl.innerHTML = `
          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="q-load-more">Daha Fazla Göster (+${Math.min(PAGE_SIZE, rem)})</button>
            <button type="button" class="btn" id="q-load-all">Tümünü Göster (${filtered.length})</button>
          </div>
        `;
        pagEl.querySelector("#q-load-more").addEventListener("click", () => {
          qFilter.limit += PAGE_SIZE;
          paintList();
        });
        pagEl.querySelector("#q-load-all").addEventListener("click", () => {
          qFilter.limit = filtered.length;
          paintList();
        });
      } else {
        pagEl.innerHTML = "";
      }
    }

    // Bind filter controls
    root.querySelector("#q-search-input").addEventListener("input", (e) => {
      qFilter.search = e.target.value;
      qFilter.limit = PAGE_SIZE;
      paintList();
    });

    root.querySelector("#q-topic-select").addEventListener("change", (e) => {
      qFilter.topic = e.target.value;
      qFilter.limit = PAGE_SIZE;
      paintList();
    });

    root.querySelector("#q-mastery-select").addEventListener("change", (e) => {
      qFilter.mastery = e.target.value;
      qFilter.limit = PAGE_SIZE;
      paintList();
    });

    root.querySelectorAll("[data-f-week]").forEach((btn) => {
      btn.addEventListener("click", () => {
        qFilter.week = btn.dataset.fWeek;
        qFilter.limit = PAGE_SIZE;
        renderQuestionsView(root);
      });
    });

    root.querySelectorAll("[data-f-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        qFilter.category = btn.dataset.fCat;
        qFilter.limit = PAGE_SIZE;
        root.querySelectorAll("[data-f-cat]").forEach((b) => b.classList.toggle("active", b === btn));
        paintList();
      });
    });

    root.querySelector("#q-expand-all").addEventListener("click", () => {
      listEl.querySelectorAll(".q-solution-box").forEach((box) => { box.hidden = false; });
      listEl.querySelectorAll("[data-toggle-sol]").forEach((b) => { b.textContent = "📖 Çözümü Gizle"; });
      renderMath(listEl);
    });

    root.querySelector("#q-collapse-all").addEventListener("click", () => {
      listEl.querySelectorAll(".q-solution-box").forEach((box) => { box.hidden = true; });
      listEl.querySelectorAll("[data-toggle-sol]").forEach((b) => { b.textContent = "📖 Adım Adım Çözümü Göster"; });
    });

    paintList();
  }

  function bindQuestionCardEvents(container) {
    container.querySelectorAll("[data-toggle-hint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".q-card");
        const box = card.querySelector(".q-hint-box");
        if (!box) return;
        box.hidden = !box.hidden;
        btn.classList.toggle("active", !box.hidden);
        btn.textContent = box.hidden ? "💡 İpucu Göster" : "💡 İpucunu Gizle";
        if (!box.hidden) renderMath(box);
      });
    });

    container.querySelectorAll("[data-toggle-sol]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".q-card");
        const box = card.querySelector(".q-solution-box");
        if (!box) return;
        box.hidden = !box.hidden;
        btn.textContent = box.hidden ? "📖 Adım Adım Çözümü Göster" : "📖 Çözümü Gizle";
        if (!box.hidden) renderMath(box);
      });
    });

    container.querySelectorAll("[data-toggle-master]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qId = btn.dataset.toggleMaster;
        const card = btn.closest(".q-card");
        if (state.masteredQuestions[qId]) {
          delete state.masteredQuestions[qId];
        } else {
          state.masteredQuestions[qId] = true;
        }
        const mastered = Boolean(state.masteredQuestions[qId]);
        btn.classList.toggle("is-mastered", mastered);
        btn.textContent = mastered ? "✓ Anladım" : "○ Anladım";
        if (card) card.classList.toggle("is-mastered", mastered);
        saveState();
        updateProgressUI();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Labs Hub View
     ------------------------------------------------------------------------ */
  function renderLabsView(root) {
    const catalog = (window.VBA131_VISUALS && window.VBA131_VISUALS.catalog) || [];

    const jumpPills = catalog.map((lab, idx) => `
      <a href="#lab-card-${escapeHtml(lab.id)}" class="filter-pill" style="text-decoration:none;">
        ${idx + 1}. ${escapeHtml(lab.title.split("—")[0].split("Laboratuvarı")[0].trim())}
      </a>
    `).join("");

    const cardsHtml = catalog.map((lab, idx) => `
      <article class="block block-visual" id="lab-card-${escapeHtml(lab.id)}" style="margin-bottom:24px; scroll-margin-top:20px;">
        <div class="visual-header">
          <div class="visual-header-text">
            <h4>🔬 ${idx + 1}. ${escapeHtml(lab.title)} <span class="q-badge week" style="margin-left:6px;">Hafta ${lab.week}</span></h4>
            <p>${escapeHtml(lab.description)}</p>
          </div>
        </div>
        <div class="visual-mount" data-lab-hub-id="${escapeHtml(lab.id)}"></div>
      </article>
    `).join("");

    root.innerHTML = `
      <section class="week-hero" style="padding:24px 28px; margin-bottom:20px;">
        <div class="hero-eyebrow">Görerek ve Deneyerek Öğren</div>
        <h1>${catalog.length} İnteraktif Lineer Cebir Laboratuvarı</h1>
        <p class="hero-subtitle" style="margin-bottom:0;">Vektörler, span, transpoz, piksel matrisi, matris çarpımı, 2B dönüşüm, sinir ağı, lineer sistem geometrisi, adım adım Gauss-Jordan (RREF) ve 2×2 determinant/ters matris laboratuvarlarını canlı kurcala.</p>
      </section>
      <div class="labs-jump-bar">${jumpPills}</div>
      ${cardsHtml}
    `;

    if (window.VBA131_VISUALS) {
      window.VBA131_VISUALS.clearRegistry();
      root.querySelectorAll("[data-lab-hub-id]").forEach((el) => {
        window.VBA131_VISUALS.mount(el.dataset.labHubId, el);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Router & Mobile Drawer
     ------------------------------------------------------------------------ */
  function switchView(viewName, scrollTop) {
    currentView = viewName;
    const root = document.getElementById("view-root");
    const data = getData();

    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.view === viewName);
    });

    if (viewName === "hafta10") {
      renderWeekView(root, "hafta10", data.h10Konu);
    } else if (viewName === "hafta11") {
      renderWeekView(root, "hafta11", data.h11Konu);
    } else if (viewName === "hafta12") {
      renderWeekView(root, "hafta12", data.h12Konu);
    } else if (viewName === "hafta13") {
      renderWeekView(root, "hafta13", data.h13Konu);
    } else if (viewName === "sorular") {
      renderQuestionsView(root);
    } else if (viewName === "labs") {
      renderLabsView(root);
    }

    buildSublists(data);
    if (scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function openMobileSidebar() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebar-backdrop").classList.add("open");
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("open");
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    applyTheme(state.theme);
    applyFontScale(state.fontScale);
    updateProgressUI();

    // Font size controls
    const fontDec = document.getElementById("font-dec-btn");
    const fontInc = document.getElementById("font-inc-btn");
    if (fontDec) {
      fontDec.addEventListener("click", () => {
        const idx = FONT_STEPS.indexOf(state.fontScale);
        if (idx > 0) applyFontScale(FONT_STEPS[idx - 1]);
      });
    }
    if (fontInc) {
      fontInc.addEventListener("click", () => {
        const idx = FONT_STEPS.indexOf(state.fontScale);
        if (idx >= 0 && idx < FONT_STEPS.length - 1) applyFontScale(FONT_STEPS[idx + 1]);
      });
    }

    // Sidebar tab buttons
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        switchView(tab.dataset.view);
        closeMobileSidebar();
      });
    });

    // Theme toggles
    const toggleTheme = () => applyTheme(state.theme === "dark" ? "light" : "dark");
    const themeBtn = document.getElementById("theme-toggle-btn");
    const mobileThemeBtn = document.getElementById("mobile-theme-btn");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
    if (mobileThemeBtn) mobileThemeBtn.addEventListener("click", toggleTheme);

    // Mobile drawer controls
    const menuBtn = document.getElementById("menu-toggle-btn");
    const closeBtn = document.getElementById("sidebar-close-btn");
    const backdrop = document.getElementById("sidebar-backdrop");
    if (menuBtn) menuBtn.addEventListener("click", openMobileSidebar);
    if (closeBtn) closeBtn.addEventListener("click", closeMobileSidebar);
    if (backdrop) backdrop.addEventListener("click", closeMobileSidebar);

    // Reset progress
    const resetBtn = document.getElementById("reset-progress-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (!window.confirm("Okunan bölümler, 'Anladım' işaretleri ve quiz cevapları sıfırlansın mı?")) return;
        state.readSections = {};
        state.masteredQuestions = {};
        state.quizAnswers = {};
        saveState();
        updateProgressUI();
        switchView(currentView, false);
      });
    }

    // Back to top
    const btt = document.getElementById("back-to-top");
    if (btt) {
      window.addEventListener("scroll", () => {
        btt.classList.toggle("visible", window.scrollY > 360);
      }, { passive: true });
      btt.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    // Render initial view
    switchView("hafta10", false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
