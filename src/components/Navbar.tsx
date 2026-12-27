"use client";

import { useState, useEffect } from "react";
import { Languages, Menu, Moon, Sun, Terminal, X } from "lucide-react";
import type { Language } from "@/types/portfolio";
import { PROFILE, UI_COPY } from "@/data/profile";

interface NavbarProps {
  lang: Language;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onToggleLang: () => void;
  onOpenTerminal: () => void;
}

export function Navbar({
  lang,
  theme,
  onToggleTheme,
  onToggleLang,
  onOpenTerminal,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#projects", label: UI_COPY.nav.projects[lang] },
    { href: "#arsenal", label: UI_COPY.nav.arsenal[lang] },
    { href: "#timeline", label: UI_COPY.nav.timeline[lang] },
    { href: "#global", label: UI_COPY.nav.global[lang] },
    { href: "#contact", label: UI_COPY.nav.contact[lang] },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-cyber-cyan/20 bg-obsidian/88 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.55)]"
          : "border-b border-white/5 bg-obsidian/45 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-mono text-sm font-bold tracking-wider text-white"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-cyber-green/50 bg-cyber-green/10 text-cyber-green transition-shadow group-hover:shadow-[0_0_16px_rgba(0,255,163,0.45)]">
            <span className="text-xs">&gt;_</span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-[0.14em] text-white">
              {PROFILE.handle}
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[10px] font-medium text-cyber-green">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyber-green shadow-[0_0_8px_#00FFA3]" />
              v9.0 · 2017→2026
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-white/5 hover:text-cyber-cyan"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full border border-cyber-green/40 bg-cyber-green/12 px-2.5 py-1 text-[11px] font-semibold text-cyber-green transition hover:bg-cyber-green/20 lg:inline-flex"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-green opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyber-green" />
            </span>
            <span>{PROFILE.availableShort[lang]}</span>
          </a>

          <button
            type="button"
            onClick={onOpenTerminal}
            className="hidden items-center gap-1.5 rounded-lg border border-cyber-green/35 bg-cyber-green/10 px-3 py-1.5 font-mono text-xs font-semibold text-cyber-green transition hover:border-cyber-green hover:bg-cyber-green/18 sm:inline-flex"
            aria-label={UI_COPY.nav.terminal[lang]}
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>{UI_COPY.nav.terminal[lang]}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cyber-amber/35 bg-cyber-amber/10 text-cyber-amber transition hover:border-cyber-amber hover:bg-cyber-amber/20"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={
              theme === "dark"
                ? lang === "ar"
                  ? "الوضع النهاري"
                  : "Light Mode"
                : lang === "ar"
                ? "الوضع الليلي"
                : "Dark Mode"
            }
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyber-cyan/35 bg-cyber-cyan/10 px-3 py-1.5 font-mono text-xs font-semibold text-cyber-cyan transition hover:border-cyber-cyan hover:bg-cyber-cyan/20"
            aria-label="Toggle language"
          >
            <Languages className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "EN" : "AR"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-ink md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-obsidian/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink/90 hover:bg-white/5 hover:text-cyber-cyan"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenTerminal();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-cyber-green/40 bg-cyber-green/10 px-3 py-2.5 font-mono text-xs font-semibold text-cyber-green"
            >
              <Terminal className="h-4 w-4" />
              <span>{UI_COPY.hero.ctaTerminal[lang]}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
