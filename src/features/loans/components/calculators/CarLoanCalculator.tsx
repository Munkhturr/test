import { useState, useEffect } from 'react';
import { Slider } from '@/shared/components/ui/slider';
import { Input } from '@/shared/components/ui/input';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Label } from '@/shared/components/ui/label';
import { calculateMonthlyPayment, calculateTotals, calculateLoanAmount } from '@/features/loans/utils/loanCalculations';
import { LocalizedString } from '@/features/loans/data/loanProducts';

interface CarLoanCalculatorProps {
  terms: {
    interestRate: number;
    minAmount: number;
    maxAmount: number;
    minTerm: number;
    maxTerm: number;
    downPayment?: number;
  };
  language: keyof LocalizedString;
  onApply?: () => void;
}

export default function CarLoanCalculator({ terms, language, onApply }: CarLoanCalculatorProps) {
  const [vehiclePrice, setVehiclePrice] = useState<number>(20000000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(terms.downPayment || 20);
  const [months, setMonths] = useState<number>(36);
  const [interestRate, setInterestRate] = useState<number>(terms.interestRate);
  
  const [loanAmount, setLoanAmount] = useState<number>(0);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(0);
  const [totalPayment, setTotalPayment] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);

  useEffect(() => {
    const principal = calculateLoanAmount(vehiclePrice, downPaymentPercent);
    setLoanAmount(principal);
    
    const payment = calculateMonthlyPayment(principal, interestRate, months);
    setMonthlyPayment(payment);
    
    const totals = calculateTotals(payment, months, principal);
    setTotalPayment(totals.totalPayment);
    setTotalInterest(totals.totalInterest);
  }, [vehiclePrice, downPaymentPercent, months, interestRate, terms.interestRate]);

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('mn-MN', { style: 'decimal', maximumFractionDigits: 0 }).format(amount) + ' ₮';
  };

  const labels = {
    mn: {
      title: 'Зээлийн тооцоолуур',
      vehiclePrice: 'Машины үнэ',
      downPayment: 'Урьдчилгаа',
      term: 'Хугацаа (сар)',
      interestRate: 'Хүү (сарын)',
      loanAmount: 'Зээлийн дүн',
      monthlyPayment: 'Сарын төлбөр',
      totalPayment: 'Нийт төлбөр',
      totalInterest: 'Нийт хүү',
      apply: 'Зээлийн хүсэлт илгээх',
      months: 'сар'
    },
    en: {
      title: 'Loan Calculator',
      vehiclePrice: 'Vehicle Price',
      downPayment: 'Down Payment',
      term: 'Term (months)',
      interestRate: 'Interest Rate (monthly)',
      loanAmount: 'Loan Amount',
      monthlyPayment: 'Monthly Payment',
      totalPayment: 'Total Payment',
      totalInterest: 'Total Interest',
      apply: 'Apply Now',
      months: 'months'
    },
    ru: {
      title: 'Кредитный калькулятор',
      vehiclePrice: 'Цена автомобиля',
      downPayment: 'Первоначальный взнос',
      term: 'Срок (месяцы)',
      interestRate: 'Процентная ставка (мес.)',
      loanAmount: 'Сумма кредита',
      monthlyPayment: 'Ежемесячный платеж',
      totalPayment: 'Общая выплата',
      totalInterest: 'Общий процент',
      apply: 'Подать заявку',
      months: 'месяцев'
    }
  };

  const t = labels[language] || labels.mn;

  return (
    <Card className="w-full bg-card/50 backdrop-blur-sm border-border/50">
      <CardHeader>
        <CardTitle>{t.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>{t.vehiclePrice}</Label>
            <div className="flex gap-2">
              <Input 
                type="text" 
                value={vehiclePrice.toLocaleString()} 
                onChange={(e) => {
                  const value = e.target.value.replace(/,/g, '');
                  if (value === '') {
                    setVehiclePrice(0);
                  } else if (!isNaN(Number(value))) {
                    setVehiclePrice(Number(value));
                  }
                }}
                className="text-right"
              />
            </div>
            <Slider 
              className="[&_[data-slot=slider-track]]:bg-primary/20"
              value={[vehiclePrice]} 
              min={terms.minAmount * 1.5} // Approx logic
              max={terms.maxAmount * 2} 
              step={500000}
              onValueChange={(vals) => setVehiclePrice(vals[0])}
            />
          </div>

          <div className="space-y-2">
            <Label>{t.downPayment} ({downPaymentPercent}%)</Label>
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>{formatMoney(vehiclePrice * downPaymentPercent / 100)}</span>
            </div>
            <Slider 
              className="[&_[data-slot=slider-track]]:bg-primary/20"
              value={[downPaymentPercent]} 
              min={10} 
              max={90} 
              step={5}
              onValueChange={(vals) => setDownPaymentPercent(vals[0])}
            />
          </div>

          <div className="space-y-2">
            <Label>{t.term}: {months} {t.months}</Label>
            <Slider 
              className="[&_[data-slot=slider-track]]:bg-primary/20"
              value={[months]} 
              min={terms.minTerm} 
              max={terms.maxTerm} 
              step={1}
              onValueChange={(vals) => setMonths(vals[0])}
            />
          </div>

          <div className="space-y-2">
            <Label>{t.interestRate}: {(interestRate / 12).toFixed(1)}%</Label>
            <Slider 
              className="[&_[data-slot=slider-track]]:bg-primary/20"
              value={[interestRate / 12]} 
              min={2.9} 
              max={4.0} 
              step={0.1}
              onValueChange={(vals) => setInterestRate(vals[0] * 12)}
            />
          </div>
        </div>

        <div className="p-4 bg-muted/50 rounded-lg space-y-3 border border-border/50">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">{t.loanAmount}</span>
            <span className="font-medium">{formatMoney(loanAmount)}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">{t.totalInterest}</span>
            <span className="font-medium">{formatMoney(totalInterest)}</span>
          </div>
          <div className="pt-2 border-t border-border/50 flex justify-between items-center">
            <span className="font-semibold text-primary">{t.monthlyPayment}</span>
            <span className="font-bold text-xl text-primary">{formatMoney(monthlyPayment)}</span>
          </div>
        </div>

        <Button className="w-full" size="lg" onClick={onApply}>
          {t.apply}
        </Button>
      </CardContent>
    </Card>
  );
}