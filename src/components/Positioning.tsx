"use client";

import { ReactNode } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS } from "./content";
import PositioningField from "./PositioningField";
import PositioningLens from "./PositioningLens";
import MindLadder from "./MindLadder";
import LawsExplorer from "./LawsExplorer";
import PerceptualMap from "./PerceptualMap";
import NarrativeWar from "./NarrativeWar";
import AIMatrix from "./AIMatrix";
import SelfPositioning from "./SelfPositioning";
import AttentionBattlefield from "./AttentionBattlefield";
import FutureTimeline from "./FutureTimeline";
import PositioningUniverse from "./PositioningUniverse";
import PositionModel from "./PositionModel";

const VIS: Record<string, ReactNode> = {
  what: <PositioningLens />,
  mind: <MindLadder />,
  laws: <LawsExplorer />,
  brands: <PerceptualMap />,
  politics: <NarrativeWar />,
  ai: <AIMatrix />,
  self: <SelfPositioning />,
  attention: <AttentionBattlefield />,
  future: <FutureTimeline />,
  universe: <PositioningUniverse />,
};

const NAV = [
  { id: "what", en: "Define", zh: "定义" },
  { id: "mind", en: "Mind", zh: "心智" },
  { id: "laws", en: "Laws", zh: "法则" },
  { id: "brands", en: "Brands", zh: "品牌" },
  { id: "ai", en: "AI", zh: "AI" },
  { id: "self", en: "Self", zh: "自我" },
  { id: "universe", en: "Universe", zh: "宇宙" },
];

function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8">
      <g fill="none" stroke="#9b5cff" strokeWidth="1.1" opacity="0.55">
        <circle cx="16" cy="16" r="12" />
        <circle cx="16" cy="16" r="7.5" />
      </g>
      <g stroke="#ff2d75" strokeWidth="1.4" opacity="0.9">
        <line x1="16" y1="2" x2="16" y2="9" /><line x1="16" y1="23" x2="16" y2="30" />
        <line x1="2" y1="16" x2="9" y2="16" /><line x1="23" y1="16" x2="30" y2="16" />
      </g>
      <circle cx="16" cy="16" r="3.4" fill="#ff2d75" />
      <circle cx="16" cy="16" r="1.3" fill="#9bf0fb" />
    </svg>
  );
}

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-ion-500/12 bg-void-950/80 px-5 py-3 backdrop-blur md:px-9">
      <a href="#top" className="flex items-center gap-3">
        <Logo />
        <div className="leading-tight">
          <div className="display text-base text-ghost-50">Positioning</div>
          <div className="zh text-[0.6rem] text-ghost-500">定位 · 认知争夺战</div>
        </div>
      </a>
      <nav className="hidden gap-5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ghost-500 xl:flex">
        {NAV.map((nv) => (
          <a key={nv.id} href={`#${nv.id}`} className="hover:text-ion-400"><T v={{ en: nv.en, zh: nv.zh }} /></a>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a href="https://psyverse.fun" className="hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] text-cyan-400 hover:text-ion-400 sm:block">← Psyverse</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0"><PositioningField /></div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-void-950/20 via-transparent to-void-950" />
      <div className="pointer-events-none relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="label-mono">Psyverse · The architecture of perception</div>
        <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ghost-500">
          EN · 中文 · brands → ideologies → nations → AI → selves
        </div>
        <h1 className="display mt-6 text-7xl leading-[0.92] text-ghost-50 md:text-9xl">
          <span className="ion-text">POSITIONING</span>
        </h1>
        <h2 className="zh mt-3 text-3xl text-ghost-200 md:text-5xl">定位 · 人类认知空间争夺战</h2>
        <p className="mt-5 max-w-2xl text-lg text-ghost-200 md:text-xl">
          <T v={{ en: "The Battle for Human Perception", zh: "一场争夺人类感知的战争" }} />
        </p>

        <div className="pointer-events-auto mt-9 max-w-2xl holo rounded-lg p-6">
          <div className="label-mono">Central thesis · 核心论点</div>
          <p className="mt-3 text-2xl leading-snug text-ghost-50 md:text-3xl">
            <T v={{ en: "Reality itself is a positioning system.", zh: "现实本身，就是一套定位系统。" }} />
          </p>
          <p className="mt-4 text-base leading-relaxed text-ghost-300">
            <T v={{
              en: "Everything competes for the same scarce resource — space in the human mind. Brands, faiths, nations, ideologies, technologies, memes, AI, and people are all the same kind of object: a pattern fighting to occupy a coordinate in your head. Positioning is not marketing. It is cognitive warfare, symbolic compression, and the hidden architecture of civilization.",
              zh: "万物都在争夺同一种稀缺资源——人类心智中的空间。品牌、信仰、国家、意识形态、技术、模因、人工智能与人，都是同一种对象：一个奋力去占据你脑海中某个坐标的模式。定位，并非营销。它是认知战、符号压缩，是文明隐藏的建筑。",
            }} />
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ghost-500">
          <span>10 systems · 十大系统</span>
          <span>interactive maps · 交互地图</span>
          <span>perception · attention · memetics · the self</span>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({ s, vis }: { s: typeof SECTIONS[number]; vis?: ReactNode }) {
  return (
    <section id={s.id} className="relative border-t border-ion-500/8 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-5xl text-ion-500/25">{s.num}</span>
          <div>
            <h2 className="display text-4xl text-ghost-50 md:text-5xl"><T v={s.title} /></h2>
            <h3 className="mt-1 text-lg text-cyan-400"><T v={s.sub} /></h3>
          </div>
        </div>
        <div className="mt-5 h-px rule-ion opacity-50" />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ghost-200"><T v={s.body} /></p>
        {vis && <div className="mt-12">{vis}</div>}
      </div>
    </section>
  );
}

function Body() {
  const { lang } = useLang();
  return (
    <main className="relative bg-void-950 text-ghost-100">
      <Header />
      <Hero />

      <div className="grid-bg border-y border-ion-500/12 bg-void-900/60 py-2.5 overflow-hidden">
        <div className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.3em] text-cyan-400/70 ticker inline-block">
          {(lang === "zh"
            ? "心智份额 · 词语占领 · 感知地图 · 品类阶梯 · 注意力经济 · 叙事战 · 模因 · 符号压缩 · 信息引力 · 第一法则 · 重新定位 · "
            : "MIND-SHARE · OWN A WORD · PERCEPTUAL MAP · THE LADDER · ATTENTION ECONOMY · NARRATIVE WAR · MEMETICS · SYMBOLIC COMPRESSION · INFORMATION GRAVITY · BE FIRST · REPOSITION · ").repeat(2)}
        </div>
      </div>

      {SECTIONS.map((s) => (
        <SectionBlock key={s.id} s={s} vis={VIS[s.id]} />
      ))}

      {/* Meta-model */}
      <section id="model" className="relative border-t border-ion-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Meta-model · 元模型</div>
          <h2 className="display mt-3 text-4xl text-ghost-50 md:text-5xl">
            <T v={{ en: "The anatomy of a position", zh: "一个位置的解剖" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "Strip away the subject — product, party, person — and every position reduces to the same seven forces. Compare an icon, a challenger, and a forgettable commodity, and the abstract idea of 'a strong position' becomes something you can see.",
              zh: "剥去主体——产品、政党、个人——每一个位置，都化约为同样的七种力。把一个标杆、一个挑战者，与一件易忘的无名商品放在一起比较，「强大的位置」这个抽象的念头，便成了你看得见的东西。",
            }} />
          </p>
          <div className="mt-12"><PositionModel /></div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-ion-500/8 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="display text-4xl leading-snug text-ghost-50 md:text-6xl">
            <T v={{ en: "Everything is positioning.", zh: "一切，皆是定位。" }} />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ghost-300">
            <T v={{
              en: "Civilization is not held together by facts but by the positions those facts are filed under. Whoever controls the coordinates in the collective mind controls what is thinkable, buyable, and believable. As machines learn to map and edit those coordinates at planetary scale, understanding positioning stops being a marketing skill and becomes a form of literacy — perhaps of self-defence.",
              zh: "维系文明的，不是事实，而是那些事实被归档于其下的位置。谁掌控了集体心智中的坐标，谁就掌控了什么是可被思考、可被购买、可被相信的。当机器学会以行星的规模去绘制并编辑这些坐标，理解定位，便不再是一项营销技能，而成为一种素养——或许，是一种自我防御。",
            }} />
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-lg border border-plasma-500/25 bg-void-900/60 p-5">
            <p className="text-xs leading-relaxed text-ghost-500">
              <T v={{
                en: "An educational synthesis of marketing theory (Ries & Trout), cognitive science, semiotics, and philosophy. Brand placements, percentages, and simulations are illustrative simplifications, not measured data. It states contested ideas as contested.",
                zh: "一份融合营销理论（里斯与特劳特）、认知科学、符号学与哲学的教育性综述。文中的品牌位置、百分比与模拟，均为示意性的简化，并非实测数据。它把有争议的观点，如实陈述为有争议。",
              }} />
            </p>
          </div>
          <div className="mx-auto mt-12 h-px w-40 rule-ion" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-cyan-400/70">
            Positioning · 定位 · Psyverse · 2026
          </p>
        </div>
      </section>

      <section className="border-t border-ion-500/12 bg-void-900/60 px-6 py-12 md:px-12">
        <div className="mx-auto max-w-5xl rounded-2xl border border-plasma-500/25 bg-void-950/90 p-6 sm:p-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-300">
            <T v={{ en: "SOVEREIGN AI ARSENAL · PSYVERSE MONETIZATION", zh: "现实主权 · 硅基造币与开源工具栈" }} />
          </div>
          <h3 className="mt-2 text-2xl font-semibold text-ghost-50">
            <T v={{ en: "Own Your Distribution & Revenue Coordinates", zh: "掌控自己的商业定位与全自动变现坐标" }} />
          </h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <a href="https://psyverse.fun/pay?src=positioning-theory&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-plasma-500/25 p-4 transition hover:border-ion-400">
              <div className="font-mono text-[10px] uppercase tracking-wider text-ghost-400"><T v={{ en: "FLAGSHIP TREATISE · $29 / ¥99", zh: "旗舰著作 · ¥99 / $29" }} /></div>
              <div className="mt-1 text-sm font-semibold text-ghost-50"><T v={{ en: "Reality Sovereignty Digital Edition →", zh: "《现实主权》五卷本数字自贩机 →" }} /></div>
            </a>
            <a href="https://psyverse.fun/pay?src=positioning-theory&sku=sovereign-ai&tier=starter#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-cyan-400/40 p-4 transition hover:border-cyan-300">
              <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-300"><T v={{ en: "LOW-FRICTION ENTRY · $9 STARTER", zh: "低门槛体验 · $9 入门版" }} /></div>
              <div className="mt-1 text-sm font-semibold text-ghost-50"><T v={{ en: "$9 Top-5 Starter Pack →", zh: "$9 核心 5 件套体验版 →" }} /></div>
            </a>
            <a href="https://psyverse.fun/pay?src=positioning-theory&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-plasma-500/25 p-4 transition hover:border-ion-400">
              <div className="font-mono text-[10px] uppercase tracking-wider text-ghost-400"><T v={{ en: "ALL-108-KIT · $59 VS $2,252", zh: "108 件套合辑 · $59 对比 $2,252" }} /></div>
              <div className="mt-1 text-sm font-semibold text-ghost-50"><T v={{ en: "Sovereign AI Hub (110 Tools · 108 Kits) →", zh: "Sovereign AI Hub（110 工具 · 108 源码包）→" }} /></div>
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-5 font-mono text-xs text-ghost-400">
            <a href="https://sovereign-ai.psyverse.fun/?src=positioning-theory" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ghost-100"><T v={{ en: "Browse 110 Live x402 APIs ↗", zh: "浏览 110 款在线工具 ↗" }} /></a>
            <a href="https://ai-for-money.psyverse.fun/?src=positioning-theory" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ghost-100"><T v={{ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" }} /></a>
            <a href="https://psyverse.fun/payment?src=positioning-theory" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ghost-100"><T v={{ en: "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗", zh: "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" }} /></a>
          </div>
        </div>
      </section>

      <footer className="border-t border-ion-500/12 bg-void-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="display text-xl text-ghost-50">Positioning</div>
            <div className="zh mt-1 text-sm text-ghost-300">定位 · 人类认知空间争夺战</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ghost-500">
              <T v={{ en: "How brands, ideologies, nations, AI, and selves compete for space in the human mind.", zh: "品牌、意识形态、国家、人工智能与自我，如何争夺人类心智中的空间。" }} />
            </p>
          </div>
          <div>
            <div className="label-mono">Systems · 系统</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ghost-500">
              {SECTIONS.slice(0, 6).map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="hover:text-ion-400">{s.num} · <T v={s.title} /></a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Companion archives</div>
            <ul className="mt-4 space-y-1.5 text-sm text-ghost-300">
              <li><a href="https://silicon-ideology.psyverse.fun" className="hover:text-ion-300">Silicon Ideology · 硅谷意识形态</a></li>
              <li><a href="https://elon-observatory.psyverse.fun" className="hover:text-ion-300">Elon Observatory · 马斯克观测站</a></li>
              <li><a href="https://x-playbook.psyverse.fun" className="hover:text-ion-300">X Playbook · X 算法手册</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-cyan-400 hover:text-ion-300">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-ion" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-ghost-500">
          <div>© 2026 Gewenbo · Psyverse</div>
          <div>EN · 中文 · educational</div>
        </div>
      </footer>
    </main>
  );
}

export default function Positioning() {
  return (
    <LangProvider>
      <Body />
    </LangProvider>
  );
}
