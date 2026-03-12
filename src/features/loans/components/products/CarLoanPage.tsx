import { loanProducts } from '@/features/loans/data/loanProducts';
import ProductHero from '@/features/loans/components/products/detail/ProductHero';
import ProductOverview from '@/features/loans/components/products/detail/ProductOverview';
import ProductTerms from '@/features/loans/components/products/detail/ProductTerms';
import ProductDetailTabs from '@/features/loans/components/products/detail/ProductDetailTabs';
import ProductFAQ from '@/features/loans/components/products/detail/ProductFAQ';
import CTASection from '@/features/loans/components/products/detail/CTASection';
import CarLoanCalculator from '@/features/loans/components/calculators/CarLoanCalculator';
import { useLanguage } from '@/shared/contexts/LanguageContext';
import { useEffect } from 'react';
import { SEO } from '@/shared/components/SEO';

interface PageProps {
  onNavigate: (page: any) => void;
}

export function CarLoanPage({ onNavigate }: PageProps) {
  const { locale } = useLanguage();
  const product = loanProducts.carLoan;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background animate-in fade-in duration-500">
      <SEO
        title="Автомашины зээл"
        description="Энх Файнанс ББСБ автомашины зээл - Гаальтай болон дугаартай автомашин авах зээл. Хүү 2.9%-4%, хугацаа 12-36 сар, автомашины үнийн 60% хүртэл."
        keywords="автомашины зээл, машины зээл, car loan Mongolia, Энх Файнанс автомашин, авто зээл, ББСБ автомашин"
        url="https://www.enkhfinance.mn/car-loan"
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
          <CarLoanCalculator 
            terms={product.terms}
            language={locale}
            onApply={() => onNavigate('application')}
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