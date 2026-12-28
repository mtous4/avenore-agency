import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  DEFAULT_SITE_CONTENT,
  type ArticleItem,
  type SiteContent,
} from '../data/defaultContent';
import { supabase } from '../lib/supabase';

interface ArticleRow {
  id: string;
  slug: string;
  status: 'published' | 'draft';
  category: { en: string; ar: string };
  publish_date: string;
  read_time: { en: string; ar: string };
  title: { en: string; ar: string };
  excerpt: { en: string; ar: string };
  content: { en: string[]; ar: string[] };
  cover_image: string;
  related_service_slug: string;
  related_case_id: string;
}

function rowToArticle(row: ArticleRow): ArticleItem {
  return {
    id: row.id,
    slug: row.slug,
    status: row.status,
    category: row.category || { en: '', ar: '' },
    date: row.publish_date || new Date().toISOString().slice(0, 10),
    readTime: row.read_time || { en: '3 min read', ar: '3 دقائق قراءة' },
    title: row.title || { en: '', ar: '' },
    excerpt: row.excerpt || { en: '', ar: '' },
    content: row.content || { en: [], ar: [] },
    coverImage: row.cover_image || '',
    relatedServiceSlug: row.related_service_slug || '',
    relatedCaseId: row.related_case_id || '',
  };
}

function articleToRow(art: ArticleItem): Omit<ArticleRow, never> {
  return {
    id: art.id,
    slug: art.slug,
    status: art.status,
    category: art.category,
    publish_date: art.date,
    read_time: art.readTime,
    title: art.title,
    excerpt: art.excerpt,
    content: art.content,
    cover_image: art.coverImage || '',
    related_service_slug: art.relatedServiceSlug || '',
    related_case_id: art.relatedCaseId || '',
  };
}

function deepMergeDefaults(saved: Partial<SiteContent>, articles: ArticleItem[]): SiteContent {
  return {
    ...DEFAULT_SITE_CONTENT,
    ...saved,
    branding: { ...DEFAULT_SITE_CONTENT.branding, ...(saved.branding || {}) },
    hero: { ...DEFAULT_SITE_CONTENT.hero, ...(saved.hero || {}) },
    about: { ...DEFAULT_SITE_CONTENT.about, ...(saved.about || {}) },
    ecosystem: { ...DEFAULT_SITE_CONTENT.ecosystem, ...(saved.ecosystem || {}) },
    digitalSection: { ...DEFAULT_SITE_CONTENT.digitalSection, ...(saved.digitalSection || {}) },
    studioSection: { ...DEFAULT_SITE_CONTENT.studioSection, ...(saved.studioSection || {}) },
    processSection: { ...DEFAULT_SITE_CONTENT.processSection, ...(saved.processSection || {}) },
    regionsSection: { ...DEFAULT_SITE_CONTENT.regionsSection, ...(saved.regionsSection || {}) },
    articlesSection: { ...DEFAULT_SITE_CONTENT.articlesSection, ...(saved.articlesSection || {}) },
    ctaBanner: { ...DEFAULT_SITE_CONTENT.ctaBanner, ...(saved.ctaBanner || {}) },
    contact: { ...DEFAULT_SITE_CONTENT.contact, ...(saved.contact || {}) },
    services: Array.isArray(saved.services) ? saved.services : DEFAULT_SITE_CONTENT.services,
    workCases: Array.isArray(saved.workCases) ? saved.workCases : DEFAULT_SITE_CONTENT.workCases,
    clients: Array.isArray(saved.clients) ? saved.clients : DEFAULT_SITE_CONTENT.clients,
    faqs: Array.isArray(saved.faqs) ? saved.faqs : DEFAULT_SITE_CONTENT.faqs,
    articles,
  };
}

function stripArticles(content: SiteContent): Omit<SiteContent, 'articles'> {
  const { articles: _articles, ...rest } = content;
  return rest;
}

interface SiteContentContextValue {
  content: SiteContent;
  loading: boolean;
  updateContent: (updater: (prev: SiteContent) => SiteContent) => void;
  saveArticle: (article: ArticleItem) => Promise<{ ok: boolean; error?: string }>;
  removeArticle: (id: string) => Promise<{ ok: boolean; error?: string }>;
  replaceContent: (next: SiteContent) => Promise<{ ok: boolean; error?: string }>;
  resetContent: () => Promise<{ ok: boolean; error?: string }>;
  refreshData: () => Promise<void>;
  saveError: string | null;
  saving: boolean;
  lastSavedAt: string | null;
  authLoading: boolean;
  userEmail: string | null;
  isAdminAuthenticated: boolean;
  notAdminEmail: string | null;
  loginAdmin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;
  changePassword: (nextPassword: string) => Promise<{ ok: boolean; error?: string }>;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export const SiteContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const [authLoading, setAuthLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [notAdminEmail, setNotAdminEmail] = useState<string | null>(null);

  const saveTimerRef = useRef<number | null>(null);
  const pendingContentRef = useRef<SiteContent | null>(null);

  const fetchSiteData = useCallback(async () => {
    try {
      const [{ data: contentRow, error: cErr }, { data: articleRows, error: aErr }] =
        await Promise.all([
          supabase.from('site_content').select('content').eq('id', 'default').maybeSingle(),
          supabase
            .from('articles')
            .select(
              'id, slug, status, category, publish_date, read_time, title, excerpt, content, cover_image, related_service_slug, related_case_id'
            )
            .order('publish_date', { ascending: false }),
        ]);

      if (cErr) {
        console.warn('Could not load site_content from Supabase:', cErr.message);
      }
      if (aErr) {
        console.warn('Could not load articles from Supabase:', aErr.message);
      }

      const savedPayload = (contentRow?.content as Partial<SiteContent>) || {};
      const loadedArticles = Array.isArray(articleRows)
        ? (articleRows as ArticleRow[]).map(rowToArticle)
        : [];

      setContent(deepMergeDefaults(savedPayload, loadedArticles));
    } catch (err) {
      console.warn('Supabase fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const verifyAdminSession = useCallback(async (uid: string | null, email: string | null) => {
    if (!uid) {
      setUserId(null);
      setUserEmail(null);
      setIsAdminAuthenticated(false);
      setNotAdminEmail(null);
      setAuthLoading(false);
      return;
    }

    setUserId(uid);
    setUserEmail(email);

    const { data, error } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', uid)
      .maybeSingle();

    if (!error && data?.user_id === uid) {
      setIsAdminAuthenticated(true);
      setNotAdminEmail(null);
    } else {
      setIsAdminAuthenticated(false);
      setNotAdminEmail(email || uid);
    }
    setAuthLoading(false);
  }, []);

  useEffect(() => {
    fetchSiteData();
  }, [fetchSiteData]);

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      const user = data.session?.user;
      verifyAdminSession(user?.id || null, user?.email || null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      const user = session?.user;
      verifyAdminSession(user?.id || null, user?.email || null);
      // Reload articles so admins immediately see drafts too (and logout hides drafts)
      fetchSiteData();
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [verifyAdminSession, fetchSiteData]);

  const flushSiteContent = useCallback(
    async (next: SiteContent): Promise<{ ok: boolean; error?: string }> => {
      setSaving(true);
      setSaveError(null);
      const { error } = await supabase.from('site_content').upsert(
        {
          id: 'default',
          content: stripArticles(next),
          updated_by: userId,
        },
        { onConflict: 'id' }
      );
      setSaving(false);

      if (error) {
        setSaveError(error.message);
        return { ok: false, error: error.message };
      }
      setLastSavedAt(new Date().toLocaleTimeString());
      return { ok: true };
    },
    [userId]
  );

  const updateContent = useCallback(
    (updater: (prev: SiteContent) => SiteContent) => {
      setContent((prev) => {
        const next = updater(prev);
        if (isAdminAuthenticated) {
          pendingContentRef.current = next;
          if (saveTimerRef.current) {
            window.clearTimeout(saveTimerRef.current);
          }
          saveTimerRef.current = window.setTimeout(() => {
            if (pendingContentRef.current) {
              flushSiteContent(pendingContentRef.current);
              pendingContentRef.current = null;
            }
          }, 600);
        }
        return next;
      });
    },
    [isAdminAuthenticated, flushSiteContent]
  );

  const saveArticle = useCallback(
    async (article: ArticleItem): Promise<{ ok: boolean; error?: string }> => {
      setSaving(true);
      setSaveError(null);
      const { error } = await supabase
        .from('articles')
        .upsert(articleToRow(article), { onConflict: 'id' });
      setSaving(false);

      if (error) {
        setSaveError(error.message);
        return { ok: false, error: error.message };
      }

      setContent((prev) => {
        const exists = prev.articles.some((a) => a.id === article.id);
        const articles = exists
          ? prev.articles.map((a) => (a.id === article.id ? article : a))
          : [article, ...prev.articles];
        return { ...prev, articles };
      });
      setLastSavedAt(new Date().toLocaleTimeString());
      return { ok: true };
    },
    []
  );

  const removeArticle = useCallback(
    async (id: string): Promise<{ ok: boolean; error?: string }> => {
      setSaving(true);
      setSaveError(null);
      const { error } = await supabase.from('articles').delete().eq('id', id);
      setSaving(false);

      if (error) {
        setSaveError(error.message);
        return { ok: false, error: error.message };
      }

      setContent((prev) => ({
        ...prev,
        articles: prev.articles.filter((a) => a.id !== id),
      }));
      setLastSavedAt(new Date().toLocaleTimeString());
      return { ok: true };
    },
    []
  );

  const replaceContent = useCallback(
    async (next: SiteContent): Promise<{ ok: boolean; error?: string }> => {
      const merged = deepMergeDefaults(next, next.articles || []);
      const res = await flushSiteContent(merged);
      if (!res.ok) return res;

      if (Array.isArray(next.articles) && next.articles.length > 0) {
        const rows = next.articles.map(articleToRow);
        const { error } = await supabase.from('articles').upsert(rows, { onConflict: 'id' });
        if (error) {
          setSaveError(error.message);
          return { ok: false, error: error.message };
        }
      }
      setContent(merged);
      return { ok: true };
    },
    [flushSiteContent]
  );

  const resetContent = useCallback(async (): Promise<{ ok: boolean; error?: string }> => {
    const res = await flushSiteContent(DEFAULT_SITE_CONTENT);
    if (!res.ok) return res;
    setContent((prev) => ({ ...DEFAULT_SITE_CONTENT, articles: prev.articles }));
    return { ok: true };
  }, [flushSiteContent]);

  const loginAdmin = async (
    email: string,
    password: string
  ): Promise<{ ok: boolean; error?: string }> => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    const uid = data.user?.id;
    if (!uid) {
      return { ok: false, error: 'Authentication failed.' };
    }

    const { data: adminRow } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', uid)
      .maybeSingle();

    if (!adminRow) {
      setNotAdminEmail(data.user?.email || email);
      setIsAdminAuthenticated(false);
      return {
        ok: false,
        error: 'This account is signed in, but is not yet listed in public.admin_users.',
      };
    }

    setIsAdminAuthenticated(true);
    setNotAdminEmail(null);
    return { ok: true };
  };

  const logoutAdmin = async () => {
    await supabase.auth.signOut();
    setIsAdminAuthenticated(false);
    setUserEmail(null);
    setUserId(null);
    setNotAdminEmail(null);
  };

  const changePassword = async (
    nextPassword: string
  ): Promise<{ ok: boolean; error?: string }> => {
    const { error } = await supabase.auth.updateUser({ password: nextPassword });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  };

  return (
    <SiteContentContext.Provider
      value={{
        content,
        loading,
        updateContent,
        saveArticle,
        removeArticle,
        replaceContent,
        resetContent,
        refreshData: fetchSiteData,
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
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
};

export function useSiteContent(): SiteContentContextValue {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used inside SiteContentProvider');
  }
  return ctx;
}
