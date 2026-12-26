import type { BilingualText, DomainId } from "@/types/portfolio";

/**
 * Editable developer identity config.
 * Replace these values with your own details before publishing to GitHub Pages.
 */
export const PROFILE = {
  handle: "HAMZA SAADI",
  terminalUser: "hamza@saadi-dev",
  name: {
    ar: "حمزة سعدي — مطور ومهندس برمجيات متكامل",
    en: "Hamza Saadi — Senior Full-Stack & Systems Engineer",
  } as BilingualText,
  roleTag: {
    ar: "7+ سنوات خبرة · +500 مشروع منجز مع شركة مغربية رائدة · متعدد اللغات",
    en: "7+ Years Experience · 500+ Projects Delivered with a Leading Moroccan Tech Company",
  } as BilingualText,
  location: {
    ar: "المغرب · متاح للعمل عن بُعد وعالمياً",
    en: "Morocco · Remote & Worldwide Collaboration",
  } as BilingualText,
  availability: {
    ar: "متاح لمشاريع برمجية جادة واستشارات تقنية",
    en: "Open to Real-World Projects & Technical Advisory",
  } as BilingualText,
  email: "contact@hamza-dev.io",
  whatsapp: "+212 700-979284",
  whatsappUrl: "https://wa.me/212700979284",
  github: "https://github.com/theday01",
  linkedin: "https://www.linkedin.com/in/sdrh10",
  heroHeadline: {
    ar: "أبني برمجيات عملية تحل مشاكل حقيقية — بخبرة 7 سنوات وأكثر من 500 مشروع منجز.",
    en: "I build practical software that solves real business problems — backed by 7+ years and 500+ delivered projects.",
  } as BilingualText,
  heroSubheadline: {
    ar: "على مدار 7 سنوات شاركت في إنجاز وإطلاق أكثر من 500 مشروع برمجي بالتعاون مع شركة مغربية رائدة، تشمل التجارة الإلكترونية ونقاط البيع، أنظمة ERP/CRM، الدفع الإلكتروني، التوصيل، التعليم، الصحة، والذكاء الاصطناعي العملي باستخدام لغات مثل TypeScript و C# و Go و Java و Python و Rust و Flutter.",
    en: "Over 7 years, I have contributed to delivering 500+ software projects alongside a leading Moroccan technology company — spanning e-commerce & POS, ERP/CRM SaaS, payments, delivery tracking, education, healthcare, and applied AI across TypeScript, C#, Go, Java, Python, Rust, and Flutter.",
  } as BilingualText,
};

export const STATS = [
  {
    value: "7+",
    label: { ar: "سنوات خبرة برمجية عملية", en: "Years Building Software" },
    accent: "green" as const,
  },
  {
    value: "500+",
    label: { ar: "مشروع منجز مع شركة مغربية رائدة", en: "Projects w/ Leading Moroccan Firm" },
    accent: "cyan" as const,
  },
  {
    value: "8+",
    label: { ar: "لغات برمجة ومنظومات عمل أساسية", en: "Core Languages & Stacks" },
    accent: "purple" as const,
  },
  {
    value: "99.9%",
    label: { ar: "متوسط استقرار الأنظمة الإنتاجية", en: "Avg Production Stability" },
    accent: "amber" as const,
  },
];

export const TRUST_PILLARS = [
  {
    code: "01",
    accent: "green" as const,
    title: {
      ar: "خبرة إنتاجية حقيقية (+500 مشروع)",
      en: "Proven Delivery (500+ Projects)",
    },
    description: {
      ar: "العمل داخل شركة مغربية رائدة صقل قدرتي على تسليم الأنظمة بسرعة ونظام وجودة مستقرة مع عملاء مختلفين ومواعيد تسليم حقيقية.",
      en: "Delivering at scale with a leading Moroccan software company built disciplined execution, reliable estimates, and calm handling of real client deadlines.",
    },
  },
  {
    code: "02",
    accent: "cyan" as const,
    title: {
      ar: "فهم العمل قبل كتابة الكود",
      en: "Business Logic First",
    },
    description: {
      ar: "لا أبدأ بضجيج التقنيات، بل أفهم دورة الفوترة، المخزون، التوصيل، أو حجز المرضى كما يعمل الفريق فعلياً على أرض الواقع.",
      en: "Before choosing a framework, I map how invoicing, inventory, dispatch, or clinic reception actually operate day to day.",
    },
  },
  {
    code: "03",
    accent: "purple" as const,
    title: {
      ar: "أداء وأمان وحماية بيانات العملاء",
      en: "Security & Data Safety",
    },
    description: {
      ar: "صلاحيات دقيقة (RBAC)، نسخ احتياطي آلي، تشفير كلمات المرور والبيانات الطبية والمالية، وسجل عمليات يوضح من عدّل ماذا ومتى.",
      en: "Role-based access, automated backups, encrypted medical and payment records, and audit trails showing who changed what and when.",
    },
  },
  {
    code: "04",
    accent: "amber" as const,
    title: {
      ar: "صيانة سهلة وتواصل مباشر",
      en: "Maintainable Code & Clarity",
    },
    description: {
      ar: "أكتب كوداً نظيفاً وموثقاً يسهل على أي فريق صيانته وتطويره لاحقاً مع توضيح كامل للمراحل والمخاطر منذ اليوم الأول.",
      en: "Clean, well-structured codebases any team can maintain confidently, paired with transparent milestones and honest trade-offs.",
    },
  },
];

export const DOMAIN_LABELS: Record<DomainId, BilingualText> = {
  all: { ar: "جميع المشاريع", en: "All Projects" },
  fullstack: { ar: "التجارة والتعليم (Web)", en: "E-Commerce & EdTech" },
  backend: { ar: "ERP والدفع والصحة", en: "ERP, Fintech & Health" },
  mobile: { ar: "تطبيقات التوصيل والجوال", en: "Delivery & Mobile" },
  ai: { ar: "الذكاء الاصطناعي العملي", en: "Practical AI" },
  devops: { ar: "السحابة والتشغيل", en: "Cloud & DevOps" },
};

export const UI_COPY = {
  nav: {
    projects: { ar: "المشاريع", en: "Projects" },
    arsenal: { ar: "اللغات والمهارات", en: "Skills" },
    timeline: { ar: "المسار المهني", en: "Experience" },
    principles: { ar: "لماذا يثقون بي", en: "Why Trust Me" },
    contact: { ar: "تواصل", en: "Contact" },
    terminal: { ar: "الطرفية", en: "CLI" },
  },
  hero: {
    statusOnline: {
      ar: "7+ سنوات · +500 مشروع مع شركة مغربية رائدة",
      en: "7+ YRS · 500+ PROJECTS W/ MOROCCAN TECH FIRM",
    },
    ctaProjects: { ar: "استعرض المشاريع الواقعية", en: "Explore Real Projects" },
    ctaTerminal: { ar: "افتح الطرفية التفاعلية", en: "Open Interactive CLI" },
    readOnlyNote: {
      ar: "عرض تقني خالص بدون أزرار تحميل: اضغط على أي مشروع لاستعراض صوره، فريق العمل، كيف تم بناؤه، والأدوات والمشاكل الواقعية التي واجهتنا.",
      en: "Pure technical dossier mode (no downloads): click any project to inspect visuals, team credits, build phases, tooling, and real-world challenges.",
    },
  },
  projects: {
    sectionTag: { ar: "// نماذج من مشاريع حقيقية", en: "// SELECTED REAL-WORLD PROJECTS" },
    title: { ar: "8 مشاريع عملية موثّقة بالتفصيل التقني", en: "8 Practical Case Studies in Full Detail" },
    subtitle: {
      ar: "هذه النماذج الثمانية تلخص أبرز القطاعات التي عملت عليها ضمن أكثر من 500 مشروع منجز مع شركة مغربية رائدة — بأرقام واقعية ومشاكل يومية حقيقية يعرفها كل عميل ومطور.",
      en: "Eight realistic case studies representing the core sectors across 500+ projects delivered with a leading Moroccan company — grounded metrics and authentic day-to-day engineering challenges.",
    },
    filterByLang: { ar: "تصفية باللغة:", en: "Active language:" },
    clearFilter: { ar: "مسح التصفية", en: "Clear" },
    inspectHint: { ar: "اضغط لقراءة التفاصيل والصور والفريق", en: "Click to inspect full dossier" },
    countLabel: { ar: "مشاريع معروضة", en: "projects visible" },
    emptyState: {
      ar: "لا توجد مشاريع مطابقة للتصفية الحالية.",
      en: "No projects match the active filter.",
    },
  },
  modal: {
    dossierLabel: { ar: "ملف مشروع · للعرض فقط", en: "PROJECT DOSSIER · READ ONLY" },
    close: { ar: "إغلاق", en: "Close" },
    tabs: {
      overview: { ar: "نظرة عامة والصور", en: "Overview & Gallery" },
      architecture: { ar: "المعمارية والنظام", en: "Architecture" },
      process: { ar: "كيف تم البناء", en: "How It Was Built" },
      technical: { ar: "التفاصيل التقنية", en: "Technical Notes" },
      team: { ar: "الفريق والأدوات", en: "Team & Stack" },
    },
    contextHeading: { ar: "المشكلة الواقعية وهدف المشروع", en: "Real Problem & Project Goal" },
    keyMetricsHeading: { ar: "أرقام ونتائج واقعية", en: "Measured Real-World Metrics" },
    galleryHeading: { ar: "صور النظام وبيئة العمل", en: "System & Team Visuals" },
    zoomHint: { ar: "تكبير الصورة", en: "Expand" },
    archHeading: { ar: "مخطط المعمارية وتدفق البيانات", en: "System Architecture & Data Flow" },
    processHeading: { ar: "كيف تم تنفيذ المشروع خطوة بخطوة", en: "Step-by-Step Build Process" },
    deliverablesLabel: { ar: "المخرجات:", en: "Deliverables:" },
    techDetailsHeading: { ar: "قرارات وتفاصيل تقنية خالصة", en: "Pure Technical Implementation Details" },
    codeHeading: { ar: "مقتطف كود حقيقي من قلب المشروع", en: "Representative Production Code Snippet" },
    challengesHeading: { ar: "مشاكل حقيقية واجهتنا وكيف حللناها", en: "Real-World Challenges & Fixes" },
    problemLabel: { ar: "المشكلة", en: "Problem" },
    solutionLabel: { ar: "الحل", en: "Solution" },
    impactLabel: { ar: "النتيجة", en: "Outcome" },
    stackHeading: { ar: "الأدوات والتقنيات المستخدمة", en: "Tools & Technologies" },
    teamHeading: { ar: "الفريق الهندسي المشارك", en: "Engineering Team" },
    roleLabel: { ar: "دوري في المشروع", en: "My Role" },
    durationLabel: { ar: "مدة التنفيذ", en: "Duration" },
    teamLabel: { ar: "حجم الفريق", en: "Team Size" },
    yearLabel: { ar: "السنة", en: "Year" },
    prevProject: { ar: "المشروع السابق", en: "Previous" },
    nextProject: { ar: "المشروع التالي", en: "Next" },
  },
  arsenal: {
    sectionTag: { ar: "// اللغات والتقنيات المستخدمة فعلياً", en: "// PRACTICAL TECH STACK" },
    title: { ar: "متعدد اللغات حسب حاجة كل مشروع", en: "Polyglot Skills Grounded in Delivery" },
    subtitle: {
      ar: "اضغط على أي لغة أو تقنية لتصفية المشاريع المبنية بها مباشرة.",
      en: "Click any language or tool to filter the matching projects above.",
    },
    yrs: { ar: "سنوات", en: "yrs" },
  },
  timeline: {
    sectionTag: { ar: "// السجل المهني 2019 → 2026", en: "// EXPERIENCE LOG 2019 → 2026" },
    title: { ar: "7 سنوات من العمل الفعلي وتسليم +500 مشروع", en: "7 Years of Shipping Real Products" },
    subtitle: {
      ar: "تدرج واقعي من تطوير المتاجر والمواقع إلى قيادة أنظمة الشركات والتطبيقات والدفع والذكاء الاصطناعي بالتعاون مع شركة مغربية رائدة.",
      en: "A practical progression from web platforms to ERP/SaaS, payments, mobile delivery apps, and applied AI alongside a leading Moroccan software firm.",
    },
  },
  principles: {
    sectionTag: { ar: "// لماذا يثق العملاء في عملي", en: "// WHY CLIENTS TRUST ME" },
    title: { ar: "أسلوب عمل واضح يبني الثقة من أول مشروع", en: "Reliable Engineering Built on Real Experience" },
  },
  contact: {
    sectionTag: { ar: "// تواصل مباشر لمشروعك القادم", en: "// START A CONVERSATION" },
    title: { ar: "تحتاج مطوراً متمكناً لتنفيذ مشروع حقيقي؟", en: "Need a Proven Engineer for Your Next Project?" },
    subtitle: {
      ar: "تواصل معي مباشرة عبر واتساب، لينكدين، أو جيت هوب، أو جهّز تفاصيل مشروعك لإرسالها فوراً.",
      en: "Reach me directly on WhatsApp, LinkedIn, or GitHub, or send a structured project brief.",
    },
    whatsappLabel: { ar: "واتساب مباشر", en: "WhatsApp Direct" },
    whatsappSend: { ar: "إرسال التفاصيل عبر واتساب", en: "Send Brief via WhatsApp" },
    linkedinLabel: { ar: "لينكدين", en: "LinkedIn" },
    githubLabel: { ar: "جيت هوب", en: "GitHub" },
    copyEmail: { ar: "نسخ الرقم", en: "Copy Number" },
    copied: { ar: "تم النسخ!", en: "Copied!" },
    formName: { ar: "الاسم / الشركة", en: "Name / Company" },
    formEmail: { ar: "البريد الإلكتروني أو رقم الهاتف", en: "Email or Phone Number" },
    formScope: { ar: "نوع المشروع المطلوب", en: "Project Type" },
    formMessage: { ar: "اشرح فكرة المشروع أو المشكلة باختصار", en: "Project Details & Goals" },
    formSubmit: { ar: "إرسال الرسالة عبر واتساب", en: "Send Brief on WhatsApp" },
    formNote: {
      ar: "الموقع ثابت على GitHub Pages؛ الضغط على الإرسال يفتح محادثة واتساب جاهزة برسالتك مباشرة.",
      en: "This site is a static GitHub Pages export; submitting opens a pre-filled WhatsApp chat directly.",
    },
  },
  footer: {
    rights: {
      ar: "مبني بـ Next.js (Static Export) + TypeScript + Tailwind CSS.",
      en: "Built with Next.js (Static Export) + TypeScript + Tailwind CSS.",
    },
    status: {
      ar: "جاهز للنشر على GitHub Pages",
      en: "GitHub Pages Ready",
    },
  },
};
