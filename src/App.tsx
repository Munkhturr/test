import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Header } from '@/shared/components/Header';
import { Footer } from '@/shared/components/Footer';
import { Home } from '@/features/home/components/Home';
import { About } from '@/features/about/components/About';
import { LoanProducts } from '@/features/loans/components/LoanProducts';
import { LoanCalculator } from '@/features/loans/components/LoanCalculator';
import { LoanApplication } from '@/features/loans/components/LoanApplicationDynamic';
import { Contact } from '@/features/contact/components/Contact';
import { FAQ } from '@/features/about/components/FAQ';
import { Reports } from '@/features/reports/components/Reports';
import { CarLoanPage } from '@/features/loans/components/products/CarLoanPage';
import { ExpressLoanPage } from '@/features/loans/components/products/ExpressLoanPage';
import { ConsumerLoanPage } from '@/features/loans/components/products/ConsumerLoanPage';
import { BusinessLoanPage } from '@/features/loans/components/products/BusinessLoanPage';
import { TrustServicesPage } from '@/features/loans/components/products/TrustServicesPage';
import { NewsList } from '@/features/news/components/NewsList';
import { NewsDetailPage } from '@/features/news/components/NewsDetail';
import CompanyStructure from '@/features/about/components/CompanyStructure';
import { getNewsArticleById, getMediaUrl } from '@/features/news/services/news';
import { LanguageProvider, useLanguage } from '@/shared/contexts/LanguageContext';

export type Page = 'home' | 'about' | 'products' | 'calculator' | 'application' | 'contact' | 'faq' | 'reports' | 'car-loan' | 'express-loan' | 'consumer-loan' | 'business-loan' | 'trust-services' | 'news' | 'news-detail' | 'company-structure' | 'board' | 'governance' | 'regulatory';

// Map page names to URL paths
const pageToPath: Record<Page, string> = {
  'home': '/',
  'about': '/about',
  'products': '/products',
  'calculator': '/calculator',
  'application': '/application',
  'contact': '/contact',
  'faq': '/faq',
  'reports': '/reports',
  'car-loan': '/car-loan',
  'express-loan': '/express-loan',
  'consumer-loan': '/consumer-loan',
  'business-loan': '/business-loan',
  'trust-services': '/trust-services',
  'news': '/news',
  'news-detail': '/news',
  'company-structure': '/company-structure',
  'board': '/board',
  'governance': '/governance',
  'regulatory': '/regulatory'
};

// Get current page from pathname
function getPageFromPath(pathname: string): Page {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/news/')) return 'news-detail';

  const entry = Object.entries(pageToPath).find(([_, path]) => path === pathname);
  return (entry?.[0] as Page) || 'home';
}

// News Detail wrapper component
function NewsDetailWrapper({ onNavigate }: { onNavigate: (page: Page, newsId?: string) => void }) {
  const { id } = useParams<{ id: string }>();
  const [newsDetail, setNewsDetail] = useState<{
    id: string;
    title: string;
    date: string;
    excerpt: string;
    content: string;
    image: string;
  } | null>(null);
  const [loadingNews, setLoadingNews] = useState(true);
  const { locale } = useLanguage();

  useEffect(() => {
    async function fetchNewsDetail() {
      if (!id) {
        setLoadingNews(false);
        return;
      }

      setLoadingNews(true);

      try {
        const article = await getNewsArticleById(id, locale);
        if (article) {
          setNewsDetail({
            id: article.documentId,
            title: article.title,
            date: new Date(article.publishedDate).toLocaleDateString(
              locale === 'mn' ? 'mn-MN' : locale === 'ru' ? 'ru-RU' : 'en-US'
            ),
            excerpt: article.excerpt,
            content: article.content,
            image: getMediaUrl(article.featuredImage?.url) || 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c'
          });
        } else {
          setNewsDetail(null);
        }
      } catch (error) {
        console.error('Failed to fetch news article:', error);
        setNewsDetail(null);
      } finally {
        setLoadingNews(false);
      }
    }

    fetchNewsDetail();
  }, [id, locale]);

  return <NewsDetailPage news={loadingNews ? null : newsDetail} onNavigate={onNavigate} />;
}

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPage = getPageFromPath(location.pathname);

  // Navigation handler compatible with existing components
  const handleNavigation = (page: Page, newsId?: string) => {
    if (page === 'news-detail' && newsId) {
      navigate(`/news/${newsId}`);
    } else {
      navigate(pageToPath[page]);
    }
  };

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <Header currentPage={currentPage} onNavigate={handleNavigation} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home onNavigate={handleNavigation} />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<LoanProducts onNavigate={handleNavigation} />} />
          <Route path="/calculator" element={<LoanCalculator />} />
          <Route path="/application" element={<LoanApplication onNavigate={handleNavigation} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/car-loan" element={<CarLoanPage onNavigate={handleNavigation} />} />
          <Route path="/express-loan" element={<ExpressLoanPage onNavigate={handleNavigation} />} />
          <Route path="/consumer-loan" element={<ConsumerLoanPage onNavigate={handleNavigation} />} />
          <Route path="/business-loan" element={<BusinessLoanPage onNavigate={handleNavigation} />} />
          <Route path="/trust-services" element={<TrustServicesPage onNavigate={handleNavigation} />} />
          <Route path="/news" element={<NewsList onNavigate={handleNavigation} />} />
          <Route path="/news/:id" element={<NewsDetailWrapper onNavigate={handleNavigation} />} />
          <Route path="/company-structure" element={<CompanyStructure onNavigate={handleNavigation} />} />
          {/* Fallback to home */}
          <Route path="*" element={<Home onNavigate={handleNavigation} />} />
        </Routes>
      </main>
      <Footer onNavigate={handleNavigation} />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <LanguageProvider>
          <AppContent />
        </LanguageProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}
