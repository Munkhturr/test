import { useState } from 'react';
import { Input } from '@/shared/components/ui/input';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Label } from '@/shared/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { LocalizedString } from '@/features/loans/data/loanProducts';

interface TrustServicesQuoteProps {
  language: keyof LocalizedString;
}

export default function TrustServicesQuote({ language }: TrustServicesQuoteProps) {
  const labels = {
    mn: {
      title: 'Итгэлцлийн тооцоолуур',
      serviceType: 'Үйлчилгээний төрөл',
      amount: 'Байршуулах дүн (төгрөг)',
      term: 'Хугацаа (сар)',
      name: 'Таны нэр',
      phone: 'Утасны дугаар',
      request: 'Санал авах',
      types: {
        standard: 'Энгийн итгэлцэл',
        highYield: 'Өндөр өгөөжтэй',
        flexible: 'Уян хатан'
      }
    },
    en: {
      title: 'Trust Service Quote',
      serviceType: 'Service Type',
      amount: 'Investment Amount',
      term: 'Term (months)',
      name: 'Your Name',
      phone: 'Phone Number',
      request: 'Request Quote',
      types: {
        standard: 'Standard Trust',
        highYield: 'High Yield',
        flexible: 'Flexible'
      }
    },
    ru: {
      title: 'Калькулятор доверительного управления',
      serviceType: 'Тип услуги',
      amount: 'Сумма инвестиций',
      term: 'Срок (месяцы)',
      name: 'Ваше имя',
      phone: 'Номер телефона',
      request: 'Запросить предложение',
      types: {
        standard: 'Стандартный траст',
        highYield: 'Высокая доходность',
        flexible: 'Гибкий'
      }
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
            <Label>{t.serviceType}</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder={t.types.standard} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="standard">{t.types.standard}</SelectItem>
                <SelectItem value="highYield">{t.types.highYield}</SelectItem>
                <SelectItem value="flexible">{t.types.flexible}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>{t.amount}</Label>
            <Input type="number" placeholder="10,000,000" />
          </div>

          <div className="space-y-2">
            <Label>{t.term}</Label>
            <Input type="number" placeholder="12" />
          </div>

          <div className="space-y-2">
            <Label>{t.name}</Label>
            <Input type="text" />
          </div>

          <div className="space-y-2">
            <Label>{t.phone}</Label>
            <Input type="tel" />
          </div>
        </div>

        <Button className="w-full" size="lg">
          {t.request}
        </Button>
      </CardContent>
    </Card>
  );
}
