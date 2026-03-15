"use client";

import { useLocale, t } from "@/lib/i18n";
import FadeIn from "./FadeIn";

export default function Stats() {
  const { locale } = useLocale();

  const stats = [
    { value: "10M+", label: t(locale, "Malicious prompts detected in testing", "テストで検出された悪意あるプロンプト") },
    { value: "<50ms", label: t(locale, "Average detection latency", "平均検出レイテンシ") },
    { value: "99.7%", label: t(locale, "Injection detection accuracy", "インジェクション検出精度") },
  ];

  return (
    <section className="relative section-gap">
      <div className="absolute inset-0 glow-center" />
      <div className="relative mx-auto max-w-[1400px] px-9 lg:px-16">
        <FadeIn>
          <div className="grid gap-8 md:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="mb-2 text-5xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">{stat.value}</div>
                <p className="text-[15px] text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
