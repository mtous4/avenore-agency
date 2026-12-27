import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { AboutClientsSection } from '../components/AboutClientsSection';
import { ServicesProcessSections } from '../components/ServicesProcessSections';
import { ArticlesPreviewSection } from '../components/ArticlesPreviewSection';
import { usePageSeo } from '../hooks/usePageSeo';
import type { Lang } from '../data/avenoreData';

interface HomePageProps {
  lang: Lang;
  onOpenBrief: (service?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ lang, onOpenBrief }) => {
  usePageSeo({
    lang,
    titleEn: 'AVENORE — Marketing With Purpose | Full-Service Marketing Agency',
    titleAr: 'أفينور (AVENORE) — تسويقٌ يصنع الأثر | وكالة تسويق متكاملة',
    descEn: 'Avenore is a full-service marketing agency across Jordan, Saudi Arabia, UAE, and Egypt connecting strategy, branding, paid ads, content, websites, and AI automation.',
    descAr: 'أفينور وكالة تسويق متكاملة في الأردن والسعودية والإمارات ومصر تجمع بين الاستراتيجية، الهوية، الإعلانات الممولة، المواقع، وأتمتة الذكاء الاصطناعي.',
  });

  return (
    <>
      <HeroSection lang={lang} onOpenBrief={() => onOpenBrief()} />
      <AboutClientsSection lang={lang} />
      <ServicesProcessSections lang={lang} onOpenBrief={onOpenBrief} />
      <ArticlesPreviewSection lang={lang} />
    </>
  );
};
