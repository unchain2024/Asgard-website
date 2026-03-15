"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type Locale = "en" | "ja";

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (l: Locale) => void;
}>({ locale: "en", setLocale: () => {} });

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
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
