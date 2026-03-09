import { HelpCircle } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/components/ui/accordion';
import { useLanguage } from '@/shared/contexts/LanguageContext';
import { faqData } from '@/features/about/data/faqData';

export function FAQ() {
  const { locale } = useLanguage();

  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-accent to-background py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <HelpCircle className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-foreground mb-4">{faqData.title[locale]}</h1>
            <p className="text-muted-foreground leading-relaxed">
              {faqData.subtitle[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            {faqData.categories.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h2 className="text-foreground mb-6">{category.category[locale]}</h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {category.questions.map((faq, questionIndex) => (
                    <AccordionItem
                      key={questionIndex}
                      value={`${categoryIndex}-${questionIndex}`}
                      className="bg-card rounded-xl border border-border px-6"
                    >
                      <AccordionTrigger className="text-left hover:no-underline">
                        <span className="text-foreground">{faq.question[locale]}</span>
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="text-muted-foreground leading-relaxed pt-2">
                          {faq.answer[locale]}
                        </p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-accent/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-foreground mb-4">{faqData.cta.title[locale]}</h2>
            <p className="text-muted-foreground mb-8">
              {faqData.cta.description[locale]}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="tel:+97690067979">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  {faqData.cta.callButton[locale]}
                </Button>
              </a>
              <a href="mailto:enkhfinance@gmail.com">
                <Button size="lg" variant="outline">
                  {faqData.cta.emailButton[locale]}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}