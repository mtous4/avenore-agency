import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Lang } from '../data/avenoreData';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageSeo } from '../hooks/usePageSeo';

interface ClientsPageProps {
  lang: Lang;
  onOpenBrief: () => void;
}

export const ClientsPage: React.FC<ClientsPageProps> = ({ lang, onOpenBrief }) => {
  const { content } = useSiteContent();
  const [sector, setSector] = useState<'all' | 'fnb' | 'tech' | 'health' | 'retail'>('all');

  usePageSeo({
    lang,
    titleEn: 'Our Clients & Partners | Avenore Agency',
    titleAr: 'عملاؤنا وشركاء النجاح | وكالة أفينور',
    descEn: 'Explore brands across dining, healthcare, software, and retail partnering with Avenore Agency.',
    descAr: 'تعرّف على العلامات التجارية التي تثق بأفينور في المطاعم، الرعاية الصحية، التقنية، والتجزئة.',
  });

  const filtered = useMemo(() => {
    if (sector === 'all') return content.clients;
    return content.clients.filter((c) => c.sector === sector);
  }, [sector, content.clients]);

  const filters = [
    { key: 'all' as const, label: { en: `All ${content.clients.length} Partners`, ar: `جميع الشركاء (${content.clients.length})` } },
    { key: 'fnb' as const, label: { en: 'F&B & Hospitality', ar: 'المطاعم والضيافة' } },
    { key: 'health' as const, label: { en: 'Healthcare & Clinics', ar: 'العيادات والصحة' } },
    { key: 'tech' as const, label: { en: 'Tech & Infrastructure', ar: 'التقنية والأنظمة' } },
    { key: 'retail' as const, label: { en: 'Retail & Entertainment', ar: 'التجزئة والترفيه' } },
  ];

  return (
    <div className="bg-white">
      <section className="py-16 sm:py-24 bg-[#140542] bg-avenore-grid-dark text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#00F6FF]/12 border border-[#00F6FF]/25 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#00F6FF]">
            {lang === 'en' ? 'Our Clients' : 'شركاء النجاح'}
          </span>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.8rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em] max-w-4xl">
            {lang === 'en' ? (
              <>
                BRANDS THAT TRUST{' '}
                <span className="text-[#00F6FF]">AVENORE.</span>
              </>
            ) : (
              <>
                علامات تجارية تثق{' '}
                <span className="text-[#00F6FF]">بأفينور.</span>
              </>
            )}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
            {lang === 'en'
              ? 'We partner with ambitious brands across dining, healthcare, software, retail, and real estate.'
              : 'شراكات استراتيجية مع علامات رائدة في المطاعم، الرعاية الصحية، البرمجيات، والتجزئة.'}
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

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {filtered.map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="rounded-[24px] bg-[#F7F4FF] border border-[#430DFF]/10 p-6 flex flex-col justify-between min-h-[155px] hover:bg-white hover:border-[#430DFF]/40 hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-label text-[10px] uppercase tracking-widest text-[#430DFF]">
                    {client.category}
                  </span>
                  {client.logoImage && (
                    <img
                      src={client.logoImage}
                      alt={client.name}
                      className="w-8 h-8 object-contain rounded-lg"
                    />
                  )}
                </div>
                <div className="mt-4">
                  <div className="font-display text-lg font-bold text-[#140836]">
                    {client.name}
                  </div>
                  <div className="text-xs text-[#140836]/65 mt-1">{client.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-[28px] bg-[#F7F4FF] border border-[#430DFF]/12 p-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#140836]">
                {lang === 'en' ? 'Want your brand on this list?' : 'هل ترغب في انضمام علامتك لقائمة شركائنا؟'}
              </h2>
              <p className="text-sm text-[#140836]/70 mt-1">
                {lang === 'en'
                  ? "Let's build a marketing system tailored to your growth stage."
                  : 'دعنا نصمم منظومة نمو مخصصة لمرحلة توسع أعمالك.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenBrief}
              className="inline-flex items-center gap-2 px-6 h-12 rounded-full avenore-card-gradient text-white text-sm font-semibold cursor-pointer"
            >
              <span>{lang === 'en' ? 'Become a Partner' : 'كن شريكنا القادم'}</span>
              <ArrowUpRight className="w-4 h-4 text-[#00F6FF]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
