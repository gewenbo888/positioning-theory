"use client";

import { useRef, useState, useCallback } from "react";
import { T, useLang, t } from "./lang";
import { BRAND_AXES, BRANDS, BrandNode } from "./content";

type Pt = { x: number; y: number };

export default function PerceptualMap() {
  const { lang } = useLang();
  const plotRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [you, setYou] = useState<Pt>({ x: 0.5, y: 0.5 });
  const [dragging, setDragging] = useState(false);

  // map a pointer event into plot-local 0..1 coords (x = right, y = up)
  const toLocal = useCallback((clientX: number, clientY: number): Pt => {
    const el = plotRef.current;
    if (!el) return { x: 0.5, y: 0.5 };
    const r = el.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    const y = Math.min(1, Math.max(0, 1 - (clientY - r.top) / r.height));
    return { x, y };
  }, []);

  const onMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!dragging) return;
      setYou(toLocal(e.clientX, e.clientY));
    },
    [dragging, toLocal]
  );

  // nearest brand to the YOU marker, by Euclidean distance
  const nearest: BrandNode = BRANDS.reduce((best, b) => {
    const db = (b.x - you.x) ** 2 + (b.y - you.y) ** 2;
    const dBest = (best.x - you.x) ** 2 + (best.y - you.y) ** 2;
    return db < dBest ? b : best;
  }, BRANDS[0]);

  return (
    <div className="w-full">
      <div className="relative mx-auto w-full max-w-[720px]">
        {/* axis-end labels */}
        <div
          ref={plotRef}
          onPointerMove={onMove}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
          className="holo grid-bg relative aspect-square w-full select-none overflow-hidden rounded-2xl"
        >
          {/* center crosshair */}
          <div className="pointer-events-none absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-ghost-700/40" />
          <div className="pointer-events-none absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-ghost-700/40" />

          {/* axis ends */}
          <span className="label-mono pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-ghost-300">
            <T v={BRAND_AXES.x.left} />
          </span>
          <span className="label-mono pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-ion-300">
            <T v={BRAND_AXES.x.right} />
          </span>
          <span className="label-mono pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 text-plasma-300">
            <T v={BRAND_AXES.y.right} />
          </span>
          <span className="label-mono pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-cyan-300">
            <T v={BRAND_AXES.y.left} />
          </span>

          {/* connecting line: YOU -> nearest brand, only while dragging */}
          {dragging && (
            <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
              <line
                x1={`${you.x * 100}%`}
                y1={`${(1 - you.y) * 100}%`}
                x2={`${nearest.x * 100}%`}
                y2={`${(1 - nearest.y) * 100}%`}
                stroke="#ff5c93"
                strokeWidth={1.2}
                className="flow"
                strokeOpacity={0.8}
              />
            </svg>
          )}

          {/* brand dots */}
          {BRANDS.map((b, i) => {
            const isActive = active === b.id;
            const dim = active !== null && !isActive;
            return (
              <button
                key={b.id}
                type="button"
                onMouseEnter={() => setActive(b.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(b.id)}
                onBlur={() => setActive(null)}
                onClick={() => setActive((prev) => (prev === b.id ? null : b.id))}
                style={{
                  left: `${b.x * 100}%`,
                  top: `${(1 - b.y) * 100}%`,
                  animationDelay: `${i * 70}ms`,
                }}
                className={`rise-in absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full outline-none transition-opacity duration-300 ${
                  dim ? "opacity-25" : "opacity-100"
                }`}
              >
                {/* halo */}
                <span
                  className="block rounded-full transition-all duration-300"
                  style={{
                    width: isActive ? 22 : 14,
                    height: isActive ? 22 : 14,
                    background: b.color,
                    boxShadow: `0 0 ${isActive ? 26 : 14}px ${b.color}, 0 0 4px ${b.color}`,
                  }}
                />
                {/* name beside dot */}
                <span
                  className="display pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-[0.7rem] text-ghost-100"
                  style={{ textShadow: "0 1px 6px rgba(0,0,0,0.9)" }}
                >
                  <T v={b.name} />
                </span>

                {/* floating card on hover/focus */}
                {isActive && (
                  <div
                    className="rise-in holo absolute left-1/2 z-20 w-44 -translate-x-1/2 rounded-xl p-3 text-left"
                    style={{ bottom: "calc(100% + 14px)" }}
                  >
                    <div className="display text-sm" style={{ color: b.color }}>
                      <T v={b.name} />
                    </div>
                    <div className="mt-1 text-xs text-ghost-300">
                      <span className="label-mono text-ghost-500">
                        {lang === "zh" ? "占据：" : "owns: "}
                      </span>
                      <span className={lang === "zh" ? "zh" : ""}>{t(b.word, lang)}</span>
                    </div>
                  </div>
                )}
              </button>
            );
          })}

          {/* draggable YOU marker */}
          <div
            role="slider"
            aria-label="You"
            aria-valuenow={Math.round(you.x * 100)}
            tabIndex={0}
            onPointerDown={(e) => {
              (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
              setDragging(true);
              setYou(toLocal(e.clientX, e.clientY));
            }}
            style={{ left: `${you.x * 100}%`, top: `${(1 - you.y) * 100}%` }}
            className="absolute z-30 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none active:cursor-grabbing"
          >
            <span className="pulse block h-5 w-5 rounded-full border-2 border-cyan-400 bg-void-900/70 shadow-glowcyan" />
            <span className="display label-mono absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-cyan-300">
              {lang === "zh" ? "你" : "YOU"}
            </span>
          </div>
        </div>

        {/* nearest caption while dragging */}
        <div className="mt-3 h-5 text-center text-xs">
          {dragging && (
            <span className="label-mono text-cyan-300">
              {lang === "zh" ? "最近的位置：" : "nearest position: "}
              <span className={lang === "zh" ? "zh" : ""} style={{ color: nearest.color }}>
                {t(nearest.name, lang)}
              </span>
            </span>
          )}
        </div>
      </div>

      <p className="mx-auto mt-4 max-w-[640px] text-center text-sm leading-relaxed text-ghost-300">
        <T
          v={{
            en: "The most valuable coordinates are emotional — high on the map — not functional. Drag YOU and feel which position pulls hardest.",
            zh: "最值钱的坐标是情感的——位于地图上方——而非功能的。拖动「你」，去感受哪个位置拉力最强。",
          }}
        />
      </p>
    </div>
  );
}
