import type { SkillGroup, TimelineEntry } from "@/types/portfolio";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "fullstack",
    code: "WEB.01",
    accent: "cyan",
    title: {
      ar: "المتاجر والمنصات (Full-Stack Web)",
      en: "E-Commerce & Full-Stack Web",
    },
    description: {
      ar: "بناء المتاجر الإلكترونية، أنظمة نقاط البيع، منصات التعليم SaaS، ولوحات التحكم السريعة باللغتين العربية والفرنسية/الإنجليزية.",
      en: "E-commerce stores, POS web terminals, LMS/SaaS platforms, and bilingual admin dashboards.",
    },
    skills: [
      { name: "TypeScript", level: 94, years: 6, filterToken: "TypeScript" },
      { name: "Next.js", level: 93, years: 5, filterToken: "Next.js" },
      { name: "React", level: 94, years: 6, filterToken: "React" },
      { name: "Node.js", level: 91, years: 7, filterToken: "Node.js" },
      { name: "Redis", level: 86, years: 5, filterToken: "Redis" },
      { name: "Tailwind CSS", level: 95, years: 4 },
    ],
  },
  {
    id: "backend",
    code: "SYS.02",
    accent: "green",
    title: {
      ar: "أنظمة الشركات و ERP والدفع والصحة",
      en: "ERP, Payments & Backend Cores",
    },
    description: {
      ar: "بناء واجهات APIs، أنظمة الفوترة والموارد البشرية، بوابات الدفع والمطابقة المالية، وملفات المرضى والعيادات.",
      en: "Production APIs, invoicing/HR ERPs, payment reconciliation gateways, and healthcare scheduling systems.",
    },
    skills: [
      { name: "C# / .NET 8", level: 88, years: 4, filterToken: "C#" },
      { name: "Go (Golang)", level: 89, years: 4, filterToken: "Go" },
      { name: "Java / Spring Boot", level: 87, years: 5, filterToken: "Java" },
      { name: "PostgreSQL", level: 94, years: 7, filterToken: "PostgreSQL" },
      { name: "Kafka / Queues", level: 82, years: 3, filterToken: "Kafka" },
    ],
  },
  {
    id: "mobile",
    code: "MOB.03",
    accent: "green",
    title: {
      ar: "تطبيقات التوصيل والجوال",
      en: "Delivery & Mobile Apps",
    },
    description: {
      ar: "تطبيقات Android و iOS لمتابعة الطلبات، الخرائط الحية، مسح الباركود، والعمل عند انقطاع الإنترنت.",
      en: "Cross-platform and native mobile apps for live courier GPS tracking, barcode scanning, and offline sync.",
    },
    skills: [
      { name: "Flutter / Dart", level: 90, years: 4, filterToken: "Flutter" },
      { name: "Kotlin", level: 82, years: 3, filterToken: "Kotlin" },
      { name: "Swift", level: 78, years: 3, filterToken: "Swift" },
      { name: "SQLite / Offline", level: 88, years: 5, filterToken: "SQLite" },
    ],
  },
  {
    id: "ai",
    code: "AI.04",
    accent: "purple",
    title: {
      ar: "الذكاء الاصطناعي العملي والأتمتة",
      en: "Practical AI & Automation",
    },
    description: {
      ar: "قراءة الفواتير وسندات التوصيل تلقائياً (OCR)، مساعدات دعم العملاء بالدارجة/العربية/الفرنسية، وتقارير تحليل البيانات.",
      en: "Invoice & receipt OCR automation, order-aware support chatbots, and business analytics pipelines.",
    },
    skills: [
      { name: "Python", level: 93, years: 6, filterToken: "Python" },
      { name: "FastAPI", level: 90, years: 4, filterToken: "FastAPI" },
      { name: "PyTorch", level: 80, years: 3, filterToken: "PyTorch" },
      { name: "OpenCV / OCR", level: 84, years: 4, filterToken: "OpenCV" },
    ],
  },
  {
    id: "devops",
    code: "OPS.05",
    accent: "amber",
    title: {
      ar: "البنية السحابية وتشغيل المشاريع",
      en: "Cloud, DevOps & Reliability",
    },
    description: {
      ar: "إدارة خوادم مئات العملاء بشكل منظم عبر Docker و Kubernetes و Terraform مع نسخ احتياطي آلي ومراقبة فورية.",
      en: "Running reliable client fleets via Rust gateways, Docker, Kubernetes, Terraform, automated backups, and monitoring.",
    },
    skills: [
      { name: "Rust", level: 82, years: 3, filterToken: "Rust" },
      { name: "Docker", level: 94, years: 6, filterToken: "Docker" },
      { name: "Kubernetes", level: 84, years: 4, filterToken: "Kubernetes" },
      { name: "Terraform", level: 82, years: 3, filterToken: "Terraform" },
      { name: "AWS", level: 86, years: 4, filterToken: "AWS" },
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    year: "2024 — 2026",
    accent: "green",
    role: {
      ar: "مطور أول ومشرف تقني — تسليم الأنظمة المتكاملة",
      en: "Senior Software Engineer & Technical Lead",
    },
    focus: {
      ar: "أتمتة الفواتير بالذكاء الاصطناعي، الدفع الإلكتروني، وتشغيل مئات البيئات السحابية",
      en: "Practical AI Automation, Payment Gateways & Multi-Client Cloud Ops",
    },
    highlights: [
      {
        ar: "إطلاق نظام DocuMind لقراءة الفواتير وسندات التسليم بالعربية والفرنسية وتقليص الإدخال اليدوي بنسبة 70%.",
        en: "Shipped DocuMind Arabic/French invoice OCR and WhatsApp support assistant cutting manual entry by 70%.",
      },
      {
        ar: "تطوير بوابة EdgeGate & Ops لإدارة وتوحيد استضافة مئات مشاريع العملاء مع نسخ احتياطي آلي.",
        en: "Built EdgeGate & Ops gateway and IaC pipelines standardizing deployments across hundreds of client environments.",
      },
    ],
    languages: ["Python", "Go", "Rust", "Docker", "Terraform"],
  },
  {
    year: "2022 — 2024",
    accent: "cyan",
    role: {
      ar: "مهندس Full-Stack وقائد مشاريع — شركة مغربية رائدة",
      en: "Senior Full-Stack Engineer — Leading Moroccan Tech Firm",
    },
    focus: {
      ar: "المشاركة في إنجاز وإطلاق +500 مشروع لعملاء التجارة، الشركات، الصحة، والتعليم",
      en: "Contributing to 500+ Shipped Projects Across Retail, SMEs, Health & EdTech",
    },
    highlights: [
      {
        ar: "تطوير أنظمة MizanERP و ShifaCare و DirasaLMS لعدة شركات وعيادات ومراكز تدريب.",
        en: "Delivered MizanERP, ShifaCare clinic management, and DirasaLMS for SMEs, clinics, and training centers.",
      },
      {
        ar: "قيادة تطوير تطبيق Wassel للتوصيل وتتبع الطلبات على Android و iOS بمتوسط 850 طلب يومياً.",
        en: "Led Wassel delivery and live tracking mobile app handling ~850 daily courier deliveries.",
      },
    ],
    languages: ["TypeScript", "C#", "Java", "Flutter", "PostgreSQL"],
  },
  {
    year: "2020 — 2022",
    accent: "purple",
    role: {
      ar: "مطور تطبيقات ويب ومتاجر إلكترونية ونقاط بيع",
      en: "Web, E-Commerce & POS Developer",
    },
    focus: {
      ar: "بناء المتاجر متعددة الفروع ومزامنة المخزون والفوترة الإلكترونية",
      en: "Multi-Branch Stores, Offline-Safe POS & Inventory Sync",
    },
    highlights: [
      {
        ar: "بناء نظام SouqPOS لربط متجر إلكتروني بـ 18 نقطة بيع فعلية ومخزن مركزي.",
        en: "Built SouqPOS connecting an online storefront with 18 retail branches and a central warehouse.",
      },
      {
        ar: "ربط بوابات الدفع المحلي وخيارات الدفع عند الاستلام مع تقارير إغلاق يومية تلقائية.",
        en: "Integrated local card payment gateways and COD settlement reports with daily cash-drawer closure.",
      },
    ],
    languages: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Redis"],
  },
  {
    year: "2019 — 2020",
    accent: "amber",
    role: {
      ar: "مطور برمجيات (Full-Stack Developer)",
      en: "Full-Stack Software Developer",
    },
    focus: {
      ar: "أساسيات قواعد البيانات، واجهات APIs، المواقع التجارية، و Docker",
      en: "Relational Databases, REST APIs, Business Portals & Docker",
    },
    highlights: [
      {
        ar: "تنفيذ عشرات المواقع ولوحات الإدارة المتجاوبة مع دعم كامل للغة العربية (RTL) والفرنسية.",
        en: "Built dozens of responsive business websites and admin panels with full Arabic RTL and French support.",
      },
      {
        ar: "اعتماد Docker و Git workflows لتوحيد بيئات التطوير والتسليم السريع.",
        en: "Adopted Docker and structured Git workflows to speed up testing and client handovers.",
      },
    ],
    languages: ["JavaScript", "TypeScript", "React", "Node.js", "Docker"],
  },
];
