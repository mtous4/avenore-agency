import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { lp, type Lang } from '../data/avenoreData';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageSeo } from '../hooks/usePageSeo';

interface ServiceDetailPageProps {
  lang: Lang;
  onOpenBrief: (service?: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ lang, onOpenBrief }) => {
  const { slug } = useParams();
  const { content } = useSiteContent();
  const service = content.services.find((s) => s.slug === slug) || content.services[0];
  const relatedCases = content.workCases.filter((c) => c.relatedServiceSlug === service.slug);
  const relatedPosts = content.articles.filter(
    (p) => p.status === 'published' && p.relatedServiceSlug === service.slug
  );

  usePageSeo({
    lang,
    titleEn: `${service.title.en} | Avenore Agency`,
    titleAr: `${service.title.ar} | وكالة أفينور`,
    descEn: service.desc.en,
    descAr: service.desc.ar,
  });

  return (
    <div className="bg-white">
      <section className="py-16 sm:py-24 bg-[#140542] bg-avenore-grid-dark text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <Link
            to={lp('/services', lang)}
            className="inline-flex items-center gap-2 text-xs font-mono-label uppercase tracking-[0.14em] text-[#00F6FF] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'en' ? 'All Services' : 'جميع الخدمات'}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono-label text-xs font-bold bg-[#00F6FF] text-[#140542] px-3 py-1 rounded-full">
              {service.num}
            </span>
            <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-white/80">
              {service.tag[lang]}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.3rem,5vw,4.4rem)] font-bold uppercase max-w-4xl">
            {service.title[lang]}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            {service.overview[lang]}
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => onOpenBrief(service.title[lang])}
              className="inline-flex items-center gap-2 px-7 h-13 rounded-full bg-[#00F6FF] text-[#140542] text-sm sm:text-base font-semibold hover:bg-white transition-colors cursor-pointer"
            >
              <span>{lang === 'en' ? 'Request This Service' : 'اطلب هذه الخدمة الآن'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            {service.image && (
              <div className="rounded-[28px] overflow-hidden border border-[#430DFF]/12 shadow-md">
                <img src={service.image} alt={service.title[lang]} className="w-full max-h-[380px] object-cover" />
              </div>
            )}
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#140836]">
              {lang === 'en' ? 'What Is Included' : 'ماذا تشمل هذه الخدمة؟'}
            </h2>
            <p className="text-base text-[#140836]/75 leading-relaxed">
              {service.desc[lang]}
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {service.deliverables[lang].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-[#F7F4FF] border border-[#430DFF]/10 p-5 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#430DFF] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#140836]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            {relatedCases.length > 0 && (
              <div className="rounded-[28px] bg-[#F7F4FF] border border-[#430DFF]/12 p-7 space-y-4">
                <span className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#430DFF]">
                  {lang === 'en' ? 'Related Case Study' : 'دراسة حالة مرتبطة'}
                </span>
                {relatedCases.map((cs) => (
                  <Link
                    key={cs.id}
                    to={lp(`/work/${cs.id}`, lang)}
                    className="block rounded-2xl bg-white p-5 border border-[#430DFF]/10 hover:border-[#430DFF] transition-colors"
                  >
                    <div className="font-display text-lg font-bold text-[#140836]">{cs.title[lang]}</div>
                    <div className="text-xs text-[#430DFF] font-semibold mt-2">
                      {cs.metric} — {cs.metricLabel[lang]}
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {relatedPosts.length > 0 && (
              <div className="rounded-[28px] bg-[#F7F4FF] border border-[#430DFF]/12 p-7 space-y-4">
                <span className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#430DFF]">
                  {lang === 'en' ? 'Related Articles' : 'مقالات ذات صلة'}
                </span>
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    to={lp(`/articles/${post.slug}`, lang)}
                    className="block rounded-2xl bg-white p-5 border border-[#430DFF]/10 hover:border-[#430DFF] transition-colors"
                  >
                    <div className="font-display text-base font-bold text-[#140836]">{post.title[lang]}</div>
                    <div className="text-xs text-[#140836]/60 mt-1">{post.readTime[lang]}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
