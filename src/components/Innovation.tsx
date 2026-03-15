"use client";

import { useLocale, t } from "@/lib/i18n";
import FadeIn from "./FadeIn";
import { GlowingEffect } from "./ui/glowing-effect";

export default function Innovation() {
  const { locale } = useLocale();

  const stories = [
    {
      category: t(locale, "Recognition", "受賞"),
      title: t(
        locale,
        "Rice Business Plan Competition 2026 — Top 42 of 600+ global teams",
        "ライス大学ビジネスプランコンペティション2026 — 世界600チーム以上から上位42チームに選出"
      ),
      description: t(
        locale,
        "ASGUARD was selected among the world's most promising ventures at the premier graduate-level startup competition.",
        "ASGUARDは世界最高峰の大学院レベルのスタートアップコンペティションで、最も有望なベンチャーの一つに選出されました。"
      ),
      gradient: "from-purple-600/30 to-blue-600/10",
    },
    {
      category: t(locale, "Case Study", "導入事例"),
      title: t(
        locale,
        "Securing enterprise AI agents at scale — a fintech pilot",
        "エンタープライズAIエージェントの大規模セキュリティ — フィンテックパイロット"
      ),
      description: t(
        locale,
        "How a leading fintech reduced prompt injection risk by 99% across their customer-facing AI agents with ASGUARD PROTECT.",
        "大手フィンテック企業がASGUARD PROTECTにより、顧客対応AIエージェント全体でプロンプトインジェクションリスクを99%削減した事例。"
      ),
      gradient: "from-blue-600/30 to-teal-600/10",
    },
    {
      category: t(locale, "Event", "イベント"),
      title: t(
        locale,
        "ASGUARD at Takeoff Tokyo 2026 — live defense demo",
        "Takeoff Tokyo 2026でのASGUARD — ライブ防御デモ"
      ),
      description: t(
        locale,
        "Watch our live demonstration of real-time prompt injection detection and neutralization against adversarial red-team attacks.",
        "敵対的レッドチーム攻撃に対するリアルタイムプロンプトインジェクション検出・無効化のライブデモンストレーションをご覧ください。"
      ),
      gradient: "from-teal-600/30 to-green-600/10",
    },
  ];

  return (
    <section id="company" className="relative section-gap">
      <div className="absolute inset-0 glow-subtle" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <FadeIn>
          <h2 className="mb-6 text-center text-3xl font-bold tracking-tight md:text-4xl lg:text-[2.75rem]">
            {t(locale, "The latest from ASGUARD", "ASGUARDの最新情報")}
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-center text-[16px] leading-relaxed text-gray-400">
            {t(
              locale,
              "News, insights, and stories from the front lines of AI agent security.",
              "AIエージェントセキュリティの最前線からのニュース、インサイト、ストーリー。"
            )}
          </p>
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-3">
          {stories.map((story, i) => (
            <FadeIn key={story.title} delay={i * 0.1}>
              <div className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-gray-600">
                <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                <div className={`h-40 bg-gradient-to-br ${story.gradient}`} />
                <div className="flex flex-1 flex-col p-6">
                  <span className="mb-2 text-[12px] font-semibold uppercase tracking-widest text-accent">
                    {story.category}
                  </span>
                  <h3 className="mb-3 text-[16px] font-bold leading-snug text-white">
                    {story.title}
                  </h3>
                  <p className="mb-4 flex-1 text-[14px] leading-relaxed text-gray-400">
                    {story.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-accent transition-colors group-hover:text-accent-light">
                    {t(locale, "Read more", "続きを読む")}
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
