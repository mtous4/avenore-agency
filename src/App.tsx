import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { SiteContentProvider } from './context/SiteContentContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BriefModal, FloatingChatButton } from './components/BriefModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { WorkPage } from './pages/WorkPage';
import { WorkDetailPage } from './pages/WorkDetailPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ClientsPage } from './pages/ClientsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { lp, type Lang } from './data/avenoreData';

function AppShell() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const lang: Lang = pathname === '/ar' || pathname.startsWith('/ar/') ? 'ar' : 'en';
  const isAdminRoute =
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname === '/ar/admin' ||
    pathname.startsWith('/ar/admin/');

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

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin" element={<AdminPage lang="en" onToggleLang={handleToggleLang} />} />
        <Route path="/ar/admin" element={<AdminPage lang="ar" onToggleLang={handleToggleLang} />} />
        <Route path="*" element={<Navigate to={lp('/admin', lang)} replace />} />
      </Routes>
    );
  }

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
          <Route path="/articles" element={<ArticlesPage lang="en" />} />
          <Route path="/articles/:slug" element={<ArticleDetailPage lang="en" />} />
          <Route path="/blog" element={<Navigate to="/articles" replace />} />
          <Route path="/blog/:slug" element={<Navigate to="/articles" replace />} />
          <Route path="/clients" element={<ClientsPage lang="en" onOpenBrief={() => handleOpenBrief()} />} />
          <Route path="/about" element={<AboutPage lang="en" />} />
          <Route path="/contact" element={<ContactPage lang="en" />} />

          {/* Arabic Dedicated Routes */}
          <Route path="/ar" element={<HomePage lang="ar" onOpenBrief={handleOpenBrief} />} />
          <Route path="/ar/services" element={<ServicesPage lang="ar" onOpenBrief={handleOpenBrief} />} />
          <Route path="/ar/services/:slug" element={<ServiceDetailPage lang="ar" onOpenBrief={handleOpenBrief} />} />
          <Route path="/ar/work" element={<WorkPage lang="ar" onOpenBrief={handleOpenBrief} />} />
          <Route path="/ar/work/:id" element={<WorkDetailPage lang="ar" onOpenBrief={handleOpenBrief} />} />
          <Route path="/ar/articles" element={<ArticlesPage lang="ar" />} />
          <Route path="/ar/articles/:slug" element={<ArticleDetailPage lang="ar" />} />
          <Route path="/ar/blog" element={<Navigate to="/ar/articles" replace />} />
          <Route path="/ar/blog/:slug" element={<Navigate to="/ar/articles" replace />} />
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
    <SiteContentProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </SiteContentProvider>
  );
}

export default App;
