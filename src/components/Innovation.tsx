"use client";

import { ArrowRight, ArrowUpRight, Shield } from "lucide-react";
import { useLocale, t } from "@/lib/i18n";
import FadeIn from "./FadeIn";

export default function Innovation() {
  const { locale } = useLocale();

  const items = [
    {
      id: "rice-competition",
      category: t(locale, "Recognition", "受賞"),
      title: t(locale, "Rice Business Plan Competition 2026 — Top 42 of 600+ global teams", "ライス大学ビジネスプランコンペティション2026 — 上位42チームに選出"),
      url: "/solutions",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    },
    {
      id: "takeoff-tokyo",
      category: t(locale, "Event", "イベント"),
      title: t(locale, "ASGUARD at Takeoff Tokyo 2026 — live defense demo", "Takeoff Tokyo 2026でのASGUARD — ライブ防御デモ"),
      url: "/solutions",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&h=400&fit=crop",
    },
    {
      id: "fintech-case-study",
      category: t(locale, "Case Study", "導入事例"),
      title: t(locale, "Securing enterprise AI agents at scale — a fintech pilot", "エンタープライズAIエージェントの大規模セキュリティ — フィンテックパイロット"),
      url: "/solutions",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    },
    {
      id: "owasp-2025",
      category: t(locale, "Industry Report", "業界レポート"),
      title: t(locale, "OWASP Names Prompt Injection the #1 LLM Threat for 2025", "OWASPが2025年のLLM脅威第1位にプロンプトインジェクションを指定"),
      url: "/solutions",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop",
    },
  ];

  return (
    <section id="company" className="relative section-gap">
      <div className="absolute inset-0 glow-subtle" />

      <div className="relative mx-auto max-w-[1400px] px-8 lg:px-16">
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
                <div className="mb-3 overflow-hidden rounded-xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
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
          <div className="mt-20 relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-accent/10 via-surface-light to-surface-light">
            {/* Background decorative elements */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/8 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-accent/5 blur-3xl" />
            <div className="absolute right-10 top-10 opacity-[0.03]">
              <Shield className="h-48 w-48" strokeWidth={0.5} />
            </div>

            <div className="relative flex flex-col items-center gap-6 px-8 py-14 text-center md:px-16 md:py-16">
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
                  "Start with a free vulnerability assessment. Our team will red-team your AI agents and deliver a prioritized security report — no commitment required.",
                  "無料の脆弱性評価から始めましょう。私たちのチームがAIエージェントのレッドチームテストを実施し、優先順位付きのセキュリティレポートをお届けします。"
                )}
              </p>

              <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
                <a
                  href="/contact"
                  className="group rounded-full bg-accent px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.4)]"
                >
                  {t(locale, "Start free assessment", "無料評価を始める")}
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
