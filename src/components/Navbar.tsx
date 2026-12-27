import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { AvenoreLogo } from './BrandAssets';
import { lp, type Lang } from '../data/avenoreData';
import { useSiteContent } from '../context/SiteContentContext';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onOpenBrief: (preselectedService?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, onOpenBrief }) => {
  const { content } = useSiteContent();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { to: lp('/work', lang), label: { en: 'Work', ar: 'أعمالنا' } },
    { to: lp('/clients', lang), label: { en: 'Clients', ar: 'عملاؤنا' } },
    { to: lp('/articles', lang), label: { en: 'Our Articles', ar: 'مقالاتنا' } },
    { to: lp('/about', lang), label: { en: 'About', ar: 'من نحن' } },
    { to: lp('/contact', lang), label: { en: 'Contact', ar: 'تواصل معنا' } },
  ];

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `transition-colors ${
      isActive ? 'text-[#430DFF] font-semibold' : 'text-[#140836]/80 hover:text-[#430DFF]'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-8 pt-4 sm:pt-5 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-[1440px] rounded-full bg-white/94 backdrop-blur-xl border border-[#430DFF]/10 shadow-[0_12px_40px_-12px_rgba(67,13,255,0.14)] px-4 sm:px-7 h-[68px] flex items-center justify-between gap-4">
        <Link to={lp('/', lang)} aria-label="Avenore Agency Home" className="shrink-0">
          <AvenoreLogo className="h-9 sm:h-11" />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <NavLink to={lp('/', lang)} end className={linkClass}>
            {lang === 'en' ? 'Home' : 'الرئيسية'}
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <NavLink
              to={lp('/services', lang)}
              className={({ isActive }) =>
                `inline-flex items-center gap-1 py-2 transition-colors ${
                  isActive
                    ? 'text-[#430DFF] font-semibold'
                    : 'text-[#140836]/80 hover:text-[#430DFF]'
                }`
              }
            >
              <span>{lang === 'en' ? 'Services' : 'الخدمات'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#430DFF]' : ''
                }`}
              />
            </NavLink>

            {servicesOpen && (
              <div className="absolute top-full start-0 pt-2 w-[360px]">
                <div className="rounded-3xl bg-white border border-[#430DFF]/12 shadow-[0_24px_60px_-15px_rgba(20,5,66,0.24)] p-3 grid gap-1 max-h-[75vh] overflow-y-auto">
                  {content.services.map((svc) => (
                    <button
                      key={svc.slug}
                      type="button"
                      onClick={() => {
                        setServicesOpen(false);
                        navigate(lp(`/services/${svc.slug}`, lang));
                      }}
                      className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-2xl hover:bg-[#430DFF]/6 transition-colors group text-start cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono-label text-[11px] text-[#430DFF] font-semibold">
                          {svc.num}
                        </span>
                        <span className="text-[13px] font-medium text-[#140836] truncate group-hover:text-[#430DFF]">
                          {svc.title[lang]}
                        </span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#140836]/35 group-hover:text-[#430DFF] shrink-0" />
                    </button>
                  ))}
                  <Link
                    to={lp('/services', lang)}
                    onClick={() => setServicesOpen(false)}
                    className="mt-1 px-3.5 py-2.5 rounded-2xl avenore-card-gradient text-white text-xs font-semibold flex items-center justify-between"
                  >
                    <span>
                      {lang === 'en'
                        ? `View All ${content.services.length} Services`
                        : `عرض جميع الخدمات (${content.services.length})`}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#00F6FF]" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {navLinks.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label[lang]}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-full border border-[#430DFF]/15 text-xs font-semibold text-[#140836] hover:border-[#430DFF] hover:text-[#430DFF] transition-colors cursor-pointer"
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
            <span>{content.hero.primaryCta[lang]}</span>
            <ArrowUpRight className="w-4 h-4 text-[#00F6FF]" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#430DFF]/15 text-[#140836] cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden mt-3 mx-auto max-w-[1440px] rounded-3xl bg-white border border-[#430DFF]/12 shadow-2xl p-5 flex flex-col gap-3">
          <Link
            to={lp('/', lang)}
            onClick={() => setMobileOpen(false)}
            className="py-2 text-base font-medium border-b border-[#140836]/8"
          >
            {lang === 'en' ? 'Home' : 'الرئيسية'}
          </Link>
          <Link
            to={lp('/services', lang)}
            onClick={() => setMobileOpen(false)}
            className="py-2 text-base font-medium border-b border-[#140836]/8"
          >
            {lang === 'en'
              ? `Services (${content.services.length})`
              : `خدماتنا (${content.services.length})`}
          </Link>
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="py-2 text-base font-medium border-b border-[#140836]/8"
            >
              {item.label[lang]}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBrief();
            }}
            className="mt-2 inline-flex items-center justify-center gap-2 h-12 rounded-full avenore-card-gradient text-white font-medium"
          >
            <span>{content.hero.primaryCta[lang]}</span>
            <ArrowUpRight className="w-4 h-4 text-[#00F6FF]" />
          </button>
        </div>
      )}
    </header>
  );
};
