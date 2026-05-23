"use client";

import { useEffect, useRef } from "react";
import { T, useLang, t } from "./lang";
import { FUTURE_ERAS, FutureEra } from "./content";

type EraStyle = { color: string; dim: string; labelEn: string; labelZh: string };

const ERA: Record<FutureEra["era"], EraStyle> = {
  past: { color: "#736c92", dim: "rgba(115,108,146,0.35)", labelEn: "Past", labelZh: "过去" },
  now: { color: "#ff2d75", dim: "rgba(255,45,117,0.5)", labelEn: "Now", labelZh: "此刻" },
  near: { color: "#22d3ee", dim: "rgba(34,211,238,0.45)", labelEn: "Near", labelZh: "近未来" },
  far: { color: "#9b5cff", dim: "rgba(155,92,255,0.45)", labelEn: "Far", labelZh: "远未来" },
  deep: { color: "#d4bcff", dim: "rgba(212,188,255,0.4)", labelEn: "Deep", labelZh: "深远" },
};

const ERA_ORDER: FutureEra["era"][] = ["past", "now", "near", "far", "deep"];

export default function FutureTimeline() {
  const { lang } = useLang();
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("rise-in");
            (e.target as HTMLElement).style.opacity = "1";
            obs.unobserve(e.target);
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
    );
    rowRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="w-full">
      {/* ============ LEGEND ============ */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
        {ERA_ORDER.map((key) => {
          const s = ERA[key];
          const isNow = key === "now";
          return (
            <span
              key={key}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs ${
                isNow ? "pulse" : ""
              }`}
              style={{
                borderColor: `${s.color}66`,
                background: `${s.color}12`,
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: s.color, boxShadow: `0 0 8px ${s.color}` }}
              />
              <span className="display" style={{ color: s.color }}>
                {lang === "zh" ? s.labelZh : s.labelEn}
              </span>
              <span className={`text-ghost-500 ${lang === "zh" ? "zh" : ""}`}>
                {lang === "zh" ? s.labelEn : s.labelZh}
              </span>
            </span>
          );
        })}
      </div>

      {/* ============ TIMELINE ============ */}
      <div className="relative mx-auto max-w-[920px]">
        {/* the glowing spine — left on mobile, centered on md+ */}
        <div className="rule-ion pointer-events-none absolute bottom-0 top-0 left-[11px] w-[2px] md:left-1/2 md:-translate-x-1/2" />

        <div className="flex flex-col gap-10 md:gap-14">
          {FUTURE_ERAS.map((era, i) => {
            const s = ERA[era.era];
            const isNow = era.era === "now";
            const onRight = i % 2 === 1; // alternate sides on md+

            return (
              <div
                key={`${t(era.year, "en")}-${i}`}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                style={{ opacity: 0, animationDelay: `${(i % 2) * 80}ms` }}
                className={`relative pl-10 md:flex md:items-center md:pl-0 ${
                  onRight ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* node dot, centered on the spine */}
                <span className="absolute left-[11px] top-2 z-10 flex -translate-x-1/2 items-center justify-center md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                  <span
                    className={`block rounded-full ${isNow ? "pulse" : ""}`}
                    style={{
                      width: isNow ? 20 : 13,
                      height: isNow ? 20 : 13,
                      background: era.era === "past" ? "transparent" : `${s.color}33`,
                      border: `2px solid ${s.color}`,
                      boxShadow: isNow
                        ? `0 0 24px ${s.color}, inset 0 0 10px ${s.color}`
                        : `0 0 10px ${s.dim}`,
                    }}
                  />
                </span>

                {/* card */}
                <div className="md:w-1/2 md:px-8">
                  <div
                    className={`holo relative rounded-2xl p-5 sm:p-6 ${
                      isNow ? "shadow-glow" : ""
                    }`}
                    style={{
                      borderColor: `${s.color}${isNow ? "66" : "33"}`,
                      boxShadow: isNow ? `0 0 44px -10px ${s.color}` : undefined,
                    }}
                  >
                    {/* now badge */}
                    {isNow && (
                      <span
                        className="pulse label-mono absolute right-4 top-4 rounded-full px-2.5 py-1"
                        style={{
                          color: "#ff8fb5",
                          border: "1px solid rgba(255,45,117,0.55)",
                          background: "rgba(255,45,117,0.14)",
                        }}
                      >
                        {lang === "zh" ? "此刻" : "NOW"}
                      </span>
                    )}

                    <div
                      className="mono text-3xl leading-none sm:text-4xl"
                      style={{
                        color: s.color,
                        textShadow: isNow ? `0 0 26px ${s.color}88` : `0 0 16px ${s.dim}`,
                      }}
                    >
                      {t(era.year, lang)}
                    </div>

                    <h3
                      className={`display mt-3 text-lg leading-snug text-ghost-50 ${
                        lang === "zh" ? "zh" : ""
                      }`}
                    >
                      {t(era.title, lang)}
                    </h3>

                    <p
                      className={`mt-3 text-sm leading-relaxed text-ghost-300 ${
                        lang === "zh" ? "zh" : ""
                      }`}
                    >
                      <T v={era.note} />
                    </p>
                  </div>
                </div>

                {/* spacer to balance the alternating layout on md+ */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
