"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import { useLocale, t } from "@/lib/i18n";
import { AnimatePresence } from "framer-motion";

export default function HowItWorks() {
  const { locale } = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const features = [
    {
      step: t(locale, "Step 01", "ステップ 01"),
      title: t(locale, "Assess", "評価"),
      content: t(
        locale,
        "We red-team your AI agents to uncover prompt injection vulnerabilities, data exfiltration risks, and behavioral weaknesses. You get a full vulnerability report with prioritized remediation steps.",
        "AIエージェントのレッドチームテストを実施し、プロンプトインジェクションの脆弱性、データ漏洩リスク、行動上の弱点を発見します。優先順位付けされた改善ステップを含む完全な脆弱性レポートを提供します。"
      ),
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&h=500&fit=crop",
    },
    {
      step: t(locale, "Step 02", "ステップ 02"),
      title: t(locale, "Protect", "保護"),
      content: t(
        locale,
        "ASGUARD sits between your agents and external inputs — filtering adversarial content, detecting anomalous behavior, and enforcing security policies. Always on, sub-50ms latency.",
        "ASGUARDはエージェントと外部入力の間に位置し、敵対的コンテンツのフィルタリング、異常行動の検出、セキュリティポリシーの適用を行います。常時稼働、50ms以下のレイテンシ。"
      ),
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=1000&h=500&fit=crop",
    },
    {
      step: t(locale, "Step 03", "ステップ 03"),
      title: t(locale, "Scale", "拡大"),
      content: t(
        locale,
        "As your AI agent deployments expand, ASGUARD scales with you — custom policies, dedicated support, compliance packaging, and enterprise SLAs for regulated industries.",
        "AIエージェントのデプロイメントが拡大しても、ASGUARDがスケールします — カスタムポリシー、専任サポート、コンプライアンスパッケージング、規制産業向けのエンタープライズSLA。"
      ),
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&h=500&fit=crop",
    },
  ];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const step = Math.round(v * (features.length - 1));
    setActiveStep(Math.min(step, features.length - 1));
  });

  return (
    <section
      id="how-it-works"
      ref={containerRef}
      style={{ height: `${features.length * 100}vh` }}
      className="relative"
    >
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="relative mx-auto max-w-[1400px] w-full px-12 lg:px-24">
          <div className="p-8 md:p-12">
            <div className="max-w-7xl mx-auto w-full">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-10 text-center">
                {t(locale, "How ASGUARD works", "ASGUARDの仕組み")}
              </h2>

              <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div className="order-2 md:order-1 space-y-2">
                  {features.map((feature, index) => {
                    const isActive = activeStep === index;
                    return (
                      <motion.div
                        key={index}
                        className={`relative pl-6 border-l-2 transition-colors duration-300 cursor-pointer ${
                          isActive
                            ? "border-accent"
                            : "border-gray-700 hover:border-gray-500"
                        }`}
                        animate={{
                          opacity: isActive ? 1 : 0.5,
                        }}
                        transition={{ duration: 0.4 }}
                        onClick={() => setActiveStep(index)}
                      >
                        <h3
                          className={`text-lg md:text-xl font-medium transition-colors duration-300 ${
                            isActive ? "text-white" : "text-gray-400"
                          }`}
                        >
                          {feature.title}
                        </h3>
                        <AnimatePresence>
                          {isActive && (
                            <motion.p
                              className="text-sm md:text-base text-gray-400 mt-2 leading-relaxed"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                            >
                              {feature.content}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="order-1 md:order-2 relative h-[220px] md:h-[300px] lg:h-[380px] overflow-hidden rounded-2xl">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep}
                      className="absolute inset-0 rounded-2xl overflow-hidden"
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                      <Image
                        src={features[activeStep].image}
                        alt={features[activeStep].step}
                        className="w-full h-full object-cover"
                        width={1000}
                        height={500}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
