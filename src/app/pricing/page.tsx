"use client";

import { useLocale, t } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Pricing from "@/components/Pricing";
import FadeIn from "@/components/FadeIn";
import { GlowingEffect } from "@/components/ui/glowing-effect";

export default function PricingPage() {
  const { locale } = useLocale();

  return (
    <>
      <Navbar />

      <div className="pt-24">
        <Pricing />
      </div>

      {/* FAQ */}
      <section className="relative section-gap">
        <div className="relative mx-auto max-w-[1400px] px-9 lg:px-16">
          <FadeIn>
            <h2 className="mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
              {t(locale, "Frequently asked questions", "よくある質問")}
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="mx-auto max-w-3xl space-y-4">
              {[
                {
                  q: t(locale, "What is the Design Partner Program?", "デザインパートナープログラムとは？"),
                  a: t(
                    locale,
                    "We're partnering with a select group of companies to stress-test their AI agents with enterprise-level adversarial attacks — for free. You get a full security audit, a detailed vulnerability report, and a pilot deployment of ASGUARD's real-time defense layer. In return, we learn from real-world deployments to make ASGUARD better.",
                    "厳選された企業グループと提携し、エンタープライズレベルの敵対的攻撃でAIエージェントのストレステストを無料で実施します。完全なセキュリティ監査、詳細な脆弱性レポート、ASGUARDリアルタイム防御レイヤーのパイロットデプロイメントを提供します。その代わりに、実際のデプロイメントから学び、ASGUARDをより良くします。"
                  ),
                },
                {
                  q: t(locale, "What AI agent frameworks do you support?", "どのAIエージェントフレームワークに対応していますか？"),
                  a: t(
                    locale,
                    "ASGUARD works with all major agent frameworks including LangChain, CrewAI, AutoGen, and custom-built agents. We integrate via API, SDK, or proxy mode — minimal code changes required.",
                    "ASGUARDは、LangChain、CrewAI、AutoGen、カスタムビルドのエージェントを含むすべての主要なエージェントフレームワークに対応しています。API、SDK、またはプロキシモードで統合 — 最小限のコード変更で済みます。"
                  ),
                },
                {
                  q: t(locale, "How long does onboarding take?", "オンボーディングにはどのくらいかかりますか？"),
                  a: t(
                    locale,
                    "A typical engagement starts with a 1-2 week security audit of your AI agents. After that, ASGUARD's defense layer can be deployed in a single day. We handle the integration and tuning so your team can focus on building.",
                    "一般的なエンゲージメントは、AIエージェントの1〜2週間のセキュリティ監査から始まります。その後、ASGUARDの防御レイヤーは1日でデプロイ可能です。統合とチューニングは私たちが担当するので、チームは開発に集中できます。"
                  ),
                },
                {
                  q: t(locale, "How do I get started?", "どのように始めればよいですか？"),
                  a: t(
                    locale,
                    "Contact our team to apply for the Design Partner Program. We'll discuss your AI agent architecture and schedule an initial security assessment — completely free of charge.",
                    "デザインパートナープログラムへの申し込みは、チームにお問い合わせください。AIエージェントのアーキテクチャについて話し合い、初回セキュリティ評価をスケジュールします — 完全無料です。"
                  ),
                },
              ].map((faq) => (
                <details
                  key={faq.q}
                  className="group relative rounded-xl border border-border bg-surface p-6 transition-all hover:border-gray-600"
                >
                  <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                  <summary className="flex cursor-pointer items-center justify-between text-[15px] font-semibold text-white">
                    {faq.q}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-gray-500 transition-transform group-open:rotate-180">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>
                  <p className="mt-4 text-[14px] leading-relaxed text-gray-400">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </FadeIn>

          {/* CTA */}
          <FadeIn delay={0.2}>
            <div className="mt-16 text-center">
              <p className="mb-6 text-[16px] text-gray-400">
                {t(locale, "Ready to secure your AI agents?", "AIエージェントのセキュリティ対策を始めませんか？")}
              </p>
              <a
                href="/contact"
                className="rounded-full bg-accent px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]"
              >
                {t(locale, "Apply for the Design Partner Program", "デザインパートナープログラムに申し込む")}
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </>
  );
}
