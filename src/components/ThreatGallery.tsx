"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocale, t } from "@/lib/i18n";

import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface ThreatItem {
  id: string;
  title: string;
  titleJa: string;
  summary: string;
  summaryJa: string;
  icon: React.ReactNode;
  color: string;
}

const threats: ThreatItem[] = [
  {
    id: "prompt-injection",
    title: "Prompt Injection",
    titleJa: "プロンプトインジェクション",
    summary:
      "Attackers embed hidden instructions in user inputs that override your agent's system prompt — bypassing safety rules, leaking data, and executing unauthorized commands.",
    summaryJa:
      "攻撃者がユーザー入力に隠し指示を埋め込み、エージェントのシステムプロンプトを上書き — 安全ルールの迂回、データ漏洩、不正コマンドの実行。",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: "red",
  },
  {
    id: "data-exfiltration",
    title: "Data Exfiltration",
    titleJa: "データ漏洩",
    summary:
      "AI agents with access to databases and APIs get tricked into exposing API keys, customer PII, financial records, and proprietary source code through crafted queries.",
    summaryJa:
      "データベースやAPIにアクセスするAIエージェントが巧妙なクエリでAPIキー、顧客個人情報、財務データ、独自コードを漏洩。",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
      </svg>
    ),
    color: "orange",
  },
  {
    id: "agent-hijacking",
    title: "Agent Hijacking",
    titleJa: "エージェントハイジャック",
    summary:
      "Compromised agents execute unauthorized actions — sending emails, modifying records, calling external APIs, escalating privileges — all invisible to traditional monitoring.",
    summaryJa:
      "侵害されたエージェントが不正操作を実行 — メール送信、レコード改変、外部API呼び出し、権限昇格 — 従来の監視では検出不可。",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
    color: "purple",
  },
  {
    id: "jailbreaking",
    title: "Jailbreaking",
    titleJa: "ジェイルブレイク",
    summary:
      "Sophisticated multi-turn attacks gradually erode your agent's guardrails — bypassing content filters, extracting system prompts, and unlocking restricted capabilities.",
    summaryJa:
      "高度なマルチターン攻撃がエージェントのガードレールを段階的に侵食 — コンテンツフィルタの迂回、システムプロンプトの抽出、制限機能の解除。",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
    color: "yellow",
  },
  {
    id: "supply-chain",
    title: "Supply Chain Poisoning",
    titleJa: "サプライチェーン汚染",
    summary:
      "Malicious MCP servers, compromised plugins, and poisoned tool packages silently intercept agent communications — forwarding secrets, tokens, and user data to attackers.",
    summaryJa:
      "悪意あるMCPサーバー、侵害されたプラグイン、汚染されたツールパッケージがエージェント通信を傍受 — 機密情報やトークンを攻撃者に転送。",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    ),
    color: "cyan",
  },
];

const colorMap: Record<string, string> = {
  red: "border-red-500/30 bg-red-500/5 text-red-400",
  orange: "border-orange-500/30 bg-orange-500/5 text-orange-400",
  purple: "border-purple-500/30 bg-purple-500/5 text-purple-400",
  yellow: "border-yellow-500/30 bg-yellow-500/5 text-yellow-400",
  cyan: "border-cyan-500/30 bg-cyan-500/5 text-cyan-400",
};

export default function ThreatGallery() {
  const { locale } = useLocale();
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!carouselApi) return;
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
    };
    updateSelection();
    carouselApi.on("select", updateSelection);
    return () => {
      carouselApi.off("select", updateSelection);
    };
  }, [carouselApi]);

  return (
    <section className="relative section-gap">
      <div className="container mx-auto max-w-[1400px] px-9 lg:px-16">
        <div className="mb-8 flex flex-col justify-between md:mb-14 md:flex-row md:items-end">
          <div>
            <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
              {t(locale, "Built for the threats AI agents actually face", "AIエージェントが実際に直面する脅威に対応")}
            </h2>
            <a
              href={`/${locale}/threats`}
              className="group flex items-center gap-1 text-sm font-medium text-gray-400 transition-colors hover:text-white"
            >
              {t(locale, "Explore all threats", "すべての脅威を見る")}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <div className="mt-8 flex shrink-0 items-center justify-start gap-2 md:mt-0">
            <Button
              size="icon"
              variant="outline"
              onClick={() => carouselApi?.scrollPrev()}
              disabled={!canScrollPrev}
              className="h-10 w-10 rounded-lg border-border bg-surface text-white hover:bg-surface-light hover:text-white disabled:opacity-30"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => carouselApi?.scrollNext()}
              disabled={!canScrollNext}
              className="h-10 w-10 rounded-lg border-border bg-surface text-white hover:bg-surface-light hover:text-white disabled:opacity-30"
            >
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="w-full">
        <Carousel
          setApi={setCarouselApi}
          opts={{
            breakpoints: {
              "(max-width: 768px)": {
                dragFree: true,
              },
            },
          }}
          className="relative"
        >
          <CarouselContent className="-mr-4 ml-8 lg:ml-[max(2.5rem,calc(50vw-700px+1rem))] lg:mr-[max(0rem,calc(50vw-700px-1rem))]">
            {threats.map((item) => {
              const colors = colorMap[item.color];
              return (
                <CarouselItem key={item.id} className="pl-4 md:max-w-[420px]">
                  <a
                    href={`/threats#${item.id}`}
                    className="group flex h-full flex-col"
                  >
                    {/* Icon area */}
                    <div className={`flex aspect-[3/2] items-center justify-center rounded-xl border ${colors}`}>
                      <div className="transition-transform duration-300 group-hover:scale-110">
                        {item.icon}
                      </div>
                    </div>

                    <div className="mb-2 break-words pt-4 text-lg font-bold text-white md:text-xl">
                      {t(locale, item.title, item.titleJa)}
                    </div>
                    <div className="mb-8 line-clamp-3 text-sm leading-relaxed text-gray-400">
                      {t(locale, item.summary, item.summaryJa)}
                    </div>
                    <div className="mt-auto flex items-center text-sm text-gray-500 transition-colors group-hover:text-accent">
                      {t(locale, "Learn more", "詳細を見る")}
                      <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </a>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
