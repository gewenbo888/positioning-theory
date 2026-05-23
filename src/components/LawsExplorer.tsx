"use client";

import { useState } from "react";
import { T, useLang, t } from "./lang";
import { LAWS, Law } from "./content";

export default function LawsExplorer() {
  const { lang } = useLang();
  const [selected, setSelected] = useState<string>(LAWS[0].n);

  const law: Law = LAWS.find((l) => l.n === selected) ?? LAWS[0];

  return (
    <div className="grid w-full gap-6 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
      {/* ============ LEFT: the seven laws ============ */}
      <div className="flex flex-col gap-2">
        <div className="label-mono mb-1 text-ghost-500">
          {lang === "zh" ? "七条法则" : "Seven laws"}
        </div>
        {LAWS.map((l, i) => {
          const isSel = l.n === selected;
          return (
            <button
              key={l.n}
              type="button"
              onClick={() => setSelected(l.n)}
              onMouseEnter={() => setSelected(l.n)}
              onFocus={() => setSelected(l.n)}
              style={{
                animationDelay: `${i * 50}ms`,
                borderLeftColor: isSel ? l.accent : "transparent",
                background: isSel ? `${l.accent}12` : undefined,
                boxShadow: isSel ? `inset 0 0 30px -18px ${l.accent}` : undefined,
              }}
              className={`rise-in group flex items-center gap-3 rounded-r-xl border-l-2 px-3 py-3 text-left outline-none transition-colors duration-300 ${
                isSel
                  ? "border-y border-r border-void-600/50"
                  : "border-y border-r border-transparent hover:bg-void-800/50"
              }`}
            >
              <span
                className="display flex h-9 w-9 shrink-0 items-center justify-center rounded-md border text-sm transition-all duration-300"
                style={{
                  color: l.accent,
                  borderColor: isSel ? l.accent : `${l.accent}55`,
                  background: isSel ? `${l.accent}1f` : `${l.accent}0a`,
                  boxShadow: isSel ? `0 0 16px -4px ${l.accent}` : undefined,
                }}
              >
                {l.n}
              </span>
              <span
                className={`display text-sm leading-tight transition-colors ${
                  isSel ? "text-ghost-50" : "text-ghost-300 group-hover:text-ghost-100"
                } ${lang === "zh" ? "zh" : ""}`}
              >
                {t(l.name, lang)}
              </span>
            </button>
          );
        })}
      </div>

      {/* ============ RIGHT: the detail panel ============ */}
      <div
        key={law.n}
        className="rise-in holo relative flex flex-col overflow-hidden rounded-2xl p-7 sm:p-9"
        style={{ boxShadow: `inset 0 0 60px -40px ${law.accent}` }}
      >
        {/* glow seam at the top edge */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${law.accent}, transparent)` }}
        />

        {/* law marker */}
        <div className="flex items-center gap-3">
          <span
            className="display flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border text-lg"
            style={{
              color: law.accent,
              borderColor: law.accent,
              background: `${law.accent}1f`,
              boxShadow: `0 0 24px -6px ${law.accent}`,
            }}
          >
            {law.n}
          </span>
          <div>
            <div className="label-mono text-ghost-500">
              {lang === "zh" ? `法则 ${law.n}` : `Law ${law.n}`}
            </div>
            <div
              className={`display text-base leading-tight text-ghost-100 ${lang === "zh" ? "zh" : ""}`}
            >
              {t(law.name, lang)}
            </div>
          </div>
        </div>

        {/* the law, rendered BIG */}
        <h3
          className={`display mt-7 text-2xl leading-[1.18] sm:text-3xl md:text-[2.4rem] ${
            lang === "zh" ? "zh" : ""
          }`}
          style={{ color: law.accent, textShadow: `0 0 34px ${law.accent}55` }}
        >
          {t(law.law, lang)}
        </h3>

        {/* thin accent rule */}
        <div
          className="mt-7 h-px w-full"
          style={{ background: `linear-gradient(90deg, ${law.accent}, ${law.accent}22 60%, transparent)` }}
        />

        {/* gloss */}
        <p
          className={`mt-6 max-w-[58ch] text-[0.95rem] leading-relaxed text-ghost-300 ${
            lang === "zh" ? "zh" : ""
          }`}
        >
          {t(law.gloss, lang)}
        </p>

        {/* example quote card */}
        <div className="holo-cyan mt-8 rounded-xl p-5">
          <div className="label-mono mb-2 flex items-center gap-2 text-cyan-300">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-400"
              style={{ boxShadow: "0 0 8px #5ce4f5" }}
            />
            {lang === "zh" ? "例" : "e.g."}
          </div>
          <p
            className={`text-[0.95rem] italic leading-relaxed text-ghost-100 ${
              lang === "zh" ? "zh" : ""
            }`}
          >
            <T v={law.example} />
          </p>
        </div>
      </div>
    </div>
  );
}
