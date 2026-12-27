"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Info, Layers, Users, X } from "lucide-react";
import type { DomainId, Language, Project } from "@/types/portfolio";
import { DOMAIN_LABELS, UI_COPY } from "@/data/profile";
import { ACCENT_STYLES } from "@/lib/accent";
import { assetPath } from "@/lib/assetPath";

interface ProjectsSectionProps {
  lang: Language;
  projects: Project[];
  activeDomain: DomainId;
  activeLanguage: string | null;
  onSelectDomain: (domain: DomainId) => void;
  onClearLanguage: () => void;
  onSelectProject: (project: Project) => void;
}

const DOMAIN_ORDER: DomainId[] = ["all", "backend", "ai", "fullstack", "mobile", "devops"];

export function ProjectsSection({
  lang,
  projects,
  activeDomain,
  activeLanguage,
  onSelectDomain,
  onClearLanguage,
  onSelectProject,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold tracking-widest text-cyber-green">
            {UI_COPY.projects.sectionTag[lang]}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">
            {UI_COPY.projects.title[lang]}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {UI_COPY.projects.subtitle[lang]}
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300">
            <Info className="h-3.5 w-3.5 shrink-0 text-cyber-cyan" />
            <span>{UI_COPY.projects.illustrativeNote[lang]}</span>
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-muted lg:self-auto">
          <Layers className="h-3.5 w-3.5 text-cyber-cyan" />
          <span className="tabular-nums font-bold text-white">{projects.length}</span>
          <span>{UI_COPY.projects.countLabel[lang]}</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {DOMAIN_ORDER.map((domain) => {
          const isActive = activeDomain === domain;
          return (
            <button
              key={domain}
              type="button"
              onClick={() => onSelectDomain(domain)}
              className={`rounded-xl border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                isActive
                  ? "border-cyber-green/70 bg-cyber-green/15 text-cyber-green shadow-[0_0_18px_rgba(0,255,163,0.18)]"
                  : "border-white/10 bg-white/[0.03] text-muted hover:border-cyber-cyan/40 hover:text-white"
              }`}
            >
              {DOMAIN_LABELS[domain][lang]}
            </button>
          );
        })}

        {activeLanguage && (
          <button
            type="button"
            onClick={onClearLanguage}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyber-purple/60 bg-cyber-purple/15 px-3.5 py-2 font-mono text-xs font-semibold text-[#E9D5FF] transition hover:bg-cyber-purple/25"
          >
            <span>{UI_COPY.projects.filterByLang[lang]}</span>
            <span className="text-white">{activeLanguage}</span>
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Project Grid — pure dossier cards, zero download/action clutter */}
      <div className="mt-9 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {projects.map((project, idx) => {
            const accent = ACCENT_STYLES[project.accent];
            return (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                role="button"
                tabIndex={0}
                className={`glass-panel group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 text-start transition-all duration-300 hover:-translate-y-1 ${accent.borderHover} ${accent.glow} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-green`}
              >
                {/* Cover Media — authentic 1280x720 production app screenshot */}
                <div className="overflow-hidden border-b border-white/10 bg-[#060B14]">
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={assetPath(`/images/${project.id}.png`)}
                      alt={project.title[lang]}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                  {/* Dedicated status strip beneath mockup — zero overlap */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/8 bg-[#070C17] px-3.5 py-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${accent.badge}`}
                      >
                        {project.code}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-slate-200">
                        <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                        {project.status[lang]}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        dir="ltr"
                        className="rounded-md border border-white/12 bg-black/45 px-2 py-0.5 font-mono text-[10px] font-bold"
                      >
                        <span className={accent.text}>{project.heroMetric.value}</span>
                      </span>
                      <span className="hidden items-center gap-1 font-mono text-[10px] text-slate-400 sm:inline-flex">
                        <Users className="h-3 w-3 text-cyber-cyan" />
                        {project.teamSize}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold leading-snug text-white transition-colors group-hover:text-cyber-green sm:text-xl">
                        {project.title[lang]}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-cyber-cyan/90">
                        {project.subtitle[lang]}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
                    {project.summary[lang]}
                  </p>

                  {/* Languages */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.primaryLanguages.map((tech) => (
                      <span
                        key={tech}
                        dir="ltr"
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Subtle inspect cue — pure read-only dossier trigger */}
                  <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-4 text-xs font-semibold">
                    <span className="text-muted transition-colors group-hover:text-white">
                      {UI_COPY.projects.inspectHint[lang]}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${accent.border} ${accent.bgSoft} ${accent.text} transition-transform group-hover:scale-110`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {projects.length === 0 && (
        <div className="mt-12 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-12 text-center">
          <p className="text-sm text-muted">{UI_COPY.projects.emptyState[lang]}</p>
          <button
            type="button"
            onClick={() => {
              onSelectDomain("all");
              onClearLanguage();
            }}
            className="mt-4 rounded-xl border border-cyber-green/40 bg-cyber-green/10 px-4 py-2 font-mono text-xs font-semibold text-cyber-green"
          >
            {UI_COPY.projects.clearFilter[lang]}
          </button>
        </div>
      )}
    </section>
  );
}
