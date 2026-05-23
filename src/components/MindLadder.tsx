"use client";

import { useMemo, useState } from "react";
import { T, useLang, t } from "./lang";
import { LADDER_CATS, MIND_FACTS } from "./content";

export default function MindLadder() {
  const { lang } = useLang();
  const [activeKey, setActiveKey] = useState<string>(LADDER_CATS[0]?.key ?? "");

  const active = useMemo(
    () => LADDER_CATS.find((c) => c.key === activeKey) ?? LADDER_CATS[0],
    [activeKey]
  );

  // rungs ordered top -> bottom by descending share
  const rungs = useMemo(
    () => [...active.rungs].sort((a, b) => b.share - a.share),
    [active]
  );

  const factAccents = ["ion-text", "cyan-text", "plasma-text", "ion-text"];

  return (
    <section className="relative w-full px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-5xl">
        {/* heading */}
        <p className="label-mono text-ion-400">
          <T v={{ en: "02 — The Ladder in the Mind", zh: "02 — 心智中的阶梯" }} />
        </p>
        <h2 className="display mt-3 text-3xl leading-tight text-ghost-50 sm:text-5xl">
          <T
            v={{
              en: "Every category is a ladder. The mind keeps only the top rungs.",
              zh: "每个品类，都是一架梯子。心智只留下最高的那几级。",
            }}
          />
        </h2>
        <p className={`mt-4 max-w-2xl text-sm leading-relaxed text-ghost-300 sm:text-base ${lang === "zh" ? "zh" : ""}`}>
          <T
            v={{
              en: "Pick a category. The brand that owns the #1 rung holds more mind-share than everything below it combined.",
              zh: "选一个品类。占据「第一级」的品牌，所拥有的心智份额，超过其下所有品牌之和。",
            }}
          />
        </p>

        {/* category tabs */}
        <div className="mt-9 flex flex-wrap gap-2.5">
          {LADDER_CATS.map((c) => {
            const on = c.key === activeKey;
            return (
              <button
                key={c.key}
                onClick={() => setActiveKey(c.key)}
                aria-pressed={on}
                className={`label-mono rounded-full border px-4 py-2 text-[0.7rem] transition ${
                  on
                    ? "border-ion-500/60 bg-ion-500/15 text-ion-300 shadow-[0_0_28px_-10px_rgba(255,45,117,0.7)]"
                    : "border-void-600 text-ghost-500 hover:border-ion-500/40 hover:text-ion-400"
                }`}
              >
                <T v={c.cat} />
              </button>
            );
          })}
        </div>

        {/* the ladder */}
        <div className="mt-8 space-y-3">
          {rungs.map((r, i) => {
            const rank = i + 1;
            const isTop = rank === 1;
            const dim = Math.max(0.32, 1 - i * 0.26); // lower rungs progressively dimmer
            return (
              <div
                key={`${active.key}-${r.label.en}`}
                className={`holo relative overflow-hidden rounded-xl px-4 py-4 sm:px-5 ${
                  isTop ? "shadow-[0_0_46px_-14px_rgba(255,45,117,0.65)] pulse" : ""
                }`}
                style={{ opacity: dim }}
              >
                {/* width bar */}
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 transition-[width] duration-700 ease-out"
                  style={{
                    width: `${r.share}%`,
                    background: isTop
                      ? "linear-gradient(90deg, rgba(255,45,117,0.30), rgba(255,45,117,0.06))"
                      : "linear-gradient(90deg, rgba(34,211,238,0.16), rgba(155,92,255,0.03))",
                  }}
                />
                <div className="relative flex items-center gap-3 sm:gap-4">
                  <span
                    className={`mono shrink-0 text-lg font-bold tabular-nums sm:text-2xl ${
                      isTop ? "ion-text" : "text-ghost-500"
                    }`}
                  >
                    #{rank}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span
                        className={`display truncate text-base sm:text-xl ${
                          isTop ? "text-ghost-50" : "text-ghost-300"
                        }`}
                      >
                        <T v={r.label} />
                      </span>
                      {r.word && (
                        <span className="label-mono rounded-full border border-cyan-500/30 bg-cyan-500/5 px-2.5 py-0.5 text-[0.6rem] text-cyan-300">
                          {t({ en: "owns", zh: "占据" }, lang)}: <T v={r.word} />
                        </span>
                      )}
                    </div>
                  </div>
                  {isTop && (
                    <span className="label-mono hidden shrink-0 rounded-full border border-ion-500/50 bg-ion-500/15 px-3 py-1 text-[0.6rem] text-ion-300 sm:inline-block">
                      <T v={{ en: "OWNS THE CATEGORY", zh: "占据品类" }} />
                    </span>
                  )}
                  <span className={`mono shrink-0 text-sm tabular-nums sm:text-base ${isTop ? "ion-text" : "text-ghost-500"}`}>
                    {r.share}%
                  </span>
                </div>
                {isTop && (
                  <div className="relative mt-2 sm:hidden">
                    <span className="label-mono rounded-full border border-ion-500/50 bg-ion-500/15 px-3 py-1 text-[0.6rem] text-ion-300">
                      <T v={{ en: "OWNS THE CATEGORY", zh: "占据品类" }} />
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className={`mt-5 text-xs leading-relaxed text-ghost-500 ${lang === "zh" ? "zh" : ""}`}>
          <T
            v={{
              en: "The top rung holds more mind-share than all the rest combined — being #2 is a different business entirely.",
              zh: "最高一级所占的心智份额，超过其余所有之和——做「第二」，是一门完全不同的生意。",
            }}
          />
        </p>

        {/* mind facts */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {MIND_FACTS.map((f, i) => (
            <div key={f.stat.en} className="holo-cyan rounded-2xl p-6">
              <div className={`display text-4xl leading-none sm:text-5xl ${factAccents[i % factAccents.length]}`}>
                <T v={f.stat} />
              </div>
              <p className={`mt-4 text-sm leading-relaxed text-ghost-300 ${lang === "zh" ? "zh" : ""}`}>
                <T v={f.claim} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
