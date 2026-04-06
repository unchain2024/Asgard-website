"use client";

import { createContext, useContext, type ReactNode } from "react";

export type Locale = "en" | "ja";

const LocaleContext = createContext<{ locale: Locale }>({ locale: "ja" });

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <LocaleContext.Provider value={{ locale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}

// Helper: pick the right string based on locale
export function t(locale: Locale, en: string, ja: string) {
  return locale === "ja" ? ja : en;
}
