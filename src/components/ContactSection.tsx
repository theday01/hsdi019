"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  MessageCircle,
  Send,
  Terminal,
} from "lucide-react";
import type { Language } from "@/types/portfolio";
import { PROFILE, UI_COPY } from "@/data/profile";

interface ContactSectionProps {
  lang: Language;
  onOpenTerminal: () => void;
}

export function ContactSection({ lang, onOpenTerminal }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [replyContact, setReplyContact] = useState("");
  const [scope, setScope] = useState(
    lang === "ar" ? "متجر إلكتروني / نقاط بيع / منصة تعليمية" : "E-Commerce, POS or E-Learning Platform"
  );
  const [message, setMessage] = useState("");

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.whatsapp);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      lang === "ar" ? "مرحباً حمزة سعدي، لدي استفسار بخصوص مشروع برمجي:" : "Hello Hamza Saadi, I have a project inquiry:",
      `${lang === "ar" ? "الاسم/الشركة" : "Name/Company"}: ${name}`,
      `${lang === "ar" ? "التواصل" : "Contact"}: ${replyContact}`,
      `${lang === "ar" ? "نوع المشروع" : "Project Type"}: ${scope}`,
      "",
      message,
    ];
    const encoded = encodeURIComponent(lines.join("\n"));
    window.open(`${PROFILE.whatsappUrl}?text=${encoded}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-7xl px-4 pb-12 pt-20 sm:px-6 lg:px-8"
    >
      <div className="glass-panel relative overflow-hidden rounded-3xl border border-cyber-green/30 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-10">
        <div className="pointer-events-none absolute -end-20 -top-20 h-64 w-64 rounded-full bg-cyber-green/12 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-24 -start-16 h-64 w-64 rounded-full bg-cyber-purple/12 blur-[90px]" />

        <div className="relative grid gap-10 lg:grid-cols-12">
          {/* Left Info & Direct Channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-widest text-cyber-green">
              {UI_COPY.contact.sectionTag[lang]}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              {UI_COPY.contact.title[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {UI_COPY.contact.subtitle[lang]}
            </p>

            {/* Availability Pill */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-cyber-green/30 bg-cyber-green/10 px-3.5 py-2 text-xs font-semibold text-cyber-green">
              <span className="h-2 w-2 rounded-full bg-cyber-green shadow-[0_0_8px_#00FFA3]" />
              {PROFILE.availability[lang]}
            </div>

            {/* WhatsApp Direct Box */}
            <div
              dir="ltr"
              className="mt-6 flex items-center justify-between gap-2 rounded-xl border border-cyber-green/35 bg-black/50 p-3.5"
            >
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 items-center gap-2.5 text-white transition hover:text-cyber-green"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-cyber-green" />
                <span className="truncate font-mono text-sm font-semibold">
                  {PROFILE.whatsapp}
                </span>
              </a>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-cyber-green/40 bg-cyber-green/10 px-3 py-1.5 font-mono text-xs font-semibold text-cyber-green transition hover:bg-cyber-green/20"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? UI_COPY.contact.copied[lang] : UI_COPY.contact.copyEmail[lang]}</span>
              </button>
            </div>

            {/* LinkedIn & GitHub Direct Links */}
            <div className="mt-3.5 grid grid-cols-2 gap-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 rounded-xl border border-cyber-cyan/30 bg-cyber-cyan/8 px-4 py-3 text-sm font-semibold text-cyber-cyan transition hover:border-cyber-cyan hover:bg-cyber-cyan/16"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4 shrink-0" />
                  <span>{UI_COPY.contact.linkedinLabel[lang]}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white transition hover:border-cyber-purple hover:bg-cyber-purple/12 hover:text-[#E9D5FF]"
              >
                <span className="flex items-center gap-2">
                  <Github className="h-4 w-4 shrink-0" />
                  <span>{UI_COPY.contact.githubLabel[lang]}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-muted transition hover:text-cyber-green"
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>$ open --interactive-cli</span>
            </button>
          </div>

          {/* Right WhatsApp Project Brief Form */}
          <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-300">
                  {UI_COPY.contact.formName[lang]}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === "ar" ? "أحمد — شركة تقنية" : "Alex — Company Name"}
                  className="w-full rounded-xl border border-white/12 bg-black/45 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-cyber-cyan focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-300">
                  {UI_COPY.contact.formEmail[lang]}
                </span>
                <input
                  type="text"
                  required
                  dir="ltr"
                  value={replyContact}
                  onChange={(e) => setReplyContact(e.target.value)}
                  placeholder="name@company.com / +212..."
                  className="w-full rounded-xl border border-white/12 bg-black/45 px-4 py-3 font-mono text-sm text-white placeholder:text-slate-600 focus:border-cyber-cyan focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-slate-300">
                {UI_COPY.contact.formScope[lang]}
              </span>
              <select
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className="w-full rounded-xl border border-white/12 bg-[#070C16] px-4 py-3 text-sm text-white focus:border-cyber-cyan focus:outline-none"
              >
                <option value="E-Commerce / POS / LMS">
                  {lang === "ar" ? "متجر إلكتروني / نقاط بيع / منصة تعليمية" : "E-Commerce, POS or E-Learning Platform"}
                </option>
                <option value="ERP / CRM / HR / Invoicing">
                  {lang === "ar" ? "نظام إدارة شركات (ERP / CRM / HR / فواتير)" : "Business Software (ERP, CRM, HR & Invoicing)"}
                </option>
                <option value="Payments & Fintech">
                  {lang === "ar" ? "بوابة دفع أو مطابقة معاملات مالية" : "Payments, Wallets & Reconciliation"}
                </option>
                <option value="Delivery & Mobile App">
                  {lang === "ar" ? "تطبيق توصيل أو تطبيق جوال (Flutter / Native)" : "Delivery & Mobile App (Flutter / Kotlin / Swift)"}
                </option>
                <option value="AI Automation & Cloud Ops">
                  {lang === "ar" ? "أتمتة بالذكاء الاصطناعي أو تشغيل سحابي (DevOps)" : "Practical AI Automation or Cloud/DevOps"}
                </option>
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-slate-300">
                {UI_COPY.contact.formMessage[lang]}
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === "ar"
                    ? "اكتب ملخصاً عن فكرة المشروع، المزايا المطلوبة، والجدول الزمني..."
                    : "Outline the project idea, target features, and expected timeline..."
                }
                className="w-full rounded-xl border border-white/12 bg-black/45 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-cyber-cyan focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00FFA3] to-[#00E5FF] px-6 py-3 text-sm font-bold text-[#04070D] shadow-[0_0_24px_rgba(0,255,163,0.22)] transition hover:scale-[1.015]"
              >
                <Send className="h-4 w-4" />
                <span>{UI_COPY.contact.formSubmit[lang]}</span>
              </button>
            </div>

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
