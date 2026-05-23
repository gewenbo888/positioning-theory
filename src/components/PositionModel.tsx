"use client";

import { useState } from "react";
import { T, useLang, t } from "./lang";
import { POSITION_AXES } from "./content";

const SERIES = [
  { key: "icon" as const, label: { en: "Icon", zh: "标杆" }, color: "#ff2d75" },
  { key: "challenger" as const, label: { en: "Challenger", zh: "挑战者" }, color: "#22d3ee" },
  { key: "commodity" as const, label: { en: "Commodity", zh: "无名商品" }, color: "#9b5cff" },
];

/** Meta-model — the anatomy of a position, as a 7-axis radar over three
 *  archetypal entities, plus the capacity formula. */
export default function PositionModel() {
  const { lang } = useLang();
  const [hideIdx, setHideIdx] = useState<number | null>(null);
  const n = POSITION_AXES.length;
  const C = 200, R = 150;

  const pt = (i: number, val: number) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const r = (val / 100) * R;
    return [C + Math.cos(a) * r, C + Math.sin(a) * r] as const;
  };

  return (
    <div className="holo rounded-2xl p-5 md:p-8">
      {/* the formula */}
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-center">
        <span className="display text-lg text-ghost-50 md:text-2xl">{lang === "zh" ? "定位强度" : "Positioning Strength"}</span>
        <span className="display text-lg text-ion-400 md:text-2xl">=</span>
        {POSITION_AXES.map((c, i) => (
          <span key={c.sym} className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md border border-ion-500/30 bg-void-900 mono text-ion-300 md:h-9 md:w-9">{c.sym}</span>
            {i < n - 1 && <span className="ion-text display text-lg">+</span>}
          </span>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-ghost-500">
        <T v={{
          en: "A position is not one thing but a sum of forces. The same seven terms describe a brand, a nation, a faith, or a person — only the weights change. Max them all and you are unforgettable; flatten them and you are a commodity, remembered as nothing.",
          zh: "一个位置并非单一之物，而是诸力之和。同样的七个项，描述着一个品牌、一个国家、一种信仰，或一个人——变的，只是权重。把它们全部拉满，你便难以忘却；把它们抹平，你便沦为无名的商品，被记住为「什么都不是」。",
        }} />
      </p>

      <div className="mt-7 h-px rule-ion opacity-50" />

      {/* legend */}
      <div className="mt-6 flex flex-wrap justify-center gap-5">
        {SERIES.map((s, i) => (
          <button key={s.key} onClick={() => setHideIdx(hideIdx === i ? null : i)}
            className="flex items-center gap-2 text-sm transition"
            style={{ opacity: hideIdx === i ? 0.35 : 1, color: "#cfc9e2" }}>
            <span className="h-3 w-3 rounded-sm" style={{ background: s.color }} /><T v={s.label} />
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_1fr]">
        {/* radar */}
        <div>
          <svg viewBox="0 0 400 400" className="mx-auto block w-full max-w-[420px]">
            {/* grid rings */}
            {[0.25, 0.5, 0.75, 1].map((g) => (
              <polygon key={g}
                points={POSITION_AXES.map((_, i) => pt(i, g * 100).join(",")).join(" ")}
                fill="none" stroke="rgba(255,143,181,0.10)" strokeWidth="1" />
            ))}
            {/* axes + labels */}
            {POSITION_AXES.map((c, i) => {
              const [x, y] = pt(i, 100);
              const [lx, ly] = pt(i, 118);
              return (
                <g key={c.sym}>
                  <line x1={C} y1={C} x2={x} y2={y} stroke="rgba(255,143,181,0.12)" strokeWidth="1" />
                  <text x={lx} y={ly} textAnchor="middle" dominantBaseline="central" className="mono" fontSize="11" fill="#ff8fb5" style={{ fontWeight: 700 }}>{c.sym}</text>
                </g>
              );
            })}
            {/* series polygons */}
            {SERIES.map((s, si) => {
              if (hideIdx === si) return null;
              const pts = POSITION_AXES.map((c, i) => pt(i, c[s.key]).join(",")).join(" ");
              return (
                <g key={s.key}>
                  <polygon points={pts} fill={s.color} fillOpacity={0.12} stroke={s.color} strokeWidth="2" style={{ filter: `drop-shadow(0 0 6px ${s.color}88)` }} />
                  {POSITION_AXES.map((c, i) => {
                    const [px, py] = pt(i, c[s.key]);
                    return <circle key={i} cx={px} cy={py} r="2.6" fill={s.color} />;
                  })}
                </g>
              );
            })}
          </svg>
        </div>

        {/* axis glossary */}
        <div className="grid content-center gap-3">
          {POSITION_AXES.map((c) => (
            <div key={c.sym} className="flex items-baseline gap-3 border-b border-ion-500/8 pb-2">
              <span className="mono shrink-0 text-ion-400">{c.sym}</span>
              <div>
                <span className={`text-sm text-ghost-100 ${lang === "zh" ? "zh" : "display"}`}><T v={c.name} /></span>
                <span className="ml-2 text-[0.72rem] text-ghost-500"><T v={c.gloss} /></span>
              </div>
              <span className="ml-auto mono text-[0.62rem] text-ion-300">{c.icon}</span>
            </div>
          ))}
          <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ghost-500">
            {lang === "zh" ? "数值为示意 · 点击图例可隐藏" : "Values are illustrative · click a legend to toggle"}
          </p>
        </div>
      </div>
    </div>
  );
}
