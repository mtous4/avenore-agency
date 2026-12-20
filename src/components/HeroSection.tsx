import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Bot,
  Camera,
  Compass,
  Globe,
  Megaphone,
  Palette,
  Sparkles,
} from 'lucide-react';
import { AvenoreMark, FluidPattern } from './BrandAssets';
import { lp, type Lang } from '../data/avenoreData';

interface HeroSectionProps {
  lang: Lang;
  onOpenBrief: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onOpenBrief }) => {
  const orbitNodes = [
    { icon: Compass, label: { en: 'Strategy', ar: 'الاستراتيجية' }, pos: 'top-2 left-1/2 -translate-x-1/2' },
    { icon: Palette, label: { en: 'Branding', ar: 'الهوية' }, pos: 'top-[22%] right-0 sm:right-2' },
    { icon: Camera, label: { en: 'Production', ar: 'الإنتاج' }, pos: 'bottom-[22%] right-0 sm:right-2' },
    { icon: Globe, label: { en: 'Websites', ar: 'المواقع' }, pos: 'bottom-2 left-1/2 -translate-x-1/2' },
    { icon: Bot, label: { en: 'AI Systems', ar: 'الذكاء الاصطناعي' }, pos: 'bottom-[22%] left-0 sm:left-2' },
    { icon: Megaphone, label: { en: 'Advertising', ar: 'الإعلانات' }, pos: 'top-[22%] left-0 sm:left-2' },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white bg-avenore-grid pt-8 pb-16 sm:pt-12 sm:pb-24"
    >
      {/* Signature Avenore Organic Fluid Backdrop */}
      <div className="pointer-events-none absolute -top-24 -end-24 w-[520px] h-[520px] opacity-[0.07] rotate-12">
        <FluidPattern className="w-full h-full" color="#430DFF" />
      </div>
      <div className="pointer-events-none absolute -bottom-24 -start-24 w-[420px] h-[420px] opacity-[0.12] -rotate-12">
        <FluidPattern className="w-full h-full" color="#00F6FF" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Eyebrow row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#430DFF]/8 border border-[#430DFF]/15 text-xs font-medium text-[#430DFF]">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="font-mono-label uppercase tracking-[0.14em]">
              {lang === 'en' ? 'Full-Service Marketing Agency' : 'وكالة تسويق متكاملة الخدمات'}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B0B14]/5 text-xs font-mono-label tracking-[0.12em] uppercase text-[#0B0B14]/70">
            <span className="w-2 h-2 rounded-full bg-[#00F6FF] shadow-[0_0_8px_#00F6FF]" />
            <span>Jordan | Saudi Arabia | UAE | Egypt</span>
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Headline + Intro */}
          <div className="lg:col-span-6 space-y-6">
            <h1
              className={`font-display text-[clamp(2.65rem,6vw,5.2rem)] font-bold uppercase text-[#140836] ${
                lang === 'ar'
                  ? 'leading-[1.24] tracking-normal'
                  : 'leading-[0.96] tracking-[-0.03em]'
              }`}
            >
              {lang === 'en' ? (
                <>
                  AVENORE — <br />
                  MARKETING WITH{' '}
                  <span className="avenore-gradient-text font-bold">PURPOSE.</span>
                </>
              ) : (
                <>
                  أفينور — <br />
                  تسويقٌ يصنع{' '}
                  <span className="avenore-gradient-text font-bold">الأثر.</span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-[#0B0B14]/70 max-w-xl leading-relaxed">
              {lang === 'en'
                ? 'Smooth Like Water. We connect strategy, branding, content, paid advertising, websites, and AI automation into one integrated growth system built around your business goals.'
                : 'بانسيابية الماء ودقة الاستراتيجية. نربط التخطيط، الهوية البصرية، صناعة المحتوى، الإعلانات، المواقع الإلكترونية، وأتمتة الذكاء الاصطناعي في منظومة نمو واحدة.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenBrief}
                className="inline-flex items-center gap-2.5 px-7 h-13 rounded-full avenore-card-gradient text-white text-sm sm:text-base font-medium shadow-[0_16px_35px_-10px_rgba(67,13,255,0.55)] hover:brightness-110 transition-all cursor-pointer"
              >
                <span>{lang === 'en' ? 'Start a Project' : 'ابدأ مشروعك'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <Link
                to={lp('/services', lang)}
                className="inline-flex items-center gap-2 px-7 h-13 rounded-full border border-[#430DFF]/18 bg-white text-[#140836] text-sm sm:text-base font-medium hover:border-[#430DFF] hover:text-[#430DFF] transition-colors"
              >
                <span>{lang === 'en' ? 'Explore 10 Services' : 'استكشف خدماتنا'}</span>
              </Link>
            </div>
          </div>

          {/* Right Studio Centerpiece + Stacked Trifid-Style Floating Cards */}
          <div className="lg:col-span-6 space-y-3">
            {/* Orbital Studio Canvas */}
            <div className="relative rounded-[36px] avenore-card-gradient p-6 sm:p-10 min-h-[400px] sm:min-h-[440px] flex items-center justify-center overflow-hidden shadow-[0_30px_80px_-20px_rgba(67,13,255,0.45)]">
              {/* Vertical stripe texture matching Avenore deck slides */}
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 1px, transparent 1px, transparent 28px)',
                }}
              />

              {/* Concentric Orbit Rings */}
              <div className="relative w-[310px] h-[310px] sm:w-[380px] sm:h-[380px] flex items-center justify-center">
                <div className="absolute inset-4 rounded-full border border-dashed border-white/30 animate-spin-slow" />
                <div className="absolute inset-12 rounded-full border border-white/20" />
                <div className="absolute w-36 h-36 rounded-full bg-[#00F6FF]/25 blur-2xl" />

                {/* Central Glowing AV Mark */}
                <div className="relative z-10 flex flex-col items-center gap-2.5 animate-float-slow">
                  <div className="p-3.5 rounded-[24px] bg-white/14 backdrop-blur-xl border border-white/30 shadow-[0_20px_50px_rgba(0,0,0,0.22)]">
                    <AvenoreMark variant="white" className="w-16 h-16 sm:w-20 sm:h-20" />
                  </div>
                  <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-white/90 bg-white/12 px-2.5 py-1 rounded-full border border-white/20">
                    SMOOTH LIKE WATER
                  </span>
                </div>

                {/* 6 Orbiting Pillar Pills */}
                {orbitNodes.map((node) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.label.en}
                      className={`absolute ${node.pos} z-20 inline-flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 text-white shadow-lg`}
                    >
                      <Icon className="w-3.5 h-3.5 text-[#00F6FF]" />
                      <span className="text-[11px] font-medium whitespace-nowrap">
                        {node.label[lang]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Trifid-Style Floating Cyan Brief Card */}
            <div className="rounded-[28px] bg-[#00F6FF] text-[#0B0B14] px-6 py-5 shadow-[0_20px_45px_-12px_rgba(0,246,255,0.45)] border border-white/40 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs sm:text-sm font-medium leading-snug max-w-sm">
                {lang === 'en'
                  ? "Got a brief? Tell us what you're building. We'll build the strategy."
                  : 'لديك مشروع؟ أخبرنا بما تبنيه وسنصمم لك الاستراتيجية الكاملة.'}
              </p>
              <button
                type="button"
                onClick={onOpenBrief}
                className="inline-flex items-center gap-1.5 px-5 h-10 rounded-full bg-[#430DFF] text-white text-xs font-semibold hover:bg-[#0B0B14] transition-colors cursor-pointer shrink-0"
              >
                <span>{lang === 'en' ? 'Start a Project' : 'ابدأ مشروعك'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
