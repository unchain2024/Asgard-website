"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { useLocale, t } from "@/lib/i18n";
import { blogPosts } from "@/lib/blog-data";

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

          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <FadeIn key={post.id} delay={i * 0.06}>
                <Link href={`/${locale}/blog/${post.id}`} className="group flex flex-col">
                  <div className="mb-4 overflow-hidden rounded-xl">
                    <img
                      src={post.image}
                      alt={t(locale, post.title.en, post.title.ja)}
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center gap-3 mb-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                      {t(locale, post.category.en, post.category.ja)}
                    </p>
                    <span className="text-[11px] text-gray-600">{post.date}</span>
                  </div>
                  <h3 className="mb-3 text-[15px] font-semibold leading-snug text-white">
                    {t(locale, post.title.en, post.title.ja)}
                  </h3>
                  <p className="mb-4 text-[13px] leading-relaxed text-gray-400 line-clamp-3">
                    {t(locale, post.summary.en, post.summary.ja)}
                  </p>
                  <div className="mt-auto flex items-center gap-1 text-[13px] font-medium text-gray-400 transition-colors group-hover:text-white">
                    {t(locale, "Read article", "記事を読む")}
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
