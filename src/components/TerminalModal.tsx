"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, X } from "lucide-react";
import type { Language, Project } from "@/types/portfolio";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

interface TerminalModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
  onToggleLang: () => void;
  onOpenProject: (project: Project) => void;
}

interface LogEntry {
  id: number;
  type: "input" | "output" | "error";
  lines: string[];
}

export function TerminalModal({
  open,
  lang,
  onClose,
  onToggleLang,
  onOpenProject,
}: TerminalModalProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<LogEntry[]>([
    {
      id: 1,
      type: "output",
      lines: [
        "Hamza Saadi Interactive Dossier CLI v7.0",
        "Type 'help' to list available commands. Try 'ls' or 'open souqpos'.",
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
          "Available commands:",
          "  whoami           -> Engineer profile & core focus",
          "  ls / projects    -> List all 8 technical dossiers",
          "  open <id>        -> Launch project dossier (e.g. open souqpos)",
          "  skills           -> Show polyglot stack matrix",
          "  contact          -> Display contact channel",
          "  lang             -> Toggle Arabic RTL / English LTR",
          "  clear            -> Clear terminal output",
          "  exit             -> Close CLI overlay",
        ]);
        break;
      case "whoami":
        append("output", [
          `${PROFILE.name.en} (7+ yrs)`,
          "Track Record: 500+ projects delivered with a leading Moroccan tech firm",
          "Sectors: E-Commerce/POS | ERP/HR SaaS | Payments | Delivery | Health | EdTech | AI",
        ]);
        break;
      case "ls":
      case "projects":
        append(
          "output",
          PROJECTS.map(
            (p) =>
              `  ${p.code}  ${p.id.padEnd(14, " ")} [${p.primaryLanguages.slice(0, 3).join(", ")}]  ${p.year}`
          )
        );
        break;
      case "skills":
        append("output", [
          "  Web / E-Commerce: TypeScript, Next.js, React, Node.js, Redis",
          "  ERP / Pay / Med : C#/.NET 8, Go, Java/Spring Boot, PostgreSQL, Kafka",
          "  Delivery Mobile : Flutter/Dart, Kotlin, Swift, SQLite (Offline)",
          "  Practical AI    : Python, FastAPI, PyTorch, OpenCV, OCR",
          "  Cloud / Ops     : Rust, Docker, Kubernetes, Terraform, AWS",
        ]);
        break;
      case "contact":
        append("output", [
          `  Name     : ${PROFILE.name.en} / حمزة سعدي`,
          `  WhatsApp : ${PROFILE.whatsapp} (${PROFILE.whatsappUrl})`,
          `  LinkedIn : ${PROFILE.linkedin}`,
          `  GitHub   : ${PROFILE.github}`,
          `  Status   : ${PROFILE.availability.en}`,
        ]);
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
            `Dossier '${arg || "(empty)"}' not found. Run 'ls' for valid project IDs.`,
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
            className="glass-panel flex h-[480px] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-cyber-green/45 bg-[#040810]/95 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(0,255,163,0.12)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#070D19] px-4 py-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-cyber-green">
                <Terminal className="h-4 w-4" />
                <span>{PROFILE.terminalUser} — interactive-cli</span>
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
              {["ls", "whoami", "skills", "open souqpos", "open mizanerp", "open wassel", "lang"].map(
                (cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runCommand(cmd)}
                    className="rounded border border-cyber-cyan/25 bg-cyber-cyan/8 px-2 py-0.5 text-cyber-cyan transition hover:border-cyber-green hover:text-cyber-green"
                  >
                    {cmd}
                  </button>
                )
              )}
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
                placeholder="type command (help, ls, open souqpos)..."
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
