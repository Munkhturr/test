import { LoanProduct, LocalizedString } from '@/features/loans/data/loanProducts';
import { CheckCircle2 } from 'lucide-react';

interface ProductRequirementsProps {
  requirements: LoanProduct['requirements'];
  language: keyof LocalizedString;
  embedded?: boolean;
}

export default function ProductRequirements({ requirements, language, embedded = false }: ProductRequirementsProps) {
  const labels = {
    mn: {
      title: 'Тавигдах шаардлага',
      eligibility: 'Зээлдэгчид тавигдах шаардлага',
      documents: 'Бүрдүүлэх материал',
    },
    en: {
      title: 'Requirements',
      eligibility: 'Eligibility',
      documents: 'Required Documents',
    },
    ru: {
      title: 'Требования',
      eligibility: 'Требования к заемщику',
      documents: 'Необходимые документы',
    }
  };

  const t = labels[language];

  const content = (
    <div className={embedded ? "" : "container mx-auto px-4 sm:px-6 lg:px-8"}>
      {!embedded && <h2 className="text-2xl font-bold mb-12 text-center">{t.title}</h2>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div>
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 break-words">
            {t.eligibility}
          </h3>
          <ul className="space-y-4">
            {requirements.eligibility.map((req, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground break-words">{req[language]}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 break-words">
            {t.documents}
          </h3>
          <ul className="space-y-4">
            {requirements.documents.map((doc, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <span className="text-muted-foreground break-words">{doc[language]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section className="py-16 bg-muted/30">
      {content}
    </section>
  );
}