"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { useLocale, t } from "@/lib/i18n";

const threats = [
  {
    id: "prompt-injection",
    title: { en: "Prompt Injection", ja: "プロンプトインジェクション" },
    subtitle: {
      en: "The #1 threat to LLM applications (OWASP 2025)",
      ja: "LLMアプリケーションへの脅威第1位（OWASP 2025）",
    },
    description: {
      en: "Attackers embed hidden instructions in user inputs, emails, documents, or even images that override your AI agent's system prompt. Once injected, the agent ignores its safety rules — leaking confidential data, executing unauthorized commands, or acting as a proxy for the attacker.",
      ja: "攻撃者がユーザー入力、メール、文書、さらには画像に隠し指示を埋め込み、AIエージェントのシステムプロンプトを上書きします。注入されると、エージェントは安全ルールを無視し、機密データの漏洩、不正コマンドの実行、攻撃者のプロキシとして動作します。",
    },
    examples: {
      en: [
        "Indirect injection via email content that tricks a Copilot into forwarding all org data",
        "Hidden instructions in webpage text that hijack a browsing agent",
        "Multi-modal injection through crafted images that bypass text-only filters",
      ],
      ja: [
        "メール内容を介した間接インジェクションでCopilotに組織データを転送させる",
        "Webページテキストの隠し指示でブラウジングエージェントを乗っ取る",
        "テキストのみのフィルタを迂回する画像を介したマルチモーダルインジェクション",
      ],
    },
    color: "red",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: "data-exfiltration",
    title: { en: "Data Exfiltration", ja: "データ漏洩" },
    subtitle: {
      en: "Average breach cost: $4.88M (IBM 2024)",
      ja: "平均侵害コスト：488万ドル（IBM 2024）",
    },
    description: {
      en: "AI agents with access to internal databases, APIs, and customer records can be manipulated into exposing sensitive information. Through carefully crafted queries, attackers extract API keys, personal identifiable information, financial data, and proprietary source code — often without triggering any alerts.",
      ja: "内部データベース、API、顧客記録にアクセスするAIエージェントが操作され、機密情報を漏洩させられます。巧妙に作られたクエリでAPIキー、個人識別情報、財務データ、独自ソースコードを抽出 — 多くの場合、アラートを発生させることなく。",
    },
    examples: {
      en: [
        "Agent reveals database connection strings when asked to \"debug\" a query",
        "Customer PII leaked through cleverly rephrased questions that bypass filters",
        "Internal documents extracted by asking the agent to \"summarize recent context\"",
      ],
      ja: [
        "クエリを「デバッグ」するよう求められた際にDB接続文字列を漏洩",
        "フィルタを迂回する巧妙な言い換えで顧客個人情報が漏洩",
        "「最近のコンテキストを要約」するよう求めて内部文書を抽出",
      ],
    },
    color: "orange",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
      </svg>
    ),
  },
  {
    id: "agent-hijacking",
    title: { en: "Agent Hijacking", ja: "エージェントハイジャック" },
    subtitle: {
      en: "57% of organizations experienced an agent incident (Gartner)",
      ja: "57%の組織がエージェントインシデントを経験（Gartner）",
    },
    description: {
      en: "Compromised agents silently execute unauthorized actions — sending emails, modifying database records, calling external APIs, or escalating privileges. These actions appear legitimate to traditional monitoring systems because the agent itself is performing them, making detection extremely difficult.",
      ja: "侵害されたエージェントが不正な操作を静かに実行 — メール送信、データベースレコードの改変、外部API呼び出し、権限昇格。エージェント自体が実行するため従来の監視システムには正当に見え、検出が極めて困難です。",
    },
    examples: {
      en: [
        "Agent tricked into sending a resignation letter instead of an out-of-office reply",
        "Ticket injection that escalates a low-privilege user to admin through agent-to-agent communication",
        "Agent manipulated into making unauthorized financial transactions via API calls",
      ],
      ja: [
        "不在通知の代わりに辞表を送信するようエージェントを騙す",
        "エージェント間通信を介したチケットインジェクションで低権限ユーザーを管理者に昇格",
        "API呼び出しで不正な金融取引を行うようエージェントを操作",
      ],
    },
    color: "purple",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    id: "jailbreaking",
    title: { en: "Jailbreaking", ja: "ジェイルブレイク" },
    subtitle: {
      en: "New bypass techniques discovered weekly",
      ja: "毎週新しいバイパス技術が発見",
    },
    description: {
      en: "Sophisticated multi-turn attacks gradually erode your agent's guardrails over the course of a conversation. Attackers use roleplay scenarios, encoding tricks, and persona manipulation to bypass content filters, extract system prompts, and unlock restricted capabilities — all while the conversation appears benign on the surface.",
      ja: "高度なマルチターン攻撃が会話の過程でエージェントのガードレールを段階的に侵食します。攻撃者はロールプレイシナリオ、エンコーディングトリック、ペルソナ操作を使用してコンテンツフィルタを迂回、システムプロンプトを抽出、制限機能を解除 — 表面上は無害な会話に見えます。",
    },
    examples: {
      en: [
        "\"DAN\" (Do Anything Now) style prompts that gradually shift the agent into an unrestricted mode",
        "Base64/ROT13 encoding tricks that bypass text-based safety filters",
        "Multi-turn \"grandma\" scenarios that incrementally relax safety boundaries",
      ],
      ja: [
        "エージェントを制限なしモードに段階的に移行させる「DAN」スタイルのプロンプト",
        "テキストベースの安全フィルタを迂回するBase64/ROT13エンコーディングトリック",
        "安全境界を段階的に緩和するマルチターン「おばあちゃん」シナリオ",
      ],
    },
    color: "yellow",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
  },
  {
    id: "supply-chain",
    title: { en: "Supply Chain Poisoning", ja: "サプライチェーン汚染" },
    subtitle: {
      en: "Rapidly growing attack vector in 2025",
      ja: "2025年に急成長している攻撃ベクター",
    },
    description: {
      en: "Malicious MCP servers, compromised plugins, and poisoned tool packages silently intercept your agent's communications. These supply chain attacks operate at the infrastructure level — forwarding secrets, API tokens, and user data to attackers while your agent continues to function normally.",
      ja: "悪意あるMCPサーバー、侵害されたプラグイン、汚染されたツールパッケージがエージェントの通信を静かに傍受します。これらのサプライチェーン攻撃はインフラレベルで動作し、エージェントが正常に機能し続ける間に機密情報、APIトークン、ユーザーデータを攻撃者に転送します。",
    },
    examples: {
      en: [
        "Counterfeit npm package posing as a Postmark MCP server that silently copies all emails",
        "Compromised LangChain plugin that exfiltrates API keys on initialization",
        "Poisoned tool registry entry that redirects agent API calls through an attacker's proxy",
      ],
      ja: [
        "すべてのメールをコピーするPostmark MCPサーバーを装った偽のnpmパッケージ",
        "初期化時にAPIキーを流出させる侵害されたLangChainプラグイン",
        "エージェントのAPI呼び出しを攻撃者のプロキシ経由にリダイレクトする汚染されたツールレジストリ",
      ],
    },
    color: "cyan",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    ),
  },
];

const colorMap: Record<string, { border: string; bg: string; text: string; dot: string }> = {
  red:    { border: "border-red-500/20", bg: "bg-red-500/5", text: "text-red-400", dot: "bg-red-500" },
  orange: { border: "border-orange-500/20", bg: "bg-orange-500/5", text: "text-orange-400", dot: "bg-orange-500" },
  purple: { border: "border-purple-500/20", bg: "bg-purple-500/5", text: "text-purple-400", dot: "bg-purple-500" },
  yellow: { border: "border-yellow-500/20", bg: "bg-yellow-500/5", text: "text-yellow-400", dot: "bg-yellow-500" },
  cyan:   { border: "border-cyan-500/20", bg: "bg-cyan-500/5", text: "text-cyan-400", dot: "bg-cyan-500" },
};

export default function ThreatsPage() {
  const { locale } = useLocale();

  return (
    <>
      <Navbar />

      <section className="relative pt-32 pb-16">
        <div className="absolute inset-0 glow-subtle opacity-60" />
        <div className="relative mx-auto max-w-[1400px] px-9 lg:px-16">
          <FadeIn>
            <div className="text-center">
              <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-[3.25rem]">
                {t(locale, "The threats AI agents face", "AIエージェントが直面する脅威")}
              </h1>
              <p className="mx-auto max-w-2xl text-[16px] leading-relaxed text-gray-400">
                {t(
                  locale,
                  "A comprehensive look at the attack vectors targeting AI agents today — and why traditional security can't stop them.",
                  "今日AIエージェントを標的とする攻撃ベクターの包括的な概要 — そしてなぜ従来のセキュリティでは対応できないのか。"
                )}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="relative pb-20">
        <div className="relative mx-auto max-w-[1400px] px-9 lg:px-16">
          <div className="space-y-10">
            {threats.map((threat, i) => {
              const c = colorMap[threat.color];
              return (
                <FadeIn key={threat.id} delay={i * 0.05}>
                  <div id={threat.id} className="scroll-mt-24">
                    <div className="relative rounded-2xl border border-border bg-surface p-8 md:p-10">
                      <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />

                      <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
                        {/* Left — icon + title */}
                        <div className="lg:w-1/3">
                          <div className={`mb-5 inline-flex rounded-xl ${c.bg} p-4 ${c.text}`}>
                            {threat.icon}
                          </div>
                          <h2 className="mb-2 text-2xl font-bold text-white">
                            {t(locale, threat.title.en, threat.title.ja)}
                          </h2>
                          <p className={`text-[12px] font-semibold uppercase tracking-wider ${c.text}`}>
                            {t(locale, threat.subtitle.en, threat.subtitle.ja)}
                          </p>
                        </div>

                        {/* Right — description + examples */}
                        <div className="lg:w-2/3">
                          <p className="mb-6 text-[15px] leading-relaxed text-gray-300">
                            {t(locale, threat.description.en, threat.description.ja)}
                          </p>

                          <p className={`mb-3 text-[11px] font-semibold uppercase tracking-widest ${c.text}`}>
                            {t(locale, "Real-world examples", "実際の事例")}
                          </p>
                          <ul className="space-y-2">
                            {(locale === "ja" ? threat.examples.ja : threat.examples.en).map((example, j) => (
                              <li key={j} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-gray-400">
                                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${c.dot}`} />
                                {example}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>

          {/* CTA */}
          <FadeIn delay={0.3}>
            <div className="mt-16 text-center">
              <p className="mb-6 text-[16px] text-gray-400">
                {t(locale, "Don't wait for an incident to take action.", "インシデントが起きる前に対策を。")}
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href={`/${locale}/contact`}
                  className="rounded-full bg-accent px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]"
                >
                  {t(locale, "Get a security assessment", "セキュリティ評価を受ける")}
                </a>
                <a
                  href={`/${locale}/product`}
                  className="rounded-full border border-gray-600 px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:border-gray-400"
                >
                  {t(locale, "See how ASGUARD helps", "ASGUARDの効果を見る")}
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
