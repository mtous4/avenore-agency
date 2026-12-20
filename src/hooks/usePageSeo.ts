import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import type { Lang } from '../data/avenoreData';

interface SeoProps {
  lang: Lang;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

const CANONICAL_BASE = 'https://avenoreagency.com';

export function usePageSeo({ lang, titleEn, titleAr, descEn, descAr }: SeoProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname.replace(/^\/ar(?=\/|$)/, '') || '/';
    const enUrl = `${CANONICAL_BASE}${cleanPath === '/' ? '' : cleanPath}`;
    const arUrl = `${CANONICAL_BASE}/ar${cleanPath === '/' ? '' : cleanPath}`;
    const canonicalUrl = lang === 'ar' ? arUrl : enUrl;

    document.title = lang === 'ar' ? titleAr : titleEn;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', lang === 'ar' ? descAr : descEn);

    const setLink = (rel: string, href: string, hreflang?: string) => {
      const selector = hreflang
        ? `link[rel="${rel}"][hreflang="${hreflang}"]`
        : `link[rel="${rel}"]:not([hreflang])`;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        if (hreflang) el.setAttribute('hreflang', hreflang);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    setLink('canonical', canonicalUrl);
    setLink('alternate', enUrl, 'en');
    setLink('alternate', arUrl, 'ar');
    setLink('alternate', enUrl, 'x-default');

    let schemaScript = document.getElementById('avenore-schema');
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'avenore-schema';
      schemaScript.setAttribute('type', 'application/ld+json');
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Avenore Agency',
      url: CANONICAL_BASE,
      email: 'Avenore00@gmail.com',
      slogan: 'Smooth Like Water',
      areaServed: ['Jordan', 'Saudi Arabia', 'United Arab Emirates', 'Egypt'],
      inLanguage: lang === 'ar' ? 'ar' : 'en',
      description: lang === 'ar' ? descAr : descEn,
    });
  }, [lang, pathname, titleEn, titleAr, descEn, descAr]);
}
