"use client";

import { CheckCircle2, GitBranch, GitCommitHorizontal, Terminal } from "lucide-react";
import type { Language } from "@/types/portfolio";
import {
  ChromeBar,
  MizanErpMockup,
  PayBridgeMockup,
  SouqPosMockup,
  WasselMockup,
  type MockupVariant,
} from "./mockups/MockupPartA";
import {
  DirasaLmsMockup,
  DocuMindMockup,
  EdgeGateMockup,
  ShifaCareMockup,
} from "./mockups/MockupPartB";

interface ProjectMockupProps {
  projectId: string;
  lang: Language;
  variant?: MockupVariant;
}

const COMMIT_LOGS: Record<string, { repo: string; stack: string; commits: string[] }> = {
  souqpos: {
    repo: "souqpos-core",
    stack: "TypeScript · Next.js · Postgres",
    commits: [
      "feat(pos): offline IndexedDB receipt queue",
      "fix(stock): atomic UPDATE WHERE qty >= n",
      "perf(search): pg_trgm Arabic/French index",
    ],
  },
  mizanerp: {
    repo: "mizanerp-api",
    stack: "C# · .NET 8 · PostgreSQL RLS",
    commits: [
      "feat(billing): gapless per-tenant FAC numbering",
      "sec(tenant): enforce Postgres RLS isolation",
      "feat(pdf): Arabic/French TVA invoice template",
    ],
  },
  paybridge: {
    repo: "paybridge-go",
    stack: "Go 1.23 · Kafka · Redis",
    commits: [
      "sec(webhook): constant-time HMAC-SHA256 check",
      "fix(ledger): dedupe provider_tx_id callbacks",
      "feat(reconcile): daily CMI & COD CSV diff job",
    ],
  },
  wassel: {
    repo: "wassel-mobile",
    stack: "Flutter · Kotlin · Swift",
    commits: [
      "feat(gps): 25m distance-filtered BG batching",
      "feat(cod): offline SQLite OTP delivery proof",
      "fix(android): foreground shift notification",
    ],
  },
  shifacare: {
    repo: "shifacare-server",
    stack: "Java 21 · Spring Boot 3",
    commits: [
      "feat(db): GiST exclusion against slot overlap",
      "sec(emr): audit trail on patient chart opens",
      "feat(sms): automated 24h appointment reminder",
    ],
  },
  dirasalms: {
    repo: "dirasa-lms",
    stack: "Next.js · Python · Redis",
    commits: [
      "sec(hls): signed 180s stream playback tokens",
      "feat(exam): server-side Redis countdown timer",
      "feat(cert): QR-verifiable PDF certificates",
    ],
  },
  documind: {
    repo: "documind-ocr",
    stack: "Python · FastAPI · OpenCV",
    commits: [
      "feat(cv): perspective deskew for phone scans",
      "feat(rules): HT + TVA == TTC auto-checksum",
      "feat(bot): live order lookup + human handoff",
    ],
  },
  edgegate: {
    repo: "edgegate-ops",
    stack: "Rust · Docker · Terraform",
    commits: [
      "feat(proxy): in-memory token-bucket limiter",
      "ops(backup): nightly encrypted S3 DB dumps",
      "fix(logs): max-size rotation prevents disk full",
    ],
  },
  modatrack: {
    repo: "modatrack-apparel",
    stack: "C# · .NET 8 · SQL · RFID",
    commits: [
      "feat(rfid): sliding-window EPC tag deduplication",
      "perf(sql): covering index for 34-branch size matrix",
      "feat(stock): auto size-gap replenishment orders",
    ],
  },
  winoptima: {
    repo: "winoptima-desktop",
    stack: "C# WPF · C++ Win32",
    commits: [
      "sec(clean): strict allowlist skips user documents",
      "feat(backup): auto System Restore Point pre-clean",
      "perf(scan): async parallel SSD cache traversal",
    ],
  },
  labguard: {
    repo: "labguard-win",
    stack: "Rust · C++ · PowerShell",
    commits: [
      "sec(gate): hard-block bare-metal host execution",
      "feat(snap): SHA-256 policy backup & --restore",
      "feat(timer): 120m watchdog auto re-lock task",
    ],
  },
  restopos: {
    repo: "restopos-kds",
    stack: "TypeScript · PHP/Laravel · SQL",
    commits: [
      "feat(kds): live WebSocket kitchen prep timers",
      "feat(bill): remainder-safe even & item split math",
      "fix(print): persistent LAN ESC/POS retry queue",
    ],
  },
  yumgo: {
    repo: "yumgo-delivery",
    stack: "Flutter · Kotlin · Node.js",
    commits: [
      "feat(geo): PostGIS 3km nearest-rider dispatch",
      "feat(kitchen): repeating alert with 120s escalation",
      "feat(eta): live prep-time + road duration sum",
    ],
  },
  madrasapro: {
    repo: "madrasapro-school",
    stack: "PHP/Laravel · TypeScript · Flutter",
    commits: [
      "feat(cycles): polymorphic nursery/primary/middle grades",
      "perf(pdf): queue 640 AR/FR bulletins in 18 sec",
      "feat(parent): bus boarding & daily crèche alerts",
    ],
  },
};

function EngineeringWorkflowMockup({
  projectId,
  lang,
}: {
  projectId: string;
  lang: Language;
}) {
  const info = COMMIT_LOGS[projectId] ?? COMMIT_LOGS.souqpos;
  return (
    <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
      <ChromeBar title={`git/${info.repo} — main`} badge="CI PASSED" badgeColor="emerald" />
      <div className="flex flex-1 flex-col justify-between gap-2.5 p-3 font-mono text-[9.5px]">
        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0d1524] px-2.5 py-1.5">
          <span className="flex items-center gap-1.5 text-cyan-300">
            <GitBranch className="h-3.5 w-3.5" />
            {info.repo}
          </span>
          <span className="text-slate-400">{info.stack}</span>
        </div>

        <div className="space-y-1.5 rounded-lg border border-white/10 bg-[#060b14] p-2.5">
          {info.commits.map((c) => (
            <div key={c} className="flex items-center gap-2 text-slate-200">
              <GitCommitHorizontal className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="truncate">{c}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1.5 text-[9px] text-emerald-300">
          <span className="flex items-center gap-1.5">
            <Terminal className="h-3 w-3" />
            {lang === "ar" ? "الاختبارات والبناء الآلي ناجح" : "Tests & Production Build Green"}
          </span>
          <CheckCircle2 className="h-3.5 w-3.5" />
        </div>
      </div>
    </div>
  );
}

export function ProjectMockup({
  projectId,
  lang,
  variant = "main",
}: ProjectMockupProps) {
  if (variant === "workflow") {
    return <EngineeringWorkflowMockup projectId={projectId} lang={lang} />;
  }

  // For the 6 newly added projects, secondary slide uses the crisp workflow view fallback
  if (
    ["modatrack", "winoptima", "labguard", "restopos", "yumgo", "madrasapro"].includes(
      projectId
    )
  ) {
    return <EngineeringWorkflowMockup projectId={projectId} lang={lang} />;
  }

  switch (projectId) {
    case "souqpos":
      return <SouqPosMockup lang={lang} variant={variant} />;
    case "mizanerp":
      return <MizanErpMockup lang={lang} variant={variant} />;
    case "paybridge":
      return <PayBridgeMockup lang={lang} variant={variant} />;
    case "wassel":
      return <WasselMockup lang={lang} variant={variant} />;
    case "shifacare":
      return <ShifaCareMockup lang={lang} variant={variant} />;
    case "dirasalms":
      return <DirasaLmsMockup lang={lang} variant={variant} />;
    case "documind":
      return <DocuMindMockup lang={lang} variant={variant} />;
    case "edgegate":
      return <EdgeGateMockup lang={lang} variant={variant} />;
    default:
      return <SouqPosMockup lang={lang} variant={variant} />;
  }
}
