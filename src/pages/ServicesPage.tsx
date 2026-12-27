import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { lp, type Lang } from '../data/avenoreData';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageSeo } from '../hooks/usePageSeo';

interface ServicesPageProps {
  lang: Lang;
  onOpenBrief: (service?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ lang, onOpenBrief }) => {
  const { content } = useSiteContent();
  const [filter, setFilter] = useState<'all' | 'strategy' | 'content' | 'ads' | 'tech'>('all');

  usePageSeo({
    lang,
    titleEn: 'Services — Strategy, Paid Ads, Web & AI | Avenore Agency',
    titleAr: 'الخدمات — الاستراتيجية، الإعلانات الممولة، المواقع والذكاء الاصطناعي | أفينور',
    descEn: 'Explore integrated services including Marketing Strategy, Branding, Google & Meta Ads, Websites, and AI Automation.',
    descAr: 'اكتشف خدماتنا المتكاملة التي تشمل الاستراتيجية، الهوية، إعلانات Google وMeta، المواقع، وأتمتة الذكاء الاصطناعي.',
  });

  const filteredServices = useMemo(() => {
    if (filter === 'all') return content.services;
    return content.services.filter((s) => s.category === filter);
  }, [filter, content.services]);

  const filters = [
    { key: 'all' as const, label: { en: `All ${content.services.length} Services`, ar: `جميع الخدمات (${content.services.length})` } },
    { key: 'strategy' as const, label: { en: 'Strategy & Brand', ar: 'الاستراتيجية والهوية' } },
    { key: 'ads' as const, label: { en: 'Google & Meta Ads', ar: 'الإعلانات الممولة' } },
    { key: 'content' as const, label: { en: 'Content & Studio', ar: 'المحتوى والإنتاج' } },
    { key: 'tech' as const, label: { en: 'Web & AI Systems', ar: 'المواقع والذكاء الاصطناعي' } },
  ];

  return (
    <div className="bg-white">
      <section className="py-16 sm:py-24 bg-[#140542] bg-avenore-grid-dark text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#00F6FF]/12 border border-[#00F6FF]/25 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#00F6FF]">
            {lang === 'en' ? 'Our Services' : 'خدماتنا المتكاملة'}
          </span>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.8rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em] max-w-4xl">
            {lang === 'en' ? (
              <>
                EVERYTHING YOUR BRAND NEEDS TO{' '}
                <span className="text-[#00F6FF]">MOVE FORWARD.</span>
              </>
            ) : (
              <>
                كل ما تحتاجه علامتك{' '}
                <span className="text-[#00F6FF]">للانطلاق للأمام.</span>
              </>
            )}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
            {lang === 'en'
              ? 'Integrated disciplines across strategy, branding, content production, paid media, web development, and AI automation — engineered to work together.'
              : 'خدمات متكاملة تشمل التخطيط، الهوية البصرية، الإعلانات الممولة، صناعة المحتوى والإنتاج، تطوير المواقع، وأتمتة الذكاء الاصطناعي.'}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-2.5 mb-10">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`px-5 h-11 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  filter === f.key
                    ? 'avenore-card-gradient text-white shadow-md'
                    : 'bg-[#F7F4FF] text-[#140836] hover:bg-[#430DFF]/10'
                }`}
              >
                {f.label[lang]}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredServices.map((svc) => (
              <div
                key={svc.slug}
                className="rounded-[30px] overflow-hidden flex flex-col justify-between transition-all bg-[#F7F4FF] border border-[#430DFF]/10 hover:bg-white hover:border-[#430DFF]/40 hover:shadow-xl"
              >
                <div>
                  {svc.image && (
                    <div className="h-44 w-full overflow-hidden bg-[#140542]/10">
                      <img src={svc.image} alt={svc.title[lang]} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-7 sm:p-8">
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono-label text-xs font-bold text-white bg-[#430DFF] px-3 py-1 rounded-full">
                        {svc.num}
                      </span>
                      <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#430DFF]">
                        {svc.tag[lang]}
                      </span>
                    </div>

                    <Link to={lp(`/services/${svc.slug}`, lang)} className="hover:text-[#430DFF] transition-colors">
                      <h2 className="font-display text-2xl font-bold text-[#140836] hover:text-[#430DFF]">
                        {svc.title[lang]}
                      </h2>
                    </Link>
                    <p className="text-sm text-[#140836]/72 mt-2.5 leading-relaxed">
                      {svc.desc[lang]}
                    </p>

                    <ul className="mt-6 space-y-2.5 pt-5 border-t border-[#430DFF]/10">
                      {svc.deliverables[lang].map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-sm text-[#140836]/85">
                          <CheckCircle2 className="w-4 h-4 text-[#430DFF] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-7 sm:px-8 pb-7 flex gap-2">
                  <Link
                    to={lp(`/services/${svc.slug}`, lang)}
                    className="flex-1 h-11 rounded-full border border-[#430DFF]/25 text-[#430DFF] text-xs font-semibold inline-flex items-center justify-center hover:bg-[#430DFF]/8 transition-colors"
                  >
                    {lang === 'en' ? 'Details' : 'التفاصيل'}
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenBrief(svc.title[lang])}
                    className="flex-1 h-11 rounded-full avenore-card-gradient text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:brightness-110 transition-all cursor-pointer"
                  >
                    <span>{lang === 'en' ? 'Request' : 'اطلب الخدمة'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#00F6FF]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#F7F4FF]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-11 h-11 rounded-2xl avenore-card-gradient text-white flex items-center justify-center">
              <Layers className="w-5 h-5 text-[#00F6FF]" />
            </div>
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#140836]">
                {content.ecosystem.bannerTitle[lang]}
              </h2>
              <p className="text-sm text-[#140836]/70">
                {content.ecosystem.bannerDesc[lang]}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {content.ecosystem.pillars.map((p, i) => (
              <div key={p.key} className="rounded-2xl bg-white border border-[#430DFF]/10 p-6">
                <span className="font-mono-label text-xs font-semibold text-[#430DFF]">0{i + 1}</span>
                <h3 className="font-display text-lg font-bold text-[#140836] mt-2">{p.title[lang]}</h3>
                <p className="text-sm text-[#140836]/70 mt-1.5">{p.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
