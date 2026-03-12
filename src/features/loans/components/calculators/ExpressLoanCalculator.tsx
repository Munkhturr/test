import { useState, useEffect } from 'react';
import { Slider } from '@/shared/components/ui/slider';
import { Input } from '@/shared/components/ui/input';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Label } from '@/shared/components/ui/label';
import { calculateMonthlyPayment, calculateTotals } from '@/features/loans/utils/loanCalculations';
import { LocalizedString } from '@/features/loans/data/loanProducts';

interface ExpressLoanCalculatorProps {
  terms: {
    interestRate: number;
    minAmount: number;
    maxAmount: number;
    minTerm: number;
    maxTerm: number;
  };
  language: keyof LocalizedString;
}

export default function ExpressLoanCalculator({ terms, language }: ExpressLoanCalculatorProps) {
  const [amount, setAmount] = useState<number>(1000000);
  const [months, setMonths] = useState<number>(3);
  const [interestRate, setInterestRate] = useState<number>(terms.interestRate);
  
  const [monthlyPayment, setMonthlyPayment] = useState<number>(0);
  const [totalPayment, setTotalPayment] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);

  useEffect(() => {
    const payment = calculateMonthlyPayment(amount, interestRate, months);
    setMonthlyPayment(payment);
    
    const totals = calculateTotals(payment, months, amount);
    setTotalPayment(totals.totalPayment);
    setTotalInterest(totals.totalInterest);
  }, [amount, months, interestRate, terms.interestRate]);

  const formatMoney = (val: number) => {
    return new Intl.NumberFormat('mn-MN', { style: 'decimal', maximumFractionDigits: 0 }).format(val) + ' ₮';
  };

  const labels = {
    mn: {
      title: 'Шуурхай зээл тооцоолуур',
      amount: 'Зээлийн дүн',
      term: 'Хугацаа (сар)',
      interestRate: 'Хүү (сарын)',
      monthlyPayment: 'Сарын төлбөр',
      totalPayment: 'Нийт төлбөр',
      totalInterest: 'Нийт хүү',
      apply: 'Зээлийн хүсэлт илгээх',
      months: 'сар'
    },
    en: {
      title: 'Express Loan Calculator',
      amount: 'Loan Amount',
      term: 'Term (months)',
      interestRate: 'Interest Rate (monthly)',
      monthlyPayment: 'Monthly Payment',
      totalPayment: 'Total Payment',
      totalInterest: 'Total Interest',
      apply: 'Apply Now',
      months: 'months'
    },
    ru: {
      title: 'Калькулятор экспресс-кредита',
      amount: 'Сумма кредита',
      term: 'Срок (месяцы)',
      interestRate: 'Процентная ставка (мес.)',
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
            <Label>{t.amount}</Label>
            <div className="flex gap-2">
              <Input 
                type="text" 
                value={amount.toLocaleString()} 
                onChange={(e) => {
                  const value = e.target.value.replace(/,/g, '');
                  if (value === '') {
                    setAmount(0);
                  } else if (!isNaN(Number(value))) {
                    setAmount(Number(value));
                  }
                }}
                className="text-right"
              />
            </div>
            <Slider 
              className="[&_[data-slot=slider-track]]:bg-primary/20"
              value={[amount]} 
              min={terms.minAmount} 
              max={terms.maxAmount} 
              step={100000}
              onValueChange={(vals) => setAmount(vals[0])}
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
              min={2.5} 
              max={4.0} 
              step={0.1}
              onValueChange={(vals) => setInterestRate(vals[0] * 12)}
            />
          </div>
        </div>

        <div className="p-4 bg-muted/50 rounded-lg space-y-3 border border-border/50">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">{t.totalInterest}</span>
            <span className="font-medium">{formatMoney(totalInterest)}</span>
          </div>
          <div className="pt-2 border-t border-border/50 flex justify-between items-center">
            <span className="font-semibold text-primary">{t.monthlyPayment}</span>
            <span className="font-bold text-xl text-primary">{formatMoney(monthlyPayment)}</span>
          </div>
        </div>

        <Button className="w-full" size="lg">
          {t.apply}
        </Button>
      </CardContent>
    </Card>
  );
}