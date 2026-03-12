import { useState } from 'react';
import { Calculator, TrendingUp, PieChart } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select';
import { SEO } from '@/shared/components/SEO';

export function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState('10000000');
  const [loanTerm, setLoanTerm] = useState('12');
  const [loanType, setLoanType] = useState('auto');
  const [calculated, setCalculated] = useState(false);
  const [results, setResults] = useState({
    monthlyPayment: 0,
    totalPayment: 0,
    totalInterest: 0,
    interestRate: 0,
  });

  // Updated loan types based on provided content
  // Rates are MONTHLY rates based on NBFI standards (2.5% - 4.0%)
  const loanTypes = [
    { value: 'auto', label: 'Автомашины зээл', rate: 2.9 },
    { value: 'express', label: 'Шуурхай зээл', rate: 2.5 },
  ];

  const calculateLoan = () => {
    const amount = parseFloat(loanAmount);
    const term = parseInt(loanTerm);
    const selectedType = loanTypes.find((t) => t.value === loanType);
    // Use selected rate or default to auto loan rate
    const monthlyRate = (selectedType ? selectedType.rate : 2.9) / 100;

    if (amount && term) {
      // Calculate monthly payment using loan formula: P = r * PV / (1 - (1 + r)^-n)
      // Where r is monthly rate, PV is present value (loan amount), n is term in months
      const payment = amount * (monthlyRate * Math.pow(1 + monthlyRate, term)) / 
                      (Math.pow(1 + monthlyRate, term) - 1);
      
      const total = payment * term;
      const interest = total - amount;

      setResults({
        monthlyPayment: payment,
        totalPayment: total,
        totalInterest: interest,
        interestRate: monthlyRate * 100, // Store as monthly rate for display
      });
      setCalculated(true);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('mn-MN').format(Math.round(value)) + '₮';
  };

  return (
    <div>
      <SEO
        title="Зээлийн тооцоолуур"
        description="Энх Файнанс ББСБ зээлийн тооцоолуур - Сарын төлбөр, нийт хүү, эргэн төлөлтийг урьдчилан тооцоол. Автомашины зээл, шуурхай зээлийн тооцоо."
        keywords="зээлийн тооцоолуур, loan calculator Mongolia, сарын төлбөр тооцоо, Энх Файнанс тооцоолуур, ББСБ калькулятор"
        url="https://www.enkhfinance.mn/calculator"
      />
      {/* Page Header */}
      <section className="bg-gradient-to-br from-accent/50 to-background py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Calculator className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-foreground mb-4">Зээлийн тооцоолуур</h1>
            <p className="text-muted-foreground leading-relaxed">
              Сарын төлбөр болон нийт төлөх дүнгээ урьдчилан тооцоолж, зээлийн төлөвлөгөө гаргаарай
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Input Form */}
              <div className="bg-card rounded-2xl shadow-lg border border-border p-8">
                <h2 className="text-foreground mb-6">Зээлийн мэдээлэл оруулах</h2>
                
                <div className="space-y-5">
                  <div>
                    <Label htmlFor="loanType">Зээлийн төрөл</Label>
                    <Select value={loanType} onValueChange={setLoanType}>
                      <SelectTrigger id="loanType">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {loanTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="loanAmount">Зээлийн хэмжээ (₮)</Label>
                    <Input
                      id="loanAmount"
                      type="text"
                      inputMode="numeric"
                      value={loanAmount ? Number(loanAmount).toLocaleString('en-US') : ''}
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^0-9]/g, '');
                        setLoanAmount(value);
                      }}
                      placeholder="10,000,000"
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      {loanAmount && formatCurrency(parseFloat(loanAmount))}
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="loanTerm">Хугацаа (сар)</Label>
                    <Input
                      id="loanTerm"
                      type="number"
                      value={loanTerm}
                      onChange={(e) => setLoanTerm(e.target.value)}
                      placeholder="12"
                      min="1"
                      max="240"
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      {loanTerm && `${loanTerm} сар (${(parseInt(loanTerm) / 12).toFixed(1)} жил)`}
                    </p>
                  </div>

                  <Button 
                    className="w-full bg-primary hover:bg-primary/90"
                    size="lg"
                    onClick={calculateLoan}
                  >
                    <Calculator className="mr-2 h-5 w-5" />
                    Тооцоолох
                  </Button>
                </div>

                <div className="mt-6 p-4 bg-accent/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>Анхааруулга:</strong> Энэ тооцоолуур нь зөвхөн ойролцоо жишээ тооцоо болно. 
                    Бодит зээлийн нөхцөл таны эрсдэлийн үнэлгээнээс хамаарч өөрчлөгдөж болно.
                  </p>
                </div>
              </div>

              {/* Results */}
              <div>
                {calculated ? (
                  <div className="space-y-6">
                    {/* Main Result Card */}
                    <div className="bg-gradient-to-br from-primary to-secondary text-white rounded-2xl shadow-lg p-8">
                      <div className="flex items-center gap-3 mb-6">
                        <TrendingUp className="h-6 w-6" />
                        <h3>Сарын төлбөр</h3>
                      </div>
                      <p className="text-5xl mb-2">
                        {formatCurrency(results.monthlyPayment)}
                      </p>
                      <p className="text-white/90">
                        {loanTerm} сарын турш сар бүр төлөх дүн
                      </p>
                    </div>

                    {/* Detailed Results */}
                    <div className="bg-card rounded-2xl shadow-lg border border-border p-8">
                      <div className="flex items-center gap-3 mb-6">
                        <PieChart className="h-6 w-6 text-primary" />
                        <h3 className="text-foreground">Дэлгэрэнгүй тооцоо</h3>
                      </div>

                      <div className="space-y-4">
                        <div className="flex justify-between py-3 border-b border-border">
                          <span className="text-muted-foreground">Зээлийн үндсэн дүн</span>
                          <span className="text-foreground">
                            {formatCurrency(parseFloat(loanAmount))}
                          </span>
                        </div>

                        <div className="flex justify-between py-3 border-b border-border">
                          <span className="text-muted-foreground">Нийт төлөх хүү</span>
                          <span className="text-secondary">
                            {formatCurrency(results.totalInterest)}
                          </span>
                        </div>

                        <div className="flex justify-between py-3 border-b border-border">
                          <span className="text-muted-foreground">Нийт төлөх дүн</span>
                          <span className="text-primary">
                            {formatCurrency(results.totalPayment)}
                          </span>
                        </div>

                        <div className="flex justify-between py-3 border-b border-border">
                          <span className="text-muted-foreground">Тооцоолсон сарын хүү</span>
                          <span className="text-foreground">
                            {results.interestRate.toFixed(1)}%
                          </span>
                        </div>

                        <div className="flex justify-between py-3">
                          <span className="text-muted-foreground">Зээлийн хугацаа</span>
                          <span className="text-foreground">
                            {loanTerm} сар ({(parseInt(loanTerm) / 12).toFixed(1)} жил)
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Breakdown Chart Representation */}
                    <div className="bg-card rounded-2xl shadow-lg border border-border p-8">
                      <h3 className="text-foreground mb-4">Төлбөрийн бүтэц</h3>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-muted-foreground">Үндсэн зээл</span>
                            <span className="text-foreground">
                              {((parseFloat(loanAmount) / results.totalPayment) * 100).toFixed(1)}%
                            </span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-3">
                            <div
                              className="bg-primary h-3 rounded-full"
                              style={{
                                width: `${(parseFloat(loanAmount) / results.totalPayment) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-muted-foreground">Хүү</span>
                            <span className="text-secondary">
                              {((results.totalInterest / results.totalPayment) * 100).toFixed(1)}%
                            </span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-3">
                            <div
                              className="bg-secondary h-3 rounded-full"
                              style={{
                                width: `${(results.totalInterest / results.totalPayment) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-card rounded-2xl shadow-lg border border-border p-12 text-center h-full flex flex-col items-center justify-center">
                    <div className="bg-muted w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Calculator className="h-10 w-10 text-muted-foreground" />
                    </div>
                    <h3 className="text-foreground mb-2">Тооцоо хийх бэлэн байна</h3>
                    <p className="text-muted-foreground">
                      Зүүн талын маягтыг бөглөөд "Тооцоолох" товчийг дарна уу
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl border border-border p-8">
              <h2 className="text-foreground mb-6">Зээлийн тооцоололд анхаарах зүйлс</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <strong>1. Сарын төлбөр:</strong> Сар бүр төлөх ёстой дүн. Энэ нь үндсэн зээл болон хүүгийн 
                  нийлбэр юм.
                </p>
                <p>
                  <strong>2. Сарын хүү:</strong> Зээлийн төрөл бүрт өөр өөр хүү байдаг. Таны эрсдэлийн 
                  үнэлгээнээс хамаарч бодит хүү өөрчлөгдөж болно.
                </p>
                <p>
                  <strong>3. Нийт төлөх дүн:</strong> Зээлийн хугацаанд төлөх нийт мөнгөн дүн. Энэ нь үндсэн 
                  зээл болон хүүгийн нийлбэр юм.
                </p>
                <p>
                  <strong>4. Урьдчилгаа төлбөр:</strong> Зарим зээлд урьдчилгаа төлбөр шаардлагатай байдаг. 
                  Энэ тооцоололд урьдчилгаа төлбөр оруулаагүй болно.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
