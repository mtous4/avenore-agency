import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { Lang } from '../data/avenoreData';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const ContactPage: React.FC<{ lang: Lang }> = ({ lang }) => {
  const { content } = useSiteContent();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [brand, setBrand] = useState('');
  const [region, setRegion] = useState('Jordan');
  const [service, setService] = useState(content.services[0]?.title.en || '');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  usePageSeo({
    lang,
    titleEn: 'Contact Us — Start a Project | Avenore Agency',
    titleAr: 'تواصل معنا — ابدأ مشروعك | وكالة أفينور',
    descEn: 'Get in touch with Avenore Agency via email, WhatsApp, or submit your project brief.',
    descAr: 'تواصل مع وكالة أفينور عبر البريد الإلكتروني أو واتساب أو أرسل تفاصيل مشروعك.',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      <section className="py-16 sm:py-24 bg-[#140542] bg-avenore-grid-dark text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#00F6FF]/12 border border-[#00F6FF]/25 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#00F6FF]">
            {lang === 'en' ? 'Contact Us' : 'تواصل معنا'}
          </span>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.8rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em] max-w-4xl">
            {lang === 'en' ? (
              <>
                START A <span className="text-[#00F6FF]">PROJECT.</span>
              </>
            ) : (
              <>
                ابدأ مشروعك <span className="text-[#00F6FF]">معنا.</span>
              </>
            )}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
            {lang === 'en'
              ? "Tell us about your brand, goals, and timeline — we'll craft a purposeful strategy around them."
              : 'أخبرنا عن علامتك التجارية وأهدافك، وسنبني لك استراتيجية نمو متكاملة.'}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 rounded-[32px] bg-[#F7F4FF] border border-[#430DFF]/12 p-7 sm:p-10">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto w-14 h-14 rounded-full bg-[#430DFF]/10 text-[#430DFF] flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#140836]">
                  {lang === 'en' ? 'Brief Ready to Send!' : 'تم تجهيز طلبك بنجاح!'}
                </h2>
                <p className="text-sm text-[#140836]/70 max-w-md mx-auto">
                  {lang === 'en'
                    ? `Click below to send your project brief directly to ${content.contact.email}.`
                    : `اضغط أدناه لإرسال التفاصيل مباشرة إلى البريد الرسمي ${content.contact.email}.`}
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={`mailto:${content.contact.email}?subject=${encodeURIComponent(
                      `Project Brief: ${brand || 'New Client'} (${service})`
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nEmail: ${email}\nPhone/WhatsApp: ${phone}\nBrand: ${brand}\nMarket: ${region}\nService: ${service}\n\nNotes:\n${notes}`
                    )}`}
                    className="inline-flex items-center gap-2 px-6 h-12 rounded-full avenore-card-gradient text-white text-sm font-semibold"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{lang === 'en' ? 'Open in Email App' : 'إرسال عبر البريد الإلكتروني'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 h-12 rounded-full border border-[#430DFF]/20 text-sm font-semibold text-[#140836] cursor-pointer"
                  >
                    {lang === 'en' ? 'Send Another' : 'طلب جديد'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#140836] mb-2">
                  {lang === 'en' ? 'Project Brief' : 'تفاصيل المشروع'}
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'en' ? 'Your Name' : 'الاسم الكامل'}
                    className="w-full h-12 px-4 rounded-xl bg-white border border-[#430DFF]/15 focus:border-[#430DFF] focus:outline-none text-sm"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={lang === 'en' ? 'Email Address' : 'البريد الإلكتروني'}
                    className="w-full h-12 px-4 rounded-xl bg-white border border-[#430DFF]/15 focus:border-[#430DFF] focus:outline-none text-sm"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={lang === 'en' ? 'Phone / WhatsApp (+962...)' : 'رقم الهاتف / واتساب'}
                    dir="ltr"
                    className="w-full h-12 px-4 rounded-xl bg-white border border-[#430DFF]/15 focus:border-[#430DFF] focus:outline-none text-sm"
                  />
                  <input
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder={lang === 'en' ? 'Brand / Company' : 'اسم العلامة أو الشركة'}
                    className="w-full h-12 px-4 rounded-xl bg-white border border-[#430DFF]/15 focus:border-[#430DFF] focus:outline-none text-sm"
                  />
                </div>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-white border border-[#430DFF]/15 focus:border-[#430DFF] focus:outline-none text-sm"
                >
                  {content.regionsSection.regions.map((r) => (
                    <option key={r.code} value={r.country.en}>
                      {r.country[lang]}
                    </option>
                  ))}
                  <option value="Other">{lang === 'en' ? 'Other' : 'أخرى'}</option>
                </select>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-white border border-[#430DFF]/15 focus:border-[#430DFF] focus:outline-none text-sm"
                >
                  {content.services.map((s) => (
                    <option key={s.slug} value={s.title[lang]}>
                      {s.num} — {s.title[lang]}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Tell us about your goals, timeline, and current challenges...'
                      : 'أخبرنا عن أهدافك، الجدول الزمني، والتحديات الحالية...'
                  }
                  className="w-full p-4 rounded-xl bg-white border border-[#430DFF]/15 focus:border-[#430DFF] focus:outline-none text-sm resize-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 h-12 rounded-full avenore-card-gradient text-white text-sm font-semibold shadow-lg hover:brightness-110 transition-all cursor-pointer"
                >
                  <span>{lang === 'en' ? 'Submit Project Brief' : 'إرسال الطلب'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#00F6FF]" />
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[28px] avenore-card-gradient text-white p-7 space-y-4">
              <h3 className="font-display text-xl font-bold">
                {lang === 'en' ? 'Direct Channels' : 'التواصل المباشر'}
              </h3>
              <a
                href={`mailto:${content.contact.email}`}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/12 hover:bg-white/20 transition-colors"
              >
                <Mail className="w-5 h-5 text-[#00F6FF]" />
                <span className="text-sm font-medium">{content.contact.email}</span>
              </a>
              <a
                href={content.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/12 hover:bg-white/20 transition-colors"
              >
                <Phone className="w-5 h-5 text-[#00F6FF]" />
                <span className="text-sm font-medium" dir="ltr">WhatsApp • {content.contact.phone}</span>
              </a>
              <a
                href={content.contact.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/12 hover:bg-white/20 transition-colors"
              >
                <Globe className="w-5 h-5 text-[#00F6FF]" />
                <span className="text-sm font-medium">{content.contact.website}</span>
              </a>
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/12">
                <MapPin className="w-5 h-5 text-[#00F6FF]" />
                <span className="text-sm font-medium">{content.contact.markets}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-lg font-bold text-[#140836]">
                {lang === 'en' ? 'Frequently Asked Questions' : 'الأسئلة الشائعة'}
              </h3>
              {content.faqs.map((faq, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-[#F7F4FF] border border-[#430DFF]/10 p-5"
                >
                  <h4 className="font-display text-sm font-bold text-[#140836]">{faq.q[lang]}</h4>
                  <p className="text-xs sm:text-sm text-[#140836]/72 mt-1.5 leading-relaxed">
                    {faq.a[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
