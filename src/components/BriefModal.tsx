import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageSquare, X } from 'lucide-react';
import { AvenoreMark } from './BrandAssets';
import type { Lang } from '../data/avenoreData';
import { useSiteContent } from '../context/SiteContentContext';

interface BriefModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  initialService?: string;
}

export const BriefModal: React.FC<BriefModalProps> = ({
  open,
  onClose,
  lang,
  initialService,
}) => {
  const { content } = useSiteContent();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [brand, setBrand] = useState('');
  const [region, setRegion] = useState('Jordan');
  const [service, setService] = useState(initialService || content.services[0]?.title.en || '');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#140542]/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-xl rounded-[32px] bg-white border border-[#430DFF]/12 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">
        <div className="avenore-card-gradient px-7 py-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AvenoreMark variant="white" className="w-10 h-10" />
            <div>
              <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#00F6FF]">
                {lang === 'en' ? 'Project Brief' : 'ابدأ مشروعك'}
              </p>
              <h3 className="font-display text-xl font-bold">
                {lang === 'en' ? "Let's Build With Purpose" : 'لنبني استراتيجية نمو لعلامتك'}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="mx-auto w-14 h-14 rounded-full bg-[#430DFF]/10 text-[#430DFF] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-display text-2xl font-bold text-[#140836]">
              {lang === 'en' ? 'Brief Ready to Send!' : 'تم تجهيز طلبك بنجاح!'}
            </h4>
            <p className="text-sm text-[#140836]/70 max-w-md mx-auto">
              {lang === 'en'
                ? `Thank you${name ? `, ${name}` : ''}. Click below to send your project brief directly to ${content.contact.email}.`
                : `شكراً لك${name ? ` ${name}` : ''}. يمكنك إرسال التفاصيل مباشرة عبر البريد الإلكتروني الرسمي ${content.contact.email}.`}
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${content.contact.email}?subject=${encodeURIComponent(
                  `Project Brief: ${brand || 'New Client'} (${service})`
                )}&body=${encodeURIComponent(
                  `Name: ${name}\nEmail: ${email}\nPhone/WhatsApp: ${phone}\nBrand: ${brand}\nMarket: ${region}\nService: ${service}\n\nNotes:\n${notes}`
                )}`}
                className="inline-flex items-center gap-2 px-6 h-12 rounded-full avenore-card-gradient text-white text-sm font-medium shadow-lg"
              >
                <Mail className="w-4 h-4" />
                <span>{lang === 'en' ? 'Open in Email App' : 'إرسال عبر البريد الإلكتروني'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 h-12 rounded-full border border-[#430DFF]/20 text-sm font-medium text-[#140836] hover:bg-[#430DFF]/5 cursor-pointer"
              >
                {lang === 'en' ? 'Done' : 'إغلاق'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-7 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#140836]/70 mb-1.5">
                  {lang === 'en' ? 'Your Name' : 'الاسم الكامل'}
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'en' ? 'Mahmoud Al-Tous' : 'الاسم'}
                  className="w-full h-11 px-4 rounded-xl border border-[#430DFF]/15 focus:border-[#430DFF] focus:outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#140836]/70 mb-1.5">
                  {lang === 'en' ? 'Email Address' : 'البريد الإلكتروني'}
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full h-11 px-4 rounded-xl border border-[#430DFF]/15 focus:border-[#430DFF] focus:outline-none text-sm"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#140836]/70 mb-1.5">
                  {lang === 'en' ? 'Phone / WhatsApp' : 'رقم الهاتف / واتساب'}
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+962 7X XXX XXXX"
                  dir="ltr"
                  className="w-full h-11 px-4 rounded-xl border border-[#430DFF]/15 focus:border-[#430DFF] focus:outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#140836]/70 mb-1.5">
                  {lang === 'en' ? 'Brand / Company' : 'اسم العلامة أو الشركة'}
                </label>
                <input
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder={lang === 'en' ? 'Your Brand' : 'اسم شركتك'}
                  className="w-full h-11 px-4 rounded-xl border border-[#430DFF]/15 focus:border-[#430DFF] focus:outline-none text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#140836]/70 mb-1.5">
                {lang === 'en' ? 'Market' : 'السوق / الدولة'}
              </label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-[#430DFF]/15 focus:border-[#430DFF] focus:outline-none text-sm bg-white"
              >
                {content.regionsSection.regions.map((r) => (
                  <option key={r.code} value={r.country.en}>
                    {r.country[lang]}
                  </option>
                ))}
                <option value="Other">{lang === 'en' ? 'Other' : 'أخرى'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#140836]/70 mb-1.5">
                {lang === 'en' ? 'Primary Service Needed' : 'الخدمة المطلوبة'}
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-[#430DFF]/15 focus:border-[#430DFF] focus:outline-none text-sm bg-white"
              >
                {content.services.map((s) => (
                  <option key={s.slug} value={s.title[lang]}>
                    {s.num} — {s.title[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#140836]/70 mb-1.5">
                {lang === 'en' ? 'Tell us about your goals' : 'أخبرنا عن أهداف مشروعك'}
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Timeline, campaign goals, website or AI automation needs...'
                    : 'الجدول الزمني، أهداف الحملة، الموقع الإلكتروني أو الأتمتة...'
                }
                className="w-full p-4 rounded-xl border border-[#430DFF]/15 focus:border-[#430DFF] focus:outline-none text-sm resize-none"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#140836]/60">
                <MapPin className="w-3.5 h-3.5 text-[#430DFF]" />
                <span>{content.contact.markets}</span>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 h-12 rounded-full avenore-card-gradient text-white text-sm font-medium shadow-[0_12px_28px_-8px_rgba(67,13,255,0.6)] hover:brightness-110 transition-all cursor-pointer"
              >
                <span>{lang === 'en' ? 'Submit Brief' : 'إرسال الطلب'}</span>
                <ArrowUpRight className="w-4 h-4 text-[#00F6FF]" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export const FloatingChatButton: React.FC<{
  lang: Lang;
  onClick: () => void;
}> = ({ lang, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="fixed bottom-6 end-6 z-40 inline-flex items-center gap-2.5 px-5 h-12 rounded-full avenore-card-gradient text-white text-sm font-medium shadow-[0_16px_40px_-8px_rgba(67,13,255,0.65)] hover:scale-105 transition-transform cursor-pointer"
  >
    <MessageSquare className="w-4 h-4 text-[#00F6FF]" />
    <span>{lang === 'en' ? 'Chat with Avenore' : 'تواصل مع أفينور'}</span>
  </button>
);
