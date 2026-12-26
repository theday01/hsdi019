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

      <div className="relative space-y-6 before:absolute before:bottom-0 before:start-[15px] before:top-0 before:w-px before:bg-gradient-to-b before:from-cyber-green/70 before:via-cyber-cyan/50 before:to-cyber-purple/40 md:before:start-1/2 md:before:-translate-x-1/2">
        {TIMELINE.map((entry, idx) => {
          const accent = ACCENT_STYLES[entry.accent];
          const isEven = idx % 2 === 0;

          return (
            <motion.div
              key={entry.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className={`relative flex flex-col ps-11 md:w-1/2 md:ps-0 ${
                isEven
                  ? "md:ms-auto md:ps-10"
                  : "md:me-auto md:pe-10"
              }`}
            >
              {/* Timeline dot */}
              <span
                className={`absolute start-[8px] top-6 h-4 w-4 rounded-full border-2 border-obsidian ${accent.dot} shadow-[0_0_16px_rgba(0,255,163,0.45)] md:start-auto ${
                  isEven ? "md:-start-[8px]" : "md:-end-[8px]"
                }`}
              />

              <div
                className={`glass-panel rounded-2xl border ${accent.border} p-6 transition hover:-translate-y-0.5 ${accent.glow}`}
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
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
