"use client";

import { motion } from "framer-motion";

/* ── floating particles ── */
function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 40 }).map((_, i) => {
        const size = Math.random() * 3 + 1;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const duration = Math.random() * 20 + 15;
        const delay = Math.random() * -20;
        const opacity = Math.random() * 0.4 + 0.1;
        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-violet-400"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: `${top}%`,
              opacity: 0,
            }}
            animate={{
              opacity: [0, opacity, 0],
              y: [0, -60 - Math.random() * 80],
              x: [0, (Math.random() - 0.5) * 40],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        );
      })}
    </div>
  );
}

/* ── stagger container ── */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function AgentBattle({
  title = "ASGUARD",
  subtitle = "Adaptive AI Agent Security",
  description = "",
  children,
  terminal,
}: {
  title?: string;
  subtitle?: string;
  description?: string;
  children?: React.ReactNode;
  terminal?: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* ── bleeding dots background ── */}
      <div className="absolute inset-0">
        <div className="absolute top-[15%] left-[10%] w-[180px] h-[180px] rounded-full bg-violet-600/20 blur-[60px]" />
        <div className="absolute top-[60%] left-[5%] w-[120px] h-[120px] rounded-full bg-purple-500/15 blur-[50px]" />
        <div className="absolute top-[25%] left-[45%] w-[220px] h-[220px] rounded-full bg-violet-800/18 blur-[70px]" />
        <div className="absolute top-[70%] left-[35%] w-[100px] h-[100px] rounded-full bg-indigo-500/12 blur-[40px]" />
        <div className="absolute top-[10%] right-[15%] w-[150px] h-[150px] rounded-full bg-purple-600/16 blur-[55px]" />
        <div className="absolute top-[50%] right-[10%] w-[200px] h-[200px] rounded-full bg-violet-700/14 blur-[65px]" />
        <div className="absolute top-[80%] right-[30%] w-[130px] h-[130px] rounded-full bg-purple-800/20 blur-[50px]" />
        <div className="absolute top-[40%] left-[25%] w-[90px] h-[90px] rounded-full bg-violet-500/18 blur-[35px]" />
        <div className="absolute top-[5%] right-[40%] w-[100px] h-[100px] rounded-full bg-indigo-600/12 blur-[45px]" />
        <div className="absolute bottom-[10%] left-[55%] w-[160px] h-[160px] rounded-full bg-violet-600/15 blur-[55px]" />
      </div>

      {/* ── particles ── */}
      <Particles />

      {/* ── content ── */}
      <div className="relative z-10 container mx-auto px-6 md:px-9">
        {terminal ? (
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] max-w-6xl mx-auto">
            {/* Left — text */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
            >
              <motion.h1
                variants={fadeUp}
                className="text-6xl sm:text-7xl md:text-8xl font-bold mb-5 tracking-tighter leading-none pb-1"
              >
                <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-violet-500/80">
                  {title}
                </span>
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="text-base sm:text-lg md:text-xl tracking-[0.25em] uppercase text-slate-400 mb-5 font-medium"
              >
                {subtitle}
              </motion.p>
              {description && (
                <motion.p
                  variants={fadeUp}
                  className="text-slate-400/80 text-sm sm:text-base max-w-md mb-8 leading-relaxed"
                >
                  {description}
                </motion.p>
              )}
              <motion.div variants={fadeUp} className="flex items-center gap-4">
                {children}
              </motion.div>
            </motion.div>

            {/* Right — terminal */}
            <motion.div
              className="hidden lg:block mt-10"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* purple glow behind terminal */}
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-violet-500/10 blur-2xl" />
                <div className="relative">{terminal}</div>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div
            className="max-w-4xl mx-auto text-center"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-7xl md:text-8xl font-bold mb-4 tracking-tighter"
            >
              <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-violet-500/80">
                {title}
              </span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-sm sm:text-base tracking-[0.3em] uppercase text-slate-500 mb-6"
            >
              {subtitle}
            </motion.p>
            {description && (
              <motion.p
                variants={fadeUp}
                className="text-slate-400/70 text-sm sm:text-base max-w-lg mx-auto mb-10 leading-relaxed"
              >
                {description}
              </motion.p>
            )}
            <motion.div variants={fadeUp}>{children}</motion.div>
          </motion.div>
        )}
      </div>

      {/* ── bottom fade to page bg ── */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}
