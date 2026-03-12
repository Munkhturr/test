import { ArrowRight } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { Badge } from '@/shared/components/ui/badge';
import { ImageWithFallback } from '@/shared/components/figma/ImageWithFallback';
import { useLanguage } from '@/shared/contexts/LanguageContext';
import carLoanImage from '@/assets/3528732d617b8e81b47e0f870b3f5ae07d050992.png';
import trustServicesImage from '@/assets/b9c4eca12e0d706656d38a9817c6959154b1a3d5.png';

interface LoanCardProps {
  title: string;
  description: string;
  interestRate: string;
  term: string;
  maxAmount: string;
  badges?: string[];
  onViewDetails?: () => void;
  onApply?: () => void;
  image?: string;
}

export function LoanCard({
  title,
  description,
  interestRate,
  term,
  maxAmount,
  badges = [],
  onViewDetails,
  onApply,
  image,
}: LoanCardProps) {
  const { t } = useLanguage();

  // Map loan titles to images
  const getImageForLoan = (title: string) => {
    // Use generic keywords for matching as titles might be translated
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('car') || lowerTitle.includes('авто')) return carLoanImage;
    if (lowerTitle.includes('business') || lowerTitle.includes('бизнес')) return 'https://images.unsplash.com/photo-1531058240690-006c446962d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMGJ1c2luZXNzJTIwb3duZXJ8ZW58MXx8fHwxNzYyOTA4ODE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral';
    if (lowerTitle.includes('express') || lowerTitle.includes('шуурхай')) return 'https://images.unsplash.com/photo-1762319021727-c73a939c4f3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBwbGFubmluZyUyMGNhbGN1bGF0b3J8ZW58MXx8fHwxNzYzMDAwMTY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral';
    if (lowerTitle.includes('trust') || lowerTitle.includes('итгэл')) return trustServicesImage;
    return 'https://images.unsplash.com/photo-1513807016779-d51c0c026263?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGZhbWlseSUyMGhvbWV8ZW58MXx8fHwxNzYzMDE4MzIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral';
  };

  const loanImage = image || getImageForLoan(title);

  // Determine if this is a trust service based on title
  const isTrustService = title.toLowerCase().includes('trust') || title.toLowerCase().includes('итгэл');
  const interestRateLabel = isTrustService ? t('trust_yield') : t('calc_interest_rate');
  const termLabel = isTrustService ? t('trust_term') : t('calc_loan_term');
  const amountLabel = isTrustService ? t('trust_amount') : t('calc_loan_amount');

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full">
      {/* Image Header */}
      <div className="relative h-48 overflow-hidden flex-shrink-0">
        <ImageWithFallback
          src={loanImage}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white mb-1 text-lg font-semibold">{title}</h3>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <p className="text-muted-foreground mb-4 text-sm line-clamp-2">{description}</p>

        <div className="space-y-3 mb-4 flex-grow">
          <div className="flex justify-between items-center py-2 border-b border-border">
            <span className="text-muted-foreground text-sm">{interestRateLabel}</span>
            <span className="text-primary font-medium">{interestRate}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border">
            <span className="text-muted-foreground text-sm">{termLabel}</span>
            <span className="text-foreground font-medium">{term}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border">
            <span className="text-muted-foreground text-sm">{amountLabel}</span>
            <span className="text-foreground font-medium">{maxAmount}</span>
          </div>
        </div>

        {badges.length > 0 && (
          null
        )}

        <div className="mt-auto">
          {(onViewDetails || onApply) && (
            <Button
              onClick={onViewDetails}
              className="w-full bg-primary hover:bg-primary/90 text-white group"
            >
              {t('learn_more')}
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}