"use client";

import Navbar from "@/components/Navbar";
import Capabilities from "@/components/Capabilities";
import Stats from "@/components/Stats";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { useLocale, t } from "@/lib/i18n";

export default function ProductPage() {
  const { locale } = useLocale();

  return (
    <>
      <Navbar />

      {/* Product hero */}
      <section className="relative pt-32 pb-16">
        <div className="absolute inset-0 glow-blue-teal opacity-50" />
        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
          <FadeIn>
            <div className="text-center">
              <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-[3.25rem]">
                {t(locale, "The ASGUARD platform", "ASGUARDプラットフォーム")}
              </h1>
              <p className="mx-auto max-w-2xl text-[16px] leading-relaxed text-gray-400">
                {t(
                  locale,
                  "A real-time defense layer that sits between your AI agents and external inputs — intercepting, analyzing, and neutralizing threats before they reach your models.",
                  "AIエージェントと外部入力の間に位置するリアルタイム防御レイヤー — 脅威がモデルに到達する前に傍受、分析、無効化します。"
                )}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Architecture diagram */}
      <section className="relative pb-16">
        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
          <FadeIn delay={0.1}>
            <div className="relative rounded-2xl border border-border bg-surface p-8 md:p-12">
              <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
              <div className="flex flex-col items-center gap-4 md:flex-row md:gap-0">
                <div className="flex-1 text-center">
                  <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-red-400">
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 3a4 4 0 100 8 4 4 0 000-8z" />
                    </svg>
                  </div>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-gray-500">
                    {t(locale, "User / External Input", "ユーザー / 外部入力")}
                  </p>
                  <p className="mt-1 text-[11px] text-gray-600">{t(locale, "Potentially adversarial", "潜在的に敵対的")}</p>
                </div>
                <div className="hidden h-px w-12 bg-gradient-to-r from-red-500/50 to-accent/50 md:block" />
                <div className="block h-8 w-px bg-gradient-to-b from-red-500/50 to-accent/50 md:hidden" />
                <div className="flex-1 text-center">
                  <div className="mx-auto mb-2 flex h-20 w-20 items-center justify-center rounded-xl border-2 border-accent/40 bg-accent/10 shadow-[0_0_20px_rgba(124,58,237,0.2)]">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-accent">
                      <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" stroke="currentColor" strokeWidth="1.5" />
                      <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.4" />
                      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                    </svg>
                  </div>
                  <p className="text-[14px] font-bold tracking-wider text-accent">ASGUARD</p>
                  <p className="mt-1 text-[11px] text-gray-600">{t(locale, "Analyze · Detect · Neutralize", "分析 · 検出 · 無効化")}</p>
                </div>
                <div className="hidden h-px w-12 bg-gradient-to-r from-accent/50 to-green-500/50 md:block" />
                <div className="block h-8 w-px bg-gradient-to-b from-accent/50 to-green-500/50 md:hidden" />
                <div className="flex-1 text-center">
                  <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-lg border border-green-500/30 bg-green-500/10">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-green-400">
                      <rect x="4" y="4" width="16" height="16" rx="2" />
                      <path d="M9 9h6v6H9z" />
                    </svg>
                  </div>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-gray-500">
                    {t(locale, "Your AI Agent", "AIエージェント")}
                  </p>
                  <p className="mt-1 text-[11px] text-gray-600">{t(locale, "Protected & monitored", "保護 & 監視")}</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <Capabilities />
      <Stats />
      <HowItWorks />
      <Footer />
    </>
  );
}
