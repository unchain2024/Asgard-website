"use client";

import { useLocale, t } from "@/lib/i18n";
import FadeIn from "./FadeIn";
import { GlowingEffect } from "./ui/glowing-effect";

export default function Pricing() {
  const { locale } = useLocale();

  const tiers = [
    {
      phase: "01",
      name: "ASSESS",
      tagline: t(locale, "Know your vulnerabilities", "脆弱性を把握する"),
      description: t(
        locale,
        "One-time red-team security audit of your AI agent deployments. Comprehensive vulnerability report with risk scoring and remediation roadmap.",
        "AIエージェントデプロイメントの一回限りのレッドチームセキュリティ監査。リスクスコアリングと改善ロードマップ付きの包括的な脆弱性レポート。"
      ),
      features: [
        t(locale, "Full agent vulnerability scan", "完全なエージェント脆弱性スキャン"),
        t(locale, "Red-team prompt injection testing", "レッドチームプロンプトインジェクションテスト"),
        t(locale, "Risk scoring & prioritization", "リスクスコアリングと優先順位付け"),
        t(locale, "Detailed remediation report", "詳細な改善レポート"),
        t(locale, "Executive summary", "エグゼクティブサマリー"),
      ],
      cta: t(locale, "Start with ASSESS", "ASSESSから始める"),
      highlight: true,
      showCta: true,
    },
    {
      phase: "02",
      name: "PROTECT",
      tagline: t(locale, "Active defense, always on", "常時アクティブ防御"),
      description: t(
        locale,
        "Continuous real-time protection. Automated defense layer, monitoring dashboard, and ongoing threat intelligence updates.",
        "継続的なリアルタイム保護。自動防御レイヤー、監視ダッシュボード、継続的な脅威インテリジェンスの更新。"
      ),
      features: [
        t(locale, "Everything in ASSESS", "ASSESSのすべて"),
        t(locale, "Real-time injection defense", "リアルタイムインジェクション防御"),
        t(locale, "Adversarial input filtering", "敵対的入力フィルタリング"),
        t(locale, "Monitoring dashboard", "監視ダッシュボード"),
        t(locale, "Behavior anomaly detection", "行動異常検出"),
        t(locale, "Automated incident response", "自動インシデント対応"),
        t(locale, "API & SDK access", "API & SDKアクセス"),
      ],
      cta: t(locale, "Contact Sales", "営業に問い合わせ"),
      highlight: false,
      showCta: true,
    },
    {
      phase: "03",
      name: "ENTERPRISE",
      tagline: t(locale, "Custom-built. Fully managed.", "カスタム構築。フルマネージド。"),
      description: t(
        locale,
        "Custom deployment with dedicated support, SLA guarantees, compliance packaging, and on-premise options for regulated industries.",
        "専任サポート、SLA保証、コンプライアンスパッケージング、規制産業向けオンプレミスオプション付きのカスタムデプロイメント。"
      ),
      features: [
        t(locale, "Everything in PROTECT", "PROTECTのすべて"),
        t(locale, "Custom deployment architecture", "カスタムデプロイアーキテクチャ"),
        t(locale, "Dedicated security engineer", "専任セキュリティエンジニア"),
        t(locale, "SLA with response guarantees", "応答保証付きSLA"),
        t(locale, "Compliance (ISO, APPI, ISMAP)", "コンプライアンス (ISO, APPI, ISMAP)"),
        t(locale, "On-premise / VPC option", "オンプレミス / VPCオプション"),
        t(locale, "Custom policy engine", "カスタムポリシーエンジン"),
        t(locale, "Quarterly security reviews", "四半期セキュリティレビュー"),
      ],
      cta: t(locale, "Contact Sales", "営業に問い合わせ"),
      highlight: false,
      showCta: true,
    },
  ];

  return (
    <section id="pricing" className="relative section-gap">
      <div className="absolute inset-0 glow-center" />
      <div className="relative mx-auto max-w-[1400px] px-9 lg:px-16">
        <FadeIn>
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tight md:text-4xl lg:text-[2.75rem]">
            {t(locale, "Start with visibility. Scale to full protection.", "可視化から始めて、完全な保護へスケール。")}
          </h2>
          <p className="mx-auto mb-14 max-w-2xl text-center text-[16px] leading-relaxed text-gray-400">
            {t(
              locale,
              "A clear path from assessment to continuous defense. Start anywhere, expand as your AI agent deployments grow.",
              "評価から継続的な防御への明確な道筋。どこからでも始めて、AIエージェントのデプロイメントの成長に合わせて拡張。"
            )}
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mb-10 hidden items-center justify-center md:flex">
            <div className="flex items-center gap-0">
              <div className="h-2 w-2 rounded-full bg-gray-600" />
              <div className="h-px w-24 bg-gradient-to-r from-gray-600 to-accent/50 lg:w-40" />
              <div className="h-2.5 w-2.5 rounded-full bg-accent" />
              <div className="h-px w-24 bg-gradient-to-r from-accent/50 to-gray-600 lg:w-40" />
              <div className="h-2 w-2 rounded-full bg-gray-600" />
            </div>
          </div>
        </FadeIn>

        <div className="grid gap-6 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <FadeIn key={tier.name} delay={i * 0.1}>
              <div className={`relative h-full flex flex-col rounded-2xl border p-8 transition-all duration-300 ${
                tier.highlight
                  ? "border-accent/40 bg-accent/5 shadow-[0_0_40px_rgba(124,58,237,0.1)]"
                  : "border-border bg-surface hover:border-gray-600"
              }`}>
                <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                {tier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    {t(locale, "Recommended", "おすすめ")}
                  </div>
                )}
                <p className="mb-1 text-[12px] font-semibold tracking-widest text-gray-500 uppercase">Phase {tier.phase}</p>
                <h3 className="mb-1 text-2xl font-bold text-white">{tier.name}</h3>
                <p className={`mb-4 text-[14px] font-medium ${tier.highlight ? "text-accent" : "text-gray-400"}`}>{tier.tagline}</p>
                <p className="mb-6 text-[14px] leading-relaxed text-gray-400">{tier.description}</p>
                {tier.features.length > 0 && (
                  <ul className="mb-8 space-y-2.5">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[14px] text-gray-300">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={`mt-0.5 shrink-0 ${tier.highlight ? "text-accent" : "text-gray-500"}`}>
                          <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
                {tier.showCta && (
                  <a href={`/${locale}/contact`} className={`mt-auto block w-full rounded-full py-3 text-center text-[14px] font-semibold transition-all ${
                    tier.highlight
                      ? "bg-accent text-white hover:bg-accent-hover"
                      : "border border-gray-600 text-white hover:border-accent hover:text-accent"
                  }`}>{tier.cta}</a>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
