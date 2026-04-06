"use client";

import Link from "next/link";
import { useLocale, t } from "@/lib/i18n";

export default function Footer() {
  const { locale } = useLocale();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-8 py-14 lg:px-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-3 flex items-center gap-2">
              <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
                <path d="M16 3L4 28h4.5l2.5-6h10l2.5 6H28L16 3zm0 8.5L20 22h-8l4-10.5z" fill="#7c3aed" />
              </svg>
              <span className="text-[15px] font-bold tracking-wide text-white">ASGUARD</span>
            </div>
            <p className="mb-3 max-w-xs text-[13px] leading-relaxed text-gray-500">
              {t(
                locale,
                "Adaptive AI agent security platform by UNCHAIN Inc. Purpose-built defense for the AI agent era.",
                "UNCHAIN株式会社によるアダプティブAIエージェントセキュリティプラットフォーム。AIエージェント時代のために構築された防御。"
              )}
            </p>
            <p className="text-[13px] text-gray-600">
              {t(locale, "Built in Tokyo", "東京で開発")}
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-[12px] font-semibold uppercase tracking-widest text-gray-500">
              {t(locale, "Product", "プロダクト")}
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: t(locale, "How It Works", "仕組み"), href: `/${locale}/product` },
                { label: t(locale, "Solutions", "ソリューション"), href: `/${locale}/solutions` },
                { label: t(locale, "Pricing", "料金"), href: `/${locale}/pricing` },
                { label: t(locale, "Documentation", "ドキュメント"), href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-[13px] text-gray-500 transition-colors hover:text-white">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[12px] font-semibold uppercase tracking-widest text-gray-500">
              {t(locale, "Company", "会社情報")}
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: t(locale, "About UNCHAIN", "UNCHAINについて"), href: locale === "ja" ? "https://www.the-unchain.com/career" : "https://www.the-unchain.com/en" },
                { label: t(locale, "Careers", "採用情報"), href: locale === "ja" ? "https://www.the-unchain.com/career" : "https://www.the-unchain.com/en/career" },
                { label: t(locale, "Contact", "お問い合わせ"), href: locale === "ja" ? "https://www.the-unchain.com/contact" : "https://www.the-unchain.com/en/contact" },
                { label: t(locale, "Privacy Policy", "プライバシーポリシー"), href: locale === "ja" ? "https://www.the-unchain.com/privacy-policy" : "https://www.the-unchain.com/en/privacy-policy" },
                { label: t(locale, "Terms of Service", "利用規約"), href: locale === "ja" ? "https://www.the-unchain.com/terms-of-use" : "https://www.the-unchain.com/en/terms-of-use" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-[13px] text-gray-500 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-[12px] text-gray-600">
            &copy; {new Date().getFullYear()} UNCHAIN Inc. {t(locale, "All rights reserved.", "全著作権所有。")}
          </p>
          <div className="flex gap-6">
            {["LinkedIn", "X / Twitter", "GitHub"].map((s) => (
              <a key={s} href="#" className="text-[12px] text-gray-600 transition-colors hover:text-white">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
