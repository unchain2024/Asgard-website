"use client";

import { useLocale, t } from "@/lib/i18n";
import { AgentBattle } from "./ui/agent-battle";

export default function Hero() {
  const { locale } = useLocale();

  return (
    <AgentBattle
      title="ASGUARD"
      subtitle={t(locale, "Adaptive AI Agent Security", "アダプティブAIエージェントセキュリティ")}
      description={t(
        locale,
        "Real-time defense against prompt injection, jailbreaks, and adversarial attacks on your AI agents.",
        "プロンプトインジェクション、ジェイルブレイク、敵対的攻撃からAIエージェントをリアルタイムで防御します。"
      )}
    >
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a
          href="/contact"
          className="rounded-full bg-accent px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]"
        >
          {t(locale, "Request Assessment", "セキュリティ評価を依頼")}
        </a>
        <a
          href="#product"
          className="group flex items-center gap-2 rounded-full border border-gray-600 px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:border-gray-400"
        >
          {t(locale, "Watch Demo", "デモを見る")}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className="transition-transform group-hover:translate-x-0.5">
            <path d="M6 3l5 5-5 5V3z" />
          </svg>
        </a>
      </div>
    </AgentBattle>
  );
}
