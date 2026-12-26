import type { Project } from "@/types/portfolio";

export const PROJECTS_PART_B: Project[] = [
  {
    id: "shifacare",
    code: "PRJ-05",
    title: {
      ar: "ShifaCare — نظام حجز العيادات والملفات الطبية للمرضى",
      en: "ShifaCare — Clinic Booking & Patient Records",
    },
    subtitle: {
      ar: "تنظيم المواعيد، قاعة الانتظار، الوصفات الطبية، وتذكيرات SMS لـ 38 عيادة",
      en: "Managing appointments, doctor queues, prescriptions, and SMS reminders across 38 clinics",
    },
    domain: "backend",
    year: "2023",
    duration: { ar: "6 أشهر", en: "6 Months" },
    role: { ar: "مهندس Java / Spring Boot أول", en: "Senior Java Backend Engineer" },
    teamSize: "5 Engineers",
    primaryLanguages: ["Java", "Spring Boot", "PostgreSQL", "Docker"],
    accent: "purple",
    coverImage: "/images/sentineledge.jpg",
    heroMetric: {
      value: "38 Clinics",
      label: { ar: "عيادة ومركز طبي", en: "Active Medical Clinics" },
    },
    metrics: [
      { label: { ar: "العيادات النشطة", en: "Clinics" }, value: "38", accent: "purple" },
      { label: { ar: "ملفات المرضى", en: "Patient Files" }, value: "22,000+", accent: "cyan" },
      { label: { ar: "انخفاض الغياب", en: "No-Show Drop" }, value: "-41%", accent: "green" },
      { label: { ar: "توفر الخدمة", en: "Availability" }, value: "99.9%", accent: "amber" },
    ],
    summary: {
      ar: "منصة طبية عملية لإدارة العيادات والمصحات الصغيرة: حجز مواعيد إلكتروني، تنظيم دور الانتظار أمام الاستقبال، حفظ ملف المريض وتاريخ الزيارات والوصفات، وإرسال تذكير SMS تلقائي.",
      en: "A calm, reliable clinic platform uniting online slot booking, live reception waiting queues, structured patient EMR visits, printable prescriptions, and automated SMS reminders.",
    },
    context: {
      ar: "تعاني العيادات من ازدحام الهاتف، تداخل المواعيد، ضياع الملفات الورقية، وغياب المرضى دون اعتذار. صُمم ShifaCare لتقليل الفوضى داخل الاستقبال وحماية خصوصية الملفات الطبية.",
      en: "Clinics struggled with ringing reception phones, double-booked slots, lost paper folders, and frequent patient no-shows. We designed ShifaCare around speed for secretaries and clarity for doctors.",
    },
    architectureOverview: {
      ar: "خلفية مبنية بـ Java 21 / Spring Boot 3 مع قفل منطقي يمنع حجز نفس الفترة الزمنية لطبيب واحد، عزل كامل لصلاحيات الاستقبال عن تفاصيل الملف الطبي الحساس، وجدولة ذكية لرسائل التذكير.",
      en: "Java 21 / Spring Boot 3 enforces database-level slot exclusion per doctor, strict role separation between receptionists and physicians, encrypted notes, and scheduled SMS/WhatsApp reminder jobs.",
    },
    archNodes: [
      { id: "patient", label: "Booking Portal", sub: "Mobile Web Slots", x: 110, y: 70, accent: "purple" },
      { id: "desk", label: "Clinic Desk", sub: "Queue & Check-In", x: 110, y: 175, accent: "cyan" },
      { id: "spring", label: "Spring Boot 3", sub: "RBAC + EMR Rules", x: 330, y: 120, accent: "green" },
      { id: "pg", label: "PostgreSQL", sub: "Encrypted Records", x: 545, y: 120, accent: "purple" },
      { id: "sms", label: "Reminder Job", sub: "24h / 2h Alerts", x: 745, y: 120, accent: "amber" },
    ],
    archEdges: [
      { from: "patient", to: "spring", label: "book slot" },
      { from: "desk", to: "spring", label: "check-in" },
      { from: "spring", to: "pg", label: "JPA + audit" },
      { from: "pg", to: "sms", label: "scheduled" },
    ],
    gallery: [
      {
        src: "/images/sentineledge.jpg",
        tag: { ar: "لوحة العيادة والاستقبال", en: "CLINIC DASHBOARD" },
        type: "system",
        caption: {
          ar: "إدارة قائمة انتظار المرضى وجدول الأطباء وسجل الزيارات في واجهة واحدة منظمة.",
          en: "Unified view monitoring doctor schedules, waiting room flow, and appointment reminders.",
        },
      },
      {
        src: "/images/team-architecture.jpg",
        tag: { ar: "حماية الخصوصية الطبية", en: "PRIVACY DESIGN" },
        type: "architecture",
        caption: {
          ar: "فصل صلاحيات موظف الاستقبال عن الملاحظات السريرية والوصفات التي لا يراها إلا الطبيب.",
          en: "Designing strict role boundaries separating reception scheduling from confidential clinical notes.",
        },
      },
    ],
    process: [
      {
        phase: "PHASE 01",
        duration: { ar: "3 أسابيع", en: "3 Weeks" },
        title: { ar: "جلسات مع الأطباء وموظفي الاستقبال", en: "Clinic Reception Interviews" },
        description: {
          ar: "دراسة الفرق بين المواعيد العادية والاستشارات العاجلة، ومتوسط وقت الفحص، وشكل الوصفة المطبوعة.",
          en: "Mapped urgent walk-ins, variable visit durations, follow-up rules, and bilingual prescription layouts.",
        },
        deliverables: [
          { ar: "نموذج جدول مواعيد مرن", en: "Flexible Slot Calendar Spec" },
          { ar: "سياسة صلاحيات وخصوصية المرضى", en: "Medical Privacy RBAC Matrix" },
        ],
      },
      {
        phase: "PHASE 02",
        duration: { ar: "10 أسابيع", en: "10 Weeks" },
        title: { ar: "بناء خدمة Spring Boot والملف الطبي", en: "Spring Boot EMR & Scheduling" },
        description: {
          ar: "تنفيذ قيود قاعدة البيانات لمنع الحجز المزدوج نهائياً، مع سجل زيارات ووصفات طبية وتاريخ تحاليل.",
          en: "Built conflict-free scheduling with Postgres exclusion constraints plus structured visits, allergies, and prescriptions.",
        },
        deliverables: [
          { ar: "حجز خالٍ من التداخل 100%", en: "Zero Double-Bookings" },
          { ar: "طباعة الوصفة الطبية بضغطة واحدة", en: "One-Click Prescription PDF" },
        ],
      },
      {
        phase: "PHASE 03",
        duration: { ar: "6 أسابيع", en: "6 Weeks" },
        title: { ar: "التذكيرات التلقائية وإطلاق العيادات", en: "Reminders & Rollout" },
        description: {
          ar: "ربط مزود SMS لإرسال تذكير تلقائي قبل 24 ساعة من الموعد مما خفض الغياب بنسبة 41%.",
          en: "Automated 24-hour and 2-hour reminders with confirmation links, cutting missed clinic visits by 41%.",
        },
        deliverables: [
          { ar: "توفير ساعات اتصال الاستقبال يومياً", en: "Reduced Desk Call Load" },
          { ar: "نسخ احتياطي يومي مشفر", en: "Encrypted Nightly Backups" },
        ],
      },
    ],
    technicalDetails: [
      {
        ar: "استخدام PostgreSQL GiST Exclusion Constraint (`tsrange`) لمنع تداخل موعدين لنفس الطبيب على مستوى قاعدة البيانات نفسها.",
        en: "Database-level GiST exclusion constraints on `(doctor_id, slot_range)` mathematically forbid overlapping bookings.",
      },
      {
        ar: "تشفير الملاحظات الطبية الحساسة وتسجيل كل عملية فتح لملف مريض في جدول Audit Log لا يُحذف.",
        en: "Sensitive clinical notes are encrypted at rest and every chart access logs user ID, timestamp, and reason.",
      },
      {
        ar: "دعم استرجاع القائمة اليومية دون إعادة تحميل الصفحة لإدارة تدفق المرضى من الاستقبال إلى غرفة الطبيب بسلاسة.",
        en: "Real-time queue status updates synchronize check-ins between reception desks and exam-room tablets.",
      },
    ],
    challenges: [
      {
        title: { ar: "حجز نفس الموعد من الهاتف والاستقبال معاً", en: "Simultaneous Phone & Web Booking" },
        problem: {
          ar: "حصلت حالات قام فيها مريض بحجز نفس الفترة عبر الإنترنت بينما كانت السكرتيرة تسجل مريضاً آخر هاتفياً.",
          en: "Two patients occasionally claimed the exact same doctor slot simultaneously via web and front-desk entry.",
        },
        solution: {
          ar: "إضافة قيد Exclusion Constraint في PostgreSQL وإظهار أقرب 3 مواعيد بديلة فوراً عند التعارض.",
          en: "Enforced DB-level overlap rejection and returned the next three available slots seamlessly in the UI.",
        },
        impact: { ar: "صفر تداخل في المواعيد", en: "0 double-booked appointments" },
      },
    ],
    codeSnippet: {
      filename: "scheduling/AppointmentService.java",
      language: "java",
      caption: {
        ar: "التعامل النظيف مع قيد منع تداخل المواعيد داخل Spring Boot واقتراح بدائل فورية.",
        en: "Handling DB-enforced slot exclusion conflicts cleanly inside Spring Boot.",
      },
      code: `@Transactional
public BookingResult bookSlot(BookSlotRequest req, UUID actorId) {
    try {
        var saved = appointmentRepo.saveAndFlush(Appointment.pending(req, actorId));
        reminderScheduler.scheduleSms(saved.getId(), req.startAt().minusHours(24));
        return BookingResult.confirmed(saved);
    } catch (DataIntegrityViolationException ex) {
        // Triggered by Postgres EXCLUDE USING gist (doctor_id, slot_range)
        var alternatives = appointmentRepo.findNextOpenSlots(req.doctorId(), req.startAt(), 3);
        throw new SlotAlreadyTakenException(alternatives);
    }
}`,
    },
    stack: [
      { category: { ar: "الخلفية", en: "Backend" }, items: ["Java 21", "Spring Boot 3", "Spring Security", "Hibernate"] },
      { category: { ar: "البيانات", en: "Database" }, items: ["PostgreSQL", "GiST Constraints", "Flyway", "Encrypted Columns"] },
      { category: { ar: "التكامل", en: "Integrations" }, items: ["SMS Gateway", "Jasper/PDF", "Docker", "Backup Jobs"] },
    ],
    teamCredits: [
      { role: { ar: "مهندس Java أول", en: "Senior Java Engineer" }, count: 1, focus: { ar: "محرك المواعيد والملف الطبي والأمان", en: "Scheduling engine & EMR security" } },
      { role: { ar: "مطور واجهات", en: "Frontend Engineer" }, count: 1, focus: { ar: "تقويم الطبيب وشاشة الاستقبال", en: "Calendar UI & reception board" } },
      { role: { ar: "مطور تكاملات", en: "Backend Developer" }, count: 1, focus: { ar: "بوابة SMS وطباعة الوصفات", en: "SMS reminders & PDF prescriptions" } },
      { role: { ar: "مسؤول اختبار وعملاء", en: "QA & Onboarding" }, count: 2, focus: { ar: "تجربة العيادات وتدريب الموظفين", en: "Clinic pilot & staff training" } },
    ],
    status: { ar: "38 عيادة نشطة", en: "LIVE IN 38 CLINICS" },
  },
  {
    id: "dirasalms",
    code: "PRJ-06",
    title: {
      ar: "DirasaLMS — منصة تعليمية للدورات الحية والاختبارات الآلية",
      en: "DirasaLMS — E-Learning & Automated Testing Portal",
    },
    subtitle: {
      ar: "حماية الدروس المرئية، الحصص المباشرة، الاختبارات، والشهادات لـ 9,800 طالب",
      en: "Course streaming, live classes, adaptive quizzes, and certificates for 9,800 students",
    },
    domain: "fullstack",
    year: "2023",
    duration: { ar: "4.5 أشهر", en: "4.5 Months" },
    role: { ar: "مطور Full-Stack رئيسي", en: "Lead Full-Stack Engineer" },
    teamSize: "3 Engineers",
    primaryLanguages: ["TypeScript", "Next.js", "Python", "Redis"],
    accent: "cyan",
    coverImage: "/images/nexusmind.svg",
    heroMetric: {
      value: "9,800+",
      label: { ar: "طالب مسجل نشط", en: "Active Enrolled Students" },
    },
    metrics: [
      { label: { ar: "الطلاب النشطون", en: "Students" }, value: "9,800+", accent: "cyan" },
      { label: { ar: "الدروس والاختبارات", en: "Lessons/Quizzes" }, value: "1,400+", accent: "green" },
      { label: { ar: "انخفاض مشاركة الحساب", en: "Account Sharing" }, value: "-76%", accent: "purple" },
      { label: { ar: "رضا المدرسين", en: "Teacher Score" }, value: "4.7/5", accent: "amber" },
    ],
    summary: {
      ar: "منصة تعليمية متكاملة لمراكز التدريب والأكاديميات: فصول فيديو محمية بروابط مؤقتة وعلامة مائية باسم الطالب، اختبارات آلية بتصحيح فوري، متابعة نسبة الإنجاز، وإصدار شهادات إتمام برمز QR.",
      en: "An online academy and training platform delivering watermarked HLS video streams, timed auto-graded exams, student progress tracking, and QR-verifiable completion certificates.",
    },
    context: {
      ar: "اشتكى أصحاب مراكز التدريب من تسريب الفيديوهات ومشاركة الحساب الواحد بين عدة أشخاص وصعوبة تصحيح مئات الاختبارات يدوياً. DirasaLMS قدّم تجربة سهلة للطالب وحماية عملية للمحتوى.",
      en: "Training centers lost revenue to shared logins and leaked course videos while teachers spent weekends grading paper tests manually.",
    },
    architectureOverview: {
      ar: "واجهة Next.js سريعة ومتجاوبة مع الهواتف الضعيفة والمتوسطة، مع خدمة Python مسؤولة عن تحويل الفيديوهات إلى HLS متعدد الجودات وتوليد الشهادات، و Redis لتقييد الجلسات النشطة ومنع مشاركة الحساب.",
      en: "Next.js delivers mobile-friendly student dashboards while a Python worker handles HLS adaptive video packaging and certificate generation; Redis tracks active device sessions and quiz timers.",
    },
    archNodes: [
      { id: "student", label: "Student Portal", sub: "Mobile-First RTL", x: 110, y: 120, accent: "cyan" },
      { id: "next", label: "Next.js App", sub: "Signed HLS URLs", x: 320, y: 70, accent: "green" },
      { id: "redis", label: "Redis Sessions", sub: "Device Limit + Timer", x: 320, y: 175, accent: "amber" },
      { id: "py", label: "Python Worker", sub: "Quiz Grader & PDF", x: 540, y: 120, accent: "purple" },
      { id: "cdn", label: "Video CDN", sub: "Encrypted Streams", x: 745, y: 120, accent: "cyan" },
    ],
    archEdges: [
      { from: "student", to: "next", label: "browse" },
      { from: "next", to: "redis", label: "1-device lock" },
      { from: "next", to: "py", label: "grade/cert" },
      { from: "next", to: "cdn", label: "signed token" },
    ],
    gallery: [
      {
        src: "/images/nexusmind.svg",
        tag: { ar: "هيكلة المسارات التعليمية", en: "COURSE ENGINE" },
        type: "system",
        caption: {
          ar: "تنظيم المسارات والوحدات والاختبارات وتقدم كل طالب مع توصيات الدروس التالية.",
          en: "Structured learning paths linking adaptive lessons, timed quizzes, and completion metrics.",
        },
      },
      {
        src: "/images/team-warroom.jpg",
        tag: { ar: "اختبار الضغط", en: "EXAM DAY LOAD" },
        type: "team",
        caption: {
          ar: "اختبار أداء المنصة عند دخول أكثر من 800 طالب في نفس وقت الامتحان النهائي.",
          en: "Load-testing exam submissions simulating 800+ students submitting quizzes simultaneously.",
        },
      },
    ],
    process: [
      {
        phase: "PHASE 01",
        duration: { ar: "2 أسابيع", en: "2 Weeks" },
        title: { ar: "تحديد تجربة الطالب والمدرب", en: "Learner & Teacher Mapping" },
        description: {
          ar: "تبسيط لوحة المعلم لإضافة الدروس والاختبارات دون تعقيد، وضمان عمل المنصة بسلاسة على هواتف الطلاب.",
          en: "Designed a clean instructor studio for uploading lessons/banks and ensured fast playback on budget smartphones.",
        },
        deliverables: [
          { ar: "بنك أسئلة عشوائي لكل طالب", en: "Randomized Question Bank" },
          { ar: "قواعد حماية الحساب والمحتوى", en: "Anti-Sharing Policy" },
        ],
      },
      {
        phase: "PHASE 02",
        duration: { ar: "8 أسابيع", en: "8 Weeks" },
        title: { ar: "بث الفيديو المحمي ونظام الاختبارات", en: "Protected Video & Exams" },
        description: {
          ar: "توقيع روابط HLS لمدة قصيرة مع علامة مائية متحركة تحمل اسم وبريد الطالب ومؤقت امتحان يُحسب على الخادم.",
          en: "Implemented expiring signed HLS URLs, dynamic student watermarks, and tamper-proof server-side quiz timers.",
        },
        deliverables: [
          { ar: "تقليص مشاركة الحسابات 76%", en: "76% Drop in Shared Logins" },
          { ar: "تصحيح آلي فوري لآلاف الإجابات", en: "Instant Auto-Grading" },
        ],
      },
      {
        phase: "PHASE 03",
        duration: { ar: "5 أسابيع", en: "5 Weeks" },
        title: { ar: "الشهادات الرقمية وإطلاق الأكاديميات", en: "QR Certificates & Launch" },
        description: {
          ar: "توليد شهادة إتمام تلقائية برمز QR يمكن لأي جهة التحقق منه على المنصة.",
          en: "Launched automated PDF certificates embedded with public QR verification URLs.",
        },
        deliverables: [
          { ar: "صفحة تحقق عامة من الشهادات", en: "Public Certificate Verifier" },
          { ar: "تقارير تقدم للآباء والمدربين", en: "Progress Analytics Reports" },
        ],
      },
    ],
    technicalDetails: [
      {
        ar: "مؤقت الامتحان يُحفظ ويُتحقق منه في Redis على الخادم وليس في المتصفح حتى لا يتمكن الطالب من إيقاف الوقت.",
        en: "Exam deadlines are enforced server-side in Redis rather than browser clocks, preventing client timer tampering.",
      },
      {
        ar: "الحد من الجلسات النشطة لكل طالب عبر Redis (جهاز واحد/متصفح واحد) مع إشعار واضح عند تسجيل الدخول من جهاز جديد.",
        en: "Single-session enforcement in Redis gently rotates older sessions when students log in from a new device.",
      },
      {
        ar: "ضغط الفيديو لعدة جودات (360p–1080p) ليعمل الدرس بسلاسة حتى على شبكات الهاتف البطيئة.",
        en: "Adaptive HLS ladders (360p–1080p) ensure smooth lectures over variable mobile connections.",
      },
    ],
    challenges: [
      {
        title: { ar: "انقطاع الإنترنت أثناء الامتحان الزمني", en: "Drops Mid-Exam" },
        problem: {
          ar: "كان انقطاع الاتصال للحظات يضيع إجابات الطالب قبل الضغط على زر الإرسال.",
          en: "Temporary student connectivity drops lost selected answers before final quiz submission.",
        },
        solution: {
          ar: "حفظ كل إجابة تلقائياً في الخلفية فور اختيارها مع استرجاع فوري عند إعادة فتح الصفحة.",
          en: "Autosaved each answer immediately as students tapped options, resuming cleanly after page reloads.",
        },
        impact: { ar: "صفر إجابات ضائعة", en: "0 lost exam attempts" },
      },
    ],
    codeSnippet: {
      filename: "lib/video/signStream.ts",
      language: "typescript",
      caption: {
        ar: "إنشاء رابط بث فيديو موقّع قصير العمر مرتبط بجلسة الطالب لمنع مشاركة الروابط.",
        en: "Issuing short-lived signed HLS playback URLs scoped to the authenticated student session.",
      },
      code: `export function issueStreamUrl(lessonId: string, userId: string, sessionId: string): string {
  const expiresAt = Math.floor(Date.now() / 1000) + 180; // 3-minute token
  const payload = \`\${lessonId}:\${userId}:\${sessionId}:\${expiresAt}\`;
  const sig = crypto
    .createHmac("sha256", process.env.STREAM_SIGNING_KEY!)
    .update(payload)
    .digest("base64url");

  return \`\${CDN_BASE}/\${lessonId}/master.m3u8?exp=\${expiresAt}&sid=\${sessionId}&sig=\${sig}\`;
}`,
    },
    stack: [
      { category: { ar: "الواجهة", en: "Web App" }, items: ["TypeScript", "Next.js", "React", "Tailwind CSS"] },
      { category: { ar: "الخدمات", en: "Services" }, items: ["Python", "FastAPI", "Redis", "PostgreSQL"] },
      { category: { ar: "البث والملفات", en: "Media" }, items: ["FFmpeg HLS", "Signed CDN", "QR PDF Certificates"] },
    ],
    teamCredits: [
      { role: { ar: "مطور Full-Stack رئيسي", en: "Lead Full-Stack Dev" }, count: 1, focus: { ar: "بث الفيديو، الاختبارات، والحماية", en: "Streaming, exams & anti-sharing" } },
      { role: { ar: "مطور Python", en: "Python Engineer" }, count: 1, focus: { ar: "معالجة HLS وتوليد الشهادات", en: "Video packaging & certificates" } },
      { role: { ar: "مصمم واختبار", en: "UX & QA" }, count: 1, focus: { ar: "سهولة استخدام الطالب على الجوال", en: "Mobile learner UX & QA" } },
    ],
    status: { ar: "9,800+ طالب نشط", en: "LIVE · 9,800 STUDENTS" },
  },
  {
    id: "documind",
    code: "PRJ-07",
    title: {
      ar: "DocuMind — أتمتة قراءة الفواتير ومساعد دعم العملاء الذكي",
      en: "DocuMind — Invoice OCR & Smart Support Assistant",
    },
    subtitle: {
      ar: "استخراج بيانات الفواتير بالعربية والفرنسية والرد الآلي على استفسارات الطلبات",
      en: "Automated Arabic/French invoice extraction paired with an order-aware support bot",
    },
    domain: "ai",
    year: "2025",
    duration: { ar: "4 أشهر", en: "4 Months" },
    role: { ar: "مهندس Python و AI عملي", en: "Applied AI & Python Engineer" },
    teamSize: "3 Engineers",
    primaryLanguages: ["Python", "FastAPI", "PyTorch", "OpenCV"],
    accent: "purple",
    coverImage: "/images/visionqc.svg",
    heroMetric: {
      value: "-70%",
      label: { ar: "انخفاض الإدخال اليدوي", en: "Less Manual Data Entry" },
    },
    metrics: [
      { label: { ar: "تقليص الإدخال اليدوي", en: "Manual Work" }, value: "-70%", accent: "green" },
      { label: { ar: "دقة استخراج الإجمالي", en: "Total Accuracy" }, value: "96.4%", accent: "cyan" },
      { label: { ar: "فواتير شهرياً", en: "Docs / Month" }, value: "8,500+", accent: "purple" },
      { label: { ar: "تذاكر تحل آلياً", en: "Auto-Resolved" }, value: "58%", accent: "amber" },
    ],
    summary: {
      ar: "أداة ذكاء اصطناعي عملية موجهة للشركات: تقرأ صور الفواتير وسندات التسليم الممسوحة بالهاتف وتستخرج اسم المورد، التاريخ، رقم الضريبة، والمبلغ مباشرة إلى نظام المحاسبة، بجانب شات بوت عملي يرد على أسئلة العملاء وحالة طلباتهم.",
      en: "A pragmatic business AI tool: scans photographed Arabic/French supplier invoices into structured accounting drafts for human sign-off, and runs a web/WhatsApp assistant answering real order-status questions.",
    },
    context: {
      ar: "كان فريق المحاسبة يكتب بيانات آلاف الفواتير الورقية يدوياً كل شهر مما يسبب أخطاء وتأخيراً، بينما يضيع وقت فريق الدعم في تكرار نفس الإجابات حول التوصيل وساعات العمل.",
      en: "Accountants hand-keyed thousands of paper supplier invoices every month while support staff answered repetitive shipping and invoice-status questions on WhatsApp all day.",
    },
    architectureOverview: {
      ar: "تحسّن OpenCV صورة الفاتورة (تعديل الميل، الإضاءة، التباين) ثم يستخرج محرك OCR + PyTorch الحقول المطلوبة ويحفظها كمسودة مراجعة؛ وفي المسار الثاني يستعلم FastAPI عن حالة الطلب الحقيقية قبل صياغة رد المساعد.",
      en: "OpenCV cleans skewed phone photos before OCR/PyTorch extraction produces confidence-scored invoice drafts. For chat support, FastAPI pulls verified FAQ snippets and live order status before drafting replies.",
    },
    archNodes: [
      { id: "cam", label: "Invoice Photo", sub: "Mobile / PDF Scan", x: 110, y: 70, accent: "amber" },
      { id: "chat", label: "Client Chat", sub: "Web / WhatsApp", x: 110, y: 175, accent: "cyan" },
      { id: "cv", label: "OpenCV Clean", sub: "Deskew & Enhance", x: 325, y: 70, accent: "green" },
      { id: "ai", label: "FastAPI + ML", sub: "Extract & Ground", x: 530, y: 120, accent: "purple" },
      { id: "erp", label: "Review / Reply", sub: "Human-in-Loop", x: 745, y: 120, accent: "green" },
    ],
    archEdges: [
      { from: "cam", to: "cv", label: "image" },
      { from: "cv", to: "ai", label: "OCR" },
      { from: "chat", to: "ai", label: "query" },
      { from: "ai", to: "erp", label: "verified JSON" },
    ],
    gallery: [
      {
        src: "/images/visionqc.svg",
        tag: { ar: "استخراج حقول الفاتورة", en: "OCR EXTRACTION" },
        type: "system",
        caption: {
          ar: "تحديد واستخراج المورد، التاريخ، الضريبة، والمبلغ الإجمالي مع درجة ثقة لكل حقل.",
          en: "Bounding-box field extraction highlighting supplier tax ID, date, TVA, and total with confidence scores.",
        },
      },
      {
        src: "/images/team-warroom.jpg",
        tag: { ar: "مراجعة الدقة", en: "ACCURACY REVIEW" },
        type: "team",
        caption: {
          ar: "مقارنة مخرجات النموذج مع إدخال المحاسبين لضبط الحالات الصعبة والأوراق الباهتة.",
          en: "Evaluating extraction accuracy against real smudged receipts and bilingual invoice layouts.",
        },
      },
    ],
    process: [
      {
        phase: "PHASE 01",
        duration: { ar: "2 أسابيع", en: "2 Weeks" },
        title: { ar: "تجميع نماذج الفواتير الحقيقية", en: "Real Document Sampling" },
        description: {
          ar: "جمع عينات حقيقية من فواتير مطبوعة ومصوّرة بالهاتف وتحديد الحقول الأكثر أهمية للمحاسب.",
          en: "Collected diverse scanned and phone-captured Arabic/French invoices to prioritize the 8 core accounting fields.",
        },
        deliverables: [
          { ar: "مجموعة اختبار من 600 فاتورة", en: "600-Invoice Eval Set" },
          { ar: "قواعد تحقق حسابية (HT + TVA = TTC)", en: "Math Validation Rules" },
        ],
      },
      {
        phase: "PHASE 02",
        duration: { ar: "7 أسابيع", en: "7 Weeks" },
        title: { ar: "معالجة الصور OpenCV ومحرك الاستخراج", en: "OpenCV & Extraction API" },
        description: {
          ar: "تصحيح ميلان الورقة تلقائياً واستخراج البيانات مع تمييز أي حقل ثقته منخفضة بلون أصفر ليراجعه الموظف بسرعة.",
          en: "Built deskew/contrast pipelines and highlighted low-confidence fields so accountants confirm drafts in seconds.",
        },
        deliverables: [
          { ar: "دقة 96.4% في المبلغ الإجمالي", en: "96.4% Total Field Accuracy" },
          { ar: "مراجعة بشرية في ثوانٍ", en: "Fast Review-Queue UI" },
        ],
      },
      {
        phase: "PHASE 03",
        duration: { ar: "5 أسابيع", en: "5 Weeks" },
        title: { ar: "مساعد الدعم المرتبط بحالة الطلب", en: "Order-Aware Support Bot" },
        description: {
          ar: "ربط المساعد بقاعدة الأسئلة الشائعة و API تتبع الطلبات، مع تحويل تلقائي لموظف بشري عند الأسئلة المعقدة.",
          en: "Wired live order-lookup tools and clear human handoff triggers so the bot never guesses answers.",
        },
        deliverables: [
          { ar: "حل 58% من الاستفسارات المتكررة", en: "58% Auto-Resolved Tickets" },
          { ar: "تحويل فوري لموظف عند الحاجة", en: "Safe Human Escalation" },
        ],
      },
    ],
    technicalDetails: [
      {
        ar: "إضافة تحقق حسابي تلقائي (`HT + TVA == TTC`) يكتشف أخطاء قراءة الأرقام فوراً ويلون الفاتورة للمراجعة البشرية.",
        en: "Built-in accounting checksum (`subtotal + tax == total`) catches OCR digit slips immediately before export.",
      },
      {
        ar: "اعتماد مبدأ Human-in-the-Loop دائماً: النظام يقترح المسودة ولا يرحّل أي قيد مالي تلقائياً دون نقرة موافقة.",
        en: "Human-in-the-loop by design — extracted entries stay in draft until reviewed and approved by staff.",
      },
      {
        ar: "دعم استفسارات العربية والفرنسية والدارجة المكتوبة بالحروف اللاتينية في شات بوت الدعم.",
        en: "Intent routing handles mixed Arabic, French, and transliterated customer queries smoothly.",
      },
    ],
    challenges: [
      {
        title: { ar: "صور الفواتير المائلة أو ضعيفة الإضاءة", en: "Blurry & Skewed Phone Captures" },
        problem: {
          ar: "المندوبون يصوّرون سندات التسليم داخل السيارة أو بإضاءة ضعيفة مما يضعف نتائج OCR.",
          en: "Drivers snapped tilted, shadowed receipts inside vans, sharply lowering raw OCR reliability.",
        },
        solution: {
          ar: "إدخال خط معالجة مسبقة بـ OpenCV (Adaptive Threshold + Perspective Deskew) قبل تمرير الصورة للنموذج.",
          en: "Added automatic contour deskewing and adaptive thresholding in OpenCV before running extraction.",
        },
        impact: { ar: "تحسن الدقة +19%", en: "+19% OCR accuracy jump" },
      },
    ],
    codeSnippet: {
      filename: "app/ocr/invoice_check.py",
      language: "python",
      caption: {
        ar: "التحقق الحسابي التلقائي من صحة الأرقام المستخرجة قبل عرض الفاتورة للمحاسب.",
        en: "Deterministic math validation catching OCR digit errors before accounting export.",
      },
      code: `def validate_invoice_totals(draft: InvoiceDraft) -> InvoiceDraft:
    expected_total = (draft.subtotal_ht + draft.tva_amount).quantize(Decimal("0.01"))
    diff = abs(expected_total - draft.total_ttc)

    if diff > Decimal("0.05"):
        draft.needs_review = True
        draft.warnings.append(
            f"Math mismatch: HT({draft.subtotal_ht}) + TVA({draft.tva_amount}) != TTC({draft.total_ttc})"
        )
    elif draft.min_field_confidence < 0.88:
        draft.needs_review = True

    return draft`,
    },
    stack: [
      { category: { ar: "الذكاء ومعالجة الصور", en: "AI & Vision" }, items: ["Python", "PyTorch", "OpenCV", "OCR Engine"] },
      { category: { ar: "الواجهة الخلفية", en: "API & Queue" }, items: ["FastAPI", "PostgreSQL", "Celery", "Redis"] },
      { category: { ar: "التشغيل", en: "Deployment" }, items: ["Docker", "Webhook Bot API", "Eval Scripts"] },
    ],
    teamCredits: [
      { role: { ar: "مهندس Python و AI", en: "Applied AI Engineer" }, count: 1, focus: { ar: "معالجة OpenCV ومحرك الاستخراج", en: "OCR pipeline & grounding bot" } },
      { role: { ar: "مطور Full-Stack", en: "Full-Stack Developer" }, count: 1, focus: { ar: "واجهة مراجعة المسودات السريعة", en: "Human-review dashboard UI" } },
      { role: { ar: "مختص جودة بيانات", en: "Data QA" }, count: 1, focus: { ar: "تقييم العينات الحقيقية يومياً", en: "Accuracy benchmarking" } },
    ],
    status: { ar: "8,500+ وثيقة شهرياً", en: "LIVE · 8.5K DOCS/MO" },
  },
  {
    id: "edgegate",
    code: "PRJ-08",
    title: {
      ar: "EdgeGate & Ops — بوابة API وإدارة تشغيل مئات المشاريع",
      en: "EdgeGate & Ops — API Gateway & Multi-Client Cloud Ops",
    },
    subtitle: {
      ar: "توحيد الاستضافة، شهادات SSL، النسخ الاحتياطي، وحماية APIs للعملاء",
      en: "Standardized Rust gateway, Docker/Kubernetes hosting, Terraform IaC, and backup ops",
    },
    domain: "devops",
    year: "2026",
    duration: { ar: "5 أشهر", en: "5 Months" },
    role: { ar: "مهندس DevOps و Rust رئيسي", en: "Principal Platform Engineer" },
    teamSize: "3 Engineers",
    primaryLanguages: ["Rust", "Docker", "Kubernetes", "Terraform"],
    accent: "amber",
    coverImage: "/images/kubeforge.jpg",
    heroMetric: {
      value: "500+ Apps",
      label: { ar: "بيئة تشغيل موحدة ومراقبة", en: "Standardized Deployments" },
    },
    metrics: [
      { label: { ar: "خفض وقت النشر", en: "Deploy Time" }, value: "-65%", accent: "amber" },
      { label: { ar: "زمن الاستعادة", en: "Restore Time" }, value: "< 10m", accent: "green" },
      { label: { ar: "توفير الاستضافة", en: "Server Cost" }, value: "-28%", accent: "cyan" },
      { label: { ar: "التنبيهات الفورية", en: "Uptime SLA" }, value: "99.9%", accent: "purple" },
    ],
    summary: {
      ar: "منظومة تشغيل عملية صُممت لتسهيل إدارة وصيانة مئات المواقع والتطبيقات المنجزة للعملاء: بوابة توجيه وحماية خفيفة بلغة Rust، قوالب Docker و Kubernetes موحدة، نسخ احتياطي آلي، وتنبيهات Telegram/Slack عند أي توقف.",
      en: "A pragmatic hosting and deployment backbone built to operate hundreds of client projects reliably — combining a lightweight Rust rate-limiting gateway, reusable Docker/K8s templates, Terraform AWS configs, and automated daily backups.",
    },
    context: {
      ar: "مع تجاوز عدد المشاريع المسلّمة المئات، أصبحت الصيانة اليدوية للخوادم وتجديد الشهادات وتتبع التوقفات أمراً مرهقاً. كان الحل بناء معيار نشر واحد يقلل الأخطاء البشرية ويضمن راحة البال للعملاء.",
      en: "As delivered client systems scaled past several hundred, manual server tweaks, expired SSL certs, and ad-hoc backups consumed too much engineering time. We standardized everything into repeatable templates.",
    },
    architectureOverview: {
      ar: "تستقبل بوابة Rust طلبات العملاء مع تحديد معدل الطلبات (Rate Limiting) لمنع الإغراق والروبوتات المزعجة، وتوجّهها إلى خدمات Docker/Kubernetes المنشأة بقوالب Terraform مع مراقبة مستمرة ونسخ احتياطي يومي.",
      en: "A lightweight Rust reverse proxy enforces rate limits and TLS routing in front of Kubernetes/Docker client stacks provisioned via Terraform, monitored continuously with instant downtime alerts and verified offsite backups.",
    },
    archNodes: [
      { id: "users", label: "Client Traffic", sub: "HTTPS / Domains", x: 110, y: 120, accent: "amber" },
      { id: "rust", label: "Rust EdgeGate", sub: "Rate-Limit + TLS", x: 320, y: 120, accent: "green" },
      { id: "k8s", label: "Docker / K8s", sub: "Isolated Client Pods", x: 540, y: 70, accent: "cyan" },
      { id: "tf", label: "Terraform IaC", sub: "AWS / Repeatable", x: 540, y: 175, accent: "purple" },
      { id: "ops", label: "Alerts & Backup", sub: "Daily Offsite S3", x: 745, y: 120, accent: "amber" },
    ],
    archEdges: [
      { from: "users", to: "rust", label: "SSL" },
      { from: "rust", to: "k8s", label: "proxy" },
      { from: "tf", to: "k8s", label: "provision" },
      { from: "k8s", to: "ops", label: "health/dump" },
    ],
    gallery: [
      {
        src: "/images/kubeforge.jpg",
        tag: { ar: "تشغيل العناقيد", en: "CLIENT FLEET" },
        type: "system",
        caption: {
          ar: "توزيع مشاريع العملاء في بيئات معزولة مع مراقبة تلقائية للذاكرة والتخزين.",
          en: "Isolated client workloads orchestrated with automated resource limits and TLS renewals.",
        },
      },
      {
        src: "/images/team-architecture.jpg",
        tag: { ar: "معيار التسليم", en: "DEPLOY STANDARD" },
        type: "architecture",
        caption: {
          ar: "توحيد قوالب النشر والنسخ الاحتياطي لتسليم أي مشروع جديد في دقائق بدلاً من أيام.",
          en: "Standardizing deployment checklists and disaster-recovery drills across client servers.",
        },
      },
    ],
    process: [
      {
        phase: "PHASE 01",
        duration: { ar: "2 أسابيع", en: "2 Weeks" },
        title: { ar: "جرد الخوادم ومشاكل الصيانة", en: "Fleet & Incident Audit" },
        description: {
          ar: "تحليل أكثر أسباب التوقف شيوعاً: امتلاء القرص، انتهاء SSL، وهجمات الروبوتات على صفحات الدخول.",
          en: "Identified top recurring outages: full disks from unrotated logs, expired certs, and login brute-force bots.",
        },
        deliverables: [
          { ar: "قائمة فحص الإنتاج القياسية", en: "Production Readiness Checklist" },
          { ar: "خطة النسخ الاحتياطي والاستعادة", en: "Backup & Restore Policy" },
        ],
      },
      {
        phase: "PHASE 02",
        duration: { ar: "8 أسابيع", en: "8 Weeks" },
        title: { ar: "تطوير بوابة Rust وقوالب Terraform", en: "Rust Gateway & IaC Blueprints" },
        description: {
          ar: "بناء وكيل خفيف لتحديد معدل الطلبات وحماية نقاط API مع قوالب نشر جاهزة لمشاريع Web/API/DB.",
          en: "Shipped a minimal-footprint Rust rate-limiting proxy paired with reusable Terraform modules for client environments.",
        },
        deliverables: [
          { ar: "استهلاك ذاكرة أقل من 32MB للبوابة", en: "< 32MB Gateway RAM" },
          { ar: "إعداد مشروع جديد في دقائق", en: "Minutes-to-Deploy Templates" },
        ],
      },
      {
        phase: "PHASE 03",
        duration: { ar: "5 أسابيع", en: "5 Weeks" },
        title: { ar: "النسخ الاحتياطي الآلي وتنبيهات التوقف", en: "Automated Backups & Alerts" },
        description: {
          ar: "برمجة رفع قواعد البيانات يومياً إلى تخزين خارجي مشفر مع اختبار استعادة أسبوعي آلي.",
          en: "Automated encrypted offsite DB snapshots with weekly restore checks and instant Slack/Telegram alerts.",
        },
        deliverables: [
          { ar: "خفض تكلفة الاستضافة 28%", en: "28% Hosting Savings" },
          { ar: "تنبيه فوري خلال 30 ثانية", en: "30-Sec Downtime Alerts" },
        ],
      },
    ],
    technicalDetails: [
      {
        ar: "بوابة Rust تطبق خوارزمية Token Bucket بالذاكرة لتقييد طلبات تسجيل الدخول وحماية الخادم من الروبوتات بأقل استهلاك معالج.",
        en: "An in-memory Token Bucket limiter in Rust stops brute-force and scraper bursts with negligible CPU overhead.",
      },
      {
        ar: "فصل كل مشروع عميل بحدود CPU/RAM واضحة كي لا يؤثر ضغط موقع واحد على باقي المواقع المستضافة.",
        en: "Strict container CPU/RAM limits isolate noisy tenants so one traffic spike never slows neighboring apps.",
      },
      {
        ar: "النسخ الاحتياطي لا يُعتمد حتى يتم التحقق من حجمه وسلامته وإرسال ملخص يومي للفريق.",
        en: "Backups run integrity verification and rotate automatically across daily, weekly, and monthly retention tiers.",
      },
    ],
    challenges: [
      {
        title: { ar: "امتلاء القرص الصلب بسبب السجلات", en: "Silent Disk Exhaustion" },
        problem: {
          ar: "تضخم ملفات log داخل بعض الحاويات كان يوقف قواعد البيانات فجأة في نهاية الشهر.",
          en: "Unrotated app logs silently filled server disks and crashed running databases overnight.",
        },
        solution: {
          ar: "فرض تدوير تلقائي للسجلات (`max-size/max-file`) مع تنبيه مبكر عند وصول القرص إلى 80%.",
          en: "Baked strict log rotation into every Docker/K8s blueprint and added 80% disk-usage warning alerts.",
        },
        impact: { ar: "صفر توقف بسبب الامتلاء", en: "0 disk-full outages since rollout" },
      },
    ],
    codeSnippet: {
      filename: "src/ratelimit.rs",
      language: "rust",
      caption: {
        ar: "حماية نقاط تسجيل الدخول والـ API عبر خوارزمية Token Bucket خفيفة في Rust.",
        en: "Lightweight Token Bucket rate-limiter guarding client APIs and login endpoints.",
      },
      code: `pub fn allow_request(bucket: &mut TokenBucket, now: Instant, cost: f64) -> bool {
    let elapsed = now.duration_since(bucket.last_refill).as_secs_f64();
    bucket.tokens = (bucket.tokens + elapsed * bucket.refill_per_sec).min(bucket.capacity);
    bucket.last_refill = now;

    if bucket.tokens >= cost {
        bucket.tokens -= cost;
        true
    } else {
        false // Respond 429 Too Many Requests before hitting upstream app
    }
}`,
    },
    stack: [
      { category: { ar: "البوابة والأتمتة", en: "Gateway & IaC" }, items: ["Rust", "Tokio", "Terraform", "AWS"] },
      { category: { ar: "الحاويات", en: "Containers" }, items: ["Docker", "Kubernetes", "Nginx", "Let's Encrypt"] },
      { category: { ar: "المراقبة والنسخ", en: "Ops & Backups" }, items: ["Prometheus", "Grafana", "S3 Snapshots", "Alertmanager"] },
    ],
    teamCredits: [
      { role: { ar: "مهندس منصة رئيسي", en: "Platform Lead" }, count: 1, focus: { ar: "بوابة Rust وقوالب Terraform", en: "Rust gateway & IaC templates" } },
      { role: { ar: "مهندس DevOps", en: "DevOps Engineer" }, count: 1, focus: { ar: "النسخ الاحتياطي وتنبيهات المراقبة", en: "Backups, SSL & monitoring" } },
      { role: { ar: "مهندس دعم فني", en: "Support Engineer" }, count: 1, focus: { ar: "متابعة خوادم العملاء والتحديثات", en: "Client patching & uptime" } },
    ],
    status: { ar: "تشغيل مستمر للمشاريع", en: "OPERATING 500+ SITES" },
  },
];
