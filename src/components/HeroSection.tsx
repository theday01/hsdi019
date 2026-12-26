"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Eye, ShieldCheck, Terminal } from "lucide-react";
import type { Language } from "@/types/portfolio";
import { PROFILE, STATS, UI_COPY } from "@/data/profile";
import { ACCENT_STYLES } from "@/lib/accent";

interface HeroSectionProps {
  lang: Language;
  onOpenTerminal: () => void;
}

const BOOT_LINES = [
  { key: "user", value: "hamza@saadi-dev (Hamza Saadi)", color: "text-cyber-green" },
  { key: "experience", value: "7+ years · 500+ projects (Moroccan tech firm)", color: "text-cyber-cyan" },
  { key: "languages", value: "TS/JS · C# · Go · Java · Python · Rust · Flutter", color: "text-ink" },
  { key: "sectors", value: "E-Commerce · ERP/HR · Fintech · Delivery · Health · EdTech", color: "text-cyber-purple" },
  { key: "mode", value: "READ_ONLY_DOSSIER // 8 REAL CASE STUDIES", color: "text-cyber-amber" },
];

export function HeroSection({ lang, onOpenTerminal }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 md:pt-32 lg:px-8 lg:pb-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left / Primary Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          {/* Status badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-cyber-green/35 bg-cyber-green/10 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-cyber-green shadow-[0_0_20px_rgba(0,255,163,0.12)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-green opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyber-green" />
            </span>
            <span>{UI_COPY.hero.statusOnline[lang]}</span>
          </div>

          <h1 className="mt-6 text-3xl font-extrabold leading-[1.22] tracking-tight text-white sm:text-4xl lg:text-[3.1rem]">
            {lang === "ar" ? (
              <>
                أبني <span className="cyber-gradient-text">أنظمة برمجية عالية الاعتمادية</span> عبر لغات متعددة — من النواة إلى السحابة.
              </>
            ) : (
              <>
                I engineer <span className="cyber-gradient-text">resilient, high-throughput systems</span> across polyglot stacks — from kernel to cloud.
              </>
            )}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {PROFILE.heroSubheadline[lang]}
          </p>

          {/* Read-only dossier assurance pill */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-cyber-cyan/25 bg-cyber-cyan/5 px-4 py-3 text-sm text-ink/90">
            <Eye className="mt-0.5 h-4 w-4 shrink-0 text-cyber-cyan" />
            <span>{UI_COPY.hero.readOnlyNote[lang]}</span>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00FFA3] via-[#00E5FF] to-[#38BDF8] px-6 py-3.5 text-sm font-bold text-[#04070D] shadow-[0_0_28px_rgba(0,255,163,0.28)] transition hover:scale-[1.02] hover:shadow-[0_0_38px_rgba(0,229,255,0.42)]"
            >
              <span>{UI_COPY.hero.ctaProjects[lang]}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-2 rounded-xl border border-cyber-purple/45 bg-cyber-purple/10 px-5 py-3.5 font-mono text-xs font-semibold text-[#E9D5FF] transition hover:border-cyber-purple hover:bg-cyber-purple/20"
            >
              <Terminal className="h-4 w-4 text-cyber-purple" />
              <span>{UI_COPY.hero.ctaTerminal[lang]}</span>
            </button>
          </div>
        </motion.div>

        {/* Right / Live Terminal Dossier Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div
            dir="ltr"
            className="glass-panel relative overflow-hidden rounded-2xl border border-cyber-cyan/30 shadow-[0_24px_60px_rgba(0,0,0,0.65),0_0_40px_rgba(0,229,255,0.08)]"
          >
            {/* Window Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#060B14]/90 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyber-amber/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyber-green/80" />
              </div>
              <span className="font-mono text-[11px] text-muted">
                {PROFILE.terminalUser}:~/dossier
              </span>
              <ShieldCheck className="h-3.5 w-3.5 text-cyber-green" />
            </div>

            {/* Body */}
            <div className="space-y-4 p-5 font-mono text-xs sm:text-[13px]">
              <div>
                <p className="text-muted">
                  <span className="text-cyber-green">$</span> whoami --verbose
                </p>
              </div>

              <div className="space-y-2 rounded-xl border border-white/10 bg-black/45 p-3.5">
                {BOOT_LINES.map((line) => (
                  <div key={line.key} className="flex flex-wrap gap-x-2">
                    <span className="min-w-[92px] text-slate-500">{line.key}:</span>
                    <span className={line.color}>{line.value}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 border-t border-white/10 pt-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">SYSTEM INTEGRITY</span>
                  <span className="text-cyber-green">99.98% OK</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "96%" }}
                    transition={{ duration: 1.1, delay: 0.3, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-[#00FFA3] via-[#00E5FF] to-[#A855F7]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400">
                <span>
                  <span className="text-cyber-green">$</span> inspect --projects
                  <span className="terminal-caret ms-1 inline-block h-3.5 w-2 bg-cyber-green align-middle" />
                </span>
                <span className="rounded border border-cyber-green/30 bg-cyber-green/10 px-2 py-0.5 text-[10px] text-cyber-green">
                  Ctrl + K
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Key Metrics Strip */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.22 }}
        className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {STATS.map((stat) => {
          const accent = ACCENT_STYLES[stat.accent];
          return (
            <div
              key={stat.value}
              className={`glass-panel rounded-2xl border ${accent.border} p-5 transition hover:-translate-y-0.5 ${accent.borderHover} ${accent.glow}`}
            >
              <div
                dir="ltr"
                className={`tabular-nums font-mono text-2xl font-bold sm:text-3xl ${accent.text} ${
                  lang === "ar" ? "text-right" : "text-left"
                }`}
              >
                {stat.value}
              </div>
              <p className="mt-2 text-xs font-medium text-muted sm:text-sm">
                {stat.label[lang]}
              </p>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}
