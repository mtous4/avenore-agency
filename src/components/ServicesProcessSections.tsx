import React, { useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Camera,
  CheckCircle2,
  Cpu,
  Globe,
  Mail,
  MapPin,
  Sparkles,
  Video,
  Workflow,
} from 'lucide-react';
import { AvenoreLogo, FluidPattern } from './BrandAssets';
import { REGIONS, ROADMAP, SERVICES, type Lang } from '../data/avenoreData';

interface Props {
  lang: Lang;
  onOpenBrief: (preselectedService?: string) => void;
}

export const ServicesProcessSections: React.FC<Props> = ({ lang, onOpenBrief }) => {
  const [activeRegion, setActiveRegion] = useState(REGIONS[0].code);

  return (
    <>
      {/* SERVICES BENTO GRID (01 - 09 + CTA CARD) */}
      <section id="services" className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-[#0B0B14]/12 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#430DFF]">
                {lang === 'en' ? 'Our Services' : 'خدماتنا'}
              </span>
              <h2 className="mt-4 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-normal uppercase leading-[0.98] tracking-[-0.03em] text-[#0B0B14]">
                {lang === 'en' ? (
                  <>
                    EVERYTHING YOUR BRAND NEEDS TO{' '}
                    <span className="text-[#430DFF] font-medium">MOVE FORWARD.</span>
                  </>
                ) : (
                  <>
                    كل ما تحتاجه علامتك{' '}
                    <span className="text-[#430DFF] font-medium">للانطلاق للأمام.</span>
                  </>
                )}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#0B0B14]/68 max-w-md">
              {lang === 'en'
                ? 'Integrated marketing and technology solutions that strengthen your presence, communicate your value, and convert attention into growth.'
                : 'حلول تسويقية وتقنية متكاملة تعزز حضورك الرقمي، توصل قيمتك بوضوح، وتحوّل التفاعل إلى نمو حقيقي.'}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((svc) => (
              <button
                key={svc.num}
                type="button"
                onClick={() => onOpenBrief(svc.title[lang])}
                className="group text-start rounded-[28px] bg-[#F6F8FC] border border-[#0B0B14]/8 p-7 flex flex-col justify-between min-h-[210px] hover:bg-white hover:border-[#430DFF]/45 hover:shadow-[0_22px_50px_-15px_rgba(67,13,255,0.18)] transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-xs font-semibold text-[#430DFF] bg-[#430DFF]/8 px-3 py-1 rounded-full">
                    {svc.num}
                  </span>
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#0B0B14]/45">
                    {svc.tag[lang]}
                  </span>
                </div>

                <div className="mt-6">
                  <h3 className="font-display text-xl font-semibold text-[#0B0B14] group-hover:text-[#430DFF] transition-colors">
                    {svc.title[lang]}
                  </h3>
                  <p className="text-sm text-[#0B0B14]/68 mt-2 leading-relaxed">
                    {svc.desc[lang]}
                  </p>
                </div>

                <div className="mt-5 flex justify-end">
                  <span className="w-9 h-9 rounded-full bg-white border border-[#0B0B14]/10 flex items-center justify-center text-[#0B0B14]/60 group-hover:bg-[#430DFF] group-hover:text-white group-hover:border-[#430DFF] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}

            {/* Trifid-inspired 10th Solid CTA Bento Card */}
            <div className="sm:col-span-2 lg:col-span-3 rounded-[28px] avenore-card-gradient text-white p-8 sm:p-10 flex flex-wrap items-center justify-between gap-6 shadow-[0_24px_60px_-15px_rgba(67,13,255,0.45)]">
              <div className="max-w-xl">
                <span className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#00F6FF]">
                  + {lang === 'en' ? 'Custom Growth Plan' : 'خطة مخصصة لعلامتك'}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-medium mt-2">
                  {lang === 'en'
                    ? 'Not sure where to start?'
                    : 'غير متأكد من أين تبدأ؟'}
                </h3>
                <p className="text-sm sm:text-base text-white/85 mt-2">
                  {lang === 'en'
                    ? "Tell us your goal and timeline — we'll map out the exact mix of strategy, content, web, and AI you actually need."
                    : 'أخبرنا بأهدافك والجدول الزمني، وسنحدد لك المزيج الأنسب من الاستراتيجية، المحتوى، الموقع، والذكاء الاصطناعي.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenBrief()}
                className="inline-flex items-center gap-2 px-7 h-13 rounded-full bg-[#00F6FF] text-[#0B0B14] text-sm sm:text-base font-semibold hover:bg-white transition-colors cursor-pointer"
              >
                <span>{lang === 'en' ? 'Start a Project' : 'ابدأ مشروعك'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* DARK OBSIDIAN SECTION: DIGITAL & AI VALUE */}
      <section className="py-20 sm:py-28 bg-[#070710] bg-avenore-grid-dark text-white relative overflow-hidden">
        <div className="pointer-events-none absolute top-0 end-0 w-[440px] h-[440px] opacity-15">
          <FluidPattern className="w-full h-full" color="#1AB9FF" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#00F6FF]">
                <Cpu className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Digital & AI Systems' : 'التحول الرقمي والذكاء الاصطناعي'}</span>
              </span>
              <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.9rem)] font-normal uppercase leading-[0.98] tracking-[-0.03em]">
                {lang === 'en' ? (
                  <>
                    TURN DIGITAL POTENTIAL INTO{' '}
                    <span className="text-[#00F6FF] font-medium">BUSINESS VALUE.</span>
                  </>
                ) : (
                  <>
                    حوّل حضورك الرقمي إلى{' '}
                    <span className="text-[#00F6FF] font-medium">قيمة حقيقية للأعمال.</span>
                  </>
                )}
              </h2>
            </div>

            <p className="lg:col-span-5 text-sm sm:text-base text-white/70 leading-relaxed">
              {lang === 'en'
                ? 'Your digital presence should do more than look professional. It should support your business goals, simplify customer journeys, and make your marketing work more effectively.'
                : 'حضورك الرقمي يجب أن يتجاوز المظهر الجميل؛ عليه أن يدعم أهدافك، يبسّط رحلة العميل، ويضاعف كفاءة تسويقك.'}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Website Design & Development Card */}
            <div className="rounded-[32px] bg-white/[0.04] border border-white/10 p-7 sm:p-9 flex flex-col justify-between hover:border-[#1AB9FF]/50 transition-colors">
              {/* UI Wireframe Graphic */}
              <div className="rounded-2xl bg-[#0E1020] border border-white/10 p-5 mb-7">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00F6FF]" />
                  <div className="ms-3 h-5 flex-1 rounded-full bg-white/5" />
                </div>
                <div className="grid grid-cols-12 gap-3 items-center">
                  <div className="col-span-7 space-y-2.5">
                    <div className="h-3 w-4/5 rounded-full bg-white/20" />
                    <div className="h-2.5 w-full rounded-full bg-white/10" />
                    <div className="h-2.5 w-2/3 rounded-full bg-white/10" />
                    <div className="pt-2">
                      <span className="inline-block h-7 w-24 rounded-full avenore-card-gradient" />
                    </div>
                  </div>
                  <div className="col-span-5 h-24 rounded-xl bg-gradient-to-br from-[#430DFF]/40 to-[#00F6FF]/20 border border-[#00F6FF]/30 flex items-center justify-center">
                    <Globe className="w-8 h-8 text-[#00F6FF]" />
                  </div>
                </div>
              </div>

              <div>
                <span className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.14em] text-[#1AB9FF]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Better Digital Experiences' : 'تجارب رقمية أفضل'}</span>
                </span>
                <h3 className="font-display text-2xl font-semibold mt-2">
                  {lang === 'en' ? 'Website Design & Development' : 'تصميم وتطوير المواقع الإلكترونية'}
                </h3>
                <p className="text-sm sm:text-base text-white/70 mt-2 leading-relaxed">
                  {lang === 'en'
                    ? 'We build responsive, user-focused websites that strengthen brand credibility, improve the user experience, and guide visitors toward meaningful action.'
                    : 'نصمم ونطور مواقع متجاوبة تركز على المستخدم، تعزز موثوقية علامتك، وتوجّه الزوار نحو اتخاذ قرار الشراء أو التواصل.'}
                </p>
              </div>
            </div>

            {/* AI-Powered Systems & Automation Card */}
            <div className="rounded-[32px] bg-white/[0.04] border border-white/10 p-7 sm:p-9 flex flex-col justify-between hover:border-[#00F6FF]/50 transition-colors">
              {/* Workflow Diagram Graphic */}
              <div className="rounded-2xl bg-[#0E1020] border border-white/10 p-5 mb-7 flex items-center justify-between gap-3">
                <div className="space-y-3">
                  <div className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono-label text-white/80">
                    Lead Capture
                  </div>
                  <div className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono-label text-white/80">
                    CRM Sync
                  </div>
                </div>
                <div className="w-16 h-16 rounded-2xl avenore-card-gradient flex items-center justify-center shadow-[0_0_30px_rgba(0,246,255,0.35)] shrink-0">
                  <Bot className="w-8 h-8 text-white" />
                </div>
                <div className="space-y-3">
                  <div className="px-3 py-2 rounded-xl bg-[#00F6FF]/10 border border-[#00F6FF]/30 text-xs font-mono-label text-[#00F6FF]">
                    AI Assistant
                  </div>
                  <div className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono-label text-white/80">
                    Analytics
                  </div>
                </div>
              </div>

              <div>
                <span className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.14em] text-[#00F6FF]">
                  <Workflow className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Smarter Business Operations' : 'عمليات تشغيل أذكى'}</span>
                </span>
                <h3 className="font-display text-2xl font-semibold mt-2">
                  {lang === 'en' ? 'AI-Powered Systems & Automation' : 'أنظمة الذكاء الاصطناعي والأتمتة'}
                </h3>
                <p className="text-sm sm:text-base text-white/70 mt-2 leading-relaxed">
                  {lang === 'en'
                    ? 'We connect tools, data, and workflows to reduce repetitive tasks, streamline lead management, and improve operational efficiency.'
                    : 'نربط الأدوات، البيانات، ومسارات العمل لتقليل المهام المتكررة، تسريع إدارة العملاء المحتملين، ورفع كفاءة التشغيل.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CREATIVE SHOWCASE: MAKE YOUR BRAND IMPOSSIBLE TO IGNORE */}
      <section className="py-20 sm:py-24 bg-[#F6F8FC]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#430DFF]/10 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#430DFF]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Creative Studio' : 'الاستوديو الإبداعي'}</span>
              </span>

              <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.75rem)] font-normal uppercase leading-[0.98] tracking-[-0.03em] text-[#0B0B14]">
                {lang === 'en' ? (
                  <>
                    MAKE YOUR BRAND IMPOSSIBLE TO{' '}
                    <span className="text-[#430DFF] font-medium">IGNORE.</span>
                  </>
                ) : (
                  <>
                    اجعل علامتك التجارية{' '}
                    <span className="text-[#430DFF] font-medium">مستحيلة التجاهل.</span>
                  </>
                )}
              </h2>

              <p className="text-base text-[#0B0B14]/72 leading-relaxed">
                {lang === 'en'
                  ? 'In a crowded market, the way your brand communicates makes the difference. We create strategic content and professional visuals that capture attention, communicate value, and give your audience a reason to engage.'
                  : 'في سوق مزدحم، طريقة تواصلك هي الفارق الحقيقي. نصنع محتوى استراتيجياً وصوراً احترافية تخطف الانتباه وتمنح جمهورك سبباً للتفاعل.'}
              </p>

              <div className="space-y-3 pt-2">
                <div className="rounded-2xl bg-white border border-[#0B0B14]/8 p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl avenore-card-gradient text-white flex items-center justify-center shrink-0">
                    <Video className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-[#0B0B14]">
                      {lang === 'en' ? 'Content Creation & Marketing' : 'صناعة والتسويق بالمحتوى'}
                    </h4>
                    <p className="text-sm text-[#0B0B14]/68 mt-1">
                      {lang === 'en'
                        ? 'Creative concepts, social media content, short-form videos, and storytelling tailored to your audience.'
                        : 'أفكار إبداعية، محتوى منصات التواصل، فيديوهات قصيرة، وسرد قصصي مصمم خصيصاً لجمهورك.'}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-[#0B0B14]/8 p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl avenore-card-gradient text-white flex items-center justify-center shrink-0">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-[#0B0B14]">
                      {lang === 'en' ? 'Photography & Visual Production' : 'التصوير والإنتاج المرئي'}
                    </h4>
                    <p className="text-sm text-[#0B0B14]/68 mt-1">
                      {lang === 'en'
                        ? 'Professional photography and video production that showcase your products, services, and brand at their best.'
                        : 'تصوير فوتوغرافي وإنتاج مرئي احترافي يبرز منتجاتك وخدماتك بأفضل صورة ممكنة.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[36px] avenore-card-gradient p-8 sm:p-10 text-white relative overflow-hidden shadow-[0_28px_70px_-20px_rgba(67,13,255,0.45)] min-h-[380px] flex flex-col justify-between">
                <div className="pointer-events-none absolute -top-12 -end-12 w-64 h-64 opacity-25">
                  <FluidPattern className="w-full h-full" color="#00F6FF" />
                </div>

                <div className="relative z-10 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 p-5 aspect-[4/3] flex flex-col justify-between">
                    <Camera className="w-6 h-6 text-[#00F6FF]" />
                    <span className="font-mono-label text-xs uppercase tracking-wider">
                      {lang === 'en' ? 'Studio Shoots' : 'تصوير استوديو'}
                    </span>
                  </div>
                  <div className="rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 p-5 aspect-[4/3] flex flex-col justify-between translate-y-4">
                    <Video className="w-6 h-6 text-[#00F6FF]" />
                    <span className="font-mono-label text-xs uppercase tracking-wider">
                      {lang === 'en' ? 'Reels & Motion' : 'ريلز وإنتاج'}
                    </span>
                  </div>
                </div>

                <div className="relative z-10 mt-10 pt-6 border-t border-white/20">
                  <span className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#00F6FF]">
                    {lang === 'en' ? 'Content With Purpose' : 'محتوى يصنع فارقاً'}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium uppercase mt-1">
                    {lang === 'en' ? 'CREATIVITY THAT CONNECTS.' : 'إبداعٌ يلامس جمهورك.'}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW WE WORK: 4-STEP ROADMAP */}
      <section id="process" className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="max-w-3xl mb-14">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#430DFF]/10 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#430DFF]">
              {lang === 'en' ? 'How We Work' : 'كيف نعمل'}
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.85rem)] font-normal uppercase leading-[0.98] tracking-[-0.03em] text-[#0B0B14]">
              {lang === 'en' ? (
                <>
                  WE BUILD GROWTH WITH{' '}
                  <span className="text-[#430DFF] font-medium">PURPOSE.</span>
                </>
              ) : (
                <>
                  نبني النمو بخطوات{' '}
                  <span className="text-[#430DFF] font-medium">مدروسة.</span>
                </>
              )}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ROADMAP.map((step) => (
              <div
                key={step.num}
                className={`rounded-[28px] p-7 flex flex-col justify-between min-h-[260px] transition-all ${
                  step.highlight
                    ? 'avenore-card-gradient text-white shadow-[0_24px_55px_-15px_rgba(67,13,255,0.5)]'
                    : 'bg-[#F6F8FC] border border-[#0B0B14]/8 text-[#0B0B14] hover:border-[#430DFF]/35'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`w-10 h-10 rounded-full font-mono-label text-xs font-bold flex items-center justify-center ${
                      step.highlight
                        ? 'bg-white text-[#430DFF]'
                        : 'bg-[#430DFF] text-white'
                    }`}
                  >
                    {step.num}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-lg font-semibold leading-snug">
                    {step.title[lang]}
                  </h3>
                  <p
                    className={`text-sm mt-2.5 leading-relaxed ${
                      step.highlight ? 'text-white/85' : 'text-[#0B0B14]/68'
                    }`}
                  >
                    {step.desc[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DARK OBSIDIAN SECTION: REGIONAL PRESENCE */}
      <section className="py-20 sm:py-28 bg-[#070710] bg-avenore-grid-dark text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#00F6FF]">
                <MapPin className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Where We Operate' : 'نطاق عملنا'}</span>
              </span>

              <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.9rem)] font-normal uppercase leading-[0.98] tracking-[-0.03em]">
                {lang === 'en' ? (
                  <>
                    BUILT FOR THE REGION.{' '}
                    <span className="text-[#00F6FF] font-medium">OPERATING EVERYWHERE.</span>
                  </>
                ) : (
                  <>
                    حضورٌ قوي في{' '}
                    <span className="text-[#00F6FF] font-medium">أبرز أسواق المنطقة.</span>
                  </>
                )}
              </h2>

              <p className="text-base text-white/70 max-w-lg">
                {lang === 'en'
                  ? '4 core MENA markets. One integrated culture of strategy, creativity, and technology.'
                  : '4 أسواق رئيسية في الشرق الأوسط وشمال أفريقيا، بثقافة عمل واحدة تجمع الإبداع بالتقنية.'}
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {REGIONS.map((reg) => {
                  const isActive = activeRegion === reg.code;
                  return (
                    <button
                      key={reg.code}
                      type="button"
                      onClick={() => setActiveRegion(reg.code)}
                      className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'avenore-card-gradient text-white shadow-[0_10px_25px_-6px_rgba(0,246,255,0.45)]'
                          : 'bg-white/8 text-white/80 hover:bg-white/15 border border-white/10'
                      }`}
                    >
                      {reg.country[lang]} • {reg.city[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Regional Node Radar */}
            <div className="lg:col-span-6">
              <div className="relative rounded-[32px] bg-[#0D0E1B] border border-white/10 h-[320px] sm:h-[360px] overflow-hidden p-6">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(67,13,255,0.22),transparent_70%)]" />
                <svg viewBox="0 0 100 100" className="w-full h-full opacity-30" aria-hidden="true">
                  <line x1="18" y1="44" x2="34" y2="36" stroke="#00F6FF" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
                  <line x1="34" y1="36" x2="52" y2="56" stroke="#00F6FF" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
                  <line x1="52" y1="56" x2="74" y2="52" stroke="#00F6FF" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
                  <line x1="34" y1="36" x2="74" y2="52" stroke="#1AB9FF" strokeWidth="0.3" strokeDasharray="1.5 1.5" />
                </svg>

                {REGIONS.map((reg) => {
                  const isActive = activeRegion === reg.code;
                  return (
                    <button
                      key={reg.code}
                      type="button"
                      onClick={() => setActiveRegion(reg.code)}
                      style={{ left: `${reg.x}%`, top: `${reg.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                    >
                      <span
                        className={`block w-4 h-4 rounded-full transition-transform ${
                          isActive
                            ? 'bg-[#00F6FF] scale-125 shadow-[0_0_24px_#00F6FF]'
                            : 'bg-[#430DFF] border border-[#00F6FF]/60 group-hover:scale-110'
                        }`}
                      />
                      <span
                        className={`mt-2 inline-block px-2.5 py-1 rounded-full text-[11px] font-mono-label whitespace-nowrap transition-colors ${
                          isActive
                            ? 'bg-white text-[#0B0B14] font-semibold'
                            : 'bg-white/10 text-white/80'
                        }`}
                      >
                        {reg.city[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION BANNER (READY TO GROW?) */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="rounded-[36px] avenore-card-gradient text-white p-8 sm:p-14 relative overflow-hidden shadow-[0_30px_80px_-20px_rgba(67,13,255,0.5)]">
            <div className="pointer-events-none absolute -bottom-20 -end-16 w-[380px] h-[380px] opacity-20">
              <FluidPattern className="w-full h-full" color="#00F6FF" />
            </div>

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/15 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#00F6FF]">
                  {lang === 'en' ? 'Start Something Real' : 'ابدأ رحلة النمو'}
                </span>
                <h2 className="font-display text-[clamp(2.4rem,5vw,4.2rem)] font-normal uppercase leading-[0.96] tracking-[-0.03em]">
                  {lang === 'en' ? 'READY TO GROW?' : 'هل أنت مستعد للنمو؟'}
                </h2>
                <p className="text-base sm:text-lg text-white/85 max-w-xl">
                  {lang === 'en'
                    ? "Let's build a marketing strategy around your business goals."
                    : 'دعنا نبني استراتيجية تسويقية متكاملة حول أهداف نمو أعمالك.'}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenBrief()}
                    className="inline-flex items-center gap-2 px-7 h-13 rounded-full bg-white text-[#430DFF] text-sm sm:text-base font-semibold hover:bg-[#00F6FF] hover:text-[#0B0B14] transition-colors cursor-pointer"
                  >
                    <span>{lang === 'en' ? 'Start a Project' : 'ابدأ مشروعك'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <a
                    href="mailto:Avenore00@gmail.com"
                    className="inline-flex items-center gap-2 px-6 h-13 rounded-full border border-white/30 text-white text-sm sm:text-base font-medium hover:bg-white/10 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Avenore00@gmail.com</span>
                  </a>
                </div>
              </div>

              {/* Contact Card echoing Slide 6 */}
              <div className="lg:col-span-5">
                <div className="rounded-[28px] bg-white text-[#0B0B14] p-6 sm:p-7 shadow-2xl space-y-4">
                  <div>
                    <div className="font-display text-2xl font-bold text-[#430DFF]">AVENORE</div>
                    <div className="text-xs font-medium text-[#0B0B14]/65">
                      {lang === 'en' ? 'Full-Service Marketing Agency' : 'وكالة تسويق متكاملة الخدمات'}
                    </div>
                  </div>
                  <div className="text-xs text-[#0B0B14]/70 flex items-center gap-1.5 pb-3 border-b border-[#0B0B14]/8">
                    <MapPin className="w-3.5 h-3.5 text-[#430DFF]" />
                    <span>Jordan | Saudi Arabia | UAE | Egypt</span>
                  </div>
                  <div className="space-y-2.5 text-sm">
                    <a
                      href="https://avenoreagency.com"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 p-3 rounded-2xl bg-[#F4F6FB] hover:bg-[#430DFF]/8 transition-colors"
                    >
                      <span className="w-8 h-8 rounded-xl bg-[#430DFF] text-white flex items-center justify-center">
                        <Globe className="w-4 h-4" />
                      </span>
                      <span className="font-medium text-[#430DFF]">Avenoreagency.com</span>
                    </a>
                    <a
                      href="mailto:Avenore00@gmail.com"
                      className="flex items-center gap-3 p-3 rounded-2xl bg-[#F4F6FB] hover:bg-[#430DFF]/8 transition-colors"
                    >
                      <span className="w-8 h-8 rounded-xl bg-[#430DFF] text-white flex items-center justify-center">
                        <Mail className="w-4 h-4" />
                      </span>
                      <span className="font-medium text-[#430DFF]">Avenore00@gmail.com</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#070710] text-white pt-16 pb-10 border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <AvenoreLogo dark />
              <p className="text-sm text-white/65 max-w-sm leading-relaxed">
                {lang === 'en'
                  ? 'A full-service marketing agency connecting strategy, branding, content, web development, and AI automation across Jordan, Saudi Arabia, UAE, and Egypt.'
                  : 'وكالة تسويق متكاملة تجمع بين الاستراتيجية، الهوية، المحتوى، تطوير المواقع، وأتمتة الذكاء الاصطناعي في الأردن، السعودية، الإمارات، ومصر.'}
              </p>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#00F6FF] mb-4">
                {lang === 'en' ? 'Services' : 'الخدمات'}
              </h4>
              <ul className="space-y-2 text-sm text-white/70">
                {SERVICES.slice(0, 6).map((s) => (
                  <li key={s.num}>
                    <a href="#services" className="hover:text-white transition-colors">
                      {s.title[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#00F6FF] mb-4">
                {lang === 'en' ? 'Quick Links' : 'روابط سريعة'}
              </h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    {lang === 'en' ? 'About Avenore' : 'من نحن'}
                  </a>
                </li>
                <li>
                  <a href="#ecosystem" className="hover:text-white transition-colors">
                    {lang === 'en' ? 'Connected Ecosystem' : 'المنظومة المتكاملة'}
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-white transition-colors">
                    {lang === 'en' ? 'How We Work' : 'آلية العمل'}
                  </a>
                </li>
                <li>
                  <a href="#clients" className="hover:text-white transition-colors">
                    {lang === 'en' ? 'Our Clients' : 'عملاؤنا'}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-white/50">
            <span>© {new Date().getFullYear()} Avenore Agency. All rights reserved.</span>
            <span className="font-mono-label tracking-[0.14em] uppercase">
              Smooth Like Water.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};
