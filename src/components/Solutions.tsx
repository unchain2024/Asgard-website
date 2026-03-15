"use client";

import { useLocale, t } from "@/lib/i18n";
import FadeIn from "./FadeIn";
import { GlowingEffect } from "./ui/glowing-effect";

export default function Solutions() {
  const { locale } = useLocale();

  const solutions = [
    {
      title: t(locale, "Customer-Facing AI Agents", "顧客対応AIエージェント"),
      description: t(
        locale,
        "Protect support and sales agents from prompt injection and data exfiltration. Ensure customer interactions remain safe, compliant, and on-brand.",
        "サポート・営業エージェントをプロンプトインジェクションやデータ漏洩から保護。顧客とのやり取りを安全、コンプライアンス準拠、ブランド一貫性を維持。"
      ),
      gradient: "from-purple-500/20 via-blue-500/10 to-transparent",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
      ),
    },
    {
      title: t(locale, "Internal Copilot Security", "社内コパイロットセキュリティ"),
      description: t(
        locale,
        "Secure AI copilots that access proprietary code, internal docs, and sensitive data. Prevent IP leakage and unauthorized data access.",
        "プロプライエタリコード、内部文書、機密データにアクセスするAIコパイロットを保護。IP漏洩と不正なデータアクセスを防止。"
      ),
      gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white">
          <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
        </svg>
      ),
    },
    {
      title: t(locale, "Agentic Workflow Protection", "エージェントワークフロー保護"),
      description: t(
        locale,
        "Defend multi-agent systems and autonomous workflows. Monitor agent chains, enforce policies, and contain anomalous behavior across complex pipelines.",
        "マルチエージェントシステムと自律ワークフローを防御。エージェントチェーンの監視、ポリシーの適用、複雑なパイプライン全体の異常行動の封じ込め。"
      ),
      gradient: "from-teal-500/20 via-green-500/10 to-transparent",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v4m0 12v4m-7.07-15.07l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
        </svg>
      ),
    },
  ];

  return (
    <section id="solutions" className="relative section-gap">
      <div className="absolute inset-0 glow-subtle" />
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <FadeIn>
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tight md:text-4xl lg:text-[2.75rem]">
            {t(locale, "Built for the threats AI agents actually face", "AIエージェントが実際に直面する脅威のために構築")}
          </h2>
          <p className="mx-auto mb-14 max-w-2xl text-center text-[16px] leading-relaxed text-gray-400">
            {t(
              locale,
              "Every deployment scenario has unique vulnerabilities. ASGUARD adapts its defense to match.",
              "すべてのデプロイメントシナリオに固有の脆弱性があります。ASGUARDはそれに合わせて防御を適応させます。"
            )}
          </p>
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-3">
          {solutions.map((sol, i) => (
            <FadeIn key={sol.title} delay={i * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-gray-600">
                <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                <div className={`h-48 bg-gradient-to-b ${sol.gradient} flex items-center justify-center`}>
                  <div className="rounded-2xl bg-white/5 p-5 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    {sol.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="mb-3 text-lg font-bold text-white">{sol.title}</h3>
                  <p className="mb-4 text-[14px] leading-relaxed text-gray-400">{sol.description}</p>
                  <a href="/contact" className="inline-flex items-center gap-1 text-[14px] font-semibold text-accent transition-colors hover:text-accent-light">
                    {t(locale, "Learn more", "詳しく見る")}
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
