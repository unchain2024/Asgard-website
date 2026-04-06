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

      {/* FAQ / Additional info */}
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
                  q: t(locale, "How long does an ASSESS engagement take?", "ASSESSの実施期間はどのくらいですか？"),
                  a: t(
                    locale,
                    "A typical ASSESS engagement takes 1-2 weeks, depending on the number of AI agents and complexity of your deployment. You'll receive a comprehensive vulnerability report with actionable remediation steps.",
                    "一般的なASSESSは、AIエージェントの数とデプロイメントの複雑さに応じて1〜2週間かかります。実行可能な改善ステップを含む包括的な脆弱性レポートを受け取ります。"
                  ),
                },
                {
                  q: t(locale, "Can I start with PROTECT directly?", "PROTECTから直接始められますか？"),
                  a: t(
                    locale,
                    "Yes. While we recommend starting with ASSESS to establish a baseline, you can deploy PROTECT directly if you have an urgent need for real-time defense. We'll conduct a baseline assessment as part of onboarding.",
                    "はい。ベースラインを確立するためにASSESSから始めることをお勧めしますが、リアルタイム防御が急務の場合はPROTECTを直接デプロイできます。オンボーディングの一環としてベースライン評価を実施します。"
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
                  q: t(locale, "How do I get started?", "どのように始めればよいですか？"),
                  a: t(
                    locale,
                    "Contact our team to schedule an initial consultation. We'll discuss your AI agent architecture and recommend the right engagement — starting with an ASSESS audit to establish your security baseline.",
                    "初回コンサルテーションのスケジュールについては、私たちのチームにお問い合わせください。AIエージェントのアーキテクチャについて話し合い、セキュリティベースラインを確立するためのASSESS監査から始める適切なエンゲージメントをご提案します。"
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
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href={`/${locale}/contact`}
                  className="rounded-full bg-accent px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]"
                >
                  {t(locale, "Request a Security Assessment", "セキュリティ評価を依頼")}
                </a>
                <a
                  href={`/${locale}/contact`}
                  className="rounded-full border border-gray-600 px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:border-gray-400"
                >
                  {t(locale, "Talk to Sales", "営業に問い合わせ")}
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </>
  );
}
