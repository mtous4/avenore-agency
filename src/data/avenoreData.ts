export type Lang = 'en' | 'ar';

export interface ServiceItem {
  num: string;
  slug: string;
  category: 'strategy' | 'content' | 'tech';
  title: { en: string; ar: string };
  desc: { en: string; ar: string };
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
  metric: string;
  metricLabel: { en: string; ar: string };
  tags: { en: string[]; ar: string[] };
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
    tag: { en: 'Production', ar: 'إنتاج' },
    deliverables: {
      en: ['Commercial Brand Films', 'High-Retention Vertical Reels', 'Motion Graphics & Editing', 'Sound Design & Color Grading'],
      ar: ['أفلام إعلانية للعلامات', 'فيديوهات ريلز سريعة الانتشار', 'موشن جرافيك ومونتاج', 'هندسة صوتية وتصحيح ألوان'],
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
    metric: '3.4x',
    metricLabel: { en: 'Direct Order Growth', ar: 'نمو الطلب المباشر' },
    tags: {
      en: ['Website UX', 'Food Photography', 'Paid Social'],
      ar: ['تصميم الموقع', 'تصوير المنتجات', 'إعلانات ممولة'],
    },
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
    metric: '-62%',
    metricLabel: { en: 'Lead Response Time', ar: 'تقليص وقت الاستجابة' },
    tags: {
      en: ['Brand Positioning', 'AI Workflows', 'B2B Content'],
      ar: ['تموضع العلامة', 'أتمتة ذكية', 'محتوى شركات'],
    },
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
    metric: '+180%',
    metricLabel: { en: 'Monthly Consultations', ar: 'نمو الحجوزات الشهرية' },
    tags: {
      en: ['Visual Production', 'Social Strategy', 'Local Ads'],
      ar: ['إنتاج الفيديو', 'إدارة التواصل', 'حملات محلية'],
    },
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
    metric: '1.2M+',
    metricLabel: { en: 'Regional Campaign Reach', ar: 'وصول إقليمي للحملات' },
    tags: {
      en: ['Campaign Strategy', 'Photography', 'Reels Production'],
      ar: ['استراتيجية الحملات', 'تصوير ميداني', 'إنتاج ريلز'],
    },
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
