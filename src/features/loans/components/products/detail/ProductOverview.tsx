import { LoanProduct, LocalizedString } from '@/features/loans/data/loanProducts';

interface ProductOverviewProps {
  product: LoanProduct;
  language: keyof LocalizedString;
}

export default function ProductOverview({ product, language }: ProductOverviewProps) {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">
            {language === 'mn' ? 'Бүтээгдэхүүний тухай' : language === 'ru' ? 'О продукте' : 'About Product'}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {product.description[language]}
          </p>
        </div>
      </div>
    </section>
  );
}
