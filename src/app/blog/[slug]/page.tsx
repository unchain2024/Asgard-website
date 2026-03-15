"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { useLocale, t } from "@/lib/i18n";
import { blogPosts } from "@/lib/blog-data";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function BlogArticlePage() {
  const { locale } = useLocale();
  const params = useParams();
  const slug = params.slug as string;

  const postIndex = blogPosts.findIndex((p) => p.id === slug);
  const post = blogPosts[postIndex];

  if (!post) {
    return (
      <>
        <Navbar />
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold text-white">404</h1>
            <p className="mb-8 text-gray-400">
              {t(locale, "Article not found", "記事が見つかりません")}
            </p>
            <Link
              href="/blog"
              className="rounded-full bg-accent px-6 py-2.5 text-[14px] font-semibold text-white transition-all hover:bg-accent-hover"
            >
              {t(locale, "Back to blog", "ブログに戻る")}
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const prevPost = postIndex > 0 ? blogPosts[postIndex - 1] : null;
  const nextPost = postIndex < blogPosts.length - 1 ? blogPosts[postIndex + 1] : null;

  return (
    <>
      <Navbar />

      {/* Hero image */}
      <div className="relative pt-20">
        <div className="aspect-[21/9] max-h-[420px] w-full overflow-hidden">
          <img
            src={post.image}
            alt={t(locale, post.title.en, post.title.ja)}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>
      </div>

      {/* Article content */}
      <section className="relative pb-20">
        <div className="relative mx-auto max-w-3xl px-6 lg:px-10">
          <FadeIn>
            <div className="-mt-16 relative">
              {/* Back link */}
              <Link
                href="/solutions"
                className="mb-8 inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-400 transition-colors hover:text-white"
              >
                <ArrowLeft className="size-3.5" />
                {t(locale, "Back to news", "ニュースに戻る")}
              </Link>

              {/* Meta */}
              <div className="mb-4 flex items-center gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                  {t(locale, post.category.en, post.category.ja)}
                </span>
                <span className="text-[11px] text-gray-600">&middot;</span>
                <span className="text-[11px] text-gray-500">{post.date}</span>
              </div>

              {/* Title */}
              <h1 className="mb-8 text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-[2.75rem] lg:leading-tight">
                {t(locale, post.title.en, post.title.ja)}
              </h1>

              {/* Summary */}
              <p className="mb-10 text-[16px] leading-relaxed text-gray-300">
                {t(locale, post.summary.en, post.summary.ja)}
              </p>

              {/* Divider */}
              <div className="mb-10 h-px bg-border" />

              {/* Body points */}
              <div className="space-y-6">
                {(locale === "ja" ? post.body.ja : post.body.en).map(
                  (paragraph, j) => (
                    <div key={j} className="flex items-start gap-4">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <p className="text-[15px] leading-relaxed text-gray-400">
                        {paragraph}
                      </p>
                    </div>
                  )
                )}
              </div>

              {/* CTA */}
              <div className="mt-14 rounded-xl border border-border bg-surface-light p-8 text-center">
                <p className="mb-4 text-[15px] text-gray-400">
                  {t(
                    locale,
                    "Want to protect your AI agents from this threat?",
                    "この脅威からAIエージェントを保護しますか？"
                  )}
                </p>
                <a
                  href="/contact"
                  className="inline-block rounded-full bg-accent px-8 py-3 text-[14px] font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]"
                >
                  {t(locale, "Get a free security assessment", "無料セキュリティ評価を受ける")}
                </a>
              </div>

              {/* Prev / Next navigation */}
              <div className="mt-14 grid grid-cols-2 gap-4">
                {prevPost ? (
                  <Link
                    href={`/blog/${prevPost.id}`}
                    className="group flex flex-col rounded-xl border border-border p-5 transition-all hover:border-accent/30"
                  >
                    <span className="mb-2 flex items-center gap-1 text-[12px] text-gray-500">
                      <ArrowLeft className="size-3" />
                      {t(locale, "Previous", "前の記事")}
                    </span>
                    <span className="text-[14px] font-medium text-gray-300 transition-colors group-hover:text-white">
                      {t(locale, prevPost.title.en, prevPost.title.ja)}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}
                {nextPost ? (
                  <Link
                    href={`/blog/${nextPost.id}`}
                    className="group flex flex-col items-end rounded-xl border border-border p-5 text-right transition-all hover:border-accent/30"
                  >
                    <span className="mb-2 flex items-center gap-1 text-[12px] text-gray-500">
                      {t(locale, "Next", "次の記事")}
                      <ArrowRight className="size-3" />
                    </span>
                    <span className="text-[14px] font-medium text-gray-300 transition-colors group-hover:text-white">
                      {t(locale, nextPost.title.en, nextPost.title.ja)}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </>
  );
}
