"use client";

import { useLocale, t } from "@/lib/i18n";
import FadeIn from "./FadeIn";
import { GlowingEffect } from "./ui/glowing-effect";

export default function Pricing() {
  const { locale } = useLocale();

  const protectFeatures = [
    t(locale, "Real-time threat protection", "リアルタイム脅威保護"),
    t(locale, "Data leak prevention", "データ漏洩防止"),
    t(locale, "Security monitoring dashboard", "セキュリティ監視ダッシュボード"),
    t(locale, "Automated incident response", "自動インシデント対応"),
    t(locale, "Compliance audit trails", "コンプライアンス監査証跡"),
    t(locale, "API & SDK access", "API & SDKアクセス"),
  ];

  const partnerBenefits = [
    t(locale, "Free AI agent security assessment", "無料AIエージェントセキュリティ評価"),
    t(locale, "Detailed vulnerability report", "詳細な脆弱性レポート"),
    t(locale, "ASGUARD pilot deployment", "ASGUARDパイロット導入"),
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
                  "We're looking for strategic partners who want to find and fix vulnerabilities in their AI agents before attackers do. We test your agents, identify every weakness, and deliver a full security report — at no cost.",
                  "攻撃者より先にAIエージェントの脆弱性を発見・修正したい戦略的パートナーを探しています。エージェントをテストし、すべての弱点を特定し、完全なセキュリティレポートを無料で提供します。"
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
                  "Continuous real-time protection for your AI agents. ASGUARD stops threats, prevents data leaks, and enforces your security policies — all with sub-50ms response times.",
                  "AIエージェントの継続的なリアルタイム保護。ASGUARDが脅威を阻止し、データ漏洩を防ぎ、セキュリティポリシーを適用 — すべて50ms以下の応答時間で実行します。"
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
