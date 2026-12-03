/**
 * Menna Reda — Personal UI/UX Designer Portfolio Scripts
 * Vanilla JavaScript: Bilingual EN/AR (RTL), Scroll Spy, Reveal Observer,
 * Interactive Skills Bento Filter, 3D Card Tilt, Placeholder Image Guard,
 * and Frontend Contact Form Validation.
 */

(() => {
  "use strict";

  const TRANSLATIONS = {
    en: {
      pageTitle: "Menna Reda | UI/UX Designer",
      skipToContent: "Skip to main content",
      brandName: "Menna Reda",
      navHome: "Home",
      navAbout: "About",
      navEducation: "Education",
      navExperience: "Experience",
      navSkills: "Skills",
      navProjects: "Projects",
      navCertifications: "Certifications",
      navFeedback: "Feedback",
      navServices: "Services",
      navPlanning: "Planning",
      navContact: "Get Connected",
      letsTalk: "Let's Talk",
      heroBadge: "UI/UX Designer",
      heroGreeting: "Hi, I'm Menna Reda",
      heroHeadline: "UI/UX Designer | Creating Meaningful Digital Experiences",
      heroIntro:
        "I design meaningful digital experiences by combining creativity, user-centered thinking, and functional design.",
      exploreWork: "Explore My Work",
      chipUserCentered: "User-Centered",
      chipCreativeUI: "Creative UI",
      photoPlaceholderTitle: "Personal Photo Placeholder",
      aboutEyebrow: "Get To Know Me",
      aboutTitle: "About Me",
      aboutIntro:
        "I'm a UI/UX Designer passionate about creating intuitive, accessible, and visually appealing digital experiences. I enjoy transforming ideas into user-friendly solutions through research, thoughtful design, and continuous improvement.",
      aboutTag1: "Empathy-Driven Design",
      aboutTag2: "Accessible Interfaces",
      aboutTag3: "Thoughtful Craft",
      aboutInterestsTitle: "Design Interests",
      aboutInterestsText:
        "Crafting serene, intuitive mobile and web interfaces where soft visual aesthetics elevate clarity, accessibility, and emotional connection.",
      aboutApproachTitle: "Problem-Solving Approach",
      aboutApproachText:
        "I start by listening and researching user needs, mapping clear flows, structuring information thoughtfully, and refining every detail through iteration.",
      eduEyebrow: "Academic Background",
      eduTitle: "Education",
      eduTag1: "Higher Education",
      eduItem1: "MIS Higher Institute for Commerce & Computers",
      eduTag2: "Design Study",
      eduItem2: "Creativa – UI/UX Design",
      expEyebrow: "Learning & Practice",
      expTitle: "Experience & Training",
      expTag: "Training & Learning Experience",
      expItem1: "NTI – UI/UX Training",
      expDesc1:
        "Intensive hands-on UI/UX design training focused on user research, usability principles, wireframing, and crafting polished interfaces.",
      expItem2: "Creativa – UI/UX Training",
      expDesc2:
        "Practical learning experience exploring human-centered design thinking, interactive prototyping, and collaborative design workflows.",
      skillsEyebrow: "Capabilities & Craft",
      skillsTitle: "Skills",
      skillsSubtitle:
        "A balanced blend of user-centered research, visual design craft, collaborative tools, and front-end foundations.",
      filterAll: "All",
      skillCatUX: "UX & Research",
      skillUXCaption: "Understanding people before pixels",
      skillUserResearch: "User Research",
      skillUserPersonas: "User Personas",
      skillJourneyMapping: "User Journey Mapping",
      skillInfoArch: "Information Architecture",
      skillUserFlow: "User Flow",
      skillUXWriting: "UX Writing",
      skillCatUI: "UI & Design",
      skillUICaption: "Shaping clear, cohesive interfaces",
      skillWireframing: "Wireframing",
      skillPrototyping: "Prototyping",
      skillUIDesign: "UI Design",
      skillDesignSystems: "Design Systems",
      skillCatTools: "Tools",
      skillToolsCaption: "Daily creative workspace",
      skillFigma: "Figma",
      skillFigJam: "FigJam",
      skillCanva: "Canva",
      skillCatTech: "Technical Skills",
      skillTechCaption: "Bridging design and implementation",
      skillHTML: "HTML",
      skillCSS: "CSS",
      skillJS: "JavaScript",
      skillResponsive: "Responsive Design",
      skillFrontEnd: "Basic Front-End",
      projectsEyebrow: "Selected Work",
      projectsTitle: "Projects",
      projectsSubtitle:
        "Explore my UI/UX case studies on Behance, crafted with attention to user flow, clarity, and delightful visual detail.",
      projectCoverPlaceholder: "Project Cover Placeholder",
      proj1Category: "UI/UX Design",
      proj1Title: "Food Delivery",
      proj1Desc:
        "A food delivery app design focused on creating a smooth and convenient food ordering experience.",
      proj2Category: "UI/UX Case Study",
      proj2Title: "Donutella",
      proj2Desc:
        "A creative UI/UX case study for Donutella, presenting an engaging and visually appealing digital experience.",
      viewCaseStudy: "View Case Study",
      certEyebrow: "Credentials",
      certTitle: "Certifications",
      certLabel: "Training Certificate",
      certItem: "NTI Summer Training",
      certPlaceholderTitle: "Optional Certificate Placeholder",
      feedbackEyebrow: "Kind Words",
      feedbackTitle: "Feedback",
      feedbackSubtitle:
        "Client and collaborator feedback will be showcased here once real testimonials are added.",
      feedbackPlaceholderBadge: "Editable Testimonial Placeholder",
      feedbackPlaceholderText1:
        "[Placeholder for future client or mentor feedback — replace this block with a genuine testimonial when available.]",
      feedbackPlaceholderText2:
        "[Placeholder for future client or collaborator feedback — keep or duplicate this card when adding real reviews.]",
      feedbackAuthorPlaceholder: "Client / Collaborator Name",
      feedbackRolePlaceholder: "Role or Project Context",
      servicesEyebrow: "What I Offer",
      servicesTitle: "Services",
      servicesSubtitle:
        "Thoughtful UI/UX solutions tailored to make digital products intuitive, consistent, and engaging.",
      srv1Title: "Mobile App UI/UX Design",
      srv1Desc:
        "Designing intuitive iOS and Android app experiences focused on clarity, comfort, and seamless user journeys.",
      srv2Title: "Website UI/UX Design",
      srv2Desc:
        "Creating engaging, structured websites that communicate your brand clearly and guide visitors effortlessly.",
      srv3Title: "Landing Page Design",
      srv3Desc:
        "Crafting focused, visually compelling landing pages with clear hierarchy and purposeful calls to action.",
      srv4Title: "Wireframing & Prototyping",
      srv4Desc:
        "Mapping screen structures early and building interactive prototypes to validate flows before development.",
      srv5Title: "UX Research & User Flow",
      srv5Desc:
        "Studying user needs, organizing information architecture, and charting logical flows that eliminate friction.",
      srv6Title: "Website Redesign",
      srv6Desc:
        "Refreshing existing websites with cleaner aesthetics, improved usability, and modern visual alignment.",
      srv7Title: "Responsive UI Design",
      srv7Desc:
        "Ensuring every layout adapts gracefully across desktop, tablet, and mobile screens with consistent polish.",
      srv8Title: "Design Systems",
      srv8Desc:
        "Building reusable component libraries, typography scales, and color tokens for cohesive product growth.",
      planEyebrow: "Workflow",
      planTitle: "My Planning & Design Process",
      planSubtitle:
        "A structured seven-step journey from initial discovery to seamless developer handoff.",
      step1Title: "Discover",
      step1Desc: "Understand the project and client requirements.",
      step2Title: "Research",
      step2Desc: "Study users, competitors, and project needs.",
      step3Title: "Structure",
      step3Desc: "Organize content, Information Architecture, and User Flow.",
      step4Title: "Wireframing",
      step4Desc: "Create the initial screen structure.",
      step5Title: "UI Design",
      step5Desc: "Design polished interfaces and visual systems.",
      step6Title: "Prototyping",
      step6Desc: "Connect screens and add interactions.",
      step7Title: "Handoff",
      step7Desc: "Prepare and deliver the design to developers.",
      contactEyebrow: "Let's Collaborate",
      contactTitle: "Get Connected",
      contactSubtitle:
        "Have a project idea, collaboration opportunity, or just want to say hello? I'd love to hear from you.",
      contactPanelTitle: "Reach Out Directly",
      contactPanelText:
        "Update these placeholders with your personal email and profile links whenever you're ready to publish.",
      labelEmail: "Email",
      placeholderEmail: "mennareda518@example.com",
      labelLinkedIn: "LinkedIn",
      placeholderLinkedIn: "LinkedIn Profile URL (Placeholder)",
      labelBehance: "Behance",
      placeholderBehance: "Behance Profile URL (Placeholder)",
      labelWhatsApp: "WhatsApp",
      placeholderWhatsApp: "WhatsApp Link (Placeholder)",
      formName: "Name",
      formNamePlaceholder: "Your full name",
      formEmail: "Email",
      formEmailPlaceholder: "mennareda518@example.com",
      formSubject: "Subject",
      formSubjectPlaceholder: "Project inquiry or collaboration",
      formMessage: "Message",
      formMessagePlaceholder: "Tell me a little about your project or idea...",
      sendMessage: "Send Message",
      footerRole: "UI/UX Designer",
      footerTagline:
        "Creating meaningful, intuitive, and human-centered digital experiences.",
      footerQuickLinks: "Quick Links",
      footerConnect: "Connect",
      backToTop: "Back to Top",
      copyright: "© 2026 Menna Reda. All rights reserved.",
      errName: "Please enter your name.",
      errEmailRequired: "Please enter your email address.",
      errEmailInvalid: "Please enter a valid email address.",
      errSubject: "Please enter a subject.",
      errMessage: "Please write a brief message (at least 10 characters).",
      formErrorSummary: "Please review the highlighted fields before continuing.",
      formValidatedNotice:
        "Your message details have been validated! Since this portfolio is a static website without a backend mail server, please send your inquiry directly via the email or social links listed alongside this form."
    },
    ar: {
      pageTitle: "منة رضا | مصممة واجهات وتجربة المستخدم",
      skipToContent: "انتقل إلى المحتوى الرئيسي",
      brandName: "منة رضا",
      navHome: "الرئيسية",
      navAbout: "نبذة عني",
      navEducation: "التعليم",
      navExperience: "الخبرات والتدريب",
      navSkills: "المهارات",
      navProjects: "المشاريع",
      navCertifications: "الشهادات",
      navFeedback: "آراء العملاء",
      navServices: "الخدمات",
      navPlanning: "منهجية العمل",
      navContact: "تواصل معي",
      letsTalk: "لنتحدث",
      heroBadge: "مصممة UI/UX",
      heroGreeting: "مرحباً، أنا منة رضا",
      heroHeadline: "مصممة واجهات وتجربة المستخدم | أبتكر تجارب رقمية هادفة",
      heroIntro:
        "أصمم تجارب رقمية هادفة تجمع بين الإبداع، والتفكير المتمحور حول المستخدم، والتصميم العملي المتقن.",
      exploreWork: "استكشف أعمالي",
      chipUserCentered: "متمحور حول المستخدم",
      chipCreativeUI: "واجهات إبداعية",
      photoPlaceholderTitle: "مكان مخصص للصورة الشخصية",
      aboutEyebrow: "تعرّف عليّ",
      aboutTitle: "نبذة عني",
      aboutIntro:
        "أنا مصممة UI/UX شغوفة بابتكار تجارب رقمية بديهية وسهلة الوصول وجذابة بصرياً. أستمتع بتحويل الأفكار إلى حلول سهلة الاستخدام من خلال البحث، والتصميم المدروس، والتطوير المستمر.",
      aboutTag1: "تصميم قائم على التعاطف",
      aboutTag2: "واجهات سهلة الوصول",
      aboutTag3: "اهتمام دقيق بالتفاصيل",
      aboutInterestsTitle: "اهتماماتي التصميمية",
      aboutInterestsText:
        "ابتكار واجهات هادئة وسلسة لتطبيقات الجوال والويب حيث ترتقي الجماليات الناعمة بالوضوح وسهولة الاستخدام والتواصل البصري.",
      aboutApproachTitle: "أسلوبي في حل المشكلات",
      aboutApproachText:
        "أبدأ بالاستماع وفهم احتياجات المستخدمين، ثم رسم تدفقات واضحة وتنظيم المعلومات بعناية، وصقل كل تفصيل عبر التجربة والتحسين.",
      eduEyebrow: "المسيرة الأكاديمية",
      eduTitle: "التعليم",
      eduTag1: "التعليم العالي",
      eduItem1: "معهد MIS العالي للتجارة والحاسبات",
      eduTag2: "دراسة التصميم",
      eduItem2: "كريتيفا – تصميم واجهات وتجربة المستخدم (Creativa – UI/UX Design)",
      expEyebrow: "التعلم والممارسة",
      expTitle: "الخبرات والتدريب",
      expTag: "تدريب وتجربة تعليمية",
      expItem1: "تدريب NTI في تصميم UI/UX",
      expDesc1:
        "تدريب عملي مكثف في تصميم واجهات وتجربة المستخدم يركز على أبحاث المستخدمين، ومبادئ سهولة الاستخدام، والتخطيط الهيكلي، وتصميم الواجهات.",
      expItem2: "تدريب كريتيفا في تصميم UI/UX",
      expDesc2:
        "تجربة تعليمية تطبيقية لاستكشاف التفكير التصميمي المتمحور حول الإنسان، وبناء النماذج الأولية التفاعلية، والعمل الجماعي في التصميم.",
      skillsEyebrow: "القدرات والأدوات",
      skillsTitle: "المهارات",
      skillsSubtitle:
        "مزيج متوازن من أبحاث تجربة المستخدم، وتصميم الواجهات، وأدوات التصميم التعاونية، وأساسيات الواجهات الأمامية.",
      filterAll: "الكل",
      skillCatUX: "تجربة المستخدم والبحث",
      skillUXCaption: "فهم المستخدم قبل تصميم الشاشات",
      skillUserResearch: "أبحاث المستخدمين (User Research)",
      skillUserPersonas: "شخصيات المستخدمين (User Personas)",
      skillJourneyMapping: "خريطة رحلة المستخدم",
      skillInfoArch: "هندسة المعلومات",
      skillUserFlow: "تدفق المستخدم (User Flow)",
      skillUXWriting: "كتابة تجربة المستخدم (UX Writing)",
      skillCatUI: "تصميم الواجهات",
      skillUICaption: "بناء واجهات واضحة ومتناسقة",
      skillWireframing: "التخطيط الهيكلي (Wireframing)",
      skillPrototyping: "النماذج التفاعلية (Prototyping)",
      skillUIDesign: "تصميم واجهات المستخدم (UI Design)",
      skillDesignSystems: "أنظمة التصميم (Design Systems)",
      skillCatTools: "الأدوات",
      skillToolsCaption: "بيئة العمل الإبداعية اليومية",
      skillFigma: "Figma",
      skillFigJam: "FigJam",
      skillCanva: "Canva",
      skillCatTech: "المهارات التقنية",
      skillTechCaption: "ربط التصميم بالتنفيذ البرمجي",
      skillHTML: "HTML",
      skillCSS: "CSS",
      skillJS: "JavaScript",
      skillResponsive: "التصميم المتجاوب",
      skillFrontEnd: "أساسيات تطوير الواجهات الأمامية",
      projectsEyebrow: "أعمال مختارة",
      projectsTitle: "المشاريع",
      projectsSubtitle:
        "استعرض دراسات الحالة الخاصة بي على Behance، المصممة بعناية لتدفق المستخدم والوضوح والجاذبية البصرية.",
      projectCoverPlaceholder: "مكان مخصص لغلاف المشروع",
      proj1Category: "تصميم UI/UX",
      proj1Title: "تطبيق توصيل الطعام (Food Delivery)",
      proj1Desc:
        "تصميم تطبيق توصيل طعام يركز على تقديم تجربة طلب سلسة ومريحة للمستخدمين.",
      proj2Category: "دراسة حالة UI/UX",
      proj2Title: "دونوتيلا (Donutella)",
      proj2Desc:
        "دراسة حالة إبداعية لتصميم تجربة وواجهات مستخدم لمشروع Donutella بأسلوب جذاب وممتع بصرياً.",
      viewCaseStudy: "عرض دراسة الحالة",
      certEyebrow: "الاعتمادات",
      certTitle: "الشهادات",
      certLabel: "شهادة تدريب",
      certItem: "التدريب الصيفي من NTI (NTI Summer Training)",
      certPlaceholderTitle: "مكان مخصص لصورة الشهادة (اختياري)",
      feedbackEyebrow: "كلمات طيبة",
      feedbackTitle: "آراء العملاء",
      feedbackSubtitle:
        "سيتم عرض آراء العملاء والمتعاونين هنا فور إضافة التقييمات الحقيقية.",
      feedbackPlaceholderBadge: "عنصر قابل للتعديل مستقبلاً",
      feedbackPlaceholderText1:
        "[مساحة مخصصة لرأي عميل أو مشرف مستقبلاً — استبدل هذا النص بتقييم حقيقي عند توفره.]",
      feedbackPlaceholderText2:
        "[مساحة مخصصة لرأي عميل أو متعاون مستقبلاً — يمكنك تعديل هذه البطاقة أو تكرارها عند إضافة الآراء.]",
      feedbackAuthorPlaceholder: "اسم العميل / المتعاون",
      feedbackRolePlaceholder: "المسمى الوظيفي أو اسم المشروع",
      servicesEyebrow: "ما أقدمه",
      servicesTitle: "الخدمات",
      servicesSubtitle:
        "حلول تصميم UI/UX مدروسة لجعل المنتجات الرقمية سهلة الاستخدام، متناسقة، وجذابة.",
      srv1Title: "تصميم UI/UX لتطبيقات الجوال",
      srv1Desc:
        "تصميم تجارب بديهية لتطبيقات iOS و Android تركز على الوضوح والراحة وسلاسة رحلة المستخدم.",
      srv2Title: "تصميم UI/UX للمواقع الإلكترونية",
      srv2Desc:
        "إنشاء مواقع منظمة وجذابة تعبّر عن هويتك بوضوح وتوجّه الزوار بكل سهولة.",
      srv3Title: "تصميم صفحات الهبوط (Landing Pages)",
      srv3Desc:
        "تصميم صفحات هبوط مركزة وجذابة بصرياً بتسلسل بصري واضح ودعوات واضحة لاتخاذ إجراء.",
      srv4Title: "التخطيط الهيكلي والنماذج التفاعلية",
      srv4Desc:
        "رسم هيكلة الشاشات مبكراً وبناء نماذج تفاعلية لاختبار التدفقات قبل مرحلة البرمجة.",
      srv5Title: "أبحاث UX وتدفق المستخدم",
      srv5Desc:
        "دراسة احتياجات المستخدمين وتنظيم هندسة المعلومات وبناء تدفقات منطقية خالية من التعقيد.",
      srv6Title: "إعادة تصميم المواقع",
      srv6Desc:
        "تحديث المواقع الحالية بجماليات أنظف وسهولة استخدام محسّنة وتنسيق بصري معاصر.",
      srv7Title: "تصميم واجهات متجاوبة",
      srv7Desc:
        "ضمان تكيّف كل تصميم بسلاسة على شاشات سطح المكتب والأجهزة اللوحية والهواتف بنفس الإتقان.",
      srv8Title: "أنظمة التصميم (Design Systems)",
      srv8Desc:
        "بناء مكتبات مكونات قابلة لإعادة الاستخدام وتدرجات خطوط وألوان لضمان اتساق المنتج.",
      planEyebrow: "سير العمل",
      planTitle: "منهجية التخطيط والتصميم",
      planSubtitle:
        "رحلة منظمة من سبع خطوات تبدأ بالاكتشاف وتنتهي بتسليم التصميم بسلاسة للمطورين.",
      step1Title: "Discover – الاكتشاف",
      step1Desc: "فهم المشروع ومتطلبات العميل وأهدافه.",
      step2Title: "Research – البحث",
      step2Desc: "دراسة المستخدمين والمنافسين واحتياجات المشروع.",
      step3Title: "Structure – الهيكلة",
      step3Desc: "تنظيم المحتوى وهندسة المعلومات وتدفق المستخدم.",
      step4Title: "Wireframing – التخطيط الهيكلي",
      step4Desc: "إنشاء البنية المبدئية للشاشات.",
      step5Title: "UI Design – تصميم الواجهات",
      step5Desc: "تصميم واجهات متقنة وأنظمة بصرية متناسقة.",
      step6Title: "Prototyping – النماذج التفاعلية",
      step6Desc: "ربط الشاشات وإضافة التفاعلات.",
      step7Title: "Handoff – التسليم",
      step7Desc: "تجهيز التصميم وتسليمه لفريق التطوير.",
      contactEyebrow: "لنتعاون معاً",
      contactTitle: "تواصل معي",
      contactSubtitle:
        "هل لديك فكرة مشروع أو فرصة تعاون أو ترغب في إلقاء التحية؟ يسعدني التواصل معك.",
      contactPanelTitle: "قنوات التواصل المباشر",
      contactPanelText:
        "حدّث هذه الروابط المخصصة ببريدك الإلكتروني وحساباتك الشخصية متى أصبحت جاهزاً للنشر.",
      labelEmail: "البريد الإلكتروني",
      placeholderEmail: "mennareda518@example.com (رابط مؤقت)",
      labelLinkedIn: "لينكدإن (LinkedIn)",
      placeholderLinkedIn: "رابط ملف LinkedIn (مؤقت)",
      labelBehance: "بيهانس (Behance)",
      placeholderBehance: "رابط ملف Behance (مؤقت)",
      labelWhatsApp: "واتساب (WhatsApp)",
      placeholderWhatsApp: "رابط WhatsApp (مؤقت)",
      formName: "الاسم",
      formNamePlaceholder: "الاسم الكامل",
      formEmail: "البريد الإلكتروني",
      formEmailPlaceholder: "mennareda518@example.com",
      formSubject: "الموضوع",
      formSubjectPlaceholder: "استفسار عن مشروع أو تعاون",
      formMessage: "الرسالة",
      formMessagePlaceholder: "أخبرني قليلاً عن مشروعك أو فكرتك...",
      sendMessage: "إرسال الرسالة",
      footerRole: "مصممة واجهات وتجربة المستخدم",
      footerTagline:
        "ابتكار تجارب رقمية هادفة وبديهية ومتمحورة حول الإنسان.",
      footerQuickLinks: "روابط سريعة",
      footerConnect: "تواصل",
      backToTop: "العودة للأعلى",
      copyright: "© 2026 منة رضا. جميع الحقوق محفوظة.",
      errName: "يرجى إدخال اسمك.",
      errEmailRequired: "يرجى إدخال بريدك الإلكتروني.",
      errEmailInvalid: "يرجى إدخال بريد إلكتروني صحيح.",
      errSubject: "يرجى إدخال موضوع الرسالة.",
      errMessage: "يرجى كتابة رسالة مختصرة (10 أحرف على الأقل).",
      formErrorSummary: "يرجى مراجعة الحقول الموضحة قبل المتابعة.",
      formValidatedNotice:
        "تم التحقق من بيانات رسالتك بنجاح! نظراً لأن هذا الموقع ثابت ولا يرتبط بخادم بريد إلكتروني حالياً، يرجى إرسال رسالتك مباشرة عبر البريد الإلكتروني أو روابط التواصل الظاهرة بجانب النموذج."
    }
  };

  const state = {
    lang: "en"
  };

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Language Switcher (EN / AR with RTL support)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    const safeLang = lang === "ar" ? "ar" : "en";
    state.lang = safeLang;
    const dict = TRANSLATIONS[safeLang];

    document.documentElement.lang = safeLang;
    document.documentElement.dir = safeLang === "ar" ? "rtl" : "ltr";
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    const langSwitch = document.getElementById("langSwitch");
    if (langSwitch) {
      langSwitch.setAttribute(
        "aria-label",
        safeLang === "en" ? "Switch language to Arabic" : "التبديل إلى اللغة الإنجليزية"
      );
      langSwitch.querySelectorAll("[data-lang-label]").forEach((labelEl) => {
        const isCurrent = labelEl.getAttribute("data-lang-label") === safeLang;
        labelEl.classList.toggle("active", isCurrent);
      });
    }

    try {
      localStorage.setItem("menna_portfolio_lang", safeLang);
    } catch {
      // Ignore storage errors in restricted environments
    }

    // Re-translate active form validation/status if visible
    const statusBox = document.getElementById("formStatus");
    if (statusBox && statusBox.dataset.statusType) {
      const statusKey = statusBox.dataset.statusKey;
      if (statusKey && dict[statusKey]) {
        statusBox.textContent = dict[statusKey];
      }
    }
  }

  function initLanguageSwitcher() {
    let savedLang = "en";
    try {
      const stored = localStorage.getItem("menna_portfolio_lang");
      if (stored === "ar" || stored === "en") {
        savedLang = stored;
      }
    } catch {
      savedLang = "en";
    }

    applyLanguage(savedLang);

    const langSwitch = document.getElementById("langSwitch");
    if (langSwitch) {
      langSwitch.addEventListener("click", () => {
        const nextLang = state.lang === "en" ? "ar" : "en";
        applyLanguage(nextLang);
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header, Scroll Spy & Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");

    const setDrawerOpen = (isOpen) => {
      if (!menuToggle || !mobileDrawer) return;
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
      mobileDrawer.classList.toggle("open", isOpen);
    };

    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener("click", () => {
        const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setDrawerOpen(!currentlyOpen);
      });

      mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setDrawerOpen(false));
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          setDrawerOpen(false);
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth >= 1280) {
          setDrawerOpen(false);
        }
      });
    }

    // Immediate active-state feedback when clicking a nav link
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const targetSection = link.getAttribute("data-section");
        navLinks.forEach((item) => {
          item.classList.toggle(
            "active",
            item.getAttribute("data-section") === targetSection
          );
        });
      });
    });

    // Header scroll shadow
    const updateHeaderScroll = () => {
      if (!header) return;
      header.classList.toggle("scrolled", window.scrollY > 18);
    };
    updateHeaderScroll();
    window.addEventListener("scroll", updateHeaderScroll, { passive: true });

    // Scroll Spy for Active Nav Underline
    const trackedSections = Array.from(document.querySelectorAll("main section[id], #experience"));
    if ("IntersectionObserver" in window && trackedSections.length > 0) {
      const setActiveNav = (sectionId) => {
        navLinks.forEach((link) => {
          const matches = link.getAttribute("data-section") === sectionId;
          link.classList.toggle("active", matches);
        });
      };

      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.id);
            }
          });
        },
        {
          rootMargin: "-30% 0px -55% 0px",
          threshold: 0
        }
      );

      trackedSections.forEach((sec) => sectionObserver.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     3. Image Placeholder Guard (Graceful Handling Until User Adds Real Images)
     ------------------------------------------------------------------------ */
  function initImagePlaceholders() {
    const frames = document.querySelectorAll("[data-placeholder-frame]");

    frames.forEach((frame) => {
      const img = frame.querySelector("[data-placeholder-img]");
      if (!img) return;

      const markLoaded = () => {
        if (img.naturalWidth > 0) {
          frame.classList.remove("is-placeholder");
          frame.classList.add("is-loaded");
        } else {
          frame.classList.add("is-placeholder");
          frame.classList.remove("is-loaded");
        }
      };

      const markPlaceholder = () => {
        frame.classList.add("is-placeholder");
        frame.classList.remove("is-loaded");
      };

      // Start in placeholder mode until image successfully loads to avoid broken-icon flash
      if (!(img.complete && img.naturalWidth > 0)) {
        markPlaceholder();
      } else {
        markLoaded();
      }

      img.addEventListener("load", markLoaded);
      img.addEventListener("error", markPlaceholder);
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Animations (Intersection Observer)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");
    if (revealEls.length === 0) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Interactive Skills Category Filter (Bento Grid)
     ------------------------------------------------------------------------ */
  function initSkillsFilter() {
    const filterButtons = document.querySelectorAll("[data-skill-filter]");
    const skillCards = document.querySelectorAll("[data-skill-group]");
    if (filterButtons.length === 0 || skillCards.length === 0) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-skill-filter");

        filterButtons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });

        skillCards.forEach((card) => {
          const group = card.getAttribute("data-skill-group");
          const shouldShow = selected === "all" || group === selected;
          card.classList.toggle("is-hidden", !shouldShow);
          card.classList.toggle("is-expanded", selected !== "all" && shouldShow);
          if (shouldShow) {
            card.classList.add("is-visible");
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. 3D Project Card Tilt Effect
     ------------------------------------------------------------------------ */
  function initCardTilt() {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const tiltCards = document.querySelectorAll("[data-tilt]");
    const maxTilt = 6;

    tiltCards.forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * (maxTilt * 2);
        const rotateX = (0.5 - y) * (maxTilt * 2);

        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Validation & Honest Feedback
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const subjectInput = document.getElementById("contactSubject");
    const messageInput = document.getElementById("contactMessage");

    const errorName = document.getElementById("errorName");
    const errorEmail = document.getElementById("errorEmail");
    const errorSubject = document.getElementById("errorSubject");
    const errorMessage = document.getElementById("errorMessage");
    const statusBox = document.getElementById("formStatus");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const clearFieldError = (input, errorEl) => {
      input.classList.remove("invalid");
      if (errorEl) errorEl.textContent = "";
    };

    const setFieldError = (input, errorEl, msg) => {
      input.classList.add("invalid");
      if (errorEl) errorEl.textContent = msg;
    };

    [
      [nameInput, errorName],
      [emailInput, errorEmail],
      [subjectInput, errorSubject],
      [messageInput, errorMessage]
    ].forEach(([input, errEl]) => {
      if (!input) return;
      input.addEventListener("input", () => clearFieldError(input, errEl));
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const dict = TRANSLATIONS[state.lang];
      let isValid = true;

      clearFieldError(nameInput, errorName);
      clearFieldError(emailInput, errorEmail);
      clearFieldError(subjectInput, errorSubject);
      clearFieldError(messageInput, errorMessage);

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjectVal = subjectInput.value.trim();
      const messageVal = messageInput.value.trim();

      if (!nameVal) {
        setFieldError(nameInput, errorName, dict.errName);
        isValid = false;
      }

      if (!emailVal) {
        setFieldError(emailInput, errorEmail, dict.errEmailRequired);
        isValid = false;
      } else if (!emailRegex.test(emailVal)) {
        setFieldError(emailInput, errorEmail, dict.errEmailInvalid);
        isValid = false;
      }

      if (!subjectVal) {
        setFieldError(subjectInput, errorSubject, dict.errSubject);
        isValid = false;
      }

      if (messageVal.length < 10) {
        setFieldError(messageInput, errorMessage, dict.errMessage);
        isValid = false;
      }

      if (!isValid) {
        statusBox.className = "form-status is-error";
        statusBox.dataset.statusType = "error";
        statusBox.dataset.statusKey = "formErrorSummary";
        statusBox.textContent = dict.formErrorSummary;
        return;
      }

      statusBox.className = "form-status is-info";
      statusBox.dataset.statusType = "info";
      statusBox.dataset.statusKey = "formValidatedNotice";
      statusBox.textContent = dict.formValidatedNotice;
    });
  }

  /* ------------------------------------------------------------------------
     8. Back to Top Button
     ------------------------------------------------------------------------ */
  function initBackToTop() {
    const backToTopBtn = document.getElementById("backToTop");
    if (!backToTopBtn) return;

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth"
      });
    });
  }

  /* ------------------------------------------------------------------------
     Initialize All Modules
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initLanguageSwitcher();
    initNavigation();
    initImagePlaceholders();
    initScrollReveal();
    initSkillsFilter();
    initCardTilt();
    initContactForm();
    initBackToTop();
  });
})();
