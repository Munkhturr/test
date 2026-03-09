import { LoanProduct, LocalizedString } from '@/features/loans/data/loanProducts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/ui/tabs';
import ProductFeatures from './ProductFeatures';
import ProductRequirements from './ProductRequirements';
import ProductProcess from './ProductProcess';

interface ProductDetailTabsProps {
  product: LoanProduct;
  language: keyof LocalizedString;
}

export default function ProductDetailTabs({ product, language }: ProductDetailTabsProps) {
  const labels = {
    mn: {
      features: 'Онцлог давуу тал',
      requirements: 'Тавигдах шаардлага',
      process: 'Зээл авах үе шат'
    },
    en: {
      features: 'Features',
      requirements: 'Requirements',
      process: 'Application Process'
    },
    ru: {
      features: 'Особенности',
      requirements: 'Требования',
      process: 'Процесс'
    }
  };

  const t = labels[language];

  return (
    <section className="py-8 md:py-16 container mx-auto px-4 sm:px-6 lg:px-8">
      <Tabs defaultValue="features" className="w-full flex flex-col items-center">
        <TabsList className="bg-white border border-border/50 rounded-2xl sm:rounded-full p-2 sm:p-1.5 h-auto mb-8 md:mb-12 flex flex-col sm:flex-row w-full sm:w-auto shadow-sm gap-2 sm:gap-0">
          <TabsTrigger 
            value="features" 
            className="rounded-xl sm:rounded-full px-6 py-3.5 sm:py-2.5 text-sm font-medium transition-all data-[state=active]:bg-primary data-[state=active]:text-white data-[state=inactive]:text-muted-foreground hover:text-foreground w-full sm:w-auto min-h-[48px] sm:min-h-0"
          >
            {t.features}
          </TabsTrigger>
          {product.id !== 'trust-services' && (
            <TabsTrigger 
              value="requirements" 
              className="rounded-xl sm:rounded-full px-6 py-3.5 sm:py-2.5 text-sm font-medium transition-all data-[state=active]:bg-primary data-[state=active]:text-white data-[state=inactive]:text-muted-foreground hover:text-foreground w-full sm:w-auto min-h-[48px] sm:min-h-0"
            >
              {t.requirements}
            </TabsTrigger>
          )}
          <TabsTrigger 
            value="process" 
            className="rounded-xl sm:rounded-full px-6 py-3.5 sm:py-2.5 text-sm font-medium transition-all data-[state=active]:bg-primary data-[state=active]:text-white data-[state=inactive]:text-muted-foreground hover:text-foreground w-full sm:w-auto min-h-[48px] sm:min-h-0"
          >
            {t.process}
          </TabsTrigger>
        </TabsList>

        <div className="w-full max-w-6xl bg-white/50 backdrop-blur-sm rounded-2xl md:rounded-3xl border border-border/50 p-4 sm:p-6 md:p-12">
          <TabsContent value="features" className="mt-0 focus-visible:outline-none animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ProductFeatures features={product.features} language={language} embedded />
          </TabsContent>
          
          {product.id !== 'trust-services' && (
            <TabsContent value="requirements" className="mt-0 focus-visible:outline-none animate-in fade-in-from-bottom-4 duration-500">
              <ProductRequirements requirements={product.requirements} language={language} embedded />
            </TabsContent>
          )}
          
          <TabsContent value="process" className="mt-0 focus-visible:outline-none animate-in fade-in-from-bottom-4 duration-500">
            <ProductProcess steps={product.applicationProcess} language={language} embedded />
          </TabsContent>
        </div>
      </Tabs>
    </section>
  );
}