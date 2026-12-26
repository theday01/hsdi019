"use client";

import { motion } from "framer-motion";
import { Cpu, Lock, MessageSquareCode, ShieldCheck } from "lucide-react";
import type { Language } from "@/types/portfolio";
import { TRUST_PILLARS, UI_COPY } from "@/data/profile";
import { ACCENT_STYLES } from "@/lib/accent";

interface PrinciplesSectionProps {
  lang: Language;
}

const ICONS = [ShieldCheck, Cpu, Lock, MessageSquareCode];

export function PrinciplesSection({ lang }: PrinciplesSectionProps) {
  return (
    <section
      id="principles"
      className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10">
        <p className="font-mono text-xs font-semibold tracking-widest text-cyber-amber">
          {UI_COPY.principles.sectionTag[lang]}
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">
          {UI_COPY.principles.title[lang]}
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST_PILLARS.map((pillar, idx) => {
          const accent = ACCENT_STYLES[pillar.accent];
          const Icon = ICONS[idx] ?? ShieldCheck;

          return (
            <motion.div
              key={pillar.code}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className={`glass-panel rounded-2xl border ${accent.border} p-6 transition hover:-translate-y-1 ${accent.glow}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${accent.border} ${accent.bgSoft} ${accent.text}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs font-bold text-slate-500">
                  {pillar.code}
                </span>
              </div>

              <h3 className="mt-5 text-base font-bold text-white sm:text-lg">
                {pillar.title[lang]}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {pillar.description[lang]}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
