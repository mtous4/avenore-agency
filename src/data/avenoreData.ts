export type Lang = 'en' | 'ar';

export function lp(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'ar') {
    return clean === '/' ? '/ar' : `/ar${clean}`;
  }
  return clean;
}

export interface ServiceItem {
  num: string;
  slug: string;
  category: 'strategy' | 'content' | 'tech' | 'ads';
  title: { en: string; ar: string };
  desc: { en: string; ar: string };
  overview: { en: string; ar: string };
  tag: { en: string; ar: string };
  deliverables: { en: string[]; ar: string[] };
}

export interface RoadmapStep {
  num: string;
  title: { en: string; ar: string };
  desc: { en: string; ar: string };
  highlight?: boolean;
}

export interface ClientItem {
  name: string;
  sub: string;
  category: string;
  sector: 'fnb' | 'tech' | 'health' | 'retail';
}

export interface CaseStudy {
  id: string;
  client: string;
  sector: 'fnb' | 'tech' | 'health' | 'retail';
  category: { en: string; ar: string };
  title: { en: string; ar: string };
  summary: { en: string; ar: string };
  challenge: { en: string; ar: string };
  goal: { en: string; ar: string };
  platforms: string[];
  period: { en: string; ar: string };
  methodology: { en: string; ar: string };
  metric: string;
  metricLabel: { en: string; ar: string };
  tags: { en: string[]; ar: string[] };
  relatedServiceSlug: string;
}

export interface BlogPost {
  slug: string;
  category: { en: string; ar: string };
  date: string;
  readTime: { en: string; ar: string };
  title: { en: string; ar: string };
  excerpt: { en: string; ar: string };
  content: { en: string[]; ar: string[] };
  relatedServiceSlug: string;
  relatedCaseId: string;
}

export interface FaqItem {
  q: { en: string; ar: string };
  a: { en: string; ar: string };
}

export const CLIENTS: ClientItem[] = [
  { name: 'SHI HEALTHY', sub: 'شِ هيلثي', category: 'F&B', sector: 'fnb' },
  { name: 'HAKOURA', sub: 'حكورة', category: 'Sports & Community', sector: 'retail' },
  { name: 'ORBIT', sub: 'أوربت', category: 'Entertainment', sector: 'retail' },
  { name: 'RAIZO', sub: 'Sushi • Rolls • More', category: 'Dining', sector: 'fnb' },
  { name: 'ALOSSOS', sub: 'الأسس للأنظمة', category: 'Tech & Systems', sector: 'tech' },
  { name: 'EAZYSOFT', sub: 'Software Solutions', category: 'SaaS', sector: 'tech' },
  { name: 'BADRAN ELECTRONICS', sub: 'بدران للإلكترونيات', category: 'Retail', sector: 'retail' },
  { name: 'REWAQ', sub: 'رُواق', category: 'Hospitality', sector: 'fnb' },
  { name: 'BARAZILIO', sub: 'Specialty Coffee', category: 'F&B', sector: 'fnb' },
  { name: 'MVIEW MALL', sub: 'MView Mall', category: 'Real Estate', sector: 'retail' },
  { name: 'AL JABAL', sub: 'مطعم الجبل', category: 'Restaurant', sector: 'fnb' },
  { name: 'ORA DOC', sub: 'Homecare', category: 'Healthcare', sector: 'health' },
  { name: 'COMMERCIAL PARKING', sub: 'المواقف التجارية', category: 'Infrastructure', sector: 'tech' },
  { name: 'TOTAL CARE', sub: 'Total Care Medical Center', category: 'Healthcare', sector: 'health' },
  { name: 'BARBARA CLINIC', sub: 'عيادة باربرا للأسنان', category: 'Dental Care', sector: 'health' },
];

export const SERVICES: ServiceItem[] = [
  {
    num: '01',
    slug: 'marketing-strategy',
    category: 'strategy',
    title: {
      en: 'Marketing Strategy & Planning',
      ar: 'استراتيجية والتخطيط التسويقي',
    },
    desc: {
      en: 'Business-focused strategies built around your goals, market, and growth opportunities.',
      ar: 'استراتيجيات مبنية على أهداف أعمالك، دراسة السوق، واقتناص فرص النمو الحقيقية.',
    },
    overview: {
      en: 'Before launching any ad or content piece, we map your competitive landscape, customer persona, unit economics, and 90-day growth milestones.',
      ar: 'قبل إطلاق أي إعلان أو محتوى، نرسم خريطة المنافسين، شخصية العميل المثالي، ومؤشرات النمو خلال 90 يوماً.',
    },
    tag: { en: 'Strategy', ar: 'استراتيجية' },
    deliverables: {
      en: ['Market & Competitor Audit', 'Audience Positioning', '90-Day Growth Roadmap', 'KPI & Funnel Architecture'],
      ar: ['تحليل السوق والمنافسين', 'تموضع الجمهور المستهدف', 'خارطة نمو 90 يوماً', 'هيكلة مؤشرات الأداء والمبيعات'],
    },
  },
  {
    num: '02',
    slug: 'branding-identity',
    category: 'strategy',
    title: {
      en: 'Branding & Visual Identity',
      ar: 'بناء العلامة والهوية البصرية',
    },
    desc: {
      en: 'Distinctive brand identities that build recognition, trust, and set businesses apart.',
      ar: 'هويات بصرية متكاملة تصنع التميز، ترسخ الثقة، وتجعل علامتك لا تُنسى.',
    },
    overview: {
      en: 'We craft cohesive visual systems, brand guidelines, and messaging frameworks that make your business unmistakable across digital and physical touchpoints.',
      ar: 'نصمم أنظمة هوية بصرية متكاملة وأدلة استخدام ورسائل واضحة تضمن تميز علامتك في كل نقطة تواصل.',
    },
    tag: { en: 'Identity', ar: 'هوية' },
    deliverables: {
      en: ['Logo System & Brand Book', 'Color & Typography Guidelines', 'Brand Voice & Messaging', 'Packaging & Print Collateral'],
      ar: ['تصميم الشعار ودليل الهوية', 'نظام الألوان والخطوط', 'نبرة الصوت والرسائل', 'مطبوعات وتغليف المنتجات'],
    },
  },
  {
    num: '03',
    slug: 'social-media-management',
    category: 'content',
    title: {
      en: 'Social Media Management',
      ar: 'إدارة منصات التواصل الاجتماعي',
    },
    desc: {
      en: 'Strategic content planning, publishing, community growth, and performance optimization.',
      ar: 'تخطيط المحتوى، النشر المنتظم، إدارة الجمهور، وتحسين الأداء بشكل مستمر.',
    },
    overview: {
      en: 'Consistent, structured channel management that turns your social profiles into active trust and conversion channels.',
      ar: 'إدارة احترافية ومنظمة لحساباتك تحول منصات التواصل إلى قنوات لبناء الثقة وجلب العملاء.',
    },
    tag: { en: 'Social', ar: 'تواصل' },
    deliverables: {
      en: ['Monthly Content Calendar', 'Multi-Platform Publishing', 'Community & DM Management', 'Monthly Performance Reports'],
      ar: ['خطة نشر شهرية متكاملة', 'إدارة جميع المنصات', 'إدارة التفاعل والرسائل', 'تقارير أداء وتحليلات شهرية'],
    },
  },
  {
    num: '04',
    slug: 'content-creation',
    category: 'content',
    title: {
      en: 'Content Creation',
      ar: 'صناعة المحتوى الإبداعي',
    },
    desc: {
      en: 'Creative concepts and engaging content designed to communicate your brand message clearly.',
      ar: 'أفكار إبداعية ومحتوى جذاب يعبّر عن رسالة علامتك ويخاطب جمهورك بذكاء.',
    },
    overview: {
      en: 'From viral hooks to polished carousel systems, we create thumb-stopping content tailored for MENA audiences.',
      ar: 'من الخطافات الجذابة إلى التصاميم التفاعلية، نصنع محتوى يخاطب الجمهور العربي بذكاء وفعالية.',
    },
    tag: { en: 'Creative', ar: 'إبداع' },
    deliverables: {
      en: ['Creative Direction & Hooks', 'Short-Form Reels Scripts', 'Social Design Systems', 'Campaign Storytelling'],
      ar: ['التوجيه الإبداعي والخطافات', 'سيناريوهات الريلز القصيرة', 'قوالب تصميم السوشال ميديا', 'سرد قصصي للحملات'],
    },
  },
  {
    num: '05',
    slug: 'content-marketing',
    category: 'strategy',
    title: {
      en: 'Content Marketing',
      ar: 'التسويق بالمحتوى',
    },
    desc: {
      en: 'Strategic content distribution designed to build authority, awareness, and business goals.',
      ar: 'توزيع مدروس للمحتوى يبني الثقة، يعزز الوعي بالعلامة، ويدعم المبيعات.',
    },
    overview: {
      en: 'We align organic storytelling with conversion funnels so every article, reel, and campaign contributes to measurable pipeline.',
      ar: 'نربط المحتوى العضوي بمسارات التحويل بحيث يساهم كل مقال وفيديو في تحقيق أهداف المبيعات.',
    },
    tag: { en: 'Growth', ar: 'نمو' },
    deliverables: {
      en: ['Paid + Organic Distribution', 'Lead Magnet Funnels', 'Conversion Copywriting', 'Retention Content Flows'],
      ar: ['تكامل المحتوى العضوي والممول', 'مسارات جذب العملاء', 'كتابة إعلانية تحفيزية', 'محتوى تعزيز الولاء'],
    },
  },
  {
    num: '06',
    slug: 'website-development',
    category: 'tech',
    title: {
      en: 'Website Design & Development',
      ar: 'تصميم وتطوير المواقع الإلكترونية',
    },
    desc: {
      en: 'User-focused, responsive websites designed to strengthen digital presence and drive conversions.',
      ar: 'مواقع سريعة وعصرية مصممة لتجربة مستخدم سلسة وتحويل الزوار إلى عملاء.',
    },
    overview: {
      en: 'High-speed, bilingual websites and e-commerce stores engineered for SEO, mobile conversion, and seamless user journeys.',
      ar: 'مواقع ومتاجر إلكترونية ثنائية اللغة فائقة السرعة ومهيأة لمحركات البحث وتحويل الزوار.',
    },
    tag: { en: 'Web & UX', ar: 'مواقع' },
    deliverables: {
      en: ['Custom UI/UX Design', 'Fast Responsive Frontend', 'E-Commerce & Booking Flows', 'SEO & Speed Optimization'],
      ar: ['تصميم واجهات وتجربة مستخدم', 'برمجة متجاوبة فائقة السرعة', 'متاجر إلكترونية وأنظمة حجز', 'تهيئة محركات البحث والسرعة'],
    },
  },
  {
    num: '07',
    slug: 'ai-systems-automation',
    category: 'tech',
    title: {
      en: 'AI-Powered Systems & Assistants',
      ar: 'أنظمة وأتمتة الذكاء الاصطناعي',
    },
    desc: {
      en: 'Intelligent tools, connected workflows, and AI assistants that streamline operations and leads.',
      ar: 'أدوات ذكية، ربط الأنظمة، ومساعدين بالذكاء الاصطناعي لأتمتة العمليات وزيادة الكفاءة.',
    },
    overview: {
      en: 'We connect your website, WhatsApp, CRM, and AI assistants so every lead is answered and qualified in seconds.',
      ar: 'نربط موقعك بواتساب ونظام CRM ومساعدي الذكاء الاصطناعي للرد على العملاء وتأهيلهم خلال ثوانٍ.',
    },
    tag: { en: 'AI & Tech', ar: 'ذكاء اصطناعي' },
    deliverables: {
      en: ['24/7 AI Sales & Support Bots', 'WhatsApp & CRM Automation', 'Automated Lead Qualification', 'Custom Internal Dashboards'],
      ar: ['مساعدين ذكيين للمبيعات 24/7', 'أتمتة واتساب وأنظمة CRM', 'تأهيل العملاء تلقائياً', 'لوحات تحكم وتقارير ذكية'],
    },
  },
  {
    num: '08',
    slug: 'photography',
    category: 'content',
    title: {
      en: 'Photography',
      ar: 'التصوير الفوتوغرافي الاحترافي',
    },
    desc: {
      en: 'Professional photography that showcases your brand, products, and services with clarity and impact.',
      ar: 'جلسات تصوير احترافية تبرز منتجاتك وخدماتك بأعلى جودة بصرية وتأثير.',
    },
    overview: {
      en: 'Studio and on-location commercial shoots crafted to elevate product desirability across menus, websites, and ads.',
      ar: 'جلسات تصوير تجارية في الاستوديو أو الميدان ترفع جاذبية منتجاتك عبر المواقع والإعلانات.',
    },
    tag: { en: 'Studio', ar: 'تصوير' },
    deliverables: {
      en: ['Product & Food Styling', 'Editorial Brand Portraits', 'Location & Clinic Shoots', 'High-Res Retouching'],
      ar: ['تصوير المنتجات والأطعمة', 'صور احترافية للفريق والعلامة', 'تصوير ميداني للمواقع والعيادات', 'معالجة وتعديل احترافي للصور'],
    },
  },
  {
    num: '09',
    slug: 'visual-production',
    category: 'content',
    title: {
      en: 'Visual Production',
      ar: 'الإنتاج المرئي والفيديو',
    },
    desc: {
      en: 'End-to-end video production, reels, and visual storytelling that bring campaigns to life.',
      ar: 'إنتاج فيديو متكامل، ريلز، وسرد بصري احترافي يحوّل الحملات إلى قصص مؤثرة.',
    },
    overview: {
      en: 'Full in-house scripting, filming, editing, and motion graphics built for high retention on Reels, TikTok, and YouTube.',
      ar: 'كتابة سيناريو وتصوير ومونتاج وموشن جرافيك متكامل مصمم لتحقيق أعلى مشاهدة وتفاعل.',
    },
    tag: { en: 'Production', ar: 'إنتاج' },
    deliverables: {
      en: ['Commercial Brand Films', 'High-Retention Vertical Reels', 'Motion Graphics & Editing', 'Sound Design & Color Grading'],
      ar: ['أفلام إعلانية للعلامات', 'فيديوهات ريلز سريعة الانتشار', 'موشن جرافيك ومونتاج', 'هندسة صوتية وتصحيح ألوان'],
    },
  },
  {
    num: '10',
    slug: 'paid-advertising',
    category: 'ads',
    title: {
      en: 'Paid Advertising (Google & Meta Ads)',
      ar: 'الإعلانات الممولة (Google & Meta Ads)',
    },
    desc: {
      en: 'Performance-driven campaigns on Meta, Google, TikTok, and Snapchat engineered to maximize ROI and qualified leads.',
      ar: 'حملات إعلانية مدروسة عبر Meta وGoogle وTikTok وSnapchat لتعظيم العائد وجلب عملاء مؤهلين.',
    },
    overview: {
      en: 'We build full-funnel paid acquisition systems combining Google Search & Performance Max with high-converting Meta Ads, pixel tracking, and A/B creative testing.',
      ar: 'نبني منظومة إعلانات ممولة متكاملة تجمع بين إعلانات بحث Google وMeta Ads مع تتبع التحويلات والاختبار المستمر.',
    },
    tag: { en: 'Paid Media', ar: 'إعلانات ممولة' },
    deliverables: {
      en: ['Google Search & Display Ads', 'Meta (Instagram & Facebook) Funnels', 'Pixel, CAPI & Conversion Tracking', 'Weekly ROAS & CPA Optimization'],
      ar: ['حملات بحث وظهور Google Ads', 'حملات Meta (إنستغرام وفيسبوك)', 'ربط البيكسل وتتبع التحويلات CAPI', 'تحسين أسبوعي للعائد وتكلفة الاكتساب'],
    },
  },
];

export const PILLARS = [
  {
    key: 'strategy',
    title: { en: 'STRATEGY', ar: 'الاستراتيجية' },
    desc: {
      en: 'Clear direction built around your business goals.',
      ar: 'توجه واضح مبني حول أهداف نمو أعمالك.',
    },
  },
  {
    key: 'branding',
    title: { en: 'BRANDING', ar: 'العلامة التجارية' },
    desc: {
      en: 'A distinctive identity that sets your business apart.',
      ar: 'هوية مميزة تضع علامتك في الصدارة.',
    },
  },
  {
    key: 'content',
    title: { en: 'CONTENT', ar: 'المحتوى' },
    desc: {
      en: 'Creative communication that captures attention and builds trust.',
      ar: 'تواصل إبداعي يجذب الانتباه ويبني الثقة.',
    },
  },
  {
    key: 'ads',
    title: { en: 'PAID ADVERTISING', ar: 'الإعلانات الممولة' },
    desc: {
      en: 'Targeted campaigns designed to reach the right audience.',
      ar: 'حملات دقيقة تستهدف الجمهور المناسب بأعلى عائد.',
    },
  },
  {
    key: 'websites',
    title: { en: 'WEBSITES', ar: 'المواقع الإلكترونية' },
    desc: {
      en: 'Digital experiences built to support customer action.',
      ar: 'تجارب رقمية مصممة لتحويل الزوار إلى عملاء.',
    },
  },
  {
    key: 'ai',
    title: { en: 'AI & AUTOMATION', ar: 'الذكاء الاصطناعي والأتمتة' },
    desc: {
      en: 'Smarter workflows that connect and scale your marketing efforts.',
      ar: 'تدفقات عمل ذكية تربط وتضاعف نتائجك التسويقية.',
    },
  },
];

export const ROADMAP: RoadmapStep[] = [
  {
    num: '01',
    title: {
      en: 'Strategy First, Not Random Posting',
      ar: 'الاستراتيجية أولاً، لا نشر عشوائي',
    },
    desc: {
      en: 'Every marketing decision starts with a clear strategy built around your business goals, audience, and market.',
      ar: 'كل قرار تسويقي يبدأ بخطة واضحة مبنية على أهدافك، جمهورك، ومعطيات السوق.',
    },
  },
  {
    num: '02',
    title: {
      en: 'First Month: Branding & Structure',
      ar: 'الشهر الأول: الهوية والبنية التحتية',
    },
    desc: {
      en: 'We build a strong foundation through brand positioning, messaging, content structure, and a clear execution direction.',
      ar: 'نؤسس قاعدة صلبة عبر تموضع العلامة، صياغة الرسائل، وهيكلة المحتوى والحسابات.',
    },
  },
  {
    num: '03',
    title: {
      en: 'Month Two to Three: Push for Results',
      ar: 'من الشهر الثاني للثالث: الانطلاق نحو النتائج',
    },
    desc: {
      en: 'With the foundation in place, we move into active execution, campaign scaling, tracking, and continuous optimization.',
      ar: 'بعد تثبيت الأساس، ننتقل للتنفيذ المكثف، إطلاق الحملات، التتبع، والتحسين المستمر.',
    },
    highlight: true,
  },
  {
    num: '04',
    title: {
      en: 'Clear Plan, Execution & Communication',
      ar: 'خطة واضحة، تنفيذ دقيق وتواصل شفاف',
    },
    desc: {
      en: 'Every stage follows a defined plan, purposeful execution, and transparent reporting so priorities stay aligned.',
      ar: 'كل مرحلة تسير وفق جدول واضح وتقارير شفافة تضمن توافق الأولويات مع أهدافك.',
    },
  },
];

export const REGIONS = [
  {
    country: { en: 'Jordan', ar: 'الأردن' },
    city: { en: 'Amman', ar: 'عمّان' },
    code: 'JO',
    x: 34,
    y: 36,
  },
  {
    country: { en: 'Saudi Arabia', ar: 'السعودية' },
    city: { en: 'Riyadh', ar: 'الرياض' },
    code: 'KSA',
    x: 52,
    y: 56,
  },
  {
    country: { en: 'UAE', ar: 'الإمارات' },
    city: { en: 'Dubai', ar: 'دبي' },
    code: 'UAE',
    x: 74,
    y: 52,
  },
  {
    country: { en: 'Egypt', ar: 'مصر' },
    city: { en: 'Cairo', ar: 'القاهرة' },
    code: 'EG',
    x: 18,
    y: 44,
  },
];

export const WORK_CASES: CaseStudy[] = [
  {
    id: 'shi-healthy',
    client: 'SHI HEALTHY • شِ هيلثي',
    sector: 'fnb',
    category: { en: 'Web + Direct Ordering + Content', ar: 'موقع إلكتروني + طلب مباشر + محتوى' },
    title: {
      en: 'Transforming Healthy Dining into a Direct Digital Ordering Brand',
      ar: 'تحويل مطعم الأكل الصحي إلى علامة رقمية ذات طلب مباشر مرتفع',
    },
    summary: {
      en: 'Full brand storytelling, high-craving food photography, and a seamless direct-ordering web experience designed to reduce third-party commission dependence.',
      ar: 'تصوير احترافي للأطباق، صناعة محتوى تفاعلي، وتجربة طلب مباشر عبر الموقع لتقليل الاعتماد على تطبيقات التوصيل.',
    },
    challenge: {
      en: 'High commission fees from delivery aggregators were compressing margins while the brand lacked a direct online ordering identity.',
      ar: 'ارتفاع عمولات تطبيقات التوصيل الخارجية كان يقلص هامش الربح مع غياب قناة طلب مباشر وهوية رقمية متكاملة.',
    },
    goal: {
      en: 'Build a fast direct-ordering website paired with craving-driven visual content and targeted Meta campaigns.',
      ar: 'بناء موقع طلب مباشر سريع مدعوم بمحتوى بصري شهي وحملات Meta مستهدفة لزيادة الطلبات المباشرة.',
    },
    platforms: ['Custom Web Store', 'Meta Ads', 'Instagram Reels'],
    period: { en: '90 Days (Phase 1)', ar: '90 يوماً (المرحلة الأولى)' },
    methodology: {
      en: 'Measured by comparing direct web checkout orders against baseline monthly direct orders prior to campaign launch.',
      ar: 'تم الاحتساب بمقارنة طلبات الموقع المباشرة بالمتوسط الشهري للطلبات المباشرة قبل إطلاق المنظومة.',
    },
    metric: '3.4x',
    metricLabel: { en: 'Direct Order Growth', ar: 'نمو الطلب المباشر' },
    tags: {
      en: ['Website UX', 'Food Photography', 'Paid Social'],
      ar: ['تصميم الموقع', 'تصوير المنتجات', 'إعلانات ممولة'],
    },
    relatedServiceSlug: 'website-development',
  },
  {
    id: 'alossos-tech',
    client: 'ALOSSOS • الأسس للأنظمة',
    sector: 'tech',
    category: { en: 'B2B Strategy + AI Lead Automation', ar: 'استراتيجية B2B + أتمتة العملاء' },
    title: {
      en: 'Structuring B2B Lead Generation & Automated CRM Qualification',
      ar: 'هيكلة استقطاب عملاء الشركات وأتمتة التأهيل عبر الذكاء الاصطناعي',
    },
    summary: {
      en: 'Repositioned enterprise software messaging and connected automated lead routing workflows to accelerate sales response times.',
      ar: 'إعادة صياغة الرسالة التسويقية لحلول الأنظمة وربط تدفقات أتمتة لتسريع استجابة فريق المبيعات.',
    },
    challenge: {
      en: 'Inbound B2B inquiries arrived across scattered channels with manual follow-ups causing slow response times.',
      ar: 'كانت استفسارات الشركات تصل عبر قنوات متفرقة وبمتابعة يدوية تسببت في بطء الرد على العملاء.',
    },
    goal: {
      en: 'Unify B2B positioning, capture qualified leads via Google Search & LinkedIn, and automate instant qualification.',
      ar: 'توحيد رسالة العلامة، استقطاب عملاء عبر بحث Google، وأتمتة الرد والتأهيل الفوري للعملاء.',
    },
    platforms: ['Google Ads', 'CRM Automation', 'AI Assistant'],
    period: { en: '60 Days', ar: '60 يوماً' },
    methodology: {
      en: 'Measured by average first-response timestamp in CRM before and after deploying automated routing.',
      ar: 'تم الاحتساب بقياس متوسط وقت الاستجابة الأول في نظام CRM قبل وبعد تفعيل الأتمتة.',
    },
    metric: '-62%',
    metricLabel: { en: 'Lead Response Time', ar: 'تقليص وقت الاستجابة' },
    tags: {
      en: ['Brand Positioning', 'AI Workflows', 'B2B Content'],
      ar: ['تموضع العلامة', 'أتمتة ذكية', 'محتوى شركات'],
    },
    relatedServiceSlug: 'ai-systems-automation',
  },
  {
    id: 'total-care-barbara',
    client: 'BARBARA CLINIC • عيادة باربرا للأسنان',
    sector: 'health',
    category: { en: 'Visual Production + Patient Trust', ar: 'إنتاج مرئي + بناء ثقة المرضى' },
    title: {
      en: 'Humanizing Medical Care Through Purposeful Reels & Identity',
      ar: 'إبراز الرعاية الطبية بأسلوب إنساني عبر الريلز والهوية البصرية',
    },
    summary: {
      en: 'Clean visual direction, doctor-led educational video series, and targeted local campaigns driving consistent consultation bookings.',
      ar: 'توجيه بصري نظيف، سلسلة فيديوهات توعوية للأطباء، وحملات محلية مستهدفة لزيادة حجوزات الاستشارة.',
    },
    challenge: {
      en: 'Patients needed higher trust and clarity around specialized dental procedures before booking an in-clinic visit.',
      ar: 'احتاج المرضى لمستوى أعلى من الثقة والوضوح حول الإجراءات الطبية قبل حجز الموعد.',
    },
    goal: {
      en: 'Produce doctor-led educational Reels paired with local Meta & Google Search ads for consultation bookings.',
      ar: 'إنتاج سلسلة ريلز توعوية للأطباء مع حملات Meta وبحث Google محلية لزيادة حجوزات الاستشارة.',
    },
    platforms: ['Instagram Reels', 'Meta Ads', 'Google Search'],
    period: { en: '90 Days', ar: '90 يوماً' },
    methodology: {
      en: 'Tracked confirmed consultation bookings attributed to digital campaign landing links and WhatsApp leads.',
      ar: 'تم تتبع المواعيد المؤكدة الناتجة عن روابط الحملات الرقمية واستفسارات الواتساب.',
    },
    metric: '+180%',
    metricLabel: { en: 'Monthly Consultations', ar: 'نمو الحجوزات الشهرية' },
    tags: {
      en: ['Visual Production', 'Social Strategy', 'Local Ads'],
      ar: ['إنتاج الفيديو', 'إدارة التواصل', 'حملات محلية'],
    },
    relatedServiceSlug: 'visual-production',
  },
  {
    id: 'mview-mall',
    client: 'MVIEW MALL & RETAIL PARTNERS',
    sector: 'retail',
    category: { en: 'Full-Funnel Campaign + Branding', ar: 'حملة متكاملة + هوية بصرية' },
    title: {
      en: 'Connecting Physical Retail Footfall With Digital Culture',
      ar: 'ربط الزيارات الميدانية للمجمعات التجارية بالحضور الرقمي',
    },
    summary: {
      en: 'Cohesive seasonal campaigns, on-ground visual coverage, and multi-channel content calendars turning launches into destination moments.',
      ar: 'حملات موسمية متماسكة، تغطية ميدانية احترافية، وخطط محتوى متعددة القنوات لتحويل الفعاليات إلى وجهات جذب.',
    },
    challenge: {
      en: 'Seasonal events and tenant launches needed unified digital amplification to drive real footfall.',
      ar: 'الفعاليات الموسمية وافتتاحات المتاجر احتاجت تغطية رقمية موحدة لزيادة الزيارات الفعلية.',
    },
    goal: {
      en: 'Combine on-ground studio production with hyper-local paid distribution across Jordan.',
      ar: 'الجمع بين الإنتاج الميداني السريع والتوزيع الإعلاني المحلي لتحقيق أقصى وصول.',
    },
    platforms: ['Meta Ads', 'TikTok', 'On-Ground Production'],
    period: { en: 'Seasonal Campaign (45 Days)', ar: 'حملة موسمية (45 يوماً)' },
    methodology: {
      en: 'Measured via aggregated cross-platform campaign reach and verified event engagement metrics.',
      ar: 'تم القياس عبر إجمالي الوصول الموثق في منصات الإعلانات وتفاعل الجمهور خلال فترة الحملة.',
    },
    metric: '1.2M+',
    metricLabel: { en: 'Regional Campaign Reach', ar: 'وصول إقليمي للحملات' },
    tags: {
      en: ['Campaign Strategy', 'Photography', 'Reels Production'],
      ar: ['استراتيجية الحملات', 'تصوير ميداني', 'إنتاج ريلز'],
    },
    relatedServiceSlug: 'paid-advertising',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'strategy-first-not-random-posting',
    category: { en: 'Strategy', ar: 'استراتيجية' },
    date: '2026-12-10',
    readTime: { en: '4 min read', ar: '4 دقائق قراءة' },
    title: {
      en: 'Why Strategy First Beats Random Daily Posting Every Time',
      ar: 'لماذا تتفوق الاستراتيجية أولاً على النشر العشوائي في كل مرة؟',
    },
    excerpt: {
      en: 'Posting without positioning burns budget and attention. Here is how our Month-1 foundation turns content into measurable pipeline.',
      ar: 'النشر اليومي دون تموضع واضح يستنزف الميزانية والوقت. إليك كيف نحول الشهر الأول إلى قاعدة نمو حقيقية.',
    },
    content: {
      en: [
        'Many growing brands fall into the activity trap: publishing daily graphics and reels without a unified positioning message or conversion path.',
        'At Avenore, Month 1 is dedicated to Brand & Structure — defining your audience segments, core offer angles, visual system, and tracking infrastructure before scaling spend.',
        'When strategy leads creative and paid media, every piece of content compounds brand trust while feeding measurable leads into your sales funnel.',
      ],
      ar: [
        'تقع كثير من الشركات في فخ النشاط اليومي: نشر تصاميم وفيديوهات يومية دون رسالة تموضع واضحة أو مسار تحويل فعلي.',
        'في أفينور، نخصص الشهر الأول لبناء الهوية والهيكل: تحديد شرائح الجمهور، صياغة زوايا العرض، النظام البصري، والبنية التحتية للتتبع قبل مضاعفة الإنفاق الإعلاني.',
        'عندما تقود الاستراتيجية الإبداع والإعلانات الممولة، يصبح كل محتوى استثماراً يبني الثقة ويجلب عملاء مؤهلين.',
      ],
    },
    relatedServiceSlug: 'marketing-strategy',
    relatedCaseId: 'shi-healthy',
  },
  {
    slug: 'google-ads-vs-meta-ads-mena',
    category: { en: 'Paid Media', ar: 'إعلانات ممولة' },
    date: '2026-12-04',
    readTime: { en: '5 min read', ar: '5 دقائق قراءة' },
    title: {
      en: 'Connecting Google Ads & Meta Ads Into One Growth Funnel',
      ar: 'كيف تربط إعلانات Google وMeta Ads في مسار مبيعات واحد؟',
    },
    excerpt: {
      en: 'Meta creates demand through thumb-stopping visuals while Google Search captures high-intent buyers. Here is how to orchestrate both.',
      ar: 'منصة Meta تصنع الطلب بالمحتوى البصري بينما يلتقط بحث Google العميل الجاهز للشراء. تعرف على آلية الدمج.',
    },
    content: {
      en: [
        'Running Meta Ads or Google Ads in isolation leaves conversions on the table. Demand generation and demand capture work best as a single connected loop.',
        'We use high-retention Reels on Meta to educate and build desire, then retarget engaged audiences and capture active search intent on Google Search with dedicated landing pages.',
        'With clean Conversion API (CAPI) and Google Tag tracking, every dirham or dinar spent is measured against real qualified leads and purchases.',
      ],
      ar: [
        'تشغيل إعلانات Meta أو Google بشكل منفصل يضيع فرصاً كبيرة. صناعة الطلب والتقاط الطلب يعملان بأقصى كفاءة كحلقة واحدة مترابطة.',
        'نستخدم ريلز عالية الجذب على Meta لبناء الرغبة والوعي، ثم نعيد استهداف المتفاعلين ونلتقط الباحثين النشطين عبر بحث Google نحو صفحات هبوط مخصصة.',
        'ومع ربط تتبع التحويلات (CAPI) وGoogle Tag بدقة، يتم قياس كل دينار أو ريال وفق نتائج ومبيعات حقيقية.',
      ],
    },
    relatedServiceSlug: 'paid-advertising',
    relatedCaseId: 'mview-mall',
  },
  {
    slug: 'ai-automation-lead-response',
    category: { en: 'AI & Tech', ar: 'الذكاء الاصطناعي' },
    date: '2026-11-26',
    readTime: { en: '4 min read', ar: '4 دقائق قراءة' },
    title: {
      en: 'How AI Lead Assistants Cut Response Times by Over 60%',
      ar: 'كيف تقلص أنظمة الذكاء الاصطناعي وقت الرد على العملاء بأكثر من 60%؟',
    },
    excerpt: {
      en: 'Slow follow-up is the silent killer of ad ROI. Automated WhatsApp and CRM workflows qualify leads 24/7.',
      ar: 'بطء الرد على الاستفسارات هو السبب الخفي لهدر ميزانية الإعلانات. الأتمتة عبر واتساب وCRM تحل المشكلة على مدار الساعة.',
    },
    content: {
      en: [
        'Paying to acquire a lead only to reply hours later dramatically reduces closing rates. Modern customers expect immediate, helpful responses.',
        'By integrating AI-powered assistants with WhatsApp Business and your CRM, inquiries are greeted instantly, qualified with smart questions, and routed to the right sales rep with full context.',
        'This turns your marketing engine into an always-on revenue system.',
      ],
      ar: [
        'الدفع لجلب عميل محتمل ثم الرد عليه بعد ساعات يخفض نسبة الإغلاق بشكل حاد. العميل اليوم يتوقع استجابة فورية وواضحة.',
        'عبر ربط مساعدي الذكاء الاصطناعي بواتساب للأعمال ونظام CRM، يتم الترحيب بالعميل فوراً، جمع متطلباته، وتوجيهه لفريق المبيعات جاهزاً للاعتماد.',
        'بذلك يتحول التسويق لديك إلى منظومة مبيعات تعمل على مدار الساعة.',
      ],
    },
    relatedServiceSlug: 'ai-systems-automation',
    relatedCaseId: 'alossos-tech',
  },
  {
    slug: 'medical-clinics-visual-trust',
    category: { en: 'Production', ar: 'إنتاج مرئي' },
    date: '2026-11-18',
    readTime: { en: '3 min read', ar: '3 دقائق قراءة' },
    title: {
      en: 'Building Patient Trust for Clinics Through Purposeful Video',
      ar: 'بناء ثقة المرضى للعيادات الطبية عبر الإنتاج المرئي الهادف',
    },
    excerpt: {
      en: 'In healthcare, clarity and human warmth outperform aggressive discounts. See how educational Reels drive real consultations.',
      ar: 'في القطاع الطبي، الوضوح والبعد الإنساني يتفوقان على العروض الترويجية التقليدية. إليك كيف تزيد الفيديوهات التوعوية الحجوزات.',
    },
    content: {
      en: [
        'Patients choosing a dental or medical center look for credibility, hygiene standards, and genuine empathy before price.',
        'Our visual production team scripts concise, doctor-led educational Reels that answer real patient concerns and showcase the clinic atmosphere naturally.',
        'Paired with local search visibility, clinics experience steady, high-trust consultation growth.',
      ],
      ar: [
        'المريض الذي يختار عيادة أو مركزاً طبياً يبحث عن المصداقية وجودة الرعاية والاطمئنان قبل السعر.',
        'يقوم فريق الإنتاج المرئي لدينا بإعداد فيديوهات قصيرة يقودها الأطباء للإجابة عن تساؤلات المرضى وإبراز بيئة العيادة باحترافية.',
        'ومع دعمها بالظهور المحلي، تحقق العيادات نمواً مستمراً في حجوزات الاستشارة.',
      ],
    },
    relatedServiceSlug: 'visual-production',
    relatedCaseId: 'total-care-barbara',
  },
];

export const FAQS: FaqItem[] = [
  {
    q: {
      en: 'How does Avenore onboard a new brand?',
      ar: 'كيف تبدأ أفينور العمل مع علامة تجارية جديدة؟',
    },
    a: {
      en: 'We always start with Strategy First: auditing your market, positioning, and goals in Month 1 before launching full-scale campaigns and production.',
      ar: 'نبدأ دائماً بالاستراتيجية أولاً: دراسة السوق، التموضع، وتحديد الأهداف في الشهر الأول قبل إطلاق الحملات والإنتاج المكثف.',
    },
  },
  {
    q: {
      en: 'Do you work across Jordan, Saudi Arabia, UAE, and Egypt?',
      ar: 'هل تعملون في الأردن والسعودية والإمارات ومصر؟',
    },
    a: {
      en: 'Yes, we actively manage marketing, production, web, and AI systems for clients across all four markets.',
      ar: 'نعم، ندير حملات التسويق، الإنتاج، المواقع، وأنظمة الذكاء الاصطناعي لعملائنا في جميع هذه الأسواق.',
    },
  },
  {
    q: {
      en: 'Can we book a single service like Website Development or AI Automation?',
      ar: 'هل يمكن طلب خدمة محددة مثل تصميم الموقع أو أتمتة الذكاء الاصطناعي فقط؟',
    },
    a: {
      en: 'Yes! While our integrated system delivers the strongest compounding results, you can start with any focused service and expand as you grow.',
      ar: 'بالتأكيد! يمكنك البدء بخدمة محددة كالموقع الإلكتروني أو الأتمتة، أو اختيار الباقة المتكاملة لتحقيق أعلى نمو.',
    },
  },
];
