"use client";

import { useEffect, useRef, useState } from "react";
import { T, useLang, t } from "./lang";
import { POLES, FRAMES, Pole } from "./content";

/* ------------------------------------------------------------------
   SECTION 5 — NARRATIVE WAR
   ~180 minds drift under brownian motion, pulled toward 3 ideological
   poles by force ∝ strength / distance². Each mind takes the colour of
   the pole pulling it hardest. Amplifying a pole spikes its strength
   (~3s decay) + emits a pulse ring, visibly dragging minds across.
   ------------------------------------------------------------------ */

type Mind = { x: number; y: number; vx: number; vy: number; r: number; g: number; b: number; pole: number };
type Ring = { pole: number; t: number };
type Well = { x: number; y: number; rgb: [number, number, number] };

const MIND_COUNT = 180;

function hexRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export default function NarrativeWar() {
  const { lang } = useLang();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // live state read inside the rAF loop via refs (avoid restarting the loop)
  const boostRef = useRef<number[]>(POLES.map(() => 0)); // remaining boost time per pole (seconds)
  const ringsRef = useRef<Ring[]>([]);

  const [shares, setShares] = useState<number[]>(POLES.map(() => 0));

  const amplify = (i: number) => {
    boostRef.current[i] = 3; // seconds of elevated strength
    ringsRef.current.push({ pole: i, t: 0 });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const poleRgb = POLES.map((p) => hexRgb(p.color));
    let W = 0;
    let H = 0;
    let dpr = 1;
    let minds: Mind[] = [];
    let wells: Well[] = [];

    const layout = () => {
      // triangle: Order top-center, Liberty bottom-left, Belonging bottom-right
      wells = [
        { x: W * 0.5, y: H * 0.2, rgb: poleRgb[0] },
        { x: W * 0.2, y: H * 0.82, rgb: poleRgb[1] },
        { x: W * 0.8, y: H * 0.82, rgb: poleRgb[2] },
      ];
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = wrap.clientWidth;
      H = Math.max(460, Math.min(540, Math.round(W * 0.62)));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layout();
      if (minds.length === 0) {
        minds = Array.from({ length: MIND_COUNT }, () => ({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: 165,
          g: 158,
          b: 194,
          pole: 0,
        }));
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let raf = 0;
    let last = performance.now();
    let shareTick = 0;

    const loop = (now: number) => {
      const dts = Math.min((now - last) / 1000, 0.05); // seconds elapsed
      const dt = Math.min((now - last) / 16.67, 2.5); // elapsed in 60fps frames
      last = now;

      // decay boosts
      for (let i = 0; i < boostRef.current.length; i++) {
        if (boostRef.current[i] > 0) boostRef.current[i] = Math.max(0, boostRef.current[i] - dts);
      }
      const strengths = POLES.map((_, i) => 1 + (boostRef.current[i] > 0 ? 2.4 * (boostRef.current[i] / 3) : 0));

      // backdrop
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "rgba(5,6,11,0.42)";
      ctx.fillRect(0, 0, W, H);

      // expanding pulse rings
      ringsRef.current = ringsRef.current.filter((ring) => {
        ring.t += dts;
        const life = ring.t / 1.6;
        if (life >= 1) return false;
        const w = wells[ring.pole];
        const rad = life * Math.max(W, H) * 0.55;
        ctx.beginPath();
        ctx.arc(w.x, w.y, rad, 0, Math.PI * 2);
        const [r, g, b] = w.rgb;
        ctx.strokeStyle = `rgba(${r},${g},${b},${0.5 * (1 - life)})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        return true;
      });

      // pole wells
      const counts = [0, 0, 0];
      wells.forEach((w, i) => {
        const [r, g, b] = w.rgb;
        const boosted = boostRef.current[i] > 0;
        const grd = ctx.createRadialGradient(w.x, w.y, 0, w.x, w.y, boosted ? 92 : 64);
        grd.addColorStop(0, `rgba(${r},${g},${b},${boosted ? 0.55 : 0.34})`);
        grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(w.x, w.y, boosted ? 92 : 64, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w.x, w.y, 7, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
      });

      // minds
      for (const m of minds) {
        // brownian
        m.vx += (Math.random() - 0.5) * 0.12;
        m.vy += (Math.random() - 0.5) * 0.12;

        let best = 0;
        let bestF = -1;
        for (let i = 0; i < wells.length; i++) {
          const w = wells[i];
          const dx = w.x - m.x;
          const dy = w.y - m.y;
          const d2 = dx * dx + dy * dy + 900;
          const f = (strengths[i] * 1800) / d2;
          m.vx += (dx / Math.sqrt(d2)) * f * 0.02 * dt;
          m.vy += (dy / Math.sqrt(d2)) * f * 0.02 * dt;
          if (f > bestF) {
            bestF = f;
            best = i;
          }
        }
        m.pole = best;
        counts[best]++;

        // damping + integrate
        m.vx *= 0.93;
        m.vy *= 0.93;
        m.x += m.vx * dt;
        m.y += m.vy * dt;

        // soft bounds
        if (m.x < 4) { m.x = 4; m.vx = Math.abs(m.vx); }
        if (m.x > W - 4) { m.x = W - 4; m.vx = -Math.abs(m.vx); }
        if (m.y < 4) { m.y = 4; m.vy = Math.abs(m.vy); }
        if (m.y > H - 4) { m.y = H - 4; m.vy = -Math.abs(m.vy); }

        // lerp colour toward allegiant pole
        const [tr, tg, tb] = wells[best].rgb;
        m.r += (tr - m.r) * 0.06;
        m.g += (tg - m.g) * 0.06;
        m.b += (tb - m.b) * 0.06;

        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${m.r | 0},${m.g | 0},${m.b | 0})`;
        ctx.fill();
      }

      // publish shares ~6x/sec
      shareTick += dts;
      if (shareTick > 0.16) {
        shareTick = 0;
        const total = counts[0] + counts[1] + counts[2] || 1;
        setShares(counts.map((c) => Math.round((c / total) * 100)));
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="w-full">
      {/* live allegiance bars + amplify buttons */}
      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        {POLES.map((p: Pole, i) => (
          <div key={p.id} className="holo rounded-xl p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: p.color, boxShadow: `0 0 10px ${p.color}` }} />
                <span className={`display text-sm ${lang === "zh" ? "zh" : ""}`} style={{ color: p.color }}>
                  {t(p.name, lang)}
                </span>
              </div>
              <span className="mono text-sm" style={{ color: p.color }}>{shares[i]}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-void-700">
              <div
                className="h-full rounded-full transition-[width] duration-200"
                style={{ width: `${shares[i]}%`, background: p.color, boxShadow: `0 0 10px ${p.color}` }}
              />
            </div>
            <p className={`mt-2 text-[0.7rem] leading-snug text-ghost-300 ${lang === "zh" ? "zh" : ""}`}>{t(p.claim, lang)}</p>
            <button
              onClick={() => amplify(i)}
              className="mono mt-3 w-full rounded-md border px-2 py-1.5 text-[0.66rem] uppercase tracking-wider transition hover:brightness-125"
              style={{ borderColor: `${p.color}55`, color: p.color, background: `${p.color}12` }}
            >
              <T v={{ en: `Amplify ${p.name.en}`, zh: `放大「${p.name.zh}」` }} />
            </button>
          </div>
        ))}
      </div>

      {/* simulation */}
      <div ref={wrapRef} className="relative w-full overflow-hidden rounded-2xl border border-ion-500/15 mind-bg">
        <canvas ref={canvasRef} className="block w-full" />
        <div className="pointer-events-none absolute left-3 top-3">
          <span className="label-mono">
            <T v={{ en: "Narrative warfare · live", zh: "叙事战 · 实时" }} />
          </span>
        </div>
      </div>

      <p className={`mt-3 text-center text-xs text-ghost-500 ${lang === "zh" ? "zh" : ""}`}>
        <T
          v={{
            en: "Minds drift between competing claims, pulled hardest by whichever story has the strongest gravity — the quiet physics of every information war.",
            zh: "心智在相互竞争的主张之间漂移，被引力最强的故事拉扯得最厉害——那是每一场信息战安静的物理学。",
          }}
        />
      </p>

      {/* the four framing techniques */}
      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {FRAMES.map((f, i) => (
          <div key={i} className="holo-cyan rounded-xl p-4">
            <div className="flex items-center gap-2">
              <span className="mono text-[0.66rem] text-cyan-400">{String(i + 1).padStart(2, "0")}</span>
              <h4 className={`display text-sm text-cyan-300 ${lang === "zh" ? "zh" : ""}`}>{t(f.name, lang)}</h4>
            </div>
            <p className={`mt-2 text-[0.75rem] leading-relaxed text-ghost-300 ${lang === "zh" ? "zh" : ""}`}>{t(f.how, lang)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
