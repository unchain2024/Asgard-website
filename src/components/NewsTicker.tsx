"use client";

import { useLocale, t } from "@/lib/i18n";

const incidents = [
  {
    company: "Microsoft",
    en: "EchoLeak zero-click attack steals Copilot 365 org data through a single crafted email",
    ja: "EchoLeakゼロクリック攻撃が細工メール1通でCopilot 365の組織データを窃取",
  },
  {
    company: "Anthropic",
    en: "Hacker uses Claude to breach 9 Mexican government agencies, exfiltrating 195M taxpayer records",
    ja: "ハッカーがClaudeで9つのメキシコ政府機関を侵害、1.95億件の納税者記録を流出",
  },
  {
    company: "Perplexity",
    en: "Hidden prompts in Reddit comments hijack Perplexity agent to drain user bank accounts",
    ja: "Redditコメントの隠しプロンプトがPerplexityエージェントを乗っ取り銀行口座を流出",
  },
  {
    company: "GitHub",
    en: "ZombAI worm spreads via Copilot — prompt injection in README files triggers remote code execution",
    ja: "ZombAIワームがCopilot経由で拡散 — READMEのインジェクションでリモートコード実行",
  },
  {
    company: "ServiceNow",
    en: "Now Assist agent-to-agent hijack lets low-privilege users escalate to full admin via ticket injection",
    ja: "Now Assistのエージェント間ハイジャックでチケットインジェクション経由で管理者に昇格",
  },
  {
    company: "npm",
    en: "Fake Postmark MCP server package on npm silently forwards every email and API token to attacker",
    ja: "npm上の偽Postmark MCPサーバーが全メールとAPIトークンを攻撃者に転送",
  },
  {
    company: "CrowdStrike",
    en: "First prompt injection found embedded inside malware — tricks Falcon AI into marking script as safe",
    ja: "マルウェア内に初のプロンプトインジェクション発見 — Falcon AIを騙しスクリプトを安全と判定",
  },
  {
    company: "OpenAI",
    en: "Atlas browser agent hijacked by malicious email — sends resignation letter instead of out-of-office reply",
    ja: "悪意あるメールでAtlasブラウザエージェントを乗っ取り — 不在通知の代わりに辞表を送信",
  },
];

function TickerItem({ item, locale }: { item: (typeof incidents)[number]; locale: "en" | "ja" }) {
  return (
    <div className="flex shrink-0 items-center gap-3 px-6 py-3">
      <span className="shrink-0 text-[15px] font-bold uppercase tracking-wider text-red-400/80">
        {item.company}
      </span>
      <span className="shrink-0 whitespace-nowrap text-[16px] leading-snug text-red-300/50">
        {t(locale, item.en, item.ja)}
      </span>
    </div>
  );
}

export default function NewsTicker() {
  const { locale } = useLocale();

  return (
    <div className="relative w-full overflow-hidden">
      {/* Top banner */}
      <div className="flex justify-center py-3 bg-accent/5 border-b border-accent/10">
        <p className="text-[14px] text-gray-300">
          <span className="font-semibold text-white">
            {t(locale, "Blocklists can't stop what they've never seen.", "ブロックリストは未知の攻撃を止められない。")}
          </span>
          {" "}
          <a href="/solutions" className="text-accent hover:text-accent-light transition-colors font-medium">
            {t(locale, "Learn why →", "理由を知る →")}
          </a>
        </p>
      </div>

      {/* Threat wire ticker */}
      <div className="bg-red-950/15">
        <div className="flex justify-center py-2">
          <span className="text-[15px] font-bold uppercase tracking-[0.25em] text-red-500/60">
            {t(locale, "Threat Wire", "脅威ニュース")}
          </span>
        </div>

        {/* Left fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-black to-transparent" />
        {/* Right fade */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-black to-transparent" />

        {/* Scrolling track */}
        <div className="flex animate-ticker pb-3">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {incidents.map((item, i) => (
                <TickerItem key={`${copy}-${i}`} item={item} locale={locale} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
