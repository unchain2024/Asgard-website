"use client";

import Navbar from "@/components/Navbar";
import Solutions from "@/components/Solutions";
import Problem from "@/components/Problem";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { useLocale, t } from "@/lib/i18n";

export default function SolutionsPage() {
  const { locale } = useLocale();

  const industries = [
    {
      title: t(locale, "Financial Services", "金融サービス"),
      description: t(
        locale,
        "Protect AI agents handling transactions, KYC data, and financial advisory. Meet regulatory requirements with built-in compliance logging.",
        "取引、KYCデータ、財務アドバイザリーを処理するAIエージェントを保護。組み込みのコンプライアンスログで規制要件を満たします。"
      ),
      threats: [
        t(locale, "Transaction manipulation via prompt injection", "プロンプトインジェクションによる取引操作"),
        t(locale, "Customer data exfiltration", "顧客データの漏洩"),
        t(locale, "Unauthorized financial decisions", "不正な金融判断"),
      ],
    },
    {
      title: t(locale, "Healthcare", "ヘルスケア"),
      description: t(
        locale,
        "Secure medical AI agents processing patient records, diagnostics, and treatment recommendations. HIPAA and APPI compliant.",
        "患者記録、診断、治療推奨を処理する医療AIエージェントを保護。HIPAAおよびAPPIに準拠。"
      ),
      threats: [
        t(locale, "Patient data exposure through agent responses", "エージェントの応答による患者データの露出"),
        t(locale, "Diagnostic manipulation", "診断操作"),
        t(locale, "Unauthorized access to medical records", "医療記録への不正アクセス"),
      ],
    },
    {
      title: t(locale, "Enterprise SaaS", "エンタープライズSaaS"),
      description: t(
        locale,
        "Defend AI copilots and automation agents embedded in enterprise software. Prevent IP leakage and maintain data boundaries across tenants.",
        "エンタープライズソフトウェアに組み込まれたAIコパイロットと自動化エージェントを防御。IP漏洩を防ぎ、テナント間のデータ境界を維持。"
      ),
      threats: [
        t(locale, "Cross-tenant data leakage", "テナント間データ漏洩"),
        t(locale, "Intellectual property extraction", "知的財産の抽出"),
        t(locale, "Agent behavior manipulation at scale", "大規模なエージェント行動操作"),
      ],
    },
  ];

  return (
    <>
      <Navbar />

      {/* Solutions hero */}
      <section className="relative pt-32 pb-16">
        <div className="absolute inset-0 glow-subtle opacity-60" />
        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
          <FadeIn>
            <div className="text-center">
              <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-[3.25rem]">
                {t(locale, "Security for every AI deployment", "あらゆるAIデプロイメントのセキュリティ")}
              </h1>
              <p className="mx-auto max-w-2xl text-[16px] leading-relaxed text-gray-400">
                {t(
                  locale,
                  "From customer-facing chatbots to internal copilots and multi-agent workflows — ASGUARD adapts to your threat landscape.",
                  "顧客対応チャットボットから社内コパイロット、マルチエージェントワークフローまで — ASGUARDはお客様の脅威環境に適応します。"
                )}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <Problem />
      <Solutions />

      {/* Industry-specific */}
      <section className="relative section-gap">
        <div className="absolute inset-0 glow-center" />
        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
          <FadeIn>
            <h2 className="mb-4 text-center text-3xl font-bold tracking-tight md:text-4xl">
              {t(locale, "Industry solutions", "業界別ソリューション")}
            </h2>
            <p className="mx-auto mb-14 max-w-2xl text-center text-[16px] leading-relaxed text-gray-400">
              {t(
                locale,
                "Tailored defense for regulated industries with specific compliance and security requirements.",
                "特定のコンプライアンスとセキュリティ要件を持つ規制産業向けのカスタマイズされた防御。"
              )}
            </p>
          </FadeIn>

          <div className="grid gap-6 lg:grid-cols-3">
            {industries.map((ind, i) => (
              <FadeIn key={ind.title} delay={i * 0.1}>
                <div className="relative h-full rounded-2xl border border-border bg-surface p-8 transition-all hover:border-gray-600">
                  <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                  <h3 className="mb-3 text-lg font-bold text-white">{ind.title}</h3>
                  <p className="mb-6 text-[14px] leading-relaxed text-gray-400">{ind.description}</p>
                  <p className="mb-3 text-[12px] font-semibold uppercase tracking-widest text-red-400">
                    {t(locale, "Key threats", "主な脅威")}
                  </p>
                  <ul className="space-y-2">
                    {ind.threats.map((threat) => (
                      <li key={threat} className="flex items-start gap-2 text-[13px] text-gray-400">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 shrink-0 text-red-400/60">
                          <path d="M12 9v2m0 4h.01M5.07 19H19a2 2 0 001.73-3l-7-12a2 2 0 00-3.46 0l-7 12A2 2 0 005.07 19z" />
                        </svg>
                        {threat}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3}>
            <div className="mt-14 text-center">
              <a
                href="/contact"
                className="rounded-full bg-accent px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]"
              >
                {t(locale, "Discuss your use case", "ユースケースを相談")}
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </>
  );
}
