"use client";

import {
  Activity,
  Bot,
  Calendar,
  CheckCircle2,
  Clock,
  FileSearch,
  GraduationCap,
  Lock,
  Play,
  Server,
  Shield,
  Stethoscope,
  HardDrive,
} from "lucide-react";
import type { Language } from "@/types/portfolio";
import { ChromeBar } from "./MockupPartA";

interface MockupProps {
  lang: Language;
  variant: "main" | "secondary" | "workflow";
}

/* 5. ShifaCare — Clinic Booking & Patient Records */
export function ShifaCareMockup({ lang, variant }: MockupProps) {
  if (variant === "secondary") {
    return (
      <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
        <ChromeBar title="shifacare.ma/patients/chart-4821" badge="EMR ENCRYPTED" badgeColor="purple" />
        <div className="flex flex-1 flex-col gap-2.5 p-3 text-[10px]">
          <div className="flex items-center justify-between rounded-lg border border-purple-500/30 bg-purple-500/10 p-2.5">
            <div className="flex items-center gap-2">
              <Stethoscope className="h-4 w-4 text-purple-300" />
              <div>
                <div className="font-bold text-white">{lang === "ar" ? "ملف المريض #4821" : "Patient Chart #4821"}</div>
                <div className="text-[9px] text-purple-200/80">
                  {lang === "ar" ? "وصول مسجّل للطبيب فقط (Audit Log)" : "Doctor-only encrypted access logged"}
                </div>
              </div>
            </div>
            <Lock className="h-3.5 w-3.5 text-purple-300" />
          </div>
          <div className="grid flex-1 grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/10 bg-[#0d1524] p-2.5">
              <div className="font-semibold text-cyan-300">{lang === "ar" ? "آخر الزيارات" : "Recent Visits"}</div>
              <div className="mt-2 space-y-1.5 font-mono text-[9px] text-slate-300">
                <div>14 Oct — Follow-up OK</div>
                <div>28 Sep — Lab Review</div>
                <div>04 Aug — Consultation</div>
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#0d1524] p-2.5">
              <div className="font-semibold text-emerald-300">{lang === "ar" ? "التذكيرات الآلية" : "SMS Reminders"}</div>
              <div className="mt-2 space-y-1.5 text-[9px] text-slate-300">
                <div className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-emerald-400" /> 24h Alert Sent</div>
                <div className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-emerald-400" /> Confirmed by Patient</div>
                <div className="text-slate-500">No-shows: -41%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
      <ChromeBar title="shifacare.ma/reception/today" badge="38 CLINICS" badgeColor="purple" />
      <div className="grid flex-1 grid-cols-12 gap-2.5 p-3 text-[10px]">
        <div className="col-span-7 flex flex-col gap-1.5 rounded-xl border border-white/10 bg-[#0c1322] p-2.5">
          <div className="flex items-center justify-between border-b border-white/10 pb-1.5 font-semibold text-white">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3 w-3 text-purple-400" />
              {lang === "ar" ? "جدول المواعيد — د. نادية" : "Schedule — Dr. Nadia"}
            </span>
            <span className="font-mono text-[8.5px] text-emerald-300">0 Overlap</span>
          </div>
          {[
            { time: "09:00", pat: lang === "ar" ? "استشارة عادية" : "General Visit", st: "DONE" },
            { time: "09:30", pat: lang === "ar" ? "متابعة تحاليل" : "Lab Follow-Up", st: "IN ROOM" },
            { time: "10:00", pat: lang === "ar" ? "فحص دوري" : "Routine Check", st: "WAITING" },
            { time: "10:30", pat: lang === "ar" ? "موعد متاح" : "Open Slot", st: "FREE" },
          ].map((s) => (
            <div key={s.time} className="flex items-center justify-between rounded-lg bg-white/[0.03] px-2 py-1.5">
              <span className="font-mono text-[9px] text-cyan-300">{s.time}</span>
              <span className="text-slate-200">{s.pat}</span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-[8px] ${
                  s.st === "IN ROOM"
                    ? "bg-purple-500/25 text-purple-200"
                    : s.st === "DONE"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : s.st === "FREE"
                    ? "bg-white/10 text-slate-400"
                    : "bg-amber-500/20 text-amber-300"
                }`}
              >
                {s.st}
              </span>
            </div>
          ))}
        </div>

        <div className="col-span-5 flex flex-col justify-between gap-2">
          <div className="rounded-xl border border-white/10 bg-[#0d1524] p-2.5">
            <div className="text-[9px] text-slate-400">{lang === "ar" ? "في قاعة الانتظار" : "Waiting Room"}</div>
            <div className="mt-1 font-mono text-xl font-bold text-purple-300">4</div>
            <div className="text-[9px] text-emerald-300">Avg wait: 11 min</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0d1524] p-2.5">
            <div className="flex items-center gap-1 text-[9px] text-slate-400">
              <Clock className="h-3 w-3 text-cyan-400" />
              {lang === "ar" ? "قفل تداخل المواعيد" : "GiST Slot Guard"}
            </div>
            <div className="mt-1 font-mono text-[9.5px] text-cyan-200">
              EXCLUDE (doctor_id, slot_range)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 6. DirasaLMS — E-Learning & Automated Testing */
export function DirasaLmsMockup({ lang, variant }: MockupProps) {
  if (variant === "secondary") {
    return (
      <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
        <ChromeBar title="dirasa.edu/exams/attempt-904" badge="SERVER TIMER" badgeColor="cyan" />
        <div className="flex flex-1 flex-col gap-2.5 p-3 text-[10px]">
          <div className="flex items-center justify-between rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1.5 font-mono text-[9.5px]">
            <span className="text-cyan-200">Question 14 / 20 · Autosaved</span>
            <span className="font-bold text-amber-300">12:41 LEFT</span>
          </div>
          <div className="flex-1 rounded-lg border border-white/10 bg-[#0c1322] p-2.5">
            <div className="font-semibold text-white">
              {lang === "ar" ? "نتائج آخر اختبار للدفعة" : "Latest Cohort Exam Results"}
            </div>
            <div className="mt-2.5 space-y-2">
              {[
                { label: lang === "ar" ? "ممتاز (85%–100%)" : "Distinction (85%+)", pct: 46, c: "bg-emerald-400" },
                { label: lang === "ar" ? "جيد (65%–84%)" : "Proficient (65–84%)", pct: 39, c: "bg-cyan-400" },
                { label: lang === "ar" ? "يحتاج مراجعة" : "Needs Review", pct: 15, c: "bg-amber-400" },
              ].map((b) => (
                <div key={b.label} className="space-y-0.5 text-[9px]">
                  <div className="flex justify-between text-slate-300">
                    <span>{b.label}</span>
                    <span className="font-mono">{b.pct}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className={`h-full rounded-full ${b.c}`} style={{ width: `${b.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
      <ChromeBar title="dirasa.edu/course/fullstack-track" badge="9,800 STUDENTS" badgeColor="cyan" />
      <div className="grid flex-1 grid-cols-12 gap-2.5 p-3 text-[10px]">
        {/* Video Player Area */}
        <div className="col-span-7 flex flex-col justify-between overflow-hidden rounded-xl border border-cyan-500/25 bg-gradient-to-br from-[#0e1b30] via-[#0a1220] to-[#081520] p-3">
          <div className="flex items-center justify-between text-[8.5px] text-slate-300">
            <span className="rounded bg-black/50 px-1.5 py-0.5 font-mono text-cyan-300">HLS 1080p</span>
            <span className="font-mono opacity-60">WM: stu_2091@dirasa</span>
          </div>
          <div className="my-3 flex items-center justify-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/50 bg-cyan-400/20 text-cyan-200">
              <Play className="h-4 w-4 fill-current" />
            </div>
          </div>
          <div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-[64%] rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
            </div>
            <div className="mt-1 flex justify-between font-mono text-[8.5px] text-slate-400">
              <span>14:22 / 22:15</span>
              <span className="text-emerald-300">QR Cert Ready</span>
            </div>
          </div>
        </div>

        {/* Module List */}
        <div className="col-span-5 flex flex-col gap-1.5 rounded-xl border border-white/10 bg-[#0b1322] p-2">
          <div className="flex items-center gap-1.5 border-b border-white/10 pb-1 font-semibold text-white">
            <GraduationCap className="h-3.5 w-3.5 text-cyan-400" />
            {lang === "ar" ? "وحدات الدورة" : "Course Modules"}
          </div>
          {[
            { t: "01. API Basics", done: true },
            { t: "02. Auth & Roles", done: true },
            { t: "03. Live Quiz #1", done: false },
            { t: "04. Final Exam", done: false },
          ].map((m) => (
            <div key={m.t} className="flex items-center justify-between rounded-lg bg-white/[0.03] px-2 py-1.5 text-[9px]">
              <span className="truncate text-slate-200">{m.t}</span>
              <CheckCircle2
                className={`h-3 w-3 shrink-0 ${m.done ? "text-emerald-400" : "text-slate-600"}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 7. DocuMind — Practical Invoice OCR & Support Bot */
export function DocuMindMockup({ lang, variant }: MockupProps) {
  if (variant === "secondary") {
    return (
      <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
        <ChromeBar title="documind.app/support-assistant" badge="AUTO-RESOLVED 58%" badgeColor="purple" />
        <div className="flex flex-1 flex-col justify-between gap-2 p-3 text-[9.5px]">
          <div className="space-y-2">
            <div className="max-w-[82%] rounded-xl rounded-ts-sm border border-white/10 bg-[#10182a] px-3 py-1.5 text-slate-200">
              {lang === "ar" ? "فين وصل الطلب ديالي رقم #WS-842؟" : "Where is my order #WS-842?"}
            </div>
            <div className="ms-auto max-w-[88%] rounded-xl rounded-te-sm border border-purple-500/35 bg-purple-500/15 px-3 py-2 text-purple-100">
              <div className="mb-1 flex items-center gap-1 font-mono text-[8.5px] text-purple-300">
                <Bot className="h-3 w-3" /> Order Lookup Verified
              </div>
              {lang === "ar"
                ? "الطلب #WS-842 مع المندوب الآن في المعاريف (وقت الوصول المتوقع: 6 دقائق)."
                : "Order #WS-842 is out for delivery in Maarif (ETA: ~6 minutes)."}
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5 font-mono text-[8.5px] text-slate-400">
            <span>Arabic / French / Darija Intent</span>
            <span className="text-emerald-300">Human Handoff Ready</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
      <ChromeBar title="documind.app/ocr/review-queue" badge="96.4% ACCURACY" badgeColor="purple" />
      <div className="grid flex-1 grid-cols-12 gap-2.5 p-3 text-[10px]">
        {/* Scanned Invoice Mock */}
        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-white/15 bg-[#0f172a] p-2.5">
          <div className="flex items-center justify-between border-b border-white/10 pb-1 font-mono text-[8.5px] text-slate-400">
            <span className="flex items-center gap-1">
              <FileSearch className="h-3 w-3 text-purple-400" /> scan_481.jpg
            </span>
            <span className="text-emerald-300">Deskewed</span>
          </div>
          <div className="my-2 space-y-1.5 font-mono text-[8.5px]">
            <div className="rounded border border-emerald-400/50 bg-emerald-500/10 px-1.5 py-0.5 text-emerald-200">
              ICE: 001928475000081
            </div>
            <div className="h-1.5 w-4/5 rounded bg-slate-700" />
            <div className="h-1.5 w-3/5 rounded bg-slate-700" />
            <div className="rounded border border-cyan-400/50 bg-cyan-500/10 px-1.5 py-0.5 text-cyan-200">
              HT: 4,000.00 MAD
            </div>
            <div className="rounded border border-amber-400/50 bg-amber-500/10 px-1.5 py-0.5 text-amber-200">
              TTC: 4,800.00 MAD
            </div>
          </div>
          <div className="font-mono text-[8px] text-slate-500">OpenCV Threshold OK</div>
        </div>

        {/* Extracted Fields Table */}
        <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/10 bg-[#0b1322] p-2.5">
          <div className="space-y-1.5 font-mono text-[9px]">
            <div className="mb-1 flex items-center justify-between font-sans font-semibold text-white">
              <span>{lang === "ar" ? "البيانات المستخرجة" : "Extracted Fields"}</span>
              <span className="text-[8.5px] text-emerald-300">HT+TVA = TTC ✓</span>
            </div>
            {[
              { k: "Supplier", v: "Sodimac SARL", conf: "99%" },
              { k: "Date", v: "2025-11-18", conf: "98%" },
              { k: "Subtotal HT", v: "4,000.00", conf: "97%" },
              { k: "TVA (20%)", v: "800.00", conf: "96%" },
              { k: "Total TTC", v: "4,800.00", conf: "99%" },
            ].map((f) => (
              <div key={f.k} className="flex items-center justify-between rounded bg-white/[0.03] px-2 py-1">
                <span className="text-slate-400">{f.k}</span>
                <span className="text-white">{f.v}</span>
                <span className="text-emerald-300">{f.conf}</span>
              </div>
            ))}
          </div>
          <div className="mt-1.5 rounded bg-purple-500/20 py-1 text-center font-mono text-[8.5px] font-bold text-purple-200">
            {lang === "ar" ? "اعتماد المسودة ← ERP" : "APPROVE DRAFT → ERP"}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 8. EdgeGate & Ops — Rust API Gateway & Hosting Fleet */
export function EdgeGateMockup({ lang, variant }: MockupProps) {
  if (variant === "secondary") {
    return (
      <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
        <ChromeBar title="ops.internal/backups/nightly" badge="ALL VERIFIED" badgeColor="amber" />
        <div className="flex flex-1 flex-col gap-2 p-3 text-[9.5px]">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/10 bg-[#0d1524] p-2">
              <div className="flex items-center gap-1 text-slate-400">
                <HardDrive className="h-3 w-3 text-amber-400" />
                {lang === "ar" ? "النسخ الاحتياطي" : "Nightly S3"}
              </div>
              <div className="mt-1 font-mono text-xs font-bold text-emerald-300">100% OK</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#0d1524] p-2">
              <div className="flex items-center gap-1 text-slate-400">
                <Shield className="h-3 w-3 text-cyan-400" /> SSL Renewals
              </div>
              <div className="mt-1 font-mono text-xs font-bold text-cyan-300">Auto-TLS</div>
            </div>
          </div>
          <div className="flex-1 divide-y divide-white/5 overflow-hidden rounded-lg border border-white/10 bg-[#0b1322] font-mono text-[9px]">
            {[
              { app: "souqpos-prod", size: "1.4 GB", time: "02:00 UTC", ok: "OK" },
              { app: "mizanerp-prod", size: "2.1 GB", time: "02:08 UTC", ok: "OK" },
              { app: "shifacare-db", size: "890 MB", time: "02:14 UTC", ok: "OK" },
            ].map((b) => (
              <div key={b.app} className="flex items-center justify-between px-2.5 py-2">
                <span className="text-slate-200">{b.app}</span>
                <span className="text-slate-400">{b.size}</span>
                <span className="text-slate-500">{b.time}</span>
                <span className="text-emerald-300">{b.ok}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
      <ChromeBar title="edgegate.internal/fleet" badge="500+ SERVICES" badgeColor="amber" />
      <div className="flex flex-1 flex-col gap-2.5 p-3 text-[10px]">
        <div className="grid grid-cols-3 gap-2">
          {[
            { l: "Gateway RAM", v: "28 MB", c: "text-emerald-300" },
            { l: "Deploy Time", v: "-65%", c: "text-amber-300" },
            { l: "Cloud Bill", v: "-28%", c: "text-cyan-300" },
          ].map((k) => (
            <div key={k.l} className="rounded-lg border border-white/10 bg-[#0d1524] p-2">
              <div className="text-[9px] text-slate-400">{k.l}</div>
              <div dir="ltr" className={`mt-0.5 inline-block font-mono text-xs font-bold ${k.c}`}>{k.v}</div>
            </div>
          ))}
        </div>

        <div className="flex-1 divide-y divide-white/5 overflow-hidden rounded-lg border border-white/10 bg-[#0b1322] font-mono text-[9px]">
          <div className="flex items-center justify-between bg-white/[0.03] px-2.5 py-1.5 font-sans font-semibold text-slate-300">
            <span className="flex items-center gap-1.5">
              <Server className="h-3 w-3 text-amber-400" />
              {lang === "ar" ? "حالة العقد وبوابة Rust" : "Kubernetes & Rust Gateway Fleet"}
            </span>
            <Activity className="h-3 w-3 text-emerald-400" />
          </div>
          {[
            { svc: "edgegate-proxy", cpu: "4%", mem: "28MB", st: "HEALTHY" },
            { svc: "souqpos-cluster", cpu: "21%", mem: "1.2GB", st: "HEALTHY" },
            { svc: "mizanerp-api", cpu: "16%", mem: "940MB", st: "HEALTHY" },
            { svc: "rate-limit-bots", cpu: "2%", mem: "429 blk", st: "ACTIVE" },
          ].map((row) => (
            <div key={row.svc} className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-slate-200">{row.svc}</span>
              <span className="text-slate-400">CPU {row.cpu}</span>
              <span className="text-cyan-300">{row.mem}</span>
              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[8px] text-emerald-300">
                {row.st}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
