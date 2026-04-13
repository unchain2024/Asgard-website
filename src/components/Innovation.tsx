"use client";

import { ArrowRight, ArrowUpRight, Shield } from "lucide-react";
import { useLocale, t } from "@/lib/i18n";
import FadeIn from "./FadeIn";

function CardGraphic({ variant }: { variant: "trophy" | "tokyo" | "shield" | "alert" }) {
  const graphics: Record<string, React.ReactNode> = {
    trophy: (
      <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="600" height="400" fill="#08080d" />
        {/* Background grid */}
        {[...Array(12)].map((_, i) => (
          <line key={`vg-${i}`} x1={50 + i * 50} y1="0" x2={50 + i * 50} y2="400" stroke="#a78bfa" strokeWidth="0.3" opacity="0.06" />
        ))}
        {[...Array(8)].map((_, i) => (
          <line key={`hg-${i}`} x1="0" y1={50 + i * 50} x2="600" y2={50 + i * 50} stroke="#a78bfa" strokeWidth="0.3" opacity="0.06" />
        ))}
        {/* Large glow */}
        <circle cx="300" cy="170" r="160" fill="url(#t-g1)" opacity="0.2" />
        <circle cx="300" cy="170" r="80" fill="url(#t-g2)" opacity="0.15" />
        {/* Trophy cup */}
        <path d="M250 120 L250 100 C250 80 260 65 300 60 C340 65 350 80 350 100 L350 120" stroke="#c4b5fd" strokeWidth="2" fill="url(#t-g3)" fillOpacity="0.15" />
        <path d="M250 120 C250 170 270 190 300 200 C330 190 350 170 350 120" stroke="#c4b5fd" strokeWidth="2" fill="url(#t-g3)" fillOpacity="0.1" />
        {/* Handles */}
        <path d="M250 110 C220 110 210 140 240 155" stroke="#a78bfa" strokeWidth="1.5" fill="none" opacity="0.4" />
        <path d="M350 110 C380 110 390 140 360 155" stroke="#a78bfa" strokeWidth="1.5" fill="none" opacity="0.4" />
        {/* Stem & base */}
        <rect x="290" y="200" width="20" height="30" fill="#a78bfa" opacity="0.25" />
        <ellipse cx="300" cy="235" rx="45" ry="8" fill="#a78bfa" opacity="0.2" />
        <ellipse cx="300" cy="240" rx="35" ry="5" fill="#7c3aed" opacity="0.15" />
        {/* Star burst */}
        <circle cx="300" cy="110" r="8" fill="#c4b5fd" opacity="0.6" />
        <circle cx="300" cy="110" r="15" stroke="#c4b5fd" strokeWidth="0.5" opacity="0.3" fill="none" />
        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          return <line key={i} x1={300 + Math.cos(rad) * 12} y1={110 + Math.sin(rad) * 12} x2={300 + Math.cos(rad) * 25} y2={110 + Math.sin(rad) * 25} stroke="#c4b5fd" strokeWidth="1" opacity="0.4" />;
        })}
        {/* "42" text indicator */}
        <rect x="255" y="270" width="90" height="32" rx="16" fill="#7c3aed" stroke="#a78bfa" strokeWidth="0.5" opacity="0.15" />
        <text x="300" y="291" textAnchor="middle" fill="#c4b5fd" fontSize="14" fontWeight="700" fontFamily="system-ui" opacity="0.7">TOP 42</text>
        {/* Floating confetti dots */}
        {[[140,80],[180,60],[420,70],[460,90],[150,300],[450,310],[200,340],[400,350],[120,200],[480,180]].map(([cx,cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={2 + (i % 3)} fill={["#c4b5fd","#a78bfa","#7c3aed","#e879f9"][i % 4]} opacity={0.15 + (i % 5) * 0.06} />
        ))}
        <defs>
          <radialGradient id="t-g1" cx="0.5" cy="0.4" r="0.5"><stop stopColor="#7c3aed" /><stop offset="1" stopColor="transparent" /></radialGradient>
          <radialGradient id="t-g2" cx="0.5" cy="0.5" r="0.5"><stop stopColor="#a78bfa" /><stop offset="1" stopColor="transparent" /></radialGradient>
          <linearGradient id="t-g3" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#c4b5fd" /><stop offset="1" stopColor="#7c3aed" /></linearGradient>
        </defs>
      </svg>
    ),
    tokyo: (
      <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="600" height="400" fill="#08080d" />
        {/* Background glow */}
        <ellipse cx="300" cy="350" rx="300" ry="120" fill="url(#tk-g1)" opacity="0.15" />
        <circle cx="300" cy="150" r="100" fill="url(#tk-g2)" opacity="0.08" />
        {/* Horizon line with gradient */}
        <rect x="0" y="298" width="600" height="2" fill="url(#tk-g3)" opacity="0.2" />
        {/* City skyline — varied buildings */}
        <rect x="80" y="230" width="18" height="70" rx="1" fill="#7c3aed" opacity="0.18" />
        <rect x="80" y="230" width="18" height="4" rx="1" fill="#a78bfa" opacity="0.25" />
        <rect x="106" y="200" width="22" height="100" rx="1" fill="#a78bfa" opacity="0.2" />
        <rect x="136" y="220" width="16" height="80" rx="1" fill="#7c3aed" opacity="0.22" />
        <rect x="160" y="175" width="26" height="125" rx="1" fill="#a78bfa" opacity="0.25" />
        <rect x="160" y="175" width="26" height="5" rx="1" fill="#c4b5fd" opacity="0.2" />
        <rect x="194" y="195" width="20" height="105" rx="1" fill="#7c3aed" opacity="0.2" />
        <rect x="222" y="155" width="30" height="145" rx="1" fill="#a78bfa" opacity="0.28" />
        <rect x="260" y="130" width="24" height="170" rx="1" fill="#7c3aed" opacity="0.32" />
        {/* Tokyo Tower center */}
        <path d="M296 80 L300 50 L304 80" stroke="#e879f9" strokeWidth="1.5" opacity="0.6" />
        <path d="M288 160 L300 50 L312 160" stroke="#c4b5fd" strokeWidth="1.5" fill="url(#tk-g4)" fillOpacity="0.08" />
        <line x1="288" y1="120" x2="312" y2="120" stroke="#a78bfa" strokeWidth="1" opacity="0.3" />
        <line x1="290" y1="100" x2="310" y2="100" stroke="#a78bfa" strokeWidth="0.8" opacity="0.25" />
        <line x1="286" y1="140" x2="314" y2="140" stroke="#a78bfa" strokeWidth="1" opacity="0.25" />
        {/* More buildings right */}
        <rect x="320" y="140" width="28" height="160" rx="1" fill="#a78bfa" opacity="0.3" />
        <rect x="356" y="170" width="22" height="130" rx="1" fill="#7c3aed" opacity="0.25" />
        <rect x="386" y="190" width="30" height="110" rx="1" fill="#a78bfa" opacity="0.22" />
        <rect x="424" y="210" width="18" height="90" rx="1" fill="#7c3aed" opacity="0.2" />
        <rect x="450" y="225" width="24" height="75" rx="1" fill="#a78bfa" opacity="0.18" />
        <rect x="482" y="240" width="16" height="60" rx="1" fill="#7c3aed" opacity="0.15" />
        <rect x="506" y="250" width="20" height="50" rx="1" fill="#7c3aed" opacity="0.12" />
        {/* Building window lights */}
        {[[112,220],[112,235],[168,195],[168,210],[168,225],[228,175],[228,190],[228,205],[266,150],[266,165],[266,180],[326,160],[326,175],[326,190],[392,210],[392,225]].map(([x,y], i) => (
          <rect key={i} x={x} y={y} width="4" height="3" fill="#c4b5fd" opacity={0.15 + (i % 4) * 0.08} rx="0.5" />
        ))}
        {/* Signal waves from tower */}
        <circle cx="300" cy="50" r="15" stroke="#e879f9" strokeWidth="0.8" opacity="0.25" fill="none" />
        <circle cx="300" cy="50" r="30" stroke="#c4b5fd" strokeWidth="0.6" opacity="0.15" fill="none" />
        <circle cx="300" cy="50" r="50" stroke="#a78bfa" strokeWidth="0.4" opacity="0.1" fill="none" />
        {/* Reflection lines below horizon */}
        {[310, 325, 340, 355].map((y, i) => (
          <rect key={i} x={200 - i * 20} y={y} width={200 + i * 40} height="1" fill="#7c3aed" opacity={0.08 - i * 0.015} rx="0.5" />
        ))}
        <defs>
          <radialGradient id="tk-g1" cx="0.5" cy="0.5" r="0.5"><stop stopColor="#7c3aed" /><stop offset="1" stopColor="transparent" /></radialGradient>
          <radialGradient id="tk-g2" cx="0.5" cy="0.5" r="0.5"><stop stopColor="#e879f9" /><stop offset="1" stopColor="transparent" /></radialGradient>
          <linearGradient id="tk-g3" x1="0" y1="0" x2="1" y2="0"><stop stopColor="transparent" /><stop offset="0.5" stopColor="#a78bfa" /><stop offset="1" stopColor="transparent" /></linearGradient>
          <linearGradient id="tk-g4" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e879f9" /><stop offset="1" stopColor="#7c3aed" /></linearGradient>
        </defs>
      </svg>
    ),
    shield: (
      <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="600" height="400" fill="#08080d" />
        {/* Background hex grid */}
        {[...Array(6)].map((_, row) =>
          [...Array(8)].map((_, col) => {
            const x = 60 + col * 75 + (row % 2) * 37;
            const y = 40 + row * 65;
            return <path key={`${row}-${col}`} d={`M${x} ${y-15} L${x+13} ${y-7.5} L${x+13} ${y+7.5} L${x} ${y+15} L${x-13} ${y+7.5} L${x-13} ${y-7.5} Z`} stroke="#7c3aed" strokeWidth="0.4" opacity="0.08" fill="none" />;
          })
        )}
        {/* Outer glow */}
        <circle cx="300" cy="195" r="170" fill="url(#sh-g1)" opacity="0.12" />
        <circle cx="300" cy="195" r="90" fill="url(#sh-g2)" opacity="0.1" />
        {/* Shield — outer */}
        <path d="M300 60 L420 120 L420 220 C420 300 300 360 300 360 C300 360 180 300 180 220 L180 120 Z" stroke="url(#sh-g3)" strokeWidth="2" fill="url(#sh-g1)" fillOpacity="0.04" />
        {/* Shield — inner */}
        <path d="M300 90 L395 138 L395 215 C395 280 300 330 300 330 C300 330 205 280 205 215 L205 138 Z" stroke="#a78bfa" strokeWidth="1" opacity="0.2" fill="none" />
        {/* Shield — innermost */}
        <path d="M300 120 L370 155 L370 210 C370 260 300 300 300 300 C300 300 230 260 230 210 L230 155 Z" fill="url(#sh-g4)" fillOpacity="0.06" stroke="#c4b5fd" strokeWidth="0.5" opacity="0.15" />
        {/* Central check mark */}
        <path d="M265 200 L290 228 L345 168" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
        <circle cx="305" cy="198" r="50" stroke="#22c55e" strokeWidth="0.5" opacity="0.15" fill="none" />
        {/* Connected nodes */}
        {[[100,100],[500,100],[80,300],[520,300],[140,200],[460,200],[200,50],[400,50],[200,350],[400,350]].map(([cx,cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={3 + (i % 3)} fill="#7c3aed" opacity={0.12 + (i % 4) * 0.05} />
            <line x1={cx} y1={cy} x2={300} y2={195} stroke="#7c3aed" strokeWidth="0.4" opacity="0.06" strokeDasharray="4 4" />
          </g>
        ))}
        {/* Orbiting ring */}
        <ellipse cx="300" cy="195" rx="140" ry="30" stroke="#a78bfa" strokeWidth="0.5" opacity="0.12" fill="none" transform="rotate(-15, 300, 195)" />
        <circle cx="440" cy="180" r="4" fill="#a78bfa" opacity="0.4" />
        <defs>
          <radialGradient id="sh-g1" cx="0.5" cy="0.5" r="0.5"><stop stopColor="#7c3aed" /><stop offset="1" stopColor="transparent" /></radialGradient>
          <radialGradient id="sh-g2" cx="0.5" cy="0.5" r="0.5"><stop stopColor="#22c55e" /><stop offset="1" stopColor="transparent" /></radialGradient>
          <linearGradient id="sh-g3" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#c4b5fd" /><stop offset="1" stopColor="#7c3aed" /></linearGradient>
          <linearGradient id="sh-g4" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#a78bfa" /><stop offset="1" stopColor="transparent" /></linearGradient>
        </defs>
      </svg>
    ),
    alert: (
      <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="600" height="400" fill="#08080d" />
        {/* Background scan lines */}
        {[...Array(20)].map((_, i) => (
          <line key={i} x1="0" y1={20 + i * 20} x2="600" y2={20 + i * 20} stroke="#f87171" strokeWidth="0.3" opacity="0.04" />
        ))}
        {/* Large danger glow */}
        <circle cx="300" cy="190" r="180" fill="url(#al-g1)" opacity="0.1" />
        <circle cx="300" cy="190" r="90" fill="url(#al-g2)" opacity="0.12" />
        {/* Outer warning ring */}
        <circle cx="300" cy="190" r="130" stroke="#f87171" strokeWidth="0.8" opacity="0.12" fill="none" strokeDasharray="8 6" />
        <circle cx="300" cy="190" r="110" stroke="#f87171" strokeWidth="0.5" opacity="0.08" fill="none" />
        {/* Warning triangle — outer */}
        <path d="M300 75 L430 290 L170 290 Z" stroke="#f87171" strokeWidth="2" opacity="0.3" fill="url(#al-g3)" fillOpacity="0.04" strokeLinejoin="round" />
        {/* Warning triangle — inner */}
        <path d="M300 110 L410 275 L190 275 Z" stroke="#f87171" strokeWidth="1" opacity="0.15" fill="none" strokeLinejoin="round" />
        {/* Exclamation mark */}
        <rect x="295" y="145" width="10" height="70" rx="5" fill="#f87171" opacity="0.6" />
        <circle cx="300" cy="245" r="7" fill="#f87171" opacity="0.6" />
        {/* Pulsing rings around exclamation */}
        <circle cx="300" cy="190" r="45" stroke="#f87171" strokeWidth="1" opacity="0.15" fill="none" />
        <circle cx="300" cy="190" r="65" stroke="#f87171" strokeWidth="0.6" opacity="0.08" fill="none" />
        {/* Corner brackets — danger zone markers */}
        <path d="M100 60 L100 40 L120 40" stroke="#f87171" strokeWidth="1.5" opacity="0.2" strokeLinecap="round" />
        <path d="M500 60 L500 40 L480 40" stroke="#f87171" strokeWidth="1.5" opacity="0.2" strokeLinecap="round" />
        <path d="M100 340 L100 360 L120 360" stroke="#f87171" strokeWidth="1.5" opacity="0.2" strokeLinecap="round" />
        <path d="M500 340 L500 360 L480 360" stroke="#f87171" strokeWidth="1.5" opacity="0.2" strokeLinecap="round" />
        {/* Data streams / threat indicators */}
        {[[80,120,180,200],[520,130,420,195],[90,290,190,250],[510,280,410,250]].map(([x1,y1,x2,y2], i) => (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f87171" strokeWidth="0.6" opacity="0.12" />
            <circle cx={x1} cy={y1} r="3" fill="#f87171" opacity="0.2" />
          </g>
        ))}
        {/* Floating threat particles */}
        {[[140,80],[460,90],[130,310],[470,320],[70,200],[530,190],[220,50],[380,350],[160,350],[440,50]].map(([cx,cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={1.5 + (i % 3)} fill={i % 3 === 0 ? "#f87171" : "#7c3aed"} opacity={0.12 + (i % 4) * 0.04} />
          </g>
        ))}
        {/* "#1 THREAT" label */}
        <rect x="228" y="310" width="144" height="28" rx="14" fill="#f87171" stroke="#f87171" strokeWidth="0.5" opacity="0.1" />
        <text x="300" y="329" textAnchor="middle" fill="#f87171" fontSize="12" fontWeight="700" fontFamily="system-ui" opacity="0.5" letterSpacing="2">#1 LLM THREAT</text>
        <defs>
          <radialGradient id="al-g1" cx="0.5" cy="0.5" r="0.5"><stop stopColor="#7c3aed" /><stop offset="1" stopColor="transparent" /></radialGradient>
          <radialGradient id="al-g2" cx="0.5" cy="0.5" r="0.5"><stop stopColor="#f87171" /><stop offset="1" stopColor="transparent" /></radialGradient>
          <linearGradient id="al-g3" x1="0.5" y1="0" x2="0.5" y2="1"><stop stopColor="#f87171" /><stop offset="1" stopColor="transparent" /></linearGradient>
        </defs>
      </svg>
    ),
  };
  return <>{graphics[variant]}</>;
}

export default function Innovation() {
  const { locale } = useLocale();

  const items = [
    {
      id: "rice-competition",
      category: t(locale, "Recognition", "受賞"),
      title: t(locale, "Rice Business Plan Competition 2026 — Top 42 of 600+ global teams", "ライス大学ビジネスプランコンペティション2026 — 上位42チームに選出"),
      url: "/solutions",
      graphic: "trophy" as const,
    },
    {
      id: "takeoff-tokyo",
      category: t(locale, "Event", "イベント"),
      title: t(locale, "ASGUARD at Takeoff Tokyo 2026 — live defense demo", "Takeoff Tokyo 2026でのASGUARD — ライブ防御デモ"),
      url: "/solutions",
      graphic: "tokyo" as const,
    },
    {
      id: "fintech-case-study",
      category: t(locale, "Case Study", "導入事例"),
      title: t(locale, "Securing enterprise AI agents at scale — a fintech pilot", "エンタープライズAIエージェントの大規模セキュリティ — フィンテックパイロット"),
      url: "/solutions",
      graphic: "shield" as const,
    },
    {
      id: "owasp-2025",
      category: t(locale, "Industry Report", "業界レポート"),
      title: t(locale, "OWASP Names Prompt Injection the #1 LLM Threat for 2025", "OWASPが2025年のLLM脅威第1位にプロンプトインジェクションを指定"),
      url: "/solutions",
      graphic: "alert" as const,
    },
  ];

  return (
    <section id="company" className="relative section-gap">
      <div className="absolute inset-0 glow-subtle" />

      <div className="relative mx-auto max-w-[1400px] px-12 lg:px-24">
        <FadeIn>
          <div className="mb-14 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-[2.75rem]">
              {t(locale, "The latest from ASGUARD", "ASGUARDの最新情報")}
            </h2>
            <a
              href="/solutions"
              className="group flex shrink-0 items-center gap-1 text-sm font-medium text-gray-400 transition-colors hover:text-white"
            >
              {t(locale, "View all news", "すべてのニュースを見る")}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {items.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.06}>
              <a href={item.url} className="group flex flex-col">
                <div className="mb-3 overflow-hidden rounded-xl border border-white/[0.06] bg-[#0a0a0f] transition-transform duration-300 group-hover:scale-[1.02]">
                  <div className="aspect-[3/2]">
                    <CardGraphic variant={item.graphic} />
                  </div>
                </div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
                  {item.category}
                </p>
                <h3 className="mb-2 text-[14px] font-semibold leading-snug text-white">
                  {item.title}
                </h3>
                <div className="mt-auto flex items-center gap-1 text-[13px] font-medium text-gray-400 transition-colors group-hover:text-white">
                  {t(locale, "Learn more", "詳しく見る")}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </a>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div className="mt-20 relative">
            <div className="flex flex-col items-center gap-6 py-14 text-center md:py-16">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-accent-light">
                <Shield className="size-3.5" />
                {t(locale, "Get protected today", "今すぐ保護を始める")}
              </div>

              <h3 className="max-w-xl text-2xl font-bold tracking-tight text-white md:text-3xl lg:text-4xl">
                {t(
                  locale,
                  "Secure your AI agents before attackers find the gaps",
                  "攻撃者が隙を見つける前にAIエージェントを保護する"
                )}
              </h3>

              <p className="max-w-lg text-[15px] leading-relaxed text-gray-400">
                {t(
                  locale,
                  "Start with a vulnerability assessment. Our team will red-team your AI agents and deliver a prioritized security report — no commitment required.",
                  "無料の脆弱性評価から始めましょう。私たちのチームがAIエージェントのレッドチームテストを実施し、優先順位付きのセキュリティレポートをお届けします。"
                )}
              </p>

              <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
                <a
                  href="/contact"
                  className="group rounded-full bg-accent px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.4)]"
                >
                  {t(locale, "Start assessment", "評価を始める")}
                  <ArrowRight className="ml-2 inline-block size-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="/pricing"
                  className="rounded-full border border-gray-600 px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:border-gray-400 hover:bg-white/5"
                >
                  {t(locale, "View pricing plans", "料金プランを見る")}
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
