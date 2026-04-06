"use client";

import { LocaleProvider, type Locale } from "@/lib/i18n";
import type { ReactNode } from "react";

export function Providers({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return <LocaleProvider locale={locale}>{children}</LocaleProvider>;
}
