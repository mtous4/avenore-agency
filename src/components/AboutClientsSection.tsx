import React from 'react';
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
import { CLIENTS, PILLARS, type Lang } from '../data/avenoreData';

export const AboutClientsSection: React.FC<{ lang: Lang }> = ({ lang }) => {
  const rowOne = [...CLIENTS.slice(0, 8), ...CLIENTS.slice(0, 8)];
  const rowTwo = [...CLIENTS.slice(7), ...CLIENTS.slice(7)];

  const stats = [
    {
      num: '01',
      value: '04',
      label: { en: 'Regional Markets', ar: 'أسواق إقليمية' },
      sub: { en: 'Jordan • KSA • UAE • Egypt', ar: 'الأردن • السعودية • الإمارات • مصر' },
    },
    {
      num: '02',
      value: '09',
      label: { en: 'Integrated Services', ar: 'خدمات متكاملة' },
      sub: { en: 'Strategy to AI Automation', ar: 'من الاستراتيجية إلى الأتمتة' },
    },
    {
      num: '03',
      value: '15+',
      label: { en: 'Partner Brands', ar: 'علامة تجارية شريكة' },
      sub: { en: 'Across F&B, Tech & Medical', ar: 'في المطاعم، التقنية والطب' },
    },
    {
      num: '04',
      value: '100%',
      label: { en: 'Strategy-First', ar: 'تخطيط قبل التنفيذ' },
      sub: { en: 'Purpose Over Random Posting', ar: 'أثر حقيقي بعيداً عن العشوائية' },
    },
  ];

  return (
    <>
      {/* WHO WE ARE + MISSION / VISION / VALUES */}
      <section id="about" className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left Heading + Formula */}
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-[#0B0B14]/12 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#0B0B14]/70">
                {lang === 'en' ? 'Who We Are' : 'من نحن'}
              </span>

              <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.25rem)] font-normal uppercase leading-[0.98] tracking-[-0.03em] text-[#0B0B14]">
                {lang === 'en' ? (
                  <>
                    WE MAKE MARKETING{' '}
                    <span className="text-[#430DFF] font-medium">WORK.</span>
                  </>
                ) : (
                  <>
                    نجعل التسويق{' '}
                    <span className="text-[#430DFF] font-medium">يعمل بذكاء.</span>
                  </>
                )}
              </h2>

              <p className="text-base text-[#0B0B14]/72 leading-relaxed">
                {lang === 'en'
                  ? 'Avenore is a full-service marketing agency that brings strategy, creativity, and technology together to help businesses build stronger brands, reach the right audiences, and drive measurable growth.'
                  : 'أفينور وكالة تسويق متكاملة تجمع بين الاستراتيجية، الإبداع، والتكنولوجيا لمساعدة الشركات على بناء علامات أقوى، الوصول للجمهور الصحيح، وتحقيق نمو ملموس.'}
              </p>

              {/* Strategy + Creativity + Technology = AV */}
              <div className="pt-3 flex flex-wrap items-center gap-2.5" dir="ltr">
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F4F6FB] border border-[#0B0B14]/8 text-xs font-semibold text-[#0B0B14]">
                  <Compass className="w-4 h-4 text-[#430DFF]" />
                  <span>Strategy</span>
                </div>
                <span className="text-[#430DFF] font-bold">+</span>
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F4F6FB] border border-[#0B0B14]/8 text-xs font-semibold text-[#0B0B14]">
                  <Lightbulb className="w-4 h-4 text-[#1AB9FF]" />
                  <span>Creativity</span>
                </div>
                <span className="text-[#430DFF] font-bold">+</span>
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F4F6FB] border border-[#0B0B14]/8 text-xs font-semibold text-[#0B0B14]">
                  <Cpu className="w-4 h-4 text-[#00F6FF]" />
                  <span>Technology</span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#430DFF]" />
                <AvenoreMark className="w-10 h-10 rounded-xl shadow-md" />
              </div>
            </div>

            {/* Right Mission, Vision, Values Cards */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-[28px] bg-[#F6F8FC] border border-[#0B0B14]/6 p-6 sm:p-7 flex items-start gap-4 hover:border-[#430DFF]/30 transition-colors">
                <div className="w-12 h-12 rounded-2xl avenore-card-gradient text-white flex items-center justify-center shrink-0 shadow-md">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#430DFF] font-semibold mb-1.5">
                    {lang === 'en' ? 'Our Mission' : 'رسالتنا'}
                  </h3>
                  <p className="text-sm sm:text-base text-[#0B0B14]/80 leading-relaxed">
                    {lang === 'en'
                      ? 'To transform marketing into a strategic driver of business growth by connecting strategy, creativity, and technology — turning business goals into purposeful marketing action.'
                      : 'تحويل التسويق إلى محرك استراتيجي لنمو الأعمال عبر ربط التخطيط، الإبداع، والتقنية لتحويل أهدافك إلى نتائج فعلية.'}
                  </p>
                </div>
              </div>

              <div className="rounded-[28px] bg-[#F6F8FC] border border-[#0B0B14]/6 p-6 sm:p-7 flex items-start gap-4 hover:border-[#430DFF]/30 transition-colors">
                <div className="w-12 h-12 rounded-2xl avenore-card-gradient text-white flex items-center justify-center shrink-0 shadow-md">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#430DFF] font-semibold mb-1.5">
                    {lang === 'en' ? 'Our Vision' : 'رؤيتنا'}
                  </h3>
                  <p className="text-sm sm:text-base text-[#0B0B14]/80 leading-relaxed">
                    {lang === 'en'
                      ? 'To become the trusted growth partner for ambitious brands, shaping a smarter and more integrated approach to marketing that supports sustainable business growth.'
                      : 'أن نكون شريك النمو الموثوق للعلامات الطموحة، ونصنع نهجاً تسويقياً أكثر ذكاءً وتكاملاً يضمن استدامة النجاح.'}
                  </p>
                </div>
              </div>

              <div className="rounded-[28px] avenore-card-gradient text-white p-6 sm:p-7 flex items-start gap-4 shadow-[0_20px_50px_-15px_rgba(67,13,255,0.45)]">
                <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 text-[#00F6FF] flex items-center justify-center shrink-0">
                  <Gem className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#00F6FF] font-semibold mb-1.5">
                    {lang === 'en' ? 'Our Values' : 'قيمنا'}
                  </h3>
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                    {lang === 'en'
                      ? 'We believe in strategy before execution, purpose over activity, and integration over isolated efforts — prioritizing long-term brand value.'
                      : 'نؤمن بالاستراتيجية قبل التنفيذ، الأثر قبل الكمّ، والتكامل بدلاً من الجهود المنفردة لبناء قيمة طويلة الأمد.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* OUR CLIENTS MARQUEE */}
          <div id="clients" className="mt-20 pt-14 border-t border-[#0B0B14]/8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#430DFF]">
                  {lang === 'en' ? 'Our Clients' : 'شركاء النجاح'}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-normal uppercase text-[#0B0B14] mt-1">
                  {lang === 'en' ? 'BRANDS THAT TRUST AVENORE.' : 'علامات تجارية تثق بأفينور.'}
                </h3>
              </div>
              <p className="text-sm text-[#0B0B14]/60">
                {lang === 'en'
                  ? 'Partnering with ambitious businesses across the MENA region'
                  : 'شراكات ناجحة في مختلف القطاعات بالمنطقة'}
              </p>
            </div>

            <div className="space-y-3 overflow-hidden marquee-pause" dir="ltr">
              <div className="flex w-max gap-3 animate-marquee-left">
                {rowOne.map((client, idx) => (
                  <div
                    key={`${client.name}-${idx}`}
                    className="px-6 py-4 rounded-2xl bg-[#F6F8FC] border border-[#0B0B14]/8 hover:border-[#430DFF]/40 hover:bg-white transition-all flex items-center gap-3 min-w-[210px]"
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-[#430DFF]/30 shrink-0" />
                    <div>
                      <div className="font-display text-sm font-bold tracking-tight text-[#0B0B14]">
                        {client.name}
                      </div>
                      <div className="text-[11px] text-[#0B0B14]/55">{client.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex w-max gap-3 animate-marquee-right">
                {rowTwo.map((client, idx) => (
                  <div
                    key={`${client.name}-r2-${idx}`}
                    className="px-6 py-4 rounded-2xl bg-[#F6F8FC] border border-[#0B0B14]/8 hover:border-[#1AB9FF]/50 hover:bg-white transition-all flex items-center gap-3 min-w-[210px]"
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-[#1AB9FF]/50 shrink-0" />
                    <div>
                      <div className="font-display text-sm font-bold tracking-tight text-[#0B0B14]">
                        {client.name}
                      </div>
                      <div className="text-[11px] text-[#0B0B14]/55">{client.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4-CARD TRIFID-STYLE GRADIENT STATS ROW */}
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((st) => (
              <div
                key={st.num}
                className="rounded-[28px] avenore-card-gradient text-white p-6 sm:p-7 flex flex-col justify-between min-h-[180px] shadow-[0_18px_40px_-15px_rgba(67,13,255,0.4)] hover:-translate-y-1 transition-transform"
              >
                <span className="font-mono-label text-xs text-[#00F6FF]">{st.num}</span>
                <div className="mt-6">
                  <div className="font-display text-4xl sm:text-5xl font-medium tracking-tight">
                    {st.value}
                  </div>
                  <div className="text-sm font-semibold mt-1">{st.label[lang]}</div>
                  <div className="text-xs text-white/70 mt-0.5">{st.sub[lang]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONNECTED ECOSYSTEM */}
      <section id="ecosystem" className="py-20 bg-[#F6F8FC]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="max-w-3xl mb-12">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#430DFF]/10 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#430DFF]">
              {lang === 'en' ? 'More Than Marketing' : 'أكثر من مجرد تسويق'}
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.75rem)] font-normal uppercase leading-[0.98] tracking-[-0.03em] text-[#0B0B14]">
              {lang === 'en' ? (
                <>
                  EVERYTHING WORKS BETTER{' '}
                  <span className="text-[#430DFF] font-medium">TOGETHER.</span>
                </>
              ) : (
                <>
                  كل العناصر تعمل معاً{' '}
                  <span className="text-[#430DFF] font-medium">بتناغم.</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-base text-[#0B0B14]/70">
              {lang === 'en'
                ? 'We bring every essential part of marketing together to create one connected growth system.'
                : 'نجمع كل ركيزة أساسية في التسويق والتقنية لبناء نظام نمو متكامل ومترابط.'}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PILLARS.map((pillar, index) => (
              <div
                key={pillar.key}
                className="rounded-[26px] bg-white border border-[#0B0B14]/8 p-6 sm:p-7 hover:border-[#430DFF]/40 hover:shadow-[0_18px_40px_-15px_rgba(67,13,255,0.16)] transition-all"
              >
                <span className="font-mono-label text-xs text-[#430DFF] font-semibold">
                  0{index + 1}
                </span>
                <h3 className="font-display text-lg font-bold tracking-tight text-[#0B0B14] mt-3">
                  {pillar.title[lang]}
                </h3>
                <p className="text-sm text-[#0B0B14]/68 mt-2 leading-relaxed">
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
                <h4 className="font-display text-lg sm:text-xl font-semibold">
                  {lang === 'en' ? 'One integrated approach' : 'منهجية متكاملة واحدة'}
                </h4>
                <p className="text-xs sm:text-sm text-white/80">
                  {lang === 'en'
                    ? 'Every effort is moving in the same direction.'
                    : 'كل جهد تسويقي وتقني يتحرك في نفس الاتجاه لتحقيق أهدافك.'}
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
