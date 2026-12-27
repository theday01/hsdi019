"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, X } from "lucide-react";
import type { Language, Project } from "@/types/portfolio";
import { FREELANCE_REGIONS, PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { TIMELINE } from "@/data/skills";

interface TerminalModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onOpenProject: (project: Project) => void;
}

interface LogEntry {
  id: number;
  type: "input" | "output" | "error" | "accent";
  lines: string[];
}

export function TerminalModal({
  open,
  lang,
  onClose,
  onToggleLang,
  onToggleTheme,
  onOpenProject,
}: TerminalModalProps) {
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [history, setHistory] = useState<LogEntry[]>([
    {
      id: 1,
      type: "accent",
      lines: [
        "Hamza Saadi Interactive CLI v9.0 (Coding since 2017 · 500+ projects)",
        "Status: ● AVAILABLE FOR WORK IMMEDIATELY",
      ],
    },
    {
      id: 2,
      type: "output",
      lines: [
        "Type 'help' for all commands. Use ↑ / ↓ arrows for command history.",
      ],
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);

    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);
    const arg = args.join(" ");

    const append = (type: LogEntry["type"], lines: string[]) => {
      setHistory((prev) => [
        ...prev,
        { id: Date.now(), type: "input", lines: [`$ ${trimmed}`] },
        { id: Date.now() + 1, type, lines },
      ]);
    };

    switch (cmd) {
      case "help":
        append("output", [
          "─── PROFILE & STATUS ──────────────────────────────",
          "  whoami           -> Engineer profile (since 2017)",
          "  status           -> Live availability for work",
          "  uptime           -> Years of active coding",
          "  timeline         -> 2017 → 2026 career milestones",
          "  countries        -> 20 freelance client countries",
          "─── PROJECTS & SKILLS ─────────────────────────────",
          "  ls / projects    -> List all 14 case studies",
          "  open <id>        -> Open dossier (e.g. open modatrack)",
          "  skills           -> Full 16+ language stack matrix",
          "─── CONTACT & UTILITY ─────────────────────────────",
          "  contact          -> Email, WhatsApp, LinkedIn, GitHub",
          "  email            -> Print direct email address",
          "  thanks           -> Note of gratitude from Hamza",
          "  theme            -> Toggle Dark / Light mode",
          "  lang             -> Toggle Arabic RTL / English LTR",
          "  clear            -> Clear terminal screen",
          "  exit             -> Close CLI overlay",
        ]);
        break;
      case "whoami":
        append("output", [
          `${PROFILE.name.en} / حمزة سعدي`,
          "Started coding : 2017 (9+ years hands-on experience)",
          "Track Record   : 500+ projects delivered w/ a leading Moroccan tech firm",
          "Global Reach   : Freelance collaborations across 20 countries",
          "Availability   : ● AVAILABLE FOR WORK IMMEDIATELY",
        ]);
        break;
      case "status":
      case "available":
        append("accent", [
          "● STATUS: AVAILABLE FOR WORK IMMEDIATELY",
          "  Accepting: Full-Stack, Backend/ERP, Mobile, AI Automation & DevOps",
          `  Direct   : ${PROFILE.email} | WhatsApp ${PROFILE.whatsapp}`,
        ]);
        break;
      case "uptime":
      case "since":
        append("output", [
          "  Coding since : 2017-01-01",
          `  Experience   : ${new Date().getFullYear() - 2017}+ years in production`,
          "  Delivered    : 500+ real-world software projects",
          "  Stability    : 99.9% avg SLA across client environments",
        ]);
        break;
      case "timeline":
        append(
          "output",
          TIMELINE.map(
            (t) => `  [${t.year}]  ${t.role.en}\n                -> ${t.languages.join(", ")}`
          )
        );
        break;
      case "countries":
      case "global":
        append(
          "output",
          FREELANCE_REGIONS.map(
            (r) => `  ${r.title.en}:\n    ${r.countries.map((c) => `${c.en} (${c.code})`).join(" · ")}`
          )
        );
        break;
      case "ls":
      case "projects":
        append(
          "output",
          PROJECTS.map(
            (p) =>
              `  ${p.code}  ${p.id.padEnd(12, " ")} [${p.primaryLanguages.slice(0, 3).join(", ")}]  ${p.year}`
          )
        );
        break;
      case "skills":
      case "stack":
        append("output", [
          "  Web & APIs      : TypeScript/JS, PHP/Laravel, Next.js, React, Node.js,",
          "                    HTML5/CSS3/Sass/Tailwind, Ruby on Rails, GraphQL/REST",
          "  Backend & Data  : SQL (PostgreSQL/MySQL/SQL Server), C#/.NET 8, Go,",
          "                    Java/Spring Boot, C/C++, Kafka, Redis",
          "  Mobile          : Flutter/Dart, Kotlin, Swift, SQLite Offline Sync",
          "  Practical AI    : Python, FastAPI, PyTorch, OpenCV / OCR",
          "  Cloud & DevOps  : Rust, Bash/Shell Scripting, Docker, Kubernetes, Terraform, AWS",
        ]);
        break;
      case "email":
        append("accent", [
          `  Direct Email : ${PROFILE.email}`,
          `  Mailto Link  : mailto:${PROFILE.email}`,
        ]);
        break;
      case "contact":
        append("output", [
          `  Name     : ${PROFILE.name.en} / حمزة سعدي`,
          `  Email    : ${PROFILE.email}`,
          `  WhatsApp : ${PROFILE.whatsapp} (${PROFILE.whatsappUrl})`,
          `  LinkedIn : ${PROFILE.linkedin}`,
          `  GitHub   : ${PROFILE.github}`,
          `  Status   : ${PROFILE.availability.en}`,
        ]);
        break;
      case "thanks":
        append("accent", [
          "  Thank you sincerely for exploring my portfolio!",
          "  Built with love by Hamza Saadi — grateful to every client and team",
          "  I have collaborated with since 2017. Ready to build with you now.",
        ]);
        break;
      case "theme":
        onToggleTheme();
        append("accent", ["Toggled theme between Dark and Light mode."]);
        break;
      case "lang":
        onToggleLang();
        append("output", [
          `Switched interface language -> ${lang === "ar" ? "English (LTR)" : "Arabic (RTL)"}`,
        ]);
        break;
      case "open": {
        const match = PROJECTS.find(
          (p) => p.id.toLowerCase() === arg || p.code.toLowerCase() === arg
        );
        if (!match) {
          append("error", [
            `Project '${arg || "(empty)"}' not found. Run 'ls' for valid project IDs.`,
          ]);
        } else {
          append("output", [`Opening dossier ${match.code} (${match.id})...`]);
          setTimeout(() => {
            onClose();
            onOpenProject(match);
          }, 220);
        }
        break;
      }
      case "clear":
        setHistory([]);
        break;
      case "exit":
        onClose();
        break;
      default:
        append("error", [`Command not recognized: '${cmd}'. Type 'help' for options.`]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(next);
      setInput(cmdHistory[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(cmdHistory[next]);
      }
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive CLI Terminal"
        >
          <motion.div
            dir="ltr"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="terminal-keep-dark glass-panel flex h-[500px] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-cyber-green/45 bg-[#040810]/95 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(0,255,163,0.12)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#070D19] px-4 py-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-cyber-green">
                <Terminal className="h-4 w-4" />
                <span>{PROFILE.terminalUser} — interactive-cli v9.0</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-white/15 p-1 text-slate-400 hover:border-cyber-green hover:text-cyber-green"
                aria-label="Close terminal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Output */}
            <div className="flex-1 overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
              {history.map((entry) => (
                <div key={entry.id} className="mb-3">
                  {entry.lines.map((line, idx) => (
                    <div
                      key={idx}
                      className={
                        entry.type === "input"
                          ? "font-semibold text-cyber-green"
                          : entry.type === "accent"
                          ? "whitespace-pre-wrap text-cyber-cyan"
                          : entry.type === "error"
                          ? "text-rose-400"
                          : "whitespace-pre-wrap text-slate-200"
                      }
                    >
                      {line}
                    </div>
                  ))}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick Suggestion Pills */}
            <div className="flex flex-wrap gap-1.5 border-t border-white/8 bg-[#060B15] px-4 py-2 font-mono text-[11px]">
              {[
                "help",
                "status",
                "whoami",
                "ls",
                "skills",
                "countries",
                "timeline",
                "contact",
                "theme",
                "thanks",
                "lang",
              ].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="rounded border border-cyber-cyan/25 bg-cyber-cyan/8 px-2 py-0.5 text-cyber-cyan transition hover:border-cyber-green hover:text-cyber-green"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Input Line */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-[#050912] px-4 py-3 font-mono text-sm"
            >
              <span className="text-cyber-green">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type command (help, status, countries, open souqpos)..."
                className="flex-1 bg-transparent text-white placeholder:text-slate-600 focus:outline-none"
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
