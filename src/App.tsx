import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BriefModal, FloatingChatButton } from './components/BriefModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { WorkPage } from './pages/WorkPage';
import { WorkDetailPage } from './pages/WorkDetailPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ClientsPage } from './pages/ClientsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { lp, type Lang } from './data/avenoreData';

function AppShell() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const lang: Lang = pathname === '/ar' || pathname.startsWith('/ar/') ? 'ar' : 'en';

  const [briefOpen, setBriefOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleToggleLang = () => {
    const basePath = pathname.replace(/^\/ar(?=\/|$)/, '') || '/';
    const targetLang: Lang = lang === 'en' ? 'ar' : 'en';
    navigate(lp(basePath, targetLang));
  };

  const handleOpenBrief = (service?: string) => {
    setSelectedService(service);
    setBriefOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#140836] flex flex-col">
      <Navbar lang={lang} onToggleLang={handleToggleLang} onOpenBrief={handleOpenBrief} />

      <main className="flex-1">
        <Routes>
          {/* English Routes */}
          <Route path="/" element={<HomePage lang="en" onOpenBrief={handleOpenBrief} />} />
          <Route path="/services" element={<ServicesPage lang="en" onOpenBrief={handleOpenBrief} />} />
          <Route path="/services/:slug" element={<ServiceDetailPage lang="en" onOpenBrief={handleOpenBrief} />} />
          <Route path="/work" element={<WorkPage lang="en" onOpenBrief={handleOpenBrief} />} />
          <Route path="/work/:id" element={<WorkDetailPage lang="en" onOpenBrief={handleOpenBrief} />} />
          <Route path="/blog" element={<BlogPage lang="en" />} />
          <Route path="/blog/:slug" element={<BlogPostPage lang="en" />} />
          <Route path="/clients" element={<ClientsPage lang="en" onOpenBrief={() => handleOpenBrief()} />} />
          <Route path="/about" element={<AboutPage lang="en" />} />
          <Route path="/contact" element={<ContactPage lang="en" />} />

          {/* Arabic Dedicated Routes */}
          <Route path="/ar" element={<HomePage lang="ar" onOpenBrief={handleOpenBrief} />} />
          <Route path="/ar/services" element={<ServicesPage lang="ar" onOpenBrief={handleOpenBrief} />} />
          <Route path="/ar/services/:slug" element={<ServiceDetailPage lang="ar" onOpenBrief={handleOpenBrief} />} />
          <Route path="/ar/work" element={<WorkPage lang="ar" onOpenBrief={handleOpenBrief} />} />
          <Route path="/ar/work/:id" element={<WorkDetailPage lang="ar" onOpenBrief={handleOpenBrief} />} />
          <Route path="/ar/blog" element={<BlogPage lang="ar" />} />
          <Route path="/ar/blog/:slug" element={<BlogPostPage lang="ar" />} />
          <Route path="/ar/clients" element={<ClientsPage lang="ar" onOpenBrief={() => handleOpenBrief()} />} />
          <Route path="/ar/about" element={<AboutPage lang="ar" />} />
          <Route path="/ar/contact" element={<ContactPage lang="ar" />} />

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
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
