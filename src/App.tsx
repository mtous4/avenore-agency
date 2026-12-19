import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutClientsSection } from './components/AboutClientsSection';
import { ServicesProcessSections } from './components/ServicesProcessSections';
import { BriefModal, FloatingChatButton } from './components/BriefModal';
import type { Lang } from './data/avenoreData';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [briefOpen, setBriefOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleOpenBrief = (service?: string) => {
    setSelectedService(service);
    setBriefOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#140836]">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        onOpenBrief={handleOpenBrief}
      />

      <main>
        <HeroSection lang={lang} onOpenBrief={() => handleOpenBrief()} />
        <AboutClientsSection lang={lang} />
        <ServicesProcessSections lang={lang} onOpenBrief={handleOpenBrief} />
      </main>

      <FloatingChatButton lang={lang} onClick={() => handleOpenBrief()} />

      <BriefModal
        open={briefOpen}
        onClose={() => setBriefOpen(false)}
        lang={lang}
        initialService={selectedService}
      />
    </div>
  );
}

export default App;
