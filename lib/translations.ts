export type Language = 'en' | 'fr' | 'ru' | 'ar';

export const defaultLanguage: Language = 'en';

export const translations = {
  en: {
    nav: {
      story: 'Story',
      experience: 'Experience',
      skills: 'Skills',
      gallery: 'Gallery',
      contact: 'Contact',
      bookCall: 'Book a Free Call',
    },
    hero: {
      badge: 'New AI Automation Ally',
      line1: 'Designing the',
      line2: 'Future of Brands',
      line3: 'with AI & Human Creativity.',
      subtitle:
        '5+ years of international experience across the UAE, Russia, and Cameroon. Bridging high-end design with AI-powered execution through Brand Identity, Digital Marketing, and UI/UX.',
      ctaPrimary: 'Book A Free Call',
      ctaSecondary: 'Learn More',
    },
    experience: {
      title: 'Experience',
      subtitle: 'A journey across three continents, delivering measurable impact.',
      companies: [
        {
          name: 'Tactix Marketing',
          location: 'Abu Dhabi, UAE',
          role: 'Brand Identity & Digital Strategy',
          period: '2023 — Present',
          achievements: [
            'Drove a 32% boost in social media engagement through data-driven creative campaigns.',
            'Led end-to-end brand identity projects for government and luxury clients.',
          ],
        },
        {
          name: 'Megacom Media',
          location: 'Dubai, UAE',
          role: 'Digital Marketing & UI/UX Design',
          period: '2021 — 2023',
          achievements: [
            'Designed and deployed omnichannel marketing funnels for fintech and real estate.',
            'Built design systems in Figma adopted across 5+ product teams.',
          ],
        },
        {
          name: 'Lite Agency',
          location: 'Moscow, Russia',
          role: 'Creative Lead & Brand Designer',
          period: '2019 — 2021',
          achievements: [
            'Crafted visual identities for international startups entering the CIS market.',
            'Introduced automated design-to-code workflows reducing delivery time by 40%.',
          ],
        },
      ],
      keyAchievement: '32% Boost in Social Media Engagement',
    },
    skills: {
      title: 'Skills & Stack',
      subtitle:
        'A fusion of design mastery and AI-driven automation for modern brands.',
      categories: [
        {
          title: 'Design',
          items: [
            'Adobe Photoshop',
            'Adobe Illustrator',
            'Adobe InDesign',
            'Figma',
          ],
        },
        {
          title: 'Automation & AI',
          items: ['n8n', 'Vapi', 'ElevenLabs'],
        },
        {
          title: 'No-Code',
          items: ['Stitch', 'Antigravity'],
        },
      ],
    },
    vapi: {
      title: 'Voice AI Integration',
      subtitle:
        'Experience the future of client interaction — a Voice AI agent powered by Vapi, ready to qualify leads and book meetings 24/7.',
      cta: 'Try the Demo',
      placeholder: 'Coming soon: Ask the AI anything about working together.',
    },
    gallery: {
      title: 'Resin Art Gallery',
      subtitle:
        'A curated collection of original resin artworks — where chemistry meets visual storytelling.',
    },
    testimonials: {
      title: 'What Clients Say',
      subtitle:
        'Real feedback from brands and partners across the UAE, Russia, and beyond.',
    },
    contact: {
      title: 'Let\'s Build Something Iconic',
      subtitle:
        'Based in Abu Dhabi, serving clients across the UAE, GCC, and globally.',
      email: 'loic.ndonald@outlook.fr',
      phone: '+971 50 988 5981',
      location: 'Abu Dhabi, UAE',
      availability: 'Available for new projects',
    },
    footer: {
      rights: '© 2025 Donald Fonkou. All rights reserved.',
      crafted: 'Crafted with Vibe Coding.',
    },
  },
  fr: {
    nav: {
      story: 'Parcours',
      experience: 'Expérience',
      skills: 'Compétences',
      gallery: 'Galerie',
      contact: 'Contact',
      bookCall: 'Réserver un Appel',
    },
    hero: {
      badge: 'Nouvel Allié IA & Automatisation',
      line1: 'Concevoir le',
      line2: 'Futur des Marques',
      line3: 'avec l\'IA et la Créativité Humaine.',
      subtitle:
        'Plus de 5 ans d\'expérience internationale aux Émirats, en Russie et au Cameroun. Je relie le design haut de gamme à l\'exécution IA : Identité de Marque, Marketing Digital et UI/UX.',
      ctaPrimary: 'Réserver un Appel Gratuit',
      ctaSecondary: 'En Savoir Plus',
    },
    experience: {
      title: 'Expérience',
      subtitle:
        'Un parcours sur trois continents, avec un impact mesurable.',
      companies: [
        {
          name: 'Tactix Marketing',
          location: 'Abu Dhabi, ÉAU',
          role: 'Identité de Marque & Stratégie Digitale',
          period: '2023 — Présent',
          achievements: [
            'Augmentation de 32% de l\'engagement sur les réseaux sociaux grâce à des campagnes créatives data-driven.',
            'Direction de projets d\'identité visuelle pour des clients gouvernementaux et de luxe.',
          ],
        },
        {
          name: 'Megacom Media',
          location: 'Dubaï, ÉAU',
          role: 'Marketing Digital & UI/UX Design',
          period: '2021 — 2023',
          achievements: [
            'Conception et déploiement de funnels marketing omnicanaux pour la fintech et l\'immobilier.',
            'Création de design systems Figma adoptés par plus de 5 équipes produit.',
          ],
        },
        {
          name: 'Lite Agency',
          location: 'Moscou, Russie',
          role: 'Directeur Créatif & Brand Designer',
          period: '2019 — 2021',
          achievements: [
            'Création d\'identités visuelles pour des startups internationales sur le marché CIS.',
            'Introduction de workflows design-to-code automatisés réduisant les délais de 40%.',
          ],
        },
      ],
      keyAchievement: '+32% d\'Engagement sur les Réseaux Sociaux',
    },
    skills: {
      title: 'Compétences & Stack',
      subtitle:
        'Une fusion de maîtrise du design et d\'automatisation IA pour les marques modernes.',
      categories: [
        {
          title: 'Design',
          items: [
            'Adobe Photoshop',
            'Adobe Illustrator',
            'Adobe InDesign',
            'Figma',
          ],
        },
        {
          title: 'Automatisation & IA',
          items: ['n8n', 'Vapi', 'ElevenLabs'],
        },
        {
          title: 'No-Code',
          items: ['Stitch', 'Antigravity'],
        },
      ],
    },
    vapi: {
      title: 'Intégration Voice AI',
      subtitle:
        'Découvrez le futur de l\'interaction client — un agent vocal IA propulsé par Vapi, prêt à qualifier vos leads et réserver vos rendez-vous 24h/24.',
      cta: 'Essayer la Démo',
      placeholder:
        'Bientôt disponible : Posez toutes vos questions sur une collaboration.',
    },
    gallery: {
      title: 'Galerie d\'Art en Résine',
      subtitle:
        'Une collection d\'œuvres originales en résine — là où la chimie rencontre le storytelling visuel.',
    },
    testimonials: {
      title: 'Ce Que Disent les Clients',
      subtitle:
        'Retours authentiques de marques et partenaires aux Émirats, en Russie et au-delà.',
    },
    contact: {
      title: 'Créons Quelque Chose d\'Iconique',
      subtitle:
        'Basé à Abu Dhabi, au service de clients aux Émirats, dans le Golfe et dans le monde.',
      email: 'loic.ndonald@outlook.fr',
      phone: '+971 50 988 5981',
      location: 'Abu Dhabi, ÉAU',
      availability: 'Disponible pour nouveaux projets',
    },
    footer: {
      rights: '© 2025 Donald Fonkou. Tous droits réservés.',
      crafted: 'Conçu avec Vibe Coding.',
    },
  },
  ru: {
    nav: {
      story: 'Путь',
      experience: 'Опыт',
      skills: 'Навыки',
      gallery: 'Галерея',
      contact: 'Контакт',
      bookCall: 'Забронировать Звонок',
    },
    hero: {
      badge: 'Новый Союзник ИИ и Автоматизации',
      line1: 'Проектируя',
      line2: 'Будущее Брендов',
      line3: 'с ИИ и Человеческим Творчеством.',
      subtitle:
        'Более 5 лет международного опыта в ОАЭ, России и Камеруне. Соединяю премиальный дизайн с ИИ-исполнением: айдентика, digital-маркетинг и UI/UX.',
      ctaPrimary: 'Бесплатный Звонок',
      ctaSecondary: 'Узнать Больше',
    },
    experience: {
      title: 'Опыт',
      subtitle: 'Путь через три континента с измеримым результатом.',
      companies: [
        {
          name: 'Tactix Marketing',
          location: 'Абу-Даби, ОАЭ',
          role: 'Айдентика & Digital Стратегия',
          period: '2023 — Настоящее',
          achievements: [
            'Рост вовлеченности в соцсетях на 32% через data-driven креативные кампании.',
            'Руководство проектами айдентики для правительственных и luxury клиентов.',
          ],
        },
        {
          name: 'Megacom Media',
          location: 'Дубай, ОАЭ',
          role: 'Digital Маркетинг & UI/UX Дизайн',
          period: '2021 — 2023',
          achievements: [
            'Дизайн и запуск омниканальных маркетинговых воронок для fintech и недвижимости.',
            'Создание дизайн-систем в Figma, принятых 5+ продуктовыми командами.',
          ],
        },
        {
          name: 'Lite Agency',
          location: 'Москва, Россия',
          role: 'Креативный Руководитель & Brand Designer',
          period: '2019 — 2021',
          achievements: [
            'Разработка визуальной айдентики для международных стартапов на рынке СНГ.',
            'Внедрение автоматизированных design-to-code workflow, сокративших сроки на 40%.',
          ],
        },
      ],
      keyAchievement: '+32% к Вовлеченности в Соцсетях',
    },
    skills: {
      title: 'Навыки & Стек',
      subtitle:
        'Слияние дизайн-мастерства и ИИ-автоматизации для современных брендов.',
      categories: [
        {
          title: 'Дизайн',
          items: [
            'Adobe Photoshop',
            'Adobe Illustrator',
            'Adobe InDesign',
            'Figma',
          ],
        },
        {
          title: 'Автоматизация & ИИ',
          items: ['n8n', 'Vapi', 'ElevenLabs'],
        },
        {
          title: 'No-Code',
          items: ['Stitch', 'Antigravity'],
        },
      ],
    },
    vapi: {
      title: 'Интеграция Voice AI',
      subtitle:
        'Почувствуйте будущее клиентского взаимодействия — голосовой ИИ-агент на базе Vapi, готовый квалифицировать лиды и бронировать встречи 24/7.',
      cta: 'Попробовать Демо',
      placeholder:
        'Скоро: задайте ИИ любой вопрос о сотрудничестве.',
    },
    gallery: {
      title: 'Галерея Резинового Искусства',
      subtitle:
        'Кураторская коллекция оригинальных резиновых работ — где химия встречает визуальный сторителлинг.',
    },
    testimonials: {
      title: 'Отзывы Клиентов',
      subtitle:
        'Реальные отзывы от брендов и партнеров из ОАЭ, России и не только.',
    },
    contact: {
      title: 'Создадим Что-то Иконичное',
      subtitle:
        'Базируюсь в Абу-Даби, работаю с клиентами в ОАЭ, GCC и по всему миру.',
      email: 'loic.ndonald@outlook.fr',
      phone: '+971 50 988 5981',
      location: 'Абу-Даби, ОАЭ',
      availability: 'Открыт для новых проектов',
    },
    footer: {
      rights: '© 2025 Дональд Фонку. Все права защищены.',
      crafted: 'Создано с Vibe Coding.',
    },
  },
  ar: {
    nav: {
      story: 'المسيرة',
      experience: 'الخبرة',
      skills: 'المهارات',
      gallery: 'المعرض',
      contact: 'تواصل',
      bookCall: 'احجز مكالمة مجانية',
    },
    hero: {
      badge: 'حليف جديد في الأتمتة بالذكاء الاصطناعي',
      line1: 'تصميم',
      line2: 'مستقبل العلامات التجارية',
      line3: 'بالذكاء الاصطناعي والإبداع البشري.',
      subtitle:
        'أكثر من 5 سنوات من الخبرة الدولية في الإمارات وروسيا والكاميرون. أربط بين التصميم الراقي والتنفيذ المدعوم بالذكاء الاصطناعي من خلال هوية العلامة التجارية والتسويق الرقمي وتجربة المستخدم.',
      ctaPrimary: 'احجز مكالمة مجانية',
      ctaSecondary: 'اعرف المزيد',
    },
    experience: {
      title: 'الخبرة',
      subtitle: 'رحلة عبر ثلاث قارات مع تأثير قابل للقياس.',
      companies: [
        {
          name: 'Tactix Marketing',
          location: 'أبوظبي، الإمارات',
          role: 'هوية العلامة & الاستراتيجية الرقمية',
          period: '2023 — الحاضر',
          achievements: [
            'تحقيق زيادة 32% في التفاعل على وسائل التواصل الاجتماعي من خلال حملات إبداعية قائمة على البيانات.',
            'قيادة مشاريع هوية العلامة التجارية من البداية إلى النهاية لعملاء حكوميين وفاخرين.',
          ],
        },
        {
          name: 'Megacom Media',
          location: 'دبي، الإمارات',
          role: 'التسويق الرقمي & تصميم UI/UX',
          period: '2021 — 2023',
          achievements: [
            'تصميم ونشر قمع تسويقي متعدد القنوات للتقنية المالية والعقارات.',
            'بناء أنظمة تصميم في Figma تم اعتمادها من قبل أكثر من 5 فرق منتج.',
          ],
        },
        {
          name: 'Lite Agency',
          location: 'موسكو، روسيا',
          role: 'المدير الإبداعي & مصمم العلامة',
          period: '2019 — 2021',
          achievements: [
            'صياغة هويات بصرية للشركات الناشئة الدولية الداخلة إلى سوق رابطة الدول المستقلة.',
            'إدخال سير عمل أتمتة من التصميم إلى الكود مما قلل وقت التسليم بنسبة 40%.',
          ],
        },
      ],
      keyAchievement: 'زيادة 32% في التفاعل على وسائل التواصل الاجتماعي',
    },
    skills: {
      title: 'المهارات والأدوات',
      subtitle:
        'دمج إتقان التصميم والأتمتة المدفوعة بالذكاء الاصطناعي للعلامات التجارية الحديثة.',
      categories: [
        {
          title: 'التصميم',
          items: [
            'Adobe Photoshop',
            'Adobe Illustrator',
            'Adobe InDesign',
            'Figma',
          ],
        },
        {
          title: 'الأتمتة والذكاء الاصطناعي',
          items: ['n8n', 'Vapi', 'ElevenLabs'],
        },
        {
          title: 'No-Code',
          items: ['Stitch', 'Antigravity'],
        },
      ],
    },
    vapi: {
      title: 'تكامل الذكاء الاصطناعي الصوتي',
      subtitle:
        'جرب مستقبل التفاعل مع العملاء — وكيل صوتي بالذكاء الاصطناعي مدعوم من Vapi، جاهز لتأهيل العملاء المحتملين وحجز الاجتماعات على مدار الساعة.',
      cta: 'جرب العرض التوضيحي',
      placeholder:
        'قريباً: اسأل الذكاء الاصطناعي أي سؤال عن العمل معنا.',
    },
    gallery: {
      title: 'معرض فن الراتنج',
      subtitle:
        'مجموعة من أعمال الراتنج الأصلية — حيث تلتقي الكيمياء بالسرد البصري.',
    },
    testimonials: {
      title: 'آراء العملاء',
      subtitle:
        'تقييمات حقيقية من العلامات التجارية والشركاء في الإمارات وروسيا وخارجهما.',
    },
    contact: {
      title: 'لنبني شيئاً أيقونياً',
      subtitle:
        'مقيم في أبوظبي، أخدم العملاء في الإمارات ودول الخليج وعالمياً.',
      email: 'loic.ndonald@outlook.fr',
      phone: '+971 50 988 5981',
      location: 'أبوظبي، الإمارات',
      availability: 'متاح للمشاريع الجديدة',
    },
    footer: {
      rights: '© 2025 دونالد فونكو. جميع الحقوق محفوظة.',
      crafted: 'مصمم بـ Vibe Coding.',
    },
  },
} as const;

export type Translations = typeof translations.en;
