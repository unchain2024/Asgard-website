import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ASGUARD | Adaptive AI Agent Security Platform",
  description:
    "Real-time defense against prompt injection, jailbreaks, and adversarial attacks on your AI agents. Purpose-built security for the AI agent era.",
  keywords: [
    "AI agent security",
    "prompt injection defense",
    "LLM security platform",
    "AI guardrails enterprise",
    "agentic AI security",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${geistMono.variable} antialiased`}>
        <div className="mx-auto max-w-[1600px] border-x border-border">
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
