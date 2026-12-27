import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Camera, Sparkles, Video } from 'lucide-react';
import { lp, type Lang } from '../data/avenoreData';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageSeo } from '../hooks/usePageSeo';

interface WorkPageProps {
  lang: Lang;
  onOpenBrief: (service?: string) => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({ lang, onOpenBrief }) => {
  const { content } = useSiteContent();
  const [sector, setSector] = useState<'all' | 'fnb' | 'tech' | 'health' | 'retail'>('all');

  usePageSeo({
    lang,
    titleEn: 'Case Studies & Portfolio | Avenore Agency',
    titleAr: 'أعمالنا ودراسات الحالة | وكالة أفينور',
    descEn: 'Detailed marketing, web development, paid advertising, and AI automation case studies across MENA.',
    descAr: 'دراسات حالة تفصيلية في التسويق، المواقع، الإعلانات الممولة، وأتمتة الذكاء الاصطناعي.',
  });

  const filtered = useMemo(() => {
    if (sector === 'all') return content.workCases;
    return content.workCases.filter((c) => c.sector === sector);
  }, [sector, content.workCases]);

  const filters = [
    { key: 'all' as const, label: { en: 'All Case Studies', ar: 'جميع الأعمال' } },
    { key: 'fnb' as const, label: { en: 'F&B & Dining', ar: 'المطاعم والضيافة' } },
    { key: 'tech' as const, label: { en: 'Tech & AI', ar: 'التقنية والأنظمة' } },
    { key: 'health' as const, label: { en: 'Healthcare', ar: 'الرعاية الصحية' } },
    { key: 'retail' as const, label: { en: 'Retail & Lifestyle', ar: 'التجزئة والمجتمع' } },
  ];

  return (
    <div className="bg-white">
      <section className="py-16 sm:py-24 bg-[#140542] bg-avenore-grid-dark text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#00F6FF]/12 border border-[#00F6FF]/25 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#00F6FF]">
            {lang === 'en' ? 'Case Studies & Work' : 'أعمالنا ودراسات الحالة'}
          </span>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.8rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em] max-w-4xl">
            {lang === 'en' ? (
              <>
                WORK THAT MOVES{' '}
                <span className="text-[#00F6FF]">BRANDS FORWARD.</span>
              </>
            ) : (
              <>
                أعمالٌ تصنع الفارق{' '}
                <span className="text-[#00F6FF]">وتضاعف النتائج.</span>
              </>
            )}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
            {lang === 'en'
              ? 'From direct-ordering web platforms and B2B AI automation to high-retention visual production across MENA.'
              : 'من منصات الطلب المباشر وأتمتة العملاء بالذكاء الاصطناعي إلى الإنتاج المرئي الاحترافي في المنطقة.'}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-2.5 mb-10">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setSector(f.key)}
                className={`px-5 h-11 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  sector === f.key
                    ? 'avenore-card-gradient text-white shadow-md'
                    : 'bg-[#F7F4FF] text-[#140836] hover:bg-[#430DFF]/10'
                }`}
              >
                {f.label[lang]}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {filtered.map((cs) => (
              <div
                key={cs.id}
                className="rounded-[32px] overflow-hidden bg-[#F7F4FF] border border-[#430DFF]/12 flex flex-col justify-between hover:bg-white hover:border-[#430DFF]/45 hover:shadow-2xl transition-all"
              >
                <div>
                  {cs.coverImage && (
                    <div className="h-56 w-full overflow-hidden bg-[#140542]/10">
                      <img src={cs.coverImage} alt={cs.title[lang]} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-8 pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                      <span className="font-mono-label text-xs font-bold uppercase tracking-wider text-[#430DFF]">
                        {cs.client}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white border border-[#430DFF]/15 text-xs font-medium text-[#140836]">
                        {cs.category[lang]}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#140836] leading-tight">
                      {cs.title[lang]}
                    </h2>
                    <p className="text-sm sm:text-base text-[#140836]/72 mt-3 leading-relaxed">
                      {cs.summary[lang]}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-5">
                      {cs.tags[lang].map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-white text-xs font-medium text-[#430DFF] border border-[#430DFF]/12"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-6 mt-8 border-t border-[#430DFF]/12 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="font-display text-3xl sm:text-4xl font-bold text-[#430DFF]">
                      {cs.metric}
                    </div>
                    <div className="text-xs font-medium text-[#140836]/65">
                      {cs.metricLabel[lang]}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={lp(`/work/${cs.id}`, lang)}
                      className="inline-flex items-center gap-1.5 px-4 h-11 rounded-full border border-[#430DFF]/25 text-[#430DFF] text-xs sm:text-sm font-semibold hover:bg-[#430DFF]/8 transition-colors"
                    >
                      <span>{lang === 'en' ? 'Case Study' : 'التفاصيل'}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => onOpenBrief(cs.category[lang])}
                      className="inline-flex items-center gap-2 px-5 h-11 rounded-full avenore-card-gradient text-white text-xs sm:text-sm font-semibold hover:brightness-110 transition-all cursor-pointer"
                    >
                      <span>{lang === 'en' ? 'Start Similar' : 'اطلب مماثلاً'}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#00F6FF]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F7F4FF]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 grid md:grid-cols-3 gap-5">
          <div className="rounded-[28px] bg-white border border-[#430DFF]/10 p-7">
            <Sparkles className="w-7 h-7 text-[#430DFF] mb-4" />
            <h3 className="font-display text-xl font-bold text-[#140836]">
              {lang === 'en' ? 'Creative Direction' : 'التوجيه الإبداعي'}
            </h3>
            <p className="text-sm text-[#140836]/70 mt-2">
              {lang === 'en'
                ? 'Every shoot and campaign starts with a purposeful concept tailored to your audience.'
                : 'كل حملة وتصوير يبدأ بفكرة مدروسة تخاطب جمهورك المستهدف.'}
            </p>
          </div>
          <div className="rounded-[28px] bg-white border border-[#430DFF]/10 p-7">
            <Camera className="w-7 h-7 text-[#430DFF] mb-4" />
            <h3 className="font-display text-xl font-bold text-[#140836]">
              {lang === 'en' ? 'Commercial Photography' : 'التصوير التجاري'}
            </h3>
            <p className="text-sm text-[#140836]/70 mt-2">
              {lang === 'en'
                ? 'High-clarity product, food, clinic, and lifestyle shoots ready for web and paid ads.'
                : 'صور عالية الوضوح للمنتجات، المطاعم، والعيادات جاهزة للمواقع والإعلانات.'}
            </p>
          </div>
          <div className="rounded-[28px] bg-white border border-[#430DFF]/10 p-7">
            <Video className="w-7 h-7 text-[#430DFF] mb-4" />
            <h3 className="font-display text-xl font-bold text-[#140836]">
              {lang === 'en' ? 'Short-Form Reels & Films' : 'إنتاج الريلز والأفلام'}
            </h3>
            <p className="text-sm text-[#140836]/70 mt-2">
              {lang === 'en'
                ? 'Vertical storytelling engineered for retention, engagement, and brand recall.'
                : 'فيديوهات قصيرة مصممة لجذب الانتباه وتحقيق أعلى تفاعل.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
