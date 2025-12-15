import { Zap, Shield, Smartphone, TrendingUp, Calculator, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { BenefitCard } from '../BenefitCard';
import { LoanCard } from '../LoanCard';
import { NewsCard } from '../NewsCard';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { PremiumHeroSection } from '../PremiumHeroSection';
import { LoanDetail } from '../LoanDetailModal';
import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { getNewsArticles, getMediaUrl, type NewsArticle } from '../../services/news';
import enkhFinanceSymbol from "../../assets/a8113a6a7713ca0607f95b1879f21df9fcab979c.png";

type Page = 'home' | 'about' | 'products' | 'calculator' | 'application' | 'contact' | 'faq' | 'reports' | 'car-loan' | 'express-loan' | 'trust-services' | 'news' | 'news-detail' | 'company-structure' | 'board' | 'governance' | 'regulatory';

interface HomeProps {
  onNavigate: (page: Page, newsId?: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const { t, locale } = useLanguage();
  const [loanAmount, setLoanAmount] = useState('10000000');
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [loadingNews, setLoadingNews] = useState(true);

  // Fetch news articles from Strapi
  useEffect(() => {
    async function fetchNews() {
      try {
        setLoadingNews(true);
        const response = await getNewsArticles({
          locale,
          status: 'published',
          sort: 'publishedDate:desc',
          pageSize: 3, // Only show 3 latest news on home page
        });
        setNewsArticles(response.data);
      } catch (error) {
        console.error('Failed to fetch news:', error);
      } finally {
        setLoadingNews(false);
      }
    }

    fetchNews();
  }, [locale]);
  const [loanTerm, setLoanTerm] = useState('12');
  const [monthlyPayment, setMonthlyPayment] = useState<string>('');

  // Loan data for the home page using translations
  const homeLoans: LoanDetail[] = [
    {
      id: '1',
      title: t('services_car_loan'),
      description: 'Гаальтай болон дугаартай автомашин авах зээл',
      interestRate: '2.9% - 4.0%',
      term: '12-36 сар',
      maxAmount: 'Автомашины үнийн 60%',
      badges: ['Шуурхай', 'Уян хатан'],
      category: 'loan',
      requirements: [
        'Зээлийн түүх: Зээлийн муу түүхгүй байх',
        'Төлбөрийн чадвар: Цалингийн эсвэл бизнесийн орлоготой байх',
      ],
      conditions: [
        'Зээлийн хүү: 2.9% - 4.0%',
        'Зээлийн хугацаа: 12-36 сар',
      ],
    },
    {
      id: '2',
      title: t('services_express_loan'),
      description: 'Санхүүгийн гэнэтийн хэрэгцээнд зориулсан зээл',
      interestRate: '2.5% - 4.0%',
      term: '6 сар',
      maxAmount: 'Автомашины үнийн 60%',
      badges: ['Шуурхай', 'Барьцаатай'],
      category: 'loan',
      requirements: [
        'Зээлийн түүх: Зээлийн муу түүхгүй байх',
      ],
      conditions: [
        'Зээлийн хүү: 2.5% - 4.0%',
        'Зээлийн хугацаа: 6 сар',
      ],
    },
    {
      id: '3',
      title: t('services_trust'),
      description: 'Найдвартай хөрөнгө оруулалт, өндөр өгөөж',
      interestRate: 'Тохиролцоно',
      term: '12-24 сар',
      maxAmount: '< 500 сая ₮',
      badges: ['Өндөр өгөөж', 'Найдвартай'],
      category: 'trust',
      requirements: [
        'Хувь хүн эсвэл хуулийн этгээд',
      ],
      conditions: [
        'Итгэлцлийн үр шим: Тохиролцоно',
        'Итгэлцлийн хугацаа: 12-24 сар',
      ],
    },
  ];

  const calculateLoan = () => {
    const amount = parseFloat(loanAmount);
    const term = parseFloat(loanTerm);
    const annualRate = 1.5; // 1.5% per month average
    const monthlyRate = annualRate / 100;
    
    if (amount && term) {
      const payment = amount * (monthlyRate * Math.pow(1 + monthlyRate, term)) / 
                      (Math.pow(1 + monthlyRate, term) - 1);
      setMonthlyPayment(payment.toFixed(0));
    }
  };

  return (
    <div>
      {/* Premium Hero Section */}
      <PremiumHeroSection onNavigate={onNavigate} />

      {/* Key Benefits */}
      <section className="py-16 lg:py-20 relative bg-background">
        {/* Background with overlay */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1627921208194-ae9c5fb3739b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25nb2xpYW4lMjBidXNpbmVzcyUyMHBlb3BsZSUyMG9mZmljZSUyMG1lZXRpbmd8ZW58MXx8fHwxNzY0MzA5ODc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Mongolian Business Team"
            className="w-full h-full object-cover opacity-5"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-primary mb-4">{t('about_mission')}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              {t('home_hero_subtitle')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <BenefitCard
              icon={Zap}
              title={t('about_title')}
              description={t('trust_fast_response')}
            />
            <BenefitCard
              icon={Shield}
              title={t('services_trust')}
              description={t('trust_licensed')}
            />
            <BenefitCard
              icon={Smartphone}
              title={t('nav_apply')}
              description={t('cta_subtitle')}
            />
            <BenefitCard
              icon={Calculator}
              title={t('nav_calculator')}
              description={t('calculator_subtitle')}
            />
          </div>
        </div>
      </section>

      {/* Loan Products Highlight */}
      <section className="py-16 lg:py-20 bg-accent/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-primary mb-4">{t('services_loan_products')}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t('services_title')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeLoans.map((loan) => {
              const targetPage: Page = loan.id === '1' ? 'car-loan' : loan.id === '2' ? 'express-loan' : loan.id === '3' ? 'trust-services' : 'products';
              return (
                <LoanCard
                  key={loan.id}
                  title={loan.title}
                  description={loan.description}
                  interestRate={loan.interestRate}
                  term={loan.term}
                  maxAmount={loan.maxAmount}
                  badges={loan.badges}
                  onViewDetails={() => onNavigate(targetPage)}
                  onApply={() => onNavigate(targetPage)}
                />
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" onClick={() => onNavigate('products')}>
              {t('view_all_products')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Loan Calculator Preview */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-2xl shadow-lg border border-border p-8"
            >
              <div className="text-center mb-8">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calculator className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-primary text-2xl font-semibold mb-2">{t('calc_title')}</h2>
                <p className="text-muted-foreground">
                  {t('calc_monthly_payment')}
                </p>
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <Label htmlFor="home-loan-amount" className="mb-2 block">
                    {t('calc_loan_amount')}
                  </Label>
                  <Input
                    id="home-loan-amount"
                    type="text"
                    value={loanAmount ? Number(loanAmount).toLocaleString() : ''}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^0-9]/g, '');
                      setLoanAmount(value);
                    }}
                    placeholder="10,000,000"
                    className="h-12"
                  />
                </div>
                <div>
                  <Label htmlFor="home-loan-term" className="mb-2 block">
                    {t('calc_loan_term')}
                  </Label>
                  <Input
                    id="home-loan-term"
                    type="number"
                    value={loanTerm}
                    onChange={(e) => setLoanTerm(e.target.value)}
                    placeholder="12"
                    className="h-12"
                  />
                </div>
              </div>

              <Button 
                className="w-full h-12 text-lg bg-primary hover:bg-primary/90 mb-6"
                onClick={calculateLoan}
              >
                {t('calc_button')}
              </Button>

              {monthlyPayment && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-accent rounded-xl p-6 text-center"
                >
                  <p className="text-muted-foreground mb-1">{t('calc_monthly_payment')}</p>
                  <p className="text-primary text-2xl font-bold">{Number(monthlyPayment).toLocaleString()}₮</p>
                </motion.div>
              )}

              <div className="text-center mt-6">
                <Button variant="link" onClick={() => onNavigate('calculator')}>
                  {t('learn_more')}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* News/Announcements */}
      <section className="py-16 lg:py-20 bg-accent/20 relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, var(--primary) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-primary mb-4">{t('news_title')}</h2>
            <p className="text-muted-foreground">
              {t('news_subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loadingNews ? (
              // Loading skeleton
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="bg-card rounded-lg border border-border p-6 animate-pulse">
                  <div className="h-48 bg-muted rounded-lg mb-4"></div>
                  <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </div>
              ))
            ) : newsArticles.length > 0 ? (
              newsArticles.map((news) => (
                <NewsCard
                  key={news.documentId}
                  title={news.title}
                  date={new Date(news.publishedDate).toLocaleDateString(
                    locale === 'mn' ? 'mn-MN' : locale === 'ru' ? 'ru-RU' : 'en-US'
                  )}
                  excerpt={news.excerpt}
                  image={getMediaUrl(news.featuredImage?.url)}
                  onReadMore={() => onNavigate('news-detail', news.documentId)}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-8 text-muted-foreground">
                {locale === 'mn' ? 'Мэдээ олдсонгүй' : locale === 'ru' ? 'Новости не найдены' : 'No news found'}
              </div>
            )}
          </div>

          {/* View All News Button */}
          {!loadingNews && newsArticles.length > 0 && (
            <div className="text-center mt-12">
              <Button
                onClick={() => onNavigate('news')}
                variant="outline"
                className="rounded-full border-primary text-primary hover:bg-primary hover:text-white"
              >
                {locale === 'mn' ? 'Бүх мэдээ үзэх' : locale === 'ru' ? 'Все новости' : 'View All News'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Subtle waving gradient background */}
        <div className="absolute inset-0 overflow-hidden bg-primary">
          {/* Animated Mesh Gradient Background */}
          <div className="absolute inset-0 opacity-60">
            <motion.div
              className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full bg-secondary/60 blur-[100px]"
              animate={{
                x: [0, 150, 0],
                y: [0, 50, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full bg-accent/40 blur-[120px]"
              animate={{
                x: [0, -150, 0],
                y: [0, -80, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            />
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] rounded-full bg-primary-foreground/10 blur-[80px]"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />
          </div>
          
          {/* Grid & Glow Background */}
          <div className="absolute inset-0 overflow-hidden" style={{
            background: 'linear-gradient(135deg, #0D3F3A 0%, #1B5E5A 50%, #0D3F3A 100%)'
          }}>
            {/* Background Gradients */}
            <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-[#1B5E5A]/40 blur-[100px] rounded-full mix-blend-screen pointer-events-none" />
            <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-[#C9A961]/30 blur-[100px] rounded-full mix-blend-screen pointer-events-none" />
            
            {/* Rotating Logo Watermark */}
            <motion.div
              className="absolute left-[-20%] top-[-50%] w-[100%] h-[200%] opacity-[0.07] pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
            >
               <img 
                 src={enkhFinanceSymbol} 
                 alt="" 
                 className="w-full h-full object-contain" 
               />
            </motion.div>

            {/* Subtle Overlay Grid */}
            <div 
              className="absolute inset-0 opacity-20" 
              style={{ 
                backgroundImage: `linear-gradient(45deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(-45deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
                backgroundSize: '60px 60px'
              }} 
            />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-white mb-4">
              {t('cta_submit_loan')}?
            </h2>
          </motion.div>

          <motion.p 
            className="text-white/80 mb-10 max-w-2xl mx-auto text-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {t('cta_submit_loan')} - {t('trust_fast_response')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-wrap gap-6 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-accent text-lg px-8 py-6 rounded-full shadow-xl border-0"
                onClick={() => onNavigate('application')}
              >
                {t('nav_apply')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Button 
                size="lg" 
                variant="outline"
                className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 hover:border-white/50 text-lg px-8 py-6 rounded-full"
                onClick={() => onNavigate('contact')}
              >
                {t('cta_contact')}
              </Button>
            </motion.div>
          </motion.div>

          {/* Trust indicators */}
          <motion.div 
            className="flex flex-wrap justify-center items-center gap-8 text-white/80 text-sm font-medium"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <span>{t('trust_licensed')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              <span>{t('trust_fast_response')}</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              <span>{t('trust_customers')}</span>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}