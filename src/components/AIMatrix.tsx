"use client";

import { useState } from "react";
import { T, useLang, t } from "./lang";
import { AI_AXES, AI_LABS, AILab } from "./content";

export default function AIMatrix() {
  const { lang } = useLang();
  const [selected, setSelected] = useState<string>(AI_LABS[0].id);

  const lab: AILab = AI_LABS.find((l) => l.id === selected) ?? AI_LABS[0];

  return (
    <div className="grid w-full gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      {/* === MATRIX === */}
      <div className="relative mx-auto w-full max-w-[620px]">
        <div className="holo-cyan relative aspect-square w-full select-none overflow-hidden rounded-2xl">
          {/* tinted quadrants */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-0 top-0 h-1/2 w-1/2 bg-plasma-500/[0.06]" />
            <div className="absolute right-0 top-0 h-1/2 w-1/2 bg-ion-500/[0.06]" />
            <div className="absolute bottom-0 left-0 h-1/2 w-1/2 bg-cyan-500/[0.06]" />
            <div className="absolute bottom-0 right-0 h-1/2 w-1/2 bg-void-600/30" />
          </div>

          {/* bright crosshair */}
          <div className="pointer-events-none absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-cyan-400/40" />
          <div className="pointer-events-none absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-cyan-400/40" />
          <div className="pulse pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-glowcyan" />

          {/* axis ends */}
          <span className="label-mono pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-cyan-300">
            <T v={AI_AXES.x.left} />
          </span>
          <span className="label-mono pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-ion-300">
            <T v={AI_AXES.x.right} />
          </span>
          <span className="label-mono pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 text-ion-300">
            <T v={AI_AXES.y.right} />
          </span>
          <span className="label-mono pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-plasma-300">
            <T v={AI_AXES.y.left} />
          </span>

          {/* lab ring-nodes */}
          {AI_LABS.map((l, i) => {
            const isSel = l.id === selected;
            return (
              <button
                key={l.id}
                type="button"
                onMouseEnter={() => setSelected(l.id)}
                onFocus={() => setSelected(l.id)}
                onClick={() => setSelected(l.id)}
                style={{
                  left: `${l.x * 100}%`,
                  top: `${(1 - l.y) * 100}%`,
                  animationDelay: `${i * 80}ms`,
                }}
                className="rise-in absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full outline-none"
              >
                <span
                  className="block rounded-full border-2 transition-all duration-300"
                  style={{
                    width: isSel ? 26 : 18,
                    height: isSel ? 26 : 18,
                    borderColor: l.color,
                    background: isSel ? `${l.color}33` : "transparent",
                    boxShadow: isSel ? `0 0 22px ${l.color}, inset 0 0 8px ${l.color}` : `0 0 8px ${l.color}66`,
                  }}
                />
                <span
                  className="display pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-[0.7rem]"
                  style={{
                    color: isSel ? l.color : "#cfc9e2",
                    textShadow: "0 1px 6px rgba(0,0,0,0.9)",
                  }}
                >
                  <T v={l.name} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* === DETAIL CARD + LEGEND === */}
      <div className="flex flex-col gap-4">
        <div key={lab.id} className="rise-in holo rounded-2xl p-5">
          <div className="label-mono text-ghost-500">
            <T v={lab.name} />
          </div>
          <div className="label-mono mt-3 text-ghost-500">{lang === "zh" ? "占据" : "owns"}</div>
          <div
            className={`display mt-1 text-3xl leading-tight ${lang === "zh" ? "zh" : ""}`}
            style={{ color: lab.color, textShadow: `0 0 28px ${lab.color}55` }}
          >
            {t(lab.word, lang)}
          </div>
          <div className="rule-ion my-4" />
          <p className={`text-sm leading-relaxed text-ghost-300 ${lang === "zh" ? "zh" : ""}`}>
            {t(lab.note, lang)}
          </p>
        </div>

        {/* legend chips */}
        <div className="flex flex-col gap-2">
          {AI_LABS.map((l) => {
            const isSel = l.id === selected;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => setSelected(l.id)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs transition ${
                  isSel ? "border-ghost-500/50 bg-void-700/60" : "border-void-600/60 hover:bg-void-800/60"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: l.color, boxShadow: `0 0 8px ${l.color}` }}
                />
                <span className="display text-ghost-100">
                  <T v={l.name} />
                </span>
                <span className="text-ghost-500">—</span>
                <span className="label-mono text-ghost-500">{lang === "zh" ? "占据" : "owns:"}</span>
                <span className={`truncate ${lang === "zh" ? "zh" : ""}`} style={{ color: l.color }}>
                  {t(l.word, lang)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* caption spans full width */}
      <p className="lg:col-span-2 mx-auto max-w-[700px] text-center text-sm leading-relaxed text-ghost-300">
        <T
          v={{
            en: "Models converge in capability; what differs is the single word each lab plants in the public mind.",
            zh: "各家模型在能力上趋于收敛；真正不同的，是每家实验室种进公众心智的那一个词。",
          }}
        />
      </p>
    </div>
  );
}
