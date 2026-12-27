"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Globe2,
  Heart,
  Linkedin,
  Mail,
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

const WHATSAPP_DIGITS = "212700979284";

async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy
    }
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function ContactSection({ lang, onOpenTerminal }: ContactSectionProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [name, setName] = useState("");
  const [replyContact, setReplyContact] = useState("");
  const [countryCode, setCountryCode] = useState("MA");
  const [projectTypeId, setProjectTypeId] = useState<string>("ecommerce");
  const [customProject, setCustomProject] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [preparedBrief, setPreparedBrief] = useState<{
    text: string;
    apiUrl: string;
    webUrl: string;
    waMeUrl: string;
  } | null>(null);

  const confirmRef = useRef<HTMLDivElement>(null);

  const handleCopyPhone = async () => {
    if (await copyToClipboard(PROFILE.whatsapp)) {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2200);
    }
  };

  const handleCopyEmail = async () => {
    if (await copyToClipboard(PROFILE.email)) {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const handleCopyMessage = async () => {
    if (!preparedBrief) return;
    if (await copyToClipboard(preparedBrief.text)) {
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2200);
    }
  };

  const clearStatus = () => {
    if (formError) setFormError(null);
    if (preparedBrief) setPreparedBrief(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedContact = replyContact.trim();
    const trimmedCustom = customProject.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName) {
      setFormError(
        lang === "ar"
          ? "من فضلك أدخل الاسم أو اسم الشركة أولاً."
          : "Please enter your name or company first."
      );
      return;
    }
    if (!trimmedContact) {
      setFormError(
        lang === "ar"
          ? "من فضلك أدخل بريدك الإلكتروني أو رقم هاتفك للتواصل معك."
          : "Please enter your email or phone number so I can reply."
      );
      return;
    }
    if (projectTypeId === "other" && !trimmedCustom) {
      setFormError(
        lang === "ar"
          ? "من فضلك اكتب اسم أو نوع مشروعك في الحقل المخصص."
          : "Please specify your project name or type."
      );
      return;
    }
    if (!trimmedMsg) {
      setFormError(
        lang === "ar"
          ? "من فضلك اكتب وصفاً مختصراً لمشروعك قبل الإرسال."
          : "Please write a brief description of your project."
      );
      return;
    }

    setFormError(null);

    const country = ALL_COUNTRIES.find((c) => c.code === countryCode);
    const projectObj = PROJECT_TYPES.find((t) => t.id === projectTypeId);
    const selectedScope =
      projectTypeId === "other"
        ? trimmedCustom
        : projectObj
        ? projectObj[lang]
        : projectTypeId;

    const lines = [
      lang === "ar"
        ? "مرحباً حمزة سعدي، لدي استفسار بخصوص مشروع برمجي:"
        : "Hello Hamza Saadi, I have a project inquiry:",
      `${lang === "ar" ? "الاسم/الشركة" : "Name/Company"}: ${trimmedName}`,
      `${lang === "ar" ? "التواصل" : "Contact"}: ${trimmedContact}`,
      `${lang === "ar" ? "الدولة" : "Country"}: ${
        country ? `${country[lang]} (${country.code})` : countryCode
      }`,
      `${lang === "ar" ? "نوع المشروع" : "Project Type"}: ${selectedScope}`,
      "",
      trimmedMsg,
    ];

    const fullText = lines.join("\n");
    const encoded = encodeURIComponent(fullText);
    const apiUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_DIGITS}&text=${encoded}`;
    const webUrl = `https://web.whatsapp.com/send?phone=${WHATSAPP_DIGITS}&text=${encoded}`;
    const waMeUrl = `https://wa.me/${WHATSAPP_DIGITS}?text=${encoded}`;

    setPreparedBrief({ text: fullText, apiUrl, webUrl, waMeUrl });

    // Scroll confirmation card into clear view immediately
    setTimeout(() => {
      confirmRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 80);

    // Attempt opening WhatsApp directly inside the click event
    try {
      window.open(apiUrl, "_blank", "noopener,noreferrer");
    } catch {
      // Blocked popup is handled gracefully by the visible action card below
    }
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

              {/* Immediate Availability Pill */}
              <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-cyber-green/40 bg-cyber-green/12 px-4 py-2.5 text-xs font-bold text-cyber-green">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-green opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyber-green" />
                </span>
                <span>{PROFILE.availability[lang]}</span>
              </div>

              {/* Direct Email Card */}
              <div
                dir="ltr"
                className="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-cyber-cyan/35 bg-[#060C16]/90 p-4 transition hover:border-cyber-cyan/70"
              >
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3 text-white transition hover:text-cyber-cyan"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyber-cyan/40 bg-cyber-cyan/12 text-cyber-cyan">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-cyber-cyan">
                      {UI_COPY.contact.emailLabel[lang]}
                    </span>
                    <span className="block truncate font-mono text-xs font-bold text-white sm:text-sm">
                      {PROFILE.email}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-cyber-cyan/35 bg-cyber-cyan/10 px-3 py-2 font-mono text-xs font-semibold text-cyber-cyan transition hover:bg-cyber-cyan/20"
                >
                  {copiedEmail ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>
                    {copiedEmail ? UI_COPY.contact.copied[lang] : UI_COPY.contact.copyEmail[lang]}
                  </span>
                </button>
              </div>

              {/* Direct WhatsApp Card */}
              <div
                dir="ltr"
                className="mt-3.5 flex items-center justify-between gap-2 rounded-2xl border border-cyber-green/35 bg-[#060C16]/90 p-4 shadow-[0_0_24px_rgba(0,255,163,0.08)] transition hover:border-cyber-green/65"
              >
                <a
                  href={`https://api.whatsapp.com/send?phone=${WHATSAPP_DIGITS}`}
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

          {/* Right Column — Bulletproof WhatsApp Brief Form */}
          <form
            noValidate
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
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearStatus();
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
                  dir="ltr"
                  value={replyContact}
                  onChange={(e) => {
                    setReplyContact(e.target.value);
                    clearStatus();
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
                  clearStatus();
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
                  clearStatus();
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
                    value={customProject}
                    onChange={(e) => {
                      setCustomProject(e.target.value);
                      clearStatus();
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
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  clearStatus();
                }}
                placeholder={
                  lang === "ar"
                    ? "اشرح باختصار فكرة المشروع، المزايا المطلوبة، والجدول الزمني المتوقع..."
                    : "Briefly describe your project idea, required features, and expected timeline..."
                }
                className="w-full rounded-xl border border-white/12 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-slate-600 transition focus:border-cyber-cyan focus:bg-black/70 focus:outline-none"
              />
            </label>

            {/* Visible Inline Validation Error */}
            <AnimatePresence>
              {formError && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  role="alert"
                  className="flex items-center gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/12 px-4 py-3 text-xs font-semibold text-rose-200 sm:text-sm"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                  <span>{formError}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#00FFA3] via-[#00E5FF] to-[#38BDF8] px-6 py-3.5 text-sm font-bold text-[#04070D] shadow-[0_0_28px_rgba(0,255,163,0.24)] transition hover:scale-[1.01] hover:shadow-[0_0_36px_rgba(0,229,255,0.38)] active:scale-[0.99] sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>{UI_COPY.contact.formSubmit[lang]}</span>
              </button>
              <span className="text-[11px] text-slate-500">
                {lang === "ar" ? "رد سريع عبر واتساب" : "Direct reply via WhatsApp"}
              </span>
            </div>

            {/* Guaranteed Confirmation Card with Direct Links & Copy */}
            <AnimatePresence>
              {preparedBrief && (
                <motion.div
                  ref={confirmRef}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  data-testid="whatsapp-ready-card"
                  className="mt-4 rounded-2xl border border-cyber-green/50 bg-cyber-green/10 p-4 shadow-[0_0_30px_rgba(0,255,163,0.12)]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyber-green" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-white">
                        {lang === "ar"
                          ? "تم تجهيز رسالتك بنجاح! اضغط لفتح واتساب وإرسالها مباشرة إلى حمزة سعدي:"
                          : "Your message is ready! Click below to send it directly to Hamza Saadi on WhatsApp:"}
                      </p>
                      <pre className="mt-2.5 max-h-40 overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/55 p-3 font-mono text-[11px] leading-relaxed text-slate-100">
                        {preparedBrief.text}
                      </pre>
                      <div className="mt-3.5 flex flex-wrap gap-2.5">
                        <a
                          href={preparedBrief.apiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-cyber-green px-4 py-2.5 text-xs font-bold text-[#04070D] transition hover:brightness-110"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>
                            {lang === "ar" ? "فتح تطبيق واتساب" : "Open WhatsApp App"}
                          </span>
                        </a>

                        <a
                          href={preparedBrief.webUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-cyber-cyan/45 bg-cyber-cyan/15 px-4 py-2.5 text-xs font-bold text-cyber-cyan transition hover:bg-cyber-cyan/25"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>
                            {lang === "ar" ? "فتح واتساب ويب" : "Open WhatsApp Web"}
                          </span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-black/45 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-cyber-green hover:text-cyber-green"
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

      {/* Upgraded Heartfelt Footer */}
      <footer className="mt-16 overflow-hidden rounded-3xl border border-white/10 bg-[#060B15]/85 p-6 backdrop-blur-md sm:p-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyber-green/35 bg-cyber-green/10 px-3.5 py-1 text-xs font-semibold text-cyber-green">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyber-green" />
            <span>{PROFILE.availability[lang]}</span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
            {UI_COPY.footer.craftedBy[lang]}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            {UI_COPY.footer.gratitude[lang]}
          </p>

          <p className="mx-auto mt-4 max-w-2xl rounded-xl border border-cyber-cyan/25 bg-cyber-cyan/5 px-4 py-2.5 text-xs leading-relaxed text-slate-300">
            {UI_COPY.footer.disclaimer[lang]}
          </p>

          <p className="mt-4 inline-flex items-center justify-center gap-1.5 font-mono text-xs font-semibold text-cyber-cyan">
            <span>{lang === "ar" ? "صُمّم وطُوّر بكل حب" : "Crafted with love"}</span>
            <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
            <span>{lang === "ar" ? "— حمزة سعدي (2017 → 2026)" : "— Hamza Saadi (2017 → 2026)"}</span>
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-muted sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2.5 font-mono">
            <span className="font-semibold text-white">Hamza Saadi</span>
            <span className="text-slate-600">|</span>
            <span>{UI_COPY.footer.rights[lang]}</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-slate-400 transition hover:text-cyber-cyan"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={`https://api.whatsapp.com/send?phone=${WHATSAPP_DIGITS}`}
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
        </div>
      </footer>
    </section>
  );
}
