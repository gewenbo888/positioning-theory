"use client";

import { useState } from "react";
import { T, useLang, t } from "./lang";
import { DIMENSIONS } from "./content";

/** Section 1 — the eight disciplinary lenses on positioning, arranged as a
 *  radial dial around a central node. Select a lens to read its thesis. */
export default function PositioningLens() {
  const { lang } = useLang();
  const [sel, setSel] = useState(0);
  const n = DIMENSIONS.length;
  const active = DIMENSIONS[sel];

  // geometry of the dial (viewBox 0..400)
  const cx = 200, cy = 200, R = 150;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
      {/* radial dial */}
      <div className="holo relative rounded-2xl p-4 sm:p-6">
        <svg viewBox="0 0 400 400" className="mx-auto block w-full max-w-[440px]">
          {/* faint rings */}
          {[150, 100, 56].map((r) => (
            <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,143,181,0.10)" strokeWidth="1" />
          ))}
          {/* spokes + nodes */}
          {DIMENSIONS.map((d, i) => {
            const a = (i / n) * Math.PI * 2 - Math.PI / 2;
            const x = cx + Math.cos(a) * R;
            const y = cy + Math.sin(a) * R;
            const on = i === sel;
            return (
              <g key={d.key} className="cursor-pointer" onClick={() => setSel(i)}>
                <line x1={cx} y1={cy} x2={x} y2={y} stroke={on ? d.accent : "rgba(255,143,181,0.14)"} strokeWidth={on ? 1.6 : 0.8} />
                <circle cx={x} cy={y} r={on ? 13 : 9} fill={on ? d.accent : "rgba(20,20,36,0.95)"} stroke={d.accent} strokeWidth="1.5" style={{ filter: on ? `drop-shadow(0 0 10px ${d.accent})` : "none", transition: "all .3s" }} />
                <text x={x} y={y} textAnchor="middle" dominantBaseline="central" className={`mono ${lang === "zh" ? "" : ""}`} fontSize={lang === "zh" ? 9 : 7.5} fill={on ? "#05060b" : "#cfc9e2"} style={{ pointerEvents: "none", fontWeight: 700 }}>
                  {t(d.field, lang).slice(0, lang === "zh" ? 4 : 10)}
                </text>
              </g>
            );
          })}
          {/* core */}
          <circle cx={cx} cy={cy} r="38" fill="rgba(255,45,117,0.10)" stroke="rgba(255,45,117,0.5)" strokeWidth="1" />
          <text x={cx} y={cy - 6} textAnchor="middle" className="display" fontSize="15" fill="#ff8fb5" style={{ fontWeight: 700 }}>
            {lang === "zh" ? "定位" : "POSITION"}
          </text>
          <text x={cx} y={cy + 12} textAnchor="middle" className="mono" fontSize="7" fill="#736c92">
            {lang === "zh" ? "心智中的坐标" : "one idea, 8 lenses"}
          </text>
        </svg>
      </div>

      {/* detail panel */}
      <div key={active.key} className="rise-in flex flex-col justify-center">
        <div className="label-mono" style={{ color: active.accent }}>
          {lang === "zh" ? `透镜 ${sel + 1} / ${n}` : `Lens ${sel + 1} / ${n}`}
        </div>
        <div className="mt-2 flex items-center gap-3">
          <span className="h-3 w-3 rounded-full" style={{ background: active.accent, boxShadow: `0 0 12px ${active.accent}` }} />
          <h3 className={`display text-3xl text-ghost-50 md:text-4xl ${lang === "zh" ? "zh" : ""}`}><T v={active.field} /></h3>
        </div>
        <p className="mt-5 text-xl leading-snug text-ghost-100 md:text-2xl">
          <T v={active.thesis} />
        </p>
        <div className="mt-5 h-px rule-ion opacity-40" />
        <p className="mt-5 text-base leading-relaxed text-ghost-300"><T v={active.insight} /></p>

        {/* quick selectors */}
        <div className="mt-7 flex flex-wrap gap-2">
          {DIMENSIONS.map((d, i) => (
            <button
              key={d.key}
              onClick={() => setSel(i)}
              className={`rounded-full border px-3 py-1 text-[0.72rem] transition ${lang === "zh" ? "zh" : "mono"}`}
              style={{
                borderColor: i === sel ? d.accent : "rgba(255,143,181,0.16)",
                background: i === sel ? `${d.accent}22` : "transparent",
                color: i === sel ? "#f7f5fb" : "#a59ec2",
              }}
            >
              {t(d.field, lang)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
