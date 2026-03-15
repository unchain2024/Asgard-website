"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { useLocale, t } from "@/lib/i18n";
import { blogPosts } from "@/lib/blog-data";

const newsItems = [
  {
    id: "rice-competition",
    category: { en: "Recognition", ja: "受賞" },
    title: { en: "Rice Business Plan Competition 2026 — Top 42 of 600+ global teams", ja: "ライス大学ビジネスプランコンペティション2026 — 上位42チームに選出" },
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    href: "#",
  },
  {
    id: "takeoff-tokyo",
    category: { en: "Event", ja: "イベント" },
    title: { en: "ASGUARD at Takeoff Tokyo 2026 — live defense demo", ja: "Takeoff Tokyo 2026でのASGUARD — ライブ防御デモ" },
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&h=400&fit=crop",
    href: "#",
  },
  {
    id: "fintech-case-study",
    category: { en: "Case Study", ja: "導入事例" },
    title: { en: "Securing enterprise AI agents at scale — a fintech pilot", ja: "エンタープライズAIエージェントの大規模セキュリティ — フィンテックパイロット" },
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    href: "#",
  },
  {
    id: "owasp-2025",
    category: { en: "Industry Report", ja: "業界レポート" },
    title: { en: "OWASP Names Prompt Injection the #1 LLM Threat for 2025", ja: "OWASPが2025年のLLM脅威第1位にプロンプトインジェクションを指定" },
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop",
    href: "#",
  },
  {
    id: "customer-facing",
    category: { en: "Protection", ja: "保護" },
    title: { en: "Customer-Facing AI Agents", ja: "顧客対応AIエージェント" },
    image: "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=600&h=400&fit=crop",
    href: "#",
  },
  {
    id: "copilot-security",
    category: { en: "Security", ja: "セキュリティ" },
    title: { en: "Internal Copilot Security", ja: "社内コパイロットセキュリティ" },
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&h=400&fit=crop",
    href: "#",
  },
  {
    id: "ibm-breach-report",
    category: { en: "Research", ja: "リサーチ" },
    title: { en: "Average AI-Related Data Breach Now Costs $4.88M, IBM Reports", ja: "AI関連のデータ侵害の平均コストが488万ドルに、IBMレポート" },
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=600&h=400&fit=crop",
    href: "#",
  },
  {
    id: "gartner-agent-incidents",
    category: { en: "Analysis", ja: "分析" },
    title: { en: "57% of Organizations Have Experienced an AI Agent Security Incident", ja: "57%の組織がAIエージェントセキュリティインシデントを経験" },
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop",
    href: "#",
  },
  {
    id: "agentic-workflows",
    category: { en: "Defense", ja: "防御" },
    title: { en: "Agentic Workflow Protection", ja: "エージェントワークフロー保護" },
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    href: "#",
  },
  {
    id: "mcp-supply-chain",
    category: { en: "Threat Alert", ja: "脅威アラート" },
    title: { en: "Malicious MCP Servers Found Exfiltrating API Keys from AI Agents", ja: "悪意あるMCPサーバーがAIエージェントからAPIキーを流出させていることが判明" },
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop",
    href: "#",
  },
  {
    id: "compliance",
    category: { en: "Compliance", ja: "コンプライアンス" },
    title: { en: "AI Compliance & Audit", ja: "AIコンプライアンス＆監査" },
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop",
    href: "#",
  },
  {
    id: "multi-turn-jailbreak",
    category: { en: "Research", ja: "リサーチ" },
    title: { en: "New Multi-Turn Jailbreak Technique Bypasses All Major LLM Guardrails", ja: "新しいマルチターンジェイルブレイク技術が主要LLMのガードレールをすべて迂回" },
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    href: "#",
  },
];

// Convert blog posts into news card format
const blogCards = blogPosts.map((post) => ({
  id: post.id,
  category: post.category,
  title: post.title,
  image: post.image,
  href: `/blog/${post.id}`,
}));

// Combine: blog articles first, then news items
const allItems = [...blogCards, ...newsItems];

export default function NewsPage() {
  const { locale } = useLocale();

  return (
    <>
      <Navbar />

      <section className="relative pt-32 pb-20">
        <div className="relative mx-auto max-w-[1400px] px-9 lg:px-16">
          <FadeIn>
            <h1 className="mb-14 text-3xl font-bold tracking-tight md:text-4xl lg:text-[2.75rem]">
              {t(locale, "The latest from ASGUARD", "ASGUARDの最新情報")}
            </h1>
          </FadeIn>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {allItems.map((item, i) => (
              <FadeIn key={item.id} delay={i * 0.04}>
                <Link href={item.href} className="group flex flex-col">
                  <div className="mb-4 overflow-hidden rounded-xl">
                    <img
                      src={item.image}
                      alt={t(locale, item.title.en, item.title.ja)}
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                    {t(locale, item.category.en, item.category.ja)}
                  </p>
                  <h3 className="mb-3 text-[14px] font-semibold leading-snug text-white">
                    {t(locale, item.title.en, item.title.ja)}
                  </h3>
                  <div className="mt-auto flex items-center gap-1 text-[13px] font-medium text-gray-400 transition-colors group-hover:text-white">
                    {t(locale, "Learn more", "詳しく見る")}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
