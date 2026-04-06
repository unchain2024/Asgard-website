import { Providers } from "../providers";
import { locales } from "@/middleware";
import type { Locale } from "@/lib/i18n";
import { HtmlLang } from "./html-lang";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <Providers locale={locale as Locale}>
      <HtmlLang locale={locale} />
      {children}
    </Providers>
  );
}
