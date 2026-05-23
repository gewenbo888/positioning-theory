"use client";

import { useEffect, useRef } from "react";
import { useLang } from "./lang";

/** Hero background: a living "mind-space" — a gravity-reactive particle field
 *  with concept-words orbiting a central attractor. The whole information
 *  universe, quietly competing for the centre. */
export default function PositioningField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { lang } = useLang();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(devicePixelRatio || 1, 2);
    let w = (canvas.width = canvas.clientWidth * dpr);
    let h = (canvas.height = canvas.clientHeight * dpr);

    const COLORS = ["255,45,117", "34,211,238", "155,92,255", "255,143,181"];

    // concept-words orbiting the centre of perception
    const WORDS_EN = ["Apple", "Tesla", "Coca-Cola", "Democracy", "Capitalism", "AI", "Freedom", "Bitcoin", "Nationalism", "Religion", "Identity", "Algorithms"];
    const WORDS_ZH = ["苹果", "特斯拉", "可口可乐", "民主", "资本主义", "人工智能", "自由", "比特币", "民族主义", "宗教", "身份", "算法"];
    const labels = lang === "zh" ? WORDS_ZH : WORDS_EN;

    type Orb = { ang: number; rad: number; spd: number; ci: number; label: string; bob: number };
    type P = { x: number; y: number; vx: number; vy: number; r: number; ci: number };
    let orbs: Orb[] = [];
    let parts: P[] = [];

    const mouse = { x: -9999, y: -9999, active: false };

    const build = () => {
      const minDim = Math.min(w, h);
      orbs = labels.map((label, i) => ({
        ang: (i / labels.length) * Math.PI * 2 + Math.random() * 0.4,
        rad: minDim * (0.2 + (i % 3) * 0.12) + Math.random() * 30 * dpr,
        spd: (0.0006 + Math.random() * 0.0009) * (i % 2 ? 1 : -1),
        ci: i % COLORS.length,
        label,
        bob: Math.random() * Math.PI * 2,
      }));
      const count = Math.floor((w * h) / (16000 * dpr));
      parts = Array.from({ length: Math.min(count, 170) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18 * dpr,
        vy: (Math.random() - 0.5) * 0.18 * dpr,
        r: (0.6 + Math.random() * 1.6) * dpr,
        ci: Math.floor(Math.random() * COLORS.length),
      }));
    };

    const onResize = () => {
      w = canvas.width = canvas.clientWidth * dpr;
      h = canvas.height = canvas.clientHeight * dpr;
      build();
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) * dpr;
      mouse.y = (e.clientY - r.top) * dpr;
      mouse.active = true;
    };
    const onLeave = () => { mouse.active = false; mouse.x = -9999; mouse.y = -9999; };

    window.addEventListener("resize", onResize);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    build();

    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 1;
      const cx = w / 2;
      const cy = h * 0.46;
      ctx.clearRect(0, 0, w, h);

      // central core glow
      const coreR = (10 + Math.sin(t * 0.03) * 3) * dpr;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 9);
      grad.addColorStop(0, "rgba(255,45,117,0.16)");
      grad.addColorStop(1, "rgba(255,45,117,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 9, 0, Math.PI * 2);
      ctx.fill();

      // particles + mouse gravity + constellation
      const R = 150 * dpr;
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        // slow pull toward centre — information gravity
        p.vx += (cx - p.x) * 0.0000016 * dpr;
        p.vy += (cy - p.y) * 0.0000016 * dpr;
        if (mouse.active) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / R) * 0.6;
            p.vx += (dx / d) * f * dpr * 0.3;
            p.vy += (dy / d) * f * dpr * 0.3;
          }
        }
        p.vx *= 0.985; p.vy *= 0.985;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${COLORS[p.ci]},0.6)`;
        ctx.fill();
      }
      // constellation lines near the cursor
      if (mouse.active) {
        for (let i = 0; i < parts.length; i++) {
          const p = parts[i];
          const mdx = p.x - mouse.x, mdy = p.y - mouse.y;
          if (mdx * mdx + mdy * mdy > R * R) continue;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = `rgba(${COLORS[p.ci]},0.10)`;
          ctx.lineWidth = 0.5 * dpr;
          ctx.stroke();
        }
      }

      // orbiting concept words
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const o of orbs) {
        o.ang += o.spd;
        o.bob += 0.01;
        const wob = Math.sin(o.bob) * 8 * dpr;
        const x = cx + Math.cos(o.ang) * (o.rad + wob);
        const y = cy + Math.sin(o.ang) * (o.rad + wob) * 0.62;
        // tether to centre
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = `rgba(${COLORS[o.ci]},0.07)`;
        ctx.lineWidth = 0.6 * dpr;
        ctx.stroke();
        // node
        ctx.beginPath();
        ctx.arc(x, y, 2.4 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${COLORS[o.ci]},0.9)`;
        ctx.fill();
        // label
        const fs = (lang === "zh" ? 13 : 12) * dpr;
        ctx.font = `500 ${fs}px "Space Mono", ui-monospace, monospace`;
        ctx.fillStyle = `rgba(${COLORS[o.ci]},0.82)`;
        ctx.shadowColor = `rgba(${COLORS[o.ci]},0.7)`;
        ctx.shadowBlur = 12 * dpr;
        ctx.fillText(o.label, x, y - 11 * dpr);
        ctx.shadowBlur = 0;
      }

      // core
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 0.4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.shadowColor = "rgba(255,45,117,0.9)";
      ctx.shadowBlur = 22 * dpr;
      ctx.fill();
      ctx.shadowBlur = 0;

      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [lang]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}
