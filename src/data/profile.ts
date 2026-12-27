import type { BilingualText, DomainId } from "@/types/portfolio";

/**
 * Editable developer identity config.
 * Updated with Hamza Saadi's real contact details and 2017 -> 2026 track record.
 */
export const PROFILE = {
  handle: "HAMZA SAADI",
  terminalUser: "hamza@saadi-dev",
  codingStartYear: 2017,
  name: {
    ar: "حمزة سعدي — مطور ومهندس برمجيات متكامل",
    en: "Hamza Saadi — Senior Full-Stack & Systems Engineer",
  } as BilingualText,
  roleTag: {
    ar: "9+ سنوات خبرة (منذ 2017) · +500 مشروع مع شركة مغربية رائدة · متعدد اللغات",
    en: "9+ Years Experience (Since 2017) · 500+ Projects w/ Leading Moroccan Tech Firm",
  } as BilingualText,
  location: {
    ar: "المغرب · متاح للعمل عن بُعد وعالمياً",
    en: "Morocco · Remote & Worldwide Collaboration",
  } as BilingualText,
  availability: {
    ar: "متاح للعمل الآن فوراً — جاهز لمشروعك القادم",
    en: "Available for Work Immediately — Ready for Your Next Project",
  } as BilingualText,
  availableShort: {
    ar: "متاح للعمل الآن فوراً",
    en: "Available Now",
  } as BilingualText,
  email: "contactus24h24h@gmail.com",
  whatsapp: "+212 700-979284",
  whatsappUrl: "https://wa.me/212700979284",
  github: "https://github.com/theday01",
  linkedin: "https://www.linkedin.com/in/sdrh10",
  heroHeadline: {
    ar: "أبني برمجيات عملية تحل مشاكل حقيقية — بخبرة منذ 2017 وأكثر من 500 مشروع منجز.",
    en: "I build practical software that solves real business problems — coding since 2017 with 500+ delivered projects.",
  } as BilingualText,
  heroSubheadline: {
    ar: "بدأت رحلتي في البرمجة منذ سنة 2017، وعلى مدار أكثر من 9 سنوات ساهمت في إنجاز وإطلاق +500 مشروع برمجي بالتعاون مع شركة مغربية رائدة ومع عملاء كمستقل حول العالم، عبر لغات وتقنيات متنوعة: TypeScript و PHP/Laravel و C# و Go و Java و Python و Rust و Ruby و C/C++ و SQL و Flutter.",
    en: "I started programming in 2017, and over 9+ years I have contributed to delivering 500+ software projects alongside a leading Moroccan technology company and international freelance clients — spanning TypeScript, PHP/Laravel, C#, Go, Java, Python, Rust, Ruby, C/C++, SQL, and Flutter.",
  } as BilingualText,
};

export const STATS = [
  {
    value: "9+",
    label: { ar: "سنوات خبرة برمجية (منذ 2017)", en: "Years Coding (Since 2017)" },
    accent: "green" as const,
  },
  {
    value: "500+",
    label: { ar: "مشروع منجز مع شركة مغربية رائدة", en: "Projects w/ Leading Moroccan Firm" },
    accent: "cyan" as const,
  },
  {
    value: "16+",
    label: { ar: "لغة برمجة ومنظومة عمل متقنة", en: "Languages & Core Stacks" },
    accent: "purple" as const,
  },
  {
    value: "20",
    label: { ar: "دولة تعاونت معها كمستقل", en: "Countries Served Globally" },
    accent: "amber" as const,
  },
];

export const FREELANCE_REGIONS = [
  {
    id: "arab",
    accent: "green" as const,
    title: { ar: "المغرب والعالم العربي والخليج", en: "Morocco, Arab World & Gulf" },
    subtitle: { ar: "تعاون مباشر بالعربية والفرنسية والإنجليزية", en: "Direct collaboration across MENA" },
    countries: [
      { code: "MA", ar: "المغرب", en: "Morocco" },
      { code: "SA", ar: "السعودية", en: "Saudi Arabia" },
      { code: "AE", ar: "الإمارات", en: "UAE" },
      { code: "QA", ar: "قطر", en: "Qatar" },
      { code: "KW", ar: "الكويت", en: "Kuwait" },
      { code: "EG", ar: "مصر", en: "Egypt" },
      { code: "JO", ar: "الأردن", en: "Jordan" },
    ],
  },
  {
    id: "europe",
    accent: "cyan" as const,
    title: { ar: "أوروبا", en: "Europe" },
    subtitle: { ar: "تسليم مطابق لمعايير الجودة والخصوصية الأوروبية", en: "Delivery aligned with European quality & privacy standards" },
    countries: [
      { code: "FR", ar: "فرنسا", en: "France" },
      { code: "ES", ar: "إسبانيا", en: "Spain" },
      { code: "DE", ar: "ألمانيا", en: "Germany" },
      { code: "BE", ar: "بلجيكا", en: "Belgium" },
      { code: "NL", ar: "هولندا", en: "Netherlands" },
      { code: "GB", ar: "المملكة المتحدة", en: "United Kingdom" },
      { code: "CH", ar: "سويسرا", en: "Switzerland" },
    ],
  },
  {
    id: "asia_na",
    accent: "purple" as const,
    title: { ar: "آسيا وأمريكا الشمالية", en: "Asia & North America" },
    subtitle: { ar: "تعاون مرن عن بُعد عبر المناطق الزمنية", en: "Flexible remote collaboration across time zones" },
    countries: [
      { code: "US", ar: "الولايات المتحدة", en: "United States" },
      { code: "CA", ar: "كندا", en: "Canada" },
      { code: "TR", ar: "تركيا", en: "Turkey" },
      { code: "SG", ar: "سنغافورة", en: "Singapore" },
      { code: "MY", ar: "ماليزيا", en: "Malaysia" },
      { code: "JP", ar: "اليابان", en: "Japan" },
    ],
  },
];

export const TRUST_PILLARS = [
  {
    code: "01",
    accent: "green" as const,
    title: {
      ar: "خبرة إنتاجية منذ 2017 (+500 مشروع)",
      en: "Shipping Since 2017 (500+ Projects)",
    },
    description: {
      ar: "العمل منذ 2017 ومع شركة مغربية رائدة صقل قدرتي على تسليم الأنظمة بسرعة ونظام وجودة مستقرة مع عملاء مختلفين ومواعيد حقيقية.",
      en: "Building software since 2017 with a leading Moroccan firm honed disciplined execution, realistic estimates, and dependable production delivery.",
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
      ar: "أمان وحماية بيانات العملاء",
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
    timeline: { ar: "المسار", en: "Experience" },
    global: { ar: "دول التعاون", en: "Global" },
    principles: { ar: "لماذا يثقون بي", en: "Why Trust Me" },
    contact: { ar: "تواصل", en: "Contact" },
    terminal: { ar: "الطرفية", en: "CLI" },
  },
  hero: {
    statusOnline: {
      ar: "متاح للعمل الآن فوراً · منذ 2017 · +500 مشروع",
      en: "AVAILABLE FOR WORK NOW · SINCE 2017 · 500+ PROJECTS",
    },
    ctaProjects: { ar: "استعرض المشاريع الواقعية", en: "Explore Real Projects" },
    ctaTerminal: { ar: "افتح الطرفية التفاعلية", en: "Open Interactive CLI" },
    readOnlyNote: {
      ar: "عرض تقني خالص بدون أزرار تحميل: اضغط على أي مشروع لاستعراض صوره التوضيحية، فريق العمل، كيف تم بناؤه، والأدوات والمشاكل الواقعية التي واجهتنا.",
      en: "Pure technical dossier mode (no downloads): click any project to inspect illustrative visuals, team credits, build phases, tooling, and real-world challenges.",
    },
  },
  projects: {
    sectionTag: { ar: "// نماذج من مشاريع حقيقية", en: "// SELECTED REAL-WORLD PROJECTS" },
    title: { ar: "14 مشروعاً عملياً موثّقاً بالتفصيل التقني", en: "14 Practical Case Studies in Full Detail" },
    subtitle: {
      ar: "هذه النماذج الـ 14 تلخص أبرز القطاعات التي عملت عليها ضمن أكثر من 500 مشروع منجز مع شركة مغربية رائدة — بأرقام واقعية ومشاكل يومية حقيقية يعرفها كل عميل ومطور.",
      en: "Fourteen realistic case studies representing the core sectors across 500+ projects delivered with a leading Moroccan company — grounded metrics and authentic day-to-day engineering challenges.",
    },
    filterByLang: { ar: "تصفية باللغة:", en: "Active language:" },
    clearFilter: { ar: "مسح التصفية", en: "Clear" },
    inspectHint: { ar: "اضغط لقراءة التفاصيل والصور والفريق", en: "Click to inspect full dossier" },
    countLabel: { ar: "مشاريع معروضة", en: "projects visible" },
    emptyState: {
      ar: "لا توجد مشاريع مطابقة للتصفية الحالية.",
      en: "No projects match the active filter.",
    },
    illustrativeNote: {
      ar: "ملاحظة: لقطات الشاشة المعروضة هي واجهات توضيحية لشرح كل مشروع وبنيته، وليست المنتج النهائي الفعلي.",
      en: "Note: The screenshots shown are illustrative previews to demonstrate each project, not the final production product.",
    },
  },
  freelance: {
    sectionTag: { ar: "// تعاون دولي كمستقل", en: "// FREELANCE WORLDWIDE" },
    title: { ar: "دول اشتغلت مع عملائها عن بُعد (Freelance)", en: "Countries I Have Collaborated With" },
    subtitle: {
      ar: "على مدار عملي منذ 2017 تعاونت مع أصحاب شركات ومشاريع من العالم العربي والخليج وأوروبا وآسيا وأمريكا الشمالية بمرونة عالية في التواصل ومواعيد التسليم.",
      en: "Since 2017, I have worked remotely with founders, SMEs, and engineering teams across MENA, Europe, Asia, and North America with reliable communication across time zones.",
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
    galleryHeading: { ar: "واجهات توضيحية للمشروع", en: "Illustrative System Visuals" },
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
    title: { ar: "أكثر من 16 لغة وتقنية حسب حاجة كل مشروع", en: "16+ Languages & Stacks Grounded in Delivery" },
    subtitle: {
      ar: "اضغط على أي لغة أو تقنية لتصفية المشاريع المرتبطة بها مباشرة.",
      en: "Click any language or tool to filter the matching projects above.",
    },
    yrs: { ar: "سنوات", en: "yrs" },
  },
  timeline: {
    sectionTag: { ar: "// السجل المهني 2017 → 2026", en: "// EXPERIENCE LOG 2017 → 2026" },
    title: { ar: "9+ سنوات من العمل الفعلي وتسليم +500 مشروع", en: "9+ Years of Shipping Real Products" },
    subtitle: {
      ar: "تدرج واقعي بدأ منذ سنة 2017 من أساسيات الويب وتطبيقات الشركات إلى قيادة مشاريع متكاملة مع شركة مغربية رائدة وعملاء دوليين.",
      en: "A practical journey starting in 2017 — growing from web foundations into full-scale systems delivered with a leading Moroccan firm and global clients.",
    },
  },
  principles: {
    sectionTag: { ar: "// لماذا يثق العملاء في عملي", en: "// WHY CLIENTS TRUST ME" },
    title: { ar: "أسلوب عمل واضح يبني الثقة من أول مشروع", en: "Reliable Engineering Built on Real Experience" },
  },
  contact: {
    sectionTag: { ar: "// تواصل مباشر لمشروعك القادم", en: "// START A CONVERSATION" },
    title: { ar: "تحتاج مطوراً متمكناً وجاهزاً للعمل الآن؟", en: "Need a Proven Engineer Ready to Start Now?" },
    subtitle: {
      ar: "أنا متاح للعمل الفوري — تواصل معي مباشرة عبر واتساب أو البريد الإلكتروني أو لينكدين أو جيت هوب.",
      en: "I am available immediately — reach out via WhatsApp, email, LinkedIn, or GitHub.",
    },
    whatsappLabel: { ar: "واتساب مباشر", en: "WhatsApp Direct" },
    whatsappSend: { ar: "إرسال التفاصيل عبر واتساب", en: "Send Brief via WhatsApp" },
    emailLabel: { ar: "البريد الإلكتروني", en: "Direct Email" },
    linkedinLabel: { ar: "لينكدين", en: "LinkedIn" },
    githubLabel: { ar: "جيت هوب", en: "GitHub" },
    copyEmail: { ar: "نسخ", en: "Copy" },
    copied: { ar: "تم النسخ!", en: "Copied!" },
    formName: { ar: "الاسم / الشركة", en: "Name / Company" },
    formEmail: { ar: "البريد الإلكتروني أو رقم الهاتف", en: "Email or Phone Number" },
    formScope: { ar: "نوع المشروع المطلوب", en: "Project Type" },
    formMessage: { ar: "اشرح فكرة المشروع أو المشكلة باختصار", en: "Project Details & Goals" },
    formSubmit: { ar: "إرسال الرسالة عبر واتساب", en: "Send Brief on WhatsApp" },
    formNote: {
      ar: "الموقع ثابت على GitHub Pages؛ عند الضغط يتم فتح واتساب مباشرة برسالتك مع بطاقة تأكيد ونسخ سريع.",
      en: "This site is a static GitHub Pages export; submitting opens WhatsApp directly with an instant confirmation card and copy option.",
    },
  },
  footer: {
    craftedBy: {
      ar: "طُوّر وصُمّم هذا الموقع بالكامل بواسطة حمزة سعدي (Hamza Saadi) بكل حب — لعرض خبراتي ومشاريعي الواقعية منذ 2017، وتسهيل تواصلك المباشر معي لبناء مشاريع برمجية موثوقة ومفيدة.",
      en: "Designed and engineered by Hamza Saadi with love — built to document my real-world software journey since 2017 and make it easy for clients and teams to connect directly.",
    },
    gratitude: {
      ar: "شكراً جزيلاً لوقتك واهتمامك بزيارة صفحتي. أقدّر ثقتك وأنا ممتن لكل عميل وفريق شاركني هذه الرحلة — وأنا جاهز الآن للتعاون معك في مشروعك القادم.",
      en: "Thank you sincerely for taking the time to visit my portfolio. I am deeply grateful to every client and team I have worked with — and I am ready to start working with you today.",
    },
    disclaimer: {
      ar: "تنويه مهم: جميع المشاريع المعروضة ولقطات الشاشة في هذه الصفحة ليست المنتج النهائي الفعلي، وإنما هي نماذج توضيحية لإعطاء فكرة عامة وواضحة عن نوعية الأنظمة والأفكار التي أنجزتها وطريقة عملي.",
      en: "Important note: The projects and screenshots displayed on this site are not the final production products; they serve as illustrative examples to convey a clear general idea of the systems I build and how I work.",
    },
    rights: {
      ar: "مبني بـ Next.js + TypeScript + Tailwind CSS",
      en: "Built with Next.js + TypeScript + Tailwind CSS",
    },
    status: {
      ar: "متاح للعمل الآن فوراً",
      en: "Available for Work Now",
    },
  },
};
