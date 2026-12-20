import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { PILLARS, SERVICES, type Lang } from '../data/avenoreData';

interface ServicesPageProps {
  lang: Lang;
  onOpenBrief: (service?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ lang, onOpenBrief }) => {
  const [searchParams] = useSearchParams();
  const focusedSlug = searchParams.get('focus');
  const [filter, setFilter] = useState<'all' | 'strategy' | 'content' | 'tech'>('all');

  const filteredServices = useMemo(() => {
    if (filter === 'all') return SERVICES;
    return SERVICES.filter((s) => s.category === filter);
  }, [filter]);

  const filters = [
    { key: 'all' as const, label: { en: 'All 9 Services', ar: 'جميع الخدمات (09)' } },
    { key: 'strategy' as const, label: { en: 'Strategy & Brand', ar: 'الاستراتيجية والهوية' } },
    { key: 'content' as const, label: { en: 'Content & Studio', ar: 'المحتوى والإنتاج' } },
    { key: 'tech' as const, label: { en: 'Web & AI Systems', ar: 'المواقع والذكاء الاصطناعي' } },
  ];

  return (
    <div className="bg-white">
      {/* Page Hero */}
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
              ? 'Nine integrated disciplines across strategy, branding, content production, web development, and AI automation — engineered to work together.'
              : 'تسع خدمات متكاملة تشمل التخطيط، الهوية البصرية، صناعة المحتوى والإنتاج، تطوير المواقع، وأتمتة الذكاء الاصطناعي.'}
          </p>
        </div>
      </section>

      {/* Filter + Full Services Grid */}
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
            {filteredServices.map((svc) => {
              const isFocused = focusedSlug === svc.slug;
              return (
                <div
                  key={svc.num}
                  className={`rounded-[30px] p-7 sm:p-8 flex flex-col justify-between transition-all ${
                    isFocused
                      ? 'bg-white border-2 border-[#430DFF] shadow-[0_24px_60px_-15px_rgba(67,13,255,0.25)]'
                      : 'bg-[#F7F4FF] border border-[#430DFF]/10 hover:bg-white hover:border-[#430DFF]/40 hover:shadow-xl'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono-label text-xs font-bold text-white bg-[#430DFF] px-3 py-1 rounded-full">
                        {svc.num}
                      </span>
                      <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#430DFF]">
                        {svc.tag[lang]}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-bold text-[#140836]">
                      {svc.title[lang]}
                    </h2>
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

                  <button
                    type="button"
                    onClick={() => onOpenBrief(svc.title[lang])}
                    className="mt-7 w-full h-12 rounded-full avenore-card-gradient text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer"
                  >
                    <span>{lang === 'en' ? 'Request This Service' : 'اطلب هذه الخدمة'}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#00F6FF]" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Connected Ecosystem */}
      <section className="py-16 sm:py-20 bg-[#F7F4FF]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-11 h-11 rounded-2xl avenore-card-gradient text-white flex items-center justify-center">
              <Layers className="w-5 h-5 text-[#00F6FF]" />
            </div>
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#140836]">
                {lang === 'en' ? 'ONE INTEGRATED APPROACH.' : 'منهجية متكاملة واحدة.'}
              </h2>
              <p className="text-sm text-[#140836]/70">
                {lang === 'en' ? 'Six connected pillars moving in one direction.' : 'ست ركائز مترابطة تتحرك نحو نفس الهدف.'}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PILLARS.map((p, i) => (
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
