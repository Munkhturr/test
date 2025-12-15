import { useState, useEffect } from 'react';
import { Toaster } from 'sonner@2.0.3';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './components/pages/Home';
import { About } from './components/pages/About';
import { LoanProducts } from './components/pages/LoanProducts';
import { LoanCalculator } from './components/pages/LoanCalculator';
import { LoanApplication } from './components/pages/LoanApplicationDynamic';
import { Contact } from './components/pages/Contact';
import { FAQ } from './components/pages/FAQ';
import { Reports } from './components/pages/Reports';
import { CarLoanPage } from './components/pages/products/CarLoanPage';
import { ExpressLoanPage } from './components/pages/products/ExpressLoanPage';
import { ConsumerLoanPage } from './components/pages/products/ConsumerLoanPage';
import { BusinessLoanPage } from './components/pages/products/BusinessLoanPage';
import { TrustServicesPage } from './components/pages/products/TrustServicesPage';
import { NewsList } from './components/pages/NewsList';
import { NewsDetailPage } from './components/pages/NewsDetail';
import CompanyStructure from './components/pages/CompanyStructure';
import { getNewsArticleById, getMediaUrl, type NewsArticle } from './services/news';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';

export type Page = 'home' | 'about' | 'products' | 'calculator' | 'application' | 'contact' | 'faq' | 'reports' | 'car-loan' | 'express-loan' | 'consumer-loan' | 'business-loan' | 'trust-services' | 'news' | 'news-detail' | 'company-structure' | 'board' | 'governance' | 'regulatory';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null);
  const [loadingNews, setLoadingNews] = useState(false);
  const { locale } = useLanguage();

  // Custom navigation handler that supports news ID
  const handleNavigation = (page: Page, newsId?: string) => {
    if (page === 'news-detail' && newsId) {
      setSelectedNewsId(newsId);
    }
    setCurrentPage(page);
  };

  // Fetch news article when selectedNewsId changes
  useEffect(() => {
    async function fetchNewsDetail() {
      if (selectedNewsId && currentPage === 'news-detail') {
        setLoadingNews(true);
        try {
          const article = await getNewsArticleById(selectedNewsId, locale);
          setSelectedNews(article);
        } catch (error) {
          console.error('Failed to fetch news article:', error);
          setSelectedNews(null);
        } finally {
          setLoadingNews(false);
        }
      }
    }

    fetchNewsDetail();
  }, [selectedNewsId, currentPage, locale]);

  // 🟦 Global UX Standard #1: Scroll to top on page change
  // Ensures every page starts from the top with header visible
  // Uses 'instant' behavior for immediate, clean transitions
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigation} />;
      case 'about':
        return <About />;
      case 'products':
        return <LoanProducts onNavigate={handleNavigation} />;
      case 'calculator':
        return <LoanCalculator />;
      case 'application':
        return <LoanApplication onNavigate={handleNavigation} />;
      case 'contact':
        return <Contact />;
      case 'faq':
        return <FAQ />;
      case 'reports':
        return <Reports />;
      case 'car-loan':
        return <CarLoanPage onNavigate={handleNavigation} />;
      case 'express-loan':
        return <ExpressLoanPage onNavigate={handleNavigation} />;
      case 'consumer-loan':
        return <ConsumerLoanPage onNavigate={handleNavigation} />;
      case 'business-loan':
        return <BusinessLoanPage onNavigate={handleNavigation} />;
      case 'trust-services':
        return <TrustServicesPage onNavigate={handleNavigation} />;
      case 'news':
        return <NewsList onNavigate={handleNavigation} />;
      case 'news-detail':
        const newsDetail = selectedNews ? {
          id: selectedNews.documentId,
          title: selectedNews.title,
          date: new Date(selectedNews.publishedDate).toLocaleDateString(
            locale === 'mn' ? 'mn-MN' : locale === 'ru' ? 'ru-RU' : 'en-US'
          ),
          excerpt: selectedNews.excerpt,
          content: selectedNews.content,
          image: getMediaUrl(selectedNews.featuredImage?.url) || 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c'
        } : null;
        return <NewsDetailPage news={loadingNews ? null : newsDetail} onNavigate={handleNavigation} />;
      case 'company-structure':
        return <CompanyStructure onNavigate={handleNavigation} />;
      default:
        return <Home onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <Header currentPage={currentPage} onNavigate={handleNavigation} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigation} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}