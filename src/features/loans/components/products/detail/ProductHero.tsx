import { Button } from '@/shared/components/ui/button';
import { LoanProduct, LocalizedString } from '@/features/loans/data/loanProducts';
import carLoanImage from '@/assets/3528732d617b8e81b47e0f870b3f5ae07d050992.png';
import trustServicesImage from '@/assets/b9c4eca12e0d706656d38a9817c6959154b1a3d5.png';

interface ProductHeroProps {
  product: LoanProduct;
  language: keyof LocalizedString;
}

export default function ProductHero({ product, language }: ProductHeroProps) {
  return (
    <section className="relative py-24 overflow-hidden min-h-[500px] flex items-center">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={
            product.id === 'car-loan' ? carLoanImage :
            product.id === 'express-loan' ? "https://images.unsplash.com/photo-1745920770891-b46fc1799646?auto=format&fit=crop&q=80&w=1920" :
            product.id === 'trust-services' ? trustServicesImage :
            "https://images.unsplash.com/photo-1696861270495-7f35c35c3273?auto=format&fit=crop&q=80&w=1920"
          } 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white drop-shadow-md">
            {product.name[language]}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl drop-shadow-sm leading-relaxed">
            {product.tagline[language]}
          </p>
          <Button 
            size="lg" 
            className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-white border-none shadow-lg hover:shadow-xl transition-all"
            onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {language === 'mn' ? 'Тооцоолох' : language === 'ru' ? 'Рассчитать' : 'Calculate'}
          </Button>
        </div>
      </div>
    </section>
  );
}