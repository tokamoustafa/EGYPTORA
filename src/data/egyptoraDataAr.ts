import {
  ArchaeologicalSite,
  ArchitectureItem,
  GalleryItem,
  HistoricalPeriod,
  PharaohTreasure,
  PhotoshopComparison,
} from './egyptoraData';

export type Language = 'en' | 'ar';

export const UI_COPY = {
  en: {
    brand: 'EGYPTORA',
    nav: {
      home: 'Home',
      discover: 'Discover',
      sites: 'Sites',
      civilization: 'Civilization',
      gallery: 'Gallery',
      beforeAfter: 'Before & After',
      contact: 'Contact',
    },
    hero: {
      kicker: 'Digital Archaeological Exhibition · Nile Valley',
      headline: 'THE LAND OF ETERNAL CIVILIZATION',
      supporting: 'Discover the Timeless Wonders of Ancient Egypt',
      description:
        'Journey through thousands of years of history and explore the extraordinary monuments, temples, and archaeological treasures that shaped one of the greatest civilizations in human history.',
      ctaPrimary: 'EXPLORE HERITAGE',
      ctaSecondary: 'DISCOVER HISTORY',
      verticalCaption: 'Giza Plateau · c. 2560 BCE',
      scrollLabel: 'Scroll to Explore',
    },
    about: {
      kicker: 'Egyptian Heritage · Historical Overview',
      heading: 'A CIVILIZATION BEYOND TIME',
      figcaption:
        'Fig. 01 — Sunlit sandstone columns and incised reliefs inside the Great Hypostyle Hall at Karnak, Luxor.',
      intro:
        'Flourishing along the fertile ribbon of the Nile River for more than three millennia, Ancient Egypt forged one of humanity’s longest-enduring civilizations. United around 3100 BCE, its dynasties cultivated an extraordinary synthesis of monumental stone architecture, sacred visual art, mathematical surveying, and literary expression that continues to illuminate the study of human heritage.',
      pillars: [
        {
          id: 'architecture',
          label: 'Architecture',
          title: 'Monumental Stone Geometry',
          body: 'From the stepped limestone tiers of Saqqara to the towering hypostyle columns of Karnak, Egyptian builders engineered enduring sanctuaries aligned with solar and cardinal rhythms using local limestone, sandstone, and Aswan granite.',
        },
        {
          id: 'hieroglyphics',
          label: 'Art & Hieroglyphics',
          title: 'Sacred Script & Proportional Relief',
          body: 'Known as medu netjer ("words of the gods"), hieroglyphic writing united phonetic clarity with visual artistry. Carvers worked within disciplined proportional grids to preserve royal annals, temple hymns, and funerary liturgy.',
        },
        {
          id: 'traditions',
          label: 'Culture & Religion',
          title: 'Ma’at & Cosmic Continuity',
          body: 'Central to Egyptian society was ma’at—cosmic truth, balance, and order. Public festivals such as Opet at Thebes connected living communities with temple sanctuaries, while funerary traditions sought perpetual renewal in the afterlife.',
        },
        {
          id: 'achievements',
          label: 'Achievements',
          title: 'Astronomy, Medicine & Statecraft',
          body: 'Egyptian scholars developed a 365-day solar calendar tuned to the annual Nile inundation, recorded anatomical and surgical diagnoses on papyri, surveyed flooded agricultural boundaries, and administered vast regional trade networks.',
        },
      ],
    },
    sites: {
      kicker: 'Curated Monument Registry · 10 Sites',
      heading: 'EXPLORE THE ANCIENT WONDERS',
      subtitle:
        'Sacred complexes, royal necropolises, and monumental rock-cut temples across the Nile Valley and Nubia.',
      filters: {
        all: 'All Sites',
        pyramids: 'Pyramids & Necropolises',
        temples: 'Theban & Upper Temples',
        nubia: 'Aswan & Nubia',
      },
      showingPrefix: 'Showing',
      showingMiddle: 'of',
      showingSuffix: 'monuments',
      exploreMore: 'Explore More',
      modalSitePrefix: 'Site',
      modalArchHighlight: 'Architectural Highlight',
      modalScholarlyNote: 'Scholarly & Chronological Note:',
      closeLabel: 'Close site details',
    },
    timeline: {
      kicker: 'Chronological Archive · 3100 BCE – 395 CE',
      heading: 'JOURNEY THROUGH THE AGES',
      subtitle:
        'Six foundational epochs tracing the rise, consolidation, imperial zenith, and classical twilight of Pharaonic Egypt.',
      epochLabel: 'Epoch',
      monumentsHeading: 'Representative Monuments & Works',
    },
    architecture: {
      kicker: 'Engineering & Sacred Form',
      heading: 'ANCIENT EGYPTIAN ARCHITECTURE',
      subtitle:
        'Six enduring structural typologies forged from limestone, sandstone, and pink granite across three millennia.',
    },
    pharaohs: {
      kicker: 'Royal Lineage & Material Culture',
      heading: 'PHARAOHS & ANCIENT TREASURES',
      subtitle:
        'Historical rulers and material legacies verified through archaeological excavation and museum conservation.',
    },
    gallery: {
      kicker: 'Curatorial Photography Plates',
      heading: 'VISUAL STORIES OF ANCIENT EGYPT',
      subtitle:
        'Ten documentary views spanning pyramids, hypostyle sanctuaries, royal statuary, and carved hieroglyphic stelae.',
      categories: ['All', 'Pyramids', 'Temples', 'Statues', 'Hieroglyphics', 'Landscapes'] as const,
      countSuffix: 'plates · Click any image to inspect',
      closeLightbox: 'Close lightbox',
      prevPlate: 'Previous plate',
      nextPlate: 'Next plate',
    },
    photoshop: {
      kicker: 'Multimedia Image Enhancement & Restoration Showcase',
      heading: 'PHOTOSHOP BEFORE & AFTER',
      subtitle:
        'Five archaeological photographic studies comparing preserved original frames against non-destructively enhanced exhibition plates.',
      noticeTitle: 'Academic Deliverable Transparency:',
      noticeBody:
        'Both the original archival photographs (images/original/) and pixel-processed edited photographs (images/edited/) are preserved separately and rendered live below. Because Adobe Photoshop desktop software is not present in this web build environment, editable .psd source files (photoshop/image1.psd – image5.psd) must be generated manually using the step-by-step guide in photoshop/MANUAL_PSD_GUIDE.txt.',
      modeSlider: 'Interactive Slider',
      modeSideBySide: 'Side-by-Side',
      beforeLabel: 'Before',
      afterLabel: 'After',
      beforeFull: 'Before · Original',
      afterFull: 'After · Edited',
      sliderHint: 'Drag slider to compare Original vs. Edited',
      percentBefore: '% Before',
      plannedPsd: 'Planned Photoshop Layer Document:',
      manualNote: '(manual Adobe Photoshop step required).',
    },
    contact: {
      kicker: 'Academic & Curatorial Inquiries',
      heading: 'CONTACT EGYPTORA',
      subtitle:
        'Questions regarding archaeological heritage documentation, photographic methodology, or academic collaboration.',
      exhibitionFocusLabel: 'Exhibition Focus',
      exhibitionFocusValue: 'EGYPTORA — Digital Multimedia Archive of Ancient Egypt',
      geoLabel: 'Geographic Scope',
      geoValue: 'Giza Plateau · Thebes (Luxor) · Nubia, Egypt',
      emailInfoLabel: 'Project Correspondence',
      emailInfoValue: 'archive@egyptora-project.edu (Academic Placeholder)',
      techNoteLabel: 'Technical Note',
      techNoteBody:
        'This form performs full client-side HTML5 and JavaScript validation. Backend email transmission is intentionally omitted for this static multimedia academic submission.',
      channelsLabel: 'Cultural & Academic Channels',
      channelArchive: 'Digital Archive',
      channelIndex: 'Monument Index',
      channelLab: 'Image Lab',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@institution.edu',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'e.g., Inquiry regarding Karnak Temple documentation',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your academic or exhibition inquiry...',
      submitBtn: 'Validate & Preview Inquiry',
      errors: {
        name: 'Please enter your full name (at least 2 characters).',
        email: 'Please enter a valid email address.',
        subject: 'Please specify a subject for your inquiry.',
        message: 'Please enter a message of at least 10 characters.',
      },
      successTitle: 'Form Validation Passed (Static Preview Only):',
      successBodyPrefix: 'Your inquiry from',
      successBodyMid: 'regarding',
      successBodySuffix:
        'passed all client-side checks. No message was transmitted because backend server integration is not included in this academic project.',
    },
    footer: {
      description:
        'Explore the Eternal Civilization. An academic multimedia exhibition dedicated to Ancient Egyptian monuments, dynastic chronology, sacred architecture, and photographic enhancement studies.',
      colExhibition: 'Exhibition',
      colArchives: 'Archives',
      colConnect: 'Connect',
      links: {
        home: 'Home',
        discover: 'Discover Heritage',
        sites: 'Archaeological Sites',
        periods: 'Historical Periods',
        architecture: 'Architecture',
        pharaohs: 'Pharaohs & Treasures',
        gallery: 'Visual Gallery',
        beforeAfter: 'Before & After',
        contactForm: 'Contact Form',
        aboutHtml: 'About Page (HTML5)',
        sitesHtml: 'Sites Catalog (HTML5)',
        contactHtml: 'Contact Page (HTML5)',
      },
      copyright: 'EGYPTORA — Multimedia Mini Project. All rights reserved.',
      builtWith:
        'Built with semantic HTML5, CSS3 Flexbox & curated archaeological imagery.',
    },
  },
  ar: {
    brand: 'إيجيبتورا',
    nav: {
      home: 'الرئيسية',
      discover: 'اكتشف',
      sites: 'المواقع الأثرية',
      civilization: 'الحضارة',
      gallery: 'المعرض',
      beforeAfter: 'قبل وبعد',
      contact: 'تواصل معنا',
    },
    hero: {
      kicker: 'معرض أثري رقمي · وادي النيل',
      headline: 'أرض الحضارة الخالدة',
      supporting: 'اكتشف عجائب مصر القديمة الخالدة',
      description:
        'انطلق في رحلة عبر آلاف السنين من التاريخ واستكشف الصروح والمعابد والكنوز الأثرية الفريدة التي شكّلت واحدة من أعظم الحضارات في تاريخ البشرية.',
      ctaPrimary: 'استكشف التراث',
      ctaSecondary: 'اكتشف التاريخ',
      verticalCaption: 'هضبة الجيزة · نحو ٢٥٦٠ ق.م',
      scrollLabel: 'مرّر للاستكشاف',
    },
    about: {
      kicker: 'التراث المصري · نظرة تاريخية',
      heading: 'حضارة تتجاوز الزمن',
      figcaption:
        'شكل ٠١ — أعمدة الحجر الرملي المضاءة بأشعة الشمس والنقوش الغائرة داخل قاعة الأعمدة الكبرى بمعبد الكرنك في الأقصر.',
      intro:
        'على ضفاف نهر النيل الخصب ولأكثر من ثلاثة آلاف عام، أرست مصر القديمة دعائم واحدة من أطول الحضارات الإنسانية عمرًا. ومنذ توحيد البلاد نحو عام ٣١٠٠ قبل الميلاد، قدّمت سلالاتها مزيجًا بديعًا من العمارة الحجرية الضخمة، والفن البصري المقدس، والهندسة المساحية، والأدب الذي ما زال ينير دراسة التراث الإنساني.',
      pillars: [
        {
          id: 'architecture',
          label: 'العمارة',
          title: 'هندسة الحجر الخالدة',
          body: 'من مدرّجات الحجر الجيري في سقارة إلى أعمدة الكرنك الشاهقة، شيد البنّاؤون المصريون معابد وصروحًا متناغمة مع المدارات الشمسية والجهات الأصلية باستخدام الحجر الجيري والرملي وجرانيت أسوان.',
        },
        {
          id: 'hieroglyphics',
          label: 'الفن والهيروغليفية',
          title: 'الكتابة المقدسة والنقوش المتوازنة',
          body: 'عُرفت الهيروغليفية باسم «مدو نتر» أي «كلمات الآلهة»، وجمعت بين الدقة الصوتية والجمال الفني. التزم النحاتون بشبكات تناسب صارمة لتخليد الحوليات الملكية وتراتيل المعابد.',
        },
        {
          id: 'traditions',
          label: 'الثقافة والدين',
          title: 'الماعت والتوازن الكوني',
          body: 'تصدّر مفهوم «الماعت»—أي الحق والعدل والنظام الكوني—جوهر المجتمع المصري. وربطت الأعياد الكبرى كعيد الأوبت في طيبة المجتمع بالمعابد، بينما عبّرت التقاليد الجنائزية عن التجدد الأبدي.',
        },
        {
          id: 'achievements',
          label: 'الإنجازات',
          title: 'الفلك والطب وإدارة الدولة',
          body: 'ابتكر العلماء المصريون التقويم الشمسي من ٣٦٥ يومًا المرتبط بفيضان النيل، ودوّنوا التشخيصات الطبية والجراحية على البرديات، وأبدعوا في مسح الأراضي الزراعية وإدارة شبكات التجارة.',
        },
      ],
    },
    sites: {
      kicker: 'سجل المعالم المختارة · ١٠ مواقع',
      heading: 'استكشف العجائب القديمة',
      subtitle:
        'المجمعات المقدسة والجبّانات الملكية والمعابد المنحوتة في الصخر على امتداد وادي النيل والنوبة.',
      filters: {
        all: 'جميع المواقع',
        pyramids: 'الأهرامات والجبّانات',
        temples: 'معابد طيبة والصعيد',
        nubia: 'أسوان والنوبة',
      },
      showingPrefix: 'عرض',
      showingMiddle: 'من أصل',
      showingSuffix: 'معالم أثرية',
      exploreMore: 'استكشف المزيد',
      modalSitePrefix: 'الموقع',
      modalArchHighlight: 'السمة المعمارية البارزة',
      modalScholarlyNote: 'ملاحظة علمية وتاريخية:',
      closeLabel: 'إغلاق تفاصيل الموقع',
    },
    timeline: {
      kicker: 'الأرشيف الزمني · ٣١٠٠ ق.م – ٣٩٥ م',
      heading: 'رحلة عبر العصور',
      subtitle:
        'ست حقب تأسيسية ترصد النشأة والتوحيد والذروة الإمبراطورية والعصر الكلاسيكي لمصر الفرعونية.',
      epochLabel: 'الحقبة',
      monumentsHeading: 'أبرز المعالم والأعمال الممثلة للحقبة',
    },
    architecture: {
      kicker: 'الهندسة والتكوين المقدس',
      heading: 'العمارة المصرية القديمة',
      subtitle:
        'ستة أنماط معمارية خالدة صيغت من الحجر الجيري والرملي والجرانيت الوردي عبر ثلاثة آلاف عام.',
    },
    pharaohs: {
      kicker: 'السلالات الملكية والثقافة المادية',
      heading: 'الفراعنة والكنوز القديمة',
      subtitle:
        'شخصيات تاريخية ومقتنيات ملكية موثقة عبر الحفائر الأثرية وأعمال الترميم المتحفي.',
    },
    gallery: {
      kicker: 'لوحات التصوير المتحفي',
      heading: 'قصص بصرية من مصر القديمة',
      subtitle:
        'عشر لقطات توثيقية تغطي الأهرامات وقاعات الأعمدة والتماثيل الملكية واللوحات الهيروغليفية.',
      categories: ['الكل', 'الأهرامات', 'المعابد', 'التماثيل', 'الهيروغليفية', 'المناظر الطبيعية'] as const,
      countSuffix: 'لوحة · اضغط على أي صورة للمعاينة المكبّرة',
      closeLightbox: 'إغلاق العارض',
      prevPlate: 'اللوحة السابقة',
      nextPlate: 'اللوحة التالية',
    },
    photoshop: {
      kicker: 'معرض تحسين الصور ومعالجتها',
      heading: 'قبل وبعد الفوتوشوب',
      subtitle:
        'خمس دراسات تصويرية أثرية تقارن بين اللقطات الأصلية المحفوظة والنسخ المحسّنة للعرض المتحفي.',
      noticeTitle: 'شفافية التسليم الأكاديمي:',
      noticeBody:
        'تُحفظ الصور الأصلية في (images/original/) والصور المعالجة في (images/edited/) بشكل منفصل وتُعرض أدناه مباشرة. ونظرًا لعدم توفر برنامج Adobe Photoshop المكتبي داخل بيئة الويب، يلزم إنشاء ملفات .psd متعددة الطبقات يدويًا عبر الدليل التفصيلي في photoshop/MANUAL_PSD_GUIDE.txt.',
      modeSlider: 'شريط المقارنة التفاعلي',
      modeSideBySide: 'عرض متجاور',
      beforeLabel: 'قبل',
      afterLabel: 'بعد',
      beforeFull: 'قبل · الصورة الأصلية',
      afterFull: 'بعد · الصورة المعدّلة',
      sliderHint: 'اسحب المؤشر للمقارنة بين الأصلية والمعدّلة',
      percentBefore: '% قبل',
      plannedPsd: 'ملف طبقات فوتوشوب المخطط:',
      manualNote: '(يتطلب تنفيذًا يدويًا في Adobe Photoshop).',
    },
    contact: {
      kicker: 'الاستفسارات الأكاديمية والمتحفية',
      heading: 'تواصل مع إيجيبتورا',
      subtitle:
        'للاستفسارات المتعلقة بتوثيق التراث الأثري، أو منهجية معالجة الصور، أو التعاون الأكاديمي.',
      exhibitionFocusLabel: 'نطاق المعرض',
      exhibitionFocusValue: 'إيجيبتورا — الأرشيف الرقمي متعدد الوسائط لمصر القديمة',
      geoLabel: 'النطاق الجغرافي',
      geoValue: 'هضبة الجيزة · طيبة (الأقصر) · النوبة، مصر',
      emailInfoLabel: 'المراسلات الأكاديمية',
      emailInfoValue: 'archive@egyptora-project.edu (نموذج تعريفي أكاديمي)',
      techNoteLabel: 'ملاحظة تقنية',
      techNoteBody:
        'ينفذ هذا النموذج التحقق الكامل عبر HTML5 وJavaScript من جهة المتصفح فقط، ولا يتضمن خادمًا لإرسال رسائل البريد الإلكتروني ضمن هذا المشروع الأكاديمي.',
      channelsLabel: 'القنوات الثقافية والأكاديمية',
      channelArchive: 'الأرشيف الرقمي',
      channelIndex: 'فهرس المعالم',
      channelLab: 'مختبر الصور',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'أدخل اسمك الكامل',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'name@institution.edu',
      subjectLabel: 'الموضوع',
      subjectPlaceholder: 'مثال: استفسار حول توثيق معبد الكرنك',
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اكتب استفسارك الأكاديمي أو البحثي...',
      submitBtn: 'تحقق ومعاينة الرسالة',
      errors: {
        name: 'يرجى إدخال الاسم الكامل (حرفان على الأقل).',
        email: 'يرجى إدخال بريد إلكتروني صحيح.',
        subject: 'يرجى تحديد موضوع الرسالة.',
        message: 'يرجى كتابة رسالة لا تقل عن ١٠ أحرف.',
      },
      successTitle: 'تم اجتياز التحقق بنجاح (معاينة محلية فقط):',
      successBodyPrefix: 'استفسارك المرسل من',
      successBodyMid: 'بشأن',
      successBodySuffix:
        'اجتاز جميع فحوصات التحقق. لم يتم إرسال البيانات إلى خادم خارجي لأن التكامل الخلفي غير مشمول في هذا المشروع.',
    },
    footer: {
      description:
        'استكشف الحضارة الخالدة. معرض أكاديمي متعدد الوسائط مخصص لآثار مصر القديمة، والتسلسل الزمني للأسرات، والعمارة المقدسة، ودراسات تحسين الصور الأثرية.',
      colExhibition: 'المعرض',
      colArchives: 'الأرشيفات',
      colConnect: 'روابط إضافية',
      links: {
        home: 'الرئيسية',
        discover: 'اكتشف التراث',
        sites: 'المواقع الأثرية',
        periods: 'العصور التاريخية',
        architecture: 'العمارة',
        pharaohs: 'الفراعنة والكنوز',
        gallery: 'المعرض البصري',
        beforeAfter: 'قبل وبعد',
        contactForm: 'نموذج التواصل',
        aboutHtml: 'صفحة التراث (HTML5)',
        sitesHtml: 'فهرس المواقع (HTML5)',
        contactHtml: 'صفحة التواصل (HTML5)',
      },
      copyright: 'إيجيبتورا — مشروع الوسائط المتعددة الأكاديمي. جميع الحقوق محفوظة.',
      builtWith: 'مبني بهيكلة HTML5 الدلالية، وCSS3 Flexbox، وصور أثرية منسقة.',
    },
  },
} as const;

export const ARCHAEOLOGICAL_SITES_AR: ArchaeologicalSite[] = [
  {
    id: 'giza-pyramids',
    number: '٠١',
    name: 'أهرامات الجيزة العظيمة',
    location: 'هضبة الجيزة، القاهرة الكبرى',
    period: 'الدولة القديمة · الأسرة الرابعة (نحو ٢٥٨٠–٢٥١٠ ق.م)',
    category: 'pyramids',
    shortDescription:
      'مجمعات جنائزية ضخمة من الحجر الجيري شُيدت للملوك خوفو وخفرع ومنكاورع على الحافة الغربية لدلتا النيل.',
    fullHistory:
      'شُيدت أهرامات الجيزة خلال الأسرة الرابعة في عصر الدولة القديمة، وتُعد أقدم عجائب الدنيا السبع القديمة والوحيدة الباقية حتى يومنا هذا. ارتفع الهرم الأكبر للملك خوفو أصلاً لنحو ١٤٦٫٦ مترًا باستخدام ما يُقدّر بنحو ٢٫٣ مليون كتلة من الحجر الجيري والجرانيت.',
    architecturalHighlight:
      'كُسيت خارجيًا في الأصل بحجر طرة الجيري الأبيض المصقول مع حجرات دفن جرانيتية دقيقة الصنع وتجاويف لتخفيف الأحمال.',
    scholarlyNote:
      'لا تزال التفاصيل الهندسية لمنحدرات البناء موضع بحث أثري نشط؛ وتتبع التواريخ الإجماع الأثري وتأريخ الكربون المشع.',
    image: '/src/assets/images/giza_pyramids_hero_1796470678424.jpg',
    imageAlt: 'أهرامات الجيزة العظيمة ترتفع عبر الهضبة الصحراوية عند الغروب',
  },
  {
    id: 'great-sphinx',
    number: '٠٢',
    name: 'تمثال أبو الهول العظيم',
    location: 'هضبة الجيزة، القاهرة الكبرى',
    period: 'الدولة القديمة · الأسرة الرابعة (نحو ٢٥٥٨–٢٥٣٢ ق.م)',
    category: 'pyramids',
    shortDescription:
      'تمثال مونوليثي ضخم منحوت من الصخر الطبيعي يجمع بين جسد أسد رابض ورأس ملكي متوج بالنمس.',
    fullHistory:
      'نُحت أبو الهول مباشرة من صخر هضبة الجيزة الجيري بطول يقارب ٧٣ مترًا وارتفاع نحو ٢٠ مترًا، ليحرس المدخل الشرقي للمجمع الهرمي على امتداد الطريق الصاعد الاحتفالي.',
    architecturalHighlight:
      'نحت صخري متكامل دُعم في العصور القديمة بكتل من الحجر الجيري على طول المخالب والجوانب.',
    scholarlyNote:
      'يرجّح معظم علماء المصريات نسبته إلى الملك خفرع استنادًا إلى السياق المعماري وقربه من معبد الوادي الخاص به، دون وجود نقش تأسيسي معاصر صريح.',
    image: '/src/assets/images/crops/giza_horizon.jpg',
    imageAlt: 'الآفاق الغربية لهضبة الجيزة والصروح الجيرية الخالدة',
  },
  {
    id: 'karnak-temple',
    number: '٠٣',
    name: 'معبد الكرنك',
    location: 'الأقصر (طيبة القديمة)، البر الشرقي',
    period: 'الدولة الوسطى حتى العصر اليوناني الروماني (نحو ٢٠٠٠ ق.م – القرن ١ م)',
    category: 'temples',
    shortDescription:
      'أكبر مجمع ديني في مصر القديمة، يتمحور حول مقصورة آمون رع وغابته المهيبة من ١٣٤ عمودًا رمليًا.',
    fullHistory:
      'توسّع معبد الكرنك بصورة متواصلة على مدى قرابة ألفي عام بأمر أكثر من ثلاثين ملكًا، بوصفه المركز الديني الرئيسي لثالوث طيبة: آمون وموت وخونسو. وأضاف الحكام المتعاقبون صروحًا ومسلات وبحيرات مقدسة وقاعات احتفالية كبرى.',
    architecturalHighlight:
      'تمتد قاعة الأعمدة الكبرى على مساحة ٥٠٠٠ متر مربع وتضم ١٣٤ عمودًا حجريًا يصل ارتفاع الأعمدة الوسطى فيها إلى ٢١ مترًا.',
    scholarlyNote:
      'تعود مراحل الإنشاء إلى أسرات متعددة؛ وتوجد أساسات من الدولة الوسطى أسفل رصف الدولة الحديثة.',
    image: '/src/assets/images/karnak_temple_hypostyle_1796470679151.jpg',
    imageAlt: 'أشعة الشمس تتسلل بين الأعمدة المنقوشة بالهيروغليفية داخل معبد الكرنك',
  },
  {
    id: 'luxor-temple',
    number: '٠٤',
    name: 'معبد الأقصر',
    location: 'الأقصر، البر الشرقي',
    period: 'الدولة الحديثة · الأسرتان ١٨ و١٩ (نحو ١٤٠٠ ق.م)',
    category: 'temples',
    shortDescription:
      'مزار احتفالي من الحجر الرملي كُرّس لتجديد الكا الملكية خلال عيد الأوبت السنوي.',
    fullHistory:
      'على عكس المعابد المكرسة لعبادة إله واحد أساسًا، احتفى معبد الأقصر بتجديد الشرعية الإلهية للملك الحي. أنشأ معظمه أمنحتب الثالث ووسّعه توت عنخ آمون وحورمحب ورمسيس الثاني، وارتبط بالكرنك عبر طريق الكباش الممتد لثلاثة كيلومترات.',
    architecturalHighlight:
      'الصرح الأول المهيب المحاط بتماثيل رمسيس الثاني الجالسة ومسلة من الجرانيت الوردي ما زالت قائمة في واجهته.',
    scholarlyNote:
      'تعكس الإضافات الرومانية واللاحقة داخل الأفنية الأمامية استمرارية قدسية الموقع عبر العصور.',
    image: '/src/assets/images/luxor_temple_colonnade_1796470681177.jpg',
    imageAlt: 'واجهة معبد الأقصر والمسلة وطريق الكباش عند الشفق',
  },
  {
    id: 'valley-of-the-kings',
    number: '٠٥',
    name: 'وادي الملوك',
    location: 'جبّانة طيبة، البر الغربي بالأقصر',
    period: 'الدولة الحديثة · الأسرات ١٨–٢٠ (نحو ١٥٣٩–١٠٧٥ ق.م)',
    category: 'pyramids',
    shortDescription:
      'وادٍ صحراوي منعزل أسفل قمة القرن الطبيعية يضم أكثر من ستين مقبرة ملكية ونبيلة منحوتة في الصخر.',
    fullHistory:
      'بعد العدول عن بناء الأهرامات الظاهرة، حفر ملوك الدولة الحديثة دهاليز عميقة داخل تلال الحجر الجيري في طيبة، وزُيّنت جدرانها بنصوص جنائزية مثل كتاب البوابات وكتاب الإيميدوات لهداية الملك في رحلته الأبدية.',
    architecturalHighlight:
      'محاور صخرية هابطة طويلة تنتهي بقاعات دفن ذات أعمدة وأسقف فلكية مزخرفة.',
    scholarlyNote:
      'تم توثيق أكثر من ٦٣ مقبرة مرقمة حتى الآن، ولا تزال المسوحات الجيوفيزيائية والحفائر مستمرة.',
    image: '/src/assets/images/crops/deir_el_bahari_terraces.jpg',
    imageAlt: 'المنحدرات الجيرية في طيبة والتكوينات الصحراوية بالبر الغربي للأقصر',
  },
  {
    id: 'abu-simbel',
    number: '٠٦',
    name: 'معبدا أبو سمبل',
    location: 'النوبة السفلى، بحيرة ناصر',
    period: 'الدولة الحديثة · الأسرة التاسعة عشرة (نحو ١٢٦٤ ق.م)',
    category: 'nubia',
    shortDescription:
      'معبدان منحوتان في جرف الحجر الرملي النوبي في عهد رمسيس الثاني، جرى نقلهما وإنقاذهما بالكامل في الستينيات.',
    fullHistory:
      'نُحت المعبد الكبير في واجهة الجبل على الحدود الجنوبية تكريمًا لرمسيس الثاني ورع حورآختي وآمون وبتاح، وإلى جواره معبد الملكة نفرتاري وحتحور. وبين عامي ١٩٦٤ و١٩٦٨، قامت بعثة هندسية دولية برعاية اليونسكو بتفكيك المعبدين وإعادة تركيبهما على ارتفاع ٦٥ مترًا لحمايتهما من مياه بحيرة ناصر.',
    architecturalHighlight:
      'أربعة تماثيل جالسة بارتفاع ٢٠ مترًا لرمسيس الثاني تحرس محورًا معماريًا تتعامد عليه الشمس مرتين سنويًا.',
    scholarlyNote:
      'يختلف عام التدشين الدقيق قليلًا بين التقديرات الكرونولوجية لحكم رمسيس الثاني (نحو ١٢٦٤–١٢٤٤ ق.م).',
    image: '/src/assets/images/abu_simbel_facade_1796470680439.jpg',
    imageAlt: 'التماثيل الأربعة الضخمة لرمسيس الثاني المنحوتة في صخر أبو سمبل',
  },
  {
    id: 'philae-temple',
    number: '٠٧',
    name: 'معبد فيلة',
    location: 'جزيرة أجيليكا، أسوان',
    period: 'العصر المتأخر حتى اليوناني الروماني (نحو ٣٨٠ ق.م – القرن ٦ م)',
    category: 'nubia',
    shortDescription:
      'مزار جزيرة الإلهة إيزيس، الشهير بأروقته البطلمية الرشيقة وبآخر نقش هيروغليفي مؤرخ في التاريخ.',
    fullHistory:
      'ازدهر معبد فيلة المكرس لإيزيس وأوزوريس وحورس من الأسرة الثلاثين حتى العصر الروماني. ويحمل «نقش إسمت أخوم» المؤرخ عام ٣٩٤ ميلادية آخر كتابة هيروغليفية مؤرخة معروفة. وقد نُقل المجمع حجرًا بحجر إلى جزيرة أجيليكا في السبعينيات.',
    architecturalHighlight:
      'فناء أمامي ذو أعمدة بديعة، وكشك تراجان، ونقوش بطلمية عميقة التفاصيل.',
    scholarlyNote:
      'تعود أقدم الأساسات في الجزيرة المغمورة إلى عهد نختنبو الأول، بينما اكتملت معظم القاعات القائمة في العصر البطلمي.',
    image: '/src/assets/images/crops/avenue_sphinxes.jpg',
    imageAlt: 'ممر احتفالي حجري ومعالم أثرية منحوتة من الحجر الرملي',
  },
  {
    id: 'saqqara-necropolis',
    number: '٠٨',
    name: 'جبّانة سقارة',
    location: 'إقليم منف، محافظة الجيزة',
    period: 'العصر العتيق حتى العصر المتأخر (نحو ٣٠٠٠–٣٣٢ ق.م)',
    category: 'pyramids',
    shortDescription:
      'الجبّانة الشاسعة لعاصمة منف القديمة، وموطن هرم زوسر المدرّج الذي يمثل أقدم بناء حجري ضخم في التاريخ.',
    fullHistory:
      'صمّم المهندس الملكي إمحوتب نحو عام ٢٦٧٠ ق.م الهرم المدرّج للملك زوسر من الأسرة الثالثة، محولاً عمارة المصاطب الطينية إلى مدرّجات من الحجر الجيري المقطوع. وتضم سقارة على امتداد ثلاثة آلاف عام أهرامات ملكية وسراديب السيرابيوم ومقابر نبلاء منقوشة ببراعة.',
    architecturalHighlight:
      'هرم مدرّج من ست مصاطب حجرية محاط بسور ذي دخلات وبهو أعمدة حجري مضلّع.',
    scholarlyNote:
      'لا تزال أعمال التنقيب في سقارة تكشف سنويًا عن آبار دفن وتوابيت جديدة غير مكتشفة سابقًا.',
    image: '/src/assets/images/crops/hypostyle_capitals.jpg',
    imageAlt: 'أعمدة حجرية شامخة وتيجان منحوتة من التراث المعماري المصري',
  },
  {
    id: 'temple-of-hatshepsut',
    number: '٠٩',
    name: 'معبد حتشبسوت',
    location: 'الدير البحري، البر الغربي بالأقصر',
    period: 'الدولة الحديثة · الأسرة الثامنة عشرة (نحو ١٤٧٩–١٤٥٨ ق.م)',
    category: 'temples',
    shortDescription:
      'معبد جنائزي من الحجر الجيري من ثلاث شرفات متدرجة يندمج بانسجام مذهل تحت منحدرات طيبة العمودية.',
    fullHistory:
      'أمرَت الملكة حتشبسوت ببناء «جسر جسرو» (قدس الأقداس) بإشراف مهندسها سننموت، في ثلاث شرفات عريضة تربطها منحدرات محورية. وتوثق نقوشه الملونة بعثتها البحرية إلى بلاد بونت وقصة ميلادها الإلهي.',
    architecturalHighlight:
      'أروقة متناظرة بأعمدة مشطوفة تتجاوب بصريًا مع الخطوط الرأسية للجبل الطبيعي خلفها.',
    scholarlyNote:
      'تعرضت بعض النقوش والتماثيل للمحو لاحقًا بعد عهد حتشبسوت، وأعيد ترميم أجزاء واسعة منها بواسطة بعثات الصيانة الأثرية.',
    image: '/src/assets/images/hatshepsut_temple_cliffs_1796470681406.jpg',
    imageAlt: 'شرفات معبد حتشبسوت المتدرجة عند سفوح جبال الدير البحري',
  },
  {
    id: 'edfu-temple',
    number: '١٠',
    name: 'معبد إدفو',
    location: 'إدفو، صعيد مصر',
    period: 'العصر اليوناني الروماني · العصر البطلمي (٢٣٧–٥٧ ق.م)',
    category: 'temples',
    shortDescription:
      'أكثر معابد العبادة المصرية القديمة حفظًا على الإطلاق، وقد كُرّس لإله الصقر حورس البحدتي.',
    fullHistory:
      'شُيد معبد حورس في إدفو على مدار ١٨٠ عامًا من عهد بطلميوس الثالث حتى بطلميوس الثاني عشر، وظل مطمورًا تحت الرمال قرونًا طويلة مما حفظ سقفه الحجري وصرحه الشاهق ونقوشه الطقسية الداخلية بحالة استثنائية.',
    architecturalHighlight:
      'صرح مدخل سليم بارتفاع ٣٦ مترًا، وفناء بأعمدة، وقاعتا أعمدة، ومقصورة قدس أقداس من الجرانيت.',
    scholarlyNote:
      'تُعد تواريخ البناء (٢٣٧–٥٧ ق.م) دقيقة على نحو نادر بفضل نصوص التأسيس البطلمية المنقوشة مباشرة على جدران الحرم.',
    image: '/src/assets/images/crops/ramesses_colossi.jpg',
    imageAlt: 'واجهة معبد من الحجر الرملي وتماثيل ملكية منحوتة',
  },
];

export const HISTORICAL_PERIODS_AR: HistoricalPeriod[] = [
  {
    id: 'early-dynastic',
    index: '٠١',
    name: 'العصر العتيق',
    chronology: 'نحو ٣١٠٠–٢٦٨٦ ق.م',
    dynasties: 'الأسرتان الأولى والثانية',
    summary:
      'أرسى توحيد مصر العليا والسفلى نظام الملكية المركزية في منف، وقنّن الكتابة الهيروغليفية المبكرة، وشهد تشييد المقابر الملكية من الطوب اللبن في أبيدوس وسقارة.',
    keyMonuments: ['المقابر الملكية في أبيدوس', 'المصاطب المبكرة في سقارة', 'صلاية نعرمر'],
    culturalMilestone: 'توحيد التاجين وتأسيس الإدارة المركزية للدولة.',
    image: '/src/assets/images/crops/stele_hieroglyphs.jpg',
    imageAlt: 'لوحة حجرية منقوشة تحمل مشاهد ملكية وكتابات هيروغليفية',
  },
  {
    id: 'old-kingdom',
    index: '٠٢',
    name: 'عصر الدولة القديمة',
    chronology: 'نحو ٢٦٨٦–٢١٨١ ق.م',
    dynasties: 'الأسرات الثالثة – السادسة',
    summary:
      'عُرف بعصر بناة الأهرامات، وشهد قفزات هندسية كبرى في نحت الحجر الجيري وبناء الأهرامات، والإدارة الملكية المركزية، وتدوين نصوص الأهرام.',
    keyMonuments: ['هرم زوسر المدرّج', 'أهرامات الجيزة العظيمة', 'تمثال أبو الهول'],
    culturalMilestone: 'الانتقال من مصاطب الطوب اللبن إلى الأهرامات الحجرية المتكاملة.',
    image: '/src/assets/images/giza_pyramids_hero_1796470678424.jpg',
    imageAlt: 'أهرامات الدولة القديمة على هضبة الجيزة',
  },
  {
    id: 'middle-kingdom',
    index: '٠٣',
    name: 'عصر الدولة الوسطى',
    chronology: 'نحو ٢٠٥٥–١٦٥٠ ق.م',
    dynasties: 'الأسرات الحادية عشرة – الرابعة عشرة',
    summary:
      'عقب إعادة توحيد البلاد بقيادة منتوحتب الثاني في طيبة، شهدت مصر نهضة كلاسيكية في الأدب، وواقعية متأملة في النحت الملكي، وتحصينًا للحدود النوبية.',
    keyMonuments: ['مجموعة منتوحتب الثاني الجنائزية', 'المقصورة البيضاء بالكرنك', 'مشروعات الفيوم المائية'],
    culturalMilestone: 'ازدهار الأدب المصري الكلاسيكي والواقعية الهادئة في فن النحت.',
    image: '/src/assets/images/crops/hypostyle_capitals.jpg',
    imageAlt: 'أعمدة الحجر الرملي وتيجانها المنقوشة في معابد طيبة',
  },
  {
    id: 'new-kingdom',
    index: '٠٤',
    name: 'عصر الدولة الحديثة',
    chronology: 'نحو ١٥٥٠–١٠٦٩ ق.م',
    dynasties: 'الأسرات الثامنة عشرة – العشرون',
    summary:
      'العصر الإمبراطوري الذهبي لمصر؛ شهد تشييد المعابد القومية الضخمة في طيبة، والمراسلات الدبلوماسية عبر الشرق الأدنى، ونحت المقابر الملكية في وادي الملوك.',
    keyMonuments: ['معبدا الكرنك والأقصر', 'معبد حتشبسوت', 'أبو سمبل ووادي الملوك'],
    culturalMilestone: 'عهود حتشبسوت وأخناتون وتوت عنخ آمون ورمسيس الثاني.',
    image: '/src/assets/images/hatshepsut_temple_cliffs_1796470681406.jpg',
    imageAlt: 'معبد حتشبسوت المتدرج بالدير البحري من عصر الدولة الحديثة',
  },
  {
    id: 'late-period',
    index: '٠٥',
    name: 'العصر المتأخر',
    chronology: 'نحو ٦٦٤–٣٣٢ ق.م',
    dynasties: 'الأسرات السادسة والعشرون – الحادية والثلاثون',
    summary:
      'حقبة تميّزت بإحياء واعٍ لأساليب الدولة القديمة والوسطى الفنية، رغم تعاقب فترات الاستقلال والحكم الفارسي، مع إنتاج تماثيل متقنة من الأحجار الصلبة.',
    keyMonuments: ['مقابر العصر الصاوي بسقارة', 'الأساسات الأولى لفيلة', 'معبد هيبس بالخارجة'],
    culturalMilestone: 'نهضة فنية إحيائية تحفظ المعايير الكلاسيكية للنحت المصري.',
    image: '/src/assets/images/pharaoh_statue_museum_1796470680111.jpg',
    imageAlt: 'تمثال ملكي مصقول من الجرانيت الداكن ولوحة حجرية منقوشة',
  },
  {
    id: 'greco-roman',
    index: '٠٦',
    name: 'العصر اليوناني الروماني',
    chronology: '٣٣٢ ق.م–٣٩٥ م',
    dynasties: 'الأسرة البطلمية والولاية الرومانية',
    summary:
      'بعد دخول الإسكندر الأكبر مصر، رعى البطالمة والأباطرة الرومان تشييد معابد ضخمة في الصعيد حافظت على الأيقونات المصرية التقليدية بالتوازي مع علوم الإسكندرية.',
    keyMonuments: ['معبد حورس بإدفو', 'معبد إيزيس بفيلة', 'معبدا دندرة وكوم أمبو'],
    culturalMilestone: 'المراسيم ثلاثية اللغات كحجر رشيد واكتمال المعابد البطلمية.',
    image: '/src/assets/images/luxor_temple_colonnade_1796470681177.jpg',
    imageAlt: 'الأعمدة الحجرية المهيبة وساحة المعبد الاحتفالية',
  },
];

export const ARCHITECTURE_ITEMS_AR: ArchitectureItem[] = [
  {
    id: 'arch-pyramids',
    index: '٠١',
    title: 'الأهرامات',
    eraFocus: 'الدولتان القديمة والوسطى',
    material: 'حجر طرة الجيري والجرانيت الأحمر',
    description:
      'صُممت كمعارج شمسية وصروح ملكية أبدية، وتطورت من المصاطب المدرجة في سقارة إلى الأشكال الهندسية الملساء المتوافقة مع الجهات الأصلية.',
    structuralNote: 'أسهمت الممرات المعقودة وحجرات التخفيف الجرانيتية في توزيع الأوزان الهائلة.',
    image: '/src/assets/images/giza_pyramids_hero_1796470678424.jpg',
    imageAlt: 'التكوين الهندسي لأهرامات الجيزة العظيمة',
  },
  {
    id: 'arch-temples',
    index: '٠٢',
    title: 'المعابد الدينية والجنائزية',
    eraFocus: 'الدولة الحديثة – العصر البطلمي',
    material: 'الحجر الرملي النوبي وحجر السلسلة',
    description:
      'انتظمت المعابد وفق محور متدرج من الأفنية المفتوحة المشمسة عبر قاعات الأعمدة الكثيفة وصولاً إلى قدس الأقداس المظلم، محاكاةً لنشأة الكون.',
    structuralNote: 'عوارض حجرية متراصة ترتكز على تيجان البردي واللوتس.',
    image: '/src/assets/images/karnak_temple_hypostyle_1796470679151.jpg',
    imageAlt: 'أعمدة الحجر الرملي في قاعة الأعمدة الكبرى بالكرنك',
  },
  {
    id: 'arch-obelisks',
    index: '٠٣',
    title: 'المسلات المونوليثية',
    eraFocus: 'الدولتان الوسطى والحديثة',
    material: 'جرانيت أسوان الوردي',
    description:
      'قُطعت المسلات ككتلة واحدة من الجرانيت الوردي وتُوّجت بقمة هرمية مكسوة بالإلكتروم، لتقف أزواجًا أمام صروح المعابد رمزًا لأشعة الشمس المتحجرة.',
    structuralNote: 'نُحتت بمطارق الديوريت ورُفعت فوق قواعدها عبر منحدرات رملية.',
    image: '/src/assets/images/luxor_temple_colonnade_1796470681177.jpg',
    imageAlt: 'المسلة الجرانيتية القائمة أمام صرح معبد الأقصر',
  },
  {
    id: 'arch-tombs',
    index: '٠٤',
    title: 'المقابر الملكية المنحوتة في الصخر',
    eraFocus: 'الدولة الحديثة',
    material: 'الحجر الجيري الطيبي وملاط الجبس',
    description:
      'وفرت الممرات العميقة المحفورة في جروف الصحراء الحماية للمدافن الملكية، مع تهيئة قاعات مرسومة للشعائر والنصوص الجنائزية.',
    structuralNote: 'حُفرت وفق طبقات الصخر الطبيعية ودُعمت بأعمدة صخرية متصلة.',
    image: '/src/assets/images/hatshepsut_temple_cliffs_1796470681406.jpg',
    imageAlt: 'المنحدرات الجيرية في طيبة الحاضنة للمجمعات الجنائزية الملكية',
  },
  {
    id: 'arch-statues',
    index: '٠٥',
    title: 'التماثيل الصرحية الضخمة',
    eraFocus: 'الدولة القديمة – الدولة الحديثة',
    material: 'الجرانوديوريت والكوارتزيت والحجر الرملي',
    description:
      'أُدمجت التماثيل الملكية العملاقة مباشرة في واجهات المعابد والجبال الصخرية لإبراز الثبات الكوني وفق شبكات تناسب هندسية صارمة.',
    structuralNote: 'ثُبتت الأجزاء الحجرية الثقيلة بأعمدة ظهر متصلة تمنع الكسر الجانبي.',
    image: '/src/assets/images/abu_simbel_facade_1796470680439.jpg',
    imageAlt: 'تماثيل ملكية جالسة ضخمة منحوتة في صخر أبو سمبل',
  },
  {
    id: 'arch-hieroglyphs',
    index: '٠٦',
    title: 'النقوش الهيروغليفية',
    eraFocus: 'جميع العصور الفرعونية والبطلمية',
    material: 'نقش غائر وبارز في الحجر بأصباغ معدنية',
    description:
      'بدمج العلامات الصوتية والمخصصات والرموز، حوّلت النقوش الجدران المعمارية إلى سجلات تاريخية وطقسية خالدة.',
    structuralNote: 'قاوم النقش الغائر العميق وهج شمس الصحراء على الجدران الخارجية.',
    image: '/src/assets/images/crops/stele_hieroglyphs.jpg',
    imageAlt: 'تفصيل قريب لصفوف الهيروغليفية الغائرة على لوحة حجرية',
  },
];

export const PHARAOHS_AND_TREASURES_AR: PharaohTreasure[] = [
  {
    id: 'tutankhamun',
    title: 'توت عنخ آمون',
    roleOrCategory: 'ملك من الأسرة الثامنة عشرة · نحو ١٣٣٢–١٣٢٣ ق.م',
    era: 'الدولة الحديثة',
    summary:
      'اعتلى العرش طفلاً بعد حقبة العمارنة وأعاد إحياء العبادات التقليدية في منف وطيبة. كشفت مقبرته شبه الكاملة (KV62) عام ١٩٢٢ على يد هوارد كارتر عن أكثر من ٥٠٠٠ قطعة جنائزية.',
    provenanceNote: 'تُعرض مقتنياته الجنائزية في المتحف المصري الكبير بالجيزة.',
    image: '/src/assets/images/pharaoh_statue_museum_1796470680111.jpg',
    imageAlt: 'تمثال ملكي فرعوني في إضاءة متحفية هادئة',
  },
  {
    id: 'ramses-ii',
    title: 'رمسيس الثاني',
    roleOrCategory: 'ملك من الأسرة التاسعة عشرة · نحو ١٢٧٩–١٢١٣ ق.م',
    era: 'الدولة الحديثة',
    summary:
      'يُعد من أطول ملوك مصر حكمًا، وأشرف على مشروعات معمارية هائلة من بر رعمسيس في الدلتا إلى أبو سمبل في النوبة، كما أبرم واحدة من أقدم معاهدات السلام المكتوبة في التاريخ مع الحيثيين.',
    provenanceNote: 'تتجلى إنجازاته المعمارية في الكرنك والأقصر والرامسيوم وأبو سمبل.',
    image: '/src/assets/images/crops/ramesses_colossi.jpg',
    imageAlt: 'التماثيل الصخرية الضخمة للملك رمسيس الثاني في أبو سمبل',
  },
  {
    id: 'hatshepsut',
    title: 'حتشبسوت',
    roleOrCategory: 'ملكة فرعونية من الأسرة الثامنة عشرة · نحو ١٤٧٩–١٤٥٨ ق.م',
    era: 'الدولة الحديثة',
    summary:
      'حكمت بألقاب الفرعون الكاملة ورعت حقبة مزدهرة من التجارة عبر البحر الأحمر، وأقامت مسلتين من الجرانيت بالكرنك، وشيدت معبدها الجنائزي المتدرج في الدير البحري.',
    provenanceNote: 'تراثها المعماري محفوظ في الدير البحري ومعبد الكرنك.',
    image: '/src/assets/images/hatshepsut_temple_cliffs_1796470681406.jpg',
    imageAlt: 'المعبد الجنائزي للملكة حتشبسوت أسفل جبال الدير البحري',
  },
  {
    id: 'akhenaten',
    title: 'أخناتون',
    roleOrCategory: 'ملك من الأسرة الثامنة عشرة · نحو ١٣٥٣–١٣٣٦ ق.م',
    era: 'الدولة الحديثة (فترة العمارنة)',
    summary:
      'تولّى الحكم باسم أمنحتب الرابع ثم أسس عاصمة جديدة في أخيتاتون (تل العمارنة)، وركّز العبادة حول قرص الشمس آتون مما أفرز أسلوبًا فنيًا تعبيريًا متفردًا.',
    provenanceNote: 'كُشف عن نقوش العمارنة ولوحات الحدود في مصر الوسطى والكرنك.',
    image: '/src/assets/images/crops/stele_hieroglyphs.jpg',
    imageAlt: 'لوحة حجرية منقوشة توثق القرابين الملكية والنصوص الهيروغليفية',
  },
  {
    id: 'golden-artifacts',
    title: 'الحِرَف الجنائزية الملكية',
    roleOrCategory: 'تصنيف أثري · الذهب واللازورد والعقيق',
    era: 'الدولتان الوسطى والحديثة',
    summary:
      'قدّس الصائغ المصري الذهب باعتباره «جسد الآلهة غير القابل للفناء»، وجمع بين الصفائح المطروقة والتطعيم بالأحجار شبه الكريمة لصناعة القلائد والصدريات والتوابيت الملكية.',
    provenanceNote: 'استُخرجت مجموعات بارزة من مقبرة KV62 ودهشور وتانيس.',
    image: '/src/assets/images/karnak_temple_hypostyle_1796470679151.jpg',
    imageAlt: 'أروقة المعبد المضيئة بنور دافئ يستحضر التراث الملكي المقدس',
  },
  {
    id: 'royal-statuary',
    title: 'التماثيل الملكية واللوحات الحجرية',
    roleOrCategory: 'تصنيف أثري · الجرانوديوريت والبازلت',
    era: 'الدولة القديمة – العصر المتأخر',
    summary:
      'نُحتت من أحجار صلبة جُلبت من أسوان ووادي الحمامات لتكون وعاءً أبديًا لروح الملك، فيما خلدت اللوحات الحجرية المنقوشة المراسيم الملكية والأوقاف الدينية.',
    provenanceNote: 'محفوظة ضمن المجموعات الوطنية في القاهرة والجيزة والأقصر.',
    image: '/src/assets/images/crops/avenue_sphinxes.jpg',
    imageAlt: 'تماثيل الكباش الحجرية المصطفة في الطريق الاحتفالي بالأقصر',
  },
];

export const GALLERY_ITEMS_AR: (GalleryItem & { categoryLabel: string })[] = [
  {
    id: 'gal-1',
    figureNumber: 'شكل ٠١',
    title: 'هضبة الجيزة عند الساعة الذهبية',
    category: 'Pyramids',
    categoryLabel: 'الأهرامات',
    location: 'الجيزة، القاهرة الكبرى',
    caption: 'أهرامات خوفو وخفرع ومنكاورع مصطفة على حافة الهضبة الصحراوية الغربية.',
    image: '/src/assets/images/giza_pyramids_hero_1796470678424.jpg',
    imageAlt: 'منظر بانورامي لأهرامات الجيزة الثلاثة',
  },
  {
    id: 'gal-2',
    figureNumber: 'شكل ٠٢',
    title: 'أشعة الشمس في قاعة الأعمدة الكبرى',
    category: 'Temples',
    categoryLabel: 'المعابد',
    location: 'الكرنك، الأقصر',
    caption: 'ضوء ما بعد الظهيرة يتسلل عبر نوافذ الحجر العلوية نحو أعمدة البردي المنقوشة.',
    image: '/src/assets/images/karnak_temple_hypostyle_1796470679151.jpg',
    imageAlt: 'أشعة الشمس داخل قاعة الأعمدة الكبرى في الكرنك',
  },
  {
    id: 'gal-3',
    figureNumber: 'شكل ٠٣',
    title: 'المعبد الكبير لرمسيس الثاني',
    category: 'Statues',
    categoryLabel: 'التماثيل',
    location: 'أبو سمبل، أسوان',
    caption: 'أربعة تماثيل جالسة عملاقة منحوتة في الحجر الرملي النوبي المطل على بحيرة ناصر.',
    image: '/src/assets/images/abu_simbel_facade_1796470680439.jpg',
    imageAlt: 'الواجهة الصخرية لمعبد أبو سمبل',
  },
  {
    id: 'gal-4',
    figureNumber: 'شكل ٠٤',
    title: 'تمثال ملكي من الجرانيت الداكن ولوحة حجرية',
    category: 'Statues',
    categoryLabel: 'التماثيل',
    location: 'مجموعة متحفية، مصر',
    caption: 'تمثال نصفي ملكي بتاج النمس إلى جانب لوحة قرابين جيرية منقوشة بدقة.',
    image: '/src/assets/images/pharaoh_statue_museum_1796470680111.jpg',
    imageAlt: 'تمثال فرعوني من الجرانيت الداكن ولوحة هيروغليفية',
  },
  {
    id: 'gal-5',
    figureNumber: 'شكل ٠٥',
    title: 'صرح معبد الأقصر عند الغسق',
    category: 'Temples',
    categoryLabel: 'المعابد',
    location: 'الأقصر، البر الشرقي',
    caption: 'إضاءة الصرح الأول والمسلة الجرانيتية فوق طريق الكباش الاحتفالي.',
    image: '/src/assets/images/luxor_temple_colonnade_1796470681177.jpg',
    imageAlt: 'واجهة معبد الأقصر المضاءة وطريق الكباش عند الغسق',
  },
  {
    id: 'gal-6',
    figureNumber: 'شكل ٠٦',
    title: 'شرفات الدير البحري',
    category: 'Landscapes',
    categoryLabel: 'المناظر الطبيعية',
    location: 'البر الغربي، الأقصر',
    caption: 'معبد حتشبسوت الجنائزي متكئًا أسفل المنحدرات الجيرية الشاهقة لطيبة.',
    image: '/src/assets/images/hatshepsut_temple_cliffs_1796470681406.jpg',
    imageAlt: 'أروقة معبد حتشبسوت المتدرجة أسفل المنحدرات الجبلية',
  },
  {
    id: 'gal-7',
    figureNumber: 'شكل ٠٧',
    title: 'صفوف الهيروغليفية الغائرة',
    category: 'Hieroglyphics',
    categoryLabel: 'الهيروغليفية',
    location: 'لوحة أثرية أرشيفية',
    caption: 'تفصيل نحتي يظهر مشاهد القرابين وأعمدة الخط الهيروغليفي الكلاسيكي.',
    image: '/src/assets/images/crops/stele_hieroglyphs.jpg',
    imageAlt: 'لقطة مقربة للنقوش الهيروغليفية على لوحة حجرية',
  },
  {
    id: 'gal-8',
    figureNumber: 'شكل ٠٨',
    title: 'طريق الكباش الاحتفالي',
    category: 'Statues',
    categoryLabel: 'التماثيل',
    location: 'طيبة، صعيد مصر',
    caption: 'صفوف من التماثيل الحجرية تحيط بالمسار الاحتفالي الرابط بين الكرنك والأقصر.',
    image: '/src/assets/images/crops/avenue_sphinxes.jpg',
    imageAlt: 'صفوف التماثيل الحجرية على جانبي الطريق الاحتفالي',
  },
  {
    id: 'gal-9',
    figureNumber: 'شكل ٠٩',
    title: 'تيجان الحجر الرملي المنقوشة',
    category: 'Hieroglyphics',
    categoryLabel: 'الهيروغليفية',
    location: 'مجمع معابد الكرنك',
    caption: 'أبدان الأعمدة العليا الحاملة للخراطيش الملكية والزخارف الشمسية.',
    image: '/src/assets/images/crops/hypostyle_capitals.jpg',
    imageAlt: 'الأعمدة الحجرية العليا والنقوش الهيروغليفية في الكرنك',
  },
  {
    id: 'gal-10',
    figureNumber: 'شكل ١٠',
    title: 'أفق الصحراء الغربية',
    category: 'Landscapes',
    categoryLabel: 'المناظر الطبيعية',
    location: 'جبّانة الجيزة',
    caption: 'تكوينات جيرية متدرجة ترتسم في أفق هضبة الصحراء المشمسة.',
    image: '/src/assets/images/crops/giza_horizon.jpg',
    imageAlt: 'الأهرامات البعيدة عبر أفق الصحراء',
  },
];

export const PHOTOSHOP_COMPARISONS_AR: PhotoshopComparison[] = [
  {
    id: 'ps-01',
    plateNumber: 'اللوحة ٠١',
    title: 'أهرامات الجيزة العظيمة',
    location: 'هضبة الجيزة',
    techniqueCategory: 'السطوع والتباين وزيادة الحدة',
    techniqueSummary:
      'تعزيز الفصل اللوني لكتل الحجر الجيري المضاءة بالشمس عبر ضبط المستويات والتباين واستعادة الحيوية وتطبيق مرشح زيادة الحدة لإبراز الملمس الحجري.',
    workflowSteps: [
      'طبقة تعديل Brightness / Contrast (+7 سطوع، +20 تباين)',
      'ضبط Vibrance / Saturation لاستعادة دفء رمال الصحراء (+15%)',
      'مرشح Unsharp Mask لإبراز تفاصيل البناء الجيري بوضوح',
    ],
    originalImage: '/src/assets/images/ba/image1_giza_pyramids.jpg',
    editedImage: '/src/assets/images/ba/image1_giza_pyramids_edited.jpg',
    originalCaption: 'اللقطة الوثائقية الطبيعية الأصلية',
    editedCaption: 'بعد المعالجة: تحسين التباين والدفء وحدّة التفاصيل الحجرية',
    psdReference: 'photoshop/image1.psd',
  },
  {
    id: 'ps-02',
    plateNumber: 'اللوحة ٠٢',
    title: 'قاعة الأعمدة بمعبد الكرنك',
    location: 'الأقصر، البر الشرقي',
    techniqueCategory: 'تصحيح الألوان والإضاءة الديناميكية',
    techniqueSummary:
      'موازنة الظلال الداخلية العميقة مع حزم الضوء الذهبية عبر معايرة النقطتين السوداء والبيضاء في Levels ورفع الإضاءة الوسطى وتدفئة درجات الحجر.',
    workflowSteps: [
      'طبقة Levels: ضبط النقطة السوداء 5% والبيضاء 95% والجاما 1.12',
      'تصحيح Color Balance لتدفئة إضاءة الحجر الرملي',
      'زيادة الحدة الموضعية على النقوش الهيروغليفية الغائرة',
    ],
    originalImage: '/src/assets/images/ba/image2_karnak_temple.jpg',
    editedImage: '/src/assets/images/ba/image2_karnak_temple_edited.jpg',
    originalCaption: 'الصورة المعمارية الداخلية الأصلية',
    editedCaption: 'بعد المعالجة: تصحيح المدى اللوني وتدفئة حزم الشمس',
    psdReference: 'photoshop/image2.psd',
  },
  {
    id: 'ps-03',
    plateNumber: 'اللوحة ٠٣',
    title: 'واجهة معبد أبو سمبل',
    location: 'بحيرة ناصر، النوبة',
    techniqueCategory: 'القص وتحسين التكوين البصري',
    techniqueSummary:
      'إعادة تأطير المشهد الصخري الواسع وفق قاعدة الأثلاث لاستبعاد العناصر الجانبية المشتتة وتركيز الثقل البصري على التماثيل الأربعة الضخمة لرمسيس الثاني.',
    workflowSteps: [
      'أداة القص (Crop): اقتصاص مركز بنسبة 74% لإبراز الواجهة الصرحية',
      'ضبط استقامة الأفق وتوازن الكتل البصرية',
      'تحسين التباين وتشبّع الحجر الرملي',
    ],
    originalImage: '/src/assets/images/ba/image3_abu_simbel.jpg',
    editedImage: '/src/assets/images/ba/image3_abu_simbel_edited.jpg',
    originalCaption: 'الإطار الجبلي الواسع الأصلي قبل القص',
    editedCaption: 'بعد المعالجة: قص معماري مركّز وإضاءة متوازنة',
    psdReference: 'photoshop/image3.psd',
  },
  {
    id: 'ps-04',
    plateNumber: 'اللوحة ٠٤',
    title: 'تمثال ملكي فرعوني',
    location: 'مجموعة متحفية',
    techniqueCategory: 'عزل العنصر وتخفيف الخلفية',
    techniqueSummary:
      'عزل التمثال النصفي الجرانيتي عبر تأطير محكم وقناع تظليل شعاعي متدرج يهدئ جدران القاعة المشتتة ويبرز إضاءة النحت وتفاصيل تاج النمس.',
    workflowSteps: [
      'عزل التمثال وتحديد الإطار باستخدام Layer Mask',
      'إضافة قناع تعتيم شعاعي ناعم للخلفية لإبراز العمق المتحفي',
      'توضيح تفاصيل الجرانيت والياقة الملكية المنقوشة',
    ],
    originalImage: '/src/assets/images/ba/image4_egyptian_statue.jpg',
    editedImage: '/src/assets/images/ba/image4_egyptian_statue_edited.jpg',
    originalCaption: 'الإطار المتحفي الأصلي مع إضاءة الجدار الخلفي',
    editedCaption: 'بعد المعالجة: بورتريه معزول بخلفية متحفية داكنة',
    psdReference: 'photoshop/image4.psd',
  },
  {
    id: 'ps-05',
    plateNumber: 'اللوحة ٠٥',
    title: 'أروقة معبد الأقصر',
    location: 'الأقصر، البر الشرقي',
    techniqueCategory: 'التدرج اللوني السينمائي وضبط التباين',
    techniqueSummary:
      'تطبيق معالجة لونية ثنائية الدرجات تفصل بين زرقة السماء المسائية العميقة ودفء الإضاءة الذهبية على الحجر الرملي مع تعزيز عمق الظلال.',
    workflowSteps: [
      'معالجة Curves & Color Grading: درجات ذهبية دافئة مقابل سماء نيلية عميقة',
      'رفع التباين (+22) مع الحفاظ على تفاصيل صفوف الكباش',
      'معايرة النهايات اللونية لإخراج طباعي متحفي متقن',
    ],
    originalImage: '/src/assets/images/ba/image5_luxor_temple.jpg',
    editedImage: '/src/assets/images/ba/image5_luxor_temple_edited.jpg',
    originalCaption: 'صورة الغسق الأصلية',
    editedCaption: 'بعد المعالجة: تدرج لوني للشفق وعمق تبايني بارز',
    psdReference: 'photoshop/image5.psd',
  },
];
