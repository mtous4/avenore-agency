import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Calendar, Layers, Target } from 'lucide-react';
import { lp, type Lang } from '../data/avenoreData';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageSeo } from '../hooks/usePageSeo';

interface WorkDetailPageProps {
  lang: Lang;
  onOpenBrief: (service?: string) => void;
}

export const WorkDetailPage: React.FC<WorkDetailPageProps> = ({ lang, onOpenBrief }) => {
  const { id } = useParams();
  const { content } = useSiteContent();
  const cs = content.workCases.find((c) => c.id === id) || content.workCases[0];
  const relatedService = content.services.find((s) => s.slug === cs.relatedServiceSlug);

  usePageSeo({
    lang,
    titleEn: `${cs.client} Case Study | Avenore Agency`,
    titleAr: `دراسة حالة ${cs.client} | وكالة أفينور`,
    descEn: cs.summary.en,
    descAr: cs.summary.ar,
  });

  return (
    <div className="bg-white">
      <section className="py-16 sm:py-24 bg-[#140542] bg-avenore-grid-dark text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <Link
            to={lp('/work', lang)}
            className="inline-flex items-center gap-2 text-xs font-mono-label uppercase tracking-[0.14em] text-[#00F6FF] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'en' ? 'Back to Case Studies' : 'العودة إلى الأعمال'}</span>
          </Link>

          <span className="block font-mono-label text-xs uppercase tracking-[0.18em] text-[#00F6FF]">
            {cs.client}
          </span>
          <h1 className="mt-3 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold uppercase max-w-4xl">
            {cs.title[lang]}
          </h1>

          <div className="mt-8 grid sm:grid-cols-3 gap-4 max-w-3xl">
            <div className="rounded-2xl bg-[#1D0959] border border-white/12 p-5">
              <div className="font-display text-3xl font-bold text-[#00F6FF]">{cs.metric}</div>
              <div className="text-xs text-white/75 mt-1">{cs.metricLabel[lang]}</div>
            </div>
            <div className="rounded-2xl bg-[#1D0959] border border-white/12 p-5">
              <div className="flex items-center gap-2 text-xs text-[#00F6FF] font-mono-label uppercase">
                <Calendar className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Duration' : 'فترة الحملة'}</span>
              </div>
              <div className="text-sm font-semibold mt-2">{cs.period[lang]}</div>
            </div>
            <div className="rounded-2xl bg-[#1D0959] border border-white/12 p-5">
              <div className="flex items-center gap-2 text-xs text-[#00F6FF] font-mono-label uppercase">
                <Layers className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Platforms' : 'المنصات'}</span>
              </div>
              <div className="text-xs font-medium mt-2 text-white/85">{cs.platforms.join(' • ')}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-6">
            {cs.coverImage && (
              <div className="rounded-[28px] overflow-hidden border border-[#430DFF]/12 shadow-lg">
                <img src={cs.coverImage} alt={cs.title[lang]} className="w-full max-h-[440px] object-cover" />
              </div>
            )}
            <div className="rounded-[28px] bg-[#F7F4FF] border border-[#430DFF]/12 p-7 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#430DFF] mb-2">
                {lang === 'en' ? '01. The Challenge' : '01. التحدي'}
              </h2>
              <p className="text-base text-[#140836]/80 leading-relaxed">{cs.challenge[lang]}</p>
            </div>

            <div className="rounded-[28px] bg-[#F7F4FF] border border-[#430DFF]/12 p-7 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#430DFF] mb-2">
                {lang === 'en' ? '02. Strategic Goal' : '02. الهدف الاستراتيجي'}
              </h2>
              <p className="text-base text-[#140836]/80 leading-relaxed">{cs.goal[lang]}</p>
            </div>

            <div className="rounded-[28px] bg-[#F7F4FF] border border-[#430DFF]/12 p-7 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#430DFF] mb-2">
                {lang === 'en' ? '03. Measurement & Verification' : '03. آلية الاحتساب والنتيجة'}
              </h2>
              <p className="text-base text-[#140836]/80 leading-relaxed">{cs.methodology[lang]}</p>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-5">
            {relatedService && (
              <div className="rounded-[28px] avenore-card-gradient text-white p-7 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono-label uppercase text-[#00F6FF]">
                  <Target className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Primary Service Used' : 'الخدمة الأساسية'}</span>
                </div>
                <h3 className="font-display text-xl font-bold">{relatedService.title[lang]}</h3>
                <p className="text-sm text-white/80">{relatedService.desc[lang]}</p>
                <div className="flex flex-col gap-2.5 pt-2">
                  <Link
                    to={lp(`/services/${relatedService.slug}`, lang)}
                    className="h-11 rounded-full bg-white text-[#430DFF] text-xs font-semibold flex items-center justify-center gap-2"
                  >
                    <span>{lang === 'en' ? 'Explore Service' : 'تفاصيل الخدمة'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenBrief(relatedService.title[lang])}
                    className="h-11 rounded-full border border-white/30 text-white text-xs font-semibold hover:bg-white/10 cursor-pointer"
                  >
                    {lang === 'en' ? 'Request Similar Project' : 'اطلب مشروعاً مماثلاً'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
