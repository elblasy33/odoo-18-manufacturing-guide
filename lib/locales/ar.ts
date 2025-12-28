export const ar = {
  // Navigation
  "nav.intro": "مقدمة",
  "nav.masterData": "البيانات الأساسية",
  "nav.planning": "التخطيط (MPS/MTO)",
  "nav.pastePhase": "تصنيع المعجون",
  "nav.finalPhase": "المنتج النهائي",
  "nav.traceability": "التتبع (Traceability)",
  "nav.costing": "تحليل التكاليف",

  // App
  "app.title": "دليل تصنيع Odoo 18",
  "app.subtitle": "مرجع شامل لصناعة الدهانات",
  "app.switchLang": "Switch to English",

  // Hero
  "hero.badge": "متوافق مع Odoo 18 Manufacturing",
  "hero.title.mo": "أمر التصنيع",
  "hero.title.wo": "أمر التشغيل",
  "hero.desc": "رحلة تفاعلية داخل مصنع دهانات: من استلام المواد الخام، مرورًا بتصنيع المعجون (شبه منتج)، وصولاً إلى تعبئة المنتج النهائي.",
  "hero.subdesc_pre": "افهم كيف تدير",
  "hero.shop_floor": "تطبيق الورشة (Shop Floor)",
  "hero.subdesc_post": "بذكاء.",
  "hero.start_tour": "ابدأ الجولة",
  "hero.view_components": "استعراض المكونات",
  "hero.flow.raw": "خامات",
  "hero.flow.paste": "تصنيع معجون",
  "hero.flow.paint": "دهان نهائي",
  "hero.card.shop_floor": "تطبيق الورشة",
  "hero.card.shop_floor_desc": "متابعة فورية للعمليات من أرض المصنع",
  "hero.card.cost": "تتبع التكاليف",
  "hero.card.cost_desc": "حساب دقيق للمواد + ساعات العمل",

  // Hero - Process Manufacturing Section
  "hero.process.title": "لماذا صناعة الدهانات مختلفة؟",
  "hero.process.desc1": "تتميز صناعة الدهانات بكونها Process Manufacturing وليست Discrete. التحدي الأكبر يكمن في التعامل مع التركيبات (Formulas) المتغيرة، والفاقد الطبيعي (Yield Loss)، والمنتجات الوسيطة (Intermediates) التي يجب تخزينها ومراقبة جودتها بدقة.",
  "hero.process.desc2": "في هذا المرجع، سنقوم ببناء دورة تصنيع كاملة على Odoo 18، تبدأ من 'كيس الصبغة' وتنتهي بـ 'جالون الدهان المغلف'، مع التركيز على الفصل الحاسم بين أمر التصنيع (MO) كوعاء مالي وإداري، وبين أمر التشغيل (WO) كأداة تنفيذية.",

  // Disclaimer for examples
  "hero.disclaimer": "⚠️ تنويه هام",
  "hero.disclaimer.desc": "جميع الأرقام والقيم والأمثلة المذكورة في هذا الدليل هي للتوضيح والشرح فقط، ولا تعبر بالضرورة عن قيم حقيقية أو معايير صناعية فعلية.",

  // Intro
  "intro.title": "مقدمة: لماذا صناعة الدهانات مختلفة؟",
  "intro.desc1": "تتميز صناعة الدهانات بكونها Process Manufacturing وليست Discrete. التحدي الأكبر يكمن في التعامل مع التركيبات (Formulas) المتغيرة، والفاقد الطبيعي (Yield Loss)، والمنتجات الوسيطة (Intermediates) التي يجب تخزينها ومراقبة جودتها بدقة قبل الانتقال للمرحلة التالية.",
  "intro.desc2": "في هذا المرجع، سنقوم ببناء دورة تصنيع كاملة على Odoo 18، تبدأ من 'كيس الصبغة' وتنتهي بـ 'جالون الدهان المغلف'، مع التركيز على الفصل الحاسم بين أمر التصنيع (MO) كوعاء مالي وإداري، وبين أمر التشغيل (WO) كأداة تنفيذية في يد العامل.",

  // Master Data
  "master.title": "البيانات الأساسية (Master Data)",
  "master.products.title": "1. هيكلة المنتجات (Products)",
  "master.products.desc": "في مصانع الدهانات، لا نتعامل فقط مع 'مواد خام' و 'منتج نهائي'. هناك طبقة حرجة في المنتصف تسمى المنتجات الوسيطة (Semi-Finished Goods)، مثل المعجون (Paste) أو العجينة الأساسية.",
  "master.raw": "Raw Materials (خامات)",
  "master.semi": "Semi-Finished (معجون)",
  "master.final": "Finished Product (دهان)",
  "master.uom.title": "2. وحدات القياس المزدوجة (UoM)",
  "master.uom.desc": "أحد أكبر التحديات هو شراء الخامات بـ الكيلوجرام (Kg) أو الطن، واستخدامها في الإنتاج، ثم بيع المنتج النهائي بـ الجالون (Gallon) أو اللتر.",
  "master.uom.tip": "نصيحة Odoo 18: تأكد من تفعيل 'Units of Measure' في الإعدادات. للخامات السائلة (مثل المذيبات)، قد تحتاج لاستخدام Kg كوحدة تخزين رئيسية لتفادي مشاكل الكثافة وتغير الحجم بالحرارة، بينما الجالون وحدة بيع فقط.",
  "master.bom.title": "3. قوائم المواد (BOMs) والمسارات",
  "master.bom.desc": "يجب فصل BOM المعجون عن BOM المنتج النهائي. لماذا؟ لكي نستطيع تتبع تكلفة كل مرحلة بدقة، ومعرفة الفاقد في الطحن قبل الوصول للتعبئة.",

  // Planning
  "planning.title": "التخطيط (Planning)",
  "planning.mps.title": "جدولة الإنتاج الرئيسية (MPS)",
  "planning.mps.subtitle": "التنبؤ والجدولة طويلة الأمد (Make to Stock)",
  "planning.mps.desc": "يستخدم MPS للتخطيط للمنتجات التي عليها طلب مستمر (مثل الدهان الأبيض). بدلاً من انتظار طلبات البيع، نقوم بجدولة الإنتاج بناءً على التوقعات (Forecast) للحفاظ على مخزون آمن.",
  "planning.mto.title": "MTO (Make to Order)",
  "planning.mto.desc": "يستخدم للمنتجات الخاصة أو الألوان المخصصة. لا يتم الإنتاج إلا عند تأكيد أمر بيع (Sales Order). النظام يربط الـ SO بالـ MO مباشرة.",
  "planning.routing.title": "Routing (Work Centers)",
  "planning.routing.desc": "تحديد مسار المنتج عبر مراكز العمل. في Odoo 18، يتم تعريف ذلك داخل الـ BOM في تبويب Operations.",

  // Paste Phase
  "paste.title": "تصنيع المعجون (The Paste Phase)",
  "paste.intro": "هذه هي المرحلة الأكثر كثافة وتكلفة في المصنع. هنا يتم تحويل البودرة (صبغات) وسائل (راتنج) إلى معجون مركز عالي اللزوجة. الهدف هنا ليس المنتج النهائي، بل Intermediate Product سيتم استخدامه لاحقًا.",
  "paste.note.title": "تنويه هام",
  "paste.note.desc": "اخترنا هذه المرحلة كمثال توضيحي نظرًا لأهميتها في دورة التصنيع. قد يتم تعديل التفاصيل أو إعادة هيكلتها بعد زيارات تشغيلية أعمق ومناقشات مشتركة مع المصنع.",
  "paste.step1.title": "إنشاء أمر التصنيع (MO)",
  "paste.step1.desc": "يقوم مدير التخطيط بإنشاء MO لإنتاج '1000 كجم معجون أبيض'.",
  "paste.step2.title": "تنفيذ الورشة (Shop Floor App)",
  "paste.step2.desc": "يفتح الفني التابلت أمام 'الخلاط'. يظهر له WO الخاص به فقط.",
  "paste.step3.title": "إغلاق الأمر وإنتاج اللوت",
  "paste.step3.desc": "عند انتهاء الطحن، يضغط الفني 'Mark as Done'. يطلب النظام إنشاء Lot Number جديد للمعجون المنتج.",
  "paste.warning.title": "لماذا تفشل الشركات هنا؟",
  "paste.warning.desc": "كثير من المصانع تتجاهل إنشاء MO للمعجون، وتعتبره 'عملية داخلية'. النتيجة: 1. لا يعرفون كمية الهالك في الطحن. 2. لا يستطيعون تتبع أي دفعة صبغة سببت مشكلة في المنتج النهائي. 3. تكلفة المنتج النهائي تكون 'تقديرية' وليست حقيقية.",

  // Final Phase
  "final.title": "المنتج النهائي (The Final Paint)",
  "final.intro": "الآن لدينا 'معجون' في الخزانات. جاء طلب عميل لـ 500 جالون دهان. سنقوم بإنشاء MO جديد، ولكن هذه المرة BOM ستكون مختلفة. لن نسحب صبغات، بل سنسحب 'المعجون' الذي أنتجناه سابقًا.",
  "final.process.title": "عمليات المرحلة النهائية",
  "final.process.step1": "Let Down (التخفيف)",
  "final.process.step2": "Tinting (ضبط اللون)",
  "final.process.step3": "Packing (التعبئة)",
  "final.qc.title": "مراقبة الجودة (Quality Control)",
  "final.qc.desc": "في Odoo 18، الجودة ليست قسمًا منفصلاً، بل هي جزء من الـ Workflow.",

  // Traceability
  "trace.title": "التتبع (Traceability)",
  "trace.intro": "في صناعة الدهانات، التتبع (Traceability) ليس رفاهية بل ضرورة قانونية وتشغيلية. يجب أن تكون قادرًا على الإجابة عن سؤال: 'أي دفعة من المذيب استُخدمت في هذا الجالون المعيب؟' في ثوانٍ.",
  "trace.step1": "استلام خامات",
  "trace.step2": "استهلاك في MO",
  "trace.step3": "إنتاج نهائي",
  "trace.report.title": "تقرير التتبع (Upstream/Downstream)",
  "trace.report.desc": "يوفر Odoo 18 تقريرًا شجريًا تفاعليًا. يمكنك البدء من رقم تشغيلة المنتج النهائي والرجوع للخلف (Upstream) لمعرفة كل المكونات، أو العكس (Downstream) لمعرفة أين ذهبت خامة معينة.",
  "trace.recall.title": "سيناريو سحب المنتج (Recall)",

  // Costing
  "costing.title": "تحليل التكاليف (Cost Analysis)",
  "costing.equation.title": "معادلة التكلفة في Odoo 18",
  "costing.material": "تكلفة المواد (BOM Cost)",
  "costing.material.desc": "تُحسب بناءً على طريقة تقييم المخزون (AVCO / FIFO). تسحب التكلفة الفعلية للوت المعجون المستخدم.",
  "costing.operations": "تكلفة التشغيل (Operations Cost)",
  "costing.operations.desc": "(زمن العمل الفعلي المسجل في WO) × (تكلفة الساعة لمركز العمل). تشمل: كهرباء، عمالة، إهلاك.",
  "costing.overhead": "التكاليف غير المباشرة (Overheads)",
  "costing.overhead.desc": "يمكن إضافتها كنسبة مئوية أو قيمة ثابتة في Analytic Accounting.",
  "costing.variance": "تقرير تحليل التباين (Variance Analysis)",
  "costing.target": "التكلفة المستهدفة (Standard)",
  "costing.real": "التكلفة الفعلية (Actual)",
  "costing.reason": "السبب:",
  "costing.reason.desc": "استغرق الطحن 45 دقيقة إضافية بسبب عطل مفاجئ، مما رفع تكلفة مركز العمل. Odoo يسجل هذا الفرق تلقائيًا في حسابات الفروقات.",
  "costing.dist.title": "توزيع التكلفة",
  "costing.dist.desc": "رؤية واضحة لنسبة الخامات vs التشغيل في كل منتج.",
  "costing.margin.title": "هامش الربح الفعلي",
  "costing.margin.desc": "مقارنة سعر البيع بالتكلفة الفعلية للدُفعة المباعة.",
  "costing.val.title": "تقييم المخزون",
  "costing.val.desc": "تحديث قيمة المخزون لحظيًا بناءً على مدخلات الإنتاج.",

  // Quality & Lab
  "nav.quality": "الجودة والمعمل (Quality & Lab)",
  "quality.title": "إدارة الجودة والمعمل (Quality & Lab)",
  "quality.intro": "الجودة في صناعة الدهانات مش مجرد ورقة بنمضاها في الآخر عشان الشحنة تخرج. دي عملية مستمرة (Continuous Process) وقرار لحظي ممكن يوقف مصنع بحاله. المعمل هنا هو 'صاحب الكلمة العليا'، والـ Odoo 18 هو الأداة اللي بتنفذ قراراته.",

  "quality.lifecycle.title": "دورة حياة الجودة (Quality Lifecycle)",
  "quality.lifecycle.iqc": "استلام الخامات (IQC)",
  "quality.lifecycle.iqc.desc": "قبل ما المذيب يدخل التنك، المعمل لازم يحلل عينة (Purity, Water Content).",
  "quality.lifecycle.ipqc": "أثناء التصنيع (IPQC)",
  "quality.lifecycle.ipqc.desc": "الخلاطة مش هتقف، بس المعمل بياخد عينة 'طحن' (Grind Gauge) عشان يقرر نكمل ولا لأ.",
  "quality.lifecycle.fqc": "المنتج النهائي (FQC)",
  "quality.lifecycle.fqc.desc": "الجالون اتعبى؟ لازم نتأكد من اللزوجة (Viscosity) واللون (Color) قبل ما يروح المخزن.",

  "quality.lab_authority.title": "سلطة المعمل في Odoo 18",
  "quality.lab_authority.prod_flow": "مسار الإنتاج",
  "quality.lab_authority.lab_gate": "بوابة المعمل",
  "quality.lab_authority.decision_pass": "موافق (Pass)",
  "quality.lab_authority.decision_fail": "مرفوض (Fail)",
  "quality.lab_authority.decision_rework": "إعادة تشغيل (Rework)",

  "quality.wo_flow.title": "الجودة داخل أمر التشغيل (WO)",
  "quality.wo_flow.step1": "العامل يطلب فحص",
  "quality.wo_flow.step2": "المعمل يسجل النتيجة",
  "quality.wo_flow.step3": "النظام يقرر المسار",

  "quality.metrics.title": "مؤشرات المعمل (Lab Metrics)",
  "quality.metrics.viscosity": "اللزوجة (Viscosity)",
  "quality.metrics.grind": "النعومة (Grind)",
  "quality.metrics.density": "الكثافة (Density)",

  "quality.examples.title": "سيناريوهات حقيقية (Real Cases)",
  "quality.examples.case1.title": "فشل الطحن (Grinding Fail)",
  "quality.examples.case1.desc": "العينة طلعت 40 ميكرون (المطلوب < 25). المعمل رفض، والقرار: 'شغل الطاحونة ساعة كمان'.",
  "quality.examples.case2.title": "تعديل اللزوجة (Viscosity Adj)",
  "quality.examples.case2.desc": "المنتج خفيف جداً. المعمل طلب إضافة 'مغلظ' (Thickener) وتم تعديل الـ BOM.",

  // ========== NEW ENRICHED CONTENT ==========

  // Master Data - Enhanced (BOM Types)
  "master.bom_types.title": "4. أنواع قوائم المواد (BOM Types)",
  "master.bom_types.desc": "في Odoo 18، هناك ثلاثة أنواع رئيسية من BOMs:",
  "master.bom_types.manufacture": "Manufacture this product",
  "master.bom_types.manufacture.desc": "الخيار الافتراضي للتصنيع الداخلي",
  "master.bom_types.kit": "Kit (مجموعة)",
  "master.bom_types.kit.desc": "مجموعة مكونات تُباع كوحدة واحدة بدون تصنيع",
  "master.bom_types.subcontracting": "Subcontracting (تصنيع خارجي)",
  "master.bom_types.subcontracting.desc": "عندما يقوم مورد خارجي بالتصنيع نيابة عنك",

  // Master Data - Work Centers
  "master.wc.title": "5. مراكز العمل (Work Centers)",
  "master.wc.desc": "مركز العمل هو موقع فعلي أو منطقي (ماكينة، خط تجميع، فريق) يتم فيه تنفيذ مهام إنتاجية محددة.",
  "master.wc.cost": "تكلفة الساعة",
  "master.wc.cost.desc": "تشمل الكهرباء، العمالة، الإهلاك",
  "master.wc.capacity": "السعة والكفاءة",
  "master.wc.capacity.desc": "تحدد عدد العمليات المتزامنة ونسبة الإنتاجية",
  "master.wc.setup": "وقت الإعداد والتنظيف",
  "master.wc.setup.desc": "Setup Time يُحسب في بداية كل عملية، Cleanup في النهاية",
  "master.wc.alternative": "مراكز بديلة",
  "master.wc.alternative.desc": "تفعيل مركز بديل إذا كان الأساسي مشغولاً",

  // Master Data - Multi-level BOM
  "master.multilevel.title": "6. قوائم المواد متعددة المستويات",
  "master.multilevel.desc": "في صناعة الدهانات، المعجون له BOM خاص، والدهان النهائي يستهلك المعجون كمكون. هذا يسمى Multi-level BOM.",
  "master.multilevel.level1": "المستوى 1: BOM المعجون",
  "master.multilevel.level1.desc": "صبغة + راتنج + مذيب → معجون",
  "master.multilevel.level2": "المستوى 2: BOM الدهان",
  "master.multilevel.level2.desc": "معجون + إضافات + مخفف → دهان نهائي",

  // Planning - MPS Enhanced
  "planning.mps.dynamic": "الفترات الديناميكية (Dynamic Periodicity)",
  "planning.mps.dynamic.desc": "في Odoo 18، يمكنك تعديل الفترة الزمنية بسهولة: يومي، أسبوعي، شهري، أو سنوي. هذا يجعل التخطيط أكثر مرونة ودقة.",
  "planning.mps.replenish.title": "خيارات التجديد (Replenishment Options)",
  "planning.mps.replenish.auto": "تلقائي - يُفعّل عند الحاجة",
  "planning.mps.replenish.manual": "يدوي - يتطلب إجراء المستخدم",
  "planning.mps.replenish.monitor": "مراقبة فقط - بدون توليد أوامر",
  "planning.mps.path": "Manufacturing > Planning > Master Production Schedule",
  "planning.mps.tip": "نصيحة: MPS أداة تخطيط يدوية. لا تستخدمها مع قواعد إعادة الطلب التلقائية (Reordering Rules) في نفس الوقت لتجنب التعارض.",

  // Planning - MTO Enhanced
  "planning.mto.hybrid": "النهج الهجين (MTO/MTS Hybrid)",
  "planning.mto.hybrid.desc": "ميزة جديدة في Odoo 18: إذا كان المخزون متوفراً، يتم استخدامه. إذا لم يكن كافياً، يتم تفعيل مسار MTO للكمية الناقصة فقط.",
  "planning.mto.config": "الإعداد: تفعيل Multi-Step Routes في Inventory > Settings",
  "planning.mto.link": "ربط المشروع: يمكن ربط MO بمشروع محدد في Odoo 18",

  // Planning - Work Order Dependencies
  "planning.wo_deps.title": "تبعيات أوامر التشغيل (Work Order Dependencies)",
  "planning.wo_deps.desc": "في Odoo 18، يمكنك تحديد تسلسل العمليات بحيث لا تبدأ عملية قبل انتهاء سابقتها.",
  "planning.wo_deps.example": "مثال: الطحن → الفحص → الخلط → التعبئة",
  "planning.wo_deps.config": "الإعداد داخل BOM > Operations > Blocked By",

  // Shop Floor App - Detailed
  "shopfloor.title": "تطبيق Shop Floor",
  "shopfloor.desc": "واجهة مرئية وتفاعلية لمعالجة أوامر التصنيع والتشغيل، مصممة للاستخدام على الأرض المصنعية.",
  "shopfloor.views.title": "واجهات العرض الثلاث",
  "shopfloor.views.all": "All Page - عرض جميع أوامر التصنيع",
  "shopfloor.views.workcenter": "Work Center Pages - أوامر كل مركز عمل",
  "shopfloor.views.my": "My Page - أوامري الشخصية فقط",
  "shopfloor.operator.title": "لوحة المشغّل (Operator Panel)",
  "shopfloor.operator.desc": "تسجيل الدخول، عرض المشغلين النشطين، وتتبع الوقت لكل مهمة",
  "shopfloor.actions.title": "الإجراءات المتاحة",
  "shopfloor.actions.start": "Start - بدء العملية",
  "shopfloor.actions.pause": "Pause - إيقاف مؤقت",
  "shopfloor.actions.complete": "Mark as Done - إكمال",
  "shopfloor.timer": "مؤقت الوقت التلقائي",
  "shopfloor.timer.desc": "يحسب تكلفة العمالة المباشرة + إهلاك الماكينة تلقائياً",

  // Quality - Control Points Types
  "quality.cp.title": "أنواع نقاط التحكم (Control Point Types)",
  "quality.cp.instructions": "Instructions - تعليمات خطوة بخطوة للعامل",
  "quality.cp.passfail": "Pass/Fail - فحص بسيط: نجاح أو فشل",
  "quality.cp.measure": "Measure - قياس قيمة مع نطاق مقبول (Min/Max)",
  "quality.cp.picture": "مقارنة اللون (Color Matching) - الفحص البصري المقارن بالكتالوج المعتمد",
  "quality.cp.config.title": "إعداد نقطة تحكم",
  "quality.cp.config.product": "تحديد المنتج أو الفئة",
  "quality.cp.config.operation": "نوع العملية (تصنيع، استلام، شحن)",
  "quality.cp.config.frequency": "التكرار: كل مرة / دوري / عشوائي / عند الطلب",
  "quality.cp.config.team": "الفريق والمسؤول",
  "quality.worksheets.title": "قوالب الفحص (Quality Worksheets)",
  "quality.worksheets.desc": "نماذج قابلة للتخصيص تشمل: أسئلة اختيارات، حقول نص، توقيع إلكتروني، ورفع ملفات.",
  "quality.path": "Quality > Quality Control > Control Points",

  // Costing - Methods Comparison
  "costing.methods.title": "طرق تقييم المخزون",
  "costing.methods.fifo": "FIFO (الأول دخولاً، الأول خروجاً)",
  "costing.methods.fifo.desc": "مناسب للمواد ذات تاريخ الصلاحية المحدود. التكلفة تُحسب من أقدم دفعة في المخزون.",
  "costing.methods.avco": "AVCO (متوسط التكلفة المرجح)",
  "costing.methods.avco.desc": "يُحدّث تلقائياً مع كل عملية شراء. يُنعّم تقلبات الأسعار.",
  "costing.methods.standard": "Standard Cost (التكلفة المعيارية)",
  "costing.methods.standard.desc": "تكلفة ثابتة يُحددها المستخدم يدوياً. مفيد للمقارنة مع الفعلي.",
  "costing.mfg.title": "تكاليف التصنيع في Odoo 18",
  "costing.mfg.components": "تكلفة المكونات - من BOM",
  "costing.mfg.operations": "تكلفة العمليات - من Work Centers",
  "costing.mfg.labor": "تكلفة العمالة - من Timesheets",
  "costing.expense_account": "حساب المصروفات (Expense Account)",
  "costing.expense_account.desc": "يُسجّل قيود يومية لتكاليف العمالة والتشغيل لكل مركز عمل",
  "costing.analysis.title": "تحليل الفرق بين المخطط والفعلي",
  "costing.analysis.desc": "Odoo 18 يوفر تقارير تفصيلية لمقارنة التكلفة المعيارية بالفعلية",

  // Traceability - Enhanced
  "trace.lot_vs_serial.title": "Lot Number vs Serial Number",
  "trace.lot_vs_serial.lot": "رقم الدفعة (Lot)",
  "trace.lot_vs_serial.lot.desc": "لتتبع مجموعات المنتجات المتطابقة. مناسب للسوائل والمواد السائبة.",
  "trace.lot_vs_serial.serial": "الرقم التسلسلي (Serial)",
  "trace.lot_vs_serial.serial.desc": "معرّف فريد لكل وحدة منفردة. مناسب للمعدات والقطع الثمينة.",
  "trace.valuation_by_lot.title": "تقييم حسب الدفعة (ميزة Odoo 18 الجديدة)",
  "trace.valuation_by_lot.desc": "يمكن تتبع وتعيين تقييم فردي لكل Lot/Serial، مفيد عند اختلاف أسعار الشراء.",
  "trace.intercompany.title": "التتبع بين الشركات",
  "trace.intercompany.desc": "Odoo 18 يدعم التتبع المستمر في بيئة متعددة الشركات.",
  "trace.barcode.title": "المسح الضوئي (Barcode Scanning)",
  "trace.barcode.desc": "مسح الباركود عند الاستلام والاستهلاك والشحن لضمان دقة البيانات.",
  "trace.path": "Inventory > Lots/Serial Numbers > Traceability",

  // MO vs WO Comparison
  "mo_vs_wo.title": "الفرق بين MO و WO",
  "mo_vs_wo.mo.title": "أمر التصنيع (MO)",
  "mo_vs_wo.mo.desc": "الوعاء المالي والإداري: يحدد المنتج، الكمية، BOM، التواريخ",
  "mo_vs_wo.wo.title": "أمر التشغيل (WO)",
  "mo_vs_wo.wo.desc": "أداة التنفيذ: يحدد العملية، مركز العمل، الوقت المتوقع",
  "mo_vs_wo.relation": "علاقة: MO واحد يمكن أن يحتوي على عدة WOs حسب الـ Routing",

  // ========== PROJECT CONTEXT ==========
  "nav.projectContext": "سياق الدراسة",
  "context.title": "سياق الدراسة والشراكة الصناعية",
  "context.subtitle": "توثيق منهجية العمل والتعاون بين الجهة المنفذة والمصنع الشريك",

  "context.partners.title": "أطراف التعاون",
  "context.partners.executor": "الجهة المنفذة",
  "context.partners.executor_desc": "مصمم أنظمة ERP والتصنيع. مسؤول عن: التحليل الصناعي، دراسة دورة التصنيع، نمذجة Odoo 18، واقتراح تحسين العمليات.",
  "context.partners.factory": "المصنع الشريك",
  "context.partners.factory_desc": "مصنّع دهانات وطلاءات. قدّم بيئة إنتاج حقيقية، وشارك في الدراسة الميدانية والتحقق من صحة النتائج.",

  "context.outcome.title": "أهمية هذه الدراسة",
  "context.outcome.desc": "بعد الاستقرار على المسار النهائي لدورة التصنيع، ستوفر هذه الدراسة البيانات الأساسية المطلوبة لبدء العمل الفعلي. تشمل هذه البيانات: قوائم المواد (BOMs)، مراكز العمل (Work Centers)، المسارات التشغيلية (Routing)، ونقاط الجودة (Quality Control Points).",

  "context.nature.title": "طبيعة الدراسة",
  "context.nature.point1": "تمت هذه الدراسة بعد زيارات ميدانية فعلية للمصنع",
  "context.nature.point2": "استندت إلى عمليات تصنيع حقيقية وملموسة",
  "context.nature.point3": "ركزت حصرياً على دورة التصنيع فقط",
  "context.nature.point4": "تم استبعاد الأقسام الأخرى عمداً لأنها لا تمثل نقطة خلاف أو مخاطرة",

  "context.scope.title": "نطاق العمل وحدوده",
  "context.scope.point1": "مسار التصنيع المعروض ليس نهائياً",
  "context.scope.point2": "يمثل رؤية مقترحة ومُحسّنة قابلة للتعديل",
  "context.scope.point3": "قد يتم تعديل المسار بعد زيارات تشغيلية أعمق ومناقشات مشتركة",

  "context.disclaimer.title": "إخلاء مسؤولية",
  "context.disclaimer.text": "جميع الأرقام والقيم والسيناريوهات المذكورة في هذا الدليل هي لأغراض توضيحية وتعليمية فقط. لا تعبر بالضرورة عن بيانات فعلية أو معايير صناعية محددة."
};
