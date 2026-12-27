"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  GitBranch,
  ImageIcon,
  Info,
  Maximize2,
  Shield,
  Users,
  Workflow,
  Wrench,
  X,
} from "lucide-react";
import type { Language, Project } from "@/types/portfolio";
import { DOMAIN_LABELS, UI_COPY } from "@/data/profile";
import { ACCENT_STYLES } from "@/lib/accent";
import { assetPath } from "@/lib/assetPath";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { ProjectMockup } from "./ProjectMockup";
import type { MockupVariant } from "./mockups/MockupPartA";

interface ProjectDossierModalProps {
  project: Project | null;
  lang: Language;
  onClose: () => void;
  onNavigate: (direction: "prev" | "next") => void;
}

type DossierTab = "overview" | "architecture" | "process" | "technical" | "team";

export function ProjectDossierModal({
  project,
  lang,
  onClose,
  onNavigate,
}: ProjectDossierModalProps) {
  const [activeTab, setActiveTab] = useState<DossierTab>("overview");
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveTab("overview");
    setSelectedImageIdx(0);
    setLightboxOpen(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) setLightboxOpen(false);
        else onClose();
      } else if (!lightboxOpen && e.key === "ArrowRight") {
        onNavigate(lang === "ar" ? "prev" : "next");
      } else if (!lightboxOpen && e.key === "ArrowLeft") {
        onNavigate(lang === "ar" ? "next" : "prev");
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, lightboxOpen, onClose, onNavigate, lang]);

  const tabs: { id: DossierTab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: UI_COPY.modal.tabs.overview[lang], icon: <ImageIcon className="h-4 w-4" /> },
    { id: "architecture", label: UI_COPY.modal.tabs.architecture[lang], icon: <GitBranch className="h-4 w-4" /> },
    { id: "process", label: UI_COPY.modal.tabs.process[lang], icon: <Workflow className="h-4 w-4" /> },
    { id: "technical", label: UI_COPY.modal.tabs.technical[lang], icon: <Code2 className="h-4 w-4" /> },
    { id: "team", label: UI_COPY.modal.tabs.team[lang], icon: <Users className="h-4 w-4" /> },
  ];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02050A]/85 p-2 backdrop-blur-md sm:p-4 md:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title[lang]}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative flex max-h-[93vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-cyber-cyan/30 shadow-[0_32px_90px_rgba(0,0,0,0.85),0_0_48px_rgba(0,229,255,0.1)]"
          >
            {/* Top Dossier Header */}
            {(() => {
              const accent = ACCENT_STYLES[project.accent];
              const isNewShotProject = [
                "modatrack",
                "winoptima",
                "labguard",
                "restopos",
                "yumgo",
                "madrasapro",
              ].includes(project.id);

              const mockupSlides: {
                kind: "screenshot" | "mockup";
                variant: MockupVariant;
                tag: { ar: string; en: string };
                caption: { ar: string; en: string };
              }[] = isNewShotProject
                ? [
                    {
                      kind: "screenshot",
                      variant: "main",
                      tag: { ar: "لقطة توضيحية للنظام", en: "ILLUSTRATIVE SCREENSHOT" },
                      caption: project.gallery[0]?.caption ?? project.subtitle,
                    },
                    {
                      kind: "mockup",
                      variant: "workflow",
                      tag: { ar: "سجل التطوير و CI", en: "GIT & CI PIPELINE" },
                      caption: {
                        ar: `ملخص أبرز التحسينات البرمجية وبنية المستودع لمشروع ${project.code} مع اجتياز الاختبارات الآلية.`,
                        en: `Key engineering commits and passing CI build checks inside the ${project.code} repository.`,
                      },
                    },
                  ]
                : [
                    {
                      kind: "screenshot",
                      variant: "main",
                      tag: { ar: "لقطة حقيقية للنظام", en: "LIVE APP SCREENSHOT" },
                      caption: project.gallery[0]?.caption ?? project.subtitle,
                    },
                    {
                      kind: "mockup",
                      variant: "secondary",
                      tag: { ar: "لوحة العمليات والتفاصيل", en: "OPERATIONS VIEW" },
                      caption: project.gallery[1]?.caption ?? project.summary,
                    },
                    {
                      kind: "mockup",
                      variant: "workflow",
                      tag: { ar: "سجل التطوير و CI", en: "GIT & CI PIPELINE" },
                      caption: {
                        ar: `ملخص أبرز التحسينات البرمجية وبنية المستودع لمشروع ${project.code} مع اجتياز الاختبارات الآلية.`,
                        en: `Key engineering commits and passing CI build checks inside the ${project.code} repository.`,
                      },
                    },
                  ];
              const activeSlide = mockupSlides[selectedImageIdx] ?? mockupSlides[0];

              return (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 bg-[#060B14]/95 px-5 py-4 sm:px-7">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-bold ${accent.badge}`}
                        >
                          {project.code}
                        </span>
                        <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                          {DOMAIN_LABELS[project.domain][lang]}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                          <Shield className="h-3.5 w-3.5 text-cyber-green" />
                          {UI_COPY.modal.dossierLabel[lang]}
                        </span>
                      </div>

                      <h2 className="mt-2.5 text-xl font-extrabold text-white sm:text-2xl">
                        {project.title[lang]}
                      </h2>
                      <p className="mt-1 text-sm text-cyber-cyan/90">
                        {project.subtitle[lang]}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-ink transition hover:border-cyber-green hover:text-cyber-green"
                      aria-label={UI_COPY.modal.close[lang]}
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Quick Metadata Strip */}
                  <div className="grid grid-cols-2 gap-3 border-b border-white/10 bg-[#070D19]/80 px-5 py-3 text-xs sm:grid-cols-4 sm:px-7">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        {UI_COPY.modal.roleLabel[lang]}
                      </span>
                      <span className="font-semibold text-ink">{project.role[lang]}</span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        {UI_COPY.modal.durationLabel[lang]}
                      </span>
                      <span className="font-semibold text-ink">{project.duration[lang]}</span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        {UI_COPY.modal.teamLabel[lang]}
                      </span>
                      <span dir="ltr" className="inline-block font-mono font-semibold text-cyber-cyan">
                        {project.teamSize}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        {UI_COPY.modal.yearLabel[lang]}
                      </span>
                      <span dir="ltr" className="inline-block font-mono font-semibold text-cyber-green">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Tabs Bar */}
                  <div className="flex gap-1.5 overflow-x-auto border-b border-white/10 bg-[#050A13] px-4 py-2.5 sm:px-7">
                    {tabs.map((tab) => {
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                            isActive
                              ? `${accent.border} ${accent.bgSoft} ${accent.text}`
                              : "border-transparent bg-transparent text-muted hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          {tab.icon}
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Scrollable Body */}
                  <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
                    {activeTab === "overview" && (
                      <div className="space-y-7">
                        {/* Gallery Showcase */}
                        <div>
                          <div className="mb-3 flex items-center justify-between">
                            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cyber-cyan">
                              {UI_COPY.modal.galleryHeading[lang]}
                            </h3>
                            <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                              {selectedImageIdx + 1} / {mockupSlides.length}
                            </span>
                          </div>
                          <p className="mb-3 flex items-center gap-1.5 text-xs text-slate-400">
                            <Info className="h-3.5 w-3.5 shrink-0 text-cyber-cyan/80" />
                            <span>{UI_COPY.projects.illustrativeNote[lang]}</span>
                          </p>

                          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#04070D]">
                            <div className="aspect-[16/9] w-full overflow-hidden">
                              {activeSlide.kind === "screenshot" ? (
                                <img
                                  src={assetPath(`/images/${project.id}.png`)}
                                  alt={activeSlide.caption[lang]}
                                  className="h-full w-full object-cover object-top"
                                />
                              ) : (
                                <ProjectMockup
                                  projectId={project.id}
                                  lang={lang}
                                  variant={activeSlide.variant}
                                />
                              )}
                            </div>
                            {/* Dedicated clean toolbar beneath mockup — zero overlap */}
                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#070D19] px-4 py-2.5">
                              <div className="flex min-w-0 items-center gap-2.5">
                                <span
                                  className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${accent.badge}`}
                                >
                                  {activeSlide.tag[lang]}
                                </span>
                                <p className="truncate text-xs font-medium text-slate-200">
                                  {activeSlide.caption[lang]}
                                </p>
                              </div>

                              <div className="flex shrink-0 items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSelectedImageIdx((prev) =>
                                      (prev - 1 + mockupSlides.length) % mockupSlides.length
                                    )
                                  }
                                  className="rounded-lg border border-white/15 bg-white/5 p-1.5 text-white transition hover:border-cyber-cyan hover:text-cyber-cyan"
                                  aria-label="Previous view"
                                >
                                  {lang === "ar" ? (
                                    <ChevronRight className="h-3.5 w-3.5" />
                                  ) : (
                                    <ChevronLeft className="h-3.5 w-3.5" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSelectedImageIdx((prev) => (prev + 1) % mockupSlides.length)
                                  }
                                  className="rounded-lg border border-white/15 bg-white/5 p-1.5 text-white transition hover:border-cyber-cyan hover:text-cyber-cyan"
                                  aria-label="Next view"
                                >
                                  {lang === "ar" ? (
                                    <ChevronLeft className="h-3.5 w-3.5" />
                                  ) : (
                                    <ChevronRight className="h-3.5 w-3.5" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setLightboxOpen(true)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono text-[10px] font-semibold text-white transition hover:border-cyber-green hover:text-cyber-green"
                                >
                                  <Maximize2 className="h-3 w-3" />
                                  <span>{UI_COPY.modal.zoomHint[lang]}</span>
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Thumbnails */}
                          <div className="mt-3 grid grid-cols-3 gap-3">
                            {mockupSlides.map((slide, idx) => (
                              <button
                                key={slide.variant}
                                type="button"
                                onClick={() => setSelectedImageIdx(idx)}
                                className={`group relative overflow-hidden rounded-xl border text-start transition ${
                                  selectedImageIdx === idx
                                    ? `${accent.border} ring-2 ring-cyber-cyan/50`
                                    : "border-white/10 opacity-70 hover:opacity-100"
                                }`}
                              >
                                <div dir="ltr" className="pointer-events-none relative aspect-[16/9] w-full overflow-hidden">
                                  {slide.kind === "screenshot" ? (
                                    <img
                                      src={assetPath(`/images/${project.id}.png`)}
                                      alt={slide.tag[lang]}
                                      className="h-full w-full object-cover object-top"
                                    />
                                  ) : (
                                    <div className="absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50">
                                      <ProjectMockup
                                        projectId={project.id}
                                        lang={lang}
                                        variant={slide.variant}
                                      />
                                    </div>
                                  )}
                                </div>
                                <span className="block border-t border-white/10 bg-[#080E1A] px-2 py-1.5 text-center font-mono text-[10px] text-slate-200">
                                  {slide.tag[lang]}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Problem Context */}
                        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cyber-green">
                            {UI_COPY.modal.contextHeading[lang]}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
                            {project.summary[lang]}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-muted">
                            {project.context[lang]}
                          </p>
                        </div>

                        {/* Metrics Grid */}
                        <div>
                          <h3 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-cyber-purple">
                            {UI_COPY.modal.keyMetricsHeading[lang]}
                          </h3>
                          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                            {project.metrics.map((metric) => {
                              const mAccent = ACCENT_STYLES[metric.accent];
                              return (
                                <div
                                  key={metric.value + metric.label.en}
                                  className={`rounded-xl border ${mAccent.border} ${mAccent.bgSoft} p-4`}
                                >
                                  <div
                                    dir="ltr"
                                    className={`tabular-nums font-mono text-xl font-bold sm:text-2xl ${mAccent.text} ${
                                      lang === "ar" ? "text-right" : "text-left"
                                    }`}
                                  >
                                    {metric.value}
                                  </div>
                                  <div className="mt-1 text-xs text-slate-300">
                                    {metric.label[lang]}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === "architecture" && (
                      <div className="space-y-6">
                        <div className="rounded-2xl border border-cyber-cyan/25 bg-cyber-cyan/5 p-5">
                          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cyber-cyan">
                            {UI_COPY.modal.archHeading[lang]}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-ink/90">
                            {project.architectureOverview[lang]}
                          </p>
                        </div>

                        <ArchitectureDiagram
                          nodes={project.archNodes}
                          edges={project.archEdges}
                        />

                        {/* Node Legend */}
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {project.archNodes.map((node) => {
                            const nAccent = ACCENT_STYLES[node.accent];
                            return (
                              <div
                                key={node.id}
                                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
                              >
                                <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${nAccent.dot}`} />
                                <div dir="ltr" className="min-w-0">
                                  <div className="font-mono text-xs font-bold text-white">
                                    {node.label}
                                  </div>
                                  <div className="mt-0.5 font-mono text-[11px] text-muted">
                                    {node.sub}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {activeTab === "process" && (
                      <div className="space-y-5">
                        <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cyber-green">
                          {UI_COPY.modal.processHeading[lang]}
                        </h3>

                        <div className="relative space-y-4">
                          {project.process.map((step, idx) => (
                            <div
                              key={step.phase}
                              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-cyber-cyan/40"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2.5">
                                  <span
                                    className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-bold ${accent.badge}`}
                                  >
                                    {step.phase}
                                  </span>
                                  <span className="font-mono text-xs text-slate-400">
                                    0{idx + 1} / 0{project.process.length}
                                  </span>
                                </div>
                                <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-[11px] text-cyber-cyan">
                                  {step.duration[lang]}
                                </span>
                              </div>

                              <h4 className="mt-3 text-base font-bold text-white sm:text-lg">
                                {step.title[lang]}
                              </h4>
                              <p className="mt-2 text-sm leading-relaxed text-muted">
                                {step.description[lang]}
                              </p>

                              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/8 pt-3.5">
                                <span className="text-xs font-semibold text-slate-400">
                                  {UI_COPY.modal.deliverablesLabel[lang]}
                                </span>
                                {step.deliverables.map((del) => (
                                  <span
                                    key={del.en}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyber-green/25 bg-cyber-green/8 px-2.5 py-1 text-xs text-[#A7F3D0]"
                                  >
                                    <CheckCircle2 className="h-3.5 w-3.5 text-cyber-green" />
                                    {del[lang]}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === "technical" && (
                      <div className="space-y-7">
                        {/* Pure Technical Bullet Notes */}
                        <div>
                          <h3 className="mb-3.5 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-cyber-green">
                            <Cpu className="h-4 w-4" />
                            {UI_COPY.modal.techDetailsHeading[lang]}
                          </h3>
                          <div className="grid gap-3">
                            {project.technicalDetails.map((detail, idx) => (
                              <div
                                key={detail.en}
                                className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.025] p-4"
                              >
                                <span className="mt-0.5 rounded-md border border-cyber-cyan/30 bg-cyber-cyan/10 px-2 py-0.5 font-mono text-[11px] font-bold text-cyber-cyan">
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                                <p className="text-sm leading-relaxed text-ink/90">
                                  {detail[lang]}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Code Snippet */}
                        <div>
                          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cyber-purple">
                              {UI_COPY.modal.codeHeading[lang]}
                            </h3>
                            <span className="text-xs text-muted">
                              {project.codeSnippet.caption[lang]}
                            </span>
                          </div>
                          <div
                            dir="ltr"
                            className="overflow-hidden rounded-2xl border border-cyber-purple/35 bg-[#050811]"
                          >
                            <div className="flex items-center justify-between border-b border-white/10 bg-[#0A1020] px-4 py-2.5 font-mono text-[11px]">
                              <span className="text-slate-200">{project.codeSnippet.filename}</span>
                              <span className="rounded bg-cyber-purple/18 px-2 py-0.5 uppercase text-[#D8B4FE]">
                                {project.codeSnippet.language}
                              </span>
                            </div>
                            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#D8F3FF] sm:text-[12.5px]">
                              <code>{project.codeSnippet.code}</code>
                            </pre>
                          </div>
                        </div>

                        {/* Engineering Challenges */}
                        <div>
                          <h3 className="mb-3.5 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-cyber-amber">
                            <AlertTriangle className="h-4 w-4" />
                            {UI_COPY.modal.challengesHeading[lang]}
                          </h3>
                          <div className="grid gap-4 md:grid-cols-2">
                            {project.challenges.map((ch) => (
                              <div
                                key={ch.title.en}
                                className="rounded-2xl border border-white/10 bg-white/[0.025] p-5"
                              >
                                <h4 className="text-base font-bold text-white">
                                  {ch.title[lang]}
                                </h4>
                                <div className="mt-3 space-y-2.5 text-xs leading-relaxed sm:text-sm">
                                  <div>
                                    <span className="font-mono text-[11px] font-bold text-rose-400">
                                      {UI_COPY.modal.problemLabel[lang]}:{" "}
                                    </span>
                                    <span className="text-muted">{ch.problem[lang]}</span>
                                  </div>
                                  <div>
                                    <span className="font-mono text-[11px] font-bold text-cyber-cyan">
                                      {UI_COPY.modal.solutionLabel[lang]}:{" "}
                                    </span>
                                    <span className="text-ink/90">{ch.solution[lang]}</span>
                                  </div>
                                  <div className="rounded-lg border border-cyber-green/30 bg-cyber-green/10 px-3 py-1.5 font-mono text-xs font-semibold text-cyber-green">
                                    {UI_COPY.modal.impactLabel[lang]}: {ch.impact[lang]}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === "team" && (
                      <div className="grid gap-7 lg:grid-cols-2">
                        {/* Team Composition */}
                        <div>
                          <h3 className="mb-3.5 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-cyber-cyan">
                            <Users className="h-4 w-4" />
                            {UI_COPY.modal.teamHeading[lang]}
                          </h3>
                          <div className="space-y-3">
                            {project.teamCredits.map((member) => (
                              <div
                                key={member.role.en}
                                className="flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4"
                              >
                                <div>
                                  <h4 className="text-sm font-bold text-white">
                                    {member.role[lang]}
                                  </h4>
                                  <p className="mt-1 text-xs leading-relaxed text-muted">
                                    {member.focus[lang]}
                                  </p>
                                </div>
                                <span
                                  dir="ltr"
                                  className={`shrink-0 rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${accent.badge}`}
                                >
                                  ×{member.count}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Stack Matrix */}
                        <div>
                          <h3 className="mb-3.5 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-cyber-green">
                            <Wrench className="h-4 w-4" />
                            {UI_COPY.modal.stackHeading[lang]}
                          </h3>
                          <div className="space-y-3.5">
                            {project.stack.map((group) => (
                              <div
                                key={group.category.en}
                                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                              >
                                <div className="mb-2.5 text-xs font-bold text-cyber-cyan">
                                  {group.category[lang]}
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {group.items.map((item) => (
                                    <span
                                      key={item}
                                      dir="ltr"
                                      className="rounded-lg border border-white/10 bg-black/45 px-3 py-1 font-mono text-xs text-slate-200"
                                    >
                                      {item}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer Project Switcher (No Download Buttons!) */}
                  <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#050912]/95 px-5 py-3.5 sm:px-7">
                    <button
                      type="button"
                      onClick={() => onNavigate("prev")}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-ink transition hover:border-cyber-cyan hover:text-cyber-cyan"
                    >
                      {lang === "ar" ? (
                        <ArrowRight className="h-4 w-4" />
                      ) : (
                        <ArrowLeft className="h-4 w-4" />
                      )}
                      <span>{UI_COPY.modal.prevProject[lang]}</span>
                    </button>

                    <span className="hidden font-mono text-[11px] text-slate-500 sm:inline">
                      ESC · ← →
                    </span>

                    <button
                      type="button"
                      onClick={() => onNavigate("next")}
                      className="inline-flex items-center gap-2 rounded-xl border border-cyber-green/40 bg-cyber-green/10 px-4 py-2 text-xs font-semibold text-cyber-green transition hover:border-cyber-green hover:bg-cyber-green/20"
                    >
                      <span>{UI_COPY.modal.nextProject[lang]}</span>
                      {lang === "ar" ? (
                        <ArrowLeft className="h-4 w-4" />
                      ) : (
                        <ArrowRight className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {/* Fullscreen Lightbox */}
                  <AnimatePresence>
                    {lightboxOpen && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
                        onClick={() => setLightboxOpen(false)}
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxOpen(false)}
                          className="absolute end-5 top-5 rounded-full border border-white/25 bg-black/80 p-2.5 text-white hover:border-cyber-green hover:text-cyber-green"
                          aria-label={UI_COPY.modal.close[lang]}
                        >
                          <X className="h-5 w-5" />
                        </button>
                        <div
                          className="w-full max-w-5xl space-y-3"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
                            {activeSlide.kind === "screenshot" ? (
                              <img
                                src={assetPath(`/images/${project.id}.png`)}
                                alt={activeSlide.caption[lang]}
                                className="h-full w-full object-cover object-top"
                              />
                            ) : (
                              <ProjectMockup
                                projectId={project.id}
                                lang={lang}
                                variant={activeSlide.variant}
                              />
                            )}
                          </div>
                          <p className="text-center text-sm text-slate-300">
                            {activeSlide.caption[lang]}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              );
            })()}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
