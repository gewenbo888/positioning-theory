"use client";

import { useEffect, useRef, useState } from "react";
import { T, useLang, t } from "./lang";
import { CAPTORS, ATTENTION_FACTS, Captor } from "./content";

/* ------------------------------------------------------------------
   SECTION 8 — ATTENTION BATTLEFIELD
   A FIXED pool of ~150 attention particles. 6 captors sit evenly
   around a circle, each with a `pull` weight. Every particle is held
   by exactly one captor and orbits it; periodically each is re-drawn
   to a captor with probability ∝ effective pull. Shares are strictly
   zero-sum (sum = 100%). Clicking a captor spikes its pull (~3s) and
   you SEE the others lose particles.
   ------------------------------------------------------------------ */

type Particle = { captor: number; ang: number; rad: number; spin: number };
type Well = { x: number; y: number; rgb: [number, number, number] };

const PARTICLE_COUNT = 150;

function hexRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export default function AttentionBattlefield() {
  const { lang } = useLang();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const langRef = useRef(lang);
  langRef.current = lang;
  const boostRef = useRef<number[]>(CAPTORS.map(() => 0)); // remaining boost seconds

  const [shares, setShares] = useState<number[]>(CAPTORS.map(() => 0));

  const boost = (i: number) => {
    boostRef.current[i] = 3;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const captorRgb = CAPTORS.map((c) => hexRgb(c.color));
    const N = CAPTORS.length;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let cx = 0;
    let cy = 0;
    let ringR = 0;
    let wells: Well[] = [];

    // fixed pool — distributed to start by base pull weight
    const particles: Particle[] = [];
    {
      const totalPull = CAPTORS.reduce((s, c) => s + c.pull, 0);
      for (let p = 0; p < PARTICLE_COUNT; p++) {
        let roll = Math.random() * totalPull;
        let captor = 0;
        for (let i = 0; i < N; i++) {
          roll -= CAPTORS[i].pull;
          if (roll <= 0) { captor = i; break; }
        }
        particles.push({
          captor,
          ang: Math.random() * Math.PI * 2,
          rad: 8 + Math.random() * 22,
          spin: (Math.random() < 0.5 ? -1 : 1) * (0.01 + Math.random() * 0.02),
        });
      }
    }

    const layout = () => {
      cx = W / 2;
      cy = H / 2;
      ringR = Math.min(W, H) * 0.36;
      wells = CAPTORS.map((_, i) => {
        const a = -Math.PI / 2 + (i / N) * Math.PI * 2;
        return { x: cx + Math.cos(a) * ringR, y: cy + Math.sin(a) * ringR, rgb: captorRgb[i] };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = wrap.clientWidth;
      H = Math.max(460, Math.min(560, Math.round(W * 0.66)));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layout();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const handleClick = (ev: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = ev.clientX - rect.left;
      const my = ev.clientY - rect.top;
      let hit = -1;
      let bestD = 44 * 44;
      wells.forEach((w, i) => {
        const d = (w.x - mx) ** 2 + (w.y - my) ** 2;
        if (d < bestD) { bestD = d; hit = i; }
      });
      if (hit >= 0) boost(hit);
    };
    canvas.addEventListener("click", handleClick);

    let raf = 0;
    let last = performance.now();
    let shareTick = 0;
    let reTick = 0;

    const loop = (now: number) => {
      const dts = Math.min((now - last) / 1000, 0.05);
      last = now;

      for (let i = 0; i < boostRef.current.length; i++) {
        if (boostRef.current[i] > 0) boostRef.current[i] = Math.max(0, boostRef.current[i] - dts);
      }
      const eff = CAPTORS.map((c, i) => c.pull * (boostRef.current[i] > 0 ? 1 + 5 * (boostRef.current[i] / 3) : 1));
      const totalEff = eff.reduce((s, v) => s + v, 0) || 1;

      // periodic re-capture — each tick a slice of particles re-roll their captor ∝ effective pull
      reTick += dts;
      if (reTick > 0.05) {
        reTick = 0;
        const moves = Math.max(1, Math.round(PARTICLE_COUNT * 0.04));
        for (let k = 0; k < moves; k++) {
          const p = particles[(Math.random() * PARTICLE_COUNT) | 0];
          let roll = Math.random() * totalEff;
          for (let i = 0; i < N; i++) {
            roll -= eff[i];
            if (roll <= 0) { p.captor = i; p.rad = 8 + Math.random() * 22; break; }
          }
        }
      }

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "rgba(5,6,11,0.4)";
      ctx.fillRect(0, 0, W, H);

      // faint orbit ring
      ctx.beginPath();
      ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(165,158,194,0.08)";
      ctx.lineWidth = 1;
      ctx.stroke();

      const counts = CAPTORS.map(() => 0);

      // wells
      wells.forEach((w, i) => {
        const [r, g, b] = w.rgb;
        const boosted = boostRef.current[i] > 0;
        const grd = ctx.createRadialGradient(w.x, w.y, 0, w.x, w.y, boosted ? 64 : 40);
        grd.addColorStop(0, `rgba(${r},${g},${b},${boosted ? 0.55 : 0.3})`);
        grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(w.x, w.y, boosted ? 64 : 40, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w.x, w.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
      });

      // particles orbit their captor
      for (const p of particles) {
        counts[p.captor]++;
        p.ang += p.spin;
        const w = wells[p.captor];
        const px = w.x + Math.cos(p.ang) * p.rad;
        const py = w.y + Math.sin(p.ang) * p.rad;
        const [r, g, b] = w.rgb;
        ctx.beginPath();
        ctx.arc(px, py, 1.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
      }

      // captor labels
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      wells.forEach((w, i) => {
        const pct = Math.round((counts[i] / PARTICLE_COUNT) * 100);
        const [r, g, b] = w.rgb;
        const toward = w.x < cx ? -1 : w.x > cx ? 1 : 0;
        const lx = w.x + toward * 30;
        const ly = w.y + (w.y < cy ? -28 : 28);
        ctx.font = `${langRef.current === "zh" ? '600 12px "Noto Sans SC"' : 'bold 12px "Space Mono", monospace'}`;
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillText(t(CAPTORS[i].name, langRef.current), lx, ly - 7);
        ctx.font = 'bold 12px "Space Mono", monospace';
        ctx.fillText(`${pct}%`, lx, ly + 8);
      });

      shareTick += dts;
      if (shareTick > 0.16) {
        shareTick = 0;
        setShares(counts.map((c) => Math.round((c / PARTICLE_COUNT) * 100)));
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div className="w-full">
      {/* live zero-sum share bars / clickable boosters */}
      <div className="mb-5 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {CAPTORS.map((c: Captor, i) => (
          <button
            key={c.id}
            onClick={() => (boostRef.current[i] = 3)}
            className="holo rounded-lg p-2.5 text-left transition hover:brightness-125"
          >
            <div className="flex items-center justify-between">
              <span className={`text-[0.72rem] ${lang === "zh" ? "zh" : ""}`} style={{ color: c.color }}>{t(c.name, lang)}</span>
              <span className="mono text-[0.72rem]" style={{ color: c.color }}>{shares[i]}%</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-void-700">
              <div
                className="h-full rounded-full transition-[width] duration-200"
                style={{ width: `${shares[i]}%`, background: c.color, boxShadow: `0 0 8px ${c.color}` }}
              />
            </div>
          </button>
        ))}
      </div>

      {/* simulation */}
      <div ref={wrapRef} className="relative w-full cursor-pointer overflow-hidden rounded-2xl border border-cyan-500/15 grid-bg">
        <canvas ref={canvasRef} className="block w-full" />
        <div className="pointer-events-none absolute left-3 top-3">
          <span className="label-mono">
            <T v={{ en: "Attention · zero-sum · click a captor", zh: "注意力 · 零和 · 点击任一捕获者" }} />
          </span>
        </div>
      </div>

      <p className={`mt-3 text-center text-xs text-ghost-500 ${lang === "zh" ? "zh" : ""}`}>
        <T
          v={{
            en: "The pool is fixed: boost one captor and the rest visibly lose their share. Feed one claim and you starve another — the entire economy of the attention age.",
            zh: "总池是固定的：放大一个捕获者，其余者就肉眼可见地失去份额。喂饱一个主张，就饿死另一个——这就是注意力时代的全部经济学。",
          }}
        />
      </p>

      {/* attention facts */}
      <div className="mt-7 grid gap-3 sm:grid-cols-3">
        {ATTENTION_FACTS.map((f, i) => (
          <div key={i} className="holo rounded-xl p-5">
            <div className={`display text-2xl ${i === 1 ? "cyan-text" : "ion-text"} ${lang === "zh" ? "zh" : ""}`}>
              {t(f.stat, lang)}
            </div>
            <p className={`mt-2 text-[0.78rem] leading-relaxed text-ghost-300 ${lang === "zh" ? "zh" : ""}`}>{t(f.claim, lang)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
