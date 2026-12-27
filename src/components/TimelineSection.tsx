"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { Language } from "@/types/portfolio";
import { TIMELINE } from "@/data/skills";
import { UI_COPY } from "@/data/profile";
import { ACCENT_STYLES } from "@/lib/accent";

interface TimelineSectionProps {
  lang: Language;
}

/**
 * Rock-solid 3-column desktop grid (`1fr 56px 1fr`) so the vertical spine and
 * node dots remain mathematically centered in BOTH Arabic RTL and English LTR.
 */
export function TimelineSection({ lang }: TimelineSectionProps) {
  return (
    <section
      id="timeline"
      className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-12">
        <p className="font-mono text-xs font-semibold tracking-widest text-cyber-cyan">
          {UI_COPY.timeline.sectionTag[lang]}
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">
          {UI_COPY.timeline.title[lang]}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {UI_COPY.timeline.subtitle[lang]}
        </p>
      </div>

      <div className="relative space-y-6 md:space-y-8">
        {TIMELINE.map((entry, idx) => {
          const accent = ACCENT_STYLES[entry.accent];
          const placeOnStart = idx % 2 === 0;
          const isFirst = idx === 0;
          const isLast = idx === TIMELINE.length - 1;

          const Card = (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className={`glass-panel w-full rounded-2xl border ${accent.border} p-6 transition hover:-translate-y-0.5 ${accent.glow}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  dir="ltr"
                  className={`rounded-lg border px-3 py-1 font-mono text-xs font-bold ${accent.badge}`}
                >
                  {entry.year}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {entry.languages.map((l) => (
                    <span
                      key={l}
                      dir="ltr"
                      className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {l}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="mt-4 text-lg font-bold text-white">
                {entry.role[lang]}
              </h3>
              <p className={`mt-1 text-xs font-semibold ${accent.text}`}>
                {entry.focus[lang]}
              </p>

              <ul className="mt-4 space-y-2">
                {entry.highlights.map((h) => (
                  <li
                    key={h.en}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                  >
                    <Check className={`mt-1 h-4 w-4 shrink-0 ${accent.text}`} />
                    <span>{h[lang]}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          );

          return (
            <div
              key={entry.year}
              className="grid grid-cols-[28px_1fr] items-stretch gap-x-4 md:grid-cols-[1fr_56px_1fr] md:gap-x-0"
            >
              {/* Desktop Left/Start Column */}
              <div className="hidden md:flex md:items-center">
                {placeOnStart ? Card : <div />}
              </div>

              {/* Center Spine & Node (Mobile: column 1, Desktop: column 2) */}
              <div className="relative flex flex-col items-center">
                <div
                  className={`w-[2px] flex-1 ${
                    isFirst
                      ? "bg-transparent"
                      : "bg-gradient-to-b from-cyber-green/50 to-cyber-cyan/50"
                  }`}
                />
                <span
                  className={`relative z-10 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-obsidian ${accent.dot} shadow-[0_0_16px_rgba(0,255,163,0.45)]`}
                />
                <div
                  className={`w-[2px] flex-1 ${
                    isLast
                      ? "bg-transparent"
                      : "bg-gradient-to-b from-cyber-cyan/50 to-cyber-purple/40"
                  }`}
                />
              </div>

              {/* Mobile Always + Desktop Right/End Column */}
              <div className="flex items-center md:hidden">{Card}</div>
              <div className="hidden md:flex md:items-center">
                {!placeOnStart ? Card : <div />}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
