"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Globe2,
  Linkedin,
  MessageCircle,
  Send,
  Sparkles,
  Terminal,
  User,
} from "lucide-react";
import type { Language } from "@/types/portfolio";
import { PROFILE, UI_COPY } from "@/data/profile";
import { ALL_COUNTRIES, PROJECT_TYPES } from "@/data/countries";

interface ContactSectionProps {
  lang: Language;
  onOpenTerminal: () => void;
}

export function ContactSection({ lang, onOpenTerminal }: ContactSectionProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [name, setName] = useState("");
  const [replyContact, setReplyContact] = useState("");
  const [countryCode, setCountryCode] = useState("MA");
  const [projectTypeId, setProjectTypeId] = useState<string>("ecommerce");
  const [customProject, setCustomProject] = useState("");
  const [message, setMessage] = useState("");
  const [preparedBrief, setPreparedBrief] = useState<{
    text: string;
    waUrl: string;
  } | null>(null);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.whatsapp);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const handleCopyMessage = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief.text);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const country = ALL_COUNTRIES.find((c) => c.code === countryCode);
    const projectObj = PROJECT_TYPES.find((t) => t.id === projectTypeId);
    const selectedScope =
      projectTypeId === "other"
        ? customProject.trim() || (lang === "ar" ? "مشروع مخصص" : "Custom Project")
        : projectObj
        ? projectObj[lang]
        : projectTypeId;

    const lines = [
      lang === "ar"
        ? "مرحباً حمزة سعدي، لدي استفسار بخصوص مشروع برمجي:"
        : "Hello Hamza Saadi, I have a project inquiry:",
      `${lang === "ar" ? "الاسم/الشركة" : "Name/Company"}: ${name.trim()}`,
      `${lang === "ar" ? "التواصل" : "Contact"}: ${replyContact.trim()}`,
      `${lang === "ar" ? "الدولة" : "Country"}: ${country ? `${country[lang]} (${country.code})` : countryCode}`,
      `${lang === "ar" ? "نوع المشروع" : "Project Type"}: ${selectedScope}`,
      "",
      message.trim(),
    ];

    const fullText = lines.join("\n");
    const waUrl = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(fullText)}`;

    // Save prepared brief so the user always gets visible confirmation + direct link + copy button
    setPreparedBrief({ text: fullText, waUrl });

    // Trigger direct anchor click (much less likely to be blocked than window.open)
    const link = document.createElement("a");
    link.href = waUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-7xl px-4 pb-12 pt-20 sm:px-6 lg:px-8"
    >
      <div className="glass-panel relative overflow-hidden rounded-3xl border border-cyber-cyan/30 shadow-[0_30px_90px_rgba(0,0,0,0.72),0_0_50px_rgba(0,229,255,0.06)]">
        {/* Glowing Top Edge Bar */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#00FFA3] via-[#00E5FF] to-[#A855F7]" />

        {/* Ambient Orbs */}
        <div className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-cyber-green/12 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -start-24 h-72 w-72 rounded-full bg-cyber-purple/12 blur-[100px]" />

        <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Direct Identity & Channels */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyber-green/35 bg-cyber-green/10 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-cyber-green">
                <span className="h-1.5 w-1.5 rounded-full bg-cyber-green shadow-[0_0_8px_#00FFA3]" />
                {UI_COPY.contact.sectionTag[lang]}
              </div>

              <h2 className="mt-4 text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                {UI_COPY.contact.title[lang]}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                {UI_COPY.contact.subtitle[lang]}
              </p>

              {/* Direct WhatsApp Card */}
              <div
                dir="ltr"
                className="mt-7 flex items-center justify-between gap-2 rounded-2xl border border-cyber-green/35 bg-[#060C16]/90 p-4 shadow-[0_0_24px_rgba(0,255,163,0.08)] transition hover:border-cyber-green/65"
              >
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center gap-3 text-white transition hover:text-cyber-green"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyber-green/40 bg-cyber-green/12 text-cyber-green">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-cyber-green">
                      WhatsApp Direct
                    </span>
                    <span className="block truncate font-mono text-sm font-bold text-white">
                      {PROFILE.whatsapp}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-cyber-green/35 bg-cyber-green/10 px-3 py-2 font-mono text-xs font-semibold text-cyber-green transition hover:bg-cyber-green/20"
                >
                  {copiedPhone ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>
                    {copiedPhone ? UI_COPY.contact.copied[lang] : UI_COPY.contact.copyEmail[lang]}
                  </span>
                </button>
              </div>

              {/* LinkedIn & GitHub Cards */}
              <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-2xl border border-cyber-cyan/30 bg-[#060C16]/85 px-4 py-3.5 text-sm font-semibold text-cyber-cyan transition hover:-translate-y-0.5 hover:border-cyber-cyan hover:bg-cyber-cyan/12"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 shrink-0" />
                    <span>{UI_COPY.contact.linkedinLabel[lang]}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-[#060C16]/85 px-4 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyber-purple hover:bg-cyber-purple/12 hover:text-[#E9D5FF]"
                >
                  <span className="flex items-center gap-2.5">
                    <Github className="h-4 w-4 shrink-0" />
                    <span>{UI_COPY.contact.githubLabel[lang]}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Footer Note Inside Left Column */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-muted">
              <span className="inline-flex items-center gap-2">
                <Globe2 className="h-3.5 w-3.5 text-cyber-cyan" />
                {PROFILE.location[lang]}
              </span>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyber-green transition hover:underline"
              >
                <Terminal className="h-3.5 w-3.5" />
                <span>$ cli</span>
              </button>
            </div>
          </div>

          {/* Right Column — Polished Project Brief Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-white/10 bg-[#050A14]/75 p-5 sm:p-7 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                  <User className="h-3.5 w-3.5 text-cyber-cyan" />
                  {UI_COPY.contact.formName[lang]}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setPreparedBrief(null);
                  }}
                  placeholder={lang === "ar" ? "الاسم الكامل أو اسم الشركة" : "Full Name or Company"}
                  className="w-full rounded-xl border border-white/12 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-slate-600 transition focus:border-cyber-cyan focus:bg-black/70 focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                  <MessageCircle className="h-3.5 w-3.5 text-cyber-green" />
                  {UI_COPY.contact.formEmail[lang]}
                </span>
                <input
                  type="text"
                  required
                  dir="ltr"
                  value={replyContact}
                  onChange={(e) => {
                    setReplyContact(e.target.value);
                    setPreparedBrief(null);
                  }}
                  placeholder="name@company.com / +212..."
                  className="w-full rounded-xl border border-white/12 bg-black/50 px-4 py-3 font-mono text-sm text-white placeholder:text-slate-600 transition focus:border-cyber-green focus:bg-black/70 focus:outline-none"
                />
              </label>
            </div>

            {/* Country Selector — ALL Countries of the World */}
            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                <Globe2 className="h-3.5 w-3.5 text-cyber-purple" />
                {lang === "ar" ? "الدولة (جميع دول العالم)" : "Country (Worldwide)"}
              </span>
              <select
                value={countryCode}
                onChange={(e) => {
                  setCountryCode(e.target.value);
                  setPreparedBrief(null);
                }}
                className="w-full rounded-xl border border-white/12 bg-[#070C16] px-4 py-3 text-sm text-white transition focus:border-cyber-purple focus:outline-none"
              >
                {ALL_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c[lang]} ({c.code})
                  </option>
                ))}
              </select>
            </label>

            {/* Expanded Project Type Selector */}
            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                <Briefcase className="h-3.5 w-3.5 text-cyber-amber" />
                {UI_COPY.contact.formScope[lang]}
              </span>
              <select
                value={projectTypeId}
                onChange={(e) => {
                  setProjectTypeId(e.target.value);
                  setPreparedBrief(null);
                }}
                className="w-full rounded-xl border border-white/12 bg-[#070C16] px-4 py-3 text-sm text-white transition focus:border-cyber-amber focus:outline-none"
              >
                {PROJECT_TYPES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t[lang]}
                  </option>
                ))}
              </select>
            </label>

            {/* Conditional Custom Project Name Input */}
            <AnimatePresence>
              {projectTypeId === "other" && (
                <motion.label
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="block overflow-hidden"
                >
                  <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-cyber-green">
                    <Sparkles className="h-3.5 w-3.5" />
                    {lang === "ar"
                      ? "اكتب اسم أو نوع مشروعك بالضبط"
                      : "Enter your exact project name or type"}
                  </span>
                  <input
                    type="text"
                    required
                    value={customProject}
                    onChange={(e) => {
                      setCustomProject(e.target.value);
                      setPreparedBrief(null);
                    }}
                    placeholder={
                      lang === "ar"
                        ? "مثال: نظام إدارة أسطول سيارات أو منصة حجز ملاعب..."
                        : "e.g. Fleet management platform or sports booking app..."
                    }
                    className="w-full rounded-xl border border-cyber-green/45 bg-cyber-green/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyber-green focus:outline-none"
                  />
                </motion.label>
              )}
            </AnimatePresence>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-slate-300">
                {UI_COPY.contact.formMessage[lang]}
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setPreparedBrief(null);
                }}
                placeholder={
                  lang === "ar"
                    ? "اشرح باختصار فكرة المشروع، المزايا المطلوبة، والجدول الزمني المتوقع..."
                    : "Briefly describe your project idea, required features, and expected timeline..."
                }
                className="w-full rounded-xl border border-white/12 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-slate-600 transition focus:border-cyber-cyan focus:bg-black/70 focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#00FFA3] via-[#00E5FF] to-[#38BDF8] px-6 py-3.5 text-sm font-bold text-[#04070D] shadow-[0_0_28px_rgba(0,255,163,0.24)] transition hover:scale-[1.01] hover:shadow-[0_0_36px_rgba(0,229,255,0.38)] sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>{UI_COPY.contact.formSubmit[lang]}</span>
              </button>
              <span className="text-[11px] text-slate-500">
                {lang === "ar" ? "رد سريع عبر واتساب" : "Direct reply via WhatsApp"}
              </span>
            </div>

            {/* Instant Confirmation Box (Guarantees user always sees result even if browser blocks popup) */}
            <AnimatePresence>
              {preparedBrief && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="mt-4 rounded-2xl border border-cyber-green/45 bg-cyber-green/10 p-4"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyber-green" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-white">
                        {lang === "ar"
                          ? "تم تجهيز رسالتك بنجاح! اضغط على الزر أدناه لفتح واتساب مباشرة:"
                          : "Your message is ready! Click below to open WhatsApp directly:"}
                      </p>
                      <pre className="mt-2.5 max-h-36 overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-3 font-mono text-[11px] text-slate-200">
                        {preparedBrief.text}
                      </pre>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={preparedBrief.waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-cyber-green px-4 py-2 text-xs font-bold text-[#04070D] transition hover:brightness-110"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>
                            {lang === "ar" ? "افتح واتساب وأرسل الآن" : "Open WhatsApp & Send"}
                          </span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-black/40 px-4 py-2 text-xs font-semibold text-white transition hover:border-cyber-cyan hover:text-cyber-cyan"
                        >
                          {copiedMsg ? (
                            <Check className="h-3.5 w-3.5 text-cyber-green" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          <span>
                            {copiedMsg
                              ? lang === "ar"
                                ? "تم نسخ الرسالة!"
                                : "Copied!"
                              : lang === "ar"
                              ? "نسخ نص الرسالة"
                              : "Copy Message"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="text-[11px] leading-relaxed text-slate-500">
              {UI_COPY.contact.formNote[lang]}
            </p>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-xs text-muted sm:flex-row">
        <div className="flex items-center gap-2.5 font-mono">
          <span className="h-2 w-2 rounded-full bg-cyber-green" />
          <span className="font-semibold text-white">
            {lang === "ar" ? "حمزة سعدي · Hamza Saadi" : "Hamza Saadi"}
          </span>
          <span className="text-slate-600">|</span>
          <span>{UI_COPY.footer.status[lang]}</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 transition hover:text-cyber-green"
            aria-label="WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 transition hover:text-cyber-cyan"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 transition hover:text-white"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </footer>
    </section>
  );
}
