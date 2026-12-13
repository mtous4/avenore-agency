import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { AvenoreLogo } from './BrandAssets';
import { SERVICES, type Lang } from '../data/avenoreData';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onOpenBrief: (preselectedService?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, onOpenBrief }) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: { en: 'About', ar: 'من نحن' } },
    { href: '#ecosystem', label: { en: 'Ecosystem', ar: 'المنظومة' } },
    { href: '#process', label: { en: 'How We Work', ar: 'آلية العمل' } },
    { href: '#clients', label: { en: 'Clients', ar: 'عملاؤنا' } },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-8 pt-4 sm:pt-5 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-[1440px] rounded-full bg-white/92 backdrop-blur-xl border border-[#0B0B14]/8 shadow-[0_12px_40px_-12px_rgba(67,13,255,0.14)] px-4 sm:px-7 h-[68px] flex items-center justify-between gap-4">
        <a href="#top" aria-label="Avenore Agency Home">
          <AvenoreLogo showTagline={false} />
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#0B0B14]/80">
          <a href="#top" className="hover:text-[#430DFF] transition-colors">
            {lang === 'en' ? 'Home' : 'الرئيسية'}
          </a>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <a
              href="#services"
              className="inline-flex items-center gap-1 py-2 hover:text-[#430DFF] transition-colors"
            >
              <span>{lang === 'en' ? 'Services' : 'الخدمات'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#430DFF]' : ''
                }`}
              />
            </a>

            {servicesOpen && (
              <div className="absolute top-full start-0 pt-2 w-[340px]">
                <div className="rounded-3xl bg-white border border-[#0B0B14]/10 shadow-[0_24px_60px_-15px_rgba(11,11,20,0.2)] p-3 grid gap-1">
                  {SERVICES.map((svc) => (
                    <a
                      key={svc.num}
                      href="#services"
                      onClick={() => {
                        setServicesOpen(false);
                        onOpenBrief(svc.title[lang]);
                      }}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl hover:bg-[#430DFF]/6 transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono-label text-[11px] text-[#430DFF] font-semibold">
                          {svc.num}
                        </span>
                        <span className="text-[13px] font-medium text-[#0B0B14] truncate group-hover:text-[#430DFF]">
                          {svc.title[lang]}
                        </span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#0B0B14]/35 group-hover:text-[#430DFF] shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#430DFF] transition-colors"
            >
              {item.label[lang]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-full border border-[#0B0B14]/12 text-xs font-semibold text-[#0B0B14] hover:border-[#430DFF] hover:text-[#430DFF] transition-colors cursor-pointer"
            title={lang === 'en' ? 'Switch to Arabic' : 'التبديل للإنجليزية'}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenBrief()}
            className="hidden sm:inline-flex items-center gap-2 px-5 h-10 rounded-full avenore-card-gradient text-white text-sm font-medium shadow-[0_10px_25px_-8px_rgba(67,13,255,0.55)] hover:brightness-110 transition-all cursor-pointer"
          >
            <span>{lang === 'en' ? 'Start a Project' : 'ابدأ مشروعك'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#0B0B14]/12 text-[#0B0B14] cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden mt-3 mx-auto max-w-[1440px] rounded-3xl bg-white border border-[#0B0B14]/10 shadow-2xl p-5 flex flex-col gap-3">
          <a
            href="#top"
            onClick={() => setMobileOpen(false)}
            className="py-2 text-base font-medium border-b border-[#0B0B14]/6"
          >
            {lang === 'en' ? 'Home' : 'الرئيسية'}
          </a>
          <a
            href="#services"
            onClick={() => setMobileOpen(false)}
            className="py-2 text-base font-medium border-b border-[#0B0B14]/6"
          >
            {lang === 'en' ? 'Services (09)' : 'خدماتنا (09)'}
          </a>
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 text-base font-medium border-b border-[#0B0B14]/6"
            >
              {item.label[lang]}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBrief();
            }}
            className="mt-2 inline-flex items-center justify-center gap-2 h-12 rounded-full avenore-card-gradient text-white font-medium"
          >
            <span>{lang === 'en' ? 'Start a Project' : 'ابدأ مشروعك'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};
