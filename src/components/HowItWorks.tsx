"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLocale, t } from "@/lib/i18n";
import { GlowingEffect } from "./ui/glowing-effect";
import FadeIn from "./FadeIn";

export default function HowItWorks() {
  const { locale } = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const steps = [
    {
      phase: "01",
      name: "ASSESS",
      title: t(locale, "Understand your risk", "リスクを把握"),
      description: t(
        locale,
        "We red-team your AI agents to uncover prompt injection vulnerabilities, data exfiltration risks, and behavioral weaknesses. You get a full vulnerability report with prioritized remediation steps.",
        "AIエージェントのレッドチームテストを実施し、プロンプトインジェクションの脆弱性、データ漏洩リスク、行動上の弱点を発見します。優先順位付けされた改善ステップを含む完全な脆弱性レポートを提供します。"
      ),
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
      ),
    },
    {
      phase: "02",
      name: "PROTECT",
      title: t(locale, "Deploy real-time defense", "リアルタイム防御をデプロイ"),
      description: t(
        locale,
        "ASGUARD sits between your agents and external inputs — filtering adversarial content, detecting anomalous behavior, and enforcing security policies. Always on, sub-50ms latency.",
        "ASGUARDはエージェントと外部入力の間に位置し、敵対的コンテンツのフィルタリング、異常行動の検出、セキュリティポリシーの適用を行います。常時稼働、50ms以下のレイテンシ。"
      ),
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
    },
    {
      phase: "03",
      name: "SCALE",
      title: t(locale, "Grow with confidence", "自信を持って拡大"),
      description: t(
        locale,
        "As your AI agent deployments expand, ASGUARD scales with you — custom policies, dedicated support, compliance packaging, and enterprise SLAs for regulated industries.",
        "AIエージェントのデプロイメントが拡大しても、ASGUARDがスケールします — カスタムポリシー、専任サポート、コンプライアンスパッケージング、規制産業向けのエンタープライズSLA。"
      ),
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
          <path d="M18 20V10M12 20V4M6 20v-6" />
        </svg>
      ),
    },
  ];

  // Progress vine
  const vineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="relative">
      {/* Sticky center — stays in place while steps scroll through */}
      <div className="sticky top-0 z-10 flex min-h-screen items-center justify-center overflow-hidden">
        <div className="absolute inset-0 glow-center" />

        {/* Progress dots — centered below content area */}
        <div className="pointer-events-none absolute bottom-12 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-2">
            {steps.map((_, i) => {
              const segStart = i / steps.length;
              const segEnd = (i + 0.5) / steps.length;
              return (
                <ProgressDot key={i} progress={scrollYProgress} start={segStart} end={segEnd} />
              );
            })}
          </div>
        </div>
      </div>

      {/* Scrollable steps — each is 100vh, overlaid on sticky */}
      <div className="relative -mt-[100vh]">
        {steps.map((step, i) => (
          <StepPanel key={step.name} step={step} index={i} locale={locale} />
        ))}
      </div>

      {/* CTA */}
      <div className="relative z-10 bg-black pb-32 pt-16">
        <FadeIn>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="/contact"
              className="rounded-full bg-accent px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]"
            >
              {t(locale, "Start with a free assessment", "無料評価から始める")}
            </a>
            <a
              href="/pricing"
              className="rounded-full border border-gray-600 px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:border-gray-400"
            >
              {t(locale, "View pricing plans", "料金プランを見る")}
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* Progress dot that fills based on scroll */
function ProgressDot({
  progress,
  start,
  end,
}: {
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  const width = useTransform(progress, [start, end], [8, 32]);

  return (
    <motion.div
      className="h-2 rounded-full bg-accent"
      style={{ opacity, width }}
    />
  );
}

function StepPanel({
  step,
  index,
  locale,
}: {
  step: { phase: string; name: string; title: string; description: string; icon: React.ReactNode };
  index: number;
  locale: "en" | "ja";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Fade in from below, then fade out upward
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75], [60, 0, 0, -60]);

  return (
    <div ref={ref} className="flex min-h-screen items-center justify-center px-6 lg:px-10">
      <motion.div
        style={{ opacity, y }}
        className="mx-auto w-full max-w-2xl text-center"
      >
        {/* Card */}
        <div className="relative rounded-2xl border border-border bg-surface p-8 md:p-10">
          <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />

          {/* Icon + phase */}
          <div className="mb-6 flex flex-col items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 shadow-[0_0_20px_rgba(124,58,237,0.15)]">
              {step.icon}
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-accent/70">
              {t(locale, "Step", "ステップ")} {step.phase} — {step.name}
            </p>
          </div>

          {/* Title */}
          <h3 className="mb-4 text-2xl font-bold tracking-tight text-white md:text-3xl">
            {step.title}
          </h3>

          {/* Description */}
          <p className="text-[15px] leading-relaxed text-gray-400">
            {step.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
