import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from 'lucide-react';
import type { Lang } from '../../data/avenoreData';
import type {
  ArticleItem,
  ManagedCaseStudy,
  ManagedClient,
  ManagedService,
  SiteContent,
} from '../../data/defaultContent';
import { useSiteContent } from '../../context/SiteContentContext';
import {
  BilingualField,
  ImageUploadField,
  SectionCard,
  TextAreaField,
  TextField,
} from './AdminFields';

interface EditorProps {
  lang: Lang;
  content: SiteContent;
  updateContent: (updater: (prev: SiteContent) => SiteContent) => void;
}

function makeSlug(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .slice(0, 60) || `item-${Date.now()}`
  );
}

export const ArticlesEditor: React.FC<EditorProps> = ({ lang, content, updateContent }) => {
  const { saveArticle, removeArticle: deleteArticleRemote } = useSiteContent();
  const [selectedId, setSelectedId] = useState<string | null>(content.articles[0]?.id || null);
  const [draft, setDraft] = useState<ArticleItem | null>(content.articles[0] || null);
  const [articleMsg, setArticleMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!selectedId && content.articles.length > 0) {
      setSelectedId(content.articles[0].id);
      setDraft(content.articles[0]);
    }
  }, [content.articles, selectedId]);

  const selectArticle = (art: ArticleItem) => {
    setSelectedId(art.id);
    setDraft(art);
    setArticleMsg(null);
  };

  const createArticle = async () => {
    const id = `art-${Date.now()}`;
    const newItem: ArticleItem = {
      id,
      slug: `article-${Date.now().toString().slice(-5)}`,
      status: 'draft',
      category: { en: 'Marketing', ar: 'تسويق' },
      date: new Date().toISOString().slice(0, 10),
      readTime: { en: '3 min read', ar: '3 دقائق قراءة' },
      title: { en: 'New Article Title', ar: 'عنوان المقال الجديد' },
      excerpt: { en: '', ar: '' },
      content: { en: [''], ar: [''] },
      coverImage: '',
      relatedServiceSlug: '',
      relatedCaseId: '',
    };
    setBusy(true);
    setArticleMsg(null);
    const res = await saveArticle(newItem);
    setBusy(false);
    if (res.ok) {
      setSelectedId(id);
      setDraft(newItem);
      setArticleMsg(lang === 'ar' ? 'تم إنشاء المسودة في Supabase.' : 'Draft created in Supabase.');
    } else {
      setArticleMsg(res.error || 'Failed to create article.');
    }
  };

  const patchDraft = (patch: Partial<ArticleItem>) => {
    setDraft((prev) => (prev ? { ...prev, ...patch } : prev));
    setArticleMsg(null);
  };

  const handleSaveDraft = async () => {
    if (!draft) return;
    setBusy(true);
    setArticleMsg(null);
    const res = await saveArticle(draft);
    setBusy(false);
    setArticleMsg(
      res.ok
        ? lang === 'ar'
          ? 'تم حفظ المقال في قاعدة البيانات بنجاح!'
          : 'Article saved to Supabase!'
        : res.error || 'Save failed'
    );
  };

  const removeArticle = async (id: string) => {
    if (
      !window.confirm(
        lang === 'ar' ? 'هل أنت متأكد من حذف هذا المقال نهائياً؟' : 'Permanently delete this article?'
      )
    ) {
      return;
    }
    setBusy(true);
    const res = await deleteArticleRemote(id);
    setBusy(false);
    if (res.ok) {
      const remaining = content.articles.filter((a) => a.id !== id);
      setSelectedId(remaining[0]?.id || null);
      setDraft(remaining[0] || null);
      setArticleMsg(lang === 'ar' ? 'تم حذف المقال.' : 'Article deleted.');
    } else {
      setArticleMsg(res.error || 'Delete failed.');
    }
  };

  const selected = draft;

  return (
    <div className="space-y-6">
      <SectionCard
        title={lang === 'ar' ? 'إعدادات قسم مقالاتنا' : 'Our Articles Section Settings'}
        subtitle={
          lang === 'ar'
            ? 'تحكم في عنوان القسم والنص الظاهر عندما لا توجد مقالات منشورة.'
            : 'Control the section title and empty state copy.'
        }
      >
        <BilingualField
          label={lang === 'ar' ? 'العنوان الرئيسي' : 'Section Title'}
          value={content.articlesSection.title}
          onChange={(title) =>
            updateContent((prev) => ({
              ...prev,
              articlesSection: { ...prev.articlesSection, title },
            }))
          }
        />
        <BilingualField
          label={lang === 'ar' ? 'رسالة القسم الفارغ' : 'Empty State Message'}
          value={content.articlesSection.emptyTitle}
          onChange={(emptyTitle) =>
            updateContent((prev) => ({
              ...prev,
              articlesSection: { ...prev.articlesSection, emptyTitle },
            }))
          }
        />
        <BilingualField
          label={lang === 'ar' ? 'الوصف الفرعي عند الفراغ' : 'Empty State Description'}
          value={content.articlesSection.emptyDesc}
          onChange={(emptyDesc) =>
            updateContent((prev) => ({
              ...prev,
              articlesSection: { ...prev.articlesSection, emptyDesc },
            }))
          }
        />
      </SectionCard>

      <SectionCard
        title={lang === 'ar' ? `المقالات (${content.articles.length})` : `Articles (${content.articles.length})`}
        subtitle={
          lang === 'ar'
            ? 'القسم يبدأ فارغاً كما طلبت — أضف أي مقال هنا ليظهر فوراً في قسم مقالاتنا.'
            : 'Starts empty as requested — add articles here to publish them immediately.'
        }
        action={
          <button
            type="button"
            disabled={busy}
            onClick={createArticle}
            className="inline-flex items-center gap-1.5 px-4 h-10 rounded-full avenore-card-gradient text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
          >
            <Plus className="w-4 h-4" />
            <span>{lang === 'ar' ? 'مقال جديد' : 'New Article'}</span>
          </button>
        }
      >
        {articleMsg && (
          <div className="rounded-xl bg-[#F7F4FF] border border-[#430DFF]/20 px-4 py-2.5 text-xs font-semibold text-[#430DFF]">
            {articleMsg}
          </div>
        )}
        {content.articles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#430DFF]/25 bg-[#F7F4FF]/60 p-10 text-center space-y-2">
            <p className="font-bold text-[#140836]">
              {lang === 'ar' ? 'لا توجد مقالات بعد' : 'No articles yet'}
            </p>
            <p className="text-xs text-[#140836]/60">
              {lang === 'ar'
                ? 'اضغط على "مقال جديد" لإضافة أول مقال في قسم مقالاتنا.'
                : 'Click "New Article" to publish your first article.'}
            </p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-5">
            <div className="lg:col-span-4 space-y-2">
              {content.articles.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => selectArticle(art)}
                  className={`w-full text-start p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    art.id === selectedId
                      ? 'bg-[#430DFF] text-white border-[#430DFF]'
                      : 'bg-[#FBFAFF] text-[#140836] border-[#430DFF]/12 hover:border-[#430DFF]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                    <span
                      className={`px-2 py-0.5 rounded-full font-semibold ${
                        art.status === 'published'
                          ? art.id === selectedId
                            ? 'bg-[#00F6FF] text-[#140542]'
                            : 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {art.status === 'published'
                        ? lang === 'ar'
                          ? 'منشور'
                          : 'Published'
                        : lang === 'ar'
                          ? 'مسودة'
                          : 'Draft'}
                    </span>
                    <span className="opacity-70">{art.date}</span>
                  </div>
                  <div className="font-semibold text-sm truncate">
                    {art.title[lang] || art.title.en || art.title.ar}
                  </div>
                </button>
              ))}
            </div>

            {selected && (
              <div className="lg:col-span-8 space-y-4 rounded-2xl border border-[#430DFF]/12 p-5 bg-[#FBFAFF]/50">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <select
                    value={selected.status}
                    onChange={(e) =>
                      patchDraft({ status: e.target.value as 'published' | 'draft' })
                    }
                    className="h-9 px-3 rounded-full border border-[#430DFF]/20 bg-white text-xs font-semibold text-[#140836]"
                  >
                    <option value="published">{lang === 'ar' ? 'منشور (ظاهر بالموقع)' : 'Published'}</option>
                    <option value="draft">{lang === 'ar' ? 'مسودة (مخفي)' : 'Draft (Hidden)'}</option>
                  </select>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleSaveDraft}
                      className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full avenore-card-gradient text-white text-xs font-semibold hover:brightness-110 cursor-pointer disabled:opacity-60"
                    >
                      <Save className="w-3.5 h-3.5 text-[#00F6FF]" />
                      <span>{busy ? (lang === 'ar' ? 'جاري الحفظ...' : 'Saving...') : (lang === 'ar' ? 'حفظ المقال' : 'Save Article')}</span>
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => removeArticle(selected.id)}
                      className="inline-flex items-center gap-1.5 px-3 h-9 rounded-full border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50 cursor-pointer disabled:opacity-60"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'حذف' : 'Delete'}</span>
                    </button>
                  </div>
                </div>

                <BilingualField
                  label={lang === 'ar' ? 'عنوان المقال' : 'Article Title'}
                  value={selected.title}
                  onChange={(title) =>
                    patchDraft({
                      title,
                      slug: selected.slug.startsWith('article-') ? makeSlug(title.en) : selected.slug,
                    })
                  }
                />

                <div className="grid sm:grid-cols-2 gap-3">
                  <TextField
                    label={lang === 'ar' ? 'الرابط (Slug)' : 'URL Slug'}
                    dir="ltr"
                    value={selected.slug}
                    onChange={(slug) => patchDraft({ slug: makeSlug(slug) })}
                  />
                  <TextField
                    label={lang === 'ar' ? 'التاريخ' : 'Publish Date'}
                    type="date"
                    dir="ltr"
                    value={selected.date}
                    onChange={(date) => patchDraft({ date })}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <BilingualField
                    label={lang === 'ar' ? 'التصنيف' : 'Category'}
                    value={selected.category}
                    onChange={(category) => patchDraft({ category })}
                  />
                  <BilingualField
                    label={lang === 'ar' ? 'مدة القراءة' : 'Read Time'}
                    value={selected.readTime}
                    onChange={(readTime) => patchDraft({ readTime })}
                  />
                </div>

                <ImageUploadField
                  label={lang === 'ar' ? 'صورة غلاف المقال' : 'Article Cover Image'}
                  value={selected.coverImage || ''}
                  onChange={(coverImage) => patchDraft({ coverImage })}
                  folder="articles"
                  lang={lang}
                />

                <BilingualField
                  label={lang === 'ar' ? 'ملخص قصير (Excerpt)' : 'Short Excerpt'}
                  value={selected.excerpt}
                  onChange={(excerpt) => patchDraft({ excerpt })}
                  multiline
                  rows={2}
                />

                <div className="grid md:grid-cols-2 gap-3">
                  <TextAreaField
                    label="Content (EN — separate paragraphs by blank line)"
                    dir="ltr"
                    rows={6}
                    value={selected.content.en.join('\n\n')}
                    onChange={(val) =>
                      patchDraft({
                        content: {
                          ...selected.content,
                          en: val.split(/\n{2,}/),
                        },
                      })
                    }
                  />
                  <TextAreaField
                    label="المحتوى (عربي — افصل الفقرات بسطر فارغ)"
                    dir="rtl"
                    rows={6}
                    value={selected.content.ar.join('\n\n')}
                    onChange={(val) =>
                      patchDraft({
                        content: {
                          ...selected.content,
                          ar: val.split(/\n{2,}/),
                        },
                      })
                    }
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#140836]/75">
                      {lang === 'ar' ? 'ربط بخدمة (اختياري)' : 'Link Related Service (optional)'}
                    </span>
                    <select
                      value={selected.relatedServiceSlug || ''}
                      onChange={(e) => patchDraft({ relatedServiceSlug: e.target.value })}
                      className="w-full h-10 px-3 rounded-xl border border-[#430DFF]/15 bg-white text-sm"
                    >
                      <option value="">{lang === 'ar' ? 'بدون' : 'None'}</option>
                      {content.services.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.num} — {s.title[lang]}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#140836]/75">
                      {lang === 'ar' ? 'ربط بدراسة حالة (اختياري)' : 'Link Related Case Study (optional)'}
                    </span>
                    <select
                      value={selected.relatedCaseId || ''}
                      onChange={(e) => patchDraft({ relatedCaseId: e.target.value })}
                      className="w-full h-10 px-3 rounded-xl border border-[#430DFF]/15 bg-white text-sm"
                    >
                      <option value="">{lang === 'ar' ? 'بدون' : 'None'}</option>
                      {content.workCases.map((w) => (
                        <option key={w.id} value={w.id}>
                          {w.client}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
            )}
          </div>
        )}
      </SectionCard>
    </div>
  );
};

export const ServicesEditor: React.FC<EditorProps> = ({ lang, content, updateContent }) => {
  const [selectedSlug, setSelectedSlug] = useState<string>(content.services[0]?.slug || '');
  const selectedIdx = content.services.findIndex((s) => s.slug === selectedSlug);
  const selected = selectedIdx >= 0 ? content.services[selectedIdx] : content.services[0];

  const addService = () => {
    const nextNum = String(content.services.length + 1).padStart(2, '0');
    const slug = `service-${Date.now().toString().slice(-5)}`;
    const newItem: ManagedService = {
      num: nextNum,
      slug,
      category: 'strategy',
      title: { en: 'New Service', ar: 'خدمة جديدة' },
      desc: { en: 'Service short description.', ar: 'وصف مختصر للخدمة.' },
      overview: { en: 'Full overview of the service.', ar: 'نبذة تفصيلية عن الخدمة.' },
      tag: { en: 'Service', ar: 'خدمة' },
      deliverables: { en: ['Deliverable 1'], ar: ['مخرج 1'] },
      image: '',
    };
    updateContent((prev) => ({ ...prev, services: [...prev.services, newItem] }));
    setSelectedSlug(slug);
  };

  const patchService = (patch: Partial<ManagedService>) => {
    if (!selected) return;
    updateContent((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.slug === selected.slug ? { ...s, ...patch } : s)),
    }));
  };

  const moveService = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= content.services.length) return;
    updateContent((prev) => {
      const arr = [...prev.services];
      [arr[idx], arr[target]] = [arr[target], arr[idx]];
      return {
        ...prev,
        services: arr.map((item, i) => ({ ...item, num: String(i + 1).padStart(2, '0') })),
      };
    });
  };

  const deleteService = (slug: string) => {
    updateContent((prev) => {
      const remaining = prev.services
        .filter((s) => s.slug !== slug)
        .map((item, i) => ({ ...item, num: String(i + 1).padStart(2, '0') }));
      if (selectedSlug === slug) setSelectedSlug(remaining[0]?.slug || '');
      return { ...prev, services: remaining };
    });
  };

  return (
    <SectionCard
      title={lang === 'ar' ? `الخدمات (${content.services.length})` : `Services (${content.services.length})`}
      action={
        <button
          type="button"
          onClick={addService}
          className="inline-flex items-center gap-1.5 px-4 h-10 rounded-full avenore-card-gradient text-white text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{lang === 'ar' ? 'إضافة خدمة' : 'Add Service'}</span>
        </button>
      }
    >
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-4 space-y-2 max-h-[600px] overflow-y-auto">
          {content.services.map((svc, idx) => (
            <div key={svc.slug} className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setSelectedSlug(svc.slug)}
                className={`flex-1 text-start px-3.5 py-2.5 rounded-xl border text-sm transition-all cursor-pointer truncate ${
                  selected?.slug === svc.slug
                    ? 'bg-[#430DFF] text-white border-[#430DFF] font-semibold'
                    : 'bg-[#FBFAFF] text-[#140836] border-[#430DFF]/12'
                }`}
              >
                <span className="font-mono-label text-[11px] opacity-80 me-2">{svc.num}</span>
                {svc.title[lang]}
              </button>
              <div className="flex flex-col">
                <button
                  type="button"
                  onClick={() => moveService(idx, -1)}
                  className="p-0.5 text-[#140836]/50 hover:text-[#430DFF] cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveService(idx, 1)}
                  className="p-0.5 text-[#140836]/50 hover:text-[#430DFF] cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div className="lg:col-span-8 space-y-4 rounded-2xl border border-[#430DFF]/12 p-5 bg-[#FBFAFF]/50">
            <div className="flex items-center justify-between gap-2">
              <select
                value={selected.category}
                onChange={(e) =>
                  patchService({
                    category: e.target.value as ManagedService['category'],
                  })
                }
                className="h-9 px-3 rounded-full border border-[#430DFF]/20 bg-white text-xs font-semibold"
              >
                <option value="strategy">Strategy & Brand</option>
                <option value="ads">Google & Meta Ads</option>
                <option value="content">Content & Studio</option>
                <option value="tech">Web & AI Systems</option>
              </select>
              <button
                type="button"
                onClick={() => deleteService(selected.slug)}
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-full border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'حذف' : 'Delete'}</span>
              </button>
            </div>

            <BilingualField
              label={lang === 'ar' ? 'اسم الخدمة' : 'Service Title'}
              value={selected.title}
              onChange={(title) => patchService({ title })}
            />
            <BilingualField
              label={lang === 'ar' ? 'الوسم المختصر' : 'Tag Label'}
              value={selected.tag}
              onChange={(tag) => patchService({ tag })}
            />
            <BilingualField
              label={lang === 'ar' ? 'الوصف القصير' : 'Short Description'}
              value={selected.desc}
              onChange={(desc) => patchService({ desc })}
              multiline
              rows={2}
            />
            <BilingualField
              label={lang === 'ar' ? 'النبذة التفصيلية' : 'Detailed Overview'}
              value={selected.overview}
              onChange={(overview) => patchService({ overview })}
              multiline
              rows={3}
            />
            <ImageUploadField
              label={lang === 'ar' ? 'صورة الخدمة (اختياري)' : 'Service Image (optional)'}
              value={selected.image || ''}
              onChange={(image) => patchService({ image })}
              lang={lang}
            />
            <div className="grid md:grid-cols-2 gap-3">
              <TextAreaField
                label="Deliverables (EN — one per line)"
                dir="ltr"
                rows={4}
                value={selected.deliverables.en.join('\n')}
                onChange={(val) =>
                  patchService({
                    deliverables: { ...selected.deliverables, en: val.split('\n').filter(Boolean) },
                  })
                }
              />
              <TextAreaField
                label="المخرجات (عربي — سطر لكل بند)"
                dir="rtl"
                rows={4}
                value={selected.deliverables.ar.join('\n')}
                onChange={(val) =>
                  patchService({
                    deliverables: { ...selected.deliverables, ar: val.split('\n').filter(Boolean) },
                  })
                }
              />
            </div>
          </div>
        )}
      </div>
    </SectionCard>
  );
};

export const WorkEditor: React.FC<EditorProps> = ({ lang, content, updateContent }) => {
  const [selectedId, setSelectedId] = useState<string>(content.workCases[0]?.id || '');
  const selected = content.workCases.find((w) => w.id === selectedId) || content.workCases[0];

  const addCase = () => {
    const id = `case-${Date.now()}`;
    const newCase: ManagedCaseStudy = {
      id,
      client: 'NEW CLIENT',
      sector: 'fnb',
      category: { en: 'Marketing Campaign', ar: 'حملة تسويقية' },
      title: { en: 'New Case Study', ar: 'دراسة حالة جديدة' },
      summary: { en: '', ar: '' },
      challenge: { en: '', ar: '' },
      goal: { en: '', ar: '' },
      platforms: ['Meta Ads'],
      period: { en: '60 Days', ar: '60 يوماً' },
      methodology: { en: '', ar: '' },
      metric: '+100%',
      metricLabel: { en: 'Growth Metric', ar: 'مؤشر النمو' },
      tags: { en: ['Strategy'], ar: ['استراتيجية'] },
      relatedServiceSlug: content.services[0]?.slug || '',
      coverImage: '',
    };
    updateContent((prev) => ({ ...prev, workCases: [newCase, ...prev.workCases] }));
    setSelectedId(id);
  };

  const patchCase = (patch: Partial<ManagedCaseStudy>) => {
    if (!selected) return;
    updateContent((prev) => ({
      ...prev,
      workCases: prev.workCases.map((w) => (w.id === selected.id ? { ...w, ...patch } : w)),
    }));
  };

  const deleteCase = (id: string) => {
    updateContent((prev) => {
      const remaining = prev.workCases.filter((w) => w.id !== id);
      if (selectedId === id) setSelectedId(remaining[0]?.id || '');
      return { ...prev, workCases: remaining };
    });
  };

  return (
    <SectionCard
      title={lang === 'ar' ? `أعمالنا ودراسات الحالة (${content.workCases.length})` : `Case Studies (${content.workCases.length})`}
      action={
        <button
          type="button"
          onClick={addCase}
          className="inline-flex items-center gap-1.5 px-4 h-10 rounded-full avenore-card-gradient text-white text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{lang === 'ar' ? 'إضافة مشروع' : 'Add Case Study'}</span>
        </button>
      }
    >
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-4 space-y-2">
          {content.workCases.map((cs) => (
            <button
              key={cs.id}
              type="button"
              onClick={() => setSelectedId(cs.id)}
              className={`w-full text-start p-3.5 rounded-xl border transition-all cursor-pointer ${
                selected?.id === cs.id
                  ? 'bg-[#430DFF] text-white border-[#430DFF]'
                  : 'bg-[#FBFAFF] text-[#140836] border-[#430DFF]/12'
              }`}
            >
              <div className="font-mono-label text-[11px] opacity-80">{cs.client}</div>
              <div className="text-sm font-semibold truncate mt-0.5">{cs.title[lang]}</div>
            </button>
          ))}
        </div>

        {selected && (
          <div className="lg:col-span-8 space-y-4 rounded-2xl border border-[#430DFF]/12 p-5 bg-[#FBFAFF]/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <select
                value={selected.sector}
                onChange={(e) => patchCase({ sector: e.target.value as ManagedCaseStudy['sector'] })}
                className="h-9 px-3 rounded-full border border-[#430DFF]/20 bg-white text-xs font-semibold"
              >
                <option value="fnb">F&B & Dining</option>
                <option value="tech">Tech & AI</option>
                <option value="health">Healthcare</option>
                <option value="retail">Retail & Lifestyle</option>
              </select>
              <button
                type="button"
                onClick={() => deleteCase(selected.id)}
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-full border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'حذف' : 'Delete'}</span>
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <TextField
                label={lang === 'ar' ? 'اسم العميل' : 'Client Name'}
                value={selected.client}
                onChange={(client) => patchCase({ client })}
              />
              <TextField
                label={lang === 'ar' ? 'النتيجة الرقمية (مثال: 3.4x)' : 'Metric Value'}
                dir="ltr"
                value={selected.metric}
                onChange={(metric) => patchCase({ metric })}
              />
            </div>

            <ImageUploadField
              label={lang === 'ar' ? 'صورة المشروع (اختياري)' : 'Project Cover Image (optional)'}
              value={selected.coverImage || ''}
              onChange={(coverImage) => patchCase({ coverImage })}
              lang={lang}
            />

            <BilingualField
              label={lang === 'ar' ? 'عنوان المشروع' : 'Case Study Title'}
              value={selected.title}
              onChange={(title) => patchCase({ title })}
            />
            <BilingualField
              label={lang === 'ar' ? 'وصف المؤشر الرقمي' : 'Metric Label'}
              value={selected.metricLabel}
              onChange={(metricLabel) => patchCase({ metricLabel })}
            />
            <BilingualField
              label={lang === 'ar' ? 'فئة المشروع' : 'Category'}
              value={selected.category}
              onChange={(category) => patchCase({ category })}
            />
            <BilingualField
              label={lang === 'ar' ? 'ملخص المشروع' : 'Summary'}
              value={selected.summary}
              onChange={(summary) => patchCase({ summary })}
              multiline
              rows={2}
            />
            <BilingualField
              label={lang === 'ar' ? 'التحدي' : 'Challenge'}
              value={selected.challenge}
              onChange={(challenge) => patchCase({ challenge })}
              multiline
              rows={2}
            />
            <BilingualField
              label={lang === 'ar' ? 'الهدف الاستراتيجي' : 'Strategic Goal'}
              value={selected.goal}
              onChange={(goal) => patchCase({ goal })}
              multiline
              rows={2}
            />
            <BilingualField
              label={lang === 'ar' ? 'آلية الاحتساب' : 'Measurement Methodology'}
              value={selected.methodology}
              onChange={(methodology) => patchCase({ methodology })}
              multiline
              rows={2}
            />
            <BilingualField
              label={lang === 'ar' ? 'فترة الحملة' : 'Campaign Duration'}
              value={selected.period}
              onChange={(period) => patchCase({ period })}
            />
            <TextField
              label={lang === 'ar' ? 'المنصات (افصل بفاصلة)' : 'Platforms (comma separated)'}
              dir="ltr"
              value={selected.platforms.join(', ')}
              onChange={(val) =>
                patchCase({
                  platforms: val
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
          </div>
        )}
      </div>
    </SectionCard>
  );
};

export const ClientsEditor: React.FC<EditorProps> = ({ lang, content, updateContent }) => {
  const addClient = () => {
    const newClient: ManagedClient = {
      name: 'NEW BRAND',
      sub: 'علامة جديدة',
      category: 'Retail',
      sector: 'retail',
      logoImage: '',
    };
    updateContent((prev) => ({ ...prev, clients: [...prev.clients, newClient] }));
  };

  const patchClient = (idx: number, patch: Partial<ManagedClient>) => {
    updateContent((prev) => ({
      ...prev,
      clients: prev.clients.map((c, i) => (i === idx ? { ...c, ...patch } : c)),
    }));
  };

  const removeClient = (idx: number) => {
    updateContent((prev) => ({
      ...prev,
      clients: prev.clients.filter((_, i) => i !== idx),
    }));
  };

  return (
    <SectionCard
      title={lang === 'ar' ? `العملاء والشركاء (${content.clients.length})` : `Clients (${content.clients.length})`}
      action={
        <button
          type="button"
          onClick={addClient}
          className="inline-flex items-center gap-1.5 px-4 h-10 rounded-full avenore-card-gradient text-white text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{lang === 'ar' ? 'إضافة عميل' : 'Add Client'}</span>
        </button>
      }
    >
      <div className="grid md:grid-cols-2 gap-4">
        {content.clients.map((client, idx) => (
          <div
            key={`${client.name}-${idx}`}
            className="rounded-2xl border border-[#430DFF]/12 bg-[#FBFAFF] p-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-label text-xs font-bold text-[#430DFF]">#{idx + 1}</span>
              <button
                type="button"
                onClick={() => removeClient(idx)}
                className="text-red-500 hover:text-red-700 cursor-pointer"
                title={lang === 'ar' ? 'حذف' : 'Remove'}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <TextField
                label={lang === 'ar' ? 'الاسم بالإنجليزية' : 'Name (EN)'}
                dir="ltr"
                value={client.name}
                onChange={(name) => patchClient(idx, { name })}
              />
              <TextField
                label={lang === 'ar' ? 'الاسم الفرعي / العربي' : 'Subtitle / Arabic'}
                value={client.sub}
                onChange={(sub) => patchClient(idx, { sub })}
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <TextField
                label={lang === 'ar' ? 'التصنيف' : 'Category'}
                value={client.category}
                onChange={(category) => patchClient(idx, { category })}
              />
              <label className="block space-y-1.5">
                <span className="block text-xs font-semibold text-[#140836]/75">
                  {lang === 'ar' ? 'القطاع' : 'Sector'}
                </span>
                <select
                  value={client.sector}
                  onChange={(e) => patchClient(idx, { sector: e.target.value as ManagedClient['sector'] })}
                  className="w-full h-10 px-3 rounded-xl border border-[#430DFF]/15 bg-white text-sm"
                >
                  <option value="fnb">F&B</option>
                  <option value="health">Healthcare</option>
                  <option value="tech">Tech</option>
                  <option value="retail">Retail</option>
                </select>
              </label>
            </div>
            <ImageUploadField
              label={lang === 'ar' ? 'شعار العميل (اختياري)' : 'Client Logo (optional)'}
              value={client.logoImage || ''}
              onChange={(logoImage) => patchClient(idx, { logoImage })}
              lang={lang}
              maxWidth={500}
            />
          </div>
        ))}
      </div>
    </SectionCard>
  );
};
