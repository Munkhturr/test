import { LocalizedString } from '@/features/loans/data/loanProducts';

interface ProductProcessProps {
  steps: LocalizedString[];
  language: keyof LocalizedString;
  embedded?: boolean;
}

export default function ProductProcess({ steps, language, embedded = false }: ProductProcessProps) {
  const content = (
    <div className={embedded ? "" : "container mx-auto px-4 sm:px-6 lg:px-8"}>
      {!embedded && (
        <h2 className="text-2xl font-bold mb-12 text-center">
          {language === 'mn' ? 'Зээл авах үе шат' : language === 'ru' ? 'Процесс получения' : 'Application Process'}
        </h2>
      )}
      
      <div className="relative w-full">
        {/* Line connecting steps (desktop) */}
        <div className="hidden md:block absolute top-6 left-0 w-full h-0.5 bg-border -z-10" />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 md:gap-4">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center relative">
              <div className="w-12 h-12 rounded-full bg-background border-2 border-primary flex items-center justify-center font-bold text-primary mb-4 z-10 flex-shrink-0">
                {index + 1}
              </div>
              <p className="font-medium break-words w-full px-2">{step[language]}</p>
            </div>
          ))}
        </div>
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