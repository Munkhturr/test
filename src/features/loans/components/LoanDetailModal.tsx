import { CheckCircle2, TrendingUp, Clock, DollarSign } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/components/ui/dialog';
import { useLanguage } from '@/shared/contexts/LanguageContext';

type Page = 'home' | 'about' | 'products' | 'calculator' | 'application' | 'contact' | 'faq' | 'reports';

export interface LoanDetail {
  id: string;
  title: string;
  description: string;
  interestRate: string;
  term: string;
  maxAmount: string;
  badges: string[];
  category?: string;
  requirements: string[];
  conditions: string[];
}

interface LoanDetailModalProps {
  loan: LoanDetail | null;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: Page) => void;
}

export function LoanDetailModal({ loan, isOpen, onClose, onNavigate }: LoanDetailModalProps) {
  const { t } = useLanguage();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[800px] p-4 sm:p-9 rounded-[18px] shadow-[0_8px_40px_rgba(0,0,0,0.12)] max-h-[95vh] overflow-y-auto bg-card border-0">
        {loan && (
          <>
            <DialogHeader className="mb-6">
              <DialogTitle className="text-[24px] font-semibold text-primary leading-tight">
                {loan.title}
              </DialogTitle>
              <DialogDescription className="text-[15px] text-muted-foreground mt-1">
                {loan.description}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-8">
              {/* Top Metric Cards */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="flex-1 sm:w-[32%] min-h-[80px] sm:h-20 bg-accent/50 rounded-[14px] shadow-sm border border-border p-3.5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[13px] text-muted-foreground mb-0.5">{t('calc_interest_rate')}</p>
                    <p className="text-[18px] font-bold text-primary">{loan.interestRate}</p>
                  </div>
                </div>
                <div className="flex-1 sm:w-[32%] min-h-[80px] sm:h-20 bg-accent/50 rounded-[14px] shadow-sm border border-border p-3.5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-[13px] text-muted-foreground mb-0.5">{t('calc_loan_term')}</p>
                    <p className="text-[18px] font-bold text-secondary">{loan.term}</p>
                  </div>
                </div>
                <div className="flex-1 sm:w-[32%] min-h-[80px] sm:h-20 bg-accent/50 rounded-[14px] shadow-sm border border-border p-3.5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center shrink-0">
                    <DollarSign className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <p className="text-[13px] text-muted-foreground mb-0.5">{t('calc_loan_amount')}</p>
                    <p className="text-[18px] font-bold text-success">{loan.maxAmount}</p>
                  </div>
                </div>
              </div>

              {/* Floating Cards - Requirements + Conditions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div className="bg-card border border-border rounded-[14px] p-5 md:p-7 shadow-[0_4px_14px_rgba(0,0,0,0.05)]">
                  <h3 className="text-[17px] font-semibold text-foreground mb-4">{t('apply_step5')}</h3>
                  <ul className="space-y-3">
                    {loan.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-[14px] text-muted-foreground leading-relaxed">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-card border border-border rounded-[14px] p-5 md:p-7 shadow-[0_4px_14px_rgba(0,0,0,0.05)]">
                  <h3 className="text-[17px] font-semibold text-foreground mb-4">{t('footer_terms')}</h3>
                  <ul className="space-y-3">
                    {loan.conditions.map((condition, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-[14px] text-muted-foreground leading-relaxed">{condition}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8">
                <Button
                  className="flex-1 h-[52px] bg-primary hover:bg-primary/90 text-white rounded-[10px] text-base shadow-lg hover:shadow-xl transition-all"
                  onClick={() => {
                    onClose();
                    onNavigate('application');
                  }}
                >
                  {t('cta_submit_loan')}
                </Button>
                <Button
                  className="flex-1 h-[52px] bg-secondary/10 hover:bg-secondary/20 text-secondary border border-secondary/20 rounded-[10px] text-base"
                  variant="outline"
                  onClick={() => {
                    onClose();
                    onNavigate('calculator');
                  }}
                >
                  {t('nav_calculator')}
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
