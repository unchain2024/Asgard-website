"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLocale, t } from "@/lib/i18n";

export default function Navbar() {
  const { locale } = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function switchLocale() {
    const otherLocale = locale === "en" ? "ja" : "en";
    // Replace current locale prefix with the other one
    const pathWithoutLocale = pathname.replace(/^\/(en|ja)/, "");
    router.push(`/${otherLocale}${pathWithoutLocale || "/"}`);
  }

  const navLinks = [
    { href: `/${locale}/product`, label: t(locale, "Product", "プロダクト") },
    { href: `/${locale}/solutions`, label: t(locale, "News", "ニュース") },
    { href: `/${locale}/pricing`, label: t(locale, "Pricing", "料金") },
  ];

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-black/95 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-8 py-4 lg:px-16">
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <path d="M16 3L4 28h4.5l2.5-6h10l2.5 6H28L16 3zm0 8.5L20 22h-8l4-10.5z" fill="#7c3aed" />
          </svg>
          <span className="text-lg font-bold tracking-wide text-white">
            ASGUARD
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-gray-300 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://www.the-unchain.com/en"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] font-medium text-gray-300 transition-colors hover:text-white"
          >
            {t(locale, "Company", "会社情報")}
          </a>
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <button
            onClick={switchLocale}
            className="rounded-full border border-gray-700 px-3 py-1.5 text-[13px] font-medium text-gray-300 transition-colors hover:border-gray-500 hover:text-white"
          >
            {locale === "en" ? "JP" : "EN"}
          </button>
          <Link
            href={`/${locale}/contact`}
            className="rounded-full bg-accent px-6 py-2.5 text-[14px] font-semibold text-white transition-all hover:bg-accent-hover"
          >
            {t(locale, "Request Demo", "デモを予約")}
          </Link>
        </div>

        <button
          className="lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            {isOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-border bg-black/98 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col px-6 py-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-border py-3 text-[15px] text-gray-300 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://www.the-unchain.com/en"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="border-b border-border py-3 text-[15px] text-gray-300 transition-colors hover:text-white"
            >
              {t(locale, "Company", "会社情報")}
            </a>
            <div className="mt-4 flex items-center gap-3">
              <button
                onClick={switchLocale}
                className="rounded-full border border-gray-700 px-3 py-2.5 text-[13px] font-medium text-gray-300"
              >
                {locale === "en" ? "JP" : "EN"}
              </button>
              <Link
                href={`/${locale}/contact`}
                onClick={() => setIsOpen(false)}
                className="flex-1 rounded-full bg-accent px-6 py-3 text-center text-[14px] font-semibold text-white"
              >
                {t(locale, "Request Demo", "デモを予約")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
