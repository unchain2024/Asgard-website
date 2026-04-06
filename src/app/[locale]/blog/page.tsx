"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { useLocale, t } from "@/lib/i18n";
import { blogPosts } from "@/lib/blog-data";
import { ArrowRight } from "lucide-react";

export default function BlogPage() {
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
                {t(locale, "Blog", "ブログ")}
              </h1>
              <p className="mx-auto max-w-2xl text-[16px] leading-relaxed text-gray-400">
                {t(
                  locale,
                  "Deep dives into AI agent security threats, research, and best practices.",
                  "AIエージェントセキュリティの脅威、研究、ベストプラクティスの詳細分析。"
                )}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="relative pb-20">
        <div className="relative mx-auto max-w-[1400px] px-9 lg:px-16">
          <div className="space-y-12">
            {blogPosts.map((post, i) => (
              <FadeIn key={post.id} delay={i * 0.05}>
                <Link href={`/${locale}/blog/${post.id}`} className="group block">
                  <article className="relative overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-accent/30">
                    <div className="aspect-[21/9] w-full overflow-hidden">
                      <img
                        src={post.image}
                        alt={t(locale, post.title.en, post.title.ja)}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-8 md:p-10">
                      <div className="mb-3 flex items-center gap-3">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                          {t(locale, post.category.en, post.category.ja)}
                        </span>
                        <span className="text-[11px] text-gray-600">&middot;</span>
                        <span className="text-[11px] text-gray-500">{post.date}</span>
                      </div>
                      <h2 className="mb-4 text-2xl font-bold text-white md:text-3xl">
                        {t(locale, post.title.en, post.title.ja)}
                      </h2>
                      <p className="mb-6 max-w-3xl text-[15px] leading-relaxed text-gray-300">
                        {t(locale, post.summary.en, post.summary.ja)}
                      </p>
                      <div className="flex items-center gap-1.5 text-[14px] font-medium text-accent-light transition-colors group-hover:text-white">
                        {t(locale, "Read article", "記事を読む")}
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </article>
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
