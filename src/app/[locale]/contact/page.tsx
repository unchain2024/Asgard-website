"use client";

import { useState, type FormEvent } from "react";
import { useLocale, t } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { GlowingEffect } from "@/components/ui/glowing-effect";

const WEB3FORMS_KEY = "9ebd4113-70d3-4887-b099-3943cb505185";

export default function ContactPage() {
  const { locale } = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    formData.append("access_key", WEB3FORMS_KEY);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setError(data.message || "Something went wrong.");
      }
    } catch {
      setError(t(locale, "Network error. Please try again.", "ネットワークエラー。もう一度お試しください。"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Navbar />

      <section className="relative min-h-screen pt-32 pb-20">
        <div className="absolute inset-0 glow-purple-blue opacity-50" />

        <div className="relative mx-auto max-w-3xl px-9 lg:px-16">
          <FadeIn>
            <div className="mb-16 text-center">
              <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-[3.25rem]">
                {t(locale, "Get in touch", "お問い合わせ")}
              </h1>
              <p className="mx-auto max-w-xl text-[16px] leading-relaxed text-gray-400">
                {t(
                  locale,
                  "Start with a security assessment of your AI agent deployments, or talk to our team about your security needs.",
                  "AIエージェントデプロイメントの無料セキュリティ評価から始めるか、セキュリティニーズについて私たちのチームにご相談ください。"
                )}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            {submitted ? (
              <div className="relative rounded-2xl border border-accent/30 bg-accent/5 p-12 text-center shadow-[0_0_60px_rgba(124,58,237,0.1)]">
                <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-green-400">
                    <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="mb-2 text-2xl font-bold text-white">
                  {t(locale, "Message received", "メッセージを受信しました")}
                </h3>
                <p className="text-gray-400">
                  {t(
                    locale,
                    "Our team will review your submission and reach out within 24 hours.",
                    "チームが内容を確認し、24時間以内にご連絡いたします。"
                  )}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="relative space-y-6 rounded-2xl border border-border bg-surface p-8 md:p-10"
              >
                <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                <input type="hidden" name="subject" value="New ASGUARD Contact Form Submission" />
                <input type="hidden" name="from_name" value="ASGUARD Website" />

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-[13px] font-semibold uppercase tracking-wider text-gray-500">
                      {t(locale, "Name", "お名前")}
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder={t(locale, "Your name", "お名前")}
                      className="w-full rounded-lg border border-border bg-black/50 px-4 py-3 text-[14px] text-white placeholder:text-gray-600 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-[13px] font-semibold uppercase tracking-wider text-gray-500">
                      {t(locale, "Work Email", "メールアドレス")}
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-border bg-black/50 px-4 py-3 text-[14px] text-white placeholder:text-gray-600 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="mb-2 block text-[13px] font-semibold uppercase tracking-wider text-gray-500">
                    {t(locale, "Company", "会社名")}
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    required
                    placeholder={t(locale, "Company name", "会社名")}
                    className="w-full rounded-lg border border-border bg-black/50 px-4 py-3 text-[14px] text-white placeholder:text-gray-600 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/20"
                  />
                </div>

                <div>
                  <label htmlFor="role" className="mb-2 block text-[13px] font-semibold uppercase tracking-wider text-gray-500">
                    {t(locale, "Role", "役職")}
                  </label>
                  <select
                    id="role"
                    name="role"
                    className="w-full rounded-lg border border-border bg-black/50 px-4 py-3 text-[14px] text-white focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/20"
                  >
                    <option value="">{t(locale, "Select your role", "役職を選択")}</option>
                    <option value="CTO / VP Engineering">CTO / VP Engineering</option>
                    <option value="CISO / Security Lead">CISO / Security Lead</option>
                    <option value="Engineer / Developer">Engineer / Developer</option>
                    <option value="Product Manager">Product Manager</option>
                    <option value="Other">{t(locale, "Other", "その他")}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="stack" className="mb-2 block text-[13px] font-semibold uppercase tracking-wider text-gray-500">
                    {t(locale, "AI Agent Stack", "AIエージェントスタック")}
                  </label>
                  <input
                    id="stack"
                    name="ai_agent_stack"
                    type="text"
                    placeholder={t(locale, "e.g., LangChain, CrewAI, OpenAI API, custom...", "例：LangChain、CrewAI、OpenAI API、カスタム...")}
                    className="w-full rounded-lg border border-border bg-black/50 px-4 py-3 text-[14px] text-white placeholder:text-gray-600 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/20"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-[13px] font-semibold uppercase tracking-wider text-gray-500">
                    {t(locale, "How can we help?", "ご用件")}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder={t(
                      locale,
                      "Tell us about your AI agent deployments, security concerns, or what you'd like to learn...",
                      "AIエージェントのデプロイメント、セキュリティ上の懸念、または知りたいことをお聞かせください..."
                    )}
                    className="w-full resize-none rounded-lg border border-border bg-black/50 px-4 py-3 text-[14px] text-white placeholder:text-gray-600 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/20"
                  />
                </div>

                {error && (
                  <p className="text-[14px] text-red-400">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-accent py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.3)] disabled:opacity-50 disabled:cursor-not-allowed sm:w-auto sm:rounded-full sm:px-10"
                >
                  {submitting
                    ? t(locale, "Sending...", "送信中...")
                    : t(locale, "Send Message", "メッセージを送信")
                  }
                </button>
              </form>
            )}
          </FadeIn>
        </div>
      </section>

      <Footer />
    </>
  );
}
