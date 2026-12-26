"use client";

import { motion } from "framer-motion";
import { Filter } from "lucide-react";
import type { Language } from "@/types/portfolio";
import { SKILL_GROUPS } from "@/data/skills";
import { UI_COPY } from "@/data/profile";
import { ACCENT_STYLES } from "@/lib/accent";

interface ArsenalSectionProps {
  lang: Language;
  activeLanguage: string | null;
  onFilterByLanguage: (token: string) => void;
}

export function ArsenalSection({
  lang,
  activeLanguage,
  onFilterByLanguage,
}: ArsenalSectionProps) {
  return (
    <section
      id="arsenal"
      className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10">
        <p className="font-mono text-xs font-semibold tracking-widest text-cyber-purple">
          {UI_COPY.arsenal.sectionTag[lang]}
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">
          {UI_COPY.arsenal.title[lang]}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {UI_COPY.arsenal.subtitle[lang]}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, idx) => {
          const accent = ACCENT_STYLES[group.accent];
          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`glass-panel flex flex-col rounded-2xl border ${accent.border} p-6 ${
                idx === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-bold ${accent.badge}`}
                >
                  {group.code}
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  {group.skills.length} stacks
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-white sm:text-xl">
                {group.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {group.description[lang]}
              </p>

              <div className="mt-6 space-y-3.5">
                {group.skills.map((skill) => {
                  const isFiltered = activeLanguage === skill.filterToken && !!skill.filterToken;
                  const interactive = Boolean(skill.filterToken);

                  return (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                        {interactive ? (
                          <button
                            type="button"
                            onClick={() => onFilterByLanguage(skill.filterToken!)}
                            className={`inline-flex items-center gap-1.5 font-mono font-semibold transition ${
                              isFiltered
                                ? "text-cyber-green underline decoration-cyber-green underline-offset-4"
                                : "text-slate-200 hover:text-cyber-cyan"
                            }`}
                          >
                            <span dir="ltr">{skill.name}</span>
                            <Filter className="h-3 w-3 opacity-60" />
                          </button>
                        ) : (
                          <span dir="ltr" className="font-mono font-semibold text-slate-200">
                            {skill.name}
                          </span>
                        )}
                        <span className="tabular-nums font-mono text-[11px] text-slate-400">
                          {skill.years} {UI_COPY.arsenal.yrs[lang]} · {skill.level}%
                        </span>
                      </div>

                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{ duration: 0.7, ease: "easeOut" }}
                          className={`h-full rounded-full ${accent.bar}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
