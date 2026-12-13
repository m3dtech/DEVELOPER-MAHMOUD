/* ==========================================================================
   LOCALIZATION & RTL ENGINE (ENGLISH / ARABIC) — DEVELOPER MAHMOUD
   - Default language: English (en / LTR)
   - Automatic first-visit detection: switches to Arabic (ar / RTL) if the
     browser/device language starts with "ar" and no manual preference exists.
   - Manual selection via the Language Toggle persists in localStorage and
     always overrides automatic detection on future visits.
   ========================================================================== */

window.DMI18n = (() => {
  const config = window.DM_PORTFOLIO_CONFIG || {
    langStorageKey: 'dm-portfolio-lang',
    defaultLang: 'en'
  };

  const TRANSLATIONS = {
    en: {
      pageTitle: 'DEVELOPER MAHMOUD | Full Stack Software Developer',
      brandSub: 'FULL STACK & GAME DEV',
      introSubtitle: 'Initializing Portfolio Experience // 3D UI',
      introSkip: 'Skip Intro',

      // Navbar
      navHome: 'Home',
      navAbout: 'About',
      navSkills: 'Skills',
      navProjects: 'Projects',
      navAchievements: 'Achievements',
      navContact: 'Contact',
      langToggleLabel: 'العربية',
      langToggleTitle: 'Switch to Arabic',

      // Hero
      heroStatus: 'Freelance Developer | Final-Year Information Systems Student',
      heroGreeting: "Hello, I'm",
      heroName: 'MAHMOUD',
      heroTitle: 'Full Stack Software Developer',
      heroDesc:
        'A freelance software developer and final-year Information Systems student focused on building practical digital products across Unity game development, web applications, Android apps, and UI/UX design.',
      heroCtaProjects: 'Explore My Projects',
      heroCtaContact: 'Contact Me',
      heroPill1: 'Unity & C#',
      heroPill2: 'Web Development',
      heroPill3: 'Android Apps',
      heroPill4: 'UI/UX Design',
      heroHudStatus: 'STATUS // OPEN TO WORK',
      heroScroll: 'Scroll',

      // About
      aboutEyebrow: 'About Me',
      aboutHeading: 'Building Complete Digital Products Through Practical Experience',
      aboutSubtitle:
        'Combining software engineering, game development, and interface design to turn ideas into working, user-focused applications.',
      aboutFrameRole: 'Freelance Developer • Information Systems',
      aboutPara1:
        'I am Mahmoud, a Freelance Software Developer and a final-year Information Systems student expected to graduate within a year. I built my practical experience through self-learning, online courses, and developing complete personal projects from start to finish.',
      aboutPara2:
        'Working independently across programming, development, and design has strengthened my problem-solving abilities and commitment to delivering clean, reliable solutions. I learn new technologies quickly and aim to grow into a professional developer building impactful software with strong engineering teams.',
      aboutFocusHeading: 'Core Areas of Focus',
      aboutFocus1: 'Unity Game Development',
      aboutFocus2: 'Web Development',
      aboutFocus3: 'Android App Development',
      aboutFocus4: 'UI/UX Design',
      aboutJourneyHeading: 'Practical Experience',
      aboutJourney1: 'Freelance Development',
      aboutJourney2: 'Personal Projects',
      aboutJourney3: 'Self-Learning & Online Courses',
      aboutJourney4: 'Hands-on System Building',
      aboutCta: 'View My Projects',

      // Skills
      skillsEyebrow: 'Technical Capabilities',
      skillsHeading: 'Skills & Technical Background',
      skillsSubtitle:
        'Practical capabilities across software development, design, and additional technical tooling—presented transparently without artificial ratings.',
      skillGameTitle: 'Game Development',
      skillGameDesc:
        'Developing interactive gameplay mechanics, player systems, and online game foundations in Unity.',
      skillWebTitle: 'Web Development',
      skillWebDesc:
        'Building responsive, semantic, and interactive websites tailored for clarity and modern user experience.',
      skillAndroidTitle: 'Android Development',
      skillAndroidDesc:
        'Creating structured Android mobile applications using native tools and clean interface workflows.',
      skillUiuxTitle: 'UI/UX Design',
      skillUiuxDesc:
        'Designing clean visual layouts, intuitive navigation flows, and engaging user-centered interfaces.',
      skillAdditionalBadge: 'Additional Technical Experience',
      skillAdditionalTitle: 'Additional Technical Skills',
      skillAdditionalDesc:
        'Hands-on technical experience outside software engineering, including CNC manufacturing tools, basic 3D work in Blender, and office productivity software.',
      skillBlender: 'Blender (Basic)',
      skillOffice: 'Microsoft Office (Word / Excel / PowerPoint)',

      // Projects
      projectsEyebrow: 'Portfolio Showcase',
      projectsHeading: 'Featured & Selected Projects',
      projectsSubtitle:
        'Real projects built across Unity game development and web engineering. Click any card to inspect its overview, technologies, status, and live link.',
      filterAll: 'All Projects',
      filterUnity: 'Unity Games',
      filterWeb: 'Web Development',
      filterAndroid: 'Android Apps',
      filterUiux: 'UI/UX Designs',
      btnViewDetails: 'View Details',
      btnLiveDemo: 'Live Demo',
      btnGithub: 'GitHub',
      projectsEmpty:
        'No projects are currently published in this category yet. New work will appear here as it becomes ready.',

      // Project 1: SAQR FPS
      p1Cat: 'Unity Games',
      p1Featured: 'Featured • In Development',
      p1Title: 'SAQR FPS',
      p1ShortDesc:
        'An online multiplayer first-person shooter game that I own and actively develop, focused on building core online FPS systems and gameplay.',
      p1FullDesc:
        'SAQR FPS is an online multiplayer first-person shooter game that I own and develop. My work focuses on engineering the core game systems and multiplayer gameplay flow to deliver a cohesive online FPS experience. The project is currently under active development.',
      p1Status: 'In Active Development',
      p1Feat1: 'Online multiplayer first-person shooter foundation',
      p1Feat2: 'Core FPS gameplay systems and player mechanics',
      p1Feat3: 'Owned and developed independently using Unity and C#',

      // Project 2: Hekaya Stories
      p2Cat: 'Web Development',
      p2Title: 'Hekaya Stories',
      p2ShortDesc:
        'A dedicated stories reading website featuring a curated collection of stories, built with a clean layout ready for future expansion.',
      p2FullDesc:
        'Hekaya Stories is a web project designed for comfortable story reading. It currently includes a curated selection of stories and is structured cleanly so additional stories can be added over time.',
      p2Status: 'Live • Expandable Content',
      p2Feat1: 'Clean, distraction-free reading layout',
      p2Feat2: 'Curated starter selection of readable stories',
      p2Feat3: 'Structured for easy future story additions',

      // Project 3: Wedding Invites
      p3Cat: 'Web Development',
      p3Title: 'Wedding Invites',
      p3ShortDesc:
        'A custom digital wedding invitation showcase highlighting my ability to design and build personalized invitation websites for various occasions.',
      p3FullDesc:
        'Wedding Invites demonstrates my ability to design and develop elegant, personalized digital invitation websites tailored to different styles and events, offering clients a modern alternative to traditional invitations.',
      p3Status: 'Live Showcase',
      p3Feat1: 'Custom-crafted digital invitation design and layout',
      p3Feat2: 'Adaptable visual presentation for different styles and occasions',
      p3Feat3: 'Responsive experience across mobile and desktop screens',

      // Project 4: Website ME
      p4Cat: 'Web Development',
      p4Title: 'Website ME',
      p4ShortDesc:
        'A clean digital business card website presenting essential personal information in a minimal layout inspired by a two-sided card.',
      p4FullDesc:
        'Website ME is a lightweight personal digital business card website designed around a front-and-back card concept, presenting core identity and contact details in a clear, minimal format.',
      p4Status: 'Live',
      p4Feat1: 'Minimal layout inspired by a front-and-back business card',
      p4Feat2: 'Fast, lightweight static web structure',
      p4Feat3: 'Clear presentation of essential personal details',

      // Project 5: Crystal Slim
      p5Cat: 'Unity Games',
      p5Title: 'Crystal Slim',
      p5ShortDesc:
        'A completed color-matching crystal puzzle game. Currently paused and open for an investor or buyer to acquire and continue its development.',
      p5FullDesc:
        'Crystal Slim is a color-based crystal matching game developed with Unity. While the core game is completed, development is currently paused, and the project is available for an investor or buyer interested in acquiring it and continuing future expansion.',
      p5Status: 'Completed Core Build • Seeking Investor / Buyer',
      p5Feat1: 'Color-based crystal matching gameplay mechanics',
      p5Feat2: 'Completed playable game build ready for review',
      p5Feat3: 'Paused project — available for acquisition or investment to continue development',

      // Project Modal
      modalFeaturesTitle: 'Project Highlights',
      modalTechTitle: 'Technologies Used',
      modalGalleryTitle: 'Project Gallery',
      modalDemoBtn: 'Open Live Project',
      modalGithubBtn: 'GitHub Repository',

      // Achievements
      achievementsEyebrow: 'Milestones & Growth',
      achievementsHeading: 'Achievements',
      achievementsSubtitle:
        'Verified milestones and completed releases will be shared here as projects reach formal publication.',
      achievementsStatusTitle: 'Focused on Active Development & Final-Year Studies',
      achievementsStatusDesc:
        'I currently prioritize hands-on project building—including SAQR FPS and freelance web work—alongside completing my final year in Information Systems. Verified milestones and releases will be documented in this section as they are achieved.',

      // Contact
      contactEyebrow: 'Connect Directly',
      contactHeading: 'Contact & Social Media',
      contactSubtitle:
        'Available for freelance projects, collaborations, and developer opportunities through the direct channels below.',
      contactGithubName: 'GitHub',
      contactInstagramName: 'Instagram',
      contactTelegramName: 'Telegram',
      contactEmailName: 'Email',
      contactWhatsappName: 'WhatsApp',
      contactWhatsappHandle: '+20 109 061 9959',

      // Footer
      footerSub: 'SOFTWARE & GAME DEV',
      footerTagline:
        "Always striving to learn, improve, and grow—your support means a lot, and I'm always happy to help beginners starting their coding journey.",
      footerQuickLinks: 'Quick Links',
      footerSocials: 'Social Links',
      footerRights: 'DEVELOPER MAHMOUD. All rights reserved.',
      footerBackTop: 'Back To Top'
    },

    ar: {
      pageTitle: 'DEVELOPER MAHMOUD | مبرمج ومطور برمجيات متكامل',
      brandSub: 'تطوير البرمجيات والألعاب',
      introSubtitle: 'جارٍ تجهيز تجربة البورتفوليو ثلاثية الأبعاد',
      introSkip: 'تخطي المقدمة',

      // Navbar
      navHome: 'الرئيسية',
      navAbout: 'من أنا',
      navSkills: 'المهارات',
      navProjects: 'المشاريع',
      navAchievements: 'الإنجازات',
      navContact: 'التواصل',
      langToggleLabel: 'English',
      langToggleTitle: 'التبديل إلى اللغة الإنجليزية',

      // Hero
      heroStatus: 'مطور برمجيات مستقل | طالب بالفرقة النهائية في نظم المعلومات',
      heroGreeting: 'مرحبًا، أنا',
      heroName: 'MAHMOUD',
      heroTitle: 'مبرمج ومطور برمجيات متكامل',
      heroDesc:
        'مطور برمجيات أعمل بنظام العمل الحر (Freelance) وطالب في السنة النهائية بتخصص نظم المعلومات، أهتم ببناء مشاريع عملية متكاملة في تطوير الألعاب بـ Unity وتطوير الويب وتطبيقات Android وتصميم UI/UX.',
      heroCtaProjects: 'استكشف مشاريعي',
      heroCtaContact: 'تواصل معي',
      heroPill1: 'Unity و C#',
      heroPill2: 'تطوير الويب',
      heroPill3: 'تطبيقات Android',
      heroPill4: 'تصميم UI/UX',
      heroHudStatus: 'الحالة // متاح للعمل',
      heroScroll: 'تصفح',

      // About
      aboutEyebrow: 'من أنا',
      aboutHeading: 'بناء مشاريع برمجية متكاملة بالاعتماد على الخبرة العملية',
      aboutSubtitle:
        'أجمع بين البرمجة والتطوير وتصميم الواجهات لتحويل الأفكار إلى تطبيقات ومشاريع عملية واضحة وسهلة الاستخدام.',
      aboutFrameRole: 'مطور مستقل • نظم المعلومات',
      aboutPara1:
        'أنا محمود، مطور برمجيات Freelance وطالب في السنة الدراسية الأخيرة بتخصص نظم المعلومات (Information Systems) ومن المتوقع تخرجي خلال عام. اكتسبت خبرتي العملية عبر التعلم الذاتي والكورسات التعليمية وتطوير مشاريع شخصية متكاملة من البداية حتى الإطلاق.',
      aboutPara2:
        'عملي المستمر على تنفيذ المشاريع بمفردي في البرمجة والتطوير والتصميم عزز قدرتي على حل المشكلات وتطوير الأنظمة، مع الالتزام وسرعة تعلم التقنيات الجديدة. أطمح إلى التطور والوصول لمستوى Professional Developer والانضمام إلى فرق تقنية قوية لبناء مشاريع مؤثرة.',
      aboutFocusHeading: 'مجالات التركيز الأساسية',
      aboutFocus1: 'تطوير ألعاب Unity',
      aboutFocus2: 'تطوير مواقع الويب',
      aboutFocus3: 'تطوير تطبيقات Android',
      aboutFocus4: 'تصميم UI/UX',
      aboutJourneyHeading: 'الخبرة العملية',
      aboutJourney1: 'العمل الحر (Freelance)',
      aboutJourney2: 'مشاريع شخصية عملية',
      aboutJourney3: 'التعلم الذاتي والكورسات',
      aboutJourney4: 'بناء وتجربة الأنظمة',
      aboutCta: 'عرض المشاريع',

      // Skills
      skillsEyebrow: 'القدرات التقنية',
      skillsHeading: 'المهارات والخبرات التقنية',
      skillsSubtitle:
        'مهارات عملية في تطوير البرمجيات والتصميم، إلى جانب خبرة تقنية إضافية — معروضة بوضوح وصدق دون أي تقييمات أو نسب وهمية.',
      skillGameTitle: 'تطوير الألعاب (Game Development)',
      skillGameDesc:
        'تطوير أنظمة اللعب التفاعلية وبناء أساسيات الألعاب ثلاثية الأبعاد ومتعددة اللاعبين باستخدام Unity.',
      skillWebTitle: 'تطوير الويب (Web Development)',
      skillWebDesc:
        'بناء مواقع ويب متجاوبة ومنظمة بتجربة استخدام سلسة ومظهر عصري متوافق مع مختلف الشاشات.',
      skillAndroidTitle: 'تطوير تطبيقات Android',
      skillAndroidDesc:
        'تطوير تطبيقات أندرويد منظمة باستخدام الأدوات الأساسية وبناء واجهات عملية للهواتف.',
      skillUiuxTitle: 'تصميم UI/UX',
      skillUiuxDesc:
        'تصميم واجهات مستخدم واضحة وتنظيم تدفق التجربة البصرية بما يحقق سهولة الاستخدام والجاذبية.',
      skillAdditionalBadge: 'خبرة تقنية إضافية',
      skillAdditionalTitle: 'مهارات تقنية إضافية',
      skillAdditionalDesc:
        'خبرة عملية إضافية خارج مجال البرمجة في تشغيل ماكينات CNC وART CAM، وخبرة بسيطة في Blender، وخبرة جيدة في برامج أوفيس.',
      skillBlender: 'Blender (خبرة بسيطة)',
      skillOffice: 'برامج أوفيس (خبرة جيدة — Word / Excel / PowerPoint)',

      // Projects
      projectsEyebrow: 'معرض الأعمال',
      projectsHeading: 'أبرز المشاريع المختارة',
      projectsSubtitle:
        'مشاريع حقيقية في تطوير الألعاب عبر Unity وتطوير الويب. اضغط على أي مشروع لعرض التفاصيل والتقنيات وحالة المشروع والرابط المباشر.',
      filterAll: 'جميع المشاريع',
      filterUnity: 'ألعاب Unity',
      filterWeb: 'تطوير الويب',
      filterAndroid: 'تطبيقات Android',
      filterUiux: 'تصميم UI/UX',
      btnViewDetails: 'عرض التفاصيل',
      btnLiveDemo: 'معاينة مباشرة',
      btnGithub: 'GitHub',
      projectsEmpty:
        'لا توجد مشاريع منشورة في هذا التصنيف حاليًا، وستتم إضافة المشاريع فور جاهزيتها.',

      // Project 1: SAQR FPS
      p1Cat: 'ألعاب Unity',
      p1Featured: 'المشروع الرئيسي • قيد التطوير',
      p1Title: 'SAQR FPS',
      p1ShortDesc:
        'لعبة تصويب من منظور الشخص الأول (Online Multiplayer FPS) أمتلكها وأعمل على تطويرها، مع التركيز على بناء أنظمة اللعب الجماعي وتجربة FPS متكاملة.',
      p1FullDesc:
        'SAQR FPS هي لعبة تصويب جماعية أونلاين من منظور الشخص الأول (Online Multiplayer FPS) أمتلكها وأتولى تطويرها. أعمل على برمجة وبناء أنظمة اللعبة الأساسية وتجربة اللعب الجماعي عبر الإنترنت، ولا يزال المشروع قيد التطوير المستمر.',
      p1Status: 'قيد التطوير المستمر',
      p1Feat1: 'أساس لعبة تصويب جماعية أونلاين من منظور الشخص الأول',
      p1Feat2: 'تطوير الأنظمة الأساسية وآليات اللعب في Unity',
      p1Feat3: 'مشروع مملوك ومطوّر بشكل مستقل باستخدام Unity و C#',

      // Project 2: Hekaya Stories
      p2Cat: 'تطوير الويب',
      p2Title: 'Hekaya Stories',
      p2ShortDesc:
        'موقع ويب مخصص لقراءة القصص يضم مجموعة مختارة من القصص حاليًا، ومصمم بهيكل مرن يتيح توسيع المحتوى مستقبلًا.',
      p2FullDesc:
        'Hekaya Stories هو موقع ويب مصمم لتوفير تجربة قراءة مريحة للقصص. يضم الموقع حاليًا مجموعة مختارة من القصص، مع بنية واضحة تسمح بإضافة المزيد من القصص مستقبلًا.',
      p2Status: 'متاح • قابل للتوسيع',
      p2Feat1: 'تصميم مريح وواضح يركز على تجربة القراءة',
      p2Feat2: 'يضم مجموعة مختارة من القصص الجاهزة للقراءة',
      p2Feat3: 'هيكل مرن يسمح بإضافة قصص جديدة لاحقًا',

      // Project 3: Wedding Invites
      p3Cat: 'تطوير الويب',
      p3Title: 'Wedding Invites',
      p3ShortDesc:
        'مشروع ويب يعرض قدرتي على تصميم وتطوير مواقع دعوات زفاف إلكترونية أنيقة ومخصصة لمختلف الأساليب والمناسبات.',
      p3FullDesc:
        'يستعرض مشروع Wedding Invites قدرتي على تصميم وتطوير مواقع دعوات إلكترونية عصرية ومخصصة لمختلف المناسبات والأذواق، كنموذج عملي لخدمات تصميم مواقع الدعوات للعملاء.',
      p3Status: 'نموذج عرض مباشر',
      p3Feat1: 'تصميم دعوة إلكترونية أنيقة ومخصصة حسب المناسبة',
      p3Feat2: 'مرونة في تخصيص الشكل والتفاصيل لمناسبات متنوعة',
      p3Feat3: 'تصميم متجاوب يعمل بسلاسة على الهواتف والشاشات المختلفة',

      // Project 4: Website ME
      p4Cat: 'تطوير الويب',
      p4Title: 'Website ME',
      p4ShortDesc:
        'موقع بطاقة أعمال رقمية بسيطة يعرض المعلومات الشخصية الأساسية بتصميم نظيف مستوحى من فكرة الكارت الشخصي بوجهين.',
      p4FullDesc:
        'Website ME هو موقع بطاقة تعريف رقمية شخصية خفيف وبسيط، يعرض المعلومات الأساسية بطريقة مرتبة ومباشرة مستوحاة من تصميم الكارت الشخصي الأمامي والخلفي.',
      p4Status: 'متاح ومباشر',
      p4Feat1: 'تصميم بسيط مستوحى من بطاقة الأعمال ذات الوجهين',
      p4Feat2: 'هيكل ويب خفيف وسريع التحميل',
      p4Feat3: 'عرض واضح ومباشر للبيانات الأساسية',

      // Project 5: Crystal Slim
      p5Cat: 'ألعاب Unity',
      p5Title: 'Crystal Slim',
      p5ShortDesc:
        'لعبة مطابقة كريستالات بالألوان مكتملة، لكنها متوقفة حاليًا وبحاجة إلى مستثمر أو مشتري للاستحواذ عليها واستكمال تطويرها.',
      p5FullDesc:
        'Crystal Slim هي لعبة ألغاز لمطابقة الكريستالات بالألوان مطوّرة بـ Unity. اللعبة مكتملة في نسختها الحالية، لكن المشروع متوقف حاليًا ومتاح لمستثمر أو مشتري يرغب في شرائها واستكمال تطويرها وتوسيعها.',
      p5Status: 'مكتمل ومتوقف • متاح لمستثمر / للشراء',
      p5Feat1: 'آليات لعب تعتمد على مطابقة الكريستالات بالألوان',
      p5Feat2: 'مشروع لعبة مكتمل وقابل للتجربة',
      p5Feat3: 'متوقف حاليًا ومتاح لمستثمر أو مشتري لاستكمال تطويره',

      // Project Modal
      modalFeaturesTitle: 'أبرز نقاط المشروع',
      modalTechTitle: 'التقنيات المستخدمة',
      modalGalleryTitle: 'معرض الصور',
      modalDemoBtn: 'فتح رابط المشروع',
      modalGithubBtn: 'مستودع GitHub',

      // Achievements
      achievementsEyebrow: 'المحطات والتقدم',
      achievementsHeading: 'الإنجازات',
      achievementsSubtitle:
        'سيتم نشر المحطات المؤكدة وإطلاقات المشاريع الرسمية هنا فور اعتمادها واكتمالها.',
      achievementsStatusTitle: 'التركيز الحالي على المشاريع العملية والدراسة النهائية',
      achievementsStatusDesc:
        'أركز حاليًا على تطوير مشاريعي العملية — ومنها لعبة SAQR FPS وأعمالي في تطوير الويب والتطبيقات — بالتوازي مع إتمام السنة الدراسية الأخيرة في نظم المعلومات. سيتم توثيق أي إنجازات أو إطلاقات مؤكدة في هذا القسم لاحقًا.',

      // Contact
      contactEyebrow: 'تواصل مباشر',
      contactHeading: 'التواصل والحسابات',
      contactSubtitle:
        'متاح لمشاريع العمل الحر والتعاون وفرص التطوير عبر قنوات التواصل المباشرة التالية.',
      contactGithubName: 'GitHub',
      contactInstagramName: 'Instagram',
      contactTelegramName: 'Telegram',
      contactEmailName: 'البريد الإلكتروني',
      contactWhatsappName: 'WhatsApp',
      contactWhatsappHandle: '+20 109 061 9959',

      // Footer
      footerSub: 'تطوير البرمجيات والألعاب',
      footerTagline:
        'أسعى دائمًا للتطور وتحسين مهاراتي — دعمكم يعني لي الكثير، ويسعدني دائمًا مساعدة المبتدئين في بداية طريقهم البرمجي.',
      footerQuickLinks: 'روابط سريعة',
      footerSocials: 'روابط السوشيال ميديا',
      footerRights: 'DEVELOPER MAHMOUD. جميع الحقوق محفوظة.',
      footerBackTop: 'العودة للأعلى'
    }
  };

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(config.langStorageKey);
      if (saved === 'ar' || saved === 'en') {
        return saved;
      }
    } catch (_) {
      // Ignore storage access errors
    }
    return null;
  }

  function detectBrowserLanguage() {
    const candidates = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || config.defaultLang];

    for (const lang of candidates) {
      if (typeof lang === 'string' && lang.toLowerCase().startsWith('ar')) {
        return 'ar';
      }
    }
    return 'en';
  }

  function saveLanguage(lang) {
    try {
      localStorage.setItem(config.langStorageKey, lang);
    } catch (_) {
      // Ignore storage access errors
    }
  }

  function applyLanguage(lang) {
    const safeLang = lang === 'ar' ? 'ar' : 'en';
    const dict = TRANSLATIONS[safeLang];
    const html = document.documentElement;

    html.setAttribute('lang', safeLang);
    html.setAttribute('dir', safeLang === 'ar' ? 'rtl' : 'ltr');
    html.setAttribute('data-lang', safeLang);

    if (dict.pageTitle) {
      document.title = dict.pageTitle;
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    const toggleButtons = document.querySelectorAll('.js-lang-toggle');
    toggleButtons.forEach((btn) => {
      const label = btn.querySelector('.lang-toggle__label');
      if (label) {
        label.textContent = dict.langToggleLabel;
      } else {
        btn.textContent = dict.langToggleLabel;
      }
      btn.setAttribute('title', dict.langToggleTitle);
      btn.setAttribute('aria-pressed', String(safeLang === 'ar'));
    });

    // Notify listeners (e.g., open Project Details Modal) so live views re-sync
    document.dispatchEvent(new CustomEvent('dm:languagechange', { detail: { lang: safeLang } }));
  }

  function getCurrentLanguage() {
    return document.documentElement.getAttribute('data-lang') === 'ar' ? 'ar' : 'en';
  }

  function toggle() {
    const next = getCurrentLanguage() === 'ar' ? 'en' : 'ar';
    applyLanguage(next);
    saveLanguage(next);
  }

  function init() {
    const saved = getSavedLanguage();
    const initial = saved || detectBrowserLanguage();
    applyLanguage(initial);

    document.querySelectorAll('.js-lang-toggle').forEach((btn) => {
      btn.addEventListener('click', toggle);
    });
  }

  return { init, toggle, applyLanguage, getCurrentLanguage, TRANSLATIONS };
})();
