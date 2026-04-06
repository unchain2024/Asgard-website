"use client";

import { useLocale, t } from "@/lib/i18n";
import { AgentBattle } from "./ui/agent-battle";
import HeroTerminal from "./HeroTerminal";

export default function Hero() {
  const { locale } = useLocale();

  return (
    <AgentBattle
      title="ASGUARD"
      subtitle={t(locale, "Adaptive AI Agent Security", "アダプティブAIエージェントセキュリティ")}
      description={t(
        locale,
        "Security that thinks faster and smarter than your AI agents.",
        "AIエージェントよりも速く、賢く考えるセキュリティ。"
      )}
      terminal={<HeroTerminal />}
    >
      <a
        href="/contact"
        className="rounded-full bg-accent px-10 py-4 text-base font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]"
      >
        {t(locale, "Request Assessment", "セキュリティ評価を依頼")}
      </a>
    </AgentBattle>
  );
}
