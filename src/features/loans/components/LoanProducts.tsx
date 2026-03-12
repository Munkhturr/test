import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { LoanCard } from '@/features/loans/components/LoanCard';
import { ImageWithFallback } from '@/shared/components/figma/ImageWithFallback';
import { LoanDetail } from '@/features/loans/components/LoanDetailModal';
import { SEO } from '@/shared/components/SEO';

type Page = 'home' | 'about' | 'products' | 'calculator' | 'application' | 'contact' | 'faq' | 'reports' | 'languages' | 'news-detail' | 'car-loan' | 'consumer-loan' | 'business-loan' | 'trust-services';

interface LoanProductsProps {
  onNavigate: (page: Page) => void;
}

type LoanCategory = 'all' | 'loan';

export function LoanProducts({ onNavigate }: LoanProductsProps) {
  const [activeCategory, setActiveCategory] = useState<LoanCategory>('all');

  const loanProducts: LoanDetail[] = [
    {
      id: '1',
      title: 'Автомашины зээл',
      description: 'Гаальтай болон дугаартай автомашин авах зээл',
      interestRate: '2.5% - 3.0%',
      term: '12-48 сар',
      maxAmount: 'Автомашины үнийн 60%',
      badges: ['Шуурхай', 'Уян хатан'],
      category: 'loan',
      requirements: [
        'Зээлийн түүх: Зээлийн муу түүхгүй байх',
        'Төлбөрийн чадвар: Цалингийн эсвэл бизнесийн орлоготой байх',
        'Хамтран зээлдэгч: Гэр бүлийн гишүүн байх',
        'Оршин суугаа хаяг: Тодорхой оршин суудаг хаягтай байх',
        'Банкны дансны хуулга (12 сар)',
        'Нийгмийн даатгалын лавлагаа (emongolia 2 жил)',
        'Бусад лавлагаа (emongolia)',
      ],
      conditions: [
        'Зээлийн зориулалт: Гаальтай болон дугаартай автомашин барьцаалах',
        'Зээлийн хэмжээ: Автомашины үнийн 60%',
        'Зээлийн хүү: 2.5% - 3.0%',
        'Зээлийн хугацаа: < 48 сар',
        'Урьдчилгаа: Автомашины үнийн 40%',
        'Эргэн төлөлтийн нөхцөл: Сар бүр тэнцүү төлөлттэй',
        'Даатгал: Албан журмын болон тээврийн хэрэгслийн даатгал хийгдэнэ',
      ],
    },
    {
      id: '2',
      title: 'Хэрэглээний зээл',
      description: 'Санхүүгийн гэнэтийн хэрэгцээнд зориулсан зээл',
      interestRate: '2.5% - 3.0%',
      term: '6-24 сар',
      maxAmount: '< 50 сая төгрөг',
      badges: ['Шуурхай', 'Барьцаатай'],
      category: 'loan',
      requirements: [
        'Зээлийн түүх: Зээлийн муу түүхгүй байх',
        'Төлбөрийн чадвар: Цалингийн эсвэл бизнесийн орлоготой байх',
        'Хамтран зээлдэгч: Гэр бүлийн гишүүн байх',
        'Оршин суугаа хаяг: Тодорхой оршин суудаг хаягтай байх',
        'Банкны дансны хуулга (12 сар)',
        'Нийгмийн даатгалын лавлагаа (emongolia 2 жил)',
        'Бусад лавлагаа (emongolia)',
      ],
      conditions: [
        'Зээлийн зориулалт: Санхүүгийн гэнэтийн хэрэгцээнд',
        'Зээлийн хэмжээ: < 50 сая төгрөг',
        'Зээлийн хүү: 2.5% - 3.0%',
        'Зээлийн хугацаа: 24 сар',
        'Барьцаа хөрөнгө: Автомашин',
        'Даатгал: Албан журмын болон тээврийн хэрэгслийн даатгал хийгдэнэ',
      ],
    },
    {
      id: '3',
      title: 'Бизнесийн зээл',
      description: 'Жижиг бизнес эрхлэгчийн бизнесийн үйл ажиллагаанд зориулсан зээл',
      interestRate: '2.8% - 3.0%',
      term: '6-18 сар',
      maxAmount: '< 20 сая төгрөг',
      badges: ['Бизнес', 'Уян хатан'],
      category: 'loan',
      requirements: [
        'Зээлийн түүх: Зээлийн муу түүхгүй байх',
        'Төлбөрийн чадвар: Цалингийн эсвэл бизнесийн орлоготой байх',
        'Барьцаа хөрөнгө: Автомашин',
        'Шүүхийн журмаар шийдвэрлүүлж буй аливаа асуудалгүй байх',
        'Банкны дансны хуулга (6 сар)',
        'Нийгмийн даатгалын лавлагаа (emongolia 2 жил)',
        'Бусад лавлагаа (emongolia)',
      ],
      conditions: [
        'Зээлийн зориулалт: Жижиг бизнес эрхлэгчийн бизнесийн үйл ажиллагаанд',
        'Зээлийн хэмжээ: < 20 сая төгрөг',
        'Зээлийн хүү: 2.8% - 3.0%',
        'Зээлийн хугацаа: 18 сар',
        'Барьцаа хөрөнгө: Автомашин',
        'Даатгал: Албан журмын болон тээврийн хэрэгслийн даатгал хийгдэнэ',
      ],
    },
  ];

  const categories = [
    { id: 'all' as LoanCategory, label: 'Бүгд' },
    { id: 'loan' as LoanCategory, label: '��үтээгдэхүүн үйлчилгээ' },
  ];

  const filteredProducts = activeCategory === 'all'
    ? loanProducts
    : loanProducts.filter((loan) => loan.category === activeCategory);

  return (
    <div>
      <SEO
        title="Бүтээгдэхүүн үйлчилгээ"
        description="Энх Файнанс ББСБ бүтээгдэхүүн үйлчилгээ - Автомашины зээл, хэрэглээний зээл, бизнесийн зээл, итгэлцлийн үйлчилгээ. Таны хэрэгцээнд тохирсон зээл."
        keywords="ББСБ бүтээгдэхүүн, Энх Файнанс үйлчилгээ, зээлийн төрөл, loan products Mongolia, санхүүгийн үйлчилгээ"
        url="https://www.enkhfinance.mn/products"
      />
      {/* Page Header */}
      <section className="bg-gradient-to-br from-accent to-background py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-foreground mb-4">Бүтээгдэхүүн үйлчилгээ</h1>
            <p className="text-muted-foreground leading-relaxed">
              Таны хэрэгцээнд тохирсон зээлийн бүтээгдэхүүнээ сонгоорой. Бид танд олон төрлийн 
              санхүүгийн шийдлүүдийг санал болгож байна.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="bg-background border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 py-4 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  activeCategory === category.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-accent text-foreground hover:bg-accent/80'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((loan) => {
              const targetPage: Page = loan.id === '1' ? 'car-loan' : loan.id === '2' ? 'consumer-loan' : loan.id === '3' ? 'business-loan' : 'products';
              return (
                <LoanCard
                  key={loan.id}
                  title={loan.title}
                  description={loan.description}
                  interestRate={loan.interestRate}
                  term={loan.term}
                  maxAmount={loan.maxAmount}
                  badges={loan.badges}
                  onViewDetails={() => onNavigate(targetPage)}
                  onApply={() => onNavigate(targetPage)}
                />
              );
            })}
          </div>
        </div>
      </section>


    </div>
  );
}