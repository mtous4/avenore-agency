import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Cpu,
  Eye,
  Gem,
  Layers,
  Lightbulb,
  Target,
} from 'lucide-react';
import { AvenoreMark } from './BrandAssets';
import { lp, type Lang } from '../data/avenoreData';
import { useSiteContent } from '../context/SiteContentContext';

export const AboutClientsSection: React.FC<{ lang: Lang }> = ({ lang }) => {
  const { content } = useSiteContent();
  const { about, clients, ecosystem } = content;

  const half = Math.ceil(clients.length / 2);
  const firstSlice = clients.slice(0, Math.max(half, 1));
  const secondSlice = clients.slice(Math.max(half - 1, 0));
  const rowOne = [...firstSlice, ...firstSlice];
  const rowTwo = [...secondSlice, ...secondSlice];

  return (
    <>
      {/* WHO WE ARE + MISSION / VISION / VALUES */}
      <section id="about" className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-[#430DFF]/15 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#430DFF]">
                {about.eyebrow[lang]}
              </span>

              <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.25rem)] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#140836]">
                {about.titleMain[lang]}{' '}
                <span className="text-[#430DFF]">{about.titleHighlight[lang]}</span>
              </h2>

              <p className="text-base text-[#140836]/72 leading-relaxed">
                {about.description[lang]}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-2.5" dir="ltr">
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F7F4FF] border border-[#430DFF]/10 text-xs font-semibold text-[#140836]">
                  <Compass className="w-4 h-4 text-[#430DFF]" />
                  <span>Strategy</span>
                </div>
                <span className="text-[#430DFF] font-bold">+</span>
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F7F4FF] border border-[#430DFF]/10 text-xs font-semibold text-[#140836]">
                  <Lightbulb className="w-4 h-4 text-[#7C4DFF]" />
                  <span>Creativity</span>
                </div>
                <span className="text-[#430DFF] font-bold">+</span>
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F7F4FF] border border-[#430DFF]/10 text-xs font-semibold text-[#140836]">
                  <Cpu className="w-4 h-4 text-[#00F6FF]" />
                  <span>Technology</span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#430DFF]" />
                <AvenoreMark className="w-10 h-10 rounded-xl shadow-md" />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-[28px] bg-[#F7F4FF] border border-[#430DFF]/8 p-6 sm:p-7 flex items-start gap-4 hover:border-[#430DFF]/30 transition-colors">
                <div className="w-12 h-12 rounded-2xl avenore-card-gradient text-white flex items-center justify-center shrink-0 shadow-md">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#430DFF] font-semibold mb-1.5">
                    {about.missionTitle[lang]}
                  </h3>
                  <p className="text-sm sm:text-base text-[#140836]/80 leading-relaxed">
                    {about.missionText[lang]}
                  </p>
                </div>
              </div>

              <div className="rounded-[28px] bg-[#F7F4FF] border border-[#430DFF]/8 p-6 sm:p-7 flex items-start gap-4 hover:border-[#430DFF]/30 transition-colors">
                <div className="w-12 h-12 rounded-2xl avenore-card-gradient text-white flex items-center justify-center shrink-0 shadow-md">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#430DFF] font-semibold mb-1.5">
                    {about.visionTitle[lang]}
                  </h3>
                  <p className="text-sm sm:text-base text-[#140836]/80 leading-relaxed">
                    {about.visionText[lang]}
                  </p>
                </div>
              </div>

              <div className="rounded-[28px] avenore-card-gradient text-white p-6 sm:p-7 flex items-start gap-4 shadow-[0_20px_50px_-15px_rgba(67,13,255,0.45)]">
                <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 text-[#00F6FF] flex items-center justify-center shrink-0">
                  <Gem className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#00F6FF] font-semibold mb-1.5">
                    {about.valuesTitle[lang]}
                  </h3>
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                    {about.valuesText[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* OUR CLIENTS MARQUEE */}
          {clients.length > 0 && (
            <div id="clients" className="mt-20 pt-14 border-t border-[#430DFF]/10">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <div>
                  <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#430DFF]">
                    {lang === 'en' ? 'Our Clients' : 'شركاء النجاح'}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#140836] mt-1">
                    {lang === 'en' ? 'BRANDS THAT TRUST AVENORE.' : 'علامات تجارية تثق بأفينور.'}
                  </h3>
                </div>
                <Link
                  to={lp('/clients', lang)}
                  className="text-sm font-semibold text-[#430DFF] hover:underline"
                >
                  {lang === 'en'
                    ? `View all ${clients.length} partners`
                    : `عرض جميع الشركاء (${clients.length})`}
                </Link>
              </div>

              <div className="space-y-3 overflow-hidden marquee-pause" dir="ltr">
                <div className="flex w-max gap-3 animate-marquee-left">
                  {rowOne.map((client, idx) => (
                    <div
                      key={`${client.name}-${idx}`}
                      className="px-6 py-4 rounded-2xl bg-[#F7F4FF] border border-[#430DFF]/10 hover:border-[#430DFF]/40 hover:bg-white transition-all flex items-center gap-3 min-w-[210px]"
                    >
                      {client.logoImage ? (
                        <img
                          src={client.logoImage}
                          alt={client.name}
                          className="w-8 h-8 rounded-lg object-contain shrink-0"
                        />
                      ) : (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#430DFF]/40 shrink-0" />
                      )}
                      <div>
                        <div className="font-display text-sm font-bold tracking-tight text-[#140836]">
                          {client.name}
                        </div>
                        <div className="text-[11px] text-[#140836]/55">{client.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex w-max gap-3 animate-marquee-right">
                  {rowTwo.map((client, idx) => (
                    <div
                      key={`${client.name}-r2-${idx}`}
                      className="px-6 py-4 rounded-2xl bg-[#F7F4FF] border border-[#430DFF]/10 hover:border-[#00F6FF]/70 hover:bg-white transition-all flex items-center gap-3 min-w-[210px]"
                    >
                      {client.logoImage ? (
                        <img
                          src={client.logoImage}
                          alt={client.name}
                          className="w-8 h-8 rounded-lg object-contain shrink-0"
                        />
                      ) : (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#00F6FF] shrink-0" />
                      )}
                      <div>
                        <div className="font-display text-sm font-bold tracking-tight text-[#140836]">
                          {client.name}
                        </div>
                        <div className="text-[11px] text-[#140836]/55">{client.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4-CARD GRADIENT STATS ROW */}
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {about.stats.map((st) => (
              <div
                key={st.num}
                className="rounded-[28px] avenore-card-gradient text-white p-6 sm:p-7 flex flex-col justify-between min-h-[180px] shadow-[0_18px_40px_-15px_rgba(67,13,255,0.4)] hover:-translate-y-1 transition-transform"
              >
                <span className="font-mono-label text-xs text-[#00F6FF]">{st.num}</span>
                <div className="mt-6">
                  <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
                    {st.value}
                  </div>
                  <div className="text-sm font-semibold mt-1">{st.label[lang]}</div>
                  <div className="text-xs text-white/75 mt-0.5">{st.sub[lang]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONNECTED ECOSYSTEM */}
      <section id="ecosystem" className="py-20 bg-[#F7F4FF]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="max-w-3xl mb-12">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#430DFF]/10 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#430DFF]">
              {ecosystem.eyebrow[lang]}
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.75rem)] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#140836]">
              {ecosystem.titleMain[lang]}{' '}
              <span className="text-[#430DFF]">{ecosystem.titleHighlight[lang]}</span>
            </h2>
            <p className="mt-3 text-base text-[#140836]/70">
              {ecosystem.description[lang]}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ecosystem.pillars.map((pillar, index) => (
              <div
                key={pillar.key}
                className="rounded-[26px] bg-white border border-[#430DFF]/10 p-6 sm:p-7 hover:border-[#430DFF]/40 hover:shadow-[0_18px_40px_-15px_rgba(67,13,255,0.16)] transition-all"
              >
                <span className="font-mono-label text-xs text-[#430DFF] font-semibold">
                  0{index + 1}
                </span>
                <h3 className="font-display text-lg font-bold tracking-tight text-[#140836] mt-3">
                  {pillar.title[lang]}
                </h3>
                <p className="text-sm text-[#140836]/70 mt-2 leading-relaxed">
                  {pillar.desc[lang]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-[28px] avenore-card-gradient text-white px-7 py-6 flex flex-wrap items-center justify-between gap-4 shadow-[0_20px_45px_-15px_rgba(67,13,255,0.45)]">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center">
                <Layers className="w-5 h-5 text-[#00F6FF]" />
              </div>
              <div>
                <h4 className="font-display text-lg sm:text-xl font-bold">
                  {ecosystem.bannerTitle[lang]}
                </h4>
                <p className="text-xs sm:text-sm text-white/80">
                  {ecosystem.bannerDesc[lang]}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.16em] text-[#00F6FF]">
              <span>Strategy + Creative + AI</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
