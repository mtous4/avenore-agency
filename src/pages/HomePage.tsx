import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { AboutClientsSection } from '../components/AboutClientsSection';
import { ServicesProcessSections } from '../components/ServicesProcessSections';
import type { Lang } from '../data/avenoreData';

interface HomePageProps {
  lang: Lang;
  onOpenBrief: (service?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ lang, onOpenBrief }) => (
  <>
    <HeroSection lang={lang} onOpenBrief={() => onOpenBrief()} />
    <AboutClientsSection lang={lang} />
    <ServicesProcessSections lang={lang} onOpenBrief={onOpenBrief} />
  </>
);
