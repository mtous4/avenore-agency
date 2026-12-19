export type Lang = 'en' | 'ar';

export interface ServiceItem {
  num: string;
  title: { en: string; ar: string };
  desc: { en: string; ar: string };
  tag: { en: string; ar: string };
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
}

export const CLIENTS: ClientItem[] = [
  { name: 'SHI HEALTHY', sub: 'شِ هيلثي', category: 'F&B' },
  { name: 'HAKOURA', sub: 'حكورة', category: 'Sports & Community' },
  { name: 'ORBIT', sub: 'أوربت', category: 'Entertainment' },
  { name: 'RAIZO', sub: 'Sushi • Rolls • More', category: 'Dining' },
  { name: 'ALOSSOS', sub: 'الأسس للأنظمة', category: 'Tech & Systems' },
  { name: 'EAZYSOFT', sub: 'Software Solutions', category: 'SaaS' },
  { name: 'BADRAN ELECTRONICS', sub: 'بدران للإلكترونيات', category: 'Retail' },
  { name: 'REWAQ', sub: 'رُواق', category: 'Hospitality' },
  { name: 'BARAZILIO', sub: 'Specialty Coffee', category: 'F&B' },
  { name: 'MVIEW MALL', sub: 'MView Mall', category: 'Real Estate' },
  { name: 'AL JABAL', sub: 'مطعم الجبل', category: 'Restaurant' },
  { name: 'ORA DOC', sub: 'Homecare', category: 'Healthcare' },
  { name: 'COMMERCIAL PARKING', sub: 'المواقف التجارية', category: 'Infrastructure' },
  { name: 'TOTAL CARE', sub: 'Total Care Medical Center', category: 'Healthcare' },
  { name: 'BARBARA CLINIC', sub: 'عيادة باربرا للأسنان', category: 'Dental Care' },
];

export const SERVICES: ServiceItem[] = [
  {
    num: '01',
    title: {
      en: 'Marketing Strategy & Planning',
      ar: 'استراتيجية والتخطيط التسويقي',
    },
    desc: {
      en: 'Business-focused strategies built around your goals, market, and growth opportunities.',
      ar: 'استراتيجيات مبنية على أهداف أعمالك، دراسة السوق، واقتناص فرص النمو الحقيقية.',
    },
    tag: { en: 'Strategy', ar: 'استراتيجية' },
  },
  {
    num: '02',
    title: {
      en: 'Branding & Visual Identity',
      ar: 'بناء العلامة والهوية البصرية',
    },
    desc: {
      en: 'Distinctive brand identities that build recognition, trust, and set businesses apart.',
      ar: 'هويات بصرية متكاملة تصنع التميز، ترسخ الثقة، وتجعل علامتك لا تُنسى.',
    },
    tag: { en: 'Identity', ar: 'هوية' },
  },
  {
    num: '03',
    title: {
      en: 'Social Media Management',
      ar: 'إدارة منصات التواصل الاجتماعي',
    },
    desc: {
      en: 'Strategic content planning, publishing, community growth, and performance optimization.',
      ar: 'تخطيط المحتوى، النشر المنتظم، إدارة الجمهور، وتحسين الأداء بشكل مستمر.',
    },
    tag: { en: 'Social', ar: 'تواصل' },
  },
  {
    num: '04',
    title: {
      en: 'Content Creation',
      ar: 'صناعة المحتوى الإبداعي',
    },
    desc: {
      en: 'Creative concepts and engaging content designed to communicate your brand message clearly.',
      ar: 'أفكار إبداعية ومحتوى جذاب يعبّر عن رسالة علامتك ويخاطب جمهورك بذكاء.',
    },
    tag: { en: 'Creative', ar: 'إبداع' },
  },
  {
    num: '05',
    title: {
      en: 'Content Marketing',
      ar: 'التسويق بالمحتوى',
    },
    desc: {
      en: 'Strategic content distribution designed to build authority, awareness, and business goals.',
      ar: 'توزيع مدروس للمحتوى يبني الثقة، يعزز الوعي بالعلامة، ويدعم المبيعات.',
    },
    tag: { en: 'Growth', ar: 'نمو' },
  },
  {
    num: '06',
    title: {
      en: 'Website Design & Development',
      ar: 'تصميم وتطوير المواقع الإلكترونية',
    },
    desc: {
      en: 'User-focused, responsive websites designed to strengthen digital presence and drive conversions.',
      ar: 'مواقع سريعة وعصرية مصممة لتجربة مستخدم سلسة وتحويل الزوار إلى عملاء.',
    },
    tag: { en: 'Web & UX', ar: 'مواقع' },
  },
  {
    num: '07',
    title: {
      en: 'AI-Powered Systems & Assistants',
      ar: 'أنظمة وأتمتة الذكاء الاصطناعي',
    },
    desc: {
      en: 'Intelligent tools, connected workflows, and AI assistants that streamline operations and leads.',
      ar: 'أدوات ذكية، ربط الأنظمة، ومساعدين بالذكاء الاصطناعي لأتمتة العمليات وزيادة الكفاءة.',
    },
    tag: { en: 'AI & Tech', ar: 'ذكاء اصطناعي' },
  },
  {
    num: '08',
    title: {
      en: 'Photography',
      ar: 'التصوير الفوتوغرافي الاحترافي',
    },
    desc: {
      en: 'Professional photography that showcases your brand, products, and services with clarity and impact.',
      ar: 'جلسات تصوير احترافية تبرز منتجاتك وخدماتك بأعلى جودة بصرية وتأثير.',
    },
    tag: { en: 'Studio', ar: 'تصوير' },
  },
  {
    num: '09',
    title: {
      en: 'Visual Production',
      ar: 'الإنتاج المرئي والفيديو',
    },
    desc: {
      en: 'End-to-end video production, reels, and visual storytelling that bring campaigns to life.',
      ar: 'إنتاج فيديو متكامل، ريلز، وسرد بصري احترافي يحوّل الحملات إلى قصص مؤثرة.',
    },
    tag: { en: 'Production', ar: 'إنتاج' },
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
