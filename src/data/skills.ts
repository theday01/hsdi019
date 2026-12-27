import type { SkillGroup, TimelineEntry } from "@/types/portfolio";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "fullstack",
    code: "WEB.01",
    accent: "cyan",
    title: {
      ar: "لغات وتقنيات الويب المتكامل (Full-Stack Web)",
      en: "Full-Stack Web & APIs",
    },
    description: {
      ar: "بناء المتاجر الإلكترونية، منصات SaaS و LMS، واجهات الشركات متعددة اللغات (AR/FR/EN)، وواجهات GraphQL/REST.",
      en: "E-commerce stores, SaaS/LMS platforms, multilingual business portals (AR/FR/EN), and GraphQL/REST APIs.",
    },
    skills: [
      { name: "TypeScript / JavaScript", level: 95, years: 7, filterToken: "TypeScript" },
      { name: "PHP / Laravel", level: 92, years: 7 },
      { name: "Next.js / React", level: 94, years: 6, filterToken: "Next.js" },
      { name: "Node.js", level: 91, years: 7, filterToken: "Node.js" },
      { name: "HTML5 / CSS3 / Sass / Tailwind", level: 96, years: 9 },
      { name: "Ruby / Ruby on Rails", level: 82, years: 3 },
      { name: "GraphQL / REST API Design", level: 91, years: 6 },
    ],
  },
  {
    id: "backend",
    code: "SYS.02",
    accent: "green",
    title: {
      ar: "أنظمة الشركات و ERP والدفع وقواعد البيانات",
      en: "Backend, Systems & SQL",
    },
    description: {
      ar: "تصميم أنظمة الفوترة والموارد البشرية، بوابات الدفع والمطابقة المالية، والأنظمة عالية الأداء.",
      en: "Invoicing/HR ERPs, payment reconciliation gateways, high-performance systems, and relational databases.",
    },
    skills: [
      { name: "SQL (PostgreSQL / MySQL / SQL Server)", level: 95, years: 9, filterToken: "PostgreSQL" },
      { name: "C# / .NET 8", level: 88, years: 5, filterToken: "C#" },
      { name: "Go (Golang)", level: 89, years: 4, filterToken: "Go" },
      { name: "Java / Spring Boot", level: 88, years: 6, filterToken: "Java" },
      { name: "C / C++", level: 83, years: 5 },
      { name: "Kafka / Redis", level: 85, years: 4, filterToken: "Redis" },
    ],
  },
  {
    id: "mobile",
    code: "MOB.03",
    accent: "green",
    title: {
      ar: "تطبيقات التوصيل والجوال",
      en: "Mobile Engineering",
    },
    description: {
      ar: "تطبيقات Android و iOS لمتابعة الطلبات، الخرائط الحية، مسح الباركود، والعمل عند انقطاع الإنترنت.",
      en: "Cross-platform and native mobile apps for live courier GPS tracking, barcode scanning, and offline sync.",
    },
    skills: [
      { name: "Flutter / Dart", level: 90, years: 5, filterToken: "Flutter" },
      { name: "Kotlin", level: 83, years: 4, filterToken: "Kotlin" },
      { name: "Swift", level: 79, years: 3, filterToken: "Swift" },
      { name: "SQLite / Offline Sync", level: 89, years: 6, filterToken: "SQLite" },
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
      ar: "قراءة الفواتير وسندات التوصيل تلقائياً (OCR)، مساعدات دعم العملاء بالدارجة/العربية/الفرنسية، وتحليل البيانات.",
      en: "Invoice & receipt OCR automation, order-aware support chatbots, and business analytics pipelines.",
    },
    skills: [
      { name: "Python", level: 93, years: 7, filterToken: "Python" },
      { name: "FastAPI", level: 90, years: 5, filterToken: "FastAPI" },
      { name: "PyTorch", level: 80, years: 3, filterToken: "PyTorch" },
      { name: "OpenCV / OCR", level: 84, years: 4, filterToken: "OpenCV" },
    ],
  },
  {
    id: "devops",
    code: "OPS.05",
    accent: "amber",
    title: {
      ar: "السحابة و DevOps وأتمتة السيرفرات",
      en: "Cloud, DevOps & Shell",
    },
    description: {
      ar: "إدارة وتشغيل مئات المشاريع بشكل مستقر عبر Docker و Kubernetes و Terraform وسكربتات Bash.",
      en: "Running reliable client fleets via Rust gateways, Bash automation, Docker, Kubernetes, Terraform, and AWS.",
    },
    skills: [
      { name: "Rust", level: 82, years: 3, filterToken: "Rust" },
      { name: "Bash / Shell Scripting", level: 90, years: 7 },
      { name: "Docker", level: 94, years: 6, filterToken: "Docker" },
      { name: "Kubernetes", level: 84, years: 4, filterToken: "Kubernetes" },
      { name: "Terraform / AWS", level: 85, years: 4, filterToken: "Terraform" },
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    year: "2023 — 2026",
    accent: "green",
    role: {
      ar: "مطور أول ومشرف تقني — أنظمة متكاملة وذكاء اصطناعي",
      en: "Senior Software Engineer & Technical Lead",
    },
    focus: {
      ar: "أتمتة الفواتير بالذكاء الاصطناعي، الدفع الإلكتروني، وتشغيل مئات المشاريع السحابية",
      en: "Practical AI Automation, Payment Gateways & Multi-Client Cloud Ops",
    },
    highlights: [
      {
        ar: "إطلاق نظام DocuMind لقراءة الفواتير وسندات التسليم بالعربية والفرنسية وتقليص الإدخال اليدوي 70%.",
        en: "Shipped DocuMind Arabic/French invoice OCR and WhatsApp support assistant cutting manual entry by 70%.",
      },
      {
        ar: "بناء بوابة EdgeGate & Ops لتوحيد استضافة +500 بيئة عميل مع نسخ احتياطي آلي وأتمتة Bash/Terraform.",
        en: "Built EdgeGate & Ops gateway and IaC pipelines standardizing 500+ client environments with automated backups.",
      },
    ],
    languages: ["Python", "Go", "Rust", "Docker", "Terraform"],
  },
  {
    year: "2021 — 2023",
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
    languages: ["TypeScript", "C#", "Java", "Flutter", "SQL"],
  },
  {
    year: "2019 — 2021",
    accent: "purple",
    role: {
      ar: "مطور ويب ومتاجر إلكترونية ونقاط بيع (Freelance & Agency)",
      en: "Full-Stack Web, E-Commerce & POS Developer",
    },
    focus: {
      ar: "بناء المتاجر متعددة الفروع ومزامنة المخزون والعمل مع عملاء من الخليج وأوروبا",
      en: "Multi-Branch Stores, POS Sync & International Freelance Clients",
    },
    highlights: [
      {
        ar: "تطوير نظام SouqPOS لربط متجر إلكتروني بـ 18 نقطة بيع فعلية ومخزن مركزي.",
        en: "Built SouqPOS connecting an online storefront with 18 retail branches and a central warehouse.",
      },
      {
        ar: "تنفيذ مشاريع متاجر و SaaS باستخدام PHP/Laravel و Ruby on Rails و Next.js و GraphQL.",
        en: "Delivered e-commerce and SaaS platforms using PHP/Laravel, Ruby on Rails, Next.js, and GraphQL.",
      },
    ],
    languages: ["PHP/Laravel", "TypeScript", "Ruby", "Node.js", "GraphQL"],
  },
  {
    year: "2017 — 2019",
    accent: "amber",
    role: {
      ar: "بداية المسار البرمجي — تأسيس قوي في اللغات وقواعد البيانات",
      en: "Software Development Foundations (Started 2017)",
    },
    focus: {
      ar: "البرمجة بـ C/C++ و SQL و HTML/CSS/JS وبناء أول المواقع والأنظمة الحقيقية",
      en: "Core Programming in C/C++, SQL, HTML/CSS/JS & Early Client Web Apps",
    },
    highlights: [
      {
        ar: "تعلم وإتقان الخوارزميات وهياكل البيانات بلغات C/C++ و SQL وتصميم قواعد بيانات MySQL/PostgreSQL.",
        en: "Built strong algorithmic and relational database foundations in C/C++, MySQL, and PostgreSQL.",
      },
      {
        ar: "تطوير أول مواقع الشركات ولوحات التحكم باللغتين العربية (RTL) والفرنسية مع سكربتات Bash.",
        en: "Shipped initial Arabic RTL / French business portals and Linux Bash deployment scripts.",
      },
    ],
    languages: ["C/C++", "SQL", "HTML/CSS/Sass", "JavaScript", "Bash"],
  },
];
