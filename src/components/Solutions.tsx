"use client";

import { ArrowRight } from "lucide-react";
import { useLocale, t } from "@/lib/i18n";
import FadeIn from "./FadeIn";

interface SolutionItem {
  id: string;
  category: string;
  categoryJa: string;
  title: string;
  titleJa: string;
  url: string;
  image: string;
  cta: string;
  ctaJa: string;
}

const solutions: SolutionItem[] = [
  {
    id: "customer-facing",
    category: "Protection",
    categoryJa: "保護",
    title: "Customer-Facing AI Agents",
    titleJa: "顧客対応AIエージェント",
    url: "/solutions",
    image: "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=600&h=400&fit=crop",
    cta: "Learn more",
    ctaJa: "詳しく見る",
  },
  {
    id: "copilot-security",
    category: "Security",
    categoryJa: "セキュリティ",
    title: "Internal Copilot Security",
    titleJa: "社内コパイロットセキュリティ",
    url: "/solutions",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&h=400&fit=crop",
    cta: "Learn more",
    ctaJa: "詳しく見る",
  },
  {
    id: "agentic-workflows",
    category: "Defense",
    categoryJa: "防御",
    title: "Agentic Workflow Protection",
    titleJa: "エージェントワークフロー保護",
    url: "/solutions",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    cta: "Learn more",
    ctaJa: "詳しく見る",
  },
  {
    id: "compliance",
    category: "Compliance",
    categoryJa: "コンプライアンス",
    title: "AI Compliance & Audit",
    titleJa: "AIコンプライアンス＆監査",
    url: "/solutions",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop",
    cta: "Learn more",
    ctaJa: "詳しく見る",
  },
];

export default function Solutions() {
  const { locale } = useLocale();

  return (
    <section id="solutions" className="relative section-gap">
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <FadeIn>
          <h2 className="mb-14 text-center text-3xl font-bold tracking-tight md:text-4xl lg:text-[2.75rem]">
            {t(locale, "Built for the threats AI agents actually face", "AIエージェントが実際に直面する脅威のために構築")}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.08}>
              <a href={item.url} className="group flex flex-col">
                <div className="mb-4 overflow-hidden rounded-xl">
                  <img
                    src={item.image}
                    alt={t(locale, item.title, item.titleJa)}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-accent">
                  {t(locale, item.category, item.categoryJa)}
                </p>
                <h3 className="mb-4 text-[15px] font-semibold leading-snug text-white">
                  {t(locale, item.title, item.titleJa)}
                </h3>
                <div className="mt-auto flex items-center gap-1 text-[14px] font-medium text-gray-400 transition-colors group-hover:text-white">
                  {t(locale, item.cta, item.ctaJa)}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
