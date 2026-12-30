/* ==========================================================================
   TAMARA — Luxury Edition v2 Interactive Engine
   Live Ambient Canvas · 3D Perspective Tilt · Magnetic CTAs · Live ROI Calc
   Bilingual AR/EN · Program Filter · Executive Specs Modal · Instant WhatsApp
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '966535504808';
  const COMPANY_EMAIL = 'mahelm311@gmail.com';

  const I18N = {
    ar: {
      brandTitle: 'تمارا',
      brandSub: 'لإدارة التقنية والمشاريع',
      navSolutions: 'برامجنا',
      navCalculator: 'حاسبة التوفير',
      navAbout: 'عن تمارا',
      navProcess: 'آلية التنفيذ',
      navContact: 'تواصل معنا',
      navCta: 'احجز عرضاً حياً',
      waDirectBtn: 'تواصل فوري عبر واتساب',

      heroBadge: 'شركة تمارا لإدارة التقنية والمشاريع · TAMARA Enterprise Cloud',
      heroTitle: 'نُهندس <span class="shimmer-text">المستقبل الرقمي</span> لشركتك بأنظمة سحابية فائقة الدقة',
      heroDesc: 'منظومة تقنية متكاملة لإدارة الموارد البشرية، المشتريات والاعتمادات، ومراكز الصيانة — مصممة بمعايير عالمية لتمنحك سرعة تنفيذ لحظية، حوكمة صارمة، وتوفيراً مالياً يصل إلى 85.7% سنوياً.',
      heroCta1: 'استكشف منظومة برامجنا',
      heroCta2: 'تحدث مع فريق تمارا الآن',

      fb1Val: 'وفر 85.7%',
      fb1Lbl: 'في تكاليف المشتريات الورقية',
      fb2Val: '14 وحدة HR',
      fb2Lbl: 'متوافقة مع نظام العمل السعودي',
      fb3Txt: 'تشغيل وتدريب كامل خلال <strong>48 ساعة</strong> · سعة سحابية <strong>5 TB</strong> · توافر <strong>99.9%</strong>',

      kpi1: 'منصات مؤسسية جاهزة للتشغيل الفوري',
      kpi2: 'توفير سنوي مقارنة بالإجراءات الورقية',
      kpi3: 'مساحة سحابية هائلة لأرشفة السندات والوثائق',
      kpi4: 'للتخصيص الكامل بهوية شركتك وتدريب الفريق',
      hrsShort: 'س',

      solKicker: 'منظومة برامج تمارا',
      solTitle: 'ثلاثة أنظمة استثنائية مصممة لقيادة أعمالك',
      solLead: 'اختر النظام الذي تبحث عنه أو استعرض المنظومة كاملة — كل برنامج يجمع بين الجمال البصري، السرعة الخاطفة، والحوكمة المؤسسية الصارمة.',
      fltAll: 'جميع البرامج (3)',
      fltSiy: '01 · صيانتي برو',
      fltHR: '02 · تمارا HR',
      fltPO: '03 · تمارا PO',

      p1VisualSub: 'إعلانات ممولة · أمان 2FA · متجر وتسليم آمن',
      p1VisualBadge: 'الإصدار التاسع v9',
      p1Tag: 'صيانتي برو v9 · إعلانات ممولة + أمان ذكي 2FA + إصدار إنتاجي',
      p1Title: 'صيانتي برو — الإصدار التاسع الإنتاجي (Siyanati Pro v9)',
      p1Lead: 'أحدث إصدار إنتاجي نظيف (<strong>v9 Production Clean Build</strong>) لمراكز صيانة وتجارة الموبايلات واللابتوب (Cloud + Offline) — يضيف <strong>منظومة الإعلانات الممولة المدمجة</strong> (3 باقات باستهداف حسب الدولة والجمهور وعدّاد مشاهدات ونقرات) و<strong>الأمان الذكي والتحقق الثنائي 2FA</strong> مع حوكمة 5 مطورين وسجل تدقيق أمني، بجانب <strong>المخزن المزدوج ومتجر المحل</strong> و<strong>بوابة التسليم الآمن</strong>.',
      p1b1t: 'منظومة الإعلانات الممولة المدمجة (3 باقات)',
      p1b1d: 'باقات 3 و7 و30 يوماً (ممول / مميز ⭐ / راعي رسمي 👑) باستهداف الدولة والجمهور و4 أزرار CTA وعدّاد نقرات',
      p1b2t: 'أمان ذكي 2FA وحوكمة 5 مطورين (SHA-256)',
      p1b2d: 'مصادقة ثنائية Google Authenticator TOTP، تشفير SHA-256، قفل تلقائي ضد الاختراق، وسجل تدقيق أمني',
      p1b3t: 'متجر المحل والمخزن المزدوج والتسليم الآمن',
      p1b3d: 'بيع وشراء وطلبات عملاء + توقيع إلكتروني، كود PIN سري، فحص 10+4 نقاط، ومهلة تأكيد 24 ساعة',
      p1b4t: 'بوابة العميل + أرباح وفروع + 9 أسواق',
      p1b4d: 'دليل محلات بالتقييمات وماسح QR وكود SH-1001، إيصالات 80mm/A4، عمولات وموردين، ومظهر فاتح/داكن',

      p2VisualSub: '20 جدولاً سحابياً · نظام العمل السعودي',
      p2VisualBadge: '14 وحدة · Auto-Sync',
      p2Tag: 'تمارا HR v2 · 20 جدولاً ومزامنة تلقائية فورية',
      p2Title: 'نظام تمارا للموارد البشرية — الإصدار السحابي (Tamara HR v2)',
      p2Lead: 'منظومة موارد بشرية سحابية شاملة (عربي / إنجليزي) مربوطة لحظياً بـ 20 جدولاً في Google Sheets و Google Drive — بمحرك نظام العمل السعودي لـ 11 سبب انتهاء خدمة، استحقاق الإجازات اليومي بسقف 60 يوماً وجدول المغادرات، سلسلة اعتمادات وأرشيف مسيّرات الرواتب WPS، والحضور الميداني GPS + Selfie.',
      p2b1t: 'حضور GPS + سيلفي وورديات',
      p2b1d: 'تحقق بالكاميرا ونطاق المواقع + تعديل السجلات وتصدير CSV',
      p2b2t: 'الرواتب WPS والأرشيف والسلف',
      p2b2d: 'اعتماد متدرج، أرشفة المسيّرات المسددة، ربط السلف، وحاسبة 11 مادة',
      p2b3t: 'إجازات يومية 30/360 وتنبيه 60 يوم',
      p2b3d: 'سقف 60 يوماً دائم، اقتراح مواعيد، سجل المغادرات، ونطاقات',
      p2b4t: 'ESS و ATS و KPIs وإخلاء الطرف',
      p2b4d: 'طباعة عروض العمل والخطابات، تسلّم العُهد، ومزامنة Google الفورية',

      p3VisualSub: 'اعتماد · عروض أسعار · سداد · 5 TB',
      p3VisualBadge: 'الإصدار السادس v6',
      p3Tag: 'تمارا PO v6 · حوكمة المشتريات وعروض الأسعار والسداد',
      p3Title: 'نظام تمارا لطلبات الشراء والاعتمادات والمهام — الإصدار 6 (Tamara PO v6)',
      p3Lead: 'منظومة المشتريات والحوكمة الكاملة لشركات المقاولات والمشاريع — من إنشاء الطلب واعتماده إلكترونياً بدون نيابة، وحتى رفع عروض الأسعار (PDF/صور)، تسجيل السداد المالي وإرفاق إيصال الدفع، متابعة التوريد وسندات الاستلام بسعة 5 تيرا بايت، وإدارة المهام والتحليلات التنفيذية.',
      p3b1t: 'اعتماد صارم بدون نيابة + سجل تعديلات',
      p3b1d: 'المشرف ⬅ المهندس ⬅ CEO ⬅ المدير العام ⬅ المالية مع سجل تعديل موثق',
      p3b2t: 'عروض الأسعار + السداد المالي الحصري',
      p3b2d: 'رفع PDF/صورة عرض السعر + تسجيل السداد وإرفاق إيصال التحويل للمالية',
      p3b3t: 'أمر شراء PNG واتساب + التوريد 5 TB',
      p3b3d: 'إرسال فوري للمورد + سندات الاستلام من الكاميرا وفلاتر شاملة وExcel',
      p3b4t: 'المهام + 4 تحليلات + مصفوفة صلاحيات',
      p3b4d: 'مهام بالتدرج الإداري، رسوم بيانية حية، وتشفير SHA-256 وAudit Log',

      btnSpecs: 'استعراض المواصفات الكاملة',
      btnDemoLive: 'تجربة التطبيق مباشرة',
      btnBookDemo: 'احجز عرضاً تجريبياً',
      btnQuoteCustom: 'اطلب عرض سعر مخصص',

      calcKicker: 'أرقام حقيقية · عائد فوري على الاستثمار',
      calcTitle: 'احسب التوفير المالي والزمني لشركتك في ثوانٍ',
      calcLead: 'حرّك المؤشرات التالية وفق حجم مشاريعك وطلباتك الشهرية، وشاهد كيف تحوّل أنظمة تمارا السحابية المصاريف الورقية المهدرة إلى وفر مالي مباشر.',
      slProjLbl: 'عدد المشاريع / المواقع النشطة',
      unitProjects: 'مشاريع',
      slOrdLbl: 'متوسط طلبات الشراء والمعاملات شهرياً',
      unitOrders: 'طلب / شهر',
      roiNote: '* التقدير يشمل تكاليف الورق والأحبار وصيانة الطابعات والوقت الإداري المهدر في التوصيل والانتظار للتوقيعات مقارنة بالتشغيل السحابي لنظام تمارا.',
      roiCta: 'احصل على عرض سعر مخصص بهذه الأرقام عبر واتساب',
      rhsLbl: 'إجمالي التوفير المالي المتوقع خلال 3 سنوات',
      sarCurrency: 'ريال سعودي',
      rhsPctLbl: 'نسبة خفض المصاريف الورقية السنوية',
      rms1Lbl: 'التكلفة الورقية السنوية',
      rms2Lbl: 'الوفر الصافي سنوياً',
      rms3Lbl: 'ساعات عمل مُوفّرة سنوياً',

      std1T: 'سرعة فائقة واستقرار سحابي',
      std1D: 'استجابة لحظية على الجوال والكمبيوتر مع توافر 99.9% ودعم كامل للعمل بدون إنترنت في تطبيق صيانتي.',
      std2T: 'حوكمة وتشفير SHA-256',
      std2D: 'تشفير كلمات المرور، 18 صلاحية مفصلة لكل فرد، وسجل تدقيق (Audit Log) يوثق كل خطوة.',
      std3T: 'سعة 5 TB وملكية حصرية',
      std3D: 'مساحة أرشفة هائلة تستوعب ملايين السندات والوثائق مع ملكية وخصوصية كاملة لبيانات شركتك.',
      std4T: 'تطبيقات PWA على كل الأجهزة',
      std4D: 'تُثبّت مباشرة على آيفون وأندرويد والكمبيوتر بدون تعقيدات التحميل وتعمل بملء الشاشة.',
      std5T: 'تخصيص 100% لهوية شركتك',
      std5D: 'شعارك، ألوانك، ترويسة مطبوعاتك الرسمية، وقوالب الـ PDF ورسائل واتساب بالكامل باسمك.',
      std6T: 'تدريب ودعم فني مباشر',
      std6D: 'مرافقة كاملة من التأسيس وحتى التشغيل اليومي بدعم فوري عبر الهاتف والواتساب.',

      aboutKicker: 'عن شركة تمارا',
      aboutTitle: 'شريكك الاستراتيجي في إدارة التقنية والمشاريع',
      aboutLead: 'في <strong>شركة تمارا لإدارة التقنية والمشاريع (TAMARA)</strong> نصمم ونشغّل منظومات رقمية ذكية تنقل الشركات من العشوائية الورقية إلى دقة الشركات العالمية — مع التزام تام بالبساطة، الأمان، وسرعة الإنجاز على أرض الواقع.',
      ab1: 'المملكة العربية السعودية',
      ab2: 'دول الخليج العربي ومصر',
      ab3: 'حلول سحابية مخصصة',
      pillar1Title: 'رؤيتنا',
      pillar1Desc: 'أن نكون الخيار التقني الأول للشركات الطموحة عبر أنظمة ذكية ومستقرة ترتقي بجودة الإدارة والمشاريع.',
      pillar2Title: 'رسالتنا',
      pillar2Desc: 'تحويل العمليات اليومية والموافقات والرواتب إلى تجربة سريعة في ثوانٍ، بخفض حقيقي للتكاليف وشفافية كاملة.',
      pillar3Title: 'وعد تمارا',
      pillar3Desc: 'تشغيل فعلي خلال 48 ساعة، أمان وخصوصية حصرية للبيانات، ودعم فني مباشر يقف مع فريقك في كل خطوة.',

      procKicker: 'آلية التنفيذ',
      procTitle: 'من الاتفاق إلى التشغيل الفعلي خلال 48 ساعة',
      procLead: 'منهجية تنفيذ واضحة وسريعة تنقل فريقك للعمل السحابي دون أي تعطيل لمشاريعك.',
      st1T: 'تحليل المتطلبات',
      st1D: 'دراسة هيكل شركتك، عدد المشاريع والموظفين، وتحديد الصلاحيات وسير الاعتمادات المثالي.',
      st2T: 'التخصيص والربط',
      st2D: 'تجهيز النظام بهوية وشعار شركتك، إنشاء حسابات الفريق، وتفعيل الاستضافة السحابية الآمنة.',
      st3T: 'تدريب عملي سريع',
      st3D: 'جلسة تدريب عملية للمشرفين والمهندسين والإدارة لضمان انطلاقة واثقة من اليوم الأول.',
      st4T: 'الإطلاق والدعم',
      st4D: 'بدء التشغيل الفوري مع تحديثات مستمرة ودعم فني مباشر عبر الهاتف والواتساب.',

      onlineNow: 'فريق تمارا متاح الآن للرد المباشر',
      cntTitle: 'ابدأ التحول الرقمي لشركتك اليوم',
      cntLead: 'تواصل مع <strong>شركة تمارا لإدارة التقنية والمشاريع</strong> للحصول على عرض تجريبي مباشر أو عرض سعر مفصّل لأنظمة صيانتي برو، HR، أو PO.',
      cntPhoneLbl: 'الهاتف وواتساب المباشر',
      cntEmailLbl: 'البريد الإلكتروني الرسمي',
      cntLocLbl: 'نطاق الخدمة',
      cntLocVal: 'المملكة العربية السعودية · الخليج ومصر',
      openWa: 'واتساب',
      copyBtn: 'نسخ',
      formTitle: 'اطلب عرض سعر أو عرضاً تجريبياً',
      formSub: 'أدخل بياناتك وسنجهز لك رسالة منسقة ترسلها فوراً لفريق تمارا.',
      fName: 'الاسم الكامل',
      fNamePh: 'مثال: م. عبدالله العتيبي',
      fCompany: 'اسم الشركة / المؤسسة',
      fCompanyPh: 'مثال: شركة الرواد للمقاولات',
      fPhone: 'رقم الجوال / الواتساب',
      fProgram: 'البرنامج المطلوب',
      optPO: 'نظام طلبات الشراء والاعتمادات (PO)',
      optHR: 'نظام الموارد البشرية (HR)',
      optSiy: 'تطبيق صيانتي برو (Siyanati)',
      optAll: 'أكثر من نظام / استشارة تقنية',
      fMsg: 'تفاصيل إضافية (اختياري)',
      fMsgPh: 'عدد الموظفين أو المشاريع أو أي متطلبات خاصة...',
      btnSendWa: 'إرسال الطلب عبر واتساب فوراً',
      btnSendEmail: 'أو إرسال عبر البريد الإلكتروني',

      footerAbout: 'نبتكر ونُشغّل منظومات سحابية متكاملة ترتقي بكفاءة الشركات والمشاريع بمعايير عالمية وسرعة استجابة استثنائية.',
      footerPrograms: 'برامجنا',
      footerCompany: 'الشركة',
      footerContact: 'تواصل مباشر',
      p1Short: 'صيانتي برو (Siyanati Pro)',
      p2Short: 'تمارا للموارد البشرية (HR)',
      p3Short: 'تمارا لطلبات الشراء (PO)',
      waDirectShort: 'محادثة واتساب مباشرة ↗',
      copyright: '© 2026 شركة تمارا لإدارة التقنية والمشاريع (TAMARA). جميع الحقوق محفوظة.',
      backTop: 'للأعلى',
      copiedToast: 'تم النسخ بنجاح',
      formToast: 'جاري فتح واتساب برسالتك المنسقة...',
      sarShort: 'ر.س',
      hoursShort: 'ساعة'
    },

    en: {
      brandTitle: 'TAMARA',
      brandSub: 'Technology & Project Management',
      navSolutions: 'Platforms',
      navCalculator: 'ROI Calculator',
      navAbout: 'About',
      navProcess: 'Rollout',
      navContact: 'Contact',
      navCta: 'Book Live Demo',
      waDirectBtn: 'Chat on WhatsApp Now',

      heroBadge: 'TAMARA Technology & Project Management · Enterprise Cloud',
      heroTitle: 'Engineering Your <span class="shimmer-text">Digital Future</span> with World-Class Cloud Precision',
      heroDesc: 'An integrated enterprise software suite for Human Resources, Procurement & Approvals, and Repair Centers — crafted for instant speed, strict governance, and up to 85.7% annual cost savings.',
      heroCta1: 'Explore Our Platforms',
      heroCta2: 'Talk to Tamara Team',

      fb1Val: '85.7% Savings',
      fb1Lbl: 'Over paper procurement costs',
      fb2Val: '14 HR Modules',
      fb2Lbl: 'Saudi Labor Law compliant',
      fb3Txt: 'Full rollout & training in <strong>48 Hours</strong> · <strong>5 TB</strong> Cloud · <strong>99.9%</strong> Uptime',

      kpi1: 'Production-ready enterprise platforms',
      kpi2: 'Annual savings over paper operations',
      kpi3: 'Cloud storage capacity for receipts & docs',
      kpi4: 'For full white-label setup & onboarding',
      hrsShort: 'h',

      solKicker: 'TAMARA Software Ecosystem',
      solTitle: 'Three Extraordinary Platforms Engineered to Lead',
      solLead: 'Filter by system or explore the complete suite — each platform unites executive visual craft, instant performance, and strict operational governance.',
      fltAll: 'All Platforms (3)',
      fltSiy: '01 · Siyanati Pro',
      fltHR: '02 · Tamara HR',
      fltPO: '03 · Tamara PO',

      p1VisualSub: 'Sponsored Ads · 2FA Security · Storefront',
      p1VisualBadge: 'Release v9',
      p1Tag: 'Siyanati Pro v9 · Sponsored Ads + Smart 2FA Security + Production Build',
      p1Title: 'Siyanati Pro — Production Release 9 (v9)',
      p1Lead: 'Production Clean Build (<strong>v9</strong>) for mobile & laptop repair and retail centers (Cloud + Offline) — introducing a built-in <strong>Sponsored Ads Platform</strong> (3 packages, country & audience targeting, impressions & clicks), <strong>Smart Security & 2FA TOTP</strong> with 5-developer governance & audit logs, plus <strong>Dual Inventory Storefront</strong> and <strong>Secure Handover Gate</strong>.',
      p1b1t: 'Built-in Sponsored Ads (3 Packages)',
      p1b1d: '3/7/30-day campaigns (Sponsored, Featured ⭐, Official Sponsor 👑), geo/audience targeting, 4 CTAs & live clicks',
      p1b2t: 'Smart 2FA Security & 5-Dev Governance',
      p1b2d: 'Google Authenticator TOTP 2FA, SHA-256 hashing, 5-attempt brute-force lockout & full security audit log',
      p1b3t: 'Shop Storefront & Secure Handover Gate',
      p1b3d: 'Dual stock & buy/sell orders + digital finger signatures, 4-digit Pickup PIN, 10+4 checklists & 24h confirmation',
      p1b4t: 'Customer Portal, Finance & 9 Markets',
      p1b4d: 'Regional shop directory with ratings, QR scanner & SH-1001, 80mm/A4 receipts, multi-branch & Light/Dark mode',

      p2VisualSub: '20 Cloud Tables · Saudi Labor Law',
      p2VisualBadge: '14 Modules · Auto-Sync',
      p2Tag: 'Tamara HR v2 · 20 Tables & Live Auto-Sync',
      p2Title: 'Tamara HR Suite — Cloud Edition (v2)',
      p2Lead: 'Comprehensive bilingual cloud HR suite synced live with 20 Google Sheets tables & Google Drive — featuring an 11-article Saudi Labor EOSB engine, daily 30/360 leave accrual with 60-day permanent cap & Leave Departures log, multi-stage payroll approvals & paid archive, and GPS + Selfie check-ins.',
      p2b1t: 'GPS + Selfie & Shift Management',
      p2b1d: 'Live camera geofenced check-in, log adjustments & CSV reporting',
      p2b2t: 'WPS Payroll, Archive & Advances',
      p2b2d: 'Approval workflow, paid payroll archive, auto-synced advances & 11-article EOSB',
      p2b3t: '30/360 Daily Leaves & 60-Day Alerts',
      p2b3d: 'Permanent 60-day cap, date proposals, departures log & Nitaqat tracker',
      p2b4t: 'ESS, ATS Offers, KPIs & Clearance',
      p2b4d: 'Printable job offers & HR letters, asset sign-off & live Google sync',

      p3VisualSub: 'Approvals · Quotations · Payments · 5 TB',
      p3VisualBadge: 'Release v6',
      p3Tag: 'Tamara PO v6 · Governance, Quotations & Payments',
      p3Title: 'Tamara PO, Approvals & Tasks — Release 6 (v6)',
      p3Lead: 'Complete procurement governance for contracting enterprises — from zero-proxy mobile approvals and vendor quotations (PDF/images), to exclusive finance payment tracking with transfer receipts, 5 TB delivery archiving, task management, and executive charts.',
      p3b1t: 'Zero-Proxy Chain + Edit History',
      p3b1d: 'Supervisor → Engineer → CEO → GM → Finance with full modification log',
      p3b2t: 'Quotations & Exclusive Payments',
      p3b2d: 'Upload PDF/image vendor quotes + Finance-only payment status & receipts',
      p3b3t: 'WhatsApp PNG PO + 5 TB Delivery',
      p3b3d: '1-click vendor PNG, camera delivery receipts, advanced filters & Excel export',
      p3b4t: 'Tasks + 4 Live Charts + Matrix',
      p3b4d: 'Hierarchical tasks, executive analytics, SHA-256 & interactive permissions',

      btnSpecs: 'View Full Specifications',
      btnDemoLive: 'Launch Live App',
      btnBookDemo: 'Book Live Demo',
      btnQuoteCustom: 'Request Custom Quote',

      calcKicker: 'Real Numbers · Immediate ROI',
      calcTitle: 'Calculate Your Company Savings in Seconds',
      calcLead: 'Slide the controls to match your active projects and monthly orders — see how Tamara turns wasted paper overhead into direct bottom-line savings.',
      slProjLbl: 'Active Projects / Job Sites',
      unitProjects: 'projects',
      slOrdLbl: 'Average Monthly Orders & Approvals',
      unitOrders: 'orders / mo',
      roiNote: '* Estimate covers paper, toner, printer maintenance, and admin hours spent chasing physical signatures compared to Tamara Cloud.',
      roiCta: 'Get a Custom Quote with These Numbers on WhatsApp',
      rhsLbl: 'Estimated 3-Year Net Financial Savings',
      sarCurrency: 'SAR',
      rhsPctLbl: 'Annual paper & overhead reduction',
      rms1Lbl: 'Annual Paper Cost',
      rms2Lbl: 'Annual Net Savings',
      rms3Lbl: 'Admin Hours Saved / Yr',

      std1T: 'Blazing Speed & Reliability',
      std1D: 'Instant responsiveness on mobile and desktop with 99.9% cloud uptime and offline capability in Siyanati.',
      std2T: 'Governance & SHA-256 Security',
      std2D: 'Hashed credentials, 18 granular permissions per user, and a full timestamped Audit Log.',
      std3T: '5 TB Cloud & Full Ownership',
      std3D: 'Massive archiving for millions of receipts while every client retains 100% exclusive data ownership.',
      std4T: 'Cross-Platform PWA Apps',
      std4D: 'Installable on iPhone, Android, and desktop in one tap — full-screen experience with zero friction.',
      std5T: '100% White-Label Identity',
      std5D: 'Your logo, colors, official print headers, PDF exports, and WhatsApp templates exclusively branded.',
      std6T: 'Onboarding & Direct Support',
      std6D: 'Dedicated team from initial setup through daily operations with rapid WhatsApp & phone support.',

      aboutKicker: 'About TAMARA',
      aboutTitle: 'Your Strategic Partner in Technology & Project Management',
      aboutLead: 'At <strong>TAMARA Technology & Project Management</strong>, we craft intelligent cloud ecosystems that elevate organizations from paper friction to global operational precision.',
      ab1: 'Saudi Arabia',
      ab2: 'GCC & Egypt',
      ab3: 'Tailored Cloud Systems',
      pillar1Title: 'Our Vision',
      pillar1Desc: 'To be the premier technology partner for ambitious enterprises through reliable, refined cloud platforms.',
      pillar2Title: 'Our Mission',
      pillar2Desc: 'Turning daily approvals, payroll, and operations into effortless seconds-long workflows with total clarity.',
      pillar3Title: 'The Tamara Promise',
      pillar3Desc: '48-hour live launch, exclusive data privacy, and responsive direct support standing beside your team.',

      procKicker: 'Rollout Methodology',
      procTitle: 'From Agreement to Live Operations in 48 Hours',
      procLead: 'A streamlined deployment sequence that digitizes your business with zero downtime.',
      st1T: 'Discovery & Mapping',
      st1D: 'Aligning on your projects, team hierarchy, roles, and exact approval chains.',
      st2T: 'Branding & Cloud Setup',
      st2D: 'Applying your visual identity, provisioning accounts, and activating your private cloud.',
      st3T: 'Hands-On Training',
      st3D: 'Fast, practical onboarding sessions for supervisors, engineers, and executives.',
      st4T: 'Launch & Support',
      st4D: 'Immediate go-live backed by continuous improvements and direct phone/WhatsApp support.',

      onlineNow: 'Tamara Team is Online for Direct Inquiries',
      cntTitle: 'Start Your Digital Transformation Today',
      cntLead: 'Connect with <strong>TAMARA Technology & Project Management</strong> for a live walkthrough or custom quote for Siyanati Pro, Tamara HR, or Tamara PO.',
      cntPhoneLbl: 'Direct Phone & WhatsApp',
      cntEmailLbl: 'Official Email',
      cntLocLbl: 'Coverage Area',
      cntLocVal: 'Saudi Arabia · GCC & Egypt',
      openWa: 'WhatsApp',
      copyBtn: 'Copy',
      formTitle: 'Request a Quote or Live Demo',
      formSub: 'Enter your details to open a neatly formatted inquiry directly with our team.',
      fName: 'Full Name',
      fNamePh: 'e.g. Eng. Abdullah Al-Otaibi',
      fCompany: 'Company / Organization',
      fCompanyPh: 'e.g. Al-Rowad Contracting Co.',
      fPhone: 'Mobile / WhatsApp Number',
      fProgram: 'Platform of Interest',
      optPO: 'Tamara PO & Approvals System',
      optHR: 'Tamara HR Suite',
      optSiy: 'Siyanati Pro Repair System',
      optAll: 'Multiple Platforms / Consultation',
      fMsg: 'Additional Notes (Optional)',
      fMsgPh: 'Team size, number of projects, or specific goals...',
      btnSendWa: 'Send Request via WhatsApp Now',
      btnSendEmail: 'Or Send via Email',

      footerAbout: 'We design and operate integrated cloud software suites that elevate corporate efficiency with world-class speed and governance.',
      footerPrograms: 'Platforms',
      footerCompany: 'Company',
      footerContact: 'Direct Contact',
      p1Short: 'Siyanati Pro',
      p2Short: 'Tamara HR Suite',
      p3Short: 'Tamara PO System',
      waDirectShort: 'Direct WhatsApp Chat ↗',
      copyright: '© 2026 TAMARA Technology & Project Management. All rights reserved.',
      backTop: 'Top',
      copiedToast: 'Copied to clipboard',
      formToast: 'Opening WhatsApp with your formatted inquiry...',
      sarShort: 'SAR',
      hoursShort: 'hrs'
    }
  };

  const MODAL_DATA = {
    siyanati: {
      ar: {
        kicker: 'المنتج 01 · الإصدار التاسع الإنتاجي (v9) · إعلانات ممولة + أمان ذكي 2FA + Cloud Sync',
        title: 'صيانتي برو — الإصدار التاسع الإنتاجي (Siyanati Pro v9)',
        summary: 'أحدث إصدار إنتاجي نظيف (v9 Production Clean Build) من صيانتي برو لمراكز صيانة وتجارة الموبايلات واللابتوب — يضيف منظومة الإعلانات الممولة المدمجة بـ 3 باقات واستهداف ذكي وعدّاد نقرات، ونظام الأمان الذكي والتحقق الثنائي 2FA وحوكمة 5 مطورين وسجل التدقيق، بجانب المخزن المزدوج ومتجر المحل الإلكتروني وبوابة التسليم الآمن.',
        specs: [
          { lbl: 'الإعلانات الممولة', val: '3 باقات · استهداف · عدّاد نقرات' },
          { lbl: 'الأمان الذكي v9', val: '2FA TOTP + SHA-256 + 5 مطورين' },
          { lbl: 'التجارة والتسليم', val: 'متجر + توقيع + PIN + 10+4 فحص' }
        ],
        featuresTitle: 'كافة مميزات الإصدار التاسع الإنتاجي (v9) المُنفّذة فعلياً:',
        features: [
          'منظومة الإعلانات الممولة المدمجة (Sponsored Ads): 3 باقات رسمية (البداية 3 أيام «إعلان ممول»، الأسبوعية الذهبية 7 أيام «إعلان مميز ⭐»، والشهرية VIP لمدة 30 يوماً «راعي رسمي 👑» بإطار ذهبي) مع تسعير تلقائي لـ 9 أسواق.',
          'استهداف ذكي وأزرار إجراء مباشر (CTA) وتحليلات حية: استهداف حسب الدولة والجمهور (عملاء / محلات وفنيون / الجميع)، 4 أزرار تفاعل (واتساب، اتصال، موقع، أو متجر صيانتي بكود SH-1001)، وعدّاد مشاهدات ونقرات حقيقي ومراجعة سحابية فورية.',
          'منظومة الأمان الذكي والتحقق الثنائي (Smart Security & 2FA): مصادقة ثنائية TOTP متوافقة مع Google Authenticator، تشفير كلمات المرور بخوارزمية SHA-256، قفل تلقائي لمدة 15 دقيقة بعد 5 محاولات فاشلة، وسجل تدقيق أمني (Audit Log).',
          'حوكمة 5 مطورين وإصدار إنتاجي نظيف (Production Clean Build): إدارة فريق تشغيل المنصة حتى 5 مطورين بصلاحيات مخصصة (بما فيها مراجعة واعتماد الإعلانات) وقواعد أمان Firestore مشددة وجاهزية إنتاجية فورية بدون بيانات تجريبية.',
          'المخزن المزدوج ومتجر المحل الإلكتروني (بيع وشراء): فصل البضاعة المعروضة للعملاء في المتجر (6 فئات وحالة المنتج) عن مخزون قطع الصيانة الداخلي السري، مع استقبال طلبات المتجر وسجل البيع والشراء وحساب صافي الربح لحظياً.',
          'بوابة التسليم الآمن والتوقيع الإلكتروني: توقيع العميل بإصبعه عند الاستلام والتسليم (يُطبع على الإيصال)، كود تسليم سري PIN من 4 أرقام أو مستلم مفوّض، فحص 10 نقاط قبل الصيانة و4 نقاط بعدها، و10 حالات تشمل مهلة 24 ساعة للتأكيد أو الاعتراض.',
          'بوابة العميل بشاشتين وكود محل متسلسل (SH-1001): دليل محلات بالمنطقة وتقييم بالنجوم والنسبة (20%–100%) + متابعة فورية بماسح QR أو كود المحل أو رقم الهاتف بكود الدولة التلقائي والعدّاد التنازلي.',
          'مزامنة سحابية لحظية (Firebase Firestore + Offline-First): إدارة الفروع المتعددة، 4 تبويبات مالية (صافي الربح، الموردون، المخزن المزدوج، عمولات الفنيين)، إيصالات 80mm و A4/PDF بـ QR، 4 قوالب واتساب، مظهر فاتح/داكن، وحزم Google Play و App Store.'
        ],
        demoUrl: 'https://mahelm311-max.github.io/siyanati-app/',
        demoLabel: 'افتح تطبيق صيانتي برو v9 مباشرة ↗',
        waText: 'السلام عليكم، أرغب في الاشتراك أو الاستفسار عن الإصدار التاسع الإنتاجي من برنامج صيانتي برو (Siyanati Pro v9)',
        waLabel: 'اطلب صيانتي برو v9 عبر واتساب'
      },
      en: {
        kicker: 'Product 01 · Production Release v9 · Sponsored Ads + Smart 2FA Security + Cloud Sync',
        title: 'Siyanati Pro — Production Release 9 (v9)',
        summary: 'The latest v9 Production Clean Build of Siyanati Pro for mobile & laptop repair and retail centers — adding a complete Sponsored Ads platform (3 packages, geo/audience targeting & live metrics), Smart Security (2FA TOTP, SHA-256, brute-force lockout & 5-developer governance), alongside Dual Inventory Storefront and Secure Handover Gate.',
        specs: [
          { lbl: 'Sponsored Ads', val: '3 Tiers · Targeting · Clicks' },
          { lbl: 'Smart Security v9', val: '2FA TOTP · SHA-256 · 5 Devs' },
          { lbl: 'Retail & Handover', val: 'Storefront · E-Sign · PIN' }
        ],
        featuresTitle: 'Latest Production Release 9 (v9) Capabilities:',
        features: [
          'Built-in Sponsored Ads Platform: 3 promotional tiers (3-Day Starter, 7-Day Golden Featured ⭐, and 30-Day VIP Official Sponsor 👑 with gold frame) with auto-localized pricing across 9 markets.',
          'Smart Targeting, 4 CTA Types & Live Metrics: filter by country & audience (customers, shops/technicians, or all), direct CTAs (WhatsApp, Phone Call, Website URL, or Siyanati Shop Code SH-1001), plus live impressions/clicks tracking and cloud approval.',
          'Smart Security & 2FA TOTP: RFC 6238 TOTP two-factor authentication compatible with Google Authenticator, SHA-256 password hashing, 15-minute lockout after 5 failed attempts, and full security audit logging.',
          '5-Developer Governance & Production Clean Build: granular role permissions for up to 5 platform developers/ad reviewers, hardened Firestore security rules, and clean production readiness.',
          'Dual Inventory & Online Shop Storefront: separates public retail items visible in the customer storefront (6 categories & condition badges) from hidden repair parts, with live store orders and buy/sell profit ledger.',
          'Secure Handover Gate & Digital Signatures: on-screen intake & delivery finger signatures printed on receipts, secret 4-digit Pickup PIN or named proxy receiver, 10+4 point checklists, and 10 statuses including 24-hour confirmation/dispute.',
          'Two-Screen Customer Portal & Sequential Shop Code (SH-1001): regional shop directory with star & 20%–100% ratings + live tracking via camera QR scanner, shop code, or phone with countdown timer.',
          'Real-time Firebase Cloud Sync + Offline-First PWA: multi-branch management, 4-tab Finance Suite, signed 80mm/A4 QR receipts, 4 WhatsApp templates, PIN-locked Technician Mode, Light/Dark mode, and Google Play / App Store packages.'
        ],
        demoUrl: 'https://mahelm311-max.github.io/siyanati-app/',
        demoLabel: 'Launch Siyanati Pro v9 Live ↗',
        waText: 'Hello TAMARA, I would like to inquire about Siyanati Pro Production Release 9 (v9).',
        waLabel: 'Request Siyanati Pro v9 on WhatsApp'
      }
    },
    hr: {
      ar: {
        kicker: 'المنتج 02 · الإصدار السحابي v2 · 20 جدولاً + نظام العمل السعودي (11 مادة)',
        title: 'نظام تمارا للموارد البشرية — Tamara HR v2',
        summary: 'أحدث إصدار إنتاجي سحابي (v2) لنظام الموارد البشرية (عربي / إنجليزي) — مربوط لحظياً بـ 20 جدولاً في Google Sheets و Google Drive مع مزامنة تلقائية (Auto-Sync)، ومطابق لجميع مواد نظام العمل السعودي مع تسجيل دخول مشفر وصلاحيات دقيقة لكل دور وظيفي.',
        specs: [
          { lbl: 'محرك نظام العمل', val: '11 سبب انتهاء خدمة' },
          { lbl: 'السحابة والمزامنة', val: '20 جدولاً · Auto-Sync' },
          { lbl: 'الحضور والرواتب', val: 'GPS + Selfie · WPS + أرشيف' }
        ],
        featuresTitle: 'أحدث وحدات وتحديثات الإصدار الإنتاجي (v2):',
        features: [
          'ربط سحابي إنتاجي مباشر بـ 20 جدولاً في Google Sheets (بما فيها جدول المغادرات Leave_Departures) و Google Drive مع مزامنة تلقائية (Auto-Sync) فورية.',
          'محرك نظام العمل السعودي الشامل (المواد 53، 74، 75، 77، 80، 81، 84، 85، 87، 107، 109، 117) لحاسبة نهاية الخدمة والتسوية النهائية.',
          'سلسلة اعتمادات رسمية لمسيّر الرواتب الشهري + تأكيد السداد المالي + أرشيف المسيّرات المسددة + ربط السلف تلقائياً بالاستقطاعات.',
          'تصدير ملف البنك (WPS) للمسيّر الحالي أو المؤرشف + قسائم رواتب PDF + حاسبة التأمينات (GOSI) المرجعية ودفتر الإضافات والاستقطاعات.',
          'احتساب يومي تلقائي للإجازات (30/360) بسقف 60 يوماً دائماً + تصفير تلقائي عند المغادرة + اقتراح تعديل المواعيد وتصدير سجل المغادرات CSV.',
          'حضور ميداني ذكي بكاميرا السيلفي (Selfie) وتحديد النطاق الجغرافي (GPS Geofencing) للمشاريع مع إدارة الورديات وتعديل السجلات.',
          'بوابة الخدمة الذاتية (ESS) + طباعة الخطابات الرسمية + منبّه بريد يومي الساعة 8 صباحاً قبل انتهاء الإقامات والعقود بـ 60 يوماً + نطاقات.',
          'منظومة التوظيف (ATS) الكاملة بتحرير وطباعة عروض العمل (Job Offers)، تقييم الأداء (KPIs)، سلسلة إخلاء الطرف المتدرجة وتأكيد استلام العُهد، والنسخ الاحتياطي JSON.'
        ],
        demoUrl: null,
        waText: 'السلام عليكم، أرغب في حجز عرض تجريبي وعرض سعر للإصدار السحابي v2 من نظام تمارا للموارد البشرية (Tamara HR v2)',
        waLabel: 'احجز عرضاً تجريبياً عبر واتساب'
      },
      en: {
        kicker: 'Product 02 · Cloud Edition v2 · 20 Cloud Tables + Saudi Labor Engine',
        title: 'Tamara HR Management Suite — v2',
        summary: 'The latest bilingual (AR/EN) production cloud HR suite (v2) — connected live to 20 Google Sheets tables & Google Drive with Auto-Sync, powered by a complete 11-article Saudi Labor Law engine and role-based security.',
        specs: [
          { lbl: 'Saudi Labor Engine', val: '11 Separation Articles' },
          { lbl: 'Cloud Database', val: '20 Tables · Auto-Sync' },
          { lbl: 'Attendance & Pay', val: 'GPS + Selfie · WPS Archive' }
        ],
        featuresTitle: 'Latest Production Edition (v2) Modules & Features:',
        features: [
          'Live production cloud sync across 20 Google Sheets tables (including Leave_Departures) & Google Drive with real-time Auto-Sync.',
          'Full Saudi Labor Law EOSB & Final Settlement engine covering Articles 53, 74, 75, 77, 80, 81, 84, 85, 87, 107, 109 & 117.',
          'Multi-stage monthly Payroll Approval Chain + Finance payment confirmation + Archived Paid Payroll Runs + auto-synced Advances.',
          'WPS bank file export (current & archived), printable PDF payslips, reference GOSI engine, and flexible additions/deductions ledger.',
          'Daily 30/360 automatic leave accrual with permanent 60-day cap, departure reset, date change proposals, and Departures CSV export.',
          'Smart field attendance via live Selfie camera and GPS site geofencing, shift schedules, log adjustments, and filtered CSV export.',
          'Employee Self-Service (ESS), official printable HR letters, Nitaqat Saudization tracker, and daily 8 AM 60-day document expiry alerts.',
          'End-to-end Recruitment (ATS) with printable branded Job Offers, KPI performance reviews, multi-stage Asset & Clearance sign-off, and JSON backup.'
        ],
        demoUrl: null,
        waText: 'Hello TAMARA, I would like to book a live demo for Tamara HR Suite v2.',
        waLabel: 'Book Live Demo on WhatsApp'
      }
    },
    po: {
      ar: {
        kicker: 'المنتج 03 · الإصدار السادس (v6) · اعتمادات + عروض أسعار + سداد + 5 TB',
        title: 'نظام تمارا لطلبات الشراء والاعتمادات والمهام — Tamara PO v6',
        summary: 'أحدث إصدار إنتاجي (v6) لإدارة دورة المشتريات الكاملة لشركات المقاولات وإدارة المشاريع — من إنشاء الطلب والاعتماد الإلكتروني الصارم بدون نيابة، إلى إدارة عروض الأسعار والسداد المالي الحصري والتوريد وسندات الاستلام والمهام بمساحة 5 تيرا بايت.',
        specs: [
          { lbl: 'الإصدار والتوفير', val: 'v6 · وفر 85.7% سنوياً' },
          { lbl: 'المساحة السحابية', val: '5 تيرا بايت (5,000 GB)' },
          { lbl: 'الدورة الكاملة', val: 'اعتماد · عرض سعر · سداد · توريد' }
        ],
        featuresTitle: 'أحدث قدرات وتحديثات الإصدار السادس (v6):',
        features: [
          'إنشاء ومعاينة طلب الشراء مرتبطاً بالمشاريع، البلوكات (1–100)، والأراضي (1–10,000) مع سجل تعديلات موثّق (Modification History).',
          'منع الاعتماد بالنيابة نهائياً: المشرف ⬅ المهندس ⬅ الرئيس التنفيذي (CEO) ⬅ المدير العام (GM) ⬅ الإدارة المالية.',
          'تحويل الطلب المعتمد لصورة PNG رسمية بترويسة الشركة وخانات الاعتماد الـ 4 وإرسالها للمورد عبر واتساب بضغطة زر وتوثيق وقت الإرسال.',
          'إدارة عروض الأسعار: تحديث الحالة (وصل / لم يصل + السبب) مع رفع ملف PDF أو صورة عرض السعر مباشرة على الطلب.',
          'إدارة السداد المالي (حصرياً للإدارة المالية): تسجيل حالة السداد (تم / جزئي / لم يتم) مع إرفاق صورة إيصال التحويل البنكي ومعاينتها لباقي الأدوار.',
          'إدارة المشتريات والتوريد بـ 4 حالات وتصوير سند الاستلام مباشرة من كاميرا الجوال بضغط ذكي وحفظ دائم بسعة 5 تيرا بايت.',
          'سجل طلبات ذكي بفلاتر متقدمة (المشروع، البلوك، الأرض، المورد، البند، التوريد، عرض السعر، السداد، المعدّل، الملغي) + تصدير Excel.',
          'صفحة مهام بالتدرج الإداري وتوثيق زمني كامل + 4 رسوم بيانية تنفيذية حية + مصفوفة صلاحيات تفاعلية (✓ / ✗) وتشفير SHA-256 وAudit Log.'
        ],
        demoUrl: null,
        waText: 'السلام عليكم، أرغب في عرض سعر وعرض تجريبي للإصدار السادس من نظام تمارا لطلبات الشراء والاعتمادات والمهام (Tamara PO v6)',
        waLabel: 'اطلب عرض سعر عبر واتساب'
      },
      en: {
        kicker: 'Product 03 · Release v6 · Approvals, Quotations & Payments · 5 TB',
        title: 'Tamara PO, Approvals & Tasks System — v6',
        summary: 'The latest production Release 6 (v6) cloud procurement & governance platform for contracting enterprises — covering zero-proxy approvals, vendor quotations (PDF/images), exclusive finance payment receipts, 5 TB delivery archiving, tasks, and live executive charts.',
        specs: [
          { lbl: 'Release & ROI', val: 'v6 · Save 85.7% / yr' },
          { lbl: 'Cloud Storage', val: '5 TB (5,000 GB)' },
          { lbl: 'Full Lifecycle', val: 'Approve · Quote · Pay · Deliver' }
        ],
        featuresTitle: 'Latest Release 6 (v6) Capabilities:',
        features: [
          'PO creation & pre-send preview linked to Projects, Blocks (1–100), and Plots (1–10,000) with full Modification History.',
          'Strict zero-proxy approval chain: Supervisor → Engineer → CEO → General Manager → Finance.',
          'One-click official PNG purchase order generation with 4 approval boxes sent directly to suppliers via WhatsApp with timestamp.',
          'Vendor Quotations tracking (Received / Not Received + reason) with PDF or image quotation upload directly on the order.',
          'Exclusive Finance Payment module: record payment status (Paid / Partial / Unpaid) and attach bank transfer receipt (read-only for other roles).',
          'Delivery & Receipt tracking across 4 statuses with live mobile camera upload, smart compression, and 5 TB cloud storage.',
          'Smart PO register with comprehensive filters (Project, Block, Plot, Vendor, Item, Delivery, Quotation, Payment, Modified, Canceled) & Excel export.',
          'Hierarchical task tracking with timestamps, 4 executive live charts, interactive per-user permissions matrix (✓ / ✗), SHA-256, and Audit Log.'
        ],
        demoUrl: null,
        waText: 'Hello TAMARA, I would like to request a quote & demo for Tamara PO System v6.',
        waLabel: 'Request Custom Quote on WhatsApp'
      }
    }
  };

  function safeGetStorage(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
  }
  function safeSetStorage(key, val) {
    try { localStorage.setItem(key, val); } catch {}
  }

  let currentLang = safeGetStorage('tamara_lang', 'ar');

  /* ------------------------------------------------------------------------
     1. Live Luminous Constellation Canvas (Serene, Pure, Interactive)
     ------------------------------------------------------------------------ */
  function setupHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -9999, y: -9999 };
    const nodes = [];
    const COUNT = window.innerWidth < 768 ? 22 : 46;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function initNodes() {
      nodes.length = 0;
      for (let i = 0; i < COUNT; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.8 + 1.1,
          gold: i % 5 === 0
        });
      }
    }

    resize();
    initNodes();
    window.addEventListener('resize', () => { resize(); initNodes(); });
    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    }, { passive: true });

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        const dxp = pointer.x - a.x;
        const dyp = pointer.y - a.y;
        const distP = Math.hypot(dxp, dyp);
        if (distP < 160 && distP > 1) {
          a.x -= (dxp / distP) * 0.4;
          a.y -= (dyp / distP) * 0.4;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 135) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(29, 99, 220, ${(1 - d / 135) * 0.14})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = a.gold ? 'rgba(229, 152, 25, 0.48)' : 'rgba(29, 99, 220, 0.36)';
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     2. 3D Perspective Tilt + Glossy Glare + Magnetic Buttons
     ------------------------------------------------------------------------ */
  function setup3DGestures() {
    if (window.matchMedia('(pointer: coarse)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.querySelectorAll('.tilt-card').forEach((card) => {
      const maxTilt = parseFloat(card.dataset.tilt || '8');
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * maxTilt * 2;
        const rotX = (0.5 - py) * maxTilt * 1.4;
        card.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
        card.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
      });
    });

    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Program Filter
     ------------------------------------------------------------------------ */
  function setupProgramFilter() {
    const buttons = document.querySelectorAll('.filter-btn');
    const panels = document.querySelectorAll('.program-panel');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = btn.dataset.filter;
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach((p) => {
          const show = f === 'all' || p.dataset.program === f;
          p.classList.toggle('hidden-filter', !show);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Live Interactive ROI Savings Calculator
     ------------------------------------------------------------------------ */
  function updateRoiCalculator() {
    const slProj = document.getElementById('sl-projects');
    const slOrd = document.getElementById('sl-orders');
    if (!slProj || !slOrd) return;

    const projects = parseInt(slProj.value, 10);
    const ordersMo = parseInt(slOrd.value, 10);

    // Baseline calibrated from Tamara PO real study (~7,000 SAR/yr for standard SME vs 1,000 SAR/yr cloud renewal)
    const annualPaperCost = Math.round(3500 + projects * 420 + ordersMo * 22);
    const tamaraAnnual = 1000;
    const annualNetSavings = Math.max(2000, annualPaperCost - tamaraAnnual);
    const threeYrSavings = Math.max(6000, annualPaperCost * 3 - (3000 + tamaraAnnual * 3));
    const pct = Math.min(94, Math.max(72, ((annualPaperCost - tamaraAnnual) / annualPaperCost) * 100));
    const hoursSaved = Math.round(ordersMo * 12 * 0.25);

    const fmt = (n) => n.toLocaleString('en-US');
    const sar = I18N[currentLang].sarShort;
    const hrs = I18N[currentLang].hoursShort;

    document.getElementById('val-projects').textContent = projects;
    document.getElementById('val-orders').textContent = ordersMo;
    document.getElementById('out-3yr').textContent = fmt(threeYrSavings);
    document.getElementById('out-pct').textContent = pct.toFixed(1) + '%';
    document.getElementById('out-paper').textContent = `${fmt(annualPaperCost)} ${sar}`;
    document.getElementById('out-annual').textContent = `${fmt(annualNetSavings)} ${sar}`;
    document.getElementById('out-hours').textContent = `${fmt(hoursSaved)} ${hrs}`;
    document.getElementById('roi-fill-bar').style.width = pct.toFixed(0) + '%';

    const waCta = document.getElementById('roi-wa-cta');
    if (waCta) {
      const msg = currentLang === 'en'
        ? `Hello TAMARA Team, I used the ROI calculator on your website (${projects} projects, ${ordersMo} orders/mo — est. 3-year savings ${fmt(threeYrSavings)} SAR) and would like a tailored quote.`
        : `السلام عليكم شركة تمارا، استخدمت حاسبة التوفير على موقعكم (${projects} مشاريع، ${ordersMo} طلب شهرياً — وفر متوقع خلال 3 سنوات ${fmt(threeYrSavings)} ريال) وأرغب في عرض سعر مخصص.`;
      waCta.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }
  }

  /* ------------------------------------------------------------------------
     5. Bilingual Switcher
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'ar';
    safeSetStorage('tamara_lang', currentLang);
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    const lbl = document.getElementById('lang-label');
    if (lbl) lbl.textContent = currentLang === 'ar' ? 'EN' : 'عربي';
    document.title = currentLang === 'ar'
      ? 'شركة تمارا لإدارة التقنية والمشاريع | حلول برمجية سحابية بمعايير عالمية'
      : 'TAMARA Technology & Project Management | World-Class Cloud Software';

    updateRoiCalculator();
  }

  /* ------------------------------------------------------------------------
     6. Scroll Effects, Reveals, Counters, Modals, Drawer & Contact
     ------------------------------------------------------------------------ */
  let toastTimer;
  function showToast(text) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = text;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  }

  function setupScrollAndReveals() {
    const progress = document.getElementById('scroll-progress');
    const header = document.getElementById('site-header');
    const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
    const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

    function onScroll() {
      const top = window.scrollY || document.documentElement.scrollTop;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = (docH > 0 ? Math.min(100, (top / docH) * 100) : 0) + '%';
      if (header) header.classList.toggle('scrolled', top > 24);

      let active = '';
      sections.forEach((s) => { if (top >= s.offsetTop - 180) active = '#' + s.id; });
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === active));
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const reveals = document.querySelectorAll('.reveal');
    const counters = document.querySelectorAll('.counter');
    if (!('IntersectionObserver' in window)) {
      reveals.forEach((r) => r.classList.add('is-visible'));
      counters.forEach((c) => { c.textContent = c.dataset.target; });
      return;
    }

    const rObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach((r) => rObs.observe(r));

    const cObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseFloat(el.dataset.target || '0');
        const dec = parseInt(el.dataset.decimals || '0', 10);
        const start = performance.now();
        function step(now) {
          const p = Math.min(1, (now - start) / 1300);
          const v = target * (1 - Math.pow(1 - p, 3));
          el.textContent = dec > 0 ? v.toFixed(dec) : Math.round(v).toString();
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        obs.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach((c) => cObs.observe(c));
  }

  function setupModalsAndDrawer() {
    const modal = document.getElementById('product-modal');
    const kicker = document.getElementById('modal-kicker');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');
    const foot = document.getElementById('modal-foot');
    const mClose = document.getElementById('modal-close');

    function openModal(key) {
      const data = MODAL_DATA[key]?.[currentLang];
      if (!data || !modal) return;
      kicker.textContent = data.kicker;
      title.textContent = data.title;
      body.innerHTML = `
        <p class="modal-summary">${data.summary}</p>
        <div class="modal-specs-grid">${data.specs.map((s) => `<div class="ms-box"><span>${s.lbl}</span><strong>${s.val}</strong></div>`).join('')}</div>
        <h4 class="modal-list-title">${data.featuresTitle}</h4>
        <ul class="modal-features">${data.features.map((f) => `<li>${f}</li>`).join('')}</ul>
      `;
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(data.waText)}`;
      const demo = data.demoUrl ? `<a href="${data.demoUrl}" target="_blank" rel="noopener" class="btn btn-glass">${data.demoLabel}</a>` : '';
      foot.innerHTML = `${demo}<a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-primary">${data.waLabel}</a>`;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      mClose.focus();
    }

    function closeModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-open-modal]').forEach((b) => {
      b.addEventListener('click', () => openModal(b.dataset.openModal));
    });
    if (mClose) mClose.addEventListener('click', closeModal);
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const dClose = document.getElementById('drawer-close');
    function setDrawer(open) {
      if (!drawer || !backdrop || !toggle) return;
      drawer.hidden = !open;
      backdrop.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }
    if (toggle) toggle.addEventListener('click', () => setDrawer(true));
    if (dClose) dClose.addEventListener('click', () => setDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));
    document.querySelectorAll('.drawer-link').forEach((l) => l.addEventListener('click', () => setDrawer(false)));
  }

  function copyTextSafely(val) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(val).catch(() => legacyCopy(val));
    }
    return Promise.resolve(legacyCopy(val));
  }

  function legacyCopy(val) {
    try {
      const ta = document.createElement('textarea');
      ta.value = val;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch {}
  }

  function setupContact() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const val = btn.dataset.copy;
        await copyTextSafely(val);
        showToast(I18N[currentLang].copiedToast + ': ' + val);
      });
    });

    const form = document.getElementById('contact-form');
    const emailBtn = document.getElementById('form-email-btn');

    function buildMsg() {
      const name = document.getElementById('f-name')?.value.trim() || '-';
      const company = document.getElementById('f-company')?.value.trim() || '-';
      const phone = document.getElementById('f-phone')?.value.trim() || '-';
      const program = document.getElementById('f-program')?.value || '-';
      const msg = document.getElementById('f-msg')?.value.trim() || '-';
      return currentLang === 'en'
        ? `Hello TAMARA Team,\n\nInquiry / Demo Request:\n- Name: ${name}\n- Company: ${company}\n- Phone: ${phone}\n- System: ${program}\n- Notes: ${msg}`
        : `السلام عليكم شركة تمارا لإدارة التقنية والمشاريع،\n\nطلب عرض سعر / عرض تجريبي:\n• الاسم: ${name}\n• الشركة: ${company}\n• الجوال: ${phone}\n• البرنامج: ${program}\n• ملاحظات: ${msg}`;
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast(I18N[currentLang].formToast);
        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMsg())}`;
        const popup = window.open(waUrl, '_blank', 'noopener');
        if (!popup) window.location.href = waUrl;
      });
    }

    if (emailBtn) {
      emailBtn.addEventListener('click', () => {
        const subj = currentLang === 'en'
          ? 'Inquiry — TAMARA Enterprise Software'
          : 'طلب عرض سعر — شركة تمارا لإدارة التقنية والمشاريع';
        window.location.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(buildMsg())}`;
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(currentLang);
    document.getElementById('lang-switch')?.addEventListener('click', () => {
      applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
    });

    document.getElementById('sl-projects')?.addEventListener('input', updateRoiCalculator);
    document.getElementById('sl-orders')?.addEventListener('input', updateRoiCalculator);

    setupHeroCanvas();
    setup3DGestures();
    setupProgramFilter();
    setupScrollAndReveals();
    setupModalsAndDrawer();
    setupContact();
  });
})();
