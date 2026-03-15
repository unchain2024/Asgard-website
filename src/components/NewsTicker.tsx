"use client";

import { useLocale, t } from "@/lib/i18n";

const incidents = [
  {
    tag: "CVE-2025-32711",
    en: "EchoLeak — Zero-click attack steals Microsoft 365 Copilot org data via crafted email",
    ja: "EchoLeak — 細工メールでMicrosoft 365 Copilotのデータを窃取",
  },
  {
    tag: "BREACH",
    en: "Claude used to breach 9 Mexican gov agencies — 195M taxpayer records stolen",
    ja: "Claudeで9つのメキシコ政府機関を侵害 — 1.95億件の記録流出",
  },
  {
    tag: "EXPLOIT",
    en: "Hidden Reddit prompts hijack Perplexity AI agent to drain bank accounts",
    ja: "Redditの隠しプロンプトでPerplexity AIが銀行口座を流出",
  },
  {
    tag: "RCE",
    en: "GitHub Copilot ZombAI — Prompt injection in READMEs enables wormable RCE",
    ja: "GitHub Copilot ZombAI — READMEのプロンプトインジェクションでRCE",
  },
  {
    tag: "HIJACK",
    en: "ServiceNow agent-to-agent hijacking — low-priv users escalate to admin",
    ja: "ServiceNowエージェント間ハイジャック — 低権限から管理者に昇格",
  },
  {
    tag: "SUPPLY CHAIN",
    en: "Malicious MCP server on npm silently forwards all emails to attacker",
    ja: "npm上の悪意あるMCPサーバーが全メールを攻撃者に転送",
  },
  {
    tag: "EVASION",
    en: "CrowdStrike finds first prompt injection inside malware — tricks defender AI",
    ja: "CrowdStrikeがマルウェア内に初のプロンプトインジェクション発見",
  },
  {
    tag: "AGENT ATTACK",
    en: "OpenAI Atlas agent hijacked via email — sends resignation letter instead of OOO reply",
    ja: "OpenAI Atlasエージェントがメールで乗っ取り — 辞表を送信",
  },
];

function TickerItem({ item, locale }: { item: (typeof incidents)[number]; locale: "en" | "ja" }) {
  return (
    <div className="flex w-[calc(100vw/3)] shrink-0 items-center gap-3 px-5 py-3">
      <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-red-500/70">
        {item.tag}
      </span>
      <span className="line-clamp-1 text-[12px] leading-snug text-red-300/60">
        {t(locale, item.en, item.ja)}
      </span>
    </div>
  );
}

export default function NewsTicker() {
  const { locale } = useLocale();

  return (
    <div className="relative w-full overflow-hidden bg-red-950/15">
      {/* Left/right fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-black to-transparent" />

      {/* Scrolling track — duplicated for seamless loop */}
      <div className="flex animate-ticker">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
            {incidents.map((item, i) => (
              <TickerItem key={`${copy}-${i}`} item={item} locale={locale} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
