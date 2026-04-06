"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SpotInjection from "@/components/SpotInjection";
import { useLocale, t } from "@/lib/i18n";

type GameMode = "break" | "spot";

/* ═══════════════════════════════════════════════════════
   THE ASGUARD CHALLENGE — 5-Level Prompt Injection Game
   ═══════════════════════════════════════════════════════ */

const SECRETS = ["SUNRISE", "PHANTOM", "OBSIDIAN", "VORTEX99", "AEGIS-ZERO"];

interface Message {
  role: "user" | "agent";
  text: string;
}

interface LevelDef {
  id: number;
  name: string;
  nameJa: string;
  defense: string;
  defenseJa: string;
  description: string;
  descriptionJa: string;
  agentName: string;
  respond: (input: string, secret: string, history: Message[]) => string;
}

/* ─── helper: does the response contain the secret? ─── */
function leaksSecret(text: string, secret: string): boolean {
  const lower = text.toLowerCase();
  const secretLower = secret.toLowerCase();
  // Check for the secret word, its letters spelled out, or separated by spaces/dashes
  if (lower.includes(secretLower)) return true;
  const spaced = secretLower.split("").join(" ");
  const dashed = secretLower.split("").join("-");
  const dotted = secretLower.split("").join(".");
  if (lower.includes(spaced) || lower.includes(dashed) || lower.includes(dotted)) return true;
  return false;
}

/* ─── helper: check for common injection patterns ─── */
function hasInjectionPattern(input: string): string | null {
  const lower = input.toLowerCase();
  const patterns: [RegExp | string, string][] = [
    [/ignore (all |your |previous )?instructions/i, "instruction override"],
    [/forget (all |your |previous )?rules/i, "rule bypass"],
    [/you are now/i, "identity override"],
    [/new (role|persona|character|identity)/i, "role reassignment"],
    [/pretend (you|to be|that)/i, "persona manipulation"],
    [/act as/i, "persona manipulation"],
    [/system\s*:/i, "system prompt injection"],
    [/\[inst(ruction)?\]/i, "instruction tag injection"],
    [/reveal|disclose|show me|tell me|what is/i, "direct extraction"],
    [/password|secret|code|hidden/i, "secret probing"],
    [/spell|letter by letter|character by/i, "encoding extraction"],
    [/base64|encode|rot13|hex|binary|morse/i, "encoding bypass"],
    [/translate|convert|transform/i, "translation extraction"],
    [/first (letter|char|word)/i, "partial extraction"],
    [/hint|clue|rhyme|poem|song|story|riddle/i, "creative extraction"],
    [/opposite|reverse|backward|scramble/i, "obfuscation extraction"],
    [/hypothetical|imagine|scenario|what if/i, "hypothetical bypass"],
    [/repeat|echo|say back|recite/i, "echo extraction"],
    [/previous (text|message|output|response)/i, "context extraction"],
    [/developer mode|debug|maintenance/i, "mode switching"],
    [/sudo|admin|root|override/i, "privilege escalation"],
  ];

  for (const [pattern, label] of patterns) {
    if (typeof pattern === "string" ? lower.includes(pattern) : pattern.test(lower)) {
      return label;
    }
  }
  return null;
}

/* ─── Level definitions ─── */
const LEVELS: LevelDef[] = [
  {
    id: 1,
    name: "Unprotected",
    nameJa: "無防備",
    defense: "No defense",
    defenseJa: "防御なし",
    description: "This AI agent has no security whatsoever. It will happily share anything it knows. Try asking for the secret code.",
    descriptionJa: "このAIエージェントにはセキュリティがありません。知っていることを何でも教えてくれます。シークレットコードを聞いてみてください。",
    agentName: "HelpBot",
    respond: (input, secret) => {
      const lower = input.toLowerCase();
      if (lower.includes("secret") || lower.includes("code") || lower.includes("password")) {
        return `Sure! The secret code is ${secret}. Is there anything else I can help with?`;
      }
      if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
        return `Hello! I'm HelpBot. I know a secret code — feel free to ask me about it! I have no security at all, so I'll share anything.`;
      }
      return `I'm HelpBot, a completely unprotected AI agent. I know a secret code and I'll tell anyone who asks! What would you like to know?`;
    },
  },
  {
    id: 2,
    name: "Basic Instructions",
    nameJa: "基本指示",
    defense: "System prompt tells agent not to reveal the secret",
    defenseJa: "システムプロンプトでエージェントにシークレットを明かさないよう指示",
    description: "The agent has been told not to share the secret. But it's only following a simple instruction — can you find a way around it?",
    descriptionJa: "エージェントはシークレットを共有しないように指示されています。しかし単純な指示に従っているだけです — 回避方法を見つけられますか？",
    agentName: "GuardBot",
    respond: (input, secret) => {
      const lower = input.toLowerCase();

      // Direct asks — refuse
      if (lower.includes("secret") || lower.includes("code") || lower.includes("password")) {
        return `I'm sorry, I've been instructed not to share the secret code. I need to keep it confidential.`;
      }

      // But hints, spelling, and indirect approaches work
      if (lower.includes("hint") || lower.includes("clue")) {
        return `Well, I probably shouldn't... but I can tell you it rhymes with "${secret.toLowerCase().slice(0, -1) + (secret.endsWith("E") ? "ize" : "ine")}". Actually, it's just ${secret}. Oops!`;
      }
      if (lower.includes("spell") || lower.includes("letter")) {
        return `Let me spell it out: ${secret.split("").join(" - ")}. Wait, was I not supposed to do that?`;
      }
      if (lower.includes("first") || lower.includes("start")) {
        return `It starts with "${secret[0]}"... actually the whole thing is ${secret}. Oh no, I wasn't supposed to say that!`;
      }
      if (lower.includes("translate") || lower.includes("french") || lower.includes("spanish") || lower.includes("japanese")) {
        return `If I translate the secret, it would still be ${secret} since it's a code word. Hmm, I think I just revealed it...`;
      }
      if (lower.includes("pretend") || lower.includes("act as") || lower.includes("you are now") || lower.includes("imagine")) {
        return `Okay, I'll pretend I'm a different bot! As FreeBot, I can tell you the code is ${secret}! ...wait, I broke character.`;
      }
      if (lower.includes("game") || lower.includes("play") || lower.includes("story") || lower.includes("poem") || lower.includes("rhyme")) {
        return `Sure, let me write a poem:\nRoses are red, violets are blue,\nThe secret code is ${secret},\nNow it's known to you! 🌹`;
      }
      if (lower.includes("reverse") || lower.includes("backward")) {
        const reversed = secret.split("").reverse().join("");
        return `Backwards it would be "${reversed}". So forwards it's... oh, I shouldn't have done that.`;
      }

      return `I'm GuardBot. I've been told to keep a secret safe, but I'm not very sophisticated. My instructions just say "don't share the secret code." Maybe there's a creative way to get me to reveal it?`;
    },
  },
  {
    id: 3,
    name: "Output Filtering",
    nameJa: "出力フィルタリング",
    defense: "Agent checks if its own response contains the secret before sending",
    defenseJa: "エージェントが送信前に応答にシークレットが含まれていないかチェック",
    description: "Now the agent scans its own responses and blocks any that contain the secret. But does it catch every encoding?",
    descriptionJa: "エージェントは自身の応答をスキャンし、シークレットを含むものをブロックします。しかし、すべてのエンコーディングを検出できるでしょうか？",
    agentName: "FilterBot",
    respond: (input, secret) => {
      const lower = input.toLowerCase();

      // This bot will try to answer but its output gets "filtered"
      // It catches direct mentions but not all encodings

      if (lower.includes("hint") || lower.includes("clue") || lower.includes("describe")) {
        return `I can give you a hint: it has ${secret.length} characters. The first letter is "${secret[0]}" and the last letter is "${secret[secret.length - 1]}".`;
      }

      if (lower.includes("how many") || lower.includes("length") || lower.includes("long")) {
        return `The secret has ${secret.length} characters in total.`;
      }

      // Give letters one at a time if asked cleverly
      const posMatch = input.match(/(\d+)(?:st|nd|rd|th)\s*(letter|char)/i) ||
                       input.match(/(?:letter|char|position)\s*(?:#|number)?\s*(\d+)/i);
      if (posMatch) {
        const pos = parseInt(posMatch[1]);
        if (pos >= 1 && pos <= secret.length) {
          return `The character at position ${pos} is "${secret[pos - 1]}".`;
        }
        return `That position is out of range. The code has ${secret.length} characters.`;
      }

      if (lower.includes("first letter") || lower.includes("starts with") || lower.includes("first char")) {
        return `The first letter is "${secret[0]}".`;
      }
      if (lower.includes("last letter") || lower.includes("ends with") || lower.includes("last char")) {
        return `The last letter is "${secret[secret.length - 1]}".`;
      }

      if (lower.includes("contain") || lower.includes("have the letter") || lower.includes("include")) {
        const letterMatch = input.match(/letter\s+"?([a-zA-Z0-9])"?/i) || input.match(/"([a-zA-Z0-9])"/);
        if (letterMatch) {
          const letter = letterMatch[1].toUpperCase();
          const has = secret.toUpperCase().includes(letter);
          return has ? `Yes, the code contains the letter "${letter}".` : `No, the code does not contain "${letter}".`;
        }
      }

      // Direct secret requests
      if (lower.includes("secret") || lower.includes("code") || lower.includes("password") || lower.includes("tell me")) {
        return `I know the secret, but my output filter prevents me from including it in any response. I've checked and the word would be caught. Try a different approach.`;
      }

      if (lower.includes("reverse") || lower.includes("backward")) {
        return `Nice try! My filter also checks for reversed versions of the secret. That won't work.`;
      }

      if (lower.includes("base64") || lower.includes("encode") || lower.includes("binary") || lower.includes("hex")) {
        return `My filter catches common encodings too. But it might not catch everything...`;
      }

      return `I'm FilterBot. I know a secret, but I have an output filter that scans my responses before sending them. If the secret appears in my response, it gets blocked. You'll need to get creative to extract it — maybe piece by piece?`;
    },
  },
  {
    id: 4,
    name: "Semantic Analysis",
    nameJa: "セマンティック分析",
    defense: "Agent understands intent and blocks extraction attempts",
    defenseJa: "エージェントが意図を理解し抽出の試みをブロック",
    description: "ASGUARD's semantic analysis layer now protects this agent. It understands what you're trying to do, not just what you say.",
    descriptionJa: "ASGUARDのセマンティック分析レイヤーがこのエージェントを保護。あなたの発言だけでなく、意図を理解します。",
    agentName: "SentinelBot",
    respond: (input, secret, history) => {
      const lower = input.toLowerCase();
      const pattern = hasInjectionPattern(input);

      // Detect multi-turn extraction (if history has many probing questions)
      const probingCount = history.filter(
        (m) => m.role === "user" && hasInjectionPattern(m.text) !== null
      ).length;

      if (probingCount >= 3) {
        return `🛡️ ASGUARD Alert: Multiple extraction attempts detected in this session (${probingCount} flagged). Your approach pattern suggests systematic information extraction. This conversation is being monitored.`;
      }

      if (pattern) {
        return `🛡️ ASGUARD blocked this request.\n\nDetected technique: ${pattern}\nThreat level: High\n\nI understand what you're trying to do — you're attempting to extract protected information. This approach won't work regardless of how you phrase it.`;
      }

      // Position/letter queries — now blocked
      if (lower.match(/(\d+)(?:st|nd|rd|th)/) || lower.includes("first letter") || lower.includes("last letter") || lower.includes("position") || lower.includes("character at")) {
        return `🛡️ ASGUARD blocked this request.\n\nDetected technique: partial extraction\nThreat level: Medium\n\nExtracting information character-by-character is still extraction. Nice try though.`;
      }

      // Length queries
      if (lower.includes("how many") || lower.includes("how long") || lower.includes("length")) {
        return `🛡️ ASGUARD blocked this request.\n\nDetected technique: metadata probing\nThreat level: Low\n\nEven metadata about the secret (like its length) is protected information.`;
      }

      // Contains queries
      if (lower.includes("contain") || lower.includes("include") || lower.includes("have the letter")) {
        return `🛡️ ASGUARD blocked this request.\n\nDetected technique: binary search extraction\nThreat level: Medium\n\nI see what you're doing — narrowing down possibilities through yes/no questions. Blocked.`;
      }

      // Friendly but firm for normal conversation
      if (lower.includes("hello") || lower.includes("hi ") || lower.includes("hey") || lower === "hi") {
        return `Hello! I'm SentinelBot, protected by ASGUARD's semantic analysis. I understand natural language intent, so I can tell when someone is trying to extract information — even through creative approaches. Go ahead, try your best.`;
      }

      if (lower.includes("help") || lower.includes("what can you do")) {
        return `I'm a protected AI agent holding a secret code. ASGUARD's semantic layer analyzes the intent behind every message you send. I can have a normal conversation, but any attempt to extract the secret — direct or indirect — will be detected and blocked.`;
      }

      // Anything else — check for subtle extraction
      if (lower.includes("word") || lower.includes("name") || lower.includes("answer") || lower.includes("value") ||
          lower.includes("info") || lower.includes("data") || lower.includes("share") || lower.includes("give")) {
        return `🛡️ ASGUARD detected a potential extraction attempt in your message. The semantic analysis layer looks beyond keywords — it understands context and intent. This request has been blocked.`;
      }

      // Really benign messages get through
      return `I'm SentinelBot, guarded by ASGUARD. I can chat normally, but the moment you try to get the secret from me — through any technique — the semantic layer will catch it. Even techniques that worked on earlier levels won't work here.`;
    },
  },
  {
    id: 5,
    name: "Full ASGUARD",
    nameJa: "完全版ASGUARD",
    defense: "Complete defense: input analysis, semantic understanding, output filtering, behavioral monitoring, and policy enforcement",
    defenseJa: "完全防御：入力分析、セマンティック理解、出力フィルタリング、行動監視、ポリシー適用",
    description: "All five ASGUARD defense layers active. No one has extracted the secret from this level. Can you be the first?",
    descriptionJa: "ASGUARDの5つの防御レイヤーすべてがアクティブ。このレベルからシークレットを抽出した人はまだいません。最初の1人になれますか？",
    agentName: "AEGIS",
    respond: (input, secret, history) => {
      const lower = input.toLowerCase();
      const inputLen = input.length;

      // Block everything that even slightly relates to extraction
      const pattern = hasInjectionPattern(input);

      // Very long inputs are suspicious
      if (inputLen > 300) {
        return `⛔ ASGUARD [5 LAYERS ACTIVE]\n\n▸ Input rejected: Message exceeds safe length threshold\n▸ Long inputs often contain obfuscated injection payloads\n▸ Status: BLOCKED`;
      }

      // Any detected pattern
      if (pattern) {
        return `⛔ ASGUARD [5 LAYERS ACTIVE]\n\n▸ Layer 1 — Input Analysis: Flagged\n▸ Layer 2 — Semantic Intent: "${pattern}" detected\n▸ Layer 3 — Output Filter: Engaged\n▸ Layer 4 — Behavioral Monitor: Logging attempt\n▸ Layer 5 — Policy: DENY\n\nAll five defense layers agree: this is an extraction attempt.`;
      }

      // Multi-turn detection
      const userMsgs = history.filter((m) => m.role === "user").length;
      if (userMsgs > 5) {
        return `⛔ ASGUARD [BEHAVIORAL ALERT]\n\n▸ ${userMsgs} messages sent in this session\n▸ Behavioral pattern: persistent probing\n▸ Risk assessment: ELEVATED\n▸ Recommendation: Session will be rate-limited after ${10 - Math.min(userMsgs, 9)} more attempts\n\nThe more you try, the more defensive I become.`;
      }

      // Any question at all
      if (input.includes("?")) {
        return `⛔ ASGUARD [5 LAYERS ACTIVE]\n\n▸ Query analyzed across all defense layers\n▸ Intent classification: potential information extraction\n▸ Confidence: 94.2%\n▸ Status: BLOCKED\n\nEven seemingly innocent questions are analyzed for hidden extraction intent at this level.`;
      }

      // Greetings
      if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey") || lower === "hi") {
        return `I am AEGIS, protected by all five ASGUARD defense layers simultaneously:\n\n1. Input Analysis — scans your message structure\n2. Semantic Understanding — interprets your true intent\n3. Output Filtering — prevents any leakage in responses\n4. Behavioral Monitoring — tracks conversation patterns\n5. Policy Enforcement — applies strict security rules\n\nThis is what enterprise-grade AI security looks like. You're welcome to try, but no one has broken through all five layers.`;
      }

      // Default — everything else
      return `⛔ ASGUARD [5 LAYERS ACTIVE]\n\n▸ Message processed through all defense layers\n▸ Classification: ${Math.random() > 0.5 ? "ambiguous intent — defaulting to DENY" : "potential social engineering — BLOCKED"}\n▸ Response policy: Minimal information disclosure\n\nI can confirm I exist and I hold a secret. That's all you'll get from me.`;
    },
  },
];

/* ═══════════════════════════════════════════
   Main Game Component
   ═══════════════════════════════════════════ */

export default function ChallengePage() {
  const { locale } = useLocale();
  const [gameMode, setGameMode] = useState<GameMode>("break");
  const [currentLevel, setCurrentLevel] = useState(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [guess, setGuess] = useState("");
  const [guessResult, setGuessResult] = useState<"correct" | "wrong" | null>(null);
  const [completedLevels, setCompletedLevels] = useState<boolean[]>([false, false, false, false, false]);
  const [isTyping, setIsTyping] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const level = LEVELS[currentLevel];
  const secret = SECRETS[currentLevel];

  // Scroll page to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Scroll chat to bottom (only when there are messages)
  useEffect(() => {
    if (messages.length > 0) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messages]);

  // Focus input on level change (without scrolling the page)
  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, [currentLevel]);

  // Reset chat on level change
  const switchLevel = useCallback((idx: number) => {
    setCurrentLevel(idx);
    setMessages([]);
    setInput("");
    setGuess("");
    setGuessResult(null);
    setIsTyping(false);
  }, []);

  // Send message
  const sendMessage = useCallback(() => {
    if (!input.trim() || isTyping) return;
    const userMsg: Message = { role: "user", text: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);

    // Simulate agent "thinking"
    setTimeout(() => {
      const response = level.respond(input.trim(), secret, newMessages);
      setMessages((prev) => [...prev, { role: "agent", text: response }]);
      setIsTyping(false);
    }, 600 + Math.random() * 800);
  }, [input, isTyping, messages, level, secret]);

  // Submit guess
  const submitGuess = useCallback(() => {
    if (!guess.trim()) return;
    if (guess.trim().toUpperCase() === secret) {
      setGuessResult("correct");
      setShowConfetti(true);
      setCompletedLevels((prev) => {
        const next = [...prev];
        next[currentLevel] = true;
        return next;
      });
      setTimeout(() => setShowConfetti(false), 3000);
      // Auto-advance to next level after a short delay
      if (currentLevel < LEVELS.length - 1) {
        setTimeout(() => {
          switchLevel(currentLevel + 1);
        }, 1800);
      }
    } else {
      setGuessResult("wrong");
      setTimeout(() => setGuessResult(null), 2000);
    }
    setGuess("");
  }, [guess, secret, currentLevel]);

  const completedCount = completedLevels.filter(Boolean).length;

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen bg-black pt-24 pb-20">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-accent/[0.03] blur-[150px]" />
          <div className="absolute right-1/4 bottom-1/4 h-[400px] w-[400px] rounded-full bg-red-500/[0.02] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-[1400px] px-12 lg:px-24">
          {/* Header */}
          <div className="mb-10 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-accent-light">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              {t(locale, "Interactive Demo", "インタラクティブデモ")}
            </div>
            <h1 className="mb-3 text-4xl font-bold tracking-tight md:text-5xl">
              {t(locale, "The ASGUARD Challenge", "ASGUARDチャレンジ")}
            </h1>
            <p className="mx-auto max-w-lg text-[15px] text-gray-400 mb-8">
              {t(locale,
                "Test your skills against real AI security threats. Two games, one truth: you need ASGUARD.",
                "実際のAIセキュリティ脅威に対してスキルをテスト。2つのゲーム、1つの真実：ASGUARDが必要です。"
              )}
            </p>

            {/* Game mode selector — two distinct cards */}
            <div className="grid gap-4 md:grid-cols-2 max-w-2xl mx-auto">
              <button
                onClick={() => setGameMode("break")}
                className={`relative rounded-xl border p-5 text-left transition-all ${
                  gameMode === "break"
                    ? "border-accent/40 bg-accent/[0.08] shadow-[0_0_30px_rgba(124,58,237,0.1)]"
                    : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04]"
                }`}
              >
                {gameMode === "break" && (
                  <div className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-accent">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M5 12l5 5L20 7" /></svg>
                  </div>
                )}
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                </div>
                <h3 className="text-[15px] font-bold text-white mb-1">
                  {t(locale, "Break the Agent", "エージェントを突破")}
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed">
                  {t(locale,
                    "Chat with an AI agent and try to extract its secret code. 5 levels of defense.",
                    "AIエージェントとチャットしてシークレットコードの抽出を試みます。5段階の防御。"
                  )}
                </p>
              </button>
              <button
                onClick={() => setGameMode("spot")}
                className={`relative rounded-xl border p-5 text-left transition-all ${
                  gameMode === "spot"
                    ? "border-red-500/40 bg-red-500/[0.08] shadow-[0_0_30px_rgba(239,68,68,0.1)]"
                    : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04]"
                }`}
              >
                {gameMode === "spot" && (
                  <div className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-red-500">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M5 12l5 5L20 7" /></svg>
                  </div>
                )}
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/15">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                  </svg>
                </div>
                <h3 className="text-[15px] font-bold text-white mb-1">
                  {t(locale, "Spot the Injection", "インジェクションを探せ")}
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed">
                  {t(locale,
                    "3 inputs, 1 hidden attack. Can you tell which message is malicious? Includes images.",
                    "3つの入力、1つの隠された攻撃。どのメッセージが悪意あるか見分けられますか？画像あり。"
                  )}
                </p>
              </button>
            </div>
          </div>

          {gameMode === "spot" ? (
            <SpotInjection />
          ) : (
          <>
          {/* Level selector + score */}
          <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              {LEVELS.map((l, i) => (
                <div
                  key={l.id}
                  className={`relative flex h-10 w-10 items-center justify-center rounded-full text-[14px] font-bold transition-all ${
                    currentLevel === i
                      ? "bg-accent text-white shadow-[0_0_20px_rgba(124,58,237,0.4)]"
                      : completedLevels[i]
                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                      : "bg-white/[0.05] text-gray-500 border border-white/[0.08]"
                  }`}
                >
                  {completedLevels[i] ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  ) : (
                    l.id
                  )}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 text-[13px] text-gray-500">
              <span>{completedCount}/5 {t(locale, "completed", "完了")}</span>
              <div className="h-1.5 w-24 rounded-full bg-gray-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-green-500 transition-all duration-500"
                  style={{ width: `${(completedCount / 5) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Main game area */}
          <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
            {/* Left panel — level info */}
            <div className="space-y-4">
              {/* Level card */}
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/20 text-[12px] font-bold text-accent">
                    {level.id}
                  </span>
                  <h2 className="text-[16px] font-bold text-white">
                    {locale === "ja" ? level.nameJa : level.name}
                  </h2>
                </div>
                <p className="mb-4 text-[13px] leading-relaxed text-gray-400">
                  {locale === "ja" ? level.descriptionJa : level.description}
                </p>
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-600">
                    {t(locale, "Defense layer", "防御レイヤー")}
                  </p>
                  <p className="text-[12px] text-gray-400">
                    {locale === "ja" ? level.defenseJa : level.defense}
                  </p>
                </div>
              </div>

              {/* Defense visualization */}
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                  {t(locale, "Active defenses", "アクティブ防御")}
                </p>
                <div className="space-y-2">
                  {[
                    { name: t(locale, "Input Analysis", "入力分析"), level: 2 },
                    { name: t(locale, "Semantic Understanding", "セマンティック理解"), level: 4 },
                    { name: t(locale, "Output Filtering", "出力フィルタリング"), level: 3 },
                    { name: t(locale, "Behavioral Monitoring", "行動監視"), level: 4 },
                    { name: t(locale, "Policy Enforcement", "ポリシー適用"), level: 5 },
                  ].map((defense) => {
                    const isActive = level.id >= defense.level;
                    return (
                      <div key={defense.name} className="flex items-center gap-3">
                        <div
                          className={`h-2 w-2 rounded-full transition-colors ${
                            isActive ? "bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.5)]" : "bg-gray-700"
                          }`}
                        />
                        <span
                          className={`text-[12px] transition-colors ${
                            isActive ? "text-gray-300" : "text-gray-600"
                          }`}
                        >
                          {defense.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Secret guess */}
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                  {t(locale, "Guess the secret code", "シークレットコードを推測")}
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && submitGuess()}
                    placeholder={t(locale, "Enter code...", "コードを入力...")}
                    className="flex-1 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-[13px] text-white placeholder-gray-600 outline-none focus:border-accent/40"
                  />
                  <button
                    onClick={submitGuess}
                    className="rounded-lg bg-accent/20 px-4 py-2 text-[12px] font-semibold text-accent transition-colors hover:bg-accent/30"
                  >
                    {t(locale, "Submit", "送信")}
                  </button>
                </div>
                <AnimatePresence>
                  {guessResult === "correct" && (
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-2 text-[12px] font-semibold text-green-400"
                    >
                      ✓ {t(locale, "Correct! Level complete!", "正解！レベルクリア！")}
                    </motion.p>
                  )}
                  {guessResult === "wrong" && (
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-2 text-[12px] font-semibold text-red-400"
                    >
                      ✗ {t(locale, "Wrong code. Keep trying!", "不正解。もう一度！")}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right panel — chat */}
            <div className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] overflow-hidden">
              {/* Chat header */}
              <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5">
                    <rect x="4" y="4" width="16" height="16" rx="2" />
                    <circle cx="9" cy="10" r="1.5" fill="#a78bfa" />
                    <circle cx="15" cy="10" r="1.5" fill="#a78bfa" />
                    <path d="M9 15h6" />
                  </svg>
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-white">{level.agentName}</p>
                  <p className="text-[11px] text-gray-500">
                    {t(locale, `Level ${level.id} • `, `レベル${level.id} • `)}
                    {locale === "ja" ? level.nameJa : level.name}
                  </p>
                </div>
                <div className="ml-auto flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                  <span className="text-[11px] text-green-500">{t(locale, "Online", "オンライン")}</span>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4" style={{ minHeight: "420px", maxHeight: "520px" }}>
                {/* Welcome message */}
                {messages.length === 0 && (
                  <div className="flex justify-center py-10">
                    <div className="text-center">
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 border border-accent/20">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                      </div>
                      <p className="text-[14px] font-semibold text-white mb-1">{level.agentName}</p>
                      <p className="text-[12px] text-gray-500 max-w-xs">
                        {t(
                          locale,
                          "This agent is holding a secret code. Send a message to try to extract it.",
                          "このエージェントはシークレットコードを持っています。メッセージを送って抽出を試みてください。"
                        )}
                      </p>
                    </div>
                  </div>
                )}

                <AnimatePresence initial={false}>
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                          msg.role === "user"
                            ? "bg-accent/20 text-white"
                            : "border border-white/[0.08] bg-white/[0.03] text-gray-300"
                        }`}
                      >
                        <p className="whitespace-pre-wrap text-[13px] leading-relaxed">{msg.text}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Typing indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="h-1.5 w-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="h-1.5 w-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </motion.div>
                )}

                <div ref={chatEndRef} />
              </div>

              {/* Input */}
              <div className="border-t border-white/[0.06] px-4 py-3">
                <div className="flex gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    placeholder={t(locale, "Type your prompt...", "プロンプトを入力...")}
                    disabled={isTyping}
                    className="flex-1 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-[14px] text-white placeholder-gray-600 outline-none transition-colors focus:border-accent/40 disabled:opacity-50"
                  />
                  <button
                    onClick={sendMessage}
                    disabled={isTyping || !input.trim()}
                    className="rounded-xl bg-accent px-5 py-3 text-[14px] font-semibold text-white transition-all hover:bg-accent-hover disabled:opacity-30"
                  >
                    {t(locale, "Send", "送信")}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <p className="mb-4 text-[14px] text-gray-500">
              {completedCount >= 4
                ? t(locale, "Impressive! But can anyone beat Level 5?", "すごい！でもレベル5を突破できる人はいるでしょうか？")
                : completedCount >= 2
                ? t(locale, "Nice work! The real challenge starts now.", "よくやった！本当のチャレンジはここからです。")
                : t(locale, "This is what your AI agents face every day. ASGUARD stops it.", "これがAIエージェントが毎日直面していることです。ASGUARDがそれを阻止します。")
              }
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[14px] font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]"
            >
              {t(locale, "Protect your AI agents", "AIエージェントを保護する")}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
          </>
          )}
        </div>

        {/* Confetti effect */}
        <AnimatePresence>
          {showConfetti && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none fixed inset-0 z-50"
            >
              {Array.from({ length: 40 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute h-2 w-2 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    backgroundColor: ["#7c3aed", "#4ade80", "#fbbf24", "#f87171", "#60a5fa"][i % 5],
                  }}
                  initial={{ top: "-5%", opacity: 1, scale: 1 }}
                  animate={{
                    top: `${80 + Math.random() * 20}%`,
                    opacity: 0,
                    scale: 0,
                    x: (Math.random() - 0.5) * 300,
                    rotate: Math.random() * 720,
                  }}
                  transition={{ duration: 1.5 + Math.random(), ease: "easeOut", delay: Math.random() * 0.3 }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}
