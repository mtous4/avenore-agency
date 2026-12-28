import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Download,
  Globe,
  Home,
  Image as ImageIcon,
  Info,
  Layers,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Plus,
  RotateCcw,
  Settings,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { DEFAULT_SITE_CONTENT, type SiteContent } from '../data/defaultContent';
import { lp, type Lang } from '../data/avenoreData';
import {
  BilingualField,
  ImageUploadField,
  SectionCard,
  TextField,
} from '../components/admin/AdminFields';
import {
  ArticlesEditor,
  ClientsEditor,
  ServicesEditor,
  WorkEditor,
} from '../components/admin/AdminCollectionEditors';

type AdminTab =
  | 'overview'
  | 'articles'
  | 'home'
  | 'services'
  | 'work'
  | 'clients'
  | 'about'
  | 'media'
  | 'settings';

export const AdminPage: React.FC<{ lang: Lang; onToggleLang: () => void }> = ({
  lang,
  onToggleLang,
}) => {
  const {
    content,
    updateContent,
    replaceContent,
    resetContent,
    saveError,
    saving,
    lastSavedAt,
    authLoading,
    userEmail,
    isAdminAuthenticated,
    notAdminEmail,
    loginAdmin,
    logoutAdmin,
    changePassword,
  } = useSiteContent();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [settingsMsg, setSettingsMsg] = useState<string | null>(null);
  const importRef = useRef<HTMLInputElement>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);
    const res = await loginAdmin(emailInput, passwordInput);
    setLoggingIn(false);
    if (!res.ok) {
      setLoginError(
        res.error || (lang === 'ar' ? 'بيانات الدخول غير صحيحة.' : 'Invalid login credentials.')
      );
    } else {
      setPasswordInput('');
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#140542] flex items-center justify-center p-4 text-white">
        <div className="text-sm font-mono-label tracking-wider uppercase text-[#00F6FF]">
          {lang === 'ar' ? 'جاري التحقق من الجلسة...' : 'Verifying session...'}
        </div>
      </div>
    );
  }

  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-[#140542] bg-avenore-grid-dark flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-[32px] bg-white p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <img
              src={content.branding.primaryLogo}
              alt="Avenore"
              className="h-10 object-contain"
            />
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 h-9 rounded-full border border-[#430DFF]/15 text-xs font-semibold text-[#140836] cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'AR' : 'EN'}</span>
            </button>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#430DFF]/8 text-[#430DFF] text-xs font-semibold mb-3">
              <Lock className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'لوحة تحكم الأدمن (Supabase Auth)' : 'Admin Dashboard (Supabase Auth)'}</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-[#140836]">
              {lang === 'ar' ? 'تسجيل الدخول لإدارة الموقع' : 'Sign In to Manage Site'}
            </h1>
            <p className="text-xs text-[#140836]/65 mt-1.5">
              {lang === 'ar'
                ? 'سجّل الدخول بحساب الأدمن المعتمد في Supabase لتعديل المحتوى، الصور، والمقالات مباشرة للجميع.'
                : 'Sign in with an authorized Supabase admin account to edit live site content, media, and articles.'}
            </p>
          </div>

          {notAdminEmail && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 space-y-2">
              <p className="font-semibold">
                {lang === 'ar'
                  ? `الحساب (${notAdminEmail}) مسجل دخول، لكنه غير مضاف بعد إلى جدول الأدمن (public.admin_users).`
                  : `Signed in as ${notAdminEmail}, but this user is not listed in public.admin_users yet.`}
              </p>
              <button
                type="button"
                onClick={() => logoutAdmin()}
                className="text-amber-900 underline font-bold cursor-pointer"
              >
                {lang === 'ar' ? 'تسجيل الخروج' : 'Sign out'}
              </button>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#140836]/75">
                {lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
              </span>
              <input
                type="email"
                required
                dir="ltr"
                value={emailInput}
                onChange={(e) => {
                  setEmailInput(e.target.value);
                  setLoginError(null);
                }}
                placeholder="admin@avenoreagency.com"
                className="w-full h-12 px-4 rounded-xl border border-[#430DFF]/20 bg-[#FBFAFF] focus:bg-white focus:border-[#430DFF] focus:outline-none text-sm"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#140836]/75">
                {lang === 'ar' ? 'كلمة المرور' : 'Password'}
              </span>
              <input
                type="password"
                required
                dir="ltr"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setLoginError(null);
                }}
                placeholder="••••••••"
                className="w-full h-12 px-4 rounded-xl border border-[#430DFF]/20 bg-[#FBFAFF] focus:bg-white focus:border-[#430DFF] focus:outline-none text-sm"
              />
            </label>

            {loginError && (
              <p className="text-xs text-red-600 font-semibold">{loginError}</p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full h-12 rounded-full avenore-card-gradient text-white text-sm font-semibold shadow-lg hover:brightness-110 transition-all cursor-pointer disabled:opacity-60"
            >
              {loggingIn
                ? lang === 'ar'
                  ? 'جاري الدخول...'
                  : 'Signing in...'
                : lang === 'ar'
                  ? 'دخول للوحة التحكم'
                  : 'Sign In'}
            </button>
          </form>

          <div className="pt-3 border-t border-[#430DFF]/10 flex items-center justify-between text-xs text-[#140836]/55">
            <span>{lang === 'ar' ? 'محمي بـ Supabase RLS' : 'Protected by Supabase RLS'}</span>
            <Link to={lp('/', lang)} className="text-[#430DFF] font-semibold hover:underline">
              {lang === 'ar' ? 'العودة للموقع' : 'Back to Site'}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems: Array<{ key: AdminTab; icon: React.FC<{ className?: string }>; label: { en: string; ar: string } }> = [
    { key: 'overview', icon: LayoutDashboard, label: { en: 'Overview', ar: 'نظرة عامة' } },
    { key: 'articles', icon: BookOpen, label: { en: 'Our Articles', ar: 'مقالاتنا' } },
    { key: 'home', icon: Home, label: { en: 'Hero & Home', ar: 'الصفحة الرئيسية' } },
    { key: 'services', icon: Layers, label: { en: 'Services', ar: 'الخدمات' } },
    { key: 'work', icon: Briefcase, label: { en: 'Case Studies', ar: 'أعمالنا' } },
    { key: 'clients', icon: Users, label: { en: 'Clients', ar: 'عملاؤنا' } },
    { key: 'about', icon: Info, label: { en: 'About & FAQs', ar: 'من نحن والأسئلة' } },
    { key: 'media', icon: ImageIcon, label: { en: 'Media & Logos', ar: 'الصور والشعار' } },
    { key: 'settings', icon: Settings, label: { en: 'Contact & Settings', ar: 'التواصل والإعدادات' } },
  ];

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `avenore-site-content-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setSettingsMsg(lang === 'ar' ? 'تم تصدير ملف JSON بنجاح.' : 'Exported site-content JSON.');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as SiteContent;
        const result = await replaceContent(parsed);
        setSettingsMsg(
          result.ok
            ? lang === 'ar'
              ? 'تم استيراد بيانات الموقع وحفظها في Supabase بنجاح!'
              : 'Site content imported to Supabase!'
            : result.error || 'Import failed'
        );
      } catch {
        setSettingsMsg(lang === 'ar' ? 'ملف JSON غير صالح.' : 'Invalid JSON file.');
      }
      if (importRef.current) importRef.current.value = '';
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-[#F7F4FF] flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-[#140542]/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Deep Purple Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 start-0 h-screen w-68 bg-[#140542] text-white z-50 flex flex-col justify-between p-5 transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : lang === 'ar' ? 'translate-x-full' : '-translate-x-full'
        }`}
      >
        <div className="space-y-6 overflow-y-auto">
          <div className="flex items-center justify-between gap-2">
            <img
              src={content.branding.whiteLogo}
              alt="Avenore"
              className="h-9 object-contain"
            />
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden w-8 h-8 rounded-full bg-white/10 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setTab(item.key);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-4 h-11 rounded-2xl text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#430DFF] text-white shadow-[0_10px_25px_-8px_rgba(0,246,255,0.45)]'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${active ? 'text-[#00F6FF]' : 'text-white/60'}`} />
                    <span>{item.label[lang]}</span>
                  </div>
                  {item.key === 'articles' && (
                    <span className="text-[11px] font-mono-label px-2 py-0.5 rounded-full bg-white/15">
                      {content.articles.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-white/12 space-y-2">
          <Link
            to={lp('/', lang)}
            className="w-full h-10 rounded-xl bg-[#00F6FF] text-[#140542] text-xs font-bold flex items-center justify-center gap-2 hover:bg-white transition-colors"
          >
            <span>{lang === 'ar' ? 'معاينة الموقع' : 'View Live Site'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <button
            type="button"
            onClick={logoutAdmin}
            className="w-full h-10 rounded-xl bg-white/8 text-white/80 hover:bg-white/15 text-xs font-medium flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-lg border-b border-[#430DFF]/10 px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-9 h-9 rounded-full border border-[#430DFF]/15 flex items-center justify-center text-[#140836] cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
            <h1 className="font-display text-lg font-bold text-[#140836]">
              {navItems.find((i) => i.key === tab)?.label[lang]}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            {saveError ? (
              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold">
                {saveError}
              </span>
            ) : saving ? (
              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[#430DFF]/10 text-[#430DFF] text-xs font-semibold">
                {lang === 'ar' ? 'جاري الحفظ...' : 'Saving...'}
              </span>
            ) : (
              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                {lastSavedAt
                  ? lang === 'ar'
                    ? `محفوظ سحابياً ${lastSavedAt}`
                    : `Synced ${lastSavedAt}`
                  : lang === 'ar'
                    ? 'متصل بـ Supabase'
                    : 'Connected to Supabase'}
              </span>
            )}
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 h-9 rounded-full border border-[#430DFF]/15 text-xs font-semibold text-[#140836] cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'AR' : 'EN'}</span>
            </button>
          </div>
        </header>

        <main className="p-4 sm:p-8 max-w-6xl w-full mx-auto space-y-6">
          {/* OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="rounded-[28px] avenore-card-gradient text-white p-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#00F6FF]">
                    Avenore CMS
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                    {lang === 'ar' ? 'أهلاً بك في لوحة التحكم' : 'Welcome to Avenore Admin'}
                  </h2>
                  <p className="text-sm text-white/80 mt-1 max-w-xl">
                    {lang === 'ar'
                      ? 'متصل الآن بقاعدة بيانات Supabase وStorage — أي تعديل أو صورة أو مقال يظهر فوراً لجميع الزوار على كل الأجهزة.'
                      : 'Connected to live Supabase Database & Storage — every edit, image, and article publishes instantly for all visitors.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setTab('articles')}
                  className="px-5 h-11 rounded-full bg-[#00F6FF] text-[#140542] text-sm font-bold cursor-pointer"
                >
                  {lang === 'ar' ? 'إدارة مقالاتنا' : 'Manage Our Articles'}
                </button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-white border border-[#430DFF]/12 p-5">
                  <div className="text-xs text-[#140836]/60 font-semibold">
                    {lang === 'ar' ? 'مقالاتنا' : 'Our Articles'}
                  </div>
                  <div className="font-display text-3xl font-bold text-[#430DFF] mt-1">
                    {content.articles.length}
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-[#430DFF]/12 p-5">
                  <div className="text-xs text-[#140836]/60 font-semibold">
                    {lang === 'ar' ? 'الخدمات' : 'Services'}
                  </div>
                  <div className="font-display text-3xl font-bold text-[#430DFF] mt-1">
                    {content.services.length}
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-[#430DFF]/12 p-5">
                  <div className="text-xs text-[#140836]/60 font-semibold">
                    {lang === 'ar' ? 'دراسات الحالة' : 'Case Studies'}
                  </div>
                  <div className="font-display text-3xl font-bold text-[#430DFF] mt-1">
                    {content.workCases.length}
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-[#430DFF]/12 p-5">
                  <div className="text-xs text-[#140836]/60 font-semibold">
                    {lang === 'ar' ? 'العملاء' : 'Clients'}
                  </div>
                  <div className="font-display text-3xl font-bold text-[#430DFF] mt-1">
                    {content.clients.length}
                  </div>
                </div>
              </div>

              <SectionCard
                title={lang === 'ar' ? 'حالة الاتصال السحابي (Supabase)' : 'Supabase Cloud Status'}
                subtitle={
                  lang === 'ar'
                    ? 'الحساب الحالي معتمد في جدول public.admin_users'
                    : 'Active authenticated admin verified via public.admin_users'
                }
              >
                <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="font-semibold text-[#140836]">{userEmail}</span>
                  </div>
                  <span className="font-mono-label text-xs px-3 py-1 rounded-full bg-[#F7F4FF] text-[#430DFF]">
                    Bucket: site-media
                  </span>
                </div>
              </SectionCard>
            </div>
          )}

          {/* ARTICLES ("مقالاتنا") */}
          {tab === 'articles' && (
            <ArticlesEditor lang={lang} content={content} updateContent={updateContent} />
          )}

          {/* HERO & HOME */}
          {tab === 'home' && (
            <div className="space-y-6">
              <SectionCard title={lang === 'ar' ? 'قسم البداية (Hero)' : 'Hero Section'}>
                <BilingualField
                  label={lang === 'ar' ? 'الشارة العلوية' : 'Eyebrow Badge'}
                  value={content.hero.eyebrow}
                  onChange={(eyebrow) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, eyebrow } }))
                  }
                />
                <TextField
                  label={lang === 'ar' ? 'شريط الأسواق' : 'Markets Badge'}
                  value={content.hero.marketsBadge}
                  onChange={(marketsBadge) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, marketsBadge } }))
                  }
                />
                <BilingualField
                  label={lang === 'ar' ? 'السطر الأول من العنوان' : 'Title Line 1'}
                  value={content.hero.titleLine1}
                  onChange={(titleLine1) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, titleLine1 } }))
                  }
                />
                <BilingualField
                  label={lang === 'ar' ? 'السطر الثاني من العنوان' : 'Title Line 2'}
                  value={content.hero.titleLine2}
                  onChange={(titleLine2) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, titleLine2 } }))
                  }
                />
                <BilingualField
                  label={lang === 'ar' ? 'الكلمة المميزة باللون' : 'Highlighted Title Word'}
                  value={content.hero.titleHighlight}
                  onChange={(titleHighlight) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, titleHighlight } }))
                  }
                />
                <BilingualField
                  label={lang === 'ar' ? 'الوصف التعريفي' : 'Hero Subtitle'}
                  value={content.hero.subtitle}
                  onChange={(subtitle) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, subtitle } }))
                  }
                  multiline
                  rows={3}
                />
                <BilingualField
                  label={lang === 'ar' ? 'زر البدء الرئيسي' : 'Primary CTA'}
                  value={content.hero.primaryCta}
                  onChange={(primaryCta) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, primaryCta } }))
                  }
                />
                <BilingualField
                  label={lang === 'ar' ? 'الزر الثانوي' : 'Secondary CTA'}
                  value={content.hero.secondaryCta}
                  onChange={(secondaryCta) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, secondaryCta } }))
                  }
                />
                <BilingualField
                  label={lang === 'ar' ? 'نص البطاقة التركوازية' : 'Cyan Brief Card Text'}
                  value={content.hero.briefCardText}
                  onChange={(briefCardText) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, briefCardText } }))
                  }
                />
                <ImageUploadField
                  label={
                    lang === 'ar'
                      ? 'صورة مخصصة لقسم البداية (اتركها فارغة لعرض المدار التفاعلي)'
                      : 'Custom Hero Image (leave empty for animated orbit)'
                  }
                  value={content.hero.heroImage}
                  onChange={(heroImage) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, heroImage } }))
                  }
                  lang={lang}
                />
              </SectionCard>

              <SectionCard title={lang === 'ar' ? 'بطاقات الإحصائيات (4 بطاقات)' : 'Stat Cards (4)'}>
                <div className="grid md:grid-cols-2 gap-4">
                  {content.about.stats.map((st, idx) => (
                    <div key={st.num} className="rounded-2xl bg-[#FBFAFF] border border-[#430DFF]/12 p-4 space-y-3">
                      <TextField
                        label={`${st.num} — Value`}
                        dir="ltr"
                        value={st.value}
                        onChange={(value) =>
                          updateContent((p) => ({
                            ...p,
                            about: {
                              ...p.about,
                              stats: p.about.stats.map((item, i) =>
                                i === idx ? { ...item, value } : item
                              ),
                            },
                          }))
                        }
                      />
                      <BilingualField
                        label="Label"
                        value={st.label}
                        onChange={(label) =>
                          updateContent((p) => ({
                            ...p,
                            about: {
                              ...p.about,
                              stats: p.about.stats.map((item, i) =>
                                i === idx ? { ...item, label } : item
                              ),
                            },
                          }))
                        }
                      />
                      <BilingualField
                        label="Subtitle"
                        value={st.sub}
                        onChange={(sub) =>
                          updateContent((p) => ({
                            ...p,
                            about: {
                              ...p.about,
                              stats: p.about.stats.map((item, i) =>
                                i === idx ? { ...item, sub } : item
                              ),
                            },
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard title={lang === 'ar' ? 'قسم التحول الرقمي والاستوديو الإبداعي' : 'Digital, AI & Creative Studio'}>
                <BilingualField
                  label={lang === 'ar' ? 'عنوان قسم التحول الرقمي' : 'Digital Section Title'}
                  value={content.digitalSection.titleMain}
                  onChange={(titleMain) =>
                    updateContent((p) => ({ ...p, digitalSection: { ...p.digitalSection, titleMain } }))
                  }
                />
                <BilingualField
                  label={lang === 'ar' ? 'الكلمة التركوازية' : 'Digital Highlight'}
                  value={content.digitalSection.titleHighlight}
                  onChange={(titleHighlight) =>
                    updateContent((p) => ({ ...p, digitalSection: { ...p.digitalSection, titleHighlight } }))
                  }
                />
                <BilingualField
                  label={lang === 'ar' ? 'عنوان الاستوديو الإبداعي' : 'Studio Title'}
                  value={content.studioSection.titleMain}
                  onChange={(titleMain) =>
                    updateContent((p) => ({ ...p, studioSection: { ...p.studioSection, titleMain } }))
                  }
                />
                <BilingualField
                  label={lang === 'ar' ? 'وصف الاستوديو الإبداعي' : 'Studio Description'}
                  value={content.studioSection.description}
                  onChange={(description) =>
                    updateContent((p) => ({ ...p, studioSection: { ...p.studioSection, description } }))
                  }
                  multiline
                  rows={2}
                />
              </SectionCard>

              <SectionCard title={lang === 'ar' ? 'بانر الدعوة لاتخاذ إجراء (CTA)' : 'Final CTA Banner'}>
                <BilingualField
                  label={lang === 'ar' ? 'العنوان' : 'Title'}
                  value={content.ctaBanner.title}
                  onChange={(title) =>
                    updateContent((p) => ({ ...p, ctaBanner: { ...p.ctaBanner, title } }))
                  }
                />
                <BilingualField
                  label={lang === 'ar' ? 'النص الفرعي' : 'Subtitle'}
                  value={content.ctaBanner.subtitle}
                  onChange={(subtitle) =>
                    updateContent((p) => ({ ...p, ctaBanner: { ...p.ctaBanner, subtitle } }))
                  }
                />
              </SectionCard>
            </div>
          )}

          {/* SERVICES */}
          {tab === 'services' && (
            <ServicesEditor lang={lang} content={content} updateContent={updateContent} />
          )}

          {/* WORK */}
          {tab === 'work' && (
            <WorkEditor lang={lang} content={content} updateContent={updateContent} />
          )}

          {/* CLIENTS */}
          {tab === 'clients' && (
            <ClientsEditor lang={lang} content={content} updateContent={updateContent} />
          )}

          {/* ABOUT & FAQS */}
          {tab === 'about' && (
            <div className="space-y-6">
              <SectionCard title={lang === 'ar' ? 'من نحن والرسالة والرؤية والقيم' : 'Who We Are, Mission, Vision & Values'}>
                <BilingualField
                  label={lang === 'ar' ? 'العنوان الرئيسي' : 'Main Title'}
                  value={content.about.titleMain}
                  onChange={(titleMain) =>
                    updateContent((p) => ({ ...p, about: { ...p.about, titleMain } }))
                  }
                />
                <BilingualField
                  label={lang === 'ar' ? 'الكلمة المميزة' : 'Highlighted Word'}
                  value={content.about.titleHighlight}
                  onChange={(titleHighlight) =>
                    updateContent((p) => ({ ...p, about: { ...p.about, titleHighlight } }))
                  }
                />
                <BilingualField
                  label={lang === 'ar' ? 'نبذة عن الشركة' : 'Description'}
                  value={content.about.description}
                  onChange={(description) =>
                    updateContent((p) => ({ ...p, about: { ...p.about, description } }))
                  }
                  multiline
                  rows={3}
                />
                <BilingualField
                  label={lang === 'ar' ? 'الرسالة' : 'Our Mission'}
                  value={content.about.missionText}
                  onChange={(missionText) =>
                    updateContent((p) => ({ ...p, about: { ...p.about, missionText } }))
                  }
                  multiline
                  rows={2}
                />
                <BilingualField
                  label={lang === 'ar' ? 'الرؤية' : 'Our Vision'}
                  value={content.about.visionText}
                  onChange={(visionText) =>
                    updateContent((p) => ({ ...p, about: { ...p.about, visionText } }))
                  }
                  multiline
                  rows={2}
                />
                <BilingualField
                  label={lang === 'ar' ? 'القيم' : 'Our Values'}
                  value={content.about.valuesText}
                  onChange={(valuesText) =>
                    updateContent((p) => ({ ...p, about: { ...p.about, valuesText } }))
                  }
                  multiline
                  rows={2}
                />
              </SectionCard>

              <SectionCard
                title={lang === 'ar' ? 'الأسئلة الشائعة (FAQ)' : 'FAQs'}
                action={
                  <button
                    type="button"
                    onClick={() =>
                      updateContent((p) => ({
                        ...p,
                        faqs: [
                          ...p.faqs,
                          {
                            q: { en: 'New Question?', ar: 'سؤال جديد؟' },
                            a: { en: 'Answer here.', ar: 'الإجابة هنا.' },
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full avenore-card-gradient text-white text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'إضافة سؤال' : 'Add FAQ'}</span>
                  </button>
                }
              >
                <div className="space-y-4">
                  {content.faqs.map((faq, idx) => (
                    <div key={idx} className="rounded-2xl bg-[#FBFAFF] border border-[#430DFF]/12 p-4 space-y-3">
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((p) => ({
                              ...p,
                              faqs: p.faqs.filter((_, i) => i !== idx),
                            }))
                          }
                          className="text-red-500 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <BilingualField
                        label={lang === 'ar' ? 'السؤال' : 'Question'}
                        value={faq.q}
                        onChange={(q) =>
                          updateContent((p) => ({
                            ...p,
                            faqs: p.faqs.map((f, i) => (i === idx ? { ...f, q } : f)),
                          }))
                        }
                      />
                      <BilingualField
                        label={lang === 'ar' ? 'الإجابة' : 'Answer'}
                        value={faq.a}
                        onChange={(a) =>
                          updateContent((p) => ({
                            ...p,
                            faqs: p.faqs.map((f, i) => (i === idx ? { ...f, a } : f)),
                          }))
                        }
                        multiline
                        rows={2}
                      />
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          )}

          {/* MEDIA & LOGOS */}
          {tab === 'media' && (
            <div className="space-y-6">
              <SectionCard
                title={lang === 'ar' ? 'الشعارات الرسمية' : 'Brand Logos'}
                subtitle={
                  lang === 'ar'
                    ? 'أي تعديل هنا يغيّر الشعار في جميع صفحات الموقع فوراً.'
                    : 'Updating logos here refreshes every page across the site immediately.'
                }
              >
                <ImageUploadField
                  label={lang === 'ar' ? 'الشعار الأساسي (للخلفية الفاتحة)' : 'Primary Logo (Light Background)'}
                  value={content.branding.primaryLogo}
                  defaultValue={DEFAULT_SITE_CONTENT.branding.primaryLogo}
                  onChange={(primaryLogo) =>
                    updateContent((p) => ({ ...p, branding: { ...p.branding, primaryLogo } }))
                  }
                  lang={lang}
                />
                <ImageUploadField
                  label={lang === 'ar' ? 'الشعار الأبيض (للخلفية الموف الغامق)' : 'White Logo (Dark Purple Background)'}
                  value={content.branding.whiteLogo}
                  defaultValue={DEFAULT_SITE_CONTENT.branding.whiteLogo}
                  darkPreview
                  onChange={(whiteLogo) =>
                    updateContent((p) => ({ ...p, branding: { ...p.branding, whiteLogo } }))
                  }
                  lang={lang}
                />
                <ImageUploadField
                  label={lang === 'ar' ? 'أيقونة العلامة (AV Mark)' : 'App Icon / Mark (AV)'}
                  value={content.branding.iconMark}
                  defaultValue={DEFAULT_SITE_CONTENT.branding.iconMark}
                  onChange={(iconMark) =>
                    updateContent((p) => ({ ...p, branding: { ...p.branding, iconMark } }))
                  }
                  lang={lang}
                  maxWidth={600}
                />
              </SectionCard>

              <SectionCard title={lang === 'ar' ? 'صور الأقسام الرئيسية' : 'Section Visuals & Photography'}>
                <ImageUploadField
                  label={lang === 'ar' ? 'صورة الهيرو الرئيسية (اختياري)' : 'Hero Main Image (optional)'}
                  value={content.hero.heroImage}
                  onChange={(heroImage) =>
                    updateContent((p) => ({ ...p, hero: { ...p.hero, heroImage } }))
                  }
                  lang={lang}
                />
                <ImageUploadField
                  label={lang === 'ar' ? 'صورة بطاقة تصميم المواقع' : 'Website Development Card Image'}
                  value={content.digitalSection.webImage}
                  darkPreview
                  onChange={(webImage) =>
                    updateContent((p) => ({ ...p, digitalSection: { ...p.digitalSection, webImage } }))
                  }
                  lang={lang}
                />
                <ImageUploadField
                  label={lang === 'ar' ? 'صورة بطاقة أنظمة الذكاء الاصطناعي' : 'AI Systems Card Image'}
                  value={content.digitalSection.aiImage}
                  darkPreview
                  onChange={(aiImage) =>
                    updateContent((p) => ({ ...p, digitalSection: { ...p.digitalSection, aiImage } }))
                  }
                  lang={lang}
                />
                <ImageUploadField
                  label={lang === 'ar' ? 'صورة الاستوديو الإبداعي' : 'Creative Studio Showcase Image'}
                  value={content.studioSection.studioImage}
                  onChange={(studioImage) =>
                    updateContent((p) => ({ ...p, studioSection: { ...p.studioSection, studioImage } }))
                  }
                  lang={lang}
                />
                <ImageUploadField
                  label={lang === 'ar' ? 'صورة صفحة من نحن' : 'About Page Image'}
                  value={content.about.aboutImage}
                  onChange={(aboutImage) =>
                    updateContent((p) => ({ ...p, about: { ...p.about, aboutImage } }))
                  }
                  lang={lang}
                />
              </SectionCard>
            </div>
          )}

          {/* CONTACT & SETTINGS */}
          {tab === 'settings' && (
            <div className="space-y-6">
              <SectionCard title={lang === 'ar' ? 'بيانات التواصل والفوتر' : 'Contact & Footer Info'}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <TextField
                    label={lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    dir="ltr"
                    value={content.contact.email}
                    onChange={(email) =>
                      updateContent((p) => ({ ...p, contact: { ...p.contact, email } }))
                    }
                  />
                  <TextField
                    label={lang === 'ar' ? 'رقم الهاتف' : 'Phone Display'}
                    dir="ltr"
                    value={content.contact.phone}
                    onChange={(phone) =>
                      updateContent((p) => ({ ...p, contact: { ...p.contact, phone } }))
                    }
                  />
                  <TextField
                    label={lang === 'ar' ? 'رابط واتساب' : 'WhatsApp URL'}
                    dir="ltr"
                    value={content.contact.whatsappUrl}
                    onChange={(whatsappUrl) =>
                      updateContent((p) => ({ ...p, contact: { ...p.contact, whatsappUrl } }))
                    }
                  />
                  <TextField
                    label={lang === 'ar' ? 'اسم الدومين المعروض' : 'Website Display'}
                    dir="ltr"
                    value={content.contact.website}
                    onChange={(website) =>
                      updateContent((p) => ({ ...p, contact: { ...p.contact, website } }))
                    }
                  />
                </div>
                <TextField
                  label={lang === 'ar' ? 'رابط الموقع الكامل' : 'Website URL'}
                  dir="ltr"
                  value={content.contact.websiteUrl}
                  onChange={(websiteUrl) =>
                    updateContent((p) => ({ ...p, contact: { ...p.contact, websiteUrl } }))
                  }
                />
                <BilingualField
                  label={lang === 'ar' ? 'وصف التذييل (Footer)' : 'Footer Description'}
                  value={content.contact.footerDescription}
                  onChange={(footerDescription) =>
                    updateContent((p) => ({ ...p, contact: { ...p.contact, footerDescription } }))
                  }
                  multiline
                  rows={2}
                />
              </SectionCard>

              <SectionCard title={lang === 'ar' ? 'الأمان والنسخ الاحتياطي' : 'Security & Backup'}>
                <div className="flex flex-wrap items-end gap-3">
                  <div className="flex-1 min-w-[220px]">
                    <TextField
                      label={lang === 'ar' ? 'تغيير كلمة مرور حسابك (Supabase Auth)' : 'Change Your Account Password'}
                      type="password"
                      dir="ltr"
                      value={newPassword}
                      onChange={setNewPassword}
                      placeholder="New password (min 6 chars)..."
                    />
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      if (newPassword.trim().length < 6) {
                        setSettingsMsg(
                          lang === 'ar'
                            ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.'
                            : 'Password must be at least 6 characters.'
                        );
                        return;
                      }
                      const res = await changePassword(newPassword);
                      if (res.ok) {
                        setNewPassword('');
                        setSettingsMsg(
                          lang === 'ar'
                            ? 'تم تحديث كلمة مرور حسابك في Supabase بنجاح.'
                            : 'Password updated in Supabase.'
                        );
                      } else {
                        setSettingsMsg(res.error || 'Failed to update password.');
                      }
                    }}
                    className="px-5 h-10 rounded-full avenore-card-gradient text-white text-xs font-semibold cursor-pointer"
                  >
                    {lang === 'ar' ? 'حفظ كلمة المرور' : 'Update Password'}
                  </button>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-[#430DFF]/10">
                  <button
                    type="button"
                    onClick={handleExport}
                    className="inline-flex items-center gap-2 px-5 h-10 rounded-full border border-[#430DFF]/25 text-[#430DFF] text-xs font-semibold hover:bg-[#430DFF]/8 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'تصدير نسخة JSON' : 'Export JSON Backup'}</span>
                  </button>

                  <input
                    ref={importRef}
                    type="file"
                    accept="application/json"
                    onChange={handleImport}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => importRef.current?.click()}
                    className="inline-flex items-center gap-2 px-5 h-10 rounded-full border border-[#430DFF]/25 text-[#430DFF] text-xs font-semibold hover:bg-[#430DFF]/8 cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'استيراد JSON' : 'Import JSON'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={async () => {
                      if (
                        window.confirm(
                          lang === 'ar'
                            ? 'هل أنت متأكد من إعادة جميع المحتويات والإعدادات للوضع الافتراضي في قاعدة البيانات؟'
                            : 'Reset all site content in Supabase back to defaults?'
                        )
                      ) {
                        const res = await resetContent();
                        setSettingsMsg(
                          res.ok
                            ? lang === 'ar'
                              ? 'تمت إعادة الضبط الافتراضي في Supabase.'
                              : 'Reset to factory defaults.'
                            : res.error || 'Reset failed.'
                        );
                      }
                    }}
                    className="inline-flex items-center gap-2 px-5 h-10 rounded-full border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'إعادة ضبط المصنع' : 'Reset to Defaults'}</span>
                  </button>
                </div>

                {settingsMsg && (
                  <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-xl">
                    {settingsMsg}
                  </p>
                )}
              </SectionCard>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
