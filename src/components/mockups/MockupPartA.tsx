"use client";

import {
  CheckCircle2,
  CreditCard,
  MapPin,
  Package,
  Printer,
  ShoppingCart,
  Store,
  TrendingUp,
  WifiOff,
  FileText,
  Users,
  ShieldCheck,
  RefreshCw,
  Navigation,
  Phone,
  Barcode,
} from "lucide-react";
import type { Language } from "@/types/portfolio";

export type MockupVariant = "main" | "secondary" | "workflow";

interface MockupProps {
  lang: Language;
  variant: MockupVariant;
}

export function ChromeBar({
  title,
  badge,
  badgeColor = "emerald",
}: {
  title: string;
  badge?: string;
  badgeColor?: "emerald" | "cyan" | "purple" | "amber";
}) {
  const badgeClasses = {
    emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    cyan: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    purple: "bg-purple-500/15 text-purple-300 border-purple-500/30",
    amber: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  }[badgeColor];

  return (
    <div
      dir="ltr"
      className="flex h-8 items-center justify-between border-b border-white/10 bg-[#0b1220] px-3 text-[10px]"
    >
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-rose-500/75" />
        <span className="h-2 w-2 rounded-full bg-amber-400/75" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
        <span className="ms-2 truncate font-mono text-[10px] text-slate-400">
          {title}
        </span>
      </div>
      {badge && (
        <span
          className={`shrink-0 rounded border px-1.5 py-0.5 font-mono text-[9px] font-semibold ${badgeClasses}`}
        >
          {badge}
        </span>
      )}
    </div>
  );
}

/* 1. SouqPOS — E-Commerce, POS & Inventory */
export function SouqPosMockup({ lang, variant }: MockupProps) {
  if (variant === "secondary") {
    return (
      <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
        <ChromeBar title="souqpos.app/warehouse/transfers" badge="18 BRANCHES" badgeColor="cyan" />
        <div className="grid flex-1 grid-cols-12 gap-2.5 p-3 text-[10px]">
          <div className="col-span-12 grid grid-cols-3 gap-2">
            {[
              { label: lang === "ar" ? "المخزن المركزي" : "Central Hub", val: "4,820 SKU", c: "text-cyan-300" },
              { label: lang === "ar" ? "تحويلات اليوم" : "Transfers", val: "14", c: "text-emerald-300" },
              { label: lang === "ar" ? "أصناف قاربت النفاد" : "Low Stock", val: "7", c: "text-amber-300" },
            ].map((k) => (
              <div key={k.label} className="rounded-lg border border-white/10 bg-[#0e1627] p-2">
                <div className="text-[9px] text-slate-400">{k.label}</div>
                <div className={`mt-0.5 font-mono text-xs font-bold ${k.c}`}>{k.val}</div>
              </div>
            ))}
          </div>
          <div className="col-span-12 overflow-hidden rounded-lg border border-white/10 bg-[#0c1322]">
            <div className="border-b border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-semibold text-slate-300">
              {lang === "ar" ? "سجل حركات المخزون المباشر" : "Live Stock Movement Ledger"}
            </div>
            <div className="divide-y divide-white/5 font-mono text-[9.5px]">
              {[
                { ref: "MV-9402", branch: "Casablanca Maarif", item: "SKU-4412", qty: "-2 SALE", ok: true },
                { ref: "MV-9401", branch: "Web Store Online", item: "SKU-4412", qty: "-1 HOLD", ok: true },
                { ref: "MV-9400", branch: "Rabat Agdal", item: "SKU-1180", qty: "+24 TRF", ok: false },
                { ref: "MV-9399", branch: "Tangier Center", item: "SKU-2091", qty: "-1 RET", ok: true },
              ].map((r) => (
                <div key={r.ref} className="flex items-center justify-between px-2.5 py-1.5">
                  <span className="text-slate-400">{r.ref}</span>
                  <span className="truncate text-slate-200">{r.branch}</span>
                  <span className="hidden text-slate-400 sm:inline">{r.item}</span>
                  <span className={r.ok ? "text-cyan-300" : "text-emerald-300"}>{r.qty}</span>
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
      <ChromeBar title="souqpos.app/terminal/casa-04" badge="SYNC ONLINE" badgeColor="emerald" />
      <div className="grid flex-1 grid-cols-12 gap-2.5 p-3 text-[10px]">
        {/* Catalog / Branches Left */}
        <div className="col-span-7 flex flex-col gap-2">
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0e1627] px-2.5 py-1.5">
            <span className="flex items-center gap-1.5 font-semibold text-white">
              <Store className="h-3 w-3 text-cyan-400" />
              {lang === "ar" ? "الفرع 04 — الدار البيضاء" : "Branch 04 — Casablanca"}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[9px] text-emerald-300">
              <WifiOff className="h-2.5 w-2.5" /> IndexedDB
            </span>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-1.5">
            {[
              { name: lang === "ar" ? "حذاء رياضي أسود" : "Runner Sneaker", stock: "12", price: "490 MAD" },
              { name: lang === "ar" ? "سترة شتوية" : "Winter Jacket", stock: "5", price: "720 MAD" },
              { name: lang === "ar" ? "حقيبة ظهر عملية" : "Travel Backpack", stock: "19", price: "340 MAD" },
              { name: lang === "ar" ? "ساعة ذكية Pro" : "Smart Watch", stock: "2", price: "1,150 MAD" },
            ].map((p) => (
              <div
                key={p.name}
                className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#0d1524] p-2"
              >
                <div className="flex items-start justify-between gap-1">
                  <Package className="h-3 w-3 text-cyan-400 shrink-0" />
                  <span
                    className={`rounded px-1 font-mono text-[8.5px] ${
                      Number(p.stock) <= 3
                        ? "bg-amber-500/20 text-amber-300"
                        : "bg-emerald-500/15 text-emerald-300"
                    }`}
                  >
                    {p.stock} pcs
                  </span>
                </div>
                <div className="mt-1.5">
                  <div className="truncate font-semibold text-slate-100">{p.name}</div>
                  <div className="font-mono text-[9.5px] text-cyan-300">{p.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Receipt Cart Right */}
        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-cyan-500/25 bg-[#0b1322] p-2.5">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5 font-semibold text-white">
              <span className="flex items-center gap-1">
                <ShoppingCart className="h-3 w-3 text-emerald-400" />
                {lang === "ar" ? "فاتورة #4821" : "Receipt #4821"}
              </span>
              <Printer className="h-3 w-3 text-slate-400" />
            </div>
            <div className="mt-2 space-y-1.5 text-[9.5px]">
              <div className="flex justify-between text-slate-300">
                <span>1× Runner</span>
                <span className="font-mono">490.00</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>1× Backpack</span>
                <span className="font-mono">340.00</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>TVA (20%)</span>
                <span className="font-mono">138.33</span>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-2">
            <div className="flex items-center justify-between font-mono text-[11px] font-bold text-emerald-300">
              <span>{lang === "ar" ? "الإجمالي" : "TOTAL"}</span>
              <span>830 MAD</span>
            </div>
            <div className="mt-1.5 rounded bg-emerald-500/20 py-1 text-center font-mono text-[9px] font-bold text-emerald-300">
              {lang === "ar" ? "تأكيد البيع (F9)" : "COMPLETE SALE (F9)"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. MizanERP — SME ERP, HR & TVA Invoicing */
export function MizanErpMockup({ lang, variant }: MockupProps) {
  if (variant === "secondary") {
    return (
      <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
        <ChromeBar title="mizanerp.io/hr/payroll/2025-11" badge="TENANT ISOLATED" badgeColor="emerald" />
        <div className="flex flex-1 flex-col gap-2.5 p-3 text-[10px]">
          <div className="grid grid-cols-3 gap-2">
            {[
              { l: lang === "ar" ? "الموظفون" : "Employees", v: "148", c: "text-emerald-300" },
              { l: lang === "ar" ? "إجازات قيد المراجعة" : "Leave Requests", v: "6", c: "text-amber-300" },
              { l: lang === "ar" ? "كتلة الأجور" : "Payroll Total", v: "1.14M MAD", c: "text-cyan-300" },
            ].map((k) => (
              <div key={k.l} className="rounded-lg border border-white/10 bg-[#0e1627] p-2">
                <div className="text-[9px] text-slate-400">{k.l}</div>
                <div className={`mt-0.5 font-mono text-xs font-bold ${k.c}`}>{k.v}</div>
              </div>
            ))}
          </div>
          <div className="flex-1 overflow-hidden rounded-lg border border-white/10 bg-[#0c1322]">
            <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-semibold text-white">
              <Users className="h-3 w-3 text-emerald-400" />
              {lang === "ar" ? "مسير الرواتب الشهري (CNSS / IR)" : "Monthly Payroll Register"}
            </div>
            <div className="divide-y divide-white/5 text-[9.5px]">
              {[
                { name: "Youssef B.", dept: "Logistics", net: "9,400 MAD", status: "APPROVED" },
                { name: "Salma K.", dept: "Accounting", net: "12,800 MAD", status: "APPROVED" },
                { name: "Karim E.", dept: "Sales", net: "10,250 MAD", status: "PENDING" },
              ].map((row) => (
                <div key={row.name} className="flex items-center justify-between px-2.5 py-2">
                  <div>
                    <div className="font-semibold text-slate-100">{row.name}</div>
                    <div className="text-[8.5px] text-slate-400">{row.dept}</div>
                  </div>
                  <span className="font-mono text-slate-200">{row.net}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[8.5px] ${
                      row.status === "APPROVED"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-amber-500/15 text-amber-300"
                    }`}
                  >
                    {row.status}
                  </span>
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
      <ChromeBar title="mizanerp.io/billing/invoices" badge="TVA 20% · RLS" badgeColor="emerald" />
      <div className="flex flex-1 flex-col gap-2.5 p-3 text-[10px]">
        <div className="grid grid-cols-3 gap-2">
          {[
            { l: lang === "ar" ? "فواتير هذا الشهر" : "Monthly Invoices", v: "342", c: "text-white" },
            { l: lang === "ar" ? "المدفوعة" : "Paid Total", v: "418,900 MAD", c: "text-emerald-300" },
            { l: lang === "ar" ? "مستحقة قريباً" : "Pending Due", v: "64,200 MAD", c: "text-amber-300" },
          ].map((stat) => (
            <div key={stat.l} className="rounded-lg border border-white/10 bg-[#0d1524] p-2">
              <div className="text-[9px] text-slate-400">{stat.l}</div>
              <div className={`mt-0.5 font-mono text-[11px] font-bold ${stat.c}`}>{stat.v}</div>
            </div>
          ))}
        </div>

        <div className="flex-1 overflow-hidden rounded-lg border border-white/10 bg-[#0b1322]">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-2.5 py-1.5">
            <span className="flex items-center gap-1.5 font-semibold text-white">
              <FileText className="h-3 w-3 text-emerald-400" />
              {lang === "ar" ? "ترقيم تسلسلي قانوني بدون فجوات" : "Sequential Legal Invoices"}
            </span>
            <span className="font-mono text-[8.5px] text-emerald-300">PDF Ready</span>
          </div>
          <div className="divide-y divide-white/5 font-mono text-[9.5px]">
            {[
              { id: "FAC-2025-00412", client: "Atlas Distribution", ttc: "18,600.00", state: "PAID" },
              { id: "FAC-2025-00411", client: "Nord Logistics SARL", ttc: "9,240.00", state: "PAID" },
              { id: "FAC-2025-00410", client: "Rif Construction", ttc: "32,400.00", state: "ISSUED" },
              { id: "AVR-2025-00018", client: "Atlas Distribution", ttc: "-1,200.00", state: "CREDIT" },
            ].map((inv) => (
              <div key={inv.id} className="flex items-center justify-between px-2.5 py-1.5">
                <span className="text-cyan-300">{inv.id}</span>
                <span className="truncate font-sans text-slate-300">{inv.client}</span>
                <span dir="ltr" className="text-slate-100">{inv.ttc}</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[8.5px] ${
                    inv.state === "PAID"
                      ? "bg-emerald-500/15 text-emerald-300"
                      : inv.state === "CREDIT"
                      ? "bg-purple-500/20 text-purple-300"
                      : "bg-amber-500/15 text-amber-300"
                  }`}
                >
                  {inv.state}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. PayBridge — Payments & Reconciliation */
export function PayBridgeMockup({ lang, variant }: MockupProps) {
  if (variant === "secondary") {
    return (
      <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
        <ChromeBar title="paybridge.dev/webhooks/inspector" badge="HMAC-SHA256" badgeColor="cyan" />
        <div className="flex flex-1 flex-col gap-2 p-3 font-mono text-[9.5px]">
          <div className="flex items-center justify-between rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-emerald-300">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" />
              signature verified · constant-time
            </span>
            <span>200 OK · 14ms</span>
          </div>
          <pre className="flex-1 overflow-hidden rounded-lg border border-white/10 bg-[#050912] p-2.5 text-[9px] leading-relaxed text-cyan-200">
{`{
  "event": "payment.captured",
  "provider_tx_id": "CMI-88240193",
  "merchant_id": "m_casa_091",
  "amount_minor": 145000,
  "currency": "MAD",
  "idempotent_replay": false,
  "reconciled": true
}`}
          </pre>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
      <ChromeBar title="paybridge.dev/reconciliation" badge="0.00% DRIFT" badgeColor="cyan" />
      <div className="flex flex-1 flex-col gap-2.5 p-3 text-[10px]">
        <div className="grid grid-cols-3 gap-2">
          {[
            { l: lang === "ar" ? "عمليات اليوم" : "Today Txns", v: "4,218", c: "text-cyan-300" },
            { l: lang === "ar" ? "مطابق مع البنك" : "Matched Bank", v: "100%", c: "text-emerald-300" },
            { l: lang === "ar" ? "عمليات مستردة" : "Refunds", v: "12", c: "text-amber-300" },
          ].map((k) => (
            <div key={k.l} className="rounded-lg border border-white/10 bg-[#0d1524] p-2">
              <div className="text-[9px] text-slate-400">{k.l}</div>
              <div className={`mt-0.5 font-mono text-xs font-bold ${k.c}`}>{k.v}</div>
            </div>
          ))}
        </div>

        {/* Mini Bar Chart of Card vs COD */}
        <div className="flex items-end gap-1.5 rounded-lg border border-white/10 bg-[#0b1322] p-2.5">
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between text-[9px] text-slate-400">
              <span className="flex items-center gap-1">
                <CreditCard className="h-3 w-3 text-cyan-400" />
                {lang === "ar" ? "البطاقات البنكية / CMI" : "Card Gateways"}
              </span>
              <span className="font-mono text-cyan-300">62%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
            </div>
          </div>
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between text-[9px] text-slate-400">
              <span className="flex items-center gap-1">
                <RefreshCw className="h-3 w-3 text-purple-400" />
                {lang === "ar" ? "الدفع عند الاستلام COD" : "Courier COD"}
              </span>
              <span className="font-mono text-purple-300">38%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[38%] rounded-full bg-gradient-to-r from-purple-400 to-cyan-400" />
            </div>
          </div>
        </div>

        <div className="flex-1 divide-y divide-white/5 overflow-hidden rounded-lg border border-white/10 bg-[#0c1322] font-mono text-[9.5px]">
          {[
            { id: "TX-90211", mode: "CMI CARD", amt: "1,450 MAD", st: "CAPTURED" },
            { id: "TX-90210", mode: "COD SETTLE", amt: "320 MAD", st: "MATCHED" },
            { id: "TX-90209", mode: "CMI CARD", amt: "890 MAD", st: "DUPE BLOCKED" },
          ].map((tx) => (
            <div key={tx.id} className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-slate-300">{tx.id}</span>
              <span className="text-slate-400">{tx.mode}</span>
              <span className="text-white">{tx.amt}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[8.5px] ${
                  tx.st === "DUPE BLOCKED"
                    ? "bg-amber-500/20 text-amber-300"
                    : "bg-emerald-500/15 text-emerald-300"
                }`}
              >
                {tx.st}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 4. Wassel — Delivery, Courier & Live Map App */
export function WasselMockup({ lang, variant }: MockupProps) {
  if (variant === "secondary") {
    return (
      <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
        <ChromeBar title="wassel.app/courier/shift-summary" badge="OFFLINE SYNC" badgeColor="emerald" />
        <div className="grid flex-1 grid-cols-12 gap-2.5 p-3 text-[10px]">
          <div className="col-span-6 flex flex-col justify-between rounded-xl border border-emerald-500/30 bg-[#0d1626] p-3">
            <div className="flex items-center gap-1.5 font-semibold text-emerald-300">
              <Barcode className="h-3.5 w-3.5" />
              {lang === "ar" ? "تأكيد التسليم بـ OTP" : "OTP Drop-off Proof"}
            </div>
            <div className="my-2 flex justify-center gap-1.5 font-mono text-sm font-bold text-white" dir="ltr">
              {["4", "8", "1", "9"].map((d, i) => (
                <span key={i} className="rounded-lg border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-1.5">
                  {d}
                </span>
              ))}
            </div>
            <div className="text-center text-[9px] text-slate-400">
              {lang === "ar" ? "تم الحفظ في SQLite" : "Saved locally · synced"}
            </div>
          </div>
          <div className="col-span-6 flex flex-col justify-between rounded-xl border border-white/10 bg-[#0c1322] p-3">
            <div className="font-semibold text-white">
              {lang === "ar" ? "صندوق تحصيل المندوب" : "Driver COD Drawer"}
            </div>
            <div className="space-y-1.5 font-mono text-[9.5px]">
              <div className="flex justify-between text-slate-400">
                <span>Delivered</span>
                <span className="text-emerald-300">19 / 21</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Cash Collected</span>
                <span className="text-white">4,680 MAD</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Battery Saved</span>
                <span className="text-cyan-300">-45%</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[9px] text-emerald-300">
              <CheckCircle2 className="h-3 w-3" />
              {lang === "ar" ? "مطابق مع الموزّع" : "Matched with dispatch"}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col bg-[#080d18] text-slate-200 select-none">
      <ChromeBar title="wassel.app/dispatch/live-map" badge="95 COURIERS" badgeColor="emerald" />
      <div className="grid flex-1 grid-cols-12 gap-2.5 p-3 text-[10px]">
        {/* Crisp Vector City Map Grid */}
        <div className="relative col-span-7 overflow-hidden rounded-xl border border-white/10 bg-[#0a1422]">
          <svg viewBox="0 0 260 150" className="h-full w-full">
            <defs>
              <pattern id="cityGrid" width="26" height="26" patternUnits="userSpaceOnUse">
                <path d="M 26 0 L 0 0 0 26" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="260" height="150" fill="url(#cityGrid)" />
            {/* Main roads */}
            <path d="M0 95 Q 80 70 150 90 T 260 60" fill="none" stroke="#1e293b" strokeWidth="7" />
            <path d="M55 0 L 90 150" fill="none" stroke="#1e293b" strokeWidth="5" />
            {/* Active courier route */}
            <path
              d="M48 108 L 78 92 L 138 76 L 196 48"
              fill="none"
              stroke="#00FFA3"
              strokeWidth="2.5"
              strokeDasharray="5 4"
            />
            <circle cx="48" cy="108" r="5" fill="#00E5FF" />
            <circle cx="138" cy="76" r="6" fill="#00FFA3" />
            <circle cx="196" cy="48" r="5" fill="#F59E0B" />
            <text x="138" y="64" textAnchor="middle" fill="#6EE7B7" fontSize="8" fontFamily="monospace">
              DRV-14 · ETA 6m
            </text>
          </svg>
          <div className="absolute bottom-2 start-2 inline-flex items-center gap-1 rounded-md border border-white/15 bg-black/75 px-2 py-0.5 font-mono text-[8.5px] text-emerald-300">
            <Navigation className="h-2.5 w-2.5" /> GPS 25m Filter
          </div>
        </div>

        {/* Active Deliveries Queue */}
        <div className="col-span-5 flex flex-col gap-1.5 rounded-xl border border-white/10 bg-[#0b1322] p-2">
          <div className="flex items-center justify-between border-b border-white/10 pb-1 font-semibold text-white">
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3 text-emerald-400" />
              {lang === "ar" ? "الطلبات النشطة" : "Live Queue"}
            </span>
            <TrendingUp className="h-3 w-3 text-cyan-400" />
          </div>
          {[
            { id: "#WS-842", zone: "Maarif", eta: "6 min", ok: true },
            { id: "#WS-841", zone: "Gauthier", eta: "14 min", ok: true },
            { id: "#WS-839", zone: "Anfa", eta: "OTP Wait", ok: false },
          ].map((o) => (
            <div key={o.id} className="rounded-lg border border-white/8 bg-white/[0.03] p-1.5">
              <div className="flex items-center justify-between font-mono text-[9px]">
                <span className="font-bold text-white">{o.id}</span>
                <span className={o.ok ? "text-emerald-300" : "text-amber-300"}>{o.eta}</span>
              </div>
              <div className="mt-0.5 flex items-center justify-between text-[8.5px] text-slate-400">
                <span>{o.zone}</span>
                <Phone className="h-2.5 w-2.5 text-cyan-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
