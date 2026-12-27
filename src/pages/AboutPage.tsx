import React, { useState } from 'react';
import { ArrowRight, Compass, Cpu, Eye, Gem, Lightbulb, MapPin, Target } from 'lucide-react';
import { AvenoreMark } from '../components/BrandAssets';
import type { Lang } from '../data/avenoreData';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const AboutPage: React.FC<{ lang: Lang }> = ({ lang }) => {
  const { content } = useSiteContent();
  const { about, processSection, regionsSection } = content;
  const [activeRegion, setActiveRegion] = useState(regionsSection.regions[0]?.code || 'JO');

  usePageSeo({
    lang,
    titleEn: 'About Avenore — Strategy, Creativity & Technology',
    titleAr: 'من نحن — وكالة أفينور للتسويق المتكامل',
    descEn: 'Learn about Avenore mission, vision, values, 4-step workflow, and regional presence in Jordan, KSA, UAE, and Egypt.',
    descAr: 'تعرف على رسالة ورؤية وقيم أفينور، آلية العمل المنهجية، وتواجدنا في الأردن والسعودية والإمارات ومصر.',
  });

  return (
    <div className="bg-white">
      <section className="py-16 sm:py-24 bg-[#140542] bg-avenore-grid-dark text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#00F6FF]/12 border border-[#00F6FF]/25 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#00F6FF]">
            {about.eyebrow[lang]}
          </span>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.8rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em] max-w-4xl">
            {about.titleMain[lang]}{' '}
            <span className="text-[#00F6FF]">{about.titleHighlight[lang]}</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
            {about.description[lang]}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            {about.aboutImage && (
              <div className="rounded-[28px] overflow-hidden border border-[#430DFF]/12 shadow-lg">
                <img src={about.aboutImage} alt="Avenore Agency" className="w-full max-h-[320px] object-cover" />
              </div>
            )}
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#140836]">
              {lang === 'en' ? 'OUR GROWTH FORMULA' : 'معادلة النمو لدينا'}
            </h2>
            <p className="text-base text-[#140836]/75 leading-relaxed">
              {lang === 'en'
                ? 'From brand positioning to digital campaigns and AI systems, every piece connects into one cohesive engine.'
                : 'من تموضع العلامة التجارية إلى الحملات الرقمية وأنظمة الذكاء الاصطناعي، كل عنصر يتكامل ضمن محرك نمو واحد.'}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2.5" dir="ltr">
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F7F4FF] border border-[#430DFF]/12 text-xs font-semibold text-[#140836]">
                <Compass className="w-4 h-4 text-[#430DFF]" />
                <span>Strategy</span>
              </div>
              <span className="text-[#430DFF] font-bold">+</span>
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F7F4FF] border border-[#430DFF]/12 text-xs font-semibold text-[#140836]">
                <Lightbulb className="w-4 h-4 text-[#430DFF]" />
                <span>Creativity</span>
              </div>
              <span className="text-[#430DFF] font-bold">+</span>
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F7F4FF] border border-[#430DFF]/12 text-xs font-semibold text-[#140836]">
                <Cpu className="w-4 h-4 text-[#430DFF]" />
                <span>Technology</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#430DFF]" />
              <AvenoreMark className="w-10 h-10" />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-[28px] bg-[#F7F4FF] border border-[#430DFF]/10 p-7 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl avenore-card-gradient text-white flex items-center justify-center shrink-0">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#430DFF] font-semibold mb-1.5">
                  {about.missionTitle[lang]}
                </h3>
                <p className="text-sm sm:text-base text-[#140836]/80">{about.missionText[lang]}</p>
              </div>
            </div>

            <div className="rounded-[28px] bg-[#F7F4FF] border border-[#430DFF]/10 p-7 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl avenore-card-gradient text-white flex items-center justify-center shrink-0">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#430DFF] font-semibold mb-1.5">
                  {about.visionTitle[lang]}
                </h3>
                <p className="text-sm sm:text-base text-[#140836]/80">{about.visionText[lang]}</p>
              </div>
            </div>

            <div className="rounded-[28px] avenore-card-gradient text-white p-7 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/15 text-[#00F6FF] flex items-center justify-center shrink-0">
                <Gem className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#00F6FF] font-semibold mb-1.5">
                  {about.valuesTitle[lang]}
                </h3>
                <p className="text-sm sm:text-base text-white/90">{about.valuesText[lang]}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#F7F4FF]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#140836] mb-10">
            {processSection.titleMain[lang]} {processSection.titleHighlight[lang]}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {processSection.roadmap.map((step) => (
              <div
                key={step.num}
                className={`rounded-[28px] p-7 flex flex-col justify-between min-h-[240px] ${
                  step.highlight
                    ? 'avenore-card-gradient text-white shadow-xl'
                    : 'bg-white border border-[#430DFF]/10 text-[#140836]'
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-full font-mono-label text-xs font-bold flex items-center justify-center ${
                    step.highlight ? 'bg-white text-[#430DFF]' : 'bg-[#430DFF] text-white'
                  }`}
                >
                  {step.num}
                </span>
                <div className="mt-6">
                  <h3 className="font-display text-lg font-bold">{step.title[lang]}</h3>
                  <p className={`text-sm mt-2 ${step.highlight ? 'text-white/85' : 'text-[#140836]/70'}`}>
                    {step.desc[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#140542] text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00F6FF]/12 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#00F6FF]">
              <MapPin className="w-3.5 h-3.5" />
              <span>{regionsSection.eyebrow[lang]}</span>
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase">
              {content.contact.markets}
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {regionsSection.regions.map((reg) => (
                <button
                  key={reg.code}
                  type="button"
                  onClick={() => setActiveRegion(reg.code)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium cursor-pointer ${
                    activeRegion === reg.code
                      ? 'avenore-card-gradient text-white shadow-lg'
                      : 'bg-white/10 text-white/80'
                  }`}
                >
                  {reg.country[lang]} • {reg.city[lang]}
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative rounded-[32px] bg-[#1D0959] border border-white/12 h-[300px] overflow-hidden p-6">
              {regionsSection.regions.map((reg) => (
                <button
                  key={reg.code}
                  type="button"
                  onClick={() => setActiveRegion(reg.code)}
                  style={{ left: `${reg.x}%`, top: `${reg.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <span
                    className={`block w-4 h-4 rounded-full ${
                      activeRegion === reg.code
                        ? 'bg-[#00F6FF] scale-125 shadow-[0_0_24px_#00F6FF]'
                        : 'bg-[#430DFF] border border-[#00F6FF]/60'
                    }`}
                  />
                  <span
                    className={`mt-2 inline-block px-2.5 py-1 rounded-full text-[11px] font-mono-label ${
                      activeRegion === reg.code
                        ? 'bg-white text-[#140836] font-semibold'
                        : 'bg-white/10 text-white/80'
                    }`}
                  >
                    {reg.city[lang]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
