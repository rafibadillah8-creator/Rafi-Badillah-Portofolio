/*
 * ASCII butterfly background for the portfolio About section.
 * Butterfly wing geometry adapted from the uploaded ASCII Animals project:
 * https://github.com/DesignerStephen1/ascii-animals
 *
 * MIT License
 * Copyright (c) 2026 drewdi
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
(() => {
  "use strict";
  const section = document.getElementById("tentang");
  const canvas = document.getElementById("about-ascii");
  if (!section || !canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const rand = (a, b) => a + Math.random() * (b - a);
  const FORE = { from: -0.3, to: 1.0, reach: 0.56, peak: 0.55, round: 0.5, scallop: 0 };
  const HIND = { from: -1.45, to: 0.15, reach: 0.44, peak: 0.48, round: 0.42, scallop: 0.04 };
  let w = 1, h = 1, dpr = 1, elapsed = 0, last = 0, raf = 0, visible = false;
  let butterflies = [], dust = [];

  function reach(l, phi, t) {
    if (t <= 0 || t >= 1) return 0;
    const s = t < l.peak ? (t / l.peak) * 0.5 : 0.5 + ((t - l.peak) / (1 - l.peak)) * 0.5;
    const r = l.reach * Math.pow(Math.sin(Math.PI * s), l.round);
    return l.scallop ? r * (1 - l.scallop * (0.5 + 0.5 * Math.cos(t * Math.PI * 14))) : r;
  }
  function inWing(l, du, vw) {
    const phi = Math.atan2(du, vw), t = (phi - l.from) / (l.to - l.from);
    if (t <= 0 || t >= 1) return null;
    const r = Math.hypot(du, vw), max = reach(l, phi, t);
    return r <= max ? { t, r: r / max } : null;
  }
  function bodyWidth(u) {
    if (u > 0.17 || u < -0.32) return 0;
    if (u > 0.11) return Math.sqrt(Math.max(0, 0.03 * 0.03 - (u - 0.14) ** 2));
    if (u > -0.04) return 0.034;
    return 0.03 * (1 - 0.6 * ((-0.04 - u) / 0.28));
  }
  function seed() {
    const count = w < 640 ? 1 : w < 1000 ? 2 : 3;
    butterflies = Array.from({ length: count }, (_, i) => {
      const left = i % 2 === 1;
      return {
        x: left ? rand(-w * 0.08, w * 0.3) : rand(w * 0.68, w * 1.05),
        y: rand(h * 0.08, h * 0.92), vx: rand(7, 16) * (left ? 1 : -1),
<<<<<<< HEAD
        vy: rand(-3, 3), span: rand(78, 112), depth: rand(0.62, 1),
        alpha: rand(0.27, 0.35), phase: rand(0, Math.PI * 2),
=======
        vy: rand(-3, 3), span: rand(138, 184), depth: rand(0.72, 1),
        alpha: rand(0.42, 0.58), phase: rand(0, Math.PI * 2),
>>>>>>> 4c6644c1d1bbc2613d78a1ecbfd2cbad2d449612
        flap: rand(1.7, 2.5), sway: rand(0.7, 1.7), seed: rand(0, 90), left
      };
    });
    dust = Array.from({ length: w < 640 ? 26 : 48 }, () => ({
      x: rand(0, w), y: rand(0, h), vx: rand(-3, 3), vy: rand(-4, 2),
      depth: rand(0.4, 1), phase: rand(0, Math.PI * 2), speed: rand(0.4, 1.2),
      glyph: [".", "·", ":", "+", "*", "o"][Math.floor(rand(0, 6))]
    }));
  }
  function resize() {
    const rect = section.getBoundingClientRect();
    w = Math.max(1, rect.width); h = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed(); draw(0, 0);
  }
  function drawDust(time, dt) {
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (const p of dust) {
      if (!reduced.matches && dt) {
        p.x += p.vx * p.depth * dt;
        p.y += (p.vy * p.depth + Math.sin(time * p.speed + p.phase) * 2) * dt;
        if (p.x < -8) p.x = w + 8; if (p.x > w + 8) p.x = -8;
        if (p.y < -8) p.y = h + 8; if (p.y > h + 8) p.y = -8;
      }
      const pulse = 0.5 + 0.5 * Math.sin(time * 1.1 + p.phase);
      ctx.font = Math.round(9 + p.depth * 4) + "px ui-monospace, Consolas, monospace";
<<<<<<< HEAD
      ctx.fillStyle = "rgba(65, 91, 119, " + ((0.11 + pulse * 0.09) * p.depth).toFixed(3) + ")";
=======
      ctx.fillStyle = "rgba(65, 91, 119, " + ((0.16 + pulse * 0.16) * p.depth).toFixed(3) + ")";
>>>>>>> 4c6644c1d1bbc2613d78a1ecbfd2cbad2d449612
      ctx.fillText(p.glyph, p.x, p.y);
    }
  }
  function drawButterfly(b, time) {
    const open = 0.13 + 0.87 * Math.pow(0.5 + 0.5 * Math.cos(b.phase), 0.8);
    const cw = 10.4, ch = 12.8, cols = Math.ceil(b.span * 1.34 / cw), rows = Math.ceil(b.span * 1.26 / ch);
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(Math.sin(time * 0.75 + b.seed) * 0.045 + (b.left ? 0.04 : -0.04));
    ctx.scale(b.depth, b.depth * (0.9 + 0.1 * Math.sin(time * 0.35 + b.seed)));
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "12px ui-monospace, Consolas, monospace";
    for (let y = 0; y < rows; y++) {
      const dy = (y - (rows - 1) / 2) * ch;
      for (let x = 0; x < cols; x++) {
        const dx = (x - (cols - 1) / 2) * cw, u = dx / b.span, v = dy / b.span, av = Math.abs(v);
        const bw = bodyWidth(u); let glyph = "", color = "";
        if (bw > 0 && av <= Math.max(bw, 0.012)) {
          glyph = u > 0.1 ? "@" : (u < -0.19 ? "." : "#");
          color = "rgba(38, 58, 82, " + (b.alpha * 1.25).toFixed(3) + ")";
        } else {
          const fore = inWing(FORE, u - 0.06, av / open);
          const part = fore || inWing(HIND, u + 0.02, av / open);
          if (part) {
            if (part.r > 0.88) {
              glyph = fore && part.r < 0.96 && Math.abs(((part.t * 5) % 1) - 0.5) < 0.14 ? "o" : ":";
              color = "rgba(37, 55, 78, " + (b.alpha * 0.95).toFixed(3) + ")";
            } else if (part.r < 0.09) {
              glyph = "@"; color = "rgba(37, 55, 78, " + (b.alpha * 1.1).toFixed(3) + ")";
            } else {
              const set = part.r > 0.62 ? ["+", "*", "x", "o"] : [".", ":", "+", "*"];
              glyph = set[Math.floor((part.t * 7 + part.r * 4 + b.seed) % set.length)];
              color = "rgba(59, 103, 145, " + (b.alpha * (0.72 + (1 - part.r) * 0.42)).toFixed(3) + ")";
            }
          }
        }
        if (glyph) { ctx.fillStyle = color; ctx.fillText(glyph, dx, dy); }
      }
    }
    ctx.fillStyle = "rgba(45, 67, 91, " + (b.alpha * 1.05).toFixed(3) + ")";
    ctx.fillText("/", b.span * 0.16, -b.span * 0.13);
    ctx.fillText("\\", b.span * 0.16, b.span * 0.13);
    ctx.restore();
  }
  function update(dt, time) {
    for (const b of butterflies) {
      if (reduced.matches) continue;
      b.phase += dt * b.flap * Math.PI * 2;
      b.x += b.vx * dt;
      b.y += (b.vy + Math.sin(time * b.sway + b.seed) * 5) * dt;
      if (!b.left && b.x < -b.span * 1.6) { b.x = w + b.span * 1.4; b.y = rand(h * 0.08, h * 0.92); }
      if (b.left && b.x > w + b.span * 1.6) { b.x = -b.span * 1.4; b.y = rand(h * 0.08, h * 0.92); }
      if (b.y < -b.span) b.y = h + b.span;
      if (b.y > h + b.span) b.y = -b.span;
    }
  }
  function draw(time, dt) {
    ctx.clearRect(0, 0, w, h);
    drawDust(time, dt);
    for (const b of butterflies) drawButterfly(b, time);
  }
  function frame(now) {
    if (!visible || document.hidden || reduced.matches) { raf = 0; draw(elapsed, 0); return; }
    const dt = last ? Math.min(0.04, (now - last) / 1000) : 0;
    last = now; elapsed += dt; update(dt, elapsed); draw(elapsed, dt);
    raf = requestAnimationFrame(frame);
  }
  function sync() {
    const run = visible && !document.hidden && !reduced.matches;
    if (run && !raf) { last = 0; raf = requestAnimationFrame(frame); }
    else if (!run && raf) { cancelAnimationFrame(raf); raf = 0; draw(elapsed, 0); }
  }
  const intersection = new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.isIntersecting); sync();
  }, { rootMargin: "120px 0px" });
  intersection.observe(section);
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(section);
  else window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", sync);
  if (reduced.addEventListener) reduced.addEventListener("change", sync);
  else if (reduced.addListener) reduced.addListener(sync);
  resize();
})();