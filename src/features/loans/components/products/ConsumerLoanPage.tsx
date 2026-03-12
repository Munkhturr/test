import { loanProducts } from '@/features/loans/data/loanProducts';
import ProductHero from '@/features/loans/components/products/detail/ProductHero';
import ProductOverview from '@/features/loans/components/products/detail/ProductOverview';
import ProductTerms from '@/features/loans/components/products/detail/ProductTerms';
import ProductDetailTabs from '@/features/loans/components/products/detail/ProductDetailTabs';
import ProductFAQ from '@/features/loans/components/products/detail/ProductFAQ';
import CTASection from '@/features/loans/components/products/detail/CTASection';
import ExpressLoanCalculator from '@/features/loans/components/calculators/ExpressLoanCalculator';
import { useLanguage } from '@/shared/contexts/LanguageContext';
import { useEffect } from 'react';
import { SEO } from '@/shared/components/SEO';

interface PageProps {
  onNavigate: (page: any) => void;
}

export function ConsumerLoanPage({ onNavigate }: PageProps) {
  const { locale } = useLanguage();
  const product = loanProducts.consumerLoan;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background animate-in fade-in duration-500">
      <SEO
        title="Хэрэглээний зээл"
        description="Энх Файнанс ББСБ хэрэглээний зээл - Хувийн хэрэгцээнд зориулсан зээл. Гэр ахуйн бараа, аялал, сургалт, эмчилгээний зардал."
        keywords="хэрэглээний зээл, consumer loan Mongolia, хувийн зээл, Энх Файнанс хэрэглээ, ББСБ хэрэглээ, personal loan"
        url="https://www.enkhfinance.mn/consumer-loan"
      />
      <ProductHero
        product={product}
        language={locale}
      />
      
      <ProductOverview 
        product={product}
        language={locale}
      />
      
      <ProductTerms 
        terms={product.terms}
        language={locale}
        productId={product.id}
      />
      
      <section id="calculator" className="py-16 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">
            {locale === 'mn' ? 'Зээлийн тооцоолуур' : locale === 'ru' ? 'Калькулятор' : 'Calculator'}
          </h2>
          <ExpressLoanCalculator 
            terms={product.terms}
            language={locale}
          />
        </div>
      </section>
      
      <ProductDetailTabs 
        product={product}
        language={locale}
      />
      
      <ProductFAQ 
        faqs={product.faq}
        language={locale}
      />
      
      <CTASection 
        productName={product.name[locale]}
        language={locale}
        onNavigate={onNavigate}
      />
    </div>
  );
}
