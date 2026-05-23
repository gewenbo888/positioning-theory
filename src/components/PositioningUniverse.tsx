"use client";

import { useEffect, useRef, useState } from "react";
import { useLang, t } from "./lang";
import { UNI_NODES, UNI_LINKS, UNI_TYPES, UniType } from "./content";

type Sim = { id: string; x: number; y: number; vx: number; vy: number };

/** Section 10 — the positioning universe: a draggable force-directed graph of
 *  everything competing for cognitive space, colored by kind. */
export default function PositioningUniverse() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { lang } = useLang();
  const langRef = useRef(lang);
  langRef.current = lang;
  const [hoverType, setHoverType] = useState<UniType | null>(null);
  const hoverTypeRef = useRef<UniType | null>(null);
  hoverTypeRef.current = hoverType;

  const COLOR: Record<UniType, string> = Object.fromEntries(
    UNI_TYPES.map((tp) => [tp.key, tp.color])
  ) as Record<UniType, string>;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);

    let w = (canvas.width = canvas.clientWidth * dpr);
    let h = (canvas.height = canvas.clientHeight * dpr);

    const nodeById = new Map(UNI_NODES.map((nd) => [nd.id, nd]));
    const sims: Sim[] = UNI_NODES.map((nd, i) => ({
      id: nd.id,
      x: w / 2 + Math.cos((i / UNI_NODES.length) * 6.28) * w * 0.22,
      y: h / 2 + Math.sin((i / UNI_NODES.length) * 6.28) * h * 0.22,
      vx: 0, vy: 0,
    }));
    const simById = new Map(sims.map((s) => [s.id, s]));
    const links = UNI_LINKS.filter((l) => simById.has(l.s) && simById.has(l.t));
    const degree = new Map<string, number>();
    links.forEach((l) => {
      degree.set(l.s, (degree.get(l.s) || 0) + 1);
      degree.set(l.t, (degree.get(l.t) || 0) + 1);
    });
    const neighbors = new Map<string, Set<string>>();
    UNI_NODES.forEach((nd) => neighbors.set(nd.id, new Set()));
    links.forEach((l) => { neighbors.get(l.s)!.add(l.t); neighbors.get(l.t)!.add(l.s); });

    const onResize = () => {
      w = canvas.width = canvas.clientWidth * dpr;
      h = canvas.height = canvas.clientHeight * dpr;
    };
    window.addEventListener("resize", onResize);

    let drag: Sim | null = null;
    let hover: Sim | null = null;
    const pos = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr };
    };
    const pick = (mx: number, my: number) => {
      let best: Sim | null = null, bd = 26 * dpr;
      for (const s of sims) {
        const d = Math.hypot(s.x - mx, s.y - my);
        if (d < bd) { bd = d; best = s; }
      }
      return best;
    };
    const onDown = (e: PointerEvent) => {
      const { x, y } = pos(e);
      drag = pick(x, y);
      if (drag) canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      const { x, y } = pos(e);
      if (drag) { drag.x = x; drag.y = y; drag.vx = 0; drag.vy = 0; }
      else { hover = pick(x, y); canvas.style.cursor = hover ? "grab" : "default"; }
    };
    const onUp = () => { drag = null; };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointerleave", () => { hover = null; });

    let raf = 0;
    const tick = () => {
      const cx = w / 2, cy = h / 2;
      // physics
      for (let i = 0; i < sims.length; i++) {
        const a = sims[i];
        for (let j = i + 1; j < sims.length; j++) {
          const b = sims[j];
          let dx = a.x - b.x, dy = a.y - b.y;
          let d2 = dx * dx + dy * dy;
          if (d2 < 1) d2 = 1;
          const f = (4200 * dpr * dpr) / d2;
          const d = Math.sqrt(d2);
          const fx = (dx / d) * f, fy = (dy / d) * f;
          a.vx += fx; a.vy += fy; b.vx -= fx; b.vy -= fy;
        }
      }
      const rest = 96 * dpr;
      for (const l of links) {
        const a = simById.get(l.s)!, b = simById.get(l.t)!;
        const dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1;
        const f = (d - rest) * 0.012;
        const fx = (dx / d) * f, fy = (dy / d) * f;
        a.vx += fx; a.vy += fy; b.vx -= fx; b.vy -= fy;
      }
      for (const s of sims) {
        s.vx += (cx - s.x) * 0.0016;
        s.vy += (cy - s.y) * 0.0016;
        if (s !== drag) {
          s.vx *= 0.86; s.vy *= 0.86;
          s.x += s.vx * 0.18; s.y += s.vy * 0.18;
        }
        const m = 18 * dpr;
        s.x = Math.max(m, Math.min(w - m, s.x));
        s.y = Math.max(m, Math.min(h - m, s.y));
      }

      ctx.clearRect(0, 0, w, h);
      const ht = hoverTypeRef.current;
      const hi = hover?.id;
      const hiSet = hi ? neighbors.get(hi)! : null;

      // links
      for (const l of links) {
        const a = simById.get(l.s)!, b = simById.get(l.t)!;
        const lit = hi ? (l.s === hi || l.t === hi) : ht ? (nodeById.get(l.s)!.type === ht || nodeById.get(l.t)!.type === ht) : false;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = lit ? "rgba(255,143,181,0.5)" : (hi || ht) ? "rgba(165,158,194,0.05)" : "rgba(165,158,194,0.14)";
        ctx.lineWidth = (lit ? 1.4 : 0.7) * dpr;
        ctx.stroke();
      }
      // nodes
      for (const nd of UNI_NODES) {
        const s = simById.get(nd.id)!;
        const col = COLOR[nd.type];
        const deg = degree.get(nd.id) || 1;
        const r = (6 + nd.weight * 6 + Math.min(deg, 6) * 1.1) * dpr;
        const dim = hi ? !(nd.id === hi || hiSet!.has(nd.id)) : ht ? nd.type !== ht : false;
        const alpha = dim ? 0.18 : 1;
        // halo
        ctx.beginPath();
        ctx.arc(s.x, s.y, r * 1.9, 0, Math.PI * 2);
        ctx.fillStyle = hexA(col, dim ? 0.04 : 0.14);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.fillStyle = hexA(col, alpha);
        ctx.shadowColor = col;
        ctx.shadowBlur = dim ? 0 : 12 * dpr;
        ctx.fill();
        ctx.shadowBlur = 0;
        // label
        if (!dim) {
          const label = t(nd.label, langRef.current);
          ctx.font = `${(nd.weight > 0.85 ? 12 : 10.5) * dpr}px ${langRef.current === "zh" ? '"Noto Sans SC"' : '"Manrope"'}, sans-serif`;
          ctx.textAlign = "center";
          ctx.fillStyle = "rgba(247,245,251,0.92)";
          ctx.fillText(label, s.x, s.y + r + 12 * dpr);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="holo rounded-2xl p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {UNI_TYPES.map((tp) => (
          <button
            key={tp.key}
            onMouseEnter={() => setHoverType(tp.key)}
            onMouseLeave={() => setHoverType(null)}
            onClick={() => setHoverType(hoverType === tp.key ? null : tp.key)}
            className="flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.68rem] transition"
            style={{
              borderColor: hoverType === tp.key ? tp.color : "rgba(255,143,181,0.15)",
              color: hoverType === tp.key ? "#f7f5fb" : "#a59ec2",
              background: hoverType === tp.key ? `${tp.color}22` : "transparent",
            }}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: tp.color }} />
            <span className={lang === "zh" ? "zh" : "mono"}>{t(tp.label, lang)}</span>
          </button>
        ))}
      </div>
      <canvas ref={ref} className="block h-[460px] w-full touch-none sm:h-[540px]" />
      <p className="mt-3 text-center font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ghost-500">
        {lang === "zh" ? "拖动节点 · 悬停以追踪它的引力 · 点击图例隔离一类" : "Drag a node · hover to trace its gravity · click a legend chip to isolate a kind"}
      </p>
    </div>
  );
}

function hexA(hex: string, a: number) {
  const m = hex.replace("#", "");
  const r = parseInt(m.slice(0, 2), 16), g = parseInt(m.slice(2, 4), 16), b = parseInt(m.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}
