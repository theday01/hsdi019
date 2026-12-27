import type { Project } from "@/types/portfolio";

export const PROJECTS_PART_C: Project[] = [
  {
    id: "modatrack",
    code: "PRJ-09",
    title: {
      ar: "ModaTrack — نظام تتبع الملابس وسلسلة التوريد (شركة ملابس جاهزة)",
      en: "ModaTrack — Enterprise Garment Tracking System",
    },
    subtitle: {
      ar: "تتبع أكثر من 410 آلاف قطعة ملابس بالمقاس واللون من المصنع إلى 34 متجراً",
      en: "Tracking 410K+ garments by size, color & RFID from factory receipt to 34 retail stores",
    },
    domain: "fullstack",
    year: "2025",
    duration: { ar: "8 أشهر", en: "8 Months" },
    role: { ar: "مهندس أنظمة ومشاريع رئيسي", en: "Lead Systems & Retail Architect" },
    teamSize: "6 Engineers",
    primaryLanguages: ["C#", "TypeScript", "SQL", "Docker"],
    accent: "cyan",
    coverImage: "/images/modatrack.png",
    heroMetric: {
      value: "412K Units",
      label: { ar: "قطعة ملابس متتبعة", en: "Tracked Garments" },
    },
    metrics: [
      { label: { ar: "القطع النشطة", en: "Active Garments" }, value: "412K+", accent: "cyan" },
      { label: { ar: "المتاجر المرتبطة", en: "Retail Branches" }, value: "34", accent: "green" },
      { label: { ar: "انخفاض الفاقد", en: "Shrinkage Rate" }, value: "0.28%", accent: "purple" },
      { label: { ar: "دقة قراءة RFID", en: "Tag Read Rate" }, value: "99.6%", accent: "amber" },
    ],
    summary: {
      ar: "مشروع ضخم لشركة بيع ملابس جاهزة: يتتبع كل قطعة ملابس برمز فريد (RFID/Barcode) حسب الموديل والموسم والمقاس واللون، منذ وصول الكرتون من المصنع وفحص الجودة وحتى البيع في المتجر أو الإرجاع.",
      en: "A large-scale apparel traceability suite tracking every ready-to-wear item across style, season, size, and color — from factory cartons and QC bays through central depot dispatch to 34 store floors.",
    },
    context: {
      ar: "كانت الشركة تعاني من نفاد المقاسات المطلوبة (M/L) في فروع مزدحمة بينما تتكدس نفس القطع في فروع أخرى، إضافة إلى نسبة فاقد مرتفعة وصعوبة جرد آلاف القطع يدوياً كل موسم.",
      en: "Best-selling sizes stocked out in high-traffic malls while sitting unsold in smaller branches, and manual seasonal stocktakes across 400K+ garments took days with a 2.4% shrinkage gap.",
    },
    architectureOverview: {
      ar: "بوابات قراءة RFID وأجهزة المسح المحمولة ترسل الدفعات إلى خدمة C#/.NET 8 عالية التحمل مرتبطة بقاعدة بيانات SQL Server/PostgreSQL بمصفوفة المقاسات والألوان، مع محرك إعادة تزويد تلقائي يغذي لوحة الإدارة بـ TypeScript.",
      en: "Handheld barcode/RFID gates stream carton reads into a C#/.NET 8 ingestion service backed by relational SQL SKU matrices, driving automated store-to-store replenishment rules in a TypeScript dashboard.",
    },
    archNodes: [
      { id: "rfid", label: "RFID / Scanner", sub: "Factory & Gates", x: 110, y: 120, accent: "cyan" },
      { id: "net", label: ".NET 8 Ingest", sub: "Batch Dedupe API", x: 320, y: 120, accent: "green" },
      { id: "sql", label: "SQL Matrix DB", sub: "Style×Size×Color", x: 540, y: 70, accent: "purple" },
      { id: "auto", label: "Replenish Job", sub: "Size-Run Rules", x: 540, y: 175, accent: "amber" },
      { id: "stores", label: "34 Store UIs", sub: "Transfers & QC", x: 745, y: 120, accent: "cyan" },
    ],
    archEdges: [
      { from: "rfid", to: "net", label: "EPC reads" },
      { from: "net", to: "sql", label: "movements" },
      { from: "sql", to: "auto", label: "gaps" },
      { from: "auto", to: "stores", label: "dispatch" },
    ],
    gallery: [
      {
        src: "/images/modatrack.png",
        tag: { ar: "لقطة توضيحية", en: "ILLUSTRATIVE UI" },
        type: "system",
        caption: {
          ar: "لوحة تتبع الكراتين ومصفوفة المقاسات والألوان (XS → XL) وإعادة التزويد التلقائي عبر 34 فرعاً.",
          en: "Batch traceability console displaying the live XS–XL size/color matrix and automated branch replenishment.",
        },
      },
      {
        src: "/images/modatrack.png",
        tag: { ar: "دورة حياة القطعة", en: "LIFECYCLE" },
        type: "architecture",
        caption: {
          ar: "متابعة القطعة من المصنع وفحص الجودة والمستودع المركزي حتى البيع أو المرتجع.",
          en: "Full garment lifecycle audit from carton encoding and QC bays to shelf restock.",
        },
      },
    ],
    process: [
      {
        phase: "PHASE 01",
        duration: { ar: "4 أسابيع", en: "4 Weeks" },
        title: { ar: "نمذجة الموديلات والمقاسات والألوان", en: "SKU Variant Matrix Design" },
        description: {
          ar: "توحيد ترميز المواسم والمجموعات والمقاسات (XS→XXL) مع إدارة المستودع المركزي لتسريع القراءة والمسح.",
          en: "Standardized seasonal style hierarchies, color codes, and RFID EPC encoding rules with warehouse leads.",
        },
        deliverables: [
          { ar: "مصفوفة بيانات موحدة للمقاسات والألوان", en: "Unified Variant Schema" },
          { ar: "قواعد التحويل الآلي بين الفروع", en: "Replenishment Rulebook" },
        ],
      },
      {
        phase: "PHASE 02",
        duration: { ar: "10 أسابيع", en: "10 Weeks" },
        title: { ar: "تطوير خدمة القراءة الجماعية و SQL", en: "Batch RFID Ingestion & SQL" },
        description: {
          ar: "بناء واجهة C# تتحمل آلاف قراءات RFID في الدقيقة مع إزالة التكرار تلقائياً عند مرور الكرتون أمام البوابة.",
          en: "Built high-throughput .NET ingestion endpoints deduplicating repeated EPC gate pings accurately.",
        },
        deliverables: [
          { ar: "جرد فرع كامل في 25 دقيقة", en: "25-Min Full Store Count" },
          { ar: "سجل انتقال موثّق لكل كرتون", en: "Carton Chain-of-Custody" },
        ],
      },
      {
        phase: "PHASE 03",
        duration: { ar: "8 أسابيع", en: "8 Weeks" },
        title: { ar: "لوحة المتابعة وإعادة التزويد الذكي", en: "Control Dashboard & Alerts" },
        description: {
          ar: "إنشاء تنبيهات تلقائية عند نفاد مقاس معين واقتراح أمر تحويل مباشر من المستودع أو أقرب فرع.",
          en: "Shipped real-time size-gap heatmaps generating one-click depot replenishment pick lists.",
        },
        deliverables: [
          { ar: "خفض نسبة الفاقد من 2.4% إلى 0.28%", en: "0.28% Post-Rollout Shrinkage" },
          { ar: "ربط 34 فرعاً بالكامل", en: "34-Branch Production Rollout" },
        ],
      },
    ],
    technicalDetails: [
      {
        ar: "إلغاء القراءات المكررة للوسم نفسه (EPC Deduplication) عبر نافذة زمنية مرنة لضمان عدم احتساب الكرتون مرتين.",
        en: "Sliding-window EPC deduplication ignores duplicate antenna reflections during high-speed carton scans.",
      },
      {
        ar: "فهرسة مركّبة على `(season_id, style_code, color_code, size_code, branch_id)` لتوليد مصفوفة المخزون في أقل من 60ms.",
        en: "Covering composite SQL indexes render complete 34-branch size/color matrices in under 60ms.",
      },
      {
        ar: "توليد أوامر نقل داخلية (Transfer Orders) متوازنة تمنع ترك المستودع المركزي فارغاً عند ذروة المواسم.",
        en: "Safety-stock thresholds prevent auto-replenishment jobs from starving flagship locations during peak sales.",
      },
    ],
    challenges: [
      {
        title: { ar: "التقاط قارئ RFID للقطع المجاورة بالخطأ", en: "Stray Neighbor Tag Reads" },
        problem: {
          ar: "عند تمرير عربة ملابس أمام البوابة كان القارئ يلتقط قطعاً من الممر المجاور.",
          en: "Over-powered gate antennas occasionally picked up garments parked in adjacent staging aisles.",
        },
        solution: {
          ar: "تطبيق تصفية قوة الإشارة (RSSI Threshold) مع تأكيد عدّ القطع مقابل بيان الشحنة (Manifest).",
          en: "Added RSSI signal-strength filtering plus expected-manifest variance alerts before locking cartons.",
        },
        impact: { ar: "دقة قراءة 99.6%", en: "99.6% clean gate accuracy" },
      },
    ],
    codeSnippet: {
      filename: "Ingestion/RfidBatchProcessor.cs",
      language: "csharp",
      caption: {
        ar: "تنقية قراءات RFID المكررة وتحديث مصفوفة المقاسات داخل معاملة SQL آمنة.",
        en: "Deduplicating burst EPC tag scans and recording carton movement atomically.",
      },
      code: `public async Task<BatchSummary> IngestGateScanAsync(GateScanDto scan, CancellationToken ct)
{
    var cleanTags = scan.Tags
        .Where(t => t.RssiDbm >= scan.MinRssiThreshold)
        .DistinctBy(t => t.EpcCode)
        .ToList();

    await using var tx = await _db.Database.BeginTransactionAsync(ct);
    var matched = await _db.GarmentUnits
        .Where(u => cleanTags.Select(t => t.EpcCode).Contains(u.EpcCode))
        .ExecuteUpdateAsync(s => s.SetProperty(u => u.CurrentLocationId, scan.TargetLocationId), ct);

    await tx.CommitAsync(ct);
    return new BatchSummary(scan.CartonCode, cleanTags.Count, matched);
}`,
    },
    stack: [
      { category: { ar: "الخدمات والبيانات", en: "Backend & SQL" }, items: ["C#", ".NET 8", "SQL Server", "PostgreSQL"] },
      { category: { ar: "الواجهات والأجهزة", en: "UI & Hardware" }, items: ["TypeScript", "React", "RFID / EPC", "Barcode Handhelds"] },
      { category: { ar: "البنية", en: "Ops" }, items: ["Docker", "Redis", "Automated Reports"] },
    ],
    teamCredits: [
      { role: { ar: "مهندس أنظمة رئيسي", en: "Lead Systems Architect" }, count: 1, focus: { ar: "مصفوفة المقاسات وبوابات RFID", en: "SKU matrix & ingestion rules" } },
      { role: { ar: "مهندسو Backend / SQL", en: ".NET & SQL Engineers" }, count: 2, focus: { ar: "التقارير وإعادة التزويد", en: "Replenishment & SQL tuning" } },
      { role: { ar: "مطور واجهات", en: "Frontend Developer" }, count: 1, focus: { ar: "شاشة المصفوفة والتحويلات", en: "Matrix & branch portal" } },
      { role: { ar: "دعم ميداني للمستودعات", en: "Warehouse QA" }, count: 2, focus: { ar: "معايرة الهوائيات والجرد", en: "Antenna tuning & stocktakes" } },
    ],
    status: { ar: "نموذج توضيحي", en: "CASE STUDY PREVIEW" },
  },
  {
    id: "winoptima",
    code: "PRJ-10",
    title: {
      ar: "WinOptima — أداة تنظيف وتحسين أداء نظام الويندوز",
      en: "WinOptima — Windows Cleanup & Performance Utility",
    },
    subtitle: {
      ar: "استرجاع عشرات الجيجابايت، تسريع الإقلاع، وإدارة برامج البدء والخدمات بأمان",
      en: "Safe desktop utility reclaiming temp caches, tuning startups, and reducing Windows boot time",
    },
    domain: "backend",
    year: "2024",
    duration: { ar: "3.5 أشهر", en: "3.5 Months" },
    role: { ar: "مطور تطبيقات سطح المكتب (C# / C++)", en: "Desktop Systems Developer" },
    teamSize: "2 Engineers",
    primaryLanguages: ["C#", "C++", "Bash"],
    accent: "cyan",
    coverImage: "/images/winoptima.png",
    heroMetric: {
      value: "18.4 GB",
      label: { ar: "متوسط مساحة مسترجعة", en: "Avg Reclaimed Space" },
    },
    metrics: [
      { label: { ar: "مساحة مسترجعة", en: "Space Cleaned" }, value: "18.4 GB", accent: "cyan" },
      { label: { ar: "زمن الإقلاع", en: "Boot Time" }, value: "24s→11s", accent: "green" },
      { label: { ar: "حمل المعالج الخامل", en: "Idle CPU" }, value: "11%→3%", accent: "purple" },
      { label: { ar: "أخطاء النظام", en: "OS Breakage" }, value: "0%", accent: "amber" },
    ],
    summary: {
      ar: "برنامج سطح مكتب خفيف لنظام Windows 10/11 يقوم بفحص آمن لملفات الكاش والتحديثات القديمة وسجلات الأعطال، إدارة برامج الإقلاع والخدمات غير الضرورية، مع إنشاء نقطة استعادة (Restore Point) قبل أي تنظيف.",
      en: "A lightweight Windows 10/11 maintenance utility that safely scans update caches, crash dumps, and shader folders, tunes heavy startup entries, and creates an automatic System Restore Point prior to every cleanup.",
    },
    context: {
      ar: "مع مرور الوقت يمتلئ قرص النظام C: بملفات مؤقتة وكاش قديم وتبطئ برامج الخلفية إقلاع الحاسوب. العديد من الأدوات المجانية خطرة أو تحذف كلمات المرور ومفاتيح الريجستري بشكل عشوائي — فصُمّم WinOptima بالأمان أولاً.",
      en: "Over months, update leftovers, temp files, and bloatware startups slow Windows PCs and crowd SSDs. Aggressive cleaners often break system components, so WinOptima focuses strictly on safe, reversible optimizations.",
    },
    architectureOverview: {
      ar: "واجهة WPF/C# حديثة تتواصل مع مكتبة C++/Win32 سريعة لمسح المجلدات متعددة الخيوط (Parallel Walk) وقياس استهلاك المعالج والذاكرة مع حماية صارمة تمنع لمس ملفات المستخدم أو جلسات المتصفح.",
      en: "A clean C#/.NET desktop shell paired with a native C++/Win32 scanner engine walking temp paths asynchronously, querying WMI startup entries, and applying strictly allowlisted, backup-first cleanup rules.",
    },
    archNodes: [
      { id: "ui", label: "WPF Desktop UI", sub: "C# / .NET 8", x: 110, y: 120, accent: "cyan" },
      { id: "scan", label: "Win32 Scanner", sub: "C++ Parallel IO", x: 325, y: 70, accent: "green" },
      { id: "rp", label: "Restore Guard", sub: "Shadow Snapshot", x: 325, y: 175, accent: "amber" },
      { id: "rules", label: "Safe Allowlist", sub: "No User Docs", x: 540, y: 120, accent: "purple" },
      { id: "report", label: "Audit Report", sub: "Before / After", x: 745, y: 120, accent: "green" },
    ],
    archEdges: [
      { from: "ui", to: "scan", label: "async scan" },
      { from: "ui", to: "rp", label: "pre-backup" },
      { from: "scan", to: "rules", label: "filter" },
      { from: "rules", to: "report", label: "clean log" },
    ],
    gallery: [
      {
        src: "/images/winoptima.png",
        tag: { ar: "لقطة توضيحية", en: "ILLUSTRATIVE UI" },
        type: "system",
        caption: {
          ar: "شاشة فحص Windows 11 وإدارة الكاش وبرامج البدء مع إنشاء نقطة استعادة تلقائية.",
          en: "Windows 11 scan results showing reclaimable caches, idle CPU reduction, and restore-point safety.",
        },
      },
      {
        src: "/images/winoptima.png",
        tag: { ar: "تحسين الإقلاع", en: "STARTUP TUNER" },
        type: "architecture",
        caption: {
          ar: "تقليص زمن الإقلاع من 24 إلى 11 ثانية دون حذف أي ملف شخصي.",
          en: "Safe startup impact pruning dropping boot time from 24s to 11s with zero breakage.",
        },
      },
    ],
    process: [
      {
        phase: "PHASE 01",
        duration: { ar: "2 أسابيع", en: "2 Weeks" },
        title: { ar: "تحديد المسارات الآمنة وقائمة الحظر", en: "Allowlist & Safety Engineering" },
        description: {
          ar: "حصر مجلدات الكاش القابلة لإعادة البناء فقط واستثناء ملفات سطح المكتب والمستندات وملفات Cookies/Passwords.",
          en: "Defined strict allowlists for regenerable caches while explicitly excluding user libraries and saved browser logins.",
        },
        deliverables: [
          { ar: "قواعد أمان تمنع الحذف الخاطئ", en: "Zero-Risk Path Rules" },
          { ar: "آلية Restore Point تلقائية", en: "Auto Restore Integration" },
        ],
      },
      {
        phase: "PHASE 02",
        duration: { ar: "7 أسابيع", en: "7 Weeks" },
        title: { ar: "محرك الفحص السريع بـ C++ وواجهة C#", en: "C++ Scanner & WPF Shell" },
        description: {
          ar: "بناء ماسح ملفات متوازٍ يتجاوز الملفات المقفلة بلطف ويعرض الحجم الفعلي لكل فئة في أقل من 3 ثوانٍ.",
          en: "Built a multi-threaded NTFS scanner gracefully skipping locked handles and finishing full scans in under 3 seconds.",
        },
        deliverables: [
          { ar: "مسح كامل لأكثر من 25,000 ملف بسرعة", en: "Sub-3s Full SSD Scan" },
          { ar: "تقرير تفصيلي قبل/بعد", en: "Before/After Telemetry" },
        ],
      },
      {
        phase: "PHASE 03",
        duration: { ar: "4 أسابيع", en: "4 Weeks" },
        title: { ar: "الاختبار على عدة إصدارات ويندوز", en: "Multi-Build Windows QA" },
        description: {
          ar: "اختبار التوافق على Windows 10 و Windows 11 23H2/24H2 والتأكد من التراجع السلس عند أي خطأ.",
          en: "Verified stability across Windows 10/11 builds with rollback verification inside clean VMs.",
        },
        deliverables: [
          { ar: "صفر أعطال في النظام", en: "Zero OS Regressions" },
          { ar: "ملف تنفيذي خفيف بدون إعلانات", en: "Clean Lightweight Binary" },
        ],
      },
    ],
    technicalDetails: [
      {
        ar: "تجاوز الملفات المفتوحة من النظام تلقائياً (ERROR_SHARING_VIOLATION) دون إيقاف عملية التنظيف أو إرباك المستخدم.",
        en: "Gracefully skips actively locked OS handles while logging skipped counts transparently.",
      },
      {
        ar: "إعادة ضبط كاش التحديثات يتم عبر إيقاف مؤقت وآمن لخدمة `wuauserv` ثم إعادة تشغيلها بعد التنظيف.",
        en: "Safely pauses and restarts `wuauserv` when purging stale Windows Update downloads.",
      },
      {
        ar: "عدم استخدام منظّفات ريجستري عشوائية خطرة — التنظيف يقتصر على اختصارات البرامج المحذوفة الموثقة مع نسخة احتياطية.",
        en: "Avoids reckless registry blasting; touches only orphaned uninstall references after exporting a `.reg` backup.",
      },
    ],
    challenges: [
      {
        title: { ar: "حساب حجم المجلدات الضخمة دون تجميد الواجهة", en: "UI Freeze During Deep Scans" },
        problem: {
          ar: "مسح أكثر من 30,000 ملف مؤقت على الخيط الرئيسي كان يجمد نافذة البرنامج.",
          en: "Synchronous directory traversal stalled window redraws on older mechanical and busy SSD drives.",
        },
        solution: {
          ar: "نقل الفحص إلى `Task.Run` مع بث التقدم تدريجياً كل 120ms وتوفير زر إلغاء فوري.",
          en: "Offloaded traversal to bounded async workers reporting throttled progress ticks with clean cancellation tokens.",
        },
        impact: { ar: "استجابة فورية 60 FPS", en: "Fluid responsive UI during scans" },
      },
    ],
    codeSnippet: {
      filename: "Core/SafeCleaner.cs",
      language: "csharp",
      caption: {
        ar: "حذف آمن لملفات الكاش فقط مع تجاوز الملفات النشطة وتحديث الإحصائيات لحظياً.",
        en: "Safe cache cleanup skipping locked handles while tracking exact reclaimed bytes.",
      },
      code: `public async Task<CleanResult> CleanDirectoryAsync(string root, CancellationToken ct)
{
    if (!IsAllowlistedCachePath(root))
        throw new InvalidOperationException($"Refusing non-cache path: {root}");

    long reclaimed = 0; int skipped = 0;
    foreach (var file in Directory.EnumerateFiles(root, "*", SearchOption.AllDirectories)) {
        ct.ThrowIfCancellationRequested();
        try {
            var info = new FileInfo(file);
            var size = info.Length;
            info.Delete();
            reclaimed += size;
        } catch (IOException) { skipped++; }
          catch (UnauthorizedAccessException) { skipped++; }
    }
    return new CleanResult(reclaimed, skipped);
}`,
    },
    stack: [
      { category: { ar: "تطوير سطح المكتب", en: "Desktop Core" }, items: ["C#", ".NET 8 WPF", "C++ / Win32 API", "WMI"] },
      { category: { ar: "الأتمتة والاختبار", en: "Testing" }, items: ["PowerShell", "Hyper-V Clean VMs", "Inno Setup"] },
    ],
    teamCredits: [
      { role: { ar: "مطور سطح المكتب الرئيسي", en: "Lead Desktop Engineer" }, count: 1, focus: { ar: "محرك الفحص الآمن وواجهة WPF", en: "Scanner core & UI" } },
      { role: { ar: "مهندس اختبار أنظمة", en: "Windows QA Engineer" }, count: 1, focus: { ar: "التحقق على VM Windows 10/11", en: "VM stability & rollback QA" } },
    ],
    status: { ar: "نموذج توضيحي", en: "CASE STUDY PREVIEW" },
  },
  {
    id: "labguard",
    code: "PRJ-11",
    title: {
      ar: "LabGuard Win — أداة ضبط وإلغاء/إعادة قفل أمان الويندوز للمختبرات السيبرانية",
      en: "LabGuard Win — Isolated Cyber Lab Security Controller",
    },
    subtitle: {
      ar: "تبديل سريع وقابل للتراجع لإعدادات الحماية داخل الآلات الافتراضية المعزولة فقط",
      en: "Reversible Windows security policy toggling strictly gated to isolated research VMs",
    },
    domain: "devops",
    year: "2025",
    duration: { ar: "3 أشهر", en: "3 Months" },
    role: { ar: "مهندس أنظمة وأمن (Rust / C++ / PowerShell)", en: "Systems & Security Tooling Dev" },
    teamSize: "2 Engineers",
    primaryLanguages: ["Rust", "C++", "Bash"],
    accent: "amber",
    coverImage: "/images/labguard.png",
    heroMetric: {
      value: "VM-Gated",
      label: { ar: "معزول للآلات الافتراضية فقط", en: "Isolated Sandbox Only" },
    },
    metrics: [
      { label: { ar: "زمن التبديل/الاستعادة", en: "Toggle / Revert" }, value: "4 sec", accent: "amber" },
      { label: { ar: "حماية الحاسوب الحقيقي", en: "Host Protection" }, value: "Locked", accent: "green" },
      { label: { ar: "لقطات النسخ الاحتياطي", en: "SHA-256 Backups" }, value: "100%", accent: "cyan" },
      { label: { ar: "مؤقت الإغلاق الآلي", en: "Auto Re-Lock" }, value: "120m", accent: "purple" },
    ],
    summary: {
      ar: "أداة موجهة للباحثين وطلاب الأمن السيبراني لإعداد بيئة تجارب Windows معزولة (Hyper-V / VMware) بسرعة: تحفظ لقطة JSON موقعة لإعدادات الجدار الناري والسياسات، تتيح التبديل للتجارب، ثم تعيد قفل الويندوز كاملاً بضغطة واحدة.",
      en: "Built for authorized cybersecurity researchers and educators working inside air-gapped Hyper-V/VMware labs: snapshots firewall, SmartScreen, and defense policies before toggling research profiles, with strict host-block checks and one-click full re-lock.",
    },
    context: {
      ar: "يضيع باحثو الأمن السيبراني وقتاً طويلاً في تجهيز كل آلة افتراضية يدوياً لتشغيل عينات تدريبية معزولة أو اختبار قواعد الكشف، ثم ينسون أحياناً إعادة تفعيل السياسات الأصلية. الأداة تحل ذلك بآلية منضبطة وآمنة.",
      en: "Security researchers repeatedly toggled firewall rules and Defender exclusions manually across lab VMs during authorized malware/CTF exercises, risking inconsistent baselines and forgotten policy reverts.",
    },
    architectureOverview: {
      ar: "يفحص ملف Rust أولاً بصمة الـ Hypervisor وعزل الشبكة (يمنع التشغيل نهائياً على الحاسوب الشخصي الحقيقي)، يأخذ نسخة SHA-256 من السياسات الحالية، ثم يطبق ملف تعريف تجريبي قابل للاستعادة الفورية بأمر `--restore` أو عبر مؤقت زمني تلقائي.",
      en: "A Rust controller verifies hypervisor presence and host-only network isolation (hard-blocking bare-metal personal hosts), snapshots existing GPO/Firewall XML with SHA-256 verification, and provides deterministic one-click or timer-based restoration.",
    },
    archNodes: [
      { id: "vm", label: "VM Gate Check", sub: "Hyper-V / VMware", x: 110, y: 120, accent: "amber" },
      { id: "snap", label: "Policy Snapshot", sub: "SHA-256 Backup", x: 325, y: 70, accent: "cyan" },
      { id: "prof", label: "Lab Controller", sub: "Rust / Signed PS", x: 325, y: 175, accent: "green" },
      { id: "timer", label: "Auto Re-Lock", sub: "120m Watchdog", x: 540, y: 120, accent: "purple" },
      { id: "audit", label: "Session Diff", sub: "Full Event Log", x: 745, y: 120, accent: "amber" },
    ],
    archEdges: [
      { from: "vm", to: "snap", label: "verified VM" },
      { from: "vm", to: "prof", label: "elevated" },
      { from: "snap", to: "timer", label: "rollback ref" },
      { from: "prof", to: "audit", label: "diff JSON" },
    ],
    gallery: [
      {
        src: "/images/labguard.png",
        tag: { ar: "لقطة توضيحية", en: "ILLUSTRATIVE UI" },
        type: "system",
        caption: {
          ar: "لوحة التحكم في سياسات المختبر المعزول مع تنبيه إلزامي للتحقق من VM وزر إعادة القفل الكامل.",
          en: "Isolated lab dashboard showing the mandatory VM safety gate, active policy state, and SHA-256 rollback log.",
        },
      },
      {
        src: "/images/labguard.png",
        tag: { ar: "تراجع فوري", en: "SAFE REVERT" },
        type: "architecture",
        caption: {
          ar: "كل تغيير يُحفظ مسبقاً مع إمكانية إعادة تأمين النظام بالكامل خلال 4 ثوانٍ.",
          en: "Every configuration delta is recorded and fully reversible within 4 seconds via one click.",
        },
      },
    ],
    process: [
      {
        phase: "PHASE 01",
        duration: { ar: "2 أسابيع", en: "2 Weeks" },
        title: { ar: "ضوابط الأمان وحماية الأجهزة الحقيقية", en: "Safety Gates & Threat Model" },
        description: {
          ar: "برمجة رفض قاطع للعمل خارج الآلات الافتراضية المعزولة وإبقاء سجلات Event Log الأمنية فعالة دائماً.",
          en: "Engineered hard-refusal checks blocking bare-metal hosts while keeping verbose Event Logs active for research.",
        },
        deliverables: [
          { ar: "بصمة تحقق Hypervisor إلزامية", en: "Mandatory VM Fingerprint Gate" },
          { ar: "سياسة استخدام أخلاقي موثقة", en: "Authorized-Lab Usage Spec" },
        ],
      },
      {
        phase: "PHASE 02",
        duration: { ar: "6 أسابيع", en: "6 Weeks" },
        title: { ar: "محرك اللقطات والاستعادة في Rust", en: "Snapshot & Diff Engine (Rust)" },
        description: {
          ar: "تصدير إعدادات الجدار الناري والسياسات إلى ملف JSON محمي بهاش SHA-256 مع مقارنة واضحة قبل وبعد.",
          en: "Built atomic policy exporters producing SHA-256 verified restore points with human-readable diff logs.",
        },
        deliverables: [
          { ar: "استعادة كاملة بأمر واحد", en: "One-Click `--restore`" },
          { ar: "مؤقت إعادة قفل تلقائي", en: "120m Watchdog Revert" },
        ],
      },
    ],
    technicalDetails: [
      {
        ar: "لا تتضمن الأداة أي تخطٍّ لحماية الأجهزة الحقيقية أو صلاحيات UAC — تتطلب تشغيلاً صريحاً بصلاحية مسؤول داخل مختبر معزول ومصرّح به.",
        en: "Zero UAC bypass or stealth logic: requires explicit Administrator elevation inside a verified isolated research VM.",
      },
      {
        ar: "تتحقق تلقائياً من وجود بيئة Hyper-V / VMware / VirtualBox وعزل كارت الشبكة قبل إظهار أزرار التبديل.",
        en: "Refuses profile changes unless hypervisor traits and isolated networking pass preflight validation.",
      },
      {
        ar: "سجل أحداث غير قابل للتعديل يوثق وقت التبديل، الملف المرجعي للنسخة الاحتياطية، وحالة الاستعادة.",
        en: "Structured audit logs record every snapshot hash, timestamp, and policy diff for reproducible lab reports.",
      },
    ],
    challenges: [
      {
        title: { ar: "ضمان عودة النظام آمناً عند إغلاق الأداة فجأة", en: "Crash-Safe Policy Rollback" },
        problem: {
          ar: "إذا أُغلقت نافذة المختبر أثناء التجربة فقد يبقى ملف التعريف المفتوح مفعّلاً.",
          en: "Accidental session exits could leave a lab VM in its relaxed profile longer than intended.",
        },
        solution: {
          ar: "إضافة مهمة مجدولة (Scheduled Watchdog) تعيد تطبيق لقطة الإغلاق الآمن تلقائياً بعد انتهاء المؤقت.",
          en: "Registered a lightweight watchdog task that automatically executes `--restore` when the lab window expires.",
        },
        impact: { ar: "استعادة مضمونة 100%", en: "100% deterministic lab re-lock" },
      },
    ],
    codeSnippet: {
      filename: "src/safety_gate.rs",
      language: "rust",
      caption: {
        ar: "رفض التشغيل تلقائياً خارج الآلات الافتراضية المعزولة قبل أي تعديل في السياسات.",
        en: "Preflight safety gate ensuring LabGuard runs strictly inside an isolated research VM.",
      },
      code: `pub fn verify_isolated_lab_env(sys: &SystemProbe) -> Result<LabStamp, GateError> {
    if !sys.is_hypervisor_guest() {
        return Err(GateError::BareMetalHostBlocked);
    }
    if sys.has_public_internet_route() {
        return Err(GateError::NetworkNotIsolated);
    }
    if !sys.is_admin_elevated() {
        return Err(GateError::ElevationRequired);
    }
    Ok(LabStamp::capture(sys.vm_name(), Utc::now()))
}`,
    },
    stack: [
      { category: { ar: "الأنظمة والأمن", en: "Systems & Security" }, items: ["Rust", "C++", "Win32 API", "PowerShell"] },
      { category: { ar: "بيئة المختبر", en: "Lab Runtimes" }, items: ["Hyper-V", "VMware", "Windows GPO", "Event Logs"] },
    ],
    teamCredits: [
      { role: { ar: "مهندس أنظمة وأمن", en: "Systems & Sec Tooling" }, count: 1, focus: { ar: "بوابة التحقق ومحرك اللقطات", en: "VM safety gate & Rust core" } },
      { role: { ar: "باحث أمن سيبراني", en: "Security Researcher" }, count: 1, focus: { ar: "اختبار الاستعادة وسيناريوهات المختبر", en: "Authorized lab validation" } },
    ],
    status: { ar: "مختبرات معزولة فقط", en: "ISOLATED LAB ONLY" },
  },
  {
    id: "restopos",
    code: "PRJ-12",
    title: {
      ar: "RestoPOS — نظام نقاط البيع للمطاعم والمقاهي وشاشة المطبخ (KDS)",
      en: "RestoPOS — Restaurant POS, Floor Plan & KDS",
    },
    subtitle: {
      ar: "إدارة الطاولات، منيو QR، إرسال التذاكر للمطبخ، وتقسيم الفاتورة بضغطة واحدة",
      en: "Dining floor maps, QR table ordering, live kitchen tickets, and instant split billing",
    },
    domain: "fullstack",
    year: "2024",
    duration: { ar: "4.5 أشهر", en: "4.5 Months" },
    role: { ar: "مطور Full-Stack رئيسي", en: "Lead Full-Stack Developer" },
    teamSize: "3 Engineers",
    primaryLanguages: ["TypeScript", "PHP", "SQL", "Node.js"],
    accent: "amber",
    coverImage: "/images/restopos.png",
    heroMetric: {
      value: "11m 20s",
      label: { ar: "متوسط وقت تحضير الطلب", en: "Avg Kitchen Prep Time" },
    },
    metrics: [
      { label: { ar: "المطاعم والمقاهي", en: "Venues Using It" }, value: "26", accent: "amber" },
      { label: { ar: "متوسط وقت التحضير", en: "Avg Prep Time" }, value: "11m20s", accent: "green" },
      { label: { ar: "أخطاء التذاكر", en: "Ticket Errors" }, value: "-78%", accent: "cyan" },
      { label: { ar: "إغلاق الوردية", en: "Z-Report Time" }, value: "30 sec", accent: "purple" },
    ],
    summary: {
      ar: "برنامج عملي متكامل للمطاعم والريستورات: مخطط طاولات حي، طلب عبر رمز QR من الطاولة، شاشة مطبخ رقمية (KDS) مع مؤقتات للطلبات، طباعة حرارية على عدة محطات، وتقسيم الحساب بسهولة.",
      en: "A complete restaurant & café POS platform combining interactive table maps, QR self-ordering, a live Kitchen Display System (KDS) with prep timers, multi-station thermal printing, and one-click split bills.",
    },
    context: {
      ar: "في أوقات الذروة كانت التذاكر الورقية تضيع أو تتأخر بين النادل والمطبخ، وتقسيم فاتورة طاولة من 6 أشخاص يعطل الكاشير. RestoPOS ألغى الفوضى وخفّض أخطاء الطلبات بنسبة 78%.",
      en: "Paper dockets got lost during dinner rushes, waiters walked back and forth checking order readiness, and splitting group checks slowed table turnover drastically.",
    },
    architectureOverview: {
      ar: "خلفية سريعة بـ PHP/Laravel + Node.js WebSockets للبث الفوري إلى شاشة المطبخ (KDS) وجهاز النادل، مع قاعدة بيانات SQL لحساب المكونات والتكلفة وإصدار تقرير إغلاق الصندوق اليومي (Z-Report).",
      en: "A Laravel/Node.js backend pushes real-time WebSocket tickets to kitchen screens and waiter tablets, backed by SQL recipe-inventory deduction and instant LAN ESC/POS thermal printing.",
    },
    archNodes: [
      { id: "qr", label: "Table QR / POS", sub: "Waiter & Self-Order", x: 110, y: 120, accent: "amber" },
      { id: "api", label: "Laravel / WS", sub: "Order & Bill Rules", x: 325, y: 120, accent: "cyan" },
      { id: "kds", label: "Kitchen KDS", sub: "Live Prep Timers", x: 540, y: 70, accent: "green" },
      { id: "print", label: "LAN Printers", sub: "Bar / Grill / Bill", x: 540, y: 175, accent: "purple" },
      { id: "sql", label: "SQL & Stock", sub: "Recipes & Z-Report", x: 745, y: 120, accent: "amber" },
    ],
    archEdges: [
      { from: "qr", to: "api", label: "order" },
      { from: "api", to: "kds", label: "WS push" },
      { from: "api", to: "print", label: "ESC/POS" },
      { from: "api", to: "sql", label: "recipe deduct" },
    ],
    gallery: [
      {
        src: "/images/restopos.png",
        tag: { ar: "لقطة توضيحية", en: "ILLUSTRATIVE UI" },
        type: "system",
        caption: {
          ar: "مخطط الطاولات الحي بجانب شاشة المطبخ (KDS) مع مؤقتات التحضير وحالة تقسيم الفاتورة.",
          en: "Interactive dining floor map paired with the real-time dark-mode Kitchen Display System.",
        },
      },
      {
        src: "/images/restopos.png",
        tag: { ar: "المطبخ والطابعات", en: "KDS ROUTING" },
        type: "architecture",
        caption: {
          ar: "توجيه المشروبات إلى طابعة البار والمأكولات الساخنة إلى المطبخ تلقائياً.",
          en: "Automatic ticket routing separating drinks to the bar printer and entrees to the hot kitchen.",
        },
      },
    ],
    process: [
      {
        phase: "PHASE 01",
        duration: { ar: "2 أسابيع", en: "2 Weeks" },
        title: { ar: "ملاحظة وردية العشاء داخل المطعم", en: "Dinner-Shift Shadowing" },
        description: {
          ar: "رصد طرق تعديل الأطباق (بدون زيتون، صوص إضافي) وحالات دمج أو نقل الطاولات.",
          en: "Captured modifiers, course firing, table merges, and multi-way split payments during live service.",
        },
        deliverables: [
          { ar: "نظام إضافات وتعديلات مرن", en: "Modifier & Course Schema" },
          { ar: "خريطة توجيه الطابعات", en: "Station Printing Spec" },
        ],
      },
      {
        phase: "PHASE 02",
        duration: { ar: "9 أسابيع", en: "9 Weeks" },
        title: { ar: "بناء مخطط الطاولات و KDS ومنيو QR", en: "Floor Plan, KDS & QR Menu" },
        description: {
          ar: "تطوير واجهة لمس سريعة وتحديث لحظي لحالة كل طبق (قيد التحضير ← جاهز) مع تنبيه النادل.",
          en: "Built touch-friendly table controls, instant QR menus, and color-coded KDS timers with alert chimes.",
        },
        deliverables: [
          { ar: "توجيه آلي بين البار والمطبخ", en: "Multi-Printer Routing" },
          { ar: "تقسيم الفاتورة بالتساوي أو بالطبق", en: "Item & Equal Bill Split" },
        ],
      },
    ],
    technicalDetails: [
      {
        ar: "خصم كميات المكونات تلقائياً من المخزون (Recipe Deduction) عند إغلاق الطلب لكشف الهدر يومياً.",
        en: "BOM recipe links deduct exact ingredient grams upon checkout to surface food-cost variance.",
      },
      {
        ar: "مؤقتات لونية على شاشة KDS تتحول للأصفر ثم الأحمر عند تجاوز وقت التحضير المحدد.",
        en: "Visual SLA timers shift from emerald to amber/red whenever tickets exceed kitchen prep targets.",
      },
    ],
    challenges: [
      {
        title: { ar: "انقطاع طابعة المطبخ في منتصف الذروة", en: "Kitchen Printer Paper/LAN Jam" },
        problem: {
          ar: "تعطل الطابعة كان يفقد تذكرة الطلب دون علم الكاشير.",
          en: "Out-of-paper jams occasionally dropped printed dockets unnoticed during packed hours.",
        },
        solution: {
          ar: "اعتماد شاشة KDS كمصدر الحقيقة الرئيسي مع طابور إعادة طباعة وتنبيه فوري عند فشل اتصال الطابعة.",
          en: "Made the KDS screen authoritative with a persistent print-retry queue and instant LAN failure alert.",
        },
        impact: { ar: "صفر طلبات ضائعة", en: "0 lost kitchen orders" },
      },
    ],
    codeSnippet: {
      filename: "services/splitBill.ts",
      language: "typescript",
      caption: {
        ar: "حساب تقسيم الفاتورة بالسنتيمات دون أي فرق قرش واحد في الإجمالي النهائي.",
        en: "Remainder-safe split-bill math ensuring pennies always sum to the exact check total.",
      },
      code: `export function splitCheckEvenly(totalMinor: number, guests: number): number[] {
  const base = Math.floor(totalMinor / guests);
  const remainder = totalMinor - base * guests;
  return Array.from({ length: guests }, (_, idx) =>
    idx < remainder ? base + 1 : base
  );
}`,
    },
    stack: [
      { category: { ar: "الواجهة والوقت الحقيقي", en: "Frontend & Realtime" }, items: ["TypeScript", "React", "WebSockets", "QR Menu"] },
      { category: { ar: "الخلفية", en: "Backend & DB" }, items: ["PHP / Laravel", "Node.js", "SQL (MySQL/Postgres)", "ESC/POS"] },
    ],
    teamCredits: [
      { role: { ar: "مطور Full-Stack رئيسي", en: "Lead Full-Stack Dev" }, count: 1, focus: { ar: "مخطط الطاولات و KDS والطابعات", en: "Floor plan, KDS & routing" } },
      { role: { ar: "مطور Backend", en: "Laravel Developer" }, count: 1, focus: { ar: "الفواتير والمخزون وتقارير Z", en: "Recipes, bills & Z-reports" } },
      { role: { ar: "دعم وتثبيت ميداني", en: "Field Setup & QA" }, count: 1, focus: { ar: "تركيب الشبكة والطابعات", en: "LAN printers & staff training" } },
    ],
    status: { ar: "نموذج توضيحي", en: "CASE STUDY PREVIEW" },
  },
  {
    id: "yumgo",
    code: "PRJ-13",
    title: {
      ar: "YumGo — تطبيق توصيل الطعام وتتبع الطلبات مباشر",
      en: "YumGo — Food Delivery Ecosystem & Live Tracking",
    },
    subtitle: {
      ar: "تطبيق للعميل، تابلت للمطعم، وتطبيق للمندوب مع تتبع حي على الخريطة",
      en: "Customer ordering app, restaurant tablet, and rider live GPS map in one platform",
    },
    domain: "mobile",
    year: "2024",
    duration: { ar: "6 أشهر", en: "6 Months" },
    role: { ar: "مهندس تطبيقات جوال رئيسي", en: "Lead Mobile & Realtime Engineer" },
    teamSize: "5 Engineers",
    primaryLanguages: ["Flutter", "Kotlin", "Node.js", "SQL"],
    accent: "green",
    coverImage: "/images/yumgo.png",
    heroMetric: {
      value: "1,240/day",
      label: { ar: "طلب طعام يومياً", en: "Daily Food Orders" },
    },
    metrics: [
      { label: { ar: "الطلبات يومياً", en: "Daily Orders" }, value: "1,240+", accent: "green" },
      { label: { ar: "المطاعم الشريكة", en: "Partner Kitchens" }, value: "84", accent: "amber" },
      { label: { ar: "متوسط التوصيل", en: "Avg ETA" }, value: "26 min", accent: "cyan" },
      { label: { ar: "تقييم المستخدمين", en: "App Rating" }, value: "4.8★", accent: "purple" },
    ],
    summary: {
      ar: "منظومة توصيل طعام متكاملة تربط 3 أطراف لحظياً: تطبيق العميل (تصفح الوجبات، السلة، التتبع الحي)، شاشة المطعم (قبول الطلب ووقت التحضير)، وتطبيق المندوب مع إشعارات فورية.",
      en: "A three-sided food delivery app suite uniting customer ordering, kitchen prep confirmation tablets, and courier GPS navigation with live status notifications at every step.",
    },
    context: {
      ar: "تطلب المطاعم المحلية بديلاً سريعاً ومرناً بعمولة عادلة لخدمة زبائن المدينة دون تأخير أو غموض في حالة الطلب.",
      en: "Local restaurants needed a fair-commission city delivery platform giving diners real-time visibility from kitchen acceptance to doorstep arrival.",
    },
    architectureOverview: {
      ar: "تطبيق Flutter موحد لـ Android و iOS مع إشعارات Push و WebSockets من خادم Node.js لإرسال تحديثات حالة الطلب وموقع الدراج لحظياً وحفظ الطلبات في PostgreSQL.",
      en: "Cross-platform Flutter apps backed by a Node.js WebSocket order broker, native Kotlin location services, push notifications, and transactional PostgreSQL order history.",
    },
    archNodes: [
      { id: "cust", label: "Customer App", sub: "Flutter Menu/Cart", x: 110, y: 70, accent: "green" },
      { id: "rest", label: "Kitchen Tab", sub: "Accept & Prep ETA", x: 110, y: 175, accent: "amber" },
      { id: "ws", label: "Node.js Broker", sub: "WebSockets + Push", x: 340, y: 120, accent: "cyan" },
      { id: "rider", label: "Rider App", sub: "Kotlin Live GPS", x: 560, y: 70, accent: "purple" },
      { id: "db", label: "SQL Orders", sub: "Payouts & History", x: 560, y: 175, accent: "green" },
    ],
    archEdges: [
      { from: "cust", to: "ws", label: "checkout" },
      { from: "rest", to: "ws", label: "ready" },
      { from: "ws", to: "rider", label: "dispatch" },
      { from: "ws", to: "db", label: "audit" },
    ],
    gallery: [
      {
        src: "/images/yumgo.png",
        tag: { ar: "لقطة توضيحية", en: "ILLUSTRATIVE UI" },
        type: "system",
        caption: {
          ar: "تطبيق العميل والسلة بجانب شاشة التتبع المباشر للمندوب ولوحة الطلبات الحية.",
          en: "Customer menu & cart alongside real-time scooter tracking and live restaurant pipeline.",
        },
      },
      {
        src: "/images/yumgo.png",
        tag: { ar: "تزامن 3 أطراف", en: "3-SIDED SYNC" },
        type: "architecture",
        caption: {
          ar: "تحديث لحظي بين العميل والمطعم والمندوب عبر WebSockets دون إعادة تحميل.",
          en: "Instant WebSocket status flow across diners, partner kitchens, and riders.",
        },
      },
    ],
    process: [
      {
        phase: "PHASE 01",
        duration: { ar: "3 أسابيع", en: "3 Weeks" },
        title: { ar: "تصميم رحلة الطلب وتقليص خطوات الدفع", en: "UX & Checkout Simplification" },
        description: {
          ar: "بناء تجربة طلب سريعة بـ 3 خطوات وحفظ العناوين المتكررة للعميل.",
          en: "Collapsed discovery-to-checkout into three taps with saved delivery pin coordinates.",
        },
        deliverables: [
          { ar: "نماذج التطبيقات الثلاثة", en: "Customer/Kitchen/Rider Flows" },
          { ar: "حساب ديناميكي لوقت الوصول", en: "ETA Calculation Spec" },
        ],
      },
      {
        phase: "PHASE 02",
        duration: { ar: "11 أسبوعاً", en: "11 Weeks" },
        title: { ar: "تطوير Flutter وخادم WebSockets", en: "Flutter Suite & Live Broker" },
        description: {
          ar: "ربط الإشعارات الفورية والتتبع الحي ومطابقة مدفوعات البطاقات والكاش لكل مطعم ومندوب.",
          en: "Built real-time order dispatch, background rider tracking, and weekly restaurant payout sheets.",
        },
        deliverables: [
          { ar: "تحديث موقع المندوب كل 8 ثوانٍ", en: "Live 8s Rider Map Updates" },
          { ar: "متوسط توصيل 26 دقيقة", en: "26-Min Avg Delivery" },
        ],
      },
    ],
    technicalDetails: [
      {
        ar: "إسناد تلقائي للطلب إلى أقرب مندوب متاح ضمن نصف قطر 3 كم مع إعادة الإسناد تلقائياً إذا لم يُقبل خلال 45 ثانية.",
        en: "Geo-proximity dispatch offers orders to nearest free riders with automatic 45-second reassignment fallback.",
      },
      {
        ar: "حساب وقت الوصول الإجمالي (ETA) كجمع بين وقت تحضير المطعم + مسافة الطريق الفعلية.",
        en: "Combined ETA dynamically sums live kitchen queue time plus street travel duration.",
      },
    ],
    challenges: [
      {
        title: { ar: "تأخر المطعم عن قبول الطلب الجديد", en: "Missed Kitchen Alerts" },
        problem: {
          ar: "في ساعات الضغط قد لا ينتبه موظف المطعم لصوت إشعار عادي.",
          en: "Loud kitchen environments caused staff to miss standard quiet push notifications.",
        },
        solution: {
          ar: "إضافة تنبيه صوتي متكرر على التابلت حتى قبول الطلب مع إشعار تلقائي لمدير العمليات بعد دقيقتين.",
          en: "Built repeating high-contrast tablet alerts and escalated unaccepted tickets after 120 seconds.",
        },
        impact: { ar: "نسبة قبول خلال دقيقة: 96%", en: "96% accepted under 60 seconds" },
      },
    ],
    codeSnippet: {
      filename: "dispatch/matchRider.ts",
      language: "typescript",
      caption: {
        ar: "البحث عن أقرب مندوب متاح باستخدام استعلام المسافة في PostgreSQL.",
        en: "Selecting the closest available courier within a 3 km radius for instant dispatch.",
      },
      code: `export async function findNearestRiders(db: Db, lat: number, lng: number) {
  return db.query(
    \`SELECT id, name,
            ST_Distance(location, ST_MakePoint($1, $2)::geography) AS dist_m
       FROM couriers
      WHERE status = 'AVAILABLE'
        AND ST_DWithin(location, ST_MakePoint($1, $2)::geography, 3000)
      ORDER BY dist_m ASC
      LIMIT 5\`,
    [lng, lat]
  );
}`,
    },
    stack: [
      { category: { ar: "تطبيقات الجوال", en: "Mobile" }, items: ["Flutter", "Dart", "Kotlin GPS", "Firebase Push"] },
      { category: { ar: "الخلفية والخرائط", en: "Realtime & DB" }, items: ["Node.js", "WebSockets", "PostgreSQL / PostGIS", "Maps SDK"] },
    ],
    teamCredits: [
      { role: { ar: "مهندس جوال رئيسي", en: "Lead Mobile Engineer" }, count: 1, focus: { ar: "تطبيق العميل والمندوب", en: "Customer & rider apps" } },
      { role: { ar: "مطور Backend", en: "Node.js Engineer" }, count: 2, focus: { ar: "البث المباشر و PostGIS", en: "WebSockets & geo-dispatch" } },
      { role: { ar: "مصمم واختبار", en: "UX & QA" }, count: 2, focus: { ar: "تجربة الطلب والتجارب الحية", en: "Order UX & live testing" } },
    ],
    status: { ar: "نموذج توضيحي", en: "CASE STUDY PREVIEW" },
  },
  {
    id: "madrasapro",
    code: "PRJ-14",
    title: {
      ar: "MadrasaPro — برنامج ومنصة كاملة لإدارة مدرسة خصوصية (حضانة، ابتدائي، إعدادي)",
      en: "MadrasaPro — Full Private School Platform (Nursery, Primary, Middle)",
    },
    subtitle: {
      ar: "التسجيل، الأقسام، الحضور، النقط وكشوف PDF، الرسوم، النقل المدرسي، وبوابة الأولياء",
      en: "Unified administration & parent portal covering crèche, primary, and middle school cycles",
    },
    domain: "fullstack",
    year: "2025",
    duration: { ar: "7 أشهر", en: "7 Months" },
    role: { ar: "مهندس Full-Stack ومصمم معمارية", en: "Lead Full-Stack Architect" },
    teamSize: "5 Engineers",
    primaryLanguages: ["PHP", "TypeScript", "SQL", "Flutter"],
    accent: "purple",
    coverImage: "/images/madrasapro.png",
    heroMetric: {
      value: "640 Students",
      label: { ar: "تلميذ عبر 3 أسلاك دراسية", en: "Across 3 School Cycles" },
    },
    metrics: [
      { label: { ar: "التلاميذ المسجلون", en: "Enrolled Students" }, value: "640", accent: "purple" },
      { label: { ar: "تحصيل الرسوم", en: "Tuition Collected" }, value: "94.2%", accent: "green" },
      { label: { ar: "نسبة الحضور", en: "Daily Attendance" }, value: "96.8%", accent: "cyan" },
      { label: { ar: "توليد 640 كشف PDF", en: "Term Bulletins" }, value: "18 sec", accent: "amber" },
    ],
    summary: {
      ar: "منصة متكاملة لإدارة مؤسسة تعليمية خصوصية بأسلاكها الثلاثة: الحضانة (سجل يومي للوجبات والقيلولة والصور الخاصة للأولياء)، الابتدائي، والإعدادي (المواد، المعاملات، النقط، كشوف PDF بالعربية والفرنسية، الرسوم الشهرية، وتتبع الحافلة المدرسية).",
      en: "An end-to-end school ERP covering nursery daily care logs, primary classrooms, and middle-school weighted grading — plus automated tuition receipts, bilingual PDF report cards, school bus tracking, and a parent mobile portal.",
    },
    context: {
      ar: "كانت الإدارة تعتمد على ملفات ورقية متفرقة لكل سلك دراسي، وتستغرق إعداد بيانات النقط (Bulletins) أسبوعين في نهاية كل دورة، كما يكثر تواصل الآباء عبر الهاتف للسؤال عن الحضور أو الرسوم.",
      en: "School staff maintained separate folders for nursery, primary, and middle school. Preparing term report cards took two full weeks while parents called daily regarding attendance, buses, and invoices.",
    },
    architectureOverview: {
      ar: "نظام ويب مركزي مبني بـ PHP/Laravel وواجهة TypeScript حديثة، مع قاعدة SQL موحدة تراعي اختلاف قواعد كل سلك دراسي، وتطبيق Flutter للأولياء والأساتذة لإرسال إشعارات الغياب والحافلة وتفاصيل اليوم.",
      en: "A Laravel + TypeScript administration portal backed by cycle-aware SQL grading rules, paired with a Flutter parent/teacher app for attendance alerts, daily nursery notes, and bus boarding updates.",
    },
    archNodes: [
      { id: "admin", label: "School Portal", sub: "Fees / Grades / HR", x: 110, y: 70, accent: "purple" },
      { id: "parent", label: "Parent App", sub: "Flutter Alerts/Bus", x: 110, y: 175, accent: "green" },
      { id: "api", label: "Laravel Core", sub: "3-Cycle Rules", x: 340, y: 120, accent: "cyan" },
      { id: "sql", label: "SQL Database", sub: "640 Student Files", x: 560, y: 70, accent: "purple" },
      { id: "pdf", label: "PDF / SMS Job", sub: "Bulletins & Dues", x: 560, y: 175, accent: "amber" },
    ],
    archEdges: [
      { from: "admin", to: "api", label: "manage" },
      { from: "parent", to: "api", label: "live feed" },
      { from: "api", to: "sql", label: "records" },
      { from: "api", to: "pdf", label: "640 PDFs" },
    ],
    gallery: [
      {
        src: "/images/madrasapro.png",
        tag: { ar: "لقطة توضيحية", en: "ILLUSTRATIVE UI" },
        type: "system",
        caption: {
          ar: "لوحة إدارة الحضانة والابتدائي والإعدادي مع متابعة الحضور والمعدلات والرسوم والنقل المدرسي.",
          en: "Unified administration dashboard managing crèche care logs, primary/middle grades, tuition, and school buses.",
        },
      },
      {
        src: "/images/madrasapro.png",
        tag: { ar: "بوابة الأولياء", en: "PARENT PORTAL" },
        type: "architecture",
        caption: {
          ar: "إشعارات فورية للأولياء حول الحضور وصعود الحافلة والوجبات اليومية للحضانة.",
          en: "Real-time parent updates for nursery care notes, attendance, and bus boarding.",
        },
      },
    ],
    process: [
      {
        phase: "PHASE 01",
        duration: { ar: "3 أسابيع", en: "3 Weeks" },
        title: { ar: "هيكلة الأسلاك الدراسية الثلاثة", en: "3-Cycle Domain Modeling" },
        description: {
          ar: "تحديد الفروق بين تقرير الحضانة اليومي، نقط الابتدائي، ونظام المعاملات والامتحانات في الإعدادي.",
          en: "Modeled nursery observation sheets, primary assessments, and middle-school weighted coefficients cleanly.",
        },
        deliverables: [
          { ar: "نظام معاملات مرن لكل سلك", en: "Cycle-Aware Grading Spec" },
          { ar: "مخطط الرسوم والإخوة والخصومات", en: "Tuition & Sibling Discounts" },
        ],
      },
      {
        phase: "PHASE 02",
        duration: { ar: "12 أسبوعاً", en: "12 Weeks" },
        title: { ar: "تطوير بوابة الإدارة وتطبيق الأولياء", en: "ERP Portal & Parent App" },
        description: {
          ar: "بناء شاشات تسجيل الغياب، إدخال النقط السريع، الفواتير، وتتبع خطوط الحافلات مع إشعارات SMS.",
          en: "Built attendance check-in, batch grade entry, receipt printing, and bus-route parent alerts.",
        },
        deliverables: [
          { ar: "تصدير 640 كشف نقاط PDF في 18 ثانية", en: "640 PDF Bulletins in 18s" },
          { ar: "رفع نسبة تحصيل الرسوم إلى 94.2%", en: "94.2% On-Time Tuition" },
        ],
      },
    ],
    technicalDetails: [
      {
        ar: "توليد ملفات PDF ثنائية اللغة (عربي/فرنسي) باستخدام طابور خلفي يمنع تعليق المتصفح أثناء إصدار كشوف نهاية الدورة.",
        en: "Queued background workers render bilingual Arabic/French report cards asynchronously with live progress.",
      },
      {
        ar: "دعم صلاحيات متعددة دقيقة: مدير عام، سكرتارية، محاسب، أستاذ (يرى أقسامه فقط)، ومربّية حضانة، وولي أمر.",
        en: "Granular RBAC separates principals, accountants, teachers (assigned classes only), nursery staff, and parents.",
      },
      {
        ar: "حساب تلقائي لتخفيضات الإخوة والنقل المدرسي والأنشطة الموازية مع طباعة إيصال فوري.",
        en: "Automated fee engine applies sibling discounts, transport tiers, and optional club subscriptions.",
      },
    ],
    challenges: [
      {
        title: { ar: "تباين أنظمة التنقيط بين الحضانة والإعدادي", en: "Mixed Grading Across Cycles" },
        problem: {
          ar: "محاولة فرض جدول نقط واحد أدت لتعقيد شديد بين الحضانة (تقييم وصفي) والإعدادي (فروض بمعاملات).",
          en: "A rigid single grading table broke down between descriptive nursery reports and weighted middle-school exams.",
        },
        solution: {
          ar: "فصل قالب التقييم حسب السلك (`DescriptiveTemplate` / `WeightedExamTemplate`) مع واجهة موحدة للإدارة.",
          en: "Introduced polymorphic cycle templates so nursery, primary, and middle school each use native workflows.",
        },
        impact: { ar: "اعتماد كامل من جميع الأساتذة", en: "Smooth adoption across all 3 cycles" },
      },
    ],
    codeSnippet: {
      filename: "app/Services/BulletinCalculator.php",
      language: "php",
      caption: {
        ar: "حساب المعدل المرجّح حسب المعاملات لمستوى الإعدادي في Laravel.",
        en: "Weighted term-average calculation for middle-school report cards in Laravel.",
      },
      code: `public function computeWeightedAverage(Collection $grades): float
{
    $totalWeighted = 0.0;
    $totalCoeff = 0.0;

    foreach ($grades as $entry) {
        $totalWeighted += $entry->score * $entry->subject->coefficient;
        $totalCoeff += $entry->subject->coefficient;
    }

    return $totalCoeff > 0
        ? round($totalWeighted / $totalCoeff, 2)
        : 0.0;
}`,
    },
    stack: [
      { category: { ar: "الإدارة والويب", en: "Web & API" }, items: ["PHP / Laravel", "TypeScript", "React", "SQL"] },
      { category: { ar: "تطبيق الأولياء", en: "Mobile" }, items: ["Flutter / Dart", "Push Notifications", "PDF Generator"] },
      { category: { ar: "التشغيل", en: "Ops" }, items: ["Docker", "Redis Queues", "SMS Gateway", "Daily Backups"] },
    ],
    teamCredits: [
      { role: { ar: "مهندس معماري ومطور رئيسي", en: "Lead Architect" }, count: 1, focus: { ar: "نموذج الأسلاك الثلاثة والصلاحيات", en: "3-cycle data model & RBAC" } },
      { role: { ar: "مطور PHP / Laravel", en: "Laravel Engineer" }, count: 2, focus: { ar: "الرسوم والنقط وتصدير PDF", en: "Billing, grades & PDF engine" } },
      { role: { ar: "مطور Flutter", en: "Mobile Developer" }, count: 1, focus: { ar: "تطبيق الأولياء والحافلة", en: "Parent app & bus alerts" } },
      { role: { ar: "دعم وتدريب الإدارة", en: "Onboarding Lead" }, count: 1, focus: { ar: "تدريب الأساتذة والسكرتارية", en: "Staff training & launch" } },
    ],
    status: { ar: "نموذج توضيحي", en: "CASE STUDY PREVIEW" },
  },
];
