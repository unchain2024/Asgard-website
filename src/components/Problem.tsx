"use client";

import { useLocale, t } from "@/lib/i18n";
import FadeIn from "./FadeIn";
import { ArrowRight } from "lucide-react";

export default function Problem() {
  const { locale } = useLocale();

  const threats = [
    {
      slug: "prompt-injection",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" strokeWidth="1.5">
          <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="url(#grad1)" />
          <defs>
            <linearGradient id="grad1" x1="4" y1="3" x2="20" y2="21">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
        </svg>
      ),
      title: t(locale, "Prompt Injection", "プロンプトインジェクション"),
      description: t(
        locale,
        "Malicious instructions hidden in user inputs that hijack your AI agent's behavior and bypass safety guardrails.",
        "ユーザー入力に隠された悪意のある指示がAIエージェントの動作を乗っ取り、安全ガードレールを回避します。"
      ),
      stat: "78%",
      statLabel: t(locale, "of LLM attacks", "のLLM攻撃"),
    },
    {
      slug: "data-exfiltration",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" strokeWidth="1.5">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="url(#grad2)" />
          <defs>
            <linearGradient id="grad2" x1="3" y1="3" x2="21" y2="21">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
        </svg>
      ),
      title: t(locale, "Data Exfiltration", "データ漏洩"),
      description: t(
        locale,
        "Adversarial prompts that trick agents into leaking sensitive data, API keys, system prompts, and private user information.",
        "敵対的プロンプトがエージェントを騙し、機密データ、APIキー、システムプロンプト、個人情報を漏洩させます。"
      ),
      stat: "$4.5M",
      statLabel: t(locale, "avg. breach cost", "平均被害額"),
    },
    {
      slug: "agent-hijacking",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" stroke="url(#grad3)" />
          <path d="M12 8v4l3 3" stroke="url(#grad3)" />
          <defs>
            <linearGradient id="grad3" x1="2" y1="2" x2="22" y2="22">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
        </svg>
      ),
      title: t(locale, "Agent Hijacking", "エージェントハイジャック"),
      description: t(
        locale,
        "Attackers gain full control of autonomous agents — executing unauthorized actions, manipulating workflows, and escalating privileges.",
        "攻撃者が自律エージェントの完全な制御を奪い、不正な操作を実行し、ワークフローを操作し、権限を昇格させます。"
      ),
      stat: "3x",
      statLabel: t(locale, "YoY increase", "前年比増加"),
    },
  ];

  return (
    <section id="problem" className="relative section-gap overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.04] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-12 lg:px-24">
        <FadeIn>
          <div className="mx-auto mb-6 text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-red-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
              </span>
              {t(locale, "Critical threat vectors", "重大な脅威ベクトル")}
            </div>
            <h2 className="mb-4 whitespace-nowrap text-3xl font-bold tracking-tight md:text-4xl lg:text-[2.75rem] lg:leading-tight">
              {t(
                locale,
                "AI agents are your biggest attack surface",
                "AIエージェントは最大の攻撃対象"
              )}
            </h2>
            <p className="text-[15px] leading-relaxed text-gray-400">
              {t(
                locale,
                "Every AI agent you deploy is an entry point. These are the threats keeping security teams up at night.",
                "デプロイするすべてのAIエージェントが侵入口になります。これらはセキュリティチームを悩ませる脅威です。"
              )}
            </p>
          </div>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {threats.map((threat, i) => (
            <FadeIn key={threat.slug} delay={i * 0.1}>
              <a
                href={`/blog/${threat.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-500 hover:border-accent/30 hover:shadow-[0_0_40px_rgba(124,58,237,0.1)]"
              >
                {/* Top accent line */}
                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="flex flex-1 flex-col p-7">
                  {/* Icon + stat row */}
                  <div className="mb-6 flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/[0.07] ring-1 ring-accent/10 transition-all duration-300 group-hover:bg-accent/[0.12] group-hover:ring-accent/25 group-hover:shadow-[0_0_20px_rgba(124,58,237,0.15)]">
                      {threat.icon}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold tracking-tight text-white">
                        {threat.stat}
                      </div>
                      <div className="text-[11px] font-medium text-gray-500">
                        {threat.statLabel}
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="mb-3 text-lg font-semibold text-white">
                    {threat.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-6 flex-1 text-[13px] leading-relaxed text-gray-400">
                    {threat.description}
                  </p>

                  {/* Read more link */}
                  <div className="flex items-center gap-1.5 text-[13px] font-medium text-accent-light transition-colors group-hover:text-white">
                    {t(locale, "Read threat brief", "脅威レポートを読む")}
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>

                {/* Bottom gradient glow on hover */}
                <div className="absolute -bottom-10 left-1/2 h-20 w-3/4 -translate-x-1/2 rounded-full bg-accent/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
