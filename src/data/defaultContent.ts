import {
  CLIENTS,
  FAQS,
  PILLARS,
  REGIONS,
  ROADMAP,
  SERVICES,
  WORK_CASES,
  type CaseStudy,
  type ClientItem,
  type FaqItem,
  type RoadmapStep,
  type ServiceItem,
} from './avenoreData';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface StatItem {
  num: string;
  value: string;
  label: BilingualText;
  sub: BilingualText;
}

export interface PillarItem {
  key: string;
  title: BilingualText;
  desc: BilingualText;
}

export interface RegionItem {
  country: BilingualText;
  city: BilingualText;
  code: string;
  x: number;
  y: number;
}

export interface ArticleItem {
  id: string;
  slug: string;
  status: 'published' | 'draft';
  category: BilingualText;
  date: string;
  readTime: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  content: { en: string[]; ar: string[] };
  coverImage?: string;
  relatedServiceSlug?: string;
  relatedCaseId?: string;
}

export interface ManagedService extends ServiceItem {
  image?: string;
}

export interface ManagedCaseStudy extends CaseStudy {
  coverImage?: string;
}

export interface ManagedClient extends ClientItem {
  logoImage?: string;
}

export interface SiteContent {
  branding: {
    primaryLogo: string;
    whiteLogo: string;
    iconMark: string;
    tagline: string;
  };
  hero: {
    eyebrow: BilingualText;
    marketsBadge: string;
    titleLine1: BilingualText;
    titleLine2: BilingualText;
    titleHighlight: BilingualText;
    subtitle: BilingualText;
    primaryCta: BilingualText;
    secondaryCta: BilingualText;
    briefCardText: BilingualText;
    briefCardCta: BilingualText;
    heroImage: string;
  };
  about: {
    eyebrow: BilingualText;
    titleMain: BilingualText;
    titleHighlight: BilingualText;
    description: BilingualText;
    missionTitle: BilingualText;
    missionText: BilingualText;
    visionTitle: BilingualText;
    visionText: BilingualText;
    valuesTitle: BilingualText;
    valuesText: BilingualText;
    aboutImage: string;
    stats: StatItem[];
  };
  ecosystem: {
    eyebrow: BilingualText;
    titleMain: BilingualText;
    titleHighlight: BilingualText;
    description: BilingualText;
    bannerTitle: BilingualText;
    bannerDesc: BilingualText;
    pillars: PillarItem[];
  };
  digitalSection: {
    eyebrow: BilingualText;
    titleMain: BilingualText;
    titleHighlight: BilingualText;
    description: BilingualText;
    webBadge: BilingualText;
    webTitle: BilingualText;
    webDesc: BilingualText;
    webImage: string;
    aiBadge: BilingualText;
    aiTitle: BilingualText;
    aiDesc: BilingualText;
    aiImage: string;
  };
  studioSection: {
    eyebrow: BilingualText;
    titleMain: BilingualText;
    titleHighlight: BilingualText;
    description: BilingualText;
    item1Title: BilingualText;
    item1Desc: BilingualText;
    item2Title: BilingualText;
    item2Desc: BilingualText;
    cardEyebrow: BilingualText;
    cardTitle: BilingualText;
    card1Label: BilingualText;
    card2Label: BilingualText;
    studioImage: string;
  };
  processSection: {
    eyebrow: BilingualText;
    titleMain: BilingualText;
    titleHighlight: BilingualText;
    roadmap: RoadmapStep[];
  };
  regionsSection: {
    eyebrow: BilingualText;
    titleMain: BilingualText;
    titleHighlight: BilingualText;
    description: BilingualText;
    regions: RegionItem[];
  };
  articlesSection: {
    eyebrow: BilingualText;
    title: BilingualText;
    emptyTitle: BilingualText;
    emptyDesc: BilingualText;
  };
  ctaBanner: {
    eyebrow: BilingualText;
    title: BilingualText;
    subtitle: BilingualText;
    primaryBtn: BilingualText;
    secondaryBtn: BilingualText;
  };
  contact: {
    website: string;
    websiteUrl: string;
    email: string;
    phone: string;
    whatsappUrl: string;
    markets: string;
    footerDescription: BilingualText;
    copyrightText: string;
  };
  services: ManagedService[];
  workCases: ManagedCaseStudy[];
  clients: ManagedClient[];
  faqs: FaqItem[];
  articles: ArticleItem[];
}

export const DEFAULT_SITE_CONTENT: SiteContent = {
  branding: {
    primaryLogo: '/brand/avenore-logo-primary.png',
    whiteLogo: '/brand/avenore-logo-white.png',
    iconMark: '/brand/avenore-icon.png',
    tagline: 'SMOOTH LIKE WATER.',
  },
  hero: {
    eyebrow: {
      en: 'Full-Service Marketing Agency',
      ar: 'وكالة تسويق متكاملة الخدمات',
    },
    marketsBadge: 'Jordan | Saudi Arabia | UAE | Egypt',
    titleLine1: {
      en: 'AVENORE —',
      ar: 'أفينور —',
    },
    titleLine2: {
      en: 'MARKETING WITH',
      ar: 'تسويقٌ يصنع',
    },
    titleHighlight: {
      en: 'PURPOSE.',
      ar: 'الأثر.',
    },
    subtitle: {
      en: 'Smooth Like Water. We connect strategy, branding, content, paid advertising, websites, and AI automation into one integrated growth system built around your business goals.',
      ar: 'بانسيابية الماء ودقة الاستراتيجية. نربط التخطيط، الهوية البصرية، صناعة المحتوى، الإعلانات، المواقع الإلكترونية، وأتمتة الذكاء الاصطناعي في منظومة نمو واحدة.',
    },
    primaryCta: {
      en: 'Start a Project',
      ar: 'ابدأ مشروعك',
    },
    secondaryCta: {
      en: 'Explore 10 Services',
      ar: 'استكشف خدماتنا',
    },
    briefCardText: {
      en: "Got a brief? Tell us what you're building. We'll build the strategy.",
      ar: 'لديك مشروع؟ أخبرنا بما تبنيه وسنصمم لك الاستراتيجية الكاملة.',
    },
    briefCardCta: {
      en: 'Start a Project',
      ar: 'ابدأ مشروعك',
    },
    heroImage: '',
  },
  about: {
    eyebrow: { en: 'Who We Are', ar: 'من نحن' },
    titleMain: { en: 'WE MAKE MARKETING', ar: 'نجعل التسويق' },
    titleHighlight: { en: 'WORK.', ar: 'يعمل بذكاء.' },
    description: {
      en: 'Avenore is a full-service marketing agency that brings strategy, creativity, and technology together to help businesses build stronger brands, reach the right audiences, and drive measurable growth.',
      ar: 'أفينور وكالة تسويق متكاملة تجمع بين الاستراتيجية، الإبداع، والتكنولوجيا لمساعدة الشركات على بناء علامات أقوى، الوصول للجمهور الصحيح، وتحقيق نمو ملموس.',
    },
    missionTitle: { en: 'Our Mission', ar: 'رسالتنا' },
    missionText: {
      en: 'To transform marketing into a strategic driver of business growth by connecting strategy, creativity, and technology — turning business goals into purposeful marketing action.',
      ar: 'تحويل التسويق إلى محرك استراتيجي لنمو الأعمال عبر ربط التخطيط، الإبداع، والتقنية لتحويل أهدافك إلى نتائج فعلية.',
    },
    visionTitle: { en: 'Our Vision', ar: 'رؤيتنا' },
    visionText: {
      en: 'To become the trusted growth partner for ambitious brands, shaping a smarter and more integrated approach to marketing that supports sustainable business growth.',
      ar: 'أن نكون شريك النمو الموثوق للعلامات الطموحة، ونصنع نهجاً تسويقياً أكثر ذكاءً وتكاملاً يضمن استدامة النجاح.',
    },
    valuesTitle: { en: 'Our Values', ar: 'قيمنا' },
    valuesText: {
      en: 'We believe in strategy before execution, purpose over activity, and integration over isolated efforts — prioritizing long-term brand value.',
      ar: 'نؤمن بالاستراتيجية قبل التنفيذ، الأثر قبل الكمّ، والتكامل بدلاً من الجهود المنفردة لبناء قيمة طويلة الأمد.',
    },
    aboutImage: '',
    stats: [
      {
        num: '01',
        value: '04',
        label: { en: 'Regional Markets', ar: 'أسواق إقليمية' },
        sub: { en: 'Jordan • KSA • UAE • Egypt', ar: 'الأردن • السعودية • الإمارات • مصر' },
      },
      {
        num: '02',
        value: '10',
        label: { en: 'Integrated Services', ar: 'خدمات متكاملة' },
        sub: { en: 'Strategy to AI Automation', ar: 'من الاستراتيجية إلى الأتمتة' },
      },
      {
        num: '03',
        value: '15+',
        label: { en: 'Partner Brands', ar: 'علامة تجارية شريكة' },
        sub: { en: 'Across F&B, Tech & Medical', ar: 'في المطاعم، التقنية والطب' },
      },
      {
        num: '04',
        value: '100%',
        label: { en: 'Strategy-First', ar: 'تخطيط قبل التنفيذ' },
        sub: { en: 'Purpose Over Random Posting', ar: 'أثر حقيقي بعيداً عن العشوائية' },
      },
    ],
  },
  ecosystem: {
    eyebrow: { en: 'More Than Marketing', ar: 'أكثر من مجرد تسويق' },
    titleMain: { en: 'EVERYTHING WORKS BETTER', ar: 'كل العناصر تعمل معاً' },
    titleHighlight: { en: 'TOGETHER.', ar: 'بتناغم.' },
    description: {
      en: 'We bring every essential part of marketing together to create one connected growth system.',
      ar: 'نجمع كل ركيزة أساسية في التسويق والتقنية لبناء نظام نمو متكامل ومترابط.',
    },
    bannerTitle: { en: 'One integrated approach', ar: 'منهجية متكاملة واحدة' },
    bannerDesc: {
      en: 'Every effort is moving in the same direction.',
      ar: 'كل جهد تسويقي وتقني يتحرك في نفس الاتجاه لتحقيق أهدافك.',
    },
    pillars: PILLARS.map((p) => ({ ...p })),
  },
  digitalSection: {
    eyebrow: { en: 'Digital & AI Systems', ar: 'التحول الرقمي والذكاء الاصطناعي' },
    titleMain: { en: 'TURN DIGITAL POTENTIAL INTO', ar: 'حوّل حضورك الرقمي إلى' },
    titleHighlight: { en: 'BUSINESS VALUE.', ar: 'قيمة حقيقية للأعمال.' },
    description: {
      en: 'Your digital presence should do more than look professional. It should support your business goals, simplify customer journeys, and make your marketing work more effectively.',
      ar: 'حضورك الرقمي يجب أن يتجاوز المظهر الجميل؛ عليه أن يدعم أهدافك، يبسّط رحلة العميل، ويضاعف كفاءة تسويقك.',
    },
    webBadge: { en: 'Better Digital Experiences', ar: 'تجارب رقمية أفضل' },
    webTitle: { en: 'Website Design & Development', ar: 'تصميم وتطوير المواقع الإلكترونية' },
    webDesc: {
      en: 'We build responsive, user-focused websites that strengthen brand credibility, improve the user experience, and guide visitors toward meaningful action.',
      ar: 'نصمم ونطور مواقع متجاوبة تركز على المستخدم، تعزز موثوقية علامتك، وتوجّه الزوار نحو اتخاذ قرار الشراء أو التواصل.',
    },
    webImage: '',
    aiBadge: { en: 'Smarter Business Operations', ar: 'عمليات تشغيل أذكى' },
    aiTitle: { en: 'AI-Powered Systems & Automation', ar: 'أنظمة الذكاء الاصطناعي والأتمتة' },
    aiDesc: {
      en: 'We connect tools, data, and workflows to reduce repetitive tasks, streamline lead management, and improve operational efficiency.',
      ar: 'نربط الأدوات، البيانات، ومسارات العمل لتقليل المهام المتكررة، تسريع إدارة العملاء المحتملين، ورفع كفاءة التشغيل.',
    },
    aiImage: '',
  },
  studioSection: {
    eyebrow: { en: 'Creative Studio', ar: 'الاستوديو الإبداعي' },
    titleMain: { en: 'MAKE YOUR BRAND IMPOSSIBLE TO', ar: 'اجعل علامتك التجارية' },
    titleHighlight: { en: 'IGNORE.', ar: 'مستحيلة التجاهل.' },
    description: {
      en: 'In a crowded market, the way your brand communicates makes the difference. We create strategic content and professional visuals that capture attention, communicate value, and give your audience a reason to engage.',
      ar: 'في سوق مزدحم، طريقة تواصلك هي الفارق الحقيقي. نصنع محتوى استراتيجياً وصوراً احترافية تخطف الانتباه وتمنح جمهورك سبباً للتفاعل.',
    },
    item1Title: { en: 'Content Creation & Marketing', ar: 'صناعة والتسويق بالمحتوى' },
    item1Desc: {
      en: 'Creative concepts, social media content, short-form videos, and storytelling tailored to your audience.',
      ar: 'أفكار إبداعية، محتوى منصات التواصل، فيديوهات قصيرة، وسرد قصصي مصمم خصيصاً لجمهورك.',
    },
    item2Title: { en: 'Photography & Visual Production', ar: 'التصوير والإنتاج المرئي' },
    item2Desc: {
      en: 'Professional photography and video production that showcase your products, services, and brand at their best.',
      ar: 'تصوير فوتوغرافي وإنتاج مرئي احترافي يبرز منتجاتك وخدماتك بأفضل صورة ممكنة.',
    },
    cardEyebrow: { en: 'Content With Purpose', ar: 'محتوى يصنع فارقاً' },
    cardTitle: { en: 'CREATIVITY THAT CONNECTS.', ar: 'إبداعٌ يلامس جمهورك.' },
    card1Label: { en: 'Studio Shoots', ar: 'تصوير استوديو' },
    card2Label: { en: 'Reels & Motion', ar: 'ريلز وإنتاج' },
    studioImage: '',
  },
  processSection: {
    eyebrow: { en: 'How We Work', ar: 'كيف نعمل' },
    titleMain: { en: 'WE BUILD GROWTH WITH', ar: 'نبني النمو بخطوات' },
    titleHighlight: { en: 'PURPOSE.', ar: 'مدروسة.' },
    roadmap: ROADMAP.map((r) => ({ ...r })),
  },
  regionsSection: {
    eyebrow: { en: 'Where We Operate', ar: 'نطاق عملنا' },
    titleMain: { en: 'BUILT FOR THE REGION.', ar: 'حضورٌ قوي في' },
    titleHighlight: { en: 'OPERATING EVERYWHERE.', ar: 'أبرز أسواق المنطقة.' },
    description: {
      en: '4 core MENA markets. One integrated culture of strategy, creativity, and technology.',
      ar: '4 أسواق رئيسية في الشرق الأوسط وشمال أفريقيا، بثقافة عمل واحدة تجمع الإبداع بالتقنية.',
    },
    regions: REGIONS.map((r) => ({ ...r })),
  },
  articlesSection: {
    eyebrow: { en: 'Our Articles', ar: 'مقالاتنا' },
    title: { en: 'OUR ARTICLES.', ar: 'مقالاتنا.' },
    emptyTitle: { en: 'No articles published yet.', ar: 'لا توجد مقالات منشورة حالياً.' },
    emptyDesc: {
      en: 'Articles added from the Admin Dashboard will appear here automatically.',
      ar: 'ستظهر هنا المقالات فور إضافتها ونشرها من لوحة التحكم.',
    },
  },
  ctaBanner: {
    eyebrow: { en: 'Start Something Real', ar: 'ابدأ رحلة النمو' },
    title: { en: 'READY TO GROW?', ar: 'هل أنت مستعد للنمو؟' },
    subtitle: {
      en: "Let's build a marketing strategy around your business goals.",
      ar: 'دعنا نبني استراتيجية تسويقية متكاملة حول أهداف نمو أعمالك.',
    },
    primaryBtn: { en: 'Start a Project', ar: 'ابدأ مشروعك' },
    secondaryBtn: { en: 'Google & Meta Ads', ar: 'الإعلانات الممولة' },
  },
  contact: {
    website: 'Avenoreagency.com',
    websiteUrl: 'https://avenoreagency.com',
    email: 'Avenore00@gmail.com',
    phone: '+962 79 000 0000',
    whatsappUrl: 'https://wa.me/962790000000',
    markets: 'Jordan | Saudi Arabia | UAE | Egypt',
    footerDescription: {
      en: 'A full-service marketing agency connecting strategy, branding, content, paid media, web development, and AI automation across Jordan, Saudi Arabia, UAE, and Egypt.',
      ar: 'وكالة تسويق متكاملة تجمع بين الاستراتيجية، الهوية، المحتوى، الإعلانات الممولة، تطوير المواقع، وأتمتة الذكاء الاصطناعي في الأردن، السعودية، الإمارات، ومصر.',
    },
    copyrightText: 'Avenore Agency. All rights reserved.',
  },
  services: SERVICES.map((s) => ({ ...s })),
  workCases: WORK_CASES.map((w) => ({ ...w })),
  clients: CLIENTS.map((c) => ({ ...c })),
  faqs: FAQS.map((f) => ({ ...f })),
  // Intentionally left empty as requested by the user
  articles: [],
};
