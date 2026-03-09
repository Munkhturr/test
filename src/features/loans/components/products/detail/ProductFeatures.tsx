import { LoanProduct, LocalizedString } from '@/features/loans/data/loanProducts';
import { Clock, Wallet, Car, Zap, FileText, TrendingUp, Shield, CheckCircle2 } from 'lucide-react';

interface ProductFeaturesProps {
  features: LoanProduct['features'];
  language: keyof LocalizedString;
  embedded?: boolean;
}

const iconMap: Record<string, any> = {
  clock: Clock,
  wallet: Wallet,
  car: Car,
  zap: Zap,
  'file-text': FileText,
  'trending-up': TrendingUp,
  shield: Shield,
};

export default function ProductFeatures({ features, language, embedded = false }: ProductFeaturesProps) {
  const content = (
    <div className={embedded ? "" : "container mx-auto px-4 sm:px-6 lg:px-8"}>
      {!embedded && (
        <h2 className="text-2xl font-bold mb-12 text-center">
          {language === 'mn' ? 'Онцлог давуу тал' : language === 'ru' ? 'Особенности' : 'Features'}
        </h2>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {features.map((feature, index) => {
          const Icon = iconMap[feature.icon] || CheckCircle2;
          return (
            <div key={index} className="flex flex-col items-center text-center p-8 rounded-xl bg-white border border-border hover:shadow-lg transition-shadow min-h-[200px]">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary flex-shrink-0">
                <Icon className="w-7 h-7" />
              </div>
              <h3 className="font-semibold mb-3 text-base leading-snug">{feature.title[language]}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description[language]}</p>
            </div>
          );
        })}
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section className="py-16">
      {content}
    </section>
  );
}