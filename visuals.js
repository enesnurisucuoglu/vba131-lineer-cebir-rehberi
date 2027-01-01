/* ==========================================================================
   VBA 131 Matematik I — 7 İnteraktif Görselleştirme Laboratuvarı
   window.VBA131_VISUALS.mount(visualId, container)
   ========================================================================== */
(function () {
  "use strict";

  const mountedRerenderers = new Set();

  function getThemeColors() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    return {
      dark,
      bg: dark ? "#0f1c1e" : "#ffffff",
      grid: dark ? "rgba(148, 190, 188, 0.12)" : "rgba(15, 118, 110, 0.10)",
      axis: dark ? "rgba(226, 244, 243, 0.45)" : "rgba(15, 31, 30, 0.45)",
      text: dark ? "#d9eceb" : "#1c3331",
      muted: dark ? "#84a2a0" : "#647c7a",
      u: dark ? "#2dd4bf" : "#0b5d56",
      v: dark ? "#fbbf24" : "#d97706",
      res: dark ? "#a78bfa" : "#7c3aed",
      danger: dark ? "#f87171" : "#dc2626",
      success: dark ? "#34d399" : "#059669",
      spanFill: dark ? "rgba(45, 212, 191, 0.08)" : "rgba(15, 118, 110, 0.08)",
      spanLine: dark ? "rgba(251, 191, 36, 0.55)" : "rgba(217, 119, 6, 0.45)"
    };
  }

  function setupHiDPICanvas(canvas, logicalSize) {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = logicalSize * dpr;
    canvas.height = logicalSize * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function drawGrid(ctx, size, range, colors) {
    const half = size / 2;
    const step = size / (range * 2);

    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    for (let i = -range; i <= range; i++) {
      const p = half + i * step;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = colors.axis;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, half);
    ctx.lineTo(size, half);
    ctx.moveTo(half, 0);
    ctx.lineTo(half, size);
    ctx.stroke();

    // Ticks & Numbers
    ctx.fillStyle = colors.muted;
    ctx.font = "600 10px ui-monospace, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (let i = -range + 1; i <= range - 1; i++) {
      if (i === 0) continue;
      if (range >= 7 && i % 2 !== 0) continue;
      const x = half + i * step;
      ctx.fillText(String(i), x, half + 4);
    }
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let i = -range + 1; i <= range - 1; i++) {
      if (i === 0) continue;
      if (range >= 7 && i % 2 !== 0) continue;
      const y = half - i * step;
      ctx.fillText(String(i), half - 5, y);
    }

    ctx.fillStyle = colors.muted;
    ctx.font = "700 11px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("x", size - 6, half - 10);
    ctx.textAlign = "left";
    ctx.fillText("y", half + 8, 12);

    return {
      toX: (x) => half + x * step,
      toY: (y) => half - y * step,
      step
    };
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, options) {
    const opts = options || {};
    const width = opts.width || 2.8;
    const dashed = Boolean(opts.dashed);
    const label = opts.label || "";
    const headLen = opts.headLen || 10;

    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);

    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    if (dashed) ctx.setLineDash([6, 5]);

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);

    if (len > 4) {
      const angle = Math.atan2(dy, dx);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();
    }

    if (label) {
      ctx.font = "700 12px -apple-system, BlinkMacSystemFont, sans-serif";
      const offsetX = dx >= 0 ? 8 : -8;
      const offsetY = dy >= 0 ? 14 : -10;
      ctx.textAlign = dx >= 0 ? "left" : "right";
      ctx.textBaseline = "middle";
      ctx.fillText(label, x2 + offsetX, y2 + offsetY);
    }
    ctx.restore();
  }

  function fmt(num, digits) {
    const d = digits === undefined ? 2 : digits;
    const rounded = Number(num.toFixed(d));
    return Object.is(rounded, -0) ? "0" : String(rounded);
  }

  /* ========================================================================
     LAB 1: vector-lab
     ======================================================================== */
  function mountVectorLab(container) {
    const state = { u1: 3, u2: 2, v1: -2, v2: 3, c: 1.5, mode: "add" };

    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-canvas-wrap">
          <canvas class="lab-canvas" aria-label="2B Vektör Laboratuvarı"></canvas>
        </div>
        <div class="lab-controls">
          <div class="lab-modes" role="tablist">
            <button type="button" class="lab-mode-btn active" data-mode="add">Toplama (u+v)</button>
            <button type="button" class="lab-mode-btn" data-mode="sub">Çıkarma (u−v)</button>
            <button type="button" class="lab-mode-btn" data-mode="scale">Skaler (c·u)</button>
            <button type="button" class="lab-mode-btn" data-mode="angle">Açı &amp; Diklik</button>
          </div>

          <div class="slider-group">
            <div class="slider-group-title" style="color: var(--primary);">● Vektör u = (u₁, u₂)</div>
            <div class="slider-row"><span>u₁</span><input type="range" min="-5" max="5" step="0.5" value="3" data-k="u1"><span class="slider-val" data-out="u1">3</span></div>
            <div class="slider-row"><span>u₂</span><input type="range" min="-5" max="5" step="0.5" value="2" data-k="u2"><span class="slider-val" data-out="u2">2</span></div>
          </div>

          <div class="slider-group">
            <div class="slider-group-title" style="color: var(--accent);">● Vektör v = (v₁, v₂)</div>
            <div class="slider-row"><span>v₁</span><input type="range" min="-5" max="5" step="0.5" value="-2" data-k="v1"><span class="slider-val" data-out="v1">-2</span></div>
            <div class="slider-row"><span>v₂</span><input type="range" min="-5" max="5" step="0.5" value="3" data-k="v2"><span class="slider-val" data-out="v2">3</span></div>
          </div>

          <div class="slider-group">
            <div class="slider-group-title" style="color: var(--purple);">● Skaler Katsayı c</div>
            <div class="slider-row"><span>c</span><input type="range" min="-2.5" max="2.5" step="0.5" value="1.5" data-k="c"><span class="slider-val" data-out="c">1.5</span></div>
          </div>

          <div class="lab-modes">
            <button type="button" class="lab-mode-btn" data-preset="ortho">Dik Vektörler</button>
            <button type="button" class="lab-mode-btn" data-preset="acute">Dar Açı</button>
            <button type="button" class="lab-mode-btn" data-preset="obtuse">Geniş Açı</button>
          </div>

          <div class="metrics-grid">
            <div class="metric-box"><span class="metric-lbl">‖u‖ (Uzunluk)</span><span class="metric-val" data-m="nu">0</span></div>
            <div class="metric-box"><span class="metric-lbl">‖v‖ (Uzunluk)</span><span class="metric-val" data-m="nv">0</span></div>
            <div class="metric-box"><span class="metric-lbl">u · v (İç Çarpım)</span><span class="metric-val" data-m="dot">0</span></div>
            <div class="metric-box"><span class="metric-lbl">θ (Aradaki Açı)</span><span class="metric-val" data-m="ang">0°</span></div>
          </div>

          <div class="ortho-slot"></div>
        </div>
      </div>
    `;

    const canvas = container.querySelector("canvas");
    const orthoSlot = container.querySelector(".ortho-slot");

    function render() {
      const colors = getThemeColors();
      const size = 420;
      const ctx = setupHiDPICanvas(canvas, size);
      const { toX, toY, step } = drawGrid(ctx, size, 7, colors);

      const ox = toX(0);
      const oy = toY(0);
      const ux = toX(state.u1);
      const uy = toY(state.u2);
      const vx = toX(state.v1);
      const vy = toY(state.v2);

      // Draw u
      drawArrow(ctx, ox, oy, ux, uy, colors.u, { label: `u(${fmt(state.u1)}, ${fmt(state.u2)})`, width: 3 });

      if (state.mode !== "scale") {
        drawArrow(ctx, ox, oy, vx, vy, colors.v, { label: `v(${fmt(state.v1)}, ${fmt(state.v2)})`, width: 3 });
      }

      if (state.mode === "add") {
        const sx = state.u1 + state.v1;
        const sy = state.u2 + state.v2;
        const px = toX(sx);
        const py = toY(sy);
        // Dashed parallelogram
        ctx.save();
        ctx.strokeStyle = colors.muted;
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(ux, uy);
        ctx.lineTo(px, py);
        ctx.moveTo(vx, vy);
        ctx.lineTo(px, py);
        ctx.stroke();
        ctx.restore();
        drawArrow(ctx, ox, oy, px, py, colors.res, { label: `u+v(${fmt(sx)}, ${fmt(sy)})`, width: 3.4 });
      } else if (state.mode === "sub") {
        const dx = state.u1 - state.v1;
        const dy = state.u2 - state.v2;
        const nvx = toX(-state.v1);
        const nvy = toY(-state.v2);
        drawArrow(ctx, ox, oy, nvx, nvy, colors.v, { dashed: true, width: 1.8, label: "-v" });
        drawArrow(ctx, ox, oy, toX(dx), toY(dy), colors.res, { label: `u−v(${fmt(dx)}, ${fmt(dy)})`, width: 3.4 });
      } else if (state.mode === "scale") {
        const cx = state.c * state.u1;
        const cy = state.c * state.u2;
        drawArrow(ctx, ox, oy, toX(cx), toY(cy), colors.res, { label: `${fmt(state.c)}u(${fmt(cx)}, ${fmt(cy)})`, width: 3.4 });
      } else if (state.mode === "angle") {
        const nu = Math.hypot(state.u1, state.u2);
        const nv = Math.hypot(state.v1, state.v2);
        if (nu > 1e-6 && nv > 1e-6) {
          const au = Math.atan2(-state.u2, state.u1);
          const av = Math.atan2(-state.v2, state.v1);
          let diff = av - au;
          while (diff > Math.PI) diff -= 2 * Math.PI;
          while (diff < -Math.PI) diff += 2 * Math.PI;
          ctx.save();
          ctx.strokeStyle = colors.res;
          ctx.fillStyle = colors.dark ? "rgba(167,139,250,0.18)" : "rgba(124,58,237,0.14)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.arc(ox, oy, step * 1.15, au, au + diff, diff < 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }

      // Metrics
      const nu = Math.hypot(state.u1, state.u2);
      const nv = Math.hypot(state.v1, state.v2);
      const dot = state.u1 * state.v1 + state.u2 * state.v2;
      let angleStr = "Tanımsız";
      let isOrtho = false;
      if (nu > 1e-6 && nv > 1e-6) {
        const cosT = Math.max(-1, Math.min(1, dot / (nu * nv)));
        const deg = (Math.acos(cosT) * 180) / Math.PI;
        angleStr = `${fmt(deg, 1)}°`;
        isOrtho = Math.abs(dot) < 1e-6;
      }

      container.querySelector('[data-m="nu"]').textContent = fmt(nu, 2);
      container.querySelector('[data-m="nv"]').textContent = fmt(nv, 2);
      container.querySelector('[data-m="dot"]').textContent = fmt(dot, 2);
      container.querySelector('[data-m="ang"]').textContent = angleStr;

      if (isOrtho) {
        orthoSlot.innerHTML = `<div class="ortho-badge">✓ DİK! (90°) — İç çarpım u · v = 0</div>`;
      } else {
        orthoSlot.innerHTML = "";
      }
    }

    container.querySelectorAll('input[type="range"]').forEach((inp) => {
      inp.addEventListener("input", () => {
        const k = inp.dataset.k;
        state[k] = parseFloat(inp.value);
        container.querySelector(`[data-out="${k}"]`).textContent = fmt(state[k], 1);
        render();
      });
    });

    container.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        container.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        render();
      });
    });

    const presets = {
      ortho: { u1: 3, u2: 2, v1: -2, v2: 3 },
      acute: { u1: 4, u2: 1, v1: 2, v2: 3 },
      obtuse: { u1: 3, u2: 1, v1: -3, v2: 2 }
    };
    container.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Object.assign(state, presets[btn.dataset.preset]);
        ["u1", "u2", "v1", "v2"].forEach((k) => {
          const inp = container.querySelector(`input[data-k="${k}"]`);
          if (inp) inp.value = state[k];
          const out = container.querySelector(`[data-out="${k}"]`);
          if (out) out.textContent = fmt(state[k], 1);
        });
        render();
      });
    });

    render();
    mountedRerenderers.add(render);
  }

  /* ========================================================================
     LAB 2: span-lab
     ======================================================================== */
  function mountSpanLab(container) {
    const state = { v1x: 2, v1y: 1, v2x: -1, v2y: 2, c1: 1.5, c2: 1 };

    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-canvas-wrap">
          <canvas class="lab-canvas" aria-label="Span ve Lineer Kombinasyon Laboratuvarı"></canvas>
        </div>
        <div class="lab-controls">
          <div class="lab-modes">
            <button type="button" class="lab-mode-btn active" data-sp="indep">Bağımsız (Tüm Düzlem)</button>
            <button type="button" class="lab-mode-btn" data-sp="std">Standart Baz</button>
            <button type="button" class="lab-mode-btn" data-sp="dep">Paralel (Sadece Doğru!)</button>
          </div>

          <div class="slider-group">
            <div class="slider-group-title">Üreteç Vektörler (v₁ ve v₂)</div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div>
                <div style="font-size:0.78rem; font-weight:700; color:var(--primary); margin-bottom:4px;">v₁ = (x, y)</div>
                <div style="display:flex; gap:6px;">
                  <input type="number" step="0.5" class="matrix-input" style="width:100%;" data-v="v1x" value="2">
                  <input type="number" step="0.5" class="matrix-input" style="width:100%;" data-v="v1y" value="1">
                </div>
              </div>
              <div>
                <div style="font-size:0.78rem; font-weight:700; color:var(--accent); margin-bottom:4px;">v₂ = (x, y)</div>
                <div style="display:flex; gap:6px;">
                  <input type="number" step="0.5" class="matrix-input" style="width:100%;" data-v="v2x" value="-1">
                  <input type="number" step="0.5" class="matrix-input" style="width:100%;" data-v="v2y" value="2">
                </div>
              </div>
            </div>
          </div>

          <div class="slider-group">
            <div class="slider-group-title" style="color: var(--purple);">Lineer Kombinasyon: w = c₁v₁ + c₂v₂</div>
            <div class="slider-row"><span>c₁</span><input type="range" min="-2.5" max="2.5" step="0.25" value="1.5" data-c="c1"><span class="slider-val" data-co="c1">1.5</span></div>
            <div class="slider-row"><span>c₂</span><input type="range" min="-2.5" max="2.5" step="0.25" value="1" data-c="c2"><span class="slider-val" data-co="c2">1</span></div>
          </div>

          <div class="span-status"></div>
          <div class="formula-live-box span-formula"></div>
        </div>
      </div>
    `;

    const canvas = container.querySelector("canvas");
    const statusEl = container.querySelector(".span-status");
    const formulaEl = container.querySelector(".span-formula");

    function render() {
      const colors = getThemeColors();
      const size = 420;
      const ctx = setupHiDPICanvas(canvas, size);
      const { toX, toY } = drawGrid(ctx, size, 8, colors);

      const det = state.v1x * state.v2y - state.v1y * state.v2x;
      const isIndep = Math.abs(det) > 1e-6;

      // Visualize Span
      if (isIndep) {
        ctx.fillStyle = colors.spanFill;
        ctx.fillRect(0, 0, size, size);
        statusEl.innerHTML = `<div class="status-banner ok">✓ Lineer Bağımsız (det = ${fmt(det)}) → Span = Tüm ℝ² Düzlemi!</div>`;
      } else {
        // Draw infinite line along non-zero vector
        const bx = Math.hypot(state.v1x, state.v1y) > 1e-6 ? state.v1x : state.v2x;
        const by = Math.hypot(state.v1x, state.v1y) > 1e-6 ? state.v1y : state.v2y;
        if (Math.hypot(bx, by) > 1e-6) {
          ctx.save();
          ctx.strokeStyle = colors.spanLine;
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.moveTo(toX(-bx * 20), toY(-by * 20));
          ctx.lineTo(toX(bx * 20), toY(by * 20));
          ctx.stroke();
          ctx.restore();
        }
        statusEl.innerHTML = `<div class="status-banner warn">⚠ Lineer Bağımlı / Paralel (det = 0) → Span = Sadece Tek Bir Doğru!</div>`;
      }

      const ox = toX(0);
      const oy = toY(0);

      // Base vectors
      drawArrow(ctx, ox, oy, toX(state.v1x), toY(state.v1y), colors.u, { label: "v₁", width: 2.6 });
      drawArrow(ctx, ox, oy, toX(state.v2x), toY(state.v2y), colors.v, { label: "v₂", width: 2.6 });

      // Scaled components & resulting w
      const p1x = state.c1 * state.v1x;
      const p1y = state.c1 * state.v1y;
      const p2x = state.c2 * state.v2x;
      const p2y = state.c2 * state.v2y;
      const wx = p1x + p2x;
      const wy = p1y + p2y;

      drawArrow(ctx, ox, oy, toX(p1x), toY(p1y), colors.u, { dashed: true, width: 1.8 });
      drawArrow(ctx, toX(p1x), toY(p1y), toX(wx), toY(wy), colors.v, { dashed: true, width: 1.8 });
      drawArrow(ctx, ox, oy, toX(wx), toY(wy), colors.res, { label: `w(${fmt(wx)}, ${fmt(wy)})`, width: 3.5 });

      formulaEl.textContent =
        `w = (${fmt(state.c1)})·(${fmt(state.v1x)}, ${fmt(state.v1y)}) + (${fmt(state.c2)})·(${fmt(state.v2x)}, ${fmt(state.v2y)})\n` +
        `w = (${fmt(wx)}, ${fmt(wy)})`;
    }

    container.querySelectorAll("[data-c]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state[inp.dataset.c] = parseFloat(inp.value);
        container.querySelector(`[data-co="${inp.dataset.c}"]`).textContent = fmt(state[inp.dataset.c], 2);
        render();
      });
    });

    container.querySelectorAll("[data-v]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state[inp.dataset.v] = parseFloat(inp.value) || 0;
        render();
      });
    });

    const presets = {
      indep: { v1x: 2, v1y: 1, v2x: -1, v2y: 2 },
      std: { v1x: 1, v1y: 0, v2x: 0, v2y: 1 },
      dep: { v1x: 2, v1y: 1, v2x: 4, v2y: 2 }
    };

    container.querySelectorAll("[data-sp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Object.assign(state, presets[btn.dataset.sp]);
        container.querySelectorAll("[data-sp]").forEach((b) => b.classList.toggle("active", b === btn));
        ["v1x", "v1y", "v2x", "v2y"].forEach((k) => {
          container.querySelector(`[data-v="${k}"]`).value = state[k];
        });
        render();
      });
    });

    render();
    mountedRerenderers.add(render);
  }

  /* ========================================================================
     LAB 3: matrix-transpose-lab
     ======================================================================== */
  function mountMatrixTransposeLab(container) {
    const specialTypes = {
      kare: {
        label: "Kare",
        desc: "Satır sayısı sütun sayısına eşittir (n × n). Örnek: 3 × 3 kare matris.",
        m: [[2, -1, 4], [0, 5, 3], [7, 1, -2]],
        hl: (i, j) => i === j ? "row-c0" : ""
      },
      kosegen: {
        label: "Köşegen",
        desc: "Ana köşegen (i = j) dışındaki tüm elemanları sıfır olan kare matristir.",
        m: [[4, 0, 0], [0, -2, 0], [0, 0, 7]],
        hl: (i, j) => i === j ? "row-c0" : ""
      },
      birim: {
        label: "Birim (I)",
        desc: "Ana köşegeni 1, diğer tüm elemanları 0 olan köşegen matristir. Çarpmanın etkisiz elemanıdır (A·I = A).",
        m: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
        hl: (i, j) => i === j ? "row-c0" : ""
      },
      sifir: {
        label: "Sıfır (0)",
        desc: "Tüm elemanları 0 olan matristir. Toplamanın etkisiz elemanıdır (A + 0 = A).",
        m: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
        hl: () => ""
      },
      simetrik: {
        label: "Simetrik",
        desc: "Transpozuna eşit olan kare matristir (Aᵀ = A, yani aᵢⱼ = aⱼᵢ). Karşılıklı renkli elemanlara dikkat!",
        m: [[5, 2, -3], [2, 8, 4], [-3, 4, 1]],
        hl: (i, j) => i === j ? "row-c0" : (i + j === 1 ? "row-c1" : (i + j === 2 ? "row-c2" : "row-c1"))
      },
      ust: {
        label: "Üst Üçgen",
        desc: "Ana köşegenin ALTINDAKİ (i > j) tüm elemanlar sıfırdır.",
        m: [[3, 5, -1], [0, 2, 6], [0, 0, 4]],
        hl: (i, j) => i <= j ? "row-c0" : ""
      },
      alt: {
        label: "Alt Üçgen",
        desc: "Ana köşegenin ÜSTÜNDEKİ (i < j) tüm elemanlar sıfırdır.",
        m: [[3, 0, 0], [4, 2, 0], [-1, 7, 5]],
        hl: (i, j) => i >= j ? "row-c1" : ""
      }
    };

    const state = {
      special: "kare",
      rows: 2,
      cols: 3,
      transposed: true,
      data: [
        [1, 2, 3],
        [4, 5, 6]
      ]
    };

    container.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:18px;">
        <div class="slider-group">
          <div class="slider-group-title">1. Özel Matris Türleri Keşfi</div>
          <div class="lab-modes special-tabs" style="margin-bottom:12px;"></div>
          <div class="special-display" style="display:flex; flex-wrap:wrap; align-items:center; gap:18px;"></div>
        </div>

        <div class="slider-group">
          <div class="slider-group-title">2. Etkileşimli Transpoz (A → Aᵀ)</div>
          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-bottom:14px;">
            <button type="button" class="lab-mode-btn active" data-dim="2x3">2 × 3 Matris</button>
            <button type="button" class="lab-mode-btn" data-dim="3x2">3 × 2 Matris</button>
            <button type="button" class="btn btn-primary" data-action="flip">⇄ Transpoz Al (A → Aᵀ)</button>
          </div>
          <div class="transpose-stage" style="display:flex; flex-wrap:wrap; align-items:center; gap:20px;"></div>
          <p class="transpose-note" style="margin:10px 0 0; font-size:0.84rem; color:var(--text-muted);"></p>
        </div>
      </div>
    `;

    const tabsEl = container.querySelector(".special-tabs");
    const specDisp = container.querySelector(".special-display");
    const stageEl = container.querySelector(".transpose-stage");
    const noteEl = container.querySelector(".transpose-note");

    Object.keys(specialTypes).forEach((key) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lab-mode-btn" + (key === state.special ? " active" : "");
      btn.textContent = specialTypes[key].label;
      btn.addEventListener("click", () => {
        state.special = key;
        tabsEl.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
        renderSpecial();
      });
      tabsEl.appendChild(btn);
    });

    function renderSpecial() {
      const info = specialTypes[state.special];
      let cells = "";
      info.m.forEach((row, i) => {
        row.forEach((val, j) => {
          const cls = info.hl(i, j);
          cells += `<div class="matrix-cell-static ${cls}">${val}</div>`;
        });
      });
      specDisp.innerHTML = `
        <div class="matrix-bracket-wrap">
          <div class="matrix-grid" style="grid-template-columns: repeat(3, 46px);">${cells}</div>
        </div>
        <div style="flex:1; min-width:200px; font-size:0.9rem; color:var(--text-secondary);">
          <strong style="color:var(--primary); display:block; margin-bottom:4px;">${info.label} Matris</strong>
          ${info.desc}
        </div>
      `;
    }

    function renderTranspose() {
      const r = state.rows;
      const c = state.cols;
      let aInputs = "";
      for (let i = 0; i < r; i++) {
        for (let j = 0; j < c; j++) {
          aInputs += `<input type="number" class="matrix-input row-c${i}" data-ti="${i}" data-tj="${j}" value="${state.data[i][j]}">`;
        }
      }

      let tCells = "";
      for (let j = 0; j < c; j++) {
        for (let i = 0; i < r; i++) {
          tCells += `<div class="matrix-cell-static row-c${i}">${state.data[i][j]}</div>`;
        }
      }

      stageEl.innerHTML = `
        <div>
          <div style="font-size:0.8rem; font-weight:700; margin-bottom:6px; color:var(--text-muted);">A (${r} × ${c}) — Satırlar renkli</div>
          <div class="matrix-bracket-wrap">
            <div class="matrix-grid" style="grid-template-columns: repeat(${c}, 54px);">${aInputs}</div>
          </div>
        </div>
        <div style="font-size:1.5rem; font-weight:800; color:var(--primary);">→</div>
        <div style="opacity:${state.transposed ? "1" : "0.25"}; transition: opacity 0.25s;">
          <div style="font-size:0.8rem; font-weight:700; margin-bottom:6px; color:var(--primary);">Aᵀ (${c} × ${r}) — Satırlar sütuna dönüştü!</div>
          <div class="matrix-bracket-wrap">
            <div class="matrix-grid" style="grid-template-columns: repeat(${r}, 46px);">${tCells}</div>
          </div>
        </div>
      `;

      noteEl.textContent = `Her satır aynı renkle Aᵀ matrisinde sütuna yerleşir: (Aᵀ)ᵢⱼ = Aⱼᵢ. Boyut (${r}×${c}) → (${c}×${r}).`;

      stageEl.querySelectorAll("input[data-ti]").forEach((inp) => {
        inp.addEventListener("input", () => {
          const i = parseInt(inp.dataset.ti, 10);
          const j = parseInt(inp.dataset.tj, 10);
          state.data[i][j] = parseFloat(inp.value) || 0;
          // Update corresponding static cell without losing focus
          const staticCells = stageEl.querySelectorAll(".matrix-cell-static");
          const idx = j * r + i;
          if (staticCells[idx]) staticCells[idx].textContent = state.data[i][j];
        });
      });
    }

    container.querySelectorAll("[data-dim]").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll("[data-dim]").forEach((b) => b.classList.toggle("active", b === btn));
        if (btn.dataset.dim === "2x3") {
          state.rows = 2;
          state.cols = 3;
          state.data = [[1, 2, 3], [4, 5, 6]];
        } else {
          state.rows = 3;
          state.cols = 2;
          state.data = [[2, -1], [0, 5], [7, 3]];
        }
        state.transposed = true;
        renderTranspose();
      });
    });

    container.querySelector('[data-action="flip"]').addEventListener("click", () => {
      state.transposed = true;
      renderTranspose();
      const target = stageEl.lastElementChild;
      if (target) {
        target.animate([{ transform: "scale(0.94)" }, { transform: "scale(1.03)" }, { transform: "scale(1)" }], { duration: 300 });
      }
    });

    renderSpecial();
    renderTranspose();
  }

  /* ========================================================================
     LAB 4: pixel-matrix-lab
     ======================================================================== */
  function mountPixelMatrixLab(container) {
    const patterns = {
      smile: [
        [240, 240, 240, 240, 240],
        [240,  25, 240,  25, 240],
        [240, 240, 240, 240, 240],
        [ 40, 240, 240, 240,  40],
        [240,  40,  40,  40, 240]
      ],
      cross: [
        [ 20, 235, 235, 235,  20],
        [235,  70, 235,  70, 235],
        [235, 235,   0, 235, 235],
        [235,  70, 235,  70, 235],
        [ 20, 235, 235, 235,  20]
      ],
      clear: [
        [255, 255, 255, 255, 255],
        [255, 255, 255, 255, 255],
        [255, 255, 255, 255, 255],
        [255, 255, 255, 255, 255],
        [255, 255, 255, 255, 255]
      ]
    };

    let grid = patterns.smile.map((r) => r.slice());
    let brush = 20;

    container.innerHTML = `
      <div class="pixel-layout">
        <div>
          <div style="font-size:0.8rem; font-weight:700; color:var(--text-muted); margin-bottom:8px;">5 × 5 Piksel Matrisi (Tıkla → Fırça Rengiyle Boya)</div>
          <div class="pixel-grid"></div>
        </div>
        <div class="lab-controls">
          <div class="slider-group">
            <div class="slider-group-title">Fırça Parlaklığı (0 = Siyah, 255 = Beyaz)</div>
            <div class="slider-row">
              <span>Ton</span>
              <input type="range" min="0" max="255" step="5" value="20" data-brush>
              <span class="slider-val" data-brush-val>20</span>
            </div>
            <div style="display:flex; align-items:center; gap:10px; margin-top:8px;">
              <div data-brush-swatch style="width:28px; height:28px; border-radius:6px; border:1px solid var(--border-strong); background:rgb(20,20,20);"></div>
              <span style="font-size:0.8rem; color:var(--text-muted);">Hücreye tıklayarak bu gri tonunu uygula (aynı değerdeyse 255'e döner).</span>
            </div>
          </div>

          <div class="lab-modes">
            <button type="button" class="lab-mode-btn active" data-pat="smile">😊 Gülen Yüz</button>
            <button type="button" class="lab-mode-btn" data-pat="cross">✕ Çapraz</button>
            <button type="button" class="lab-mode-btn" data-pat="random">🎲 Rastgele</button>
            <button type="button" class="lab-mode-btn" data-pat="invert">◐ Negatif (255−M)</button>
            <button type="button" class="lab-mode-btn" data-pat="clear">◻ Temizle</button>
          </div>

          <div class="slider-group" style="display:flex; align-items:center; gap:16px; flex-wrap:wrap;">
            <div>
              <div style="font-size:0.78rem; font-weight:700; color:var(--text-muted); margin-bottom:6px;">Saf Görüntü Önizleme</div>
              <div class="pixel-preview-grid"></div>
            </div>
            <div style="flex:1; min-width:150px; font-size:0.84rem; color:var(--text-secondary);">
              <strong>Veri Bilimi Mantığı:</strong> Bilgisayar bir fotoğrafı <code>0–255</code> sayılarından oluşan bir matris olarak görür. Ortalama parlaklık: <strong data-avg>0</strong>
            </div>
          </div>
        </div>
      </div>
    `;

    const gridEl = container.querySelector(".pixel-grid");
    const prevEl = container.querySelector(".pixel-preview-grid");
    const avgEl = container.querySelector("[data-avg]");
    const brushInp = container.querySelector("[data-brush]");
    const brushVal = container.querySelector("[data-brush-val]");
    const swatch = container.querySelector("[data-brush-swatch]");

    function render() {
      gridEl.innerHTML = "";
      prevEl.innerHTML = "";
      let sum = 0;

      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
          const val = grid[i][j];
          sum += val;

          const cell = document.createElement("button");
          cell.type = "button";
          cell.className = "pixel-cell";
          cell.style.background = `rgb(${val},${val},${val})`;
          cell.style.color = val < 128 ? "#f8fafc" : "#0f172a";
          cell.textContent = val;
          cell.title = `M[${i + 1},${j + 1}] = ${val}`;
          cell.addEventListener("click", () => {
            grid[i][j] = grid[i][j] === brush ? 255 : brush;
            render();
          });
          gridEl.appendChild(cell);

          const pcell = document.createElement("div");
          pcell.className = "pixel-preview-cell";
          pcell.style.background = `rgb(${val},${val},${val})`;
          prevEl.appendChild(pcell);
        }
      }
      avgEl.textContent = fmt(sum / 25, 1);
    }

    brushInp.addEventListener("input", () => {
      brush = parseInt(brushInp.value, 10);
      brushVal.textContent = brush;
      swatch.style.background = `rgb(${brush},${brush},${brush})`;
    });

    container.querySelectorAll("[data-pat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = btn.dataset.pat;
        if (p === "random") {
          grid = Array.from({ length: 5 }, () => Array.from({ length: 5 }, () => Math.floor(Math.random() * 52) * 5));
        } else if (p === "invert") {
          grid = grid.map((r) => r.map((v) => 255 - v));
        } else {
          grid = patterns[p].map((r) => r.slice());
        }
        render();
      });
    });

    render();
  }

  /* ========================================================================
     LAB 5: matmul-lab
     ======================================================================== */
  function mountMatmulLab(container) {
    const state = {
      m: 2, n: 3, k: 3, p: 2,
      A: [[1, 2, 3], [4, 5, 6], [2, 0, 1]],
      B: [[7, 8], [9, 10], [11, 12]],
      selI: 0,
      selJ: 0
    };

    // Ensure 3x3 backing arrays so resizing preserves numbers
    function ensureBacking() {
      while (state.A.length < 3) state.A.push([1, 0, 2]);
      state.A.forEach((r) => { while (r.length < 3) r.push(1); });
      while (state.B.length < 3) state.B.push([1, 2, 0]);
      state.B.forEach((r) => { while (r.length < 3) r.push(1); });
    }
    ensureBacking();

    container.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:14px;">
        <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; justify-content:space-between;">
          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; font-size:0.86rem; font-weight:700;">
            <span>A:</span>
            <select class="filter-select" data-d="m"><option value="2" selected>2</option><option value="3">3</option></select>
            <span>×</span>
            <select class="filter-select" data-d="n"><option value="2">2</option><option value="3" selected>3</option></select>
            <span style="margin:0 4px;">·</span>
            <span>B:</span>
            <select class="filter-select" data-d="k"><option value="2">2</option><option value="3" selected>3</option></select>
            <span>×</span>
            <select class="filter-select" data-d="p"><option value="2" selected>2</option><option value="3">3</option></select>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn" data-step="prev">◀ Önceki Hücre</button>
            <button type="button" class="btn btn-primary" data-step="next">Sonraki Hücre ▶</button>
            <button type="button" class="btn" data-step="rand">🎲 Rastgele</button>
          </div>
        </div>

        <div class="matmul-status"></div>
        <div class="matmul-stage" style="display:flex; flex-wrap:wrap; align-items:center; gap:14px; overflow-x:auto; padding:4px 0;"></div>
        <div class="formula-live-box matmul-detail"></div>
      </div>
    `;

    const statusEl = container.querySelector(".matmul-status");
    const stageEl = container.querySelector(".matmul-stage");
    const detailEl = container.querySelector(".matmul-detail");

    function render() {
      const { m, n, k, p } = state;
      const valid = n === k;
      if (state.selI >= m) state.selI = 0;
      if (state.selJ >= p) state.selJ = 0;

      if (valid) {
        statusEl.innerHTML = `<div class="status-banner ok">✓ Boyutlar Uyumlu: (${m} × ${n}) · (${k} × ${p}) → Sonuç C (${m} × ${p})</div>`;
      } else {
        statusEl.innerHTML = `<div class="status-banner warn">✕ ÇARPIM TANIMSIZ! A'nın sütun sayısı (${n}) ≠ B'nin satır sayısı (${k}). Boyut kuralı: iç sayılar eşit olmalı!</div>`;
      }

      let aHtml = "";
      for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
          const hl = valid && i === state.selI ? " hl-row" : "";
          aHtml += `<input type="number" class="matrix-input${hl}" data-mat="A" data-i="${i}" data-j="${j}" value="${state.A[i][j]}">`;
        }
      }

      let bHtml = "";
      for (let i = 0; i < k; i++) {
        for (let j = 0; j < p; j++) {
          const hl = valid && j === state.selJ ? " hl-col" : "";
          bHtml += `<input type="number" class="matrix-input${hl}" data-mat="B" data-i="${i}" data-j="${j}" value="${state.B[i][j]}">`;
        }
      }

      let cSection = "";
      if (valid) {
        let cHtml = "";
        for (let i = 0; i < m; i++) {
          for (let j = 0; j < p; j++) {
            let sum = 0;
            for (let t = 0; t < n; t++) sum += state.A[i][t] * state.B[t][j];
            const isSel = i === state.selI && j === state.selJ;
            cHtml += `<button type="button" class="matrix-cell-static matmul-res-cell${isSel ? " hl-res" : ""}" data-ci="${i}" data-cj="${j}">${fmt(sum, 2)}</button>`;
          }
        }
        cSection = `
          <div style="font-size:1.3rem; font-weight:800; color:var(--text-muted);">=</div>
          <div>
            <div style="font-size:0.78rem; font-weight:700; color:var(--primary); margin-bottom:5px;">C = A·B (${m}×${p}) — Hücreye tıkla</div>
            <div class="matrix-bracket-wrap">
              <div class="matrix-grid" style="grid-template-columns: repeat(${p}, 52px);">${cHtml}</div>
            </div>
          </div>
        `;
      }

      stageEl.innerHTML = `
        <div>
          <div style="font-size:0.78rem; font-weight:700; color:var(--primary); margin-bottom:5px;">A (${m}×${n})</div>
          <div class="matrix-bracket-wrap">
            <div class="matrix-grid" style="grid-template-columns: repeat(${n}, 54px);">${aHtml}</div>
          </div>
        </div>
        <div style="font-size:1.4rem; font-weight:800; color:var(--text-muted);">×</div>
        <div>
          <div style="font-size:0.78rem; font-weight:700; color:var(--accent); margin-bottom:5px;">B (${k}×${p})</div>
          <div class="matrix-bracket-wrap">
            <div class="matrix-grid" style="grid-template-columns: repeat(${p}, 54px);">${bHtml}</div>
          </div>
        </div>
        ${cSection}
      `;

      if (valid) {
        const i = state.selI;
        const j = state.selJ;
        const terms = [];
        const prods = [];
        let total = 0;
        for (let t = 0; t < n; t++) {
          const av = state.A[i][t];
          const bv = state.B[t][j];
          const pr = av * bv;
          total += pr;
          terms.push(`(${fmt(av)})·(${fmt(bv)})`);
          prods.push(fmt(pr));
        }
        detailEl.textContent =
          `Seçili Hücre C[${i + 1},${j + 1}] = (A'nın ${i + 1}. Satırı) · (B'nin ${j + 1}. Sütunu)\n` +
          `C[${i + 1},${j + 1}] = ${terms.join(" + ")} = ${prods.join(" + ")} = ${fmt(total)}`;
      } else {
        detailEl.textContent = "Çarpımı hesaplayabilmek için A'nın sütun sayısını B'nin satır sayısına eşitleyin.";
      }

      stageEl.querySelectorAll("input[data-mat]").forEach((inp) => {
        inp.addEventListener("input", () => {
          const mat = inp.dataset.mat;
          const ii = parseInt(inp.dataset.i, 10);
          const jj = parseInt(inp.dataset.j, 10);
          state[mat][ii][jj] = parseFloat(inp.value) || 0;
          // Update result cells & formula live without stealing focus
          if (state.n === state.k) {
            stageEl.querySelectorAll("[data-ci]").forEach((btn) => {
              const ci = parseInt(btn.dataset.ci, 10);
              const cj = parseInt(btn.dataset.cj, 10);
              let s = 0;
              for (let t = 0; t < state.n; t++) s += state.A[ci][t] * state.B[t][cj];
              btn.textContent = fmt(s, 2);
            });
            const i = state.selI, j = state.selJ;
            const terms = [], prods = [];
            let total = 0;
            for (let t = 0; t < state.n; t++) {
              const pr = state.A[i][t] * state.B[t][j];
              total += pr;
              terms.push(`(${fmt(state.A[i][t])})·(${fmt(state.B[t][j])})`);
              prods.push(fmt(pr));
            }
            detailEl.textContent =
              `Seçili Hücre C[${i + 1},${j + 1}] = (A'nın ${i + 1}. Satırı) · (B'nin ${j + 1}. Sütunu)\n` +
              `C[${i + 1},${j + 1}] = ${terms.join(" + ")} = ${prods.join(" + ")} = ${fmt(total)}`;
          }
        });
      });

      stageEl.querySelectorAll("[data-ci]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selI = parseInt(btn.dataset.ci, 10);
          state.selJ = parseInt(btn.dataset.cj, 10);
          render();
        });
      });
    }

    container.querySelectorAll("[data-d]").forEach((sel) => {
      sel.addEventListener("change", () => {
        state[sel.dataset.d] = parseInt(sel.value, 10);
        render();
      });
    });

    container.querySelector('[data-step="next"]').addEventListener("click", () => {
      if (state.n !== state.k) return;
      const idx = (state.selI * state.p + state.selJ + 1) % (state.m * state.p);
      state.selI = Math.floor(idx / state.p);
      state.selJ = idx % state.p;
      render();
    });

    container.querySelector('[data-step="prev"]').addEventListener("click", () => {
      if (state.n !== state.k) return;
      const total = state.m * state.p;
      const idx = (state.selI * state.p + state.selJ - 1 + total) % total;
      state.selI = Math.floor(idx / state.p);
      state.selJ = idx % state.p;
      render();
    });

    container.querySelector('[data-step="rand"]').addEventListener("click", () => {
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          state.A[i][j] = Math.floor(Math.random() * 9) - 3;
          state.B[i][j] = Math.floor(Math.random() * 9) - 3;
        }
      }
      render();
    });

    render();
  }

  /* ========================================================================
     LAB 6: rotation-lab
     ======================================================================== */
  function mountRotationLab(container) {
    const state = { a: 0, b: -1, c: 1, d: 0, x: 3, y: 1 };

    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-canvas-wrap">
          <canvas class="lab-canvas" aria-label="2B Matris Dönüşümü Laboratuvarı"></canvas>
        </div>
        <div class="lab-controls">
          <div class="lab-modes">
            <button type="button" class="lab-mode-btn active" data-rot="rot90">90° Döndür</button>
            <button type="button" class="lab-mode-btn" data-rot="rot180">180° Döndür</button>
            <button type="button" class="lab-mode-btn" data-rot="scale2">2x Büyüt</button>
            <button type="button" class="lab-mode-btn" data-rot="refx">X Eksenine Yansıt</button>
            <button type="button" class="lab-mode-btn" data-rot="shear">Özel 2×2 Matris</button>
          </div>

          <div class="slider-group">
            <div class="slider-group-title">Dönüşüm Matrisi A (2 × 2)</div>
            <div style="display:flex; align-items:center; gap:14px;">
              <div class="matrix-bracket-wrap">
                <div class="matrix-grid" style="grid-template-columns: repeat(2, 58px);">
                  <input type="number" step="0.5" class="matrix-input row-c0" data-m="a" value="0">
                  <input type="number" step="0.5" class="matrix-input row-c1" data-m="b" value="-1">
                  <input type="number" step="0.5" class="matrix-input row-c0" data-m="c" value="1">
                  <input type="number" step="0.5" class="matrix-input row-c1" data-m="d" value="0">
                </div>
              </div>
              <div style="font-size:0.78rem; color:var(--text-muted);">
                <div><strong style="color:var(--primary);">1. Sütun:</strong> e₁'in yeni yeri</div>
                <div><strong style="color:var(--accent);">2. Sütun:</strong> e₂'nin yeni yeri</div>
              </div>
            </div>
          </div>

          <div class="slider-group">
            <div class="slider-group-title">Girdi Vektörü v = (x, y)</div>
            <div class="slider-row"><span>x</span><input type="range" min="-4" max="4" step="0.5" value="3" data-xy="x"><span class="slider-val" data-xyo="x">3</span></div>
            <div class="slider-row"><span>y</span><input type="range" min="-4" max="4" step="0.5" value="1" data-xy="y"><span class="slider-val" data-xyo="y">1</span></div>
          </div>

          <div class="formula-live-box rot-formula"></div>
        </div>
      </div>
    `;

    const canvas = container.querySelector("canvas");
    const formulaEl = container.querySelector(".rot-formula");

    function render() {
      const colors = getThemeColors();
      const size = 420;
      const ctx = setupHiDPICanvas(canvas, size);
      const { toX, toY } = drawGrid(ctx, size, 7, colors);

      const ox = toX(0);
      const oy = toY(0);

      // Transformed unit square preview
      ctx.save();
      ctx.fillStyle = colors.spanFill;
      ctx.strokeStyle = colors.primary || colors.u;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(toX(state.a), toY(state.c));
      ctx.lineTo(toX(state.a + state.b), toY(state.c + state.d));
      ctx.lineTo(toX(state.b), toY(state.d));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      const nx = state.a * state.x + state.b * state.y;
      const ny = state.c * state.x + state.d * state.y;

      // Original vector (dashed)
      drawArrow(ctx, ox, oy, toX(state.x), toY(state.y), colors.muted, {
        dashed: true,
        width: 2.5,
        label: `v(${fmt(state.x)}, ${fmt(state.y)})`
      });

      // Transformed vector (vivid)
      drawArrow(ctx, ox, oy, toX(nx), toY(ny), colors.u, {
        width: 3.6,
        label: `Av(${fmt(nx)}, ${fmt(ny)})`
      });

      formulaEl.textContent =
        `Sütun Uzayı Kombinasyonu:\n` +
        `Av = (${fmt(state.x)})·[${fmt(state.a)}, ${fmt(state.c)}]ᵀ + (${fmt(state.y)})·[${fmt(state.b)}, ${fmt(state.d)}]ᵀ\n` +
        `Av = [${fmt(nx)}, ${fmt(ny)}]ᵀ`;
    }

    container.querySelectorAll("[data-m]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state[inp.dataset.m] = parseFloat(inp.value) || 0;
        render();
      });
    });

    container.querySelectorAll("[data-xy]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state[inp.dataset.xy] = parseFloat(inp.value);
        container.querySelector(`[data-xyo="${inp.dataset.xy}"]`).textContent = fmt(state[inp.dataset.xy], 1);
        render();
      });
    });

    const rotPresets = {
      rot90: { a: 0, b: -1, c: 1, d: 0 },
      rot180: { a: -1, b: 0, c: 0, d: -1 },
      scale2: { a: 2, b: 0, c: 0, d: 2 },
      refx: { a: 1, b: 0, c: 0, d: -1 },
      shear: { a: 1, b: 1, c: 0, d: 1 }
    };

    container.querySelectorAll("[data-rot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Object.assign(state, rotPresets[btn.dataset.rot]);
        container.querySelectorAll("[data-rot]").forEach((b) => b.classList.toggle("active", b === btn));
        ["a", "b", "c", "d"].forEach((k) => {
          container.querySelector(`[data-m="${k}"]`).value = state[k];
        });
        render();
      });
    });

    render();
    mountedRerenderers.add(render);
  }

  /* ========================================================================
     LAB 7: nn-lab (PDF Örnek 21: y = Wx + b)
     ======================================================================== */
  function mountNNLab(container) {
    const state = {
      w11: 0.5, w12: -0.2,
      w21: 0.3, w22: 0.8,
      x1: 1, x2: 2,
      b1: 0.1, b2: -0.1
    };

    container.innerHTML = `
      <div class="nn-layout">
        <div class="lab-controls">
          <div style="display:flex; flex-wrap:wrap; gap:12px; align-items:center;">
            <div>
              <div style="font-size:0.76rem; font-weight:700; color:var(--primary); margin-bottom:4px;">Ağırlık W (2×2)</div>
              <div class="matrix-bracket-wrap">
                <div class="matrix-grid" style="grid-template-columns: repeat(2, 58px);">
                  <input type="number" step="0.1" class="matrix-input" data-nn="w11" value="0.5">
                  <input type="number" step="0.1" class="matrix-input" data-nn="w12" value="-0.2">
                  <input type="number" step="0.1" class="matrix-input" data-nn="w21" value="0.3">
                  <input type="number" step="0.1" class="matrix-input" data-nn="w22" value="0.8">
                </div>
              </div>
            </div>

            <div>
              <div style="font-size:0.76rem; font-weight:700; color:var(--accent); margin-bottom:4px;">Girdi x</div>
              <div class="matrix-bracket-wrap">
                <div class="matrix-grid" style="grid-template-columns: 58px;">
                  <input type="number" step="0.5" class="matrix-input" data-nn="x1" value="1">
                  <input type="number" step="0.5" class="matrix-input" data-nn="x2" value="2">
                </div>
              </div>
            </div>

            <div>
              <div style="font-size:0.76rem; font-weight:700; color:var(--purple); margin-bottom:4px;">Sapma b</div>
              <div class="matrix-bracket-wrap">
                <div class="matrix-grid" style="grid-template-columns: 58px;">
                  <input type="number" step="0.1" class="matrix-input" data-nn="b1" value="0.1">
                  <input type="number" step="0.1" class="matrix-input" data-nn="b2" value="-0.1">
                </div>
              </div>
            </div>
          </div>

          <div class="lab-modes">
            <button type="button" class="lab-mode-btn active" data-nn-preset="pdf">PDF Örnek 21</button>
            <button type="button" class="lab-mode-btn" data-nn-preset="rand">🎲 Rastgele Ağırlık</button>
          </div>

          <div class="formula-live-box nn-calc"></div>
        </div>

        <div class="nn-svg-wrap">
          <svg viewBox="0 0 360 220" width="100%" height="auto" class="nn-svg" aria-label="Sinir Ağı Katmanı Diyagramı"></svg>
        </div>
      </div>
    `;

    const calcEl = container.querySelector(".nn-calc");
    const svgEl = container.querySelector(".nn-svg");

    function render() {
      const colors = getThemeColors();
      const wx1 = state.w11 * state.x1 + state.w12 * state.x2;
      const wx2 = state.w21 * state.x1 + state.w22 * state.x2;
      const y1 = wx1 + state.b1;
      const y2 = wx2 + state.b2;

      calcEl.textContent =
        `1) Ara Adım Wx:\n` +
        `   (Wx)₁ = (${fmt(state.w11)})(${fmt(state.x1)}) + (${fmt(state.w12)})(${fmt(state.x2)}) = ${fmt(wx1, 2)}\n` +
        `   (Wx)₂ = (${fmt(state.w21)})(${fmt(state.x1)}) + (${fmt(state.w22)})(${fmt(state.x2)}) = ${fmt(wx2, 2)}\n` +
        `2) Son Çıkış y = Wx + b:\n` +
        `   y₁ = ${fmt(wx1, 2)} + (${fmt(state.b1)}) = ${fmt(y1, 2)}\n` +
        `   y₂ = ${fmt(wx2, 2)} + (${fmt(state.b2)}) = ${fmt(y2, 2)}`;

      const edgeColor = (w) => (w >= 0 ? colors.success : colors.danger);
      const edgeW = (w) => Math.max(1.5, Math.min(5, Math.abs(w) * 4));

      svgEl.innerHTML = `
        <!-- Connections -->
        <line x1="78" y1="62" x2="262" y2="62" stroke="${edgeColor(state.w11)}" stroke-width="${edgeW(state.w11)}" />
        <line x1="78" y1="158" x2="262" y2="62" stroke="${edgeColor(state.w12)}" stroke-width="${edgeW(state.w12)}" />
        <line x1="78" y1="62" x2="262" y2="158" stroke="${edgeColor(state.w21)}" stroke-width="${edgeW(state.w21)}" />
        <line x1="78" y1="158" x2="262" y2="158" stroke="${edgeColor(state.w22)}" stroke-width="${edgeW(state.w22)}" />

        <!-- Weight labels -->
        <text x="170" y="53" text-anchor="middle" fill="${edgeColor(state.w11)}" font-size="11" font-weight="700" font-family="monospace">w₁₁=${fmt(state.w11)}</text>
        <text x="135" y="100" text-anchor="middle" fill="${edgeColor(state.w21)}" font-size="11" font-weight="700" font-family="monospace">w₂₁=${fmt(state.w21)}</text>
        <text x="208" y="100" text-anchor="middle" fill="${edgeColor(state.w12)}" font-size="11" font-weight="700" font-family="monospace">w₁₂=${fmt(state.w12)}</text>
        <text x="170" y="176" text-anchor="middle" fill="${edgeColor(state.w22)}" font-size="11" font-weight="700" font-family="monospace">w₂₂=${fmt(state.w22)}</text>

        <!-- Input Nodes -->
        <circle cx="54" cy="62" r="24" fill="${colors.bg}" stroke="${colors.v}" stroke-width="3" />
        <text x="54" y="58" text-anchor="middle" fill="${colors.text}" font-size="11" font-weight="700">x₁</text>
        <text x="54" y="73" text-anchor="middle" fill="${colors.v}" font-size="11" font-weight="800" font-family="monospace">${fmt(state.x1)}</text>

        <circle cx="54" cy="158" r="24" fill="${colors.bg}" stroke="${colors.v}" stroke-width="3" />
        <text x="54" y="154" text-anchor="middle" fill="${colors.text}" font-size="11" font-weight="700">x₂</text>
        <text x="54" y="169" text-anchor="middle" fill="${colors.v}" font-size="11" font-weight="800" font-family="monospace">${fmt(state.x2)}</text>

        <!-- Output Nodes -->
        <circle cx="286" cy="62" r="26" fill="${colors.bg}" stroke="${colors.u}" stroke-width="3" />
        <text x="286" y="58" text-anchor="middle" fill="${colors.text}" font-size="11" font-weight="700">y₁</text>
        <text x="286" y="73" text-anchor="middle" fill="${colors.u}" font-size="12" font-weight="800" font-family="monospace">${fmt(y1, 2)}</text>
        <text x="286" y="26" text-anchor="middle" fill="${colors.res}" font-size="10.5" font-weight="700" font-family="monospace">+b₁ (${fmt(state.b1)})</text>

        <circle cx="286" cy="158" r="26" fill="${colors.bg}" stroke="${colors.u}" stroke-width="3" />
        <text x="286" y="154" text-anchor="middle" fill="${colors.text}" font-size="11" font-weight="700">y₂</text>
        <text x="286" y="169" text-anchor="middle" fill="${colors.u}" font-size="12" font-weight="800" font-family="monospace">${fmt(y2, 2)}</text>
        <text x="286" y="204" text-anchor="middle" fill="${colors.res}" font-size="10.5" font-weight="700" font-family="monospace">+b₂ (${fmt(state.b2)})</text>
      `;
    }

    container.querySelectorAll("[data-nn]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state[inp.dataset.nn] = parseFloat(inp.value) || 0;
        render();
      });
    });

    container.querySelectorAll("[data-nn-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.nnPreset === "pdf") {
          Object.assign(state, { w11: 0.5, w12: -0.2, w21: 0.3, w22: 0.8, x1: 1, x2: 2, b1: 0.1, b2: -0.1 });
        } else {
          state.w11 = Number(((Math.random() * 2) - 1).toFixed(1));
          state.w12 = Number(((Math.random() * 2) - 1).toFixed(1));
          state.w21 = Number(((Math.random() * 2) - 1).toFixed(1));
          state.w22 = Number(((Math.random() * 2) - 1).toFixed(1));
        }
        Object.keys(state).forEach((k) => {
          const inp = container.querySelector(`[data-nn="${k}"]`);
          if (inp) inp.value = state[k];
        });
        render();
      });
    });

    render();
    mountedRerenderers.add(render);
  }

  /* ========================================================================
     LAB 8: 2 Bilinmeyenli Lineer Sistem Geometrisi (Hafta 12)
     ======================================================================== */
  function mountSystemGeometryLab(container) {
    const state = { a1: 1, b1: 2, c1: 8, a2: 3, b2: 4, c2: 20 };

    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-canvas-wrap">
          <canvas class="lab-canvas" data-sys-canvas width="380" height="380"></canvas>
        </div>
        <div class="lab-controls">
          <div class="lab-preset-row">
            <button type="button" class="lab-btn active" data-sys-preset="unique">Tek Çözüm (Örnek 1)</button>
            <button type="button" class="lab-btn" data-sys-preset="infinite">Sonsuz (Örnek 5)</button>
            <button type="button" class="lab-btn" data-sys-preset="none">Çözüm Yok (Örnek 4)</button>
          </div>
          <div class="lab-subcard">
            <div style="font-size:0.82rem;font-weight:700;color:var(--primary);margin-bottom:6px;">1. Denklem: a₁x + b₁y = c₁</div>
            <div class="lab-sliders-3">
              <label class="mini-field"><span>a₁</span><input type="number" step="0.5" data-sys="a1" value="1"></label>
              <label class="mini-field"><span>b₁</span><input type="number" step="0.5" data-sys="b1" value="2"></label>
              <label class="mini-field"><span>c₁</span><input type="number" step="1" data-sys="c1" value="8"></label>
            </div>
          </div>
          <div class="lab-subcard">
            <div style="font-size:0.82rem;font-weight:700;color:var(--accent);margin-bottom:6px;">2. Denklem: a₂x + b₂y = c₂</div>
            <div class="lab-sliders-3">
              <label class="mini-field"><span>a₂</span><input type="number" step="0.5" data-sys="a2" value="3"></label>
              <label class="mini-field"><span>b₂</span><input type="number" step="0.5" data-sys="b2" value="4"></label>
              <label class="mini-field"><span>c₂</span><input type="number" step="1" data-sys="c2" value="20"></label>
            </div>
          </div>
          <div class="lab-readout" data-sys-readout></div>
        </div>
      </div>
    `;

    const canvas = container.querySelector("[data-sys-canvas]");
    const readout = container.querySelector("[data-sys-readout]");

    function drawLine(ctx, size, map, a, b, c, color) {
      const range = 8;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      if (Math.abs(b) > 1e-9) {
        const y1 = (c - a * (-range)) / b;
        const y2 = (c - a * range) / b;
        ctx.moveTo(map.toX(-range), map.toY(y1));
        ctx.lineTo(map.toX(range), map.toY(y2));
      } else if (Math.abs(a) > 1e-9) {
        const x0 = c / a;
        ctx.moveTo(map.toX(x0), map.toY(-range));
        ctx.lineTo(map.toX(x0), map.toY(range));
      }
      ctx.stroke();
      ctx.restore();
    }

    function render() {
      const colors = getThemeColors();
      const size = 380;
      const ctx = setupHiDPICanvas(canvas, size);
      const map = drawGrid(ctx, size, 8, colors);

      const { a1, b1, c1, a2, b2, c2 } = state;
      drawLine(ctx, size, map, a1, b1, c1, colors.u);
      drawLine(ctx, size, map, a2, b2, c2, colors.v);

      const det = a1 * b2 - a2 * b1;
      const d1 = c1 * b2 - c2 * b1;
      const d2 = a1 * c2 - a2 * c1;

      const eq1 = `${fmt(a1)}x ${b1 >= 0 ? "+" : "−"} ${fmt(Math.abs(b1))}y = ${fmt(c1)}`;
      const eq2 = `${fmt(a2)}x ${b2 >= 0 ? "+" : "−"} ${fmt(Math.abs(b2))}y = ${fmt(c2)}`;

      if (Math.abs(det) > 1e-8) {
        const ix = d1 / det;
        const iy = d2 / det;
        ctx.save();
        ctx.fillStyle = colors.res;
        ctx.strokeStyle = colors.bg;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(map.toX(ix), map.toY(iy), 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.font = "700 12px ui-monospace, Menlo, monospace";
        ctx.fillStyle = colors.text;
        const lx = Math.min(size - 90, Math.max(8, map.toX(ix) + 10));
        const ly = Math.max(18, map.toY(iy) - 10);
        ctx.fillText(`(${fmt(ix)}, ${fmt(iy)})`, lx, ly);
        ctx.restore();

        readout.innerHTML = `
          <div class="ro-status ro-ok">✓ Tek Çözüm — Doğrular kesişiyor!</div>
          <div class="ro-mono">${eq1}<br>${eq2}</div>
          <div class="ro-grid">
            <div><span>Kesişim</span><strong>(${fmt(ix)}, ${fmt(iy)})</strong></div>
            <div><span>det(A)</span><strong>${fmt(det)} ≠ 0</strong></div>
            <div><span>rank(A)</span><strong>2</strong></div>
            <div><span>rank([A|b])</span><strong>2</strong></div>
          </div>
        `;
      } else {
        const zeroRows = Math.abs(a1) < 1e-8 && Math.abs(b1) < 1e-8 && Math.abs(a2) < 1e-8 && Math.abs(b2) < 1e-8;
        const consistent = Math.abs(d1) < 1e-8 && Math.abs(d2) < 1e-8 && (!zeroRows || (Math.abs(c1) < 1e-8 && Math.abs(c2) < 1e-8));
        if (consistent) {
          readout.innerHTML = `
            <div class="ro-status ro-warn">∞ Sonsuz Çözüm — Doğrular çakışık!</div>
            <div class="ro-mono">${eq1}<br>${eq2}</div>
            <div class="ro-grid">
              <div><span>Durum</span><strong>Çakışık</strong></div>
              <div><span>det(A)</span><strong>0</strong></div>
              <div><span>rank(A)</span><strong>${zeroRows ? 0 : 1}</strong></div>
              <div><span>rank([A|b])</span><strong>${zeroRows ? 0 : 1}</strong></div>
            </div>
          `;
        } else {
          readout.innerHTML = `
            <div class="ro-status ro-err">✕ Çözüm Yok — Doğrular paralel (0 = c)!</div>
            <div class="ro-mono">${eq1}<br>${eq2}</div>
            <div class="ro-grid">
              <div><span>Durum</span><strong>Paralel</strong></div>
              <div><span>det(A)</span><strong>0</strong></div>
              <div><span>rank(A)</span><strong>${zeroRows ? 0 : 1}</strong></div>
              <div><span>rank([A|b])</span><strong>${zeroRows ? 1 : 2}</strong></div>
            </div>
          `;
        }
      }
    }

    container.querySelectorAll("[data-sys]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state[inp.dataset.sys] = parseFloat(inp.value) || 0;
        container.querySelectorAll("[data-sys-preset]").forEach((b) => b.classList.remove("active"));
        render();
      });
    });

    container.querySelectorAll("[data-sys-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = btn.dataset.sysPreset;
        if (p === "unique") Object.assign(state, { a1: 1, b1: 2, c1: 8, a2: 3, b2: 4, c2: 20 });
        if (p === "infinite") Object.assign(state, { a1: 1, b1: 2, c1: 4, a2: 2, b2: 4, c2: 8 });
        if (p === "none") Object.assign(state, { a1: 1, b1: 1, c1: 2, a2: 1, b2: 1, c2: 5 });
        Object.keys(state).forEach((k) => {
          const inp = container.querySelector(`[data-sys="${k}"]`);
          if (inp) inp.value = state[k];
        });
        container.querySelectorAll("[data-sys-preset]").forEach((b) => b.classList.toggle("active", b === btn));
        render();
      });
    });

    render();
    mountedRerenderers.add(render);
  }

  /* ========================================================================
     LAB 9: Adım Adım Gauss-Jordan (RREF) Laboratuvarı (Hafta 12)
     ======================================================================== */
  function mountGaussStepperLab(container) {
    const presets = {
      ornek1: {
        name: "Örnek 1 (2×2 Tek Çözüm)",
        steps: [
          { op: "Başlangıç: Genişletilmiş matris [A | b]", note: "Sistem: x + 2y = 8, 3x + 4y = 20", m: [["1","2","8"],["3","4","20"]], piv: [0,0], hl: [] },
          { op: "R₂ ← R₂ − 3R₁", note: "1. pivotun (1) altındaki 3 sayısını sıfırlıyoruz.", m: [["1","2","8"],["0","-2","-4"]], piv: [1,1], hl: [1] },
          { op: "R₂ ← (−1/2)R₂", note: "2. satırdaki pivotu 1 yapıyoruz (ölçekleme).", m: [["1","2","8"],["0","1","2"]], piv: [1,1], hl: [1] },
          { op: "R₁ ← R₁ − 2R₂  (RREF ✓)", note: "Pivotun üstündeki 2 sayısını da sıfırladık! Direkt oku: x = 4, y = 2.", m: [["1","0","4"],["0","1","2"]], piv: null, hl: [0] }
        ]
      },
      ornek2: {
        name: "Örnek 2 (3×3 Tek Çözüm)",
        steps: [
          { op: "Başlangıç: Genişletilmiş matris", note: "x+y+z=6, 2x−y+z=3, x+2y−z=2", m: [["1","1","1","6"],["2","-1","1","3"],["1","2","-1","2"]], piv: [0,0], hl: [] },
          { op: "R₂ ← R₂ − 2R₁  ve  R₃ ← R₃ − R₁", note: "1. sütundaki 2 ve 1 elemanlarını sıfırladık.", m: [["1","1","1","6"],["0","-3","-1","-9"],["0","1","-2","-4"]], piv: [1,1], hl: [1,2] },
          { op: "R₂ ↔ R₃", note: "Kesirden kaçınmak için pivot = 1 olan satırı 2. sıraya taşıdık!", m: [["1","1","1","6"],["0","1","-2","-4"],["0","-3","-1","-9"]], piv: [1,1], hl: [1,2] },
          { op: "R₃ ← R₃ + 3R₂", note: "2. pivotun altındaki −3 sıfırlandı.", m: [["1","1","1","6"],["0","1","-2","-4"],["0","0","-7","-21"]], piv: [2,2], hl: [2] },
          { op: "R₃ ← (−1/7)R₃", note: "3. pivotu 1 yaptık: z = 3 bulundu!", m: [["1","1","1","6"],["0","1","-2","-4"],["0","0","1","3"]], piv: [2,2], hl: [2] },
          { op: "R₂ ← R₂ + 2R₃  ve  R₁ ← R₁ − R₃", note: "3. pivotun üstü tamamen temizlendi: y = 2.", m: [["1","1","0","3"],["0","1","0","2"],["0","0","1","3"]], piv: [1,1], hl: [0,1] },
          { op: "R₁ ← R₁ − R₂  (RREF ✓)", note: "Tamamlandı! x = 1, y = 2, z = 3.", m: [["1","0","0","1"],["0","1","0","2"],["0","0","1","3"]], piv: null, hl: [0] }
        ]
      },
      ornek3: {
        name: "Örnek 3 (Pivot = 0 Takası)",
        steps: [
          { op: "Başlangıç: Sol üstte 0 var!", note: "2y+z=5, x+y+z=6, 2x−y+3z=3 → pivot=0 olduğu için satır takası şart!", m: [["0","2","1","5"],["1","1","1","6"],["2","-1","3","3"]], piv: [0,0], hl: [0] },
          { op: "R₁ ↔ R₂", note: "0 olmayan pivot (1) en üste taşındı!", m: [["1","1","1","6"],["0","2","1","5"],["2","-1","3","3"]], piv: [0,0], hl: [0,1] },
          { op: "R₃ ← R₃ − 2R₁", note: "1. sütun altı temizlendi.", m: [["1","1","1","6"],["0","2","1","5"],["0","-3","1","-9"]], piv: [1,1], hl: [2] },
          { op: "R₃ ← R₃ + (3/2)R₂", note: "Üst üçgen form hazır! Geri yerine koyma: (5/2)z = −3/2.", m: [["1","1","1","6"],["0","2","1","5"],["0","0","5/2","-3/2"]], piv: [2,2], hl: [2] },
          { op: "RREF Tamamlandı ✓", note: "Sonuç: x = 19/5, y = 14/5, z = −3/5 (rank = 3, tek çözüm).", m: [["1","0","0","19/5"],["0","1","0","14/5"],["0","0","1","-3/5"]], piv: null, hl: [0,1,2] }
        ]
      },
      ornek4: {
        name: "Örnek 4 (Çözüm Yok)",
        steps: [
          { op: "Başlangıç: Genişletilmiş matris", note: "x + y = 2, x + y = 5", m: [["1","1","2"],["1","1","5"]], piv: [0,0], hl: [] },
          { op: "R₂ ← R₂ − R₁  (ÇELİŞKİ!)", note: "Son satır 0 = 3 diyor! rank(A)=1 < rank([A|b])=2 → Çözüm YOK.", m: [["1","1","2"],["0","0","3"]], piv: [1,2], hl: [1] }
        ]
      },
      ornek5: {
        name: "Örnek 5 (Sonsuz Çözüm)",
        steps: [
          { op: "Başlangıç: Genişletilmiş matris", note: "x + 2y = 4, 2x + 4y = 8", m: [["1","2","4"],["2","4","8"]], piv: [0,0], hl: [] },
          { op: "R₂ ← R₂ − 2R₁  (RREF ✓)", note: "Alt satır 0 = 0! rank(A)=rank([A|b])=1 < 2 → y = t serbest, x = 4 − 2t.", m: [["1","2","4"],["0","0","0"]], piv: [0,0], hl: [1] }
        ]
      }
    };

    let currentKey = "ornek1";
    let stepIdx = 0;

    container.innerHTML = `
      <div class="gauss-lab">
        <div class="lab-preset-row" data-gs-presets></div>
        <div class="gauss-stage" data-gs-stage></div>
        <div class="gauss-nav">
          <button type="button" class="lab-btn" data-gs-prev>← Önceki Adım</button>
          <span class="gauss-counter" data-gs-counter></span>
          <button type="button" class="lab-btn primary" data-gs-next>Sonraki Adım →</button>
        </div>
      </div>
    `;

    const presetWrap = container.querySelector("[data-gs-presets]");
    const stage = container.querySelector("[data-gs-stage]");
    const counter = container.querySelector("[data-gs-counter]");
    const prevBtn = container.querySelector("[data-gs-prev]");
    const nextBtn = container.querySelector("[data-gs-next]");

    Object.keys(presets).forEach((k) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lab-btn" + (k === currentKey ? " active" : "");
      btn.textContent = presets[k].name;
      btn.addEventListener("click", () => {
        currentKey = k;
        stepIdx = 0;
        presetWrap.querySelectorAll(".lab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        render();
      });
      presetWrap.appendChild(btn);
    });

    function render() {
      const p = presets[currentKey];
      const st = p.steps[stepIdx];
      const cols = st.m[0].length;
      const rowsHtml = st.m.map((r, rIdx) => {
        const isHl = st.hl && st.hl.includes(rIdx);
        const cells = r.map((val, cIdx) => {
          const isAug = cIdx === cols - 1;
          const isPiv = st.piv && st.piv[0] === rIdx && st.piv[1] === cIdx;
          return `<td class="${isAug ? "aug-col" : ""}${isPiv ? " piv-cell" : ""}">${val}</td>`;
        }).join("");
        return `<tr class="${isHl ? "hl-row" : ""}">${cells}</tr>`;
      }).join("");

      stage.innerHTML = `
        <div class="gauss-op">${st.op}</div>
        <div class="gauss-matrix-wrap">
          <table class="gauss-matrix">${rowsHtml}</table>
        </div>
        <p class="gauss-note">${st.note}</p>
      `;

      counter.textContent = `Adım ${stepIdx + 1} / ${p.steps.length}`;
      prevBtn.disabled = stepIdx === 0;
      nextBtn.disabled = stepIdx === p.steps.length - 1;
    }

    prevBtn.addEventListener("click", () => {
      if (stepIdx > 0) { stepIdx--; render(); }
    });
    nextBtn.addEventListener("click", () => {
      if (stepIdx < presets[currentKey].steps.length - 1) { stepIdx++; render(); }
    });

    render();
    mountedRerenderers.add(render);
  }

  /* ========================================================================
     LAB 10: 2×2 Determinant, Alan & Ters Matris Laboratuvarı (Hafta 13)
     ======================================================================== */
  function mountDetInverseLab(container) {
    const state = { a: 2, b: 1, c: 1, d: 3 };

    container.innerHTML = `
      <div class="lab-grid">
        <div class="lab-canvas-wrap">
          <canvas class="lab-canvas" data-det-canvas width="380" height="380"></canvas>
        </div>
        <div class="lab-controls">
          <div class="lab-preset-row">
            <button type="button" class="lab-btn active" data-det-preset="std">Normal (Örnek 6)</button>
            <button type="button" class="lab-btn" data-det-preset="neg">Negatif Alan (Örnek 1)</button>
            <button type="button" class="lab-btn" data-det-preset="sing">Tekil det=0 (Örnek 2)</button>
            <button type="button" class="lab-btn" data-det-preset="id">Birim I</button>
          </div>
          <div class="lab-subcard">
            <div style="font-size:0.84rem;font-weight:700;margin-bottom:8px;">Matris A = [ [a, b], [c, d] ]</div>
            <div class="lab-sliders-2x2">
              <label class="mini-field"><span>a</span><input type="number" step="0.5" min="-5" max="5" data-det="a" value="2"></label>
              <label class="mini-field"><span>b</span><input type="number" step="0.5" min="-5" max="5" data-det="b" value="1"></label>
              <label class="mini-field"><span>c</span><input type="number" step="0.5" min="-5" max="5" data-det="c" value="1"></label>
              <label class="mini-field"><span>d</span><input type="number" step="0.5" min="-5" max="5" data-det="d" value="3"></label>
            </div>
          </div>
          <div class="lab-readout" data-det-readout></div>
        </div>
      </div>
    `;

    const canvas = container.querySelector("[data-det-canvas]");
    const readout = container.querySelector("[data-det-readout]");

    function render() {
      const colors = getThemeColors();
      const size = 380;
      const ctx = setupHiDPICanvas(canvas, size);
      const map = drawGrid(ctx, size, 6, colors);

      const { a, b, c, d } = state;
      const det = a * d - b * c;
      const singular = Math.abs(det) < 1e-8;

      // Unit square reference
      ctx.save();
      ctx.strokeStyle = colors.muted;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.4;
      ctx.strokeRect(map.toX(0), map.toY(1), map.step, map.step);
      ctx.restore();

      // Transformed parallelogram (columns v1=(a,c), v2=(b,d))
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(map.toX(0), map.toY(0));
      ctx.lineTo(map.toX(a), map.toY(c));
      ctx.lineTo(map.toX(a + b), map.toY(c + d));
      ctx.lineTo(map.toX(b), map.toY(d));
      ctx.closePath();
      if (singular) {
        ctx.fillStyle = "rgba(220, 38, 38, 0.22)";
        ctx.strokeStyle = colors.danger;
      } else if (det > 0) {
        ctx.fillStyle = colors.dark ? "rgba(45, 212, 191, 0.22)" : "rgba(15, 118, 110, 0.18)";
        ctx.strokeStyle = colors.u;
      } else {
        ctx.fillStyle = "rgba(220, 38, 38, 0.18)";
        ctx.strokeStyle = colors.danger;
      }
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Column arrows
      drawArrow(ctx, map.toX(0), map.toY(0), map.toX(a), map.toY(c), colors.u, { label: `c₁(${fmt(a)},${fmt(c)})` });
      drawArrow(ctx, map.toX(0), map.toY(0), map.toX(b), map.toY(d), colors.v, { label: `c₂(${fmt(b)},${fmt(d)})` });

      if (singular) {
        readout.innerHTML = `
          <div class="ro-status ro-err">✕ TEKİL (SİNGÜLER) — det(A) = 0, Tersi YOK!</div>
          <div style="font-size:0.86rem;margin-top:6px;">Alan tamamen <strong>0</strong>'a çöktü! Sütunlar lineer bağımlı olduğu için bu dönüşüm geri alınamaz.</div>
          <div class="ro-grid" style="margin-top:8px;">
            <div><span>det(A) = ad − bc</span><strong>${fmt(a)}·${fmt(d)} − ${fmt(b)}·${fmt(c)} = 0</strong></div>
            <div><span>rank(A)</span><strong>${a === 0 && b === 0 && c === 0 && d === 0 ? 0 : 1} &lt; 2</strong></div>
          </div>
        `;
      } else {
        const i11 = d / det, i12 = -b / det, i21 = -c / det, i22 = a / det;
        const orientMsg = det > 0 ? "Yönelim korundu (+)" : "Yönelim tersine döndü / ayna (−)";
        readout.innerHTML = `
          <div class="ro-status ${det > 0 ? "ro-ok" : "ro-warn"}">det(A) = ${fmt(det)} — |Alan| = ${fmt(Math.abs(det))} · ${orientMsg}</div>
          <div class="ro-mono" style="margin-top:8px;">
            <strong>A⁻¹</strong> = (1 / ${fmt(det)}) · [${fmt(d)}, ${fmt(-b)}; ${fmt(-c)}, ${fmt(a)}]<br>
            = [ ${fmt(i11)}, ${fmt(i12)} ; ${fmt(i21)}, ${fmt(i22)} ]
          </div>
          <div style="font-size:0.82rem;color:var(--text-muted);margin-top:6px;">det(A⁻¹) = 1 / ${fmt(det)} = <strong>${fmt(1 / det)}</strong> · A·A⁻¹ = I ✓</div>
        `;
      }
    }

    container.querySelectorAll("[data-det]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state[inp.dataset.det] = parseFloat(inp.value) || 0;
        container.querySelectorAll("[data-det-preset]").forEach((b) => b.classList.remove("active"));
        render();
      });
    });

    container.querySelectorAll("[data-det-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = btn.dataset.detPreset;
        if (p === "std") Object.assign(state, { a: 2, b: 1, c: 1, d: 3 });
        if (p === "neg") Object.assign(state, { a: 4, b: 2, c: 3, d: 1 });
        if (p === "sing") Object.assign(state, { a: 1, b: 2, c: 2, d: 4 });
        if (p === "id") Object.assign(state, { a: 1, b: 0, c: 0, d: 1 });
        Object.keys(state).forEach((k) => {
          const inp = container.querySelector(`[data-det="${k}"]`);
          if (inp) inp.value = state[k];
        });
        container.querySelectorAll("[data-det-preset]").forEach((b) => b.classList.toggle("active", b === btn));
        render();
      });
    });

    render();
    mountedRerenderers.add(render);
  }

  /* ========================================================================
     Public Registry
     ======================================================================== */
  const LAB_CATALOG = [
    {
      id: "vector-lab",
      week: 10,
      title: "2B Vektör İşlemleri & Diklik Laboratuvarı",
      description: "u ve v vektörlerini kaydırıcılarla değiştirin; toplama (paralelkenar), çıkarma, skaler çarpım, uzunluk, iç çarpım ve 90° diklik koşulunu canlı gözlemleyin.",
      mount: mountVectorLab
    },
    {
      id: "span-lab",
      week: 10,
      title: "Lineer Kombinasyon & Span (Germe) Laboratuvarı",
      description: "İki vektör bağımsızsa tüm düzleme ulaşır; paralelse sadece tek bir doğru üzerinde hapsolur. c₁ ve c₂ katsayılarıyla gezinin.",
      mount: mountSpanLab
    },
    {
      id: "matrix-transpose-lab",
      week: 11,
      title: "Özel Matris Türleri & Transpoz (A → Aᵀ) Laboratuvarı",
      description: "Kare, köşegen, birim, simetrik ve üçgen matrislerin yapılarını inceleyin; satırların renkli biçimde sütunlara dönüşmesini deneyin.",
      mount: mountMatrixTransposeLab
    },
    {
      id: "pixel-matrix-lab",
      week: 11,
      title: "Piksel Matrisi — Görüntü = Matris Laboratuvarı",
      description: "Veri biliminde siyah-beyaz bir görüntü 0–255 arası değerlerden oluşan bir matristir. Piksel değerlerini boyayarak görüntüyü değiştirin.",
      mount: mountPixelMatrixLab
    },
    {
      id: "matmul-lab",
      week: 11,
      title: "Adım Adım Matris Çarpımı (A·B) Laboratuvarı",
      description: "Boyut kuralını test edin; sonuç matrisindeki herhangi bir hücreye tıklayarak ilgili satır ve sütunun iç çarpım hesabını adım adım görün.",
      mount: mountMatmulLab
    },
    {
      id: "rotation-lab",
      week: 11,
      title: "2B Geometrik Dönüşümler (Av) Laboratuvarı",
      description: "Döndürme, büyütme ve yansıtma matrislerinin bir vektörü ve birim kareyi nasıl dönüştürdüğünü sütun uzayı kombinasyonuyla izleyin.",
      mount: mountRotationLab
    },
    {
      id: "nn-lab",
      week: 11,
      title: "Canlı Yapay Sinir Ağı Katmanı (y = Wx + b)",
      description: "PDF Örnek 21'deki yapay sinir ağı katmanında ağırlık (W), girdi (x) ve sapma (b) değerlerini değiştirerek nöron çıkışlarını anlık hesaplayın.",
      mount: mountNNLab
    },
    {
      id: "system-geometry-lab",
      week: 12,
      title: "2 Bilinmeyenli Lineer Sistem Geometrisi",
      description: "İki doğrunun kesişmesini (tek çözüm), çakışmasını (sonsuz çözüm) ve paralel kalmasını (çözüm yok) canlı olarak deneyin; rank değerlerini izleyin.",
      mount: mountSystemGeometryLab
    },
    {
      id: "gauss-stepper-lab",
      week: 12,
      title: "Adım Adım Gauss-Jordan (RREF) Laboratuvarı",
      description: "PDF'teki örnek sistemleri seçip her satır işlemini, pivot değişimini ve RREF'e gidişi adım adım renkli vurgularla izleyin.",
      mount: mountGaussStepperLab
    },
    {
      id: "det-inverse-lab",
      week: 13,
      title: "2×2 Determinant, Alan & Ters Matris Laboratuvarı",
      description: "Paralelkenarın işaretli alanını (det), yönelim değişimini, tekil matris çökmesini (det=0) ve A⁻¹ hesabını canlı olarak inceleyin.",
      mount: mountDetInverseLab
    }
  ];

  const labMap = Object.create(null);
  LAB_CATALOG.forEach((l) => { labMap[l.id] = l; });

  window.VBA131_VISUALS = {
    catalog: LAB_CATALOG,
    mount: function (visualId, container) {
      if (!container) return;
      const lab = labMap[visualId];
      if (!lab) {
        container.innerHTML = `<div class="empty-state">Görselleştirme bulunamadı: <code>${visualId}</code></div>`;
        return;
      }
      lab.mount(container);
    },
    clearRegistry: function () {
      mountedRerenderers.clear();
    },
    rerenderAll: function () {
      mountedRerenderers.forEach((fn) => {
        try { fn(); } catch (_) { /* ignore detached */ }
      });
    }
  };
})();
