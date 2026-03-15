"use client";

import { useLocale, t } from "@/lib/i18n";
import FadeIn from "./FadeIn";

export default function Contact() {
  const { locale } = useLocale();

  return (
    <section id="contact" className="relative section-gap">
      <div className="absolute inset-0 glow-center" />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <FadeIn>
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-[2.75rem]">
            {t(locale, "Take your next step", "次のステップへ")}
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-[16px] leading-relaxed text-gray-400">
            {t(
              locale,
              "Start with a free security assessment of your AI agent deployments, or explore our technical documentation.",
              "AIエージェントデプロイメントの無料セキュリティ評価から始めるか、技術ドキュメントをご覧ください。"
            )}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:contact@unchain.tech"
              className="rounded-full bg-accent px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]"
            >
              {t(locale, "Request a Security Assessment", "セキュリティ評価を依頼")}
            </a>
            <a
              href="#"
              className="rounded-full border border-gray-600 px-8 py-3.5 text-[15px] font-semibold text-white transition-all hover:border-gray-400"
            >
              {t(locale, "Read the Documentation", "ドキュメントを見る")}
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
