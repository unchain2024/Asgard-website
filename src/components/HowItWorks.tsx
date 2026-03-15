"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useLocale, t } from "@/lib/i18n";

export default function HowItWorks() {
  const { locale } = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: "01",
      title: t(locale, "Assess", "評価"),
      summary: t(locale, "Uncover vulnerabilities", "脆弱性を発見"),
      content: t(
        locale,
        "We red-team your AI agents to uncover prompt injection vulnerabilities, data exfiltration risks, and behavioral weaknesses. You get a full vulnerability report with prioritized remediation steps.",
        "AIエージェントのレッドチームテストを実施し、プロンプトインジェクションの脆弱性、データ漏洩リスク、行動上の弱点を発見します。優先順位付けされた改善ステップを含む完全な脆弱性レポートを提供します。"
      ),
      metrics: [
        { label: t(locale, "Attack vectors tested", "テスト攻撃ベクター"), value: "2,400+" },
        { label: t(locale, "Avg. vulnerabilities found", "平均発見脆弱性数"), value: "18" },
        { label: t(locale, "Report delivery", "レポート納品"), value: t(locale, "48 hrs", "48時間") },
      ],
    },
    {
      num: "02",
      title: t(locale, "Protect", "保護"),
      summary: t(locale, "Real-time defense layer", "リアルタイム防御レイヤー"),
      content: t(
        locale,
        "ASGUARD sits between your agents and external inputs — filtering adversarial content, detecting anomalous behavior, and enforcing security policies. Always on, sub-50ms latency.",
        "ASGUARDはエージェントと外部入力の間に位置し、敵対的コンテンツのフィルタリング、異常行動の検出、セキュリティポリシーの適用を行います。常時稼働、50ms以下のレイテンシ。"
      ),
      metrics: [
        { label: t(locale, "Latency", "レイテンシ"), value: "<50ms" },
        { label: t(locale, "Uptime SLA", "稼働率SLA"), value: "99.99%" },
        { label: t(locale, "Threats blocked", "ブロック脅威"), value: "1.2M+" },
      ],
    },
    {
      num: "03",
      title: t(locale, "Scale", "拡大"),
      summary: t(locale, "Enterprise-grade expansion", "エンタープライズ拡張"),
      content: t(
        locale,
        "As your AI agent deployments expand, ASGUARD scales with you — custom policies, dedicated support, compliance packaging, and enterprise SLAs for regulated industries.",
        "AIエージェントのデプロイメントが拡大しても、ASGUARDがスケールします — カスタムポリシー、専任サポート、コンプライアンスパッケージング、規制産業向けのエンタープライズSLA。"
      ),
      metrics: [
        { label: t(locale, "Agents supported", "対応エージェント数"), value: t(locale, "Unlimited", "無制限") },
        { label: t(locale, "Custom policies", "カスタムポリシー"), value: "∞" },
        { label: t(locale, "Compliance", "コンプライアンス"), value: "SOC 2, ISO" },
      ],
    },
  ];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const step = Math.round(v * (steps.length - 1));
    setActiveStep(Math.min(step, steps.length - 1));
  });

  return (
    <section
      id="how-it-works"
      ref={containerRef}
      style={{ height: `${steps.length * 100}vh` }}
      className="relative"
    >
      <div className="sticky top-0 h-screen flex items-center">
        <div className="mx-auto max-w-[1400px] w-full px-12 lg:px-24">
          {/* Section label */}
          <p className="text-[13px] font-medium uppercase tracking-[0.25em] text-accent mb-3">
            {t(locale, "How it works", "仕組み")}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-white">
            {t(locale, "Three steps to secure your AI agents", "AIエージェントを保護する3つのステップ")}
          </h2>

          <div className="grid md:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16 items-start">
            {/* Left — step selector */}
            <div className="space-y-1">
              {steps.map((step, i) => {
                const isActive = activeStep === i;
                return (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className={`w-full text-left px-5 py-4 rounded-xl transition-all duration-300 ${
                      isActive
                        ? "bg-white/[0.04]"
                        : "hover:bg-white/[0.02]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`text-[13px] font-mono tabular-nums transition-colors duration-300 ${
                          isActive ? "text-accent" : "text-gray-600"
                        }`}
                      >
                        {step.num}
                      </span>
                      <div className="flex-1 min-w-0">
                        <h3
                          className={`text-[17px] font-semibold transition-colors duration-300 ${
                            isActive ? "text-white" : "text-gray-500"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p
                          className={`text-[13px] mt-0.5 transition-colors duration-300 ${
                            isActive ? "text-gray-400" : "text-gray-600"
                          }`}
                        >
                          {step.summary}
                        </p>
                      </div>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className={`shrink-0 transition-all duration-300 ${
                          isActive ? "text-accent opacity-100" : "text-gray-700 opacity-0"
                        }`}
                      >
                        <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </button>
                );
              })}

              {/* Progress bar */}
              <div className="mt-6 mx-5">
                <div className="h-[2px] w-full bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-accent rounded-full"
                    animate={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  />
                </div>
              </div>
            </div>

            {/* Right — detail panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 md:p-10"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <p className="text-[15px] md:text-base text-gray-400 leading-relaxed mb-8">
                  {steps[activeStep].content}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  {steps[activeStep].metrics.map((m, j) => (
                    <div key={j} className="text-center">
                      <p className="text-xl md:text-2xl font-bold text-white mb-1">
                        {m.value}
                      </p>
                      <p className="text-[11px] uppercase tracking-wider text-gray-500">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
