import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BriefModal, FloatingChatButton } from './components/BriefModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { ClientsPage } from './pages/ClientsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import type { Lang } from './data/avenoreData';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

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
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-white text-[#140836] flex flex-col">
        <Navbar
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
          onOpenBrief={handleOpenBrief}
        />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage lang={lang} onOpenBrief={handleOpenBrief} />} />
            <Route path="/services" element={<ServicesPage lang={lang} onOpenBrief={handleOpenBrief} />} />
            <Route path="/work" element={<WorkPage lang={lang} onOpenBrief={handleOpenBrief} />} />
            <Route path="/clients" element={<ClientsPage lang={lang} onOpenBrief={() => handleOpenBrief()} />} />
            <Route path="/about" element={<AboutPage lang={lang} />} />
            <Route path="/contact" element={<ContactPage lang={lang} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer lang={lang} onOpenBrief={() => handleOpenBrief()} />

        <FloatingChatButton lang={lang} onClick={() => handleOpenBrief()} />

        <BriefModal
          open={briefOpen}
          onClose={() => setBriefOpen(false)}
          lang={lang}
          initialService={selectedService}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
