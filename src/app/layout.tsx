import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "Positioning · The Battle for Human Perception — Cognition, Brands, Politics, AI & the Architecture of the Mind";
const TITLE_ZH = "定位 · 人类认知空间争夺战 — 认知、品牌、政治、人工智能与心智的建筑";
const DESC =
  "A civilization-scale, bilingual atlas of positioning theory — how brands, religions, nations, ideologies, AI systems, and selves compete for space in the human mind. Positioning as cognitive warfare, symbolic compression, attention economics, and the deep architecture of perception. From Ries & Trout to memetic evolution and the synthetic future.";

export const metadata: Metadata = {
  metadataBase: new URL("https://positioning-theory.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "positioning", "positioning theory", "the battle for your mind", "Al Ries", "Jack Trout",
    "perceptual map", "brand positioning", "marketing strategy", "category design", "mental shelf space",
    "cognitive bias", "attention economy", "memetics", "narrative warfare", "framing", "propaganda",
    "semiotics", "branding", "perception", "cognition", "information theory", "symbolic compression",
    "AI positioning", "OpenAI", "Anthropic", "personal branding", "identity", "mind share",
    "定位", "定位理论", "认知战", "心智份额", "感知地图", "品牌定位", "注意力经济", "模因",
    "叙事战", "符号压缩", "里斯", "特劳特", "认知偏差", "人工智能定位", "个人品牌", "身份",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Positioning · 定位 — The Battle for Human Perception" }],
    title: TITLE_EN,
    description:
      "Reality itself is a positioning system. A bilingual atlas of how everything — brands, ideologies, nations, AI, and selves — competes for space in the human mind.",
    url: "https://positioning-theory.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Everything competes for cognitive space. A bilingual exploration of positioning as the hidden architecture of civilization.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#05060b" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Manrope:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&family=Noto+Sans+SC:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://positioning-theory.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-void-950 text-ghost-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
