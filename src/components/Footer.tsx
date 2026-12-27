import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe, Lock, Mail, MapPin, Phone } from 'lucide-react';
import { AvenoreLogo, FluidPattern } from './BrandAssets';
import { lp, type Lang } from '../data/avenoreData';
import { useSiteContent } from '../context/SiteContentContext';

interface FooterProps {
  lang: Lang;
  onOpenBrief: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenBrief }) => {
  const { content } = useSiteContent();
  const { ctaBanner, contact, services } = content;

  return (
    <>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="rounded-[36px] avenore-card-gradient text-white p-8 sm:p-14 relative overflow-hidden shadow-[0_30px_80px_-20px_rgba(67,13,255,0.5)]">
            <div className="pointer-events-none absolute -bottom-20 -end-16 w-[380px] h-[380px] opacity-20">
              <FluidPattern className="w-full h-full" color="#00F6FF" />
            </div>

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/15 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#00F6FF]">
                  {ctaBanner.eyebrow[lang]}
                </span>
                <h2 className="font-display text-[clamp(2.4rem,5vw,4.2rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em]">
                  {ctaBanner.title[lang]}
                </h2>
                <p className="text-base sm:text-lg text-white/85 max-w-xl">
                  {ctaBanner.subtitle[lang]}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onOpenBrief}
                    className="inline-flex items-center gap-2 px-7 h-13 rounded-full bg-white text-[#430DFF] text-sm sm:text-base font-semibold hover:bg-[#00F6FF] hover:text-[#140836] transition-colors cursor-pointer"
                  >
                    <span>{ctaBanner.primaryBtn[lang]}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <Link
                    to={lp('/services/paid-advertising', lang)}
                    className="inline-flex items-center gap-2 px-6 h-13 rounded-full border border-white/30 text-white text-sm sm:text-base font-medium hover:bg-white/10 transition-colors"
                  >
                    <span>{ctaBanner.secondaryBtn[lang]}</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[28px] bg-white text-[#140836] p-6 sm:p-7 shadow-2xl space-y-4">
                  <div>
                    <AvenoreLogo className="h-11" />
                  </div>
                  <div className="text-xs text-[#140836]/70 flex items-center gap-1.5 pb-3 border-b border-[#140836]/8">
                    <MapPin className="w-3.5 h-3.5 text-[#430DFF]" />
                    <span>{contact.markets}</span>
                  </div>
                  <div className="space-y-2.5 text-sm">
                    <a
                      href={contact.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 p-3 rounded-2xl bg-[#F7F4FF] hover:bg-[#430DFF]/10 transition-colors"
                    >
                      <span className="w-8 h-8 rounded-xl bg-[#430DFF] text-white flex items-center justify-center">
                        <Globe className="w-4 h-4" />
                      </span>
                      <span className="font-medium text-[#430DFF]">{contact.website}</span>
                    </a>
                    <a
                      href={`mailto:${contact.email}`}
                      className="flex items-center gap-3 p-3 rounded-2xl bg-[#F7F4FF] hover:bg-[#430DFF]/10 transition-colors"
                    >
                      <span className="w-8 h-8 rounded-xl bg-[#430DFF] text-white flex items-center justify-center">
                        <Mail className="w-4 h-4" />
                      </span>
                      <span className="font-medium text-[#430DFF]">{contact.email}</span>
                    </a>
                    <a
                      href={contact.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 p-3 rounded-2xl bg-[#F7F4FF] hover:bg-[#430DFF]/10 transition-colors"
                    >
                      <span className="w-8 h-8 rounded-xl bg-[#430DFF] text-white flex items-center justify-center">
                        <Phone className="w-4 h-4" />
                      </span>
                      <span className="font-medium text-[#430DFF]" dir="ltr">
                        WhatsApp • {contact.phone}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#140542] text-white pt-16 pb-10 border-t border-white/12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
            <div className="md:col-span-5 space-y-4">
              <AvenoreLogo dark className="h-12" />
              <p className="text-sm text-white/70 max-w-sm leading-relaxed">
                {contact.footerDescription[lang]}
              </p>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#00F6FF] mb-4">
                {lang === 'en' ? 'Services' : 'الخدمات'}
              </h4>
              <ul className="space-y-2 text-sm text-white/75">
                {services.slice(0, 7).map((s) => (
                  <li key={s.slug}>
                    <Link to={lp(`/services/${s.slug}`, lang)} className="hover:text-[#00F6FF] transition-colors">
                      {s.title[lang]}
                    </Link>
                  </li>
                ))}
                {services.length >= 10 && (
                  <li>
                    <Link
                      to={lp(`/services/${services[9].slug}`, lang)}
                      className="text-[#00F6FF] font-medium hover:underline"
                    >
                      {services[9].title[lang]}
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#00F6FF] mb-4">
                {lang === 'en' ? 'Company' : 'الشركة'}
              </h4>
              <ul className="space-y-2 text-sm text-white/75">
                <li>
                  <Link to={lp('/about', lang)} className="hover:text-[#00F6FF] transition-colors">
                    {lang === 'en' ? 'About Avenore' : 'من نحن'}
                  </Link>
                </li>
                <li>
                  <Link to={lp('/work', lang)} className="hover:text-[#00F6FF] transition-colors">
                    {lang === 'en' ? 'Case Studies & Work' : 'أعمالنا ودراسات الحالة'}
                  </Link>
                </li>
                <li>
                  <Link to={lp('/articles', lang)} className="hover:text-[#00F6FF] transition-colors">
                    {lang === 'en' ? 'Our Articles' : 'مقالاتنا'}
                  </Link>
                </li>
                <li>
                  <Link to={lp('/clients', lang)} className="hover:text-[#00F6FF] transition-colors">
                    {lang === 'en' ? 'Our Clients' : 'عملاؤنا'}
                  </Link>
                </li>
                <li>
                  <Link to={lp('/contact', lang)} className="hover:text-[#00F6FF] transition-colors">
                    {lang === 'en' ? 'Contact Us' : 'تواصل معنا'}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-white/55">
            <span>© {new Date().getFullYear()} {contact.copyrightText}</span>
            <div className="flex items-center gap-4">
              <Link
                to={lp('/admin', lang)}
                className="inline-flex items-center gap-1.5 text-white/50 hover:text-[#00F6FF] transition-colors"
              >
                <Lock className="w-3 h-3" />
                <span>{lang === 'en' ? 'Admin Dashboard' : 'لوحة التحكم'}</span>
              </Link>
              <span className="font-mono-label tracking-[0.14em] uppercase text-[#00F6FF]">
                {content.branding.tagline}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
