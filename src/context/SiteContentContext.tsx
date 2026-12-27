import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_SITE_CONTENT, type SiteContent } from '../data/defaultContent';

const STORAGE_KEY = 'avenore_site_content_v1';
const PASSCODE_KEY = 'avenore_admin_passcode_v1';
const SESSION_KEY = 'avenore_admin_session_v1';
const DEFAULT_PASSCODE = 'avenore2026';

interface SiteContentContextValue {
  content: SiteContent;
  updateContent: (updater: (prev: SiteContent) => SiteContent) => void;
  replaceContent: (next: SiteContent) => { ok: boolean; error?: string };
  resetContent: () => void;
  saveError: string | null;
  lastSavedAt: string | null;
  isAdminAuthenticated: boolean;
  loginAdmin: (passcode: string) => boolean;
  logoutAdmin: () => void;
  changePasscode: (nextPasscode: string) => void;
}

function deepMergeDefaults(saved: Partial<SiteContent>): SiteContent {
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
    articles: Array.isArray(saved.articles) ? saved.articles : DEFAULT_SITE_CONTENT.articles,
  };
}

function loadInitialContent(): SiteContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONTENT;
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    return deepMergeDefaults(parsed);
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export const SiteContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent>(loadInitialContent);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const persist = (next: SiteContent): { ok: boolean; error?: string } => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSaveError(null);
      setLastSavedAt(new Date().toLocaleTimeString());
      return { ok: true };
    } catch (err) {
      const msg =
        err instanceof Error && err.name === 'QuotaExceededError'
          ? 'Browser storage quota exceeded. Use smaller compressed images or external image URLs.'
          : 'Could not save changes to browser storage.';
      setSaveError(msg);
      return { ok: false, error: msg };
    }
  };

  useEffect(() => {
    // Sync across open browser tabs in real time
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setContent(deepMergeDefaults(JSON.parse(e.newValue)));
        } catch {
          // ignore invalid external payload
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const updateContent = (updater: (prev: SiteContent) => SiteContent) => {
    setContent((prev) => {
      const next = updater(prev);
      persist(next);
      return next;
    });
  };

  const replaceContent = (next: SiteContent) => {
    const merged = deepMergeDefaults(next);
    const result = persist(merged);
    if (result.ok) {
      setContent(merged);
    }
    return result;
  };

  const resetContent = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setSaveError(null);
    setContent(DEFAULT_SITE_CONTENT);
    setLastSavedAt(new Date().toLocaleTimeString());
  };

  const loginAdmin = (passcode: string): boolean => {
    const stored = (() => {
      try {
        return localStorage.getItem(PASSCODE_KEY) || DEFAULT_PASSCODE;
      } catch {
        return DEFAULT_PASSCODE;
      }
    })();
    if (passcode === stored) {
      setIsAdminAuthenticated(true);
      try {
        sessionStorage.setItem(SESSION_KEY, 'true');
      } catch {
        // ignore
      }
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const changePasscode = (nextPasscode: string) => {
    try {
      localStorage.setItem(PASSCODE_KEY, nextPasscode.trim() || DEFAULT_PASSCODE);
    } catch {
      // ignore
    }
  };

  return (
    <SiteContentContext.Provider
      value={{
        content,
        updateContent,
        replaceContent,
        resetContent,
        saveError,
        lastSavedAt,
        isAdminAuthenticated,
        loginAdmin,
        logoutAdmin,
        changePasscode,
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
