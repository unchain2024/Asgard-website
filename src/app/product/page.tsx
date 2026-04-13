"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Capabilities from "@/components/Capabilities";
import Stats from "@/components/Stats";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { useLocale, t, type Locale } from "@/lib/i18n";

function LiveTerminal() {
  const [lines, setLines] = useState<{ text: string; type: string }[]>([]);
  const [phase, setPhase] = useState(0);

  const sequence = [
    { text: "$ asguard status", type: "cmd" },
    { text: "[ASGUARD] Monitoring active — all agents protected", type: "info" },
    { text: "[ALERT] Threat detected in incoming request", type: "warn" },
    { text: "  → Malicious instruction attempt blocked", type: "threat" },
    { text: "[OK] Agent protected — threat neutralized", type: "success" },
    { text: "[ALERT] Sensitive data detected in outbound response", type: "warn" },
    { text: "  → PII automatically redacted before delivery", type: "threat" },
    { text: "[OK] Response sanitized — data leak prevented", type: "success" },
    { text: "[STATUS] 2 threats stopped, 0 incidents, all agents secure", type: "success" },
  ];

  useEffect(() => {
    if (phase >= sequence.length) {
      const timer = setTimeout(() => {
        setLines([]);
        setPhase(0);
      }, 4000);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => {
      setLines((prev) => [...prev, sequence[phase]]);
      setPhase((p) => p + 1);
    }, phase === 0 ? 800 : 600);
    return () => clearTimeout(timer);
  }, [phase]);

  const colorMap: Record<string, string> = {
    cmd: "text-accent",
    info: "text-gray-400",
    warn: "text-yellow-400",
    threat: "text-red-400",
    success: "text-green-400",
  };

  return (
    <div className="relative rounded-2xl border border-border bg-black/80 p-6 font-mono text-[13px] leading-relaxed backdrop-blur-sm">
      <GlowingEffect spread={60} glow disabled={false} proximity={80} inactiveZone={0.01} borderWidth={2} />
      <div className="mb-4 flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-red-500/70" />
        <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
        <span className="h-3 w-3 rounded-full bg-green-500/70" />
        <span className="ml-3 text-[11px] text-gray-600">asguard — terminal</span>
      </div>
      <div className="min-h-[280px] space-y-1">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className={colorMap[line.type]}
          >
            {line.text}
          </motion.div>
        ))}
        {phase < sequence.length && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.6, repeat: Infinity }}
            className="inline-block h-4 w-2 bg-accent"
          />
        )}
      </div>
    </div>
  );
}

function DefensePipeline({ locale }: { locale: Locale }) {
  const [activeLayer, setActiveLayer] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActiveLayer((n) => (n + 1) % 4), 3000);
    return () => clearInterval(timer);
  }, []);

  const layers = [
    {
      name: t(locale, "Threat Detection", "脅威検出"),
      desc: t(locale, "Every input to your AI agent is automatically screened. Malicious content is identified and stopped before it can cause harm.", "AIエージェントへのすべての入力を自動スクリーニング。悪意のあるコンテンツを特定し、被害が発生する前に阻止します。"),
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
        </svg>
      ),
      stat: "99.7%",
      statLabel: t(locale, "accuracy", "精度"),
    },
    {
      name: t(locale, "Data Protection", "データ保護"),
      desc: t(locale, "Sensitive information stays where it belongs. Outbound data is checked to prevent leaks of PII, credentials, and proprietary data.", "機密情報を適切に保護。送信データをチェックし、個人情報、認証情報、機密データの漏洩を防止します。"),
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      stat: "100%",
      statLabel: t(locale, "coverage", "カバー率"),
    },
    {
      name: t(locale, "Policy Compliance", "ポリシー準拠"),
      desc: t(locale, "Your security policies are enforced consistently across every agent interaction, with full audit trails for compliance reporting.", "すべてのエージェントインタラクションでセキュリティポリシーを一貫して適用し、コンプライアンスレポート用の完全な監査証跡を提供します。"),
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 12l5 5L20 7" />
        </svg>
      ),
      stat: "0ms",
      statLabel: t(locale, "added delay", "追加遅延"),
    },
    {
      name: t(locale, "Always-On Defense", "常時防御"),
      desc: t(locale, "Continuous protection that adapts to emerging threats. Your agents stay secure around the clock with sub-50ms response times.", "新たな脅威に適応する継続的な保護。50ms以下の応答時間で、エージェントを24時間365日保護します。"),
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 12H3M3 12l6-6M3 12l6 6" />
        </svg>
      ),
      stat: "<50ms",
      statLabel: t(locale, "response time", "応答時間"),
    },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] items-center">
      {/* Left: layer selector */}
      <div className="space-y-3">
        {layers.map((layer, i) => (
          <motion.button
            key={layer.name}
            onClick={() => setActiveLayer(i)}
            className={`relative w-full text-left rounded-xl border p-5 transition-all duration-300 ${
              activeLayer === i
                ? "border-accent/40 bg-accent/5 shadow-[0_0_25px_rgba(124,58,237,0.08)]"
                : "border-border bg-surface hover:border-gray-600"
            }`}
            animate={{ x: activeLayer === i ? 8 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-4">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${
                activeLayer === i ? "bg-accent/20 text-accent" : "bg-gray-800 text-gray-500"
              }`}>
                {layer.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-gray-600">{String(i + 1).padStart(2, "0")}</span>
                  <h4 className={`text-[15px] font-semibold transition-colors ${activeLayer === i ? "text-white" : "text-gray-400"}`}>
                    {layer.name}
                  </h4>
                </div>
              </div>
              {activeLayer === i && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex shrink-0 items-center gap-1"
                >
                  <span className="text-[18px] font-bold text-accent">{layer.stat}</span>
                </motion.div>
              )}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Right: detail panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeLayer}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35 }}
          className="relative rounded-2xl border border-border bg-surface p-8 md:p-10"
        >
          <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />

          {/* Step indicator */}
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-[13px] font-bold text-accent">
              {activeLayer + 1}
            </div>
            <div className="flex items-center gap-1.5">
              {layers.map((_, i) => (
                <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === activeLayer ? "w-8 bg-accent" : "w-2 bg-gray-700"}`} />
              ))}
            </div>
          </div>

          <h3 className="mb-3 text-2xl font-bold text-white">{layers[activeLayer].name}</h3>
          <p className="mb-8 text-[15px] leading-relaxed text-gray-400">{layers[activeLayer].desc}</p>

          {/* Visual stat */}
          <div className="flex items-end gap-3 rounded-xl border border-accent/20 bg-accent/5 p-6">
            <span className="text-4xl font-bold tracking-tight text-accent">{layers[activeLayer].stat}</span>
            <span className="mb-1 text-[14px] text-gray-400">{layers[activeLayer].statLabel}</span>
          </div>

          {/* Pipeline progress bar */}
          <div className="mt-6 flex items-center gap-2">
            <span className="text-[11px] font-semibold text-red-400">{t(locale, "Unprotected", "未保護")}</span>
            <div className="flex-1 h-2 rounded-full bg-gray-800 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-red-500 via-accent to-green-500"
                initial={{ width: "0%" }}
                animate={{ width: `${((activeLayer + 1) / layers.length) * 100}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
            <span className="text-[11px] font-semibold text-green-400">{t(locale, "Protected", "保護済み")}</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function ProductPage() {
  const { locale } = useLocale();
  const threats = [
    {
      threat: t(locale, "Prompt Injection", "プロンプトインジェクション"),
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      ),
      without: t(
        locale,
        "Hidden instructions override your agent's system prompt. Attackers exfiltrate data, bypass safety rules, and execute arbitrary commands.",
        "隠し指示がエージェントのシステムプロンプトを上書き。攻撃者がデータを漏洩させ、安全ルールを迂回し、任意のコマンドを実行。"
      ),
      with: t(
        locale,
        "Attacks are detected and blocked in real-time. Only safe, validated inputs reach your agent — keeping your operations secure.",
        "攻撃をリアルタイムで検出・ブロック。安全で検証済みの入力のみがエージェントに到達し、業務を保護します。"
      ),
    },
    {
      threat: t(locale, "Data Exfiltration", "データ漏洩"),
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
        </svg>
      ),
      without: t(
        locale,
        "Agent responses leak API keys, customer PII, financial records, and internal documents to unauthorized parties.",
        "エージェントの応答がAPIキー、顧客個人情報、財務記録、内部文書を不正な第三者に漏洩。"
      ),
      with: t(
        locale,
        "Sensitive data is automatically blocked before leaving your system. Complete audit trail of every prevented incident.",
        "機密データをシステム外に出る前に自動ブロック。すべての防止インシデントの完全な監査証跡。"
      ),
    },
    {
      threat: t(locale, "Agent Hijacking", "エージェントハイジャック"),
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 9v2m0 4h.01M5.07 19H19a2 2 0 001.75-2.75L13.75 4a2 2 0 00-3.5 0L3.32 16.25A2 2 0 005.07 19z" />
        </svg>
      ),
      without: t(
        locale,
        "Compromised agents send emails, modify databases, call external APIs, and escalate privileges — undetected by traditional monitoring.",
        "侵害されたエージェントがメール送信、DB改変、外部API呼び出し、権限昇格を実行 — 従来の監視では検出不可。"
      ),
      with: t(
        locale,
        "Unauthorized actions are blocked instantly. Every incident is logged with full context for investigation and compliance.",
        "不正な操作を即座にブロック。すべてのインシデントを調査・コンプライアンス用の完全なコンテキストと共に記録。"
      ),
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 glow-blue-teal opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.08),transparent_60%)]" />
        <div className="relative mx-auto max-w-[1400px] px-9 lg:px-16">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-accent-light mb-6">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                {t(locale, "Platform", "プラットフォーム")}
              </div>
              <h1 className="mb-6 text-5xl font-bold tracking-tighter md:text-6xl lg:text-7xl leading-[1.05]">
                <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-violet-500/80">
                  ASGUARD
                </span>
              </h1>
              <p className="mb-8 text-4xl font-bold tracking-tight md:text-5xl lg:text-[3.5rem] leading-[1.1] text-white">
                {t(
                  locale,
                  "Security that thinks faster and smarter than your AI agents.",
                  "AIエージェントよりも速く、賢く考えるセキュリティ。"
                )}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="/contact"
                  className="rounded-full bg-accent px-8 py-3.5 text-center text-[15px] font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]"
                >
                  {t(locale, "Request Assessment", "セキュリティ評価を依頼")}
                </a>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <LiveTerminal />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section id="architecture" className="relative section-gap">
        <div className="relative mx-auto max-w-[1400px] px-9 lg:px-16">
          <FadeIn>
            <h2 className="mb-4 text-center text-3xl font-bold tracking-tight md:text-4xl">
              {t(locale, "Complete protection for your AI agents", "AIエージェントの完全な保護")}
            </h2>
            <p className="mx-auto mb-14 max-w-2xl text-center text-[16px] leading-relaxed text-gray-400">
              {t(
                locale,
                "ASGUARD keeps your AI agents secure — stopping threats, preventing data leaks, and enforcing your policies in real-time.",
                "ASGUARDがAIエージェントを保護 — 脅威を阻止し、データ漏洩を防ぎ、ポリシーをリアルタイムで適用します。"
              )}
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <DefensePipeline locale={locale} />
          </FadeIn>
        </div>
      </section>

      {/* Before & After — Interactive */}
      <section className="relative section-gap">
        <div className="absolute inset-0 glow-subtle" />
        <div className="relative mx-auto max-w-[1400px] px-9 lg:px-16">
          <FadeIn>
            <h2 className="mb-4 text-center text-3xl font-bold tracking-tight md:text-4xl">
              {t(locale, "Before & after ASGUARD", "ASGUARD導入前後")}
            </h2>
            <p className="mx-auto mb-14 max-w-2xl text-center text-[16px] leading-relaxed text-gray-400">
              {t(
                locale,
                "See how ASGUARD transforms your AI agent security posture.",
                "ASGUARDがAIエージェントのセキュリティ体制をどう変えるかをご覧ください。"
              )}
            </p>
          </FadeIn>

          <div className="space-y-6">
            {threats.map((item, i) => (
              <FadeIn key={item.threat} delay={i * 0.1}>
                <div className="relative rounded-2xl border border-border bg-surface overflow-hidden">
                  <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />

                  {/* Header */}
                  <div className="flex items-center gap-3 border-b border-border px-8 py-5">
                    <div className="text-accent">{item.icon}</div>
                    <h3 className="text-lg font-bold text-white">{item.threat}</h3>
                  </div>

                  {/* Split comparison */}
                  <div className="grid md:grid-cols-2">
                    {/* Without */}
                    <div className="relative p-8 bg-gradient-to-br from-red-500/[0.03] to-transparent">
                      <div className="mb-4 flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500/20">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-red-400">
                            <path d="M18 6L6 18M6 6l12 12" />
                          </svg>
                        </span>
                        <span className="text-[12px] font-semibold uppercase tracking-wider text-red-400">
                          {t(locale, "Without ASGUARD", "ASGUARDなし")}
                        </span>
                      </div>
                      <p className="text-[14px] leading-relaxed text-gray-400">{item.without}</p>
                    </div>

                    {/* Divider */}
                    <div className="relative">
                      {/* Vertical divider on desktop */}
                      <div className="absolute left-0 top-0 bottom-0 hidden md:flex items-center">
                        <div className="h-full w-px bg-border" />
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-accent/30 bg-surface">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                      {/* Horizontal divider on mobile */}
                      <div className="flex md:hidden items-center justify-center border-t border-border">
                        <div className="absolute flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-accent/30 bg-surface">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent rotate-90">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>

                      {/* With */}
                      <div className="p-8 bg-gradient-to-br from-green-500/[0.03] to-transparent">
                        <div className="mb-4 flex items-center gap-2">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500/20">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-green-400">
                              <path d="M5 12l5 5L20 7" />
                            </svg>
                          </span>
                          <span className="text-[12px] font-semibold uppercase tracking-wider text-green-400">
                            {t(locale, "With ASGUARD", "ASGUARDあり")}
                          </span>
                        </div>
                        <p className="text-[14px] leading-relaxed text-gray-400">{item.with}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <Capabilities />
      <Stats />
      <HowItWorks />
      <Footer />
    </>
  );
}
