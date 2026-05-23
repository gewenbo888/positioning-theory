"use client";

import { useMemo, useState } from "react";
import { T, useLang, t } from "./lang";
import { SELF_AXES, ARCHETYPES } from "./content";

export default function SelfPositioning() {
  const { lang } = useLang();
  const [vals, setVals] = useState<number[]>(() => SELF_AXES.map(() => 0.5));

  const setAt = (i: number, v: number) =>
    setVals((prev) => prev.map((p, j) => (j === i ? v : p)));

  const maxDist = Math.sqrt(SELF_AXES.length); // furthest possible in [0,1]^n

  const { match, pct } = useMemo(() => {
    let best = ARCHETYPES[0];
    let bestDist = Infinity;
    for (const a of ARCHETYPES) {
      let sum = 0;
      for (let i = 0; i < SELF_AXES.length; i++) {
        const d = vals[i] - a.ideal[i];
        sum += d * d;
      }
      const dist = Math.sqrt(sum);
      if (dist < bestDist) {
        bestDist = dist;
        best = a;
      }
    }
    const p = Math.round(100 * (1 - bestDist / maxDist));
    return { match: best, pct: Math.max(0, Math.min(100, p)) };
  }, [vals, maxDist]);

  return (
    <section className="relative w-full px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-5xl">
        {/* heading */}
        <p className="label-mono text-plasma-400">
          <T v={{ en: "07 — Positioning of the Self", zh: "07 — 自我的定位" }} />
        </p>
        <h2 className="display mt-3 text-3xl leading-tight text-ghost-50 sm:text-5xl">
          <T v={{ en: "Who Are You In The Information Universe?", zh: "在信息宇宙中，你是谁？" }} />
        </h2>
        <p className={`mt-4 max-w-2xl text-sm leading-relaxed text-ghost-300 sm:text-base ${lang === "zh" ? "zh" : ""}`}>
          <T
            v={{
              en: "Move four sliders. The map finds the archetype your coordinates fall closest to — your default position in the minds of others.",
              zh: "拨动四个滑块。地图会找到你的坐标最接近的原型——那是你在他人心智中的默认位置。",
            }}
          />
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* sliders */}
          <div className="space-y-7">
            {SELF_AXES.map((ax, i) => (
              <div key={ax.key}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="label-mono text-ghost-300">
                    <T v={ax.label} />
                  </span>
                  <span className="mono text-xs tabular-nums text-ion-400">
                    {Math.round(vals[i] * 100)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={vals[i]}
                  onChange={(e) => setAt(i, parseFloat(e.target.value))}
                  aria-label={t(ax.label, lang)}
                  className="self-range h-1.5 w-full cursor-pointer appearance-none rounded-full bg-void-700"
                  style={{
                    background: `linear-gradient(90deg, #22d3ee ${vals[i] * 100}%, #1c1c26 ${vals[i] * 100}%)`,
                  }}
                />
                <div className="mt-1.5 flex items-center justify-between text-[0.62rem] text-ghost-500">
                  <span className={lang === "zh" ? "zh" : ""}>
                    <T v={ax.left} />
                  </span>
                  <span className={lang === "zh" ? "zh" : ""}>
                    <T v={ax.right} />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* result card */}
          <div
            key={match.id}
            className="rise-in relative overflow-hidden rounded-2xl border p-7 sm:p-8"
            style={{
              borderColor: `${match.color}55`,
              background: `radial-gradient(120% 120% at 80% 0%, ${match.color}1a, rgba(8,8,12,0.6))`,
              boxShadow: `0 0 60px -22px ${match.color}`,
            }}
          >
            <p className="label-mono text-ghost-500">
              <T v={{ en: "Closest archetype", zh: "最接近的原型" }} />
            </p>
            <div className="mt-2 flex items-end justify-between gap-3">
              <h3 className="display text-3xl leading-none sm:text-4xl" style={{ color: match.color }}>
                <T v={match.name} />
              </h3>
              <div className="text-right">
                <div className="mono text-3xl font-bold tabular-nums sm:text-4xl" style={{ color: match.color }}>
                  {pct}%
                </div>
                <div className="label-mono text-[0.58rem] text-ghost-500">
                  <T v={{ en: "match", zh: "匹配" }} />
                </div>
              </div>
            </div>
            <p className={`mt-3 text-sm leading-relaxed text-ghost-300 ${lang === "zh" ? "zh" : ""}`}>
              <T v={match.tagline} />
            </p>

            {/* per-axis comparison */}
            <div className="mt-6 space-y-3">
              {SELF_AXES.map((ax, i) => (
                <div key={ax.key}>
                  <div className="mb-1 flex items-center justify-between text-[0.62rem] text-ghost-500">
                    <span className="label-mono">
                      <T v={ax.label} />
                    </span>
                    <span className="mono tabular-nums">
                      <span className="text-cyan-300">{Math.round(vals[i] * 100)}</span>
                      <span className="text-ghost-500"> / </span>
                      <span style={{ color: match.color }}>{Math.round(match.ideal[i] * 100)}</span>
                    </span>
                  </div>
                  <div className="relative h-1.5 w-full rounded-full bg-void-700">
                    {/* ideal marker */}
                    <span
                      className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-void-950"
                      style={{ left: `${match.ideal[i] * 100}%`, backgroundColor: match.color }}
                    />
                    {/* your value marker */}
                    <span
                      className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 transition-[left] duration-200"
                      style={{ left: `${vals[i] * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 flex items-center gap-4 text-[0.6rem] text-ghost-500">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-cyan-300" />
                <T v={{ en: "you", zh: "你" }} />
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: match.color }} />
                <T v={{ en: "archetype", zh: "原型" }} />
              </span>
            </p>
          </div>
        </div>

        {/* all archetypes */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ARCHETYPES.map((a) => {
            const on = a.id === match.id;
            return (
              <div
                key={a.id}
                className="rounded-xl border bg-void-900/40 px-4 py-3 transition"
                style={{
                  borderColor: on ? `${a.color}aa` : "rgba(255,255,255,0.07)",
                  boxShadow: on ? `0 0 26px -10px ${a.color}` : "none",
                }}
              >
                <div className="display text-sm" style={{ color: on ? a.color : "#c7c9d6" }}>
                  <T v={a.name} />
                </div>
                {on && (
                  <div className="label-mono mt-1 text-[0.55rem]" style={{ color: a.color }}>
                    <T v={{ en: "you are here", zh: "你在这里" }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className={`mt-12 max-w-2xl text-sm leading-relaxed text-ghost-300 ${lang === "zh" ? "zh" : ""}`}>
          <T
            v={{
              en: "A strong personal position is narrow and legible: easy to file under one word, easy to recall, hard to confuse with anyone else. Trying to be every archetype at once is the surest way to occupy no position at all.",
              zh: "强大的个人定位，是窄而清晰的：易于被归档于一个词之下，易于被记起，难以与他人混淆。试图同时成为每一个原型，是最稳妥地占不到任何位置的方式。",
            }}
          />
        </p>
      </div>
    </section>
  );
}
