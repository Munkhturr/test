import { LoanProduct, LocalizedString } from '@/features/loans/data/loanProducts';
import { Card, CardContent } from '@/shared/components/ui/card';

interface ProductTermsProps {
  terms: LoanProduct['terms'];
  language: keyof LocalizedString;
  productId?: string; // Optional product ID to determine if it's trust services
}

export default function ProductTerms({ terms, language, productId }: ProductTermsProps) {
  const labels = {
    mn: {
      interestRate: productId === 'trust-services' ? 'Итгэлцлийн үр шим' : 'Хүүгийн хувь',
      loanAmount: productId === 'trust-services' ? 'Итгэлцлийн хэмжээ' : 'Зээлийн дүн',
      term: productId === 'trust-services' ? 'Итгэлцлийн хугацаа' : 'Зээлийн хугацаа',
      processingTime: 'Шийдвэрлэх хугацаа',
      months: 'сар',
      downPayment: 'Урьдчилгаа',
    },
    en: {
      interestRate: productId === 'trust-services' ? 'Trust Yield' : 'Interest Rate',
      loanAmount: productId === 'trust-services' ? 'Trust Amount' : 'Loan Amount',
      term: productId === 'trust-services' ? 'Trust Term' : 'Loan Term',
      processingTime: 'Processing Time',
      months: 'months',
      downPayment: 'Down Payment',
    },
    ru: {
      interestRate: productId === 'trust-services' ? 'Доходность' : 'Процентная ставка',
      loanAmount: productId === 'trust-services' ? 'Сумма траста' : 'Сумма кредита',
      term: productId === 'trust-services' ? 'Срок траста' : 'Срок кредита',
      processingTime: 'Время обработки',
      months: 'мес',
      downPayment: 'Первоначальный взнос',
    }
  };

  const t = labels[language];

  const termDisplay = terms.minTerm === terms.maxTerm 
    ? `${terms.minTerm} ${t.months}` 
    : `${terms.minTerm} - ${terms.maxTerm} ${t.months}`;

  const items = [
    { label: t.interestRate, value: terms.interestRateRange },
    { label: t.loanAmount, value: terms.maxAmountDisplay || `${terms.minAmount} - ${terms.maxAmount}` },
    { label: t.term, value: termDisplay },
  ];

  if (terms.processingTime) {
    items.push({ label: t.processingTime, value: terms.processingTime });
  }

  if (terms.downPayment) {
    const downPaymentDisplay = productId === 'car-loan' ? 'Автомашины үнийн 40%' : `${terms.downPayment}%`;
    items.push({ label: t.downPayment, value: downPaymentDisplay });
  }

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item, index) => (
            <Card key={index} className="border-none shadow-sm bg-background">
              <CardContent className="p-6 text-center">
                <p className="text-sm text-muted-foreground mb-2">{item.label}</p>
                <p className="text-lg font-bold text-primary">{item.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}