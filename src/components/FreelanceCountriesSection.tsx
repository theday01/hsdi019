"use client";

import { motion } from "framer-motion";
import { Globe2, MapPin } from "lucide-react";
import type { Language } from "@/types/portfolio";
import { FREELANCE_REGIONS, UI_COPY } from "@/data/profile";
import { ACCENT_STYLES } from "@/lib/accent";

interface FreelanceCountriesSectionProps {
  lang: Language;
}

export function FreelanceCountriesSection({ lang }: FreelanceCountriesSectionProps) {
  const totalCountries = FREELANCE_REGIONS.reduce(
    (sum, region) => sum + region.countries.length,
    0
  );

  return (
    <section
      id="global"
      className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold tracking-widest text-cyber-green">
            {UI_COPY.freelance.sectionTag[lang]}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">
            {UI_COPY.freelance.title[lang]}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {UI_COPY.freelance.subtitle[lang]}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-xl border border-cyber-green/35 bg-cyber-green/10 px-4 py-2 font-mono text-xs font-semibold text-cyber-green lg:self-auto">
          <Globe2 className="h-4 w-4" />
          <span className="tabular-nums font-bold text-white">{totalCountries}</span>
          <span>{lang === "ar" ? "دولة حول العالم" : "countries worldwide"}</span>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {FREELANCE_REGIONS.map((region, idx) => {
          const accent = ACCENT_STYLES[region.accent];
          return (
            <motion.div
              key={region.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className={`glass-panel flex flex-col rounded-2xl border ${accent.border} p-6 transition hover:-translate-y-0.5 ${accent.glow}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${accent.border} ${accent.bgSoft} ${accent.text}`}
                >
                  <MapPin className="h-4 w-4" />
                </span>
                <span
                  dir="ltr"
                  className={`rounded-md border px-2.5 py-0.5 font-mono text-[10px] font-bold ${accent.badge}`}
                >
                  {region.countries.length} {lang === "ar" ? "دول" : "countries"}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-white">
                {region.title[lang]}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                {region.subtitle[lang]}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {region.countries.map((country) => (
                  <span
                    key={country.code}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-black/45 px-3 py-1.5 text-xs font-medium text-slate-100 transition hover:border-white/30"
                  >
                    <span
                      dir="ltr"
                      className={`font-mono text-[10px] font-bold ${accent.text}`}
                    >
                      {country.code}
                    </span>
                    <span>{country[lang]}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
