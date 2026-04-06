"use client";

import { useLocale, t } from "@/lib/i18n";
import FadeIn from "./FadeIn";
import { GlowingEffect } from "./ui/glowing-effect";

export default function Pricing() {
  const { locale } = useLocale();

  const protectFeatures = [
    t(locale, "Real-time injection defense", "リアルタイムインジェクション防御"),
    t(locale, "Adversarial input filtering", "敵対的入力フィルタリング"),
    t(locale, "Monitoring dashboard", "監視ダッシュボード"),
    t(locale, "Behavior anomaly detection", "行動異常検出"),
    t(locale, "Automated incident response", "自動インシデント対応"),
    t(locale, "API & SDK access", "API & SDKアクセス"),
  ];

  const partnerBenefits = [
    t(locale, "Free AI agent security audit", "無料AIエージェントセキュリティ監査"),
    t(locale, "Detailed vulnerability report", "詳細な脆弱性レポート"),
    t(locale, "ASGUARD pilot deployment", "ASGUARDパイロットデプロイメント"),
  ];

  return (
    <section id="pricing" className="relative section-gap">
      <div className="absolute inset-0 glow-center" />
      <div className="relative mx-auto max-w-[1400px] px-9 lg:px-16">
        <FadeIn>
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tight md:text-4xl lg:text-[2.75rem]">
            {t(locale, "Security for the AI agent era", "AIエージェント時代のセキュリティ")}
          </h2>
          <p className="mx-auto mb-14 max-w-2xl text-center text-[16px] leading-relaxed text-gray-400">
            {t(
              locale,
              "Real-time defense for your AI agents — or let us find the vulnerabilities first, for free.",
              "AIエージェントのリアルタイム防御 — または先に脆弱性を無料で発見します。"
            )}
          </p>
        </FadeIn>

        <div className="grid gap-8 lg:grid-cols-2 mx-auto max-w-5xl">
          {/* Design Partner Program — free audit */}
          <FadeIn delay={0.05}>
            <div className="relative h-full flex flex-col rounded-2xl border border-border bg-surface p-8 hover:border-gray-600 transition-all duration-300">
              <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-green-500 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                {t(locale, "Free", "無料")}
              </div>
              <p className="mb-1 text-[12px] font-semibold uppercase tracking-widest text-accent">
                {t(locale, "Design Partner Program", "デザインパートナープログラム")}
              </p>
              <h3 className="mb-4 text-2xl font-bold text-white">
                {t(locale, "We break your agents — for free", "エージェントを無料で破壊します")}
              </h3>
              <p className="mb-8 text-[14px] leading-relaxed text-gray-400">
                {t(
                  locale,
                  "We're looking for strategic partners who want to stress-test their AI agents before attackers do. We run enterprise-level adversarial attacks against your agents, find every vulnerability, and deliver a full report — at no cost.",
                  "攻撃者より先にAIエージェントのストレステストを行いたい戦略的パートナーを探しています。エンタープライズレベルの敵対的攻撃を実行し、すべての脆弱性を発見し、完全なレポートを無料で提供します。"
                )}
              </p>

              <h4 className="mb-4 text-[13px] font-semibold uppercase tracking-wider text-gray-500">
                {t(locale, "What you get", "提供内容")}
              </h4>
              <ul className="mb-8 space-y-4">
                {partnerBenefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="text-accent">
                        <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-[15px] text-gray-300">{b}</span>
                  </li>
                ))}
              </ul>

              <a href="/contact" className="mt-auto block w-full rounded-full border border-gray-600 py-3 text-center text-[14px] font-semibold text-white transition-all hover:border-accent hover:text-accent">
                {t(locale, "Become a Design Partner", "デザインパートナーになる")}
              </a>
            </div>
          </FadeIn>

          {/* PROTECT — paid product */}
          <FadeIn delay={0.15}>
            <div className="relative h-full flex flex-col rounded-2xl border border-accent/40 bg-accent/5 shadow-[0_0_40px_rgba(124,58,237,0.1)] p-8">
              <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
              <h3 className="mb-1 text-2xl font-bold text-white">PROTECT</h3>
              <p className="mb-4 text-[14px] font-medium text-accent">
                {t(locale, "Active defense, always on", "常時アクティブ防御")}
              </p>
              <p className="mb-6 text-[14px] leading-relaxed text-gray-400">
                {t(
                  locale,
                  "Continuous real-time protection for your AI agents. ASGUARD sits between your agents and external inputs — filtering adversarial content, detecting anomalous behavior, and enforcing security policies in under 50ms.",
                  "AIエージェントの継続的なリアルタイム保護。ASGUARDはエージェントと外部入力の間に位置し、敵対的コンテンツのフィルタリング、異常行動の検出、セキュリティポリシーの適用を50ms以下で実行します。"
                )}
              </p>
              <ul className="mb-8 space-y-2.5">
                {protectFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[14px] text-gray-300">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0 text-accent">
                      <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="/contact" className="mt-auto block w-full rounded-full bg-accent py-3 text-center text-[14px] font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]">
                {t(locale, "Contact Us", "お問い合わせ")}
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
