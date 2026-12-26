import type { Project } from "@/types/portfolio";

export const PROJECTS_PART_A: Project[] = [
  {
    id: "souqpos",
    code: "PRJ-01",
    title: {
      ar: "SouqPOS — منصة تجارة إلكترونية ونقاط بيع وإدارة مخزون",
      en: "SouqPOS — E-Commerce, POS & Inventory System",
    },
    subtitle: {
      ar: "ربط 18 متجراً فعلياً ومخزناً مركزياً بمتجر إلكتروني واحد لحظياً",
      en: "Unifying 18 physical retail branches, central warehouse, and online store",
    },
    domain: "fullstack",
    year: "2024",
    duration: { ar: "5 أشهر", en: "5 Months" },
    role: { ar: "مطور Full-Stack رئيسي", en: "Lead Full-Stack Developer" },
    teamSize: "4 Engineers",
    primaryLanguages: ["TypeScript", "Next.js", "Node.js", "PostgreSQL"],
    accent: "cyan",
    coverImage: "/images/chronoops.jpg",
    heroMetric: {
      value: "18 Stores",
      label: { ar: "فروع متصلة لحظياً", en: "Synced Retail Branches" },
    },
    metrics: [
      { label: { ar: "الفروع المرتبطة", en: "Active Branches" }, value: "18", accent: "cyan" },
      { label: { ar: "المستخدمون شهرياً", en: "Monthly Shoppers" }, value: "14,500", accent: "green" },
      { label: { ar: "الطلبات يومياً", en: "Daily Orders" }, value: "620+", accent: "purple" },
      { label: { ar: "أخطاء المخزون", en: "Stock Discrepancy" }, value: "-82%", accent: "amber" },
    ],
    summary: {
      ar: "نظام متكامل للتجارة الإلكترونية ونقاط البيع (POS) يعالج مشكلة بيع نفس القطعة في الفرع والموقع الإلكتروني بنفس اللحظة، مع دعم استمرار الكاشير حتى عند انقطاع الإنترنت.",
      en: "A practical retail platform connecting an online storefront, warehouse stock, and browser-based POS terminals that continue ringing up sales offline when branch internet drops.",
    },
    context: {
      ar: "كانت سلسلة متاجر تعتمد على ملفات Excel منفصلة لكل فرع وتحديث يدوي للموقع الإلكتروني، مما يسبب إلغاء عشرات الطلبات أسبوعياً بسبب نفاد الكمية. المطلوب كان نظام واحد سريع وبسيط يفهمه البائع من أول يوم.",
      en: "A growing retail chain managed branch inventory in separate spreadsheets and updated its web store manually, causing frequent overselling and cancelled orders. They needed one fast, dependable system store staff could learn in minutes.",
    },
    architectureOverview: {
      ar: "واجهة المتجر ولوحة الإدارة ونقطة البيع مبنية بـ Next.js/TypeScript، وتتصل بـ API موحد في Node.js يعتمد على PostgreSQL كمرجع وحيد للمخزون مع Redis لحجز القطع المؤقت أثناء الدفع.",
      en: "Next.js/TypeScript powers the storefront, back-office, and cashier terminal, backed by a Node.js API using PostgreSQL transactions as the single inventory ledger and Redis TTL locks for checkout reservations.",
    },
    archNodes: [
      { id: "store", label: "Web Store", sub: "Next.js / RTL+FR", x: 110, y: 70, accent: "cyan" },
      { id: "pos", label: "Branch POS", sub: "Offline IndexedDB", x: 110, y: 175, accent: "green" },
      { id: "api", label: "Node.js API", sub: "REST + Webhooks", x: 330, y: 120, accent: "cyan" },
      { id: "redis", label: "Redis Locks", sub: "Cart TTL Holds", x: 540, y: 70, accent: "amber" },
      { id: "pg", label: "PostgreSQL", sub: "Stock & Invoices", x: 540, y: 175, accent: "purple" },
      { id: "print", label: "Print & Sync", sub: "Thermal Receipts", x: 745, y: 120, accent: "green" },
    ],
    archEdges: [
      { from: "store", to: "api", label: "orders" },
      { from: "pos", to: "api", label: "batch sync" },
      { from: "api", to: "redis", label: "reserve" },
      { from: "api", to: "pg", label: "commit" },
      { from: "pg", to: "print", label: "receipts" },
    ],
    gallery: [
      {
        src: "/images/chronoops.jpg",
        tag: { ar: "لوحة المخزون والمبيعات", en: "POS & STOCK BOARD" },
        type: "system",
        caption: {
          ar: "لوحة متابعة المبيعات اليومية ومستويات المخزون وإغلاق الصندوق عبر جميع الفروع الـ 18.",
          en: "Daily sales tracking, low-stock alerts, and register closing reports across all 18 stores.",
        },
      },
      {
        src: "/images/team-warroom.jpg",
        tag: { ar: "اختبار الفروع", en: "BRANCH ROLLOUT" },
        type: "team",
        caption: {
          ar: "متابعة إطلاق النظام داخل الفروع ومراقبة مزامنة الفواتير أثناء ساعات الذروة.",
          en: "Launch-week monitoring reviewing real cashier sync logs during peak evening traffic.",
        },
      },
      {
        src: "/images/team-architecture.jpg",
        tag: { ar: "مراجعة دورة المخزون", en: "WORKFLOW DESIGN" },
        type: "architecture",
        caption: {
          ar: "تصميم حركة التحويل بين المخزن المركزي والفروع والمرتجعات اليومية.",
          en: "Mapping warehouse transfers, partial returns, and offline cashier recovery rules.",
        },
      },
    ],
    process: [
      {
        phase: "PHASE 01",
        duration: { ar: "2 أسابيع", en: "2 Weeks" },
        title: { ar: "زيارة الفروع وفهم دورة البيع", en: "Store Floor Discovery" },
        description: {
          ar: "جلسات مع مسؤولي المخزن والكاشير لفهم المرتجعات، الخصومات، قراءة الباركود، وإغلاق الصندوق اليومي (Z-Report).",
          en: "Shadowed store cashiers and warehouse clerks to document barcode scanning, partial returns, promos, and end-of-day cash closure.",
        },
        deliverables: [
          { ar: "خريطة حركات المخزون", en: "Inventory Movement Spec" },
          { ar: "نماذج شاشات الكاشير السريعة", en: "Keyboard-First POS Wireframes" },
        ],
      },
      {
        phase: "PHASE 02",
        duration: { ar: "8 أسابيع", en: "8 Weeks" },
        title: { ar: "بناء دفتر المخزون ونقطة البيع", en: "Stock Ledger & Offline POS" },
        description: {
          ar: "تنفيذ قاعدة بيانات PostgreSQL بنظام حركات (In/Out/Transfer) بدلاً من تعديل الرقم مباشرة، مع تخزين مؤقت IndexedDB في المتصفح.",
          en: "Built an auditable movement-based Postgres ledger instead of mutable counts, paired with IndexedDB offline cashier queueing.",
        },
        deliverables: [
          { ar: "كاشير يعمل دون إنترنت", en: "Offline-Safe POS Terminal" },
          { ar: "دعم الطابعات الحرارية وقارئ الباركود", en: "Barcode & Thermal Printing" },
        ],
      },
      {
        phase: "PHASE 03",
        duration: { ar: "6 أسابيع", en: "6 Weeks" },
        title: { ar: "المتجر الإلكتروني وحجز السلة", en: "Web Store & Checkout Holds" },
        description: {
          ar: "إطلاق المتجر الإلكتروني بالعربية والفرنسية مع حجز تلقائي للكمية لمدة 10 دقائق أثناء الدفع لتجنب البيع المزدوج.",
          en: "Shipped the bilingual storefront with 10-minute Redis checkout reservations eliminating race-condition oversells.",
        },
        deliverables: [
          { ar: "مزامنة لحظية للموقع والفروع", en: "Live Branch-to-Web Sync" },
          { ar: "تقارير أرباح يومية لكل فرع", en: "Per-Branch Margin Reports" },
        ],
      },
      {
        phase: "PHASE 04",
        duration: { ar: "4 أسابيع", en: "4 Weeks" },
        title: { ar: "الترحيل والتدريب التدريجي", en: "Data Migration & Training" },
        description: {
          ar: "نقل 11,000 منتج وتدريب الموظفين على 3 فروع تجريبية قبل التعميم على باقي السلسلة.",
          en: "Migrated 11,000 SKUs and piloted the system across three stores before rolling out to all 18 locations.",
        },
        deliverables: [
          { ar: "تنظيف وترحيل 11K منتج", en: "11K SKU Clean Migration" },
          { ar: "دليل مصوّر سريع للكاشير", en: "Cashier Quick-Start Guide" },
        ],
      },
    ],
    technicalDetails: [
      {
        ar: "كل تغيير في الكمية يُسجَّل كحركة موثقة (Sale / Return / Transfer / Adjustment) مما يمنح جرداً واضحاً ويكشف أي فارق فوراً.",
        en: "Stock changes are recorded as immutable movement rows, making inventory audits and shrinkage tracking effortless.",
      },
      {
        ar: "استخدام معرّفات فواتير فريدة يولّدها جهاز الكاشير (UUID) لتفادي تكرار الفاتورة عند إعادة المزامنة بعد عودة الإنترنت.",
        en: "Client-generated receipt UUIDs guarantee idempotent syncing when offline branches reconnect after ISP outages.",
      },
      {
        ar: "دعم اختصارات لوحة المفاتيح بالكامل داخل شاشة الكاشير وقارئ الباركود USB لإتمام البيع في ثوانٍ.",
        en: "Barcode-scanner event buffering and keyboard shortcuts let cashiers complete checkouts without touching a mouse.",
      },
      {
        ar: "تحسين استعلامات البحث عن المنتجات بـ Trigram Indexes في PostgreSQL للعثور على أي منتج بالعربية أو الفرنسية بأقل من 40ms.",
        en: "PostgreSQL pg_trgm indexes handle mixed Arabic/French SKU search and typo tolerance in under 40ms.",
      },
    ],
    challenges: [
      {
        title: { ar: "انقطاع الإنترنت المتكرر في بعض الفروع", en: "Unstable Branch Internet" },
        problem: {
          ar: "في ساعات الذروة كان ضعف الإنترنت يوقف إصدار الفواتير ويُربك الزبائن أمام الكاشير.",
          en: "Brief ISP drops stalled cloud-only POS screens and left queues waiting at checkout counters.",
        },
        solution: {
          ar: "حفظ كتالوج الأسعار والكميات محلياً في IndexedDB مع طابور مزامنة تلقائي يرفع الفواتير فور عودة الشبكة.",
          en: "Cached prices locally inside IndexedDB and queued signed receipts in the background with automatic retry backoff.",
        },
        impact: { ar: "توقف المبيعات: صفر دقائق", en: "0 minutes of checkout downtime" },
      },
      {
        title: { ar: "بيع آخر قطعة في المتجر والموقع معاً", en: "Last-Item Overselling" },
        problem: {
          ar: "عند تبقى قطعة واحدة كان يشتريها زبون في الموقع وبائع في الفرع خلال نفس الدقيقة.",
          en: "Online shoppers and walk-in buyers occasionally purchased the exact last SKU within seconds of each other.",
        },
        solution: {
          ar: "تطبيق فحص شرطي ذري `UPDATE ... WHERE qty >= requested` مع حجز مؤقت أثناء الدفع.",
          en: "Enforced conditional atomic stock decrements in Postgres paired with short-lived Redis checkout reservations.",
        },
        impact: { ar: "خفض الإلغاءات 82%", en: "82% fewer stock cancellations" },
      },
    ],
    codeSnippet: {
      filename: "services/inventory/reserveStock.ts",
      language: "typescript",
      caption: {
        ar: "خصم كمية المخزون بشكل ذري داخل PostgreSQL لمنع البيع المزدوج لنفس المنتج.",
        en: "Atomic conditional stock reservation preventing last-item overselling across web and POS.",
      },
      code: `export async function reserveLineItem(
  tx: DbTx,
  branchId: string,
  skuId: string,
  qty: number,
  receiptUuid: string
) {
  const updated = await tx.query(
    \`UPDATE branch_stock
        SET available_qty = available_qty - $1, updated_at = NOW()
      WHERE branch_id = $2 AND sku_id = $3 AND available_qty >= $1
      RETURNING available_qty\`,
    [qty, branchId, skuId]
  );

  if (updated.rowCount === 0) {
    throw new InsufficientStockError(skuId, branchId);
  }

  await tx.insertStockMovement({
    branchId, skuId, delta: -qty, reason: "SALE", refUuid: receiptUuid,
  });
}`,
    },
    stack: [
      { category: { ar: "الواجهة والمتجر", en: "Frontend & POS" }, items: ["TypeScript", "Next.js", "React", "Tailwind CSS", "IndexedDB"] },
      { category: { ar: "الخلفية والبيانات", en: "Backend & Data" }, items: ["Node.js", "PostgreSQL", "Redis", "Prisma"] },
      { category: { ar: "التكامل والتشغيل", en: "Integrations" }, items: ["ESC/POS Printing", "SMS API", "Docker", "Nginx"] },
    ],
    teamCredits: [
      { role: { ar: "مطور Full-Stack رئيسي", en: "Lead Full-Stack Dev" }, count: 1, focus: { ar: "دفتر المخزون والمزامنة دون إنترنت", en: "Stock ledger & offline POS sync" } },
      { role: { ar: "مطور واجهات", en: "Frontend Developer" }, count: 1, focus: { ar: "المتجر الإلكتروني وتجربة الجوال", en: "Storefront UI & RTL/FR layout" } },
      { role: { ar: "مهندس دعم واختبار", en: "QA & Rollout Support" }, count: 1, focus: { ar: "اختبار الفواتير وتدريب الفروع", en: "Receipt QA & branch onboarding" } },
      { role: { ar: "مدير مشروع", en: "Project Coordinator" }, count: 1, focus: { ar: "التنسيق مع أصحاب الفروع والمخزن", en: "Store stakeholder coordination" } },
    ],
    status: { ar: "يعمل في 18 فرعاً", en: "LIVE IN 18 STORES" },
  },
  {
    id: "mizanerp",
    code: "PRJ-02",
    title: {
      ar: "MizanERP — نظام إدارة الشركات والموارد البشرية والفواتير",
      en: "MizanERP — SME ERP, HR & Invoicing SaaS",
    },
    subtitle: {
      ar: "منصة SaaS موحدة للموظفين، الرواتب، الفواتير الضريبية (TVA)، وإدارة العملاء",
      en: "All-in-one SaaS covering HR payroll, attendance, CRM quotes, and TVA invoicing",
    },
    domain: "backend",
    year: "2024",
    duration: { ar: "6 أشهر", en: "6 Months" },
    role: { ar: "مهندس Backend و .NET رئيسي", en: "Lead .NET Backend Engineer" },
    teamSize: "4 Engineers",
    primaryLanguages: ["C#", ".NET 8", "PostgreSQL", "Docker"],
    accent: "green",
    coverImage: "/images/vaultmesh.jpg",
    heroMetric: {
      value: "24 SMEs",
      label: { ar: "شركة تستخدم النظام", en: "Active Client Companies" },
    },
    metrics: [
      { label: { ar: "الشركات المشتركة", en: "Client SMEs" }, value: "24", accent: "green" },
      { label: { ar: "الموظفون المسجلون", en: "Managed Staff" }, value: "1,150+", accent: "cyan" },
      { label: { ar: "فواتير شهرياً", en: "Monthly Invoices" }, value: "3,800+", accent: "purple" },
      { label: { ar: "توفير وقت المحاسبة", en: "Accounting Time" }, value: "-60%", accent: "amber" },
    ],
    summary: {
      ar: "نظام SaaS عملي مصمم للشركات الصغيرة والمتوسطة في المغرب، يجمع إدارة العملاء وعروض الأسعار، تحويلها لفواتير ضريبية PDF، الحضور والإجازات، وحساب الرواتب الشهرية.",
      en: "A multi-tenant business management suite built for SMEs — linking CRM quotations, legal TVA invoicing with PDF generation, leave/attendance tracking, and monthly payroll exports.",
    },
    context: {
      ar: "تعتمد العديد من الشركات ذات 30–150 موظفاً على برامج محاسبة منفصلة عن ملفات Excel الخاصة بالإجازات والمبيعات، مما يجعل إغلاق الشهر عملاً شاقاً وعرضة للأخطاء الحسابية.",
      en: "Mid-sized companies (30–150 employees) juggled disconnected spreadsheets for leaves, quotes, and billing, turning month-end payroll and tax summaries into error-prone marathons.",
    },
    architectureOverview: {
      ar: "خلفية مبنية بـ C# / .NET 8 معمارية Clean Architecture متعددة المستأجرين (Multi-Tenant)، عزل كامل لبيانات كل شركة عبر TenantId و PostgreSQL Row-Level Security، مع عامل خلفي لتوليد ملفات PDF وتقارير الإكسل.",
      en: "Built in C#/.NET 8 using modular Clean Architecture with strict PostgreSQL Row-Level Security tenant isolation, paired with background job workers handling heavy PDF invoice rendering and payroll exports.",
    },
    archNodes: [
      { id: "web", label: "Admin Portal", sub: "Multi-Tenant Web", x: 110, y: 120, accent: "green" },
      { id: "dotnet", label: ".NET 8 API", sub: "Auth / RBAC / Rules", x: 320, y: 120, accent: "cyan" },
      { id: "pg", label: "PostgreSQL", sub: "RLS Tenant Isolation", x: 540, y: 70, accent: "purple" },
      { id: "worker", label: "Job Worker", sub: "PDF / Excel / Email", x: 540, y: 175, accent: "amber" },
      { id: "archive", label: "Backups & S3", sub: "Daily Encrypted", x: 745, y: 120, accent: "green" },
    ],
    archEdges: [
      { from: "web", to: "dotnet", label: "JWT + tenant" },
      { from: "dotnet", to: "pg", label: "EF Core" },
      { from: "dotnet", to: "worker", label: "queue" },
      { from: "worker", to: "archive", label: "PDF/backup" },
    ],
    gallery: [
      {
        src: "/images/vaultmesh.jpg",
        tag: { ar: "عزل بيانات الشركات", en: "MULTI-TENANT CORE" },
        type: "system",
        caption: {
          ar: "بنية عزل الصلاحيات وبيانات كل شركة بشكل آمن داخل منصة SaaS واحدة.",
          en: "Strict tenant isolation ensuring every SME's payroll and invoice data stays completely separate.",
        },
      },
      {
        src: "/images/team-architecture.jpg",
        tag: { ar: "تصميم قواعد الفوترة", en: "BILLING RULES" },
        type: "architecture",
        caption: {
          ar: "مراجعة قواعد الترقيم التسلسلي للفواتير وحساب نسب الضريبة والخصومات مع محاسب معتمد.",
          en: "Reviewing sequential invoice numbering, TVA rounding, and credit-note rules with an accountant.",
        },
      },
    ],
    process: [
      {
        phase: "PHASE 01",
        duration: { ar: "3 أسابيع", en: "3 Weeks" },
        title: { ar: "مراجعة القوانين المحاسبية والرواتب", en: "Accounting & HR Discovery" },
        description: {
          ar: "جلسات مع مديري شركات ومحاسب لتحديد صيغة الفاتورة القانونية، ترقيمها التسلسلي، وحساب الإجازات والاقتطاعات.",
          en: "Worked alongside an accountant to codify mandatory invoice fields, sequential numbering, leave balances, and payroll deductions.",
        },
        deliverables: [
          { ar: "نموذج بيانات الفواتير والضريبة", en: "Invoicing & TVA Schema" },
          { ar: "مصفوفة صلاحيات المدير/المحاسب/الموظف", en: "RBAC Permission Matrix" },
        ],
      },
      {
        phase: "PHASE 02",
        duration: { ar: "9 أسابيع", en: "9 Weeks" },
        title: { ar: "تطوير نواة .NET 8 والعزل الأمني", en: ".NET 8 Multi-Tenant Core" },
        description: {
          ar: "تطوير وحدات CRM والفوترة والموارد البشرية مع تفعيل Row-Level Security لمنع أي تداخل بين بيانات العملاء.",
          en: "Built modular CRM, Billing, and HR services backed by automatic Postgres tenant filtering and immutable audit history.",
        },
        deliverables: [
          { ar: "ترقيم فواتير تسلسلي بدون فجوات", en: "Gapless Invoice Numbering" },
          { ar: "سجل تدقيق لكل تعديل مالي", en: "Full Financial Audit Log" },
        ],
      },
      {
        phase: "PHASE 03",
        duration: { ar: "6 أسابيع", en: "6 Weeks" },
        title: { ar: "تصدير PDF وملفات المحاسب والنسخ الاحتياطي", en: "PDF Engine & Backups" },
        description: {
          ar: "توليد فواتير PDF رسمية باللغتين العربية والفرنسية وإرسالها تلقائياً مع نسخ احتياطي يومي مشفر.",
          en: "Added Arabic/French PDF invoice templates, one-click Excel accounting exports, and automated nightly encrypted backups.",
        },
        deliverables: [
          { ar: "توليد الفواتير في أقل من ثانية", en: "Sub-Second PDF Rendering" },
          { ar: "اختبار استعادة النسخ الاحتياطي", en: "Verified Restore Runbook" },
        ],
      },
    ],
    technicalDetails: [
      {
        ar: "تطبيق Decimal دقيق (NUMERIC(14,2)) لجميع الحسابات المالية والضريبة لمنع فروق التقريب العشري.",
        en: "Exact decimal math (NUMERIC(14,2)) across .NET and Postgres eliminates rounding drift in TVA totals.",
      },
      {
        ar: "قفل تسلسلي لكل شركة وسنة مالية لضمان عدم حدوث فجوات أو تكرار في أرقام الفواتير عند إصدار عدة مستخدمين معاً.",
        en: "Per-tenant, per-fiscal-year atomic counter rows ensure legal gapless invoice sequences under concurrent billing.",
      },
      {
        ar: "الفاتورة المعتمدة (Issued) لا يمكن حذفها أو تعديلها — أي خطأ يُصحَّح بإشعار دائن (Avoir / Credit Note) مرتبط بها.",
        en: "Once finalized, invoices become immutable; corrections require linked credit notes matching real accounting audits.",
      },
    ],
    challenges: [
      {
        title: { ar: "إصدار فواتير متزامن يكسر الترقيم التسلسلي", en: "Concurrent Invoice Sequence Gaps" },
        problem: {
          ar: "استخدام auto-increment العادي كان يترك أرقاماً مفقودة عند فشل معاملة أو تداخل شركتين.",
          en: "Standard DB sequences skipped invoice numbers on rollbacks and mixed numbering across tenants.",
        },
        solution: {
          ar: "جدول عدادات مخصص لكل شركة وسنة مالية يُقفل ويُحدّث داخل نفس معاملة إصدار الفاتورة.",
          en: "Locked a dedicated per-tenant fiscal-year sequence row strictly inside the final invoice commit transaction.",
        },
        impact: { ar: "ترقيم قانوني دقيق 100%", en: "100% compliant gapless sequences" },
      },
    ],
    codeSnippet: {
      filename: "Billing/InvoiceNumberService.cs",
      language: "csharp",
      caption: {
        ar: "توليد رقم فاتورة تسلسلي آمن لكل شركة وسنة مالية داخل معاملة قاعدة البيانات.",
        en: "Allocating gapless per-tenant fiscal-year invoice numbers inside an ACID transaction.",
      },
      code: `public async Task<string> AllocateNextNumberAsync(
    Guid tenantId, int fiscalYear, CancellationToken ct)
{
    var counter = await _db.InvoiceCounters
        .FromSqlInterpolated($@"
            SELECT * FROM invoice_counters
             WHERE tenant_id = {tenantId} AND fiscal_year = {fiscalYear}
               FOR UPDATE")
        .SingleAsync(ct);

    counter.LastSequence += 1;
    await _db.SaveChangesAsync(ct);

    return $"FAC-{fiscalYear}-{counter.LastSequence:D5}";
}`,
    },
    stack: [
      { category: { ar: "الخلفية", en: "Backend" }, items: ["C#", ".NET 8", "EF Core", "Hangfire"] },
      { category: { ar: "البيانات والتخزين", en: "Data & Files" }, items: ["PostgreSQL", "Row-Level Security", "QuestPDF", "S3"] },
      { category: { ar: "البنية والأمان", en: "Ops & Security" }, items: ["Docker", "Nginx", "JWT RBAC", "Automated Backups"] },
    ],
    teamCredits: [
      { role: { ar: "مهندس Backend رئيسي", en: "Lead .NET Engineer" }, count: 1, focus: { ar: "معمارية SaaS ومحرك الفوترة والرواتب", en: "Multi-tenancy, billing & payroll" } },
      { role: { ar: "مطور Full-Stack", en: "Full-Stack Developer" }, count: 1, focus: { ar: "واجهات CRM والطلبات والإجازات", en: "CRM, quotes & HR screens" } },
      { role: { ar: "محاسب مستشار", en: "Accounting Advisor" }, count: 1, focus: { ar: "قواعد TVA والترقيم وتقارير الشهر", en: "Tax compliance & closing sheets" } },
      { role: { ar: "مهندس اختبار ودعم", en: "QA Engineer" }, count: 1, focus: { ar: "اختبار الصلاحيات و PDF العربي", en: "RBAC checks & Arabic PDF QA" } },
    ],
    status: { ar: "24 شركة نشطة", en: "LIVE FOR 24 SMEs" },
  },
  {
    id: "paybridge",
    code: "PRJ-03",
    title: {
      ar: "PayBridge — بوابة دفع ومطابقة معاملات مالية للتجار",
      en: "PayBridge — Merchant Payment & Reconciliation Hub",
    },
    subtitle: {
      ar: "ربط البطاقات البنكية، المحافظ، والدفع عند الاستلام مع تسوية يومية دقيقة",
      en: "Unifying card gateways, wallets, and COD payouts with automated daily reconciliation",
    },
    domain: "backend",
    year: "2025",
    duration: { ar: "5 أشهر", en: "5 Months" },
    role: { ar: "مهندس Backend رئيسي (Go)", en: "Lead Go Backend Engineer" },
    teamSize: "4 Engineers",
    primaryLanguages: ["Go", "PostgreSQL", "Kafka", "Redis"],
    accent: "cyan",
    coverImage: "/images/aetherledger.jpg",
    heroMetric: {
      value: "4,200/day",
      label: { ar: "عملية دفع ومطابقة", en: "Daily Transactions" },
    },
    metrics: [
      { label: { ar: "عمليات يومياً", en: "Daily Txns" }, value: "4,200+", accent: "cyan" },
      { label: { ar: "نسبة التوفر", en: "Uptime" }, value: "99.94%", accent: "green" },
      { label: { ar: "فروق المطابقة", en: "Mismatch Rate" }, value: "0.00%", accent: "purple" },
      { label: { ar: "عدد التجار", en: "Merchants" }, value: "130+", accent: "amber" },
    ],
    summary: {
      ar: "خدمة وسيطة مكتوبة بـ Go توحّد استقبال المدفوعات من مزودي البطاقات (مثل CMI) والدفع عند الاستلام (COD)، وتمنع الخصم المكرر، وتصدر كشوف تسوية واضحة لكل تاجر تلقائياً.",
      en: "A Go payment orchestration middleware uniting card gateways, merchant wallets, and COD courier collections — enforcing webhook signature checks, idempotency, and clean daily merchant payouts.",
    },
    context: {
      ar: "كان التجار يضطرون لمراجعة 3 لوحات مختلفة يومياً (البنك، شركة التوصيل، والمتجر) للتحقق من وصول كل دفعة، ومع حدوث أخطاء انقطاع كانت تُسجل بعض الطلبات كغير مدفوعة رغم سحب المبلغ.",
      en: "Merchants wasted hours cross-checking bank portals, courier COD sheets, and store orders. Dropped webhooks left paid orders marked pending and delayed customer shipping.",
    },
    architectureOverview: {
      ar: "بوابة Go تستقبل إشعارات الدفع (Webhooks) وتتحقق من توقيع HMAC، ثم تحفظ الحدث بشكل دائم داخل PostgreSQL وتنشره عبر Kafka لتحديث الطلب وإصدار إشعار التاجر وتسوية الرصيد.",
      en: "Signed gateway webhooks hit a Go ingress service that verifies HMAC digests, deduplicates event IDs in Postgres/Redis, and emits settlement events over Kafka for order confirmation and merchant payout rollups.",
    },
    archNodes: [
      { id: "gw", label: "Card / COD", sub: "CMI & Couriers", x: 110, y: 120, accent: "cyan" },
      { id: "go", label: "Go Webhook API", sub: "HMAC + Idempotent", x: 320, y: 120, accent: "green" },
      { id: "pg", label: "PostgreSQL", sub: "Payment Ledger", x: 540, y: 70, accent: "purple" },
      { id: "kafka", label: "Kafka Events", sub: "Retry & Notify", x: 540, y: 175, accent: "amber" },
      { id: "settle", label: "Payout Report", sub: "Daily Merchant CSV", x: 745, y: 120, accent: "cyan" },
    ],
    archEdges: [
      { from: "gw", to: "go", label: "signed POST" },
      { from: "go", to: "pg", label: "ACID log" },
      { from: "pg", to: "kafka", label: "publish" },
      { from: "kafka", to: "settle", label: "reconcile" },
    ],
    gallery: [
      {
        src: "/images/aetherledger.jpg",
        tag: { ar: "مطابقة المعاملات", en: "SETTLEMENT HUB" },
        type: "system",
        caption: {
          ar: "شاشة متابعة حالة كل عملية دفع (معلّقة، مؤكدة، مستردة) وفحص أي تعارض مع البنك فوراً.",
          en: "Tracking pending, captured, and refunded transactions against bank settlement statements.",
        },
      },
      {
        src: "/images/team-warroom.jpg",
        tag: { ar: "مراجعة التسويات", en: "RECONCILIATION QA" },
        type: "team",
        caption: {
          ar: "اختبار حالات الاسترداد الجزئي وإعادة إرسال الـ Webhooks مع فريق التطوير والمالية.",
          en: "Testing partial refunds and duplicate webhook replay scenarios prior to merchant onboarding.",
        },
      },
    ],
    process: [
      {
        phase: "PHASE 01",
        duration: { ar: "2 أسابيع", en: "2 Weeks" },
        title: { ar: "دراسة عقود بوابات الدفع والاسترداد", en: "Gateway Contract Analysis" },
        description: {
          ar: "توحيد حالات الدفع المختلفة بين البطاقات والمحافظ والدفع عند الاستلام ضمن دورة حياة واحدة واضحة.",
          en: "Normalized disparate card, wallet, and courier COD states into one strict payment state machine.",
        },
        deliverables: [
          { ar: "مخطط حالات الدفع والاسترداد", en: "Unified Payment State Machine" },
          { ar: "سياسة التعامل مع إشعارات الدفع المكررة", en: "Webhook Replay Policy" },
        ],
      },
      {
        phase: "PHASE 02",
        duration: { ar: "8 أسابيع", en: "8 Weeks" },
        title: { ar: "تطوير محرك Go وحماية عدم التكرار", en: "Go Ingress & Ledger Core" },
        description: {
          ar: "كتابة خدمة Go سريعة تتحقق من HMAC وتحفظ كل دفعة بقيدين مزدوجين (مبلغ التاجر والعمولة) بالوحدات الصغرى.",
          en: "Implemented HMAC-verified webhook endpoints writing integer-minor-unit double-entry rows for merchant amounts and fees.",
        },
        deliverables: [
          { ar: "صفر خصم أو قيد مكرر", en: "Strict Idempotent Captures" },
          { ar: "أرشيف كامل لحمولات الـ Webhooks", en: "Raw Webhook Audit Trail" },
        ],
      },
      {
        phase: "PHASE 03",
        duration: { ar: "6 أسابيع", en: "6 Weeks" },
        title: { ar: "مُطابق التسوية اليومي وتقارير التجار", en: "Automated Daily Reconciler" },
        description: {
          ar: "استيراد ملفات تسوية البنك وشركات التوصيل ومطابقتها تلقائياً مع إبراز أي عملية معلقة للمراجعة.",
          en: "Scheduled daily CSV importers reconciling bank and courier payouts against the ledger with mismatch alerts.",
        },
        deliverables: [
          { ar: "توفير ساعات المراجعة اليدوية يومياً", en: "Automated Payout Reports" },
          { ar: "لوحة استرداد ومراجعة للتجار", en: "Merchant Refund Dashboard" },
        ],
      },
    ],
    technicalDetails: [
      {
        ar: "تخزين المبالغ المالية بالسنتيمات (int64) بدلاً من Float لضمان مطابقة 100% مع كشوفات البنك.",
        en: "All monetary values use integer minor units (int64) to match bank settlement totals down to the exact cent.",
      },
      {
        ar: "التحقق من التوقيع الرقمي (HMAC-SHA256) ومقارنته بزمن ثابت (`hmac.Equal`) لحماية نقاط الاستقبال.",
        en: "Constant-time HMAC-SHA256 verification guards every incoming gateway callback from forged confirmations.",
      },
      {
        ar: "مهمة دورية تراجع أي طلب دفع بقي معلّقاً أكثر من 15 دقيقة وتستعلم عن حالته مباشرة من مزود الدفع.",
        en: "A reconciliation poller checks stale pending payments older than 15 minutes directly against gateway status APIs.",
      },
    ],
    challenges: [
      {
        title: { ar: "وصول إشعار الدفع مرتين خلال ثوانٍ", en: "Duplicate Gateway Callbacks" },
        problem: {
          ar: "أحد مزودي الدفع يعيد إرسال Webhook عند تأخر الرد أكثر من 3 ثوانٍ مما كان يضاعف رصيد التاجر.",
          en: "Retries fired after 3-second timeouts risked crediting merchant wallet balances twice for one payment.",
        },
        solution: {
          ar: "فصل الاستقبال عن المعالجة (الرد الفوري بـ 200 OK بعد الحفظ مع قيد UNIQUE على `provider_tx_id`).",
          en: "Enforced a UNIQUE database constraint on `provider_tx_id`, stored raw events immediately, and processed payouts asynchronously.",
        },
        impact: { ar: "صفر أخطاء في أرصدة التجار", en: "0 duplicate merchant credits" },
      },
    ],
    codeSnippet: {
      filename: "internal/payments/webhook.go",
      language: "go",
      caption: {
        ar: "التحقق من التوقيع الرقمي وعدم تكرار العملية قبل حفظ الدفع في Go.",
        en: "HMAC verification and idempotent event capture protecting merchant balances.",
      },
      code: `func (h *Handler) HandleCallback(ctx context.Context, raw []byte, sig string) error {
    if !verifyHMAC(raw, sig, h.secret) {
        return ErrInvalidSignature
    }
    evt, err := parseGatewayEvent(raw)
    if err != nil {
        return err
    }

    return h.repo.InTx(ctx, func(tx Tx) error {
        inserted, err := tx.InsertEventIfNew(evt.ProviderTxID, evt.Status, raw)
        if err != nil || !inserted {
            return err // Duplicate callback safely ignored
        }
        return tx.EnqueueSettlementEvent(evt)
    })
}`,
    },
    stack: [
      { category: { ar: "الخلفية", en: "Core API" }, items: ["Go 1.23", "chi / net/http", "HMAC-SHA256", "sqlc"] },
      { category: { ar: "البيانات والطوابير", en: "Data & Messaging" }, items: ["PostgreSQL", "Kafka", "Redis"] },
      { category: { ar: "المراقبة", en: "Ops" }, items: ["Docker", "Prometheus", "Grafana", "Structured Logs"] },
    ],
    teamCredits: [
      { role: { ar: "مهندس Backend رئيسي", en: "Lead Go Engineer" }, count: 1, focus: { ar: "نواة الدفع، Webhooks، والمطابقة", en: "Webhook ingress & settlement logic" } },
      { role: { ar: "مطور Full-Stack", en: "Dashboard Developer" }, count: 1, focus: { ar: "لوحة التجار وطلبات الاسترداد", en: "Merchant portal & payout views" } },
      { role: { ar: "مختص عمليات مالية", en: "Finance Ops" }, count: 1, focus: { ar: "اختبار كشوفات البنك والعمولات", en: "Bank statement sign-off" } },
      { role: { ar: "مهندس QA", en: "QA Engineer" }, count: 1, focus: { ar: "محاكاة أخطاء الشبكة والاسترداد", en: "Failure & replay scenarios" } },
    ],
    status: { ar: "130+ تاجر نشط", en: "LIVE · 130+ MERCHANTS" },
  },
  {
    id: "wassel",
    code: "PRJ-04",
    title: {
      ar: "Wassel — تطبيق التوصيل وتتبع الطلبات والخرائط الحية",
      en: "Wassel — Delivery, Courier & Live Map App",
    },
    subtitle: {
      ar: "تطبيق للمندوبين والعملاء مع تتبع GPS وتأكيد تسليم بالباركود أو OTP",
      en: "Courier & customer delivery platform with live GPS tracking and offline proof-of-delivery",
    },
    domain: "mobile",
    year: "2024",
    duration: { ar: "4.5 أشهر", en: "4.5 Months" },
    role: { ar: "مطور تطبيقات جوال رئيسي", en: "Lead Mobile Engineer" },
    teamSize: "4 Engineers",
    primaryLanguages: ["Flutter", "Kotlin", "Swift", "SQLite"],
    accent: "green",
    coverImage: "/images/pulsepay.jpg",
    heroMetric: {
      value: "850/day",
      label: { ar: "عملية توصيل ناجحة", en: "Daily Deliveries" },
    },
    metrics: [
      { label: { ar: "طلبات يومياً", en: "Daily Orders" }, value: "850+", accent: "green" },
      { label: { ar: "مناديب نشطون", en: "Active Couriers" }, value: "95", accent: "cyan" },
      { label: { ar: "تقييم التطبيق", en: "App Rating" }, value: "4.8★", accent: "amber" },
      { label: { ar: "معدل الاستقرار", en: "Crash-Free" }, value: "99.9%", accent: "purple" },
    ],
    summary: {
      ar: "تطبيق عملي لتوصيل الطلبات والمتاجر المحلية يشمل نسخة للمندوب (استلام الطرد، الملاحة، إثبات التسليم برمز OTP، حساب الكاش) ونسخة للعميل لتتبع طلبه مباشرة على الخريطة.",
      en: "A production delivery app suite powering local couriers (route queue, barcode pickup, OTP drop-off, COD cash tally) and live customer map tracking with push notifications.",
    },
    context: {
      ar: "كانت شركة التوصيل تدير السائقين عبر مجموعات WhatsApp ومكالمات هاتفية مستمرة لمعرفة مكان الطلب وما إذا تم تحصيل المبلغ النقدي، مما يضيع الوقت ويزيد نسبة الطرود المرتجعة.",
      en: "Dispatchers previously coordinated 95 couriers through noisy WhatsApp groups and phone calls, causing missed deliveries and nightly disputes over collected cash-on-delivery totals.",
    },
    architectureOverview: {
      ar: "واجهة موحدة بـ Flutter لنظامي Android و iOS، مع خدمة تتبع موقع أصلية في الخلفية بـ Kotlin/Swift توفر البطارية وتخزن النقاط في SQLite عند ضعف الشبكة ثم ترفعها دفعة واحدة.",
      en: "Flutter drives both courier and customer screens while lightweight Kotlin/Swift foreground services batch GPS pings efficiently and buffer proof-of-delivery photos inside SQLite when signal fades.",
    },
    archNodes: [
      { id: "courier", label: "Courier App", sub: "Flutter + Barcode", x: 110, y: 70, accent: "green" },
      { id: "client", label: "Customer App", sub: "Live Map & OTP", x: 110, y: 175, accent: "cyan" },
      { id: "native", label: "GPS Service", sub: "Kotlin / Swift BG", x: 325, y: 120, accent: "purple" },
      { id: "sqlite", label: "SQLite Queue", sub: "Offline Proofs", x: 540, y: 175, accent: "amber" },
      { id: "dispatch", label: "Dispatch Hub", sub: "Live Routes & COD", x: 745, y: 120, accent: "green" },
    ],
    archEdges: [
      { from: "courier", to: "native", label: "location" },
      { from: "native", to: "sqlite", label: "offline" },
      { from: "native", to: "dispatch", label: "batched GPS" },
      { from: "dispatch", to: "client", label: "live ETA" },
    ],
    gallery: [
      {
        src: "/images/pulsepay.jpg",
        tag: { ar: "تطبيق الجوال", en: "MOBILE EXPERIENCE" },
        type: "system",
        caption: {
          ar: "تصميم مريح للاستخدام بيد واحدة للمندوب مع وضوح عالٍ أثناء النهار والليل.",
          en: "Clean one-handed mobile UI engineered for quick barcode scans and courier confirmations.",
        },
      },
      {
        src: "/images/team-warroom.jpg",
        tag: { ar: "تجارب الميدان", en: "FIELD TESTING" },
        type: "team",
        caption: {
          ar: "اختبار استهلاك البطارية ودقة التتبع مع مناديب حقيقيين داخل المدينة.",
          en: "Real-world battery and GPS accuracy tuning with couriers running live city routes.",
        },
      },
    ],
    process: [
      {
        phase: "PHASE 01",
        duration: { ar: "2 أسابيع", en: "2 Weeks" },
        title: { ar: "تجربة ميدانية مع المناديب", en: "Courier Ride-Along Discovery" },
        description: {
          ar: "فهم احتياجات السائق الحقيقية: الاتصال السريع بالزبون، تسجيل عدم الرد، وإدارة المبالغ النقدية آخر اليوم.",
          en: "Captured real street workflows: one-tap customer calls, failed-attempt reasons, and end-of-shift COD reconciliation.",
        },
        deliverables: [
          { ar: "مسار عمل مبسّط بـ 3 نقرات فقط", en: "3-Tap Delivery Flow" },
          { ar: "تصميم حالات ضعف الإنترنت", en: "Offline Edge-Case Map" },
        ],
      },
      {
        phase: "PHASE 02",
        duration: { ar: "8 أسابيع", en: "8 Weeks" },
        title: { ar: "تطبيق Flutter وخدمة الموقع الأصلية", en: "Flutter App & Native GPS" },
        description: {
          ar: "بناء واجهات الخريطة والباركود وإرسال تحديثات الموقع الذكية حسب حركة السائق لتقليل استهلاك البطارية.",
          en: "Built barcode pickup, customer map view, and adaptive distance-based GPS batching preserving courier phone battery.",
        },
        deliverables: [
          { ar: "توفير 45% من استهلاك البطارية", en: "45% Lower Battery Drain" },
          { ar: "تأكيد التسليم برمز OTP", en: "OTP Proof-of-Delivery" },
        ],
      },
      {
        phase: "PHASE 03",
        duration: { ar: "6 أسابيع", en: "6 Weeks" },
        title: { ar: "لوحة التوزيع وكشف تحصيل الكاش", en: "Dispatch & COD Settlement" },
        description: {
          ar: "ربط التطبيق بلوحة الموزّع لإسناد الطلبات ومطابقة الكاش المحصل من كل سائق نهاية كل وردية.",
          en: "Connected the mobile fleet to a dispatcher board reconciling each courier's daily cash drawer automatically.",
        },
        deliverables: [
          { ar: "خفض الطرود المرتجعة 29%", en: "29% Fewer Failed Deliveries" },
          { ar: "نشر على Google Play و App Store", en: "Live on Play & App Store" },
        ],
      },
    ],
    technicalDetails: [
      {
        ar: "إرسال إحداثيات GPS فقط عند تحرك المندوب أكثر من 25 متراً مع ضغط الدفعات كل 15 ثانية بدلاً من بث مستمر يستنزف البطارية.",
        en: "Distance-filtered GPS updates (25m threshold) batched every 15 seconds cut both cellular costs and battery drain.",
      },
      {
        ar: "حفظ صورة إثبات التسليم وحالتها في SQLite محلياً مع رفع تلقائي في الخلفية فور عودة التغطية داخل المصاعد أو الأحياء البعيدة.",
        en: "Delivery proofs persist locally in SQLite and sync automatically via background workers after leaving dead zones.",
      },
      {
        ar: "مسح الباركود بالكاميرا مباشرة باستخدام معالج محلي سريع دون الحاجة لإرسال الصورة للخادم.",
        en: "On-device barcode scanning checks parcels instantly with zero server round-trips.",
      },
    ],
    challenges: [
      {
        title: { ar: "إيقاف نظام Android لخدمة التتبع في الخلفية", en: "OS Background Tracking Kills" },
        problem: {
          ar: "كانت هواتف Xiaomi و Samsung توقف تطبيق المندوب تلقائياً بعد 10 دقائق من قفل الشاشة.",
          en: "Aggressive OEM battery savers terminated courier GPS tracking shortly after drivers locked their phones.",
        },
        solution: {
          ar: "بناء Foreground Service أصلي بـ Kotlin مع إشعار دائم واضح وشاشة توجيه مبسّطة لتفعيل استثناء البطارية.",
          en: "Implemented a native Kotlin foreground service with a persistent shift notification and a one-time battery exemption prompt.",
        },
        impact: { ar: "تتبع مستمر 98% من الورديات", en: "98% uninterrupted shift tracking" },
      },
    ],
    codeSnippet: {
      filename: "android/LocationBatchService.kt",
      language: "kotlin",
      caption: {
        ar: "تجميع نقاط GPS حسب المسافة لحفظ بطارية المندوب وضمان رفعها حتى بعد انقطاع الشبكة.",
        en: "Distance-filtered GPS batching preserving courier battery and buffering offline points.",
      },
      code: `override fun onLocationResult(result: LocationResult) {
    val loc = result.lastLocation ?: return
    val movedEnough = lastSent?.distanceTo(loc)?.let { it >= 25f } ?: true
    if (!movedEnough) return

    localQueue.enqueue(
        CourierPing(driverId, loc.latitude, loc.longitude, loc.time)
    )
    lastSent = loc
    if (localQueue.size >= 3 && networkMonitor.isOnline()) {
        uploader.flushBatchAsync()
    }
}`,
    },
    stack: [
      { category: { ar: "تطبيق الجوال", en: "Mobile" }, items: ["Flutter", "Dart", "BLoC", "Google Maps SDK"] },
      { category: { ar: "الخدمات الأصلية", en: "Native & Offline" }, items: ["Kotlin", "Swift", "SQLite", "Firebase Push"] },
      { category: { ar: "المسح والربط", en: "API & Scanning" }, items: ["REST API", "WebSockets", "ML Kit Barcode"] },
    ],
    teamCredits: [
      { role: { ar: "مطور جوال رئيسي", en: "Lead Mobile Dev" }, count: 1, focus: { ar: "Flutter وخدمات GPS الأصلية", en: "Flutter & native BG tracking" } },
      { role: { ar: "مطور Backend", en: "Backend Developer" }, count: 1, focus: { ar: "API التوزيع وإدارة الكاش", en: "Dispatch API & COD tally" } },
      { role: { ar: "مصمم واجهات", en: "UI/UX Designer" }, count: 1, focus: { ar: "واجهة المندوب وتجربة الخريطة", en: "One-handed courier UX" } },
      { role: { ar: "مسؤول اختبار ميداني", en: "Field QA" }, count: 1, focus: { ar: "اختبار الهواتف والشبكة الضعيفة", en: "Real-route device testing" } },
    ],
    status: { ar: "يعمل في متاجر التطبيقات", en: "LIVE ON STORES" },
  },
];
