"use client";

import { useEffect, useMemo, useState } from "react";
import type { DomainId, Language, Project } from "@/types/portfolio";
import { PROJECTS } from "@/data/projects";
import { CyberBackground } from "./CyberBackground";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ProjectsSection } from "./ProjectsSection";
import { ArsenalSection } from "./ArsenalSection";
import { TimelineSection } from "./TimelineSection";
import { FreelanceCountriesSection } from "./FreelanceCountriesSection";
import { PrinciplesSection } from "./PrinciplesSection";
import { ContactSection } from "./ContactSection";
import { ProjectDossierModal } from "./ProjectDossierModal";
import { TerminalModal } from "./TerminalModal";

export function PortfolioApp() {
  const [lang, setLang] = useState<Language>("ar");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeDomain, setActiveDomain] = useState<DomainId>("all");
  const [activeLanguage, setActiveLanguage] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [terminalOpen, setTerminalOpen] = useState(false);

  // Sync HTML lang + dir + theme cleanly for instant RTL/LTR and Dark/Light switching
  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio_lang");
    if (saved === "ar" || saved === "en") {
      setLang(saved);
    }
    const savedTheme = window.localStorage.getItem("portfolio_theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem("portfolio_lang", lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio_theme", theme);
  }, [theme]);

  // Global Ctrl+K / Cmd+K terminal launcher
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const domainMatch = activeDomain === "all" || project.domain === activeDomain;
      if (!domainMatch) return false;
      if (!activeLanguage) return true;

      const token = activeLanguage.toLowerCase();
      return (
        project.primaryLanguages.some((l) => l.toLowerCase().includes(token)) ||
        project.stack.some((group) =>
          group.items.some((item) => item.toLowerCase().includes(token))
        )
      );
    });
  }, [activeDomain, activeLanguage]);

  const toggleLanguage = () => setLang((prev) => (prev === "ar" ? "en" : "ar"));
  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const handleFilterByLanguage = (token: string) => {
    setActiveLanguage((prev) => (prev === token ? null : token));
    setActiveDomain("all");
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleNavigateProject = (direction: "prev" | "next") => {
    if (!selectedProject) return;
    const pool = filteredProjects.length > 0 ? filteredProjects : PROJECTS;
    const currentIdx = pool.findIndex((p) => p.id === selectedProject.id);
    if (currentIdx === -1) return;
    const nextIdx =
      direction === "next"
        ? (currentIdx + 1) % pool.length
        : (currentIdx - 1 + pool.length) % pool.length;
    setSelectedProject(pool[nextIdx]);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CyberBackground />

      <Navbar
        lang={lang}
        theme={theme}
        onToggleTheme={toggleTheme}
        onToggleLang={toggleLanguage}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <main>
        <HeroSection
          lang={lang}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <ProjectsSection
          lang={lang}
          projects={filteredProjects}
          activeDomain={activeDomain}
          activeLanguage={activeLanguage}
          onSelectDomain={setActiveDomain}
          onClearLanguage={() => setActiveLanguage(null)}
          onSelectProject={setSelectedProject}
        />

        <ArsenalSection
          lang={lang}
          activeLanguage={activeLanguage}
          onFilterByLanguage={handleFilterByLanguage}
        />

        <TimelineSection lang={lang} />

        <FreelanceCountriesSection lang={lang} />

        <PrinciplesSection lang={lang} />

        <ContactSection
          lang={lang}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
      </main>

      <ProjectDossierModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateProject}
      />

      <TerminalModal
        open={terminalOpen}
        lang={lang}
        onClose={() => setTerminalOpen(false)}
        onToggleLang={toggleLanguage}
        onToggleTheme={toggleTheme}
        onOpenProject={(proj) => setSelectedProject(proj)}
      />
    </div>
  );
}
