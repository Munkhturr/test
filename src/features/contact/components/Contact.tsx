import { MapPin, Phone, Mail, Clock, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { Textarea } from '@/shared/components/ui/textarea';
import { ImageWithFallback } from '@/shared/components/figma/ImageWithFallback';
import { useLanguage } from '@/shared/contexts/LanguageContext';
import { contactData } from '@/features/contact/data/contactData';
import { SEO } from '@/shared/components/SEO';
import { submitContactForm, sendContactEmail } from '@/features/contact/services/contact';

export function Contact() {
  const { t, locale, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = t('form_required') || 'Required';
    if (!formData.phone.trim()) {
      errors.phone = t('form_required') || 'Required';
    } else if (!/^\+?976?\d{8}$/.test(formData.phone.replace(/\s/g, ''))) {
      errors.phone = language === 'mn' ? 'Утасны дугаар буруу байна' : 'Invalid phone number';
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = language === 'mn' ? 'Имэйл хаяг буруу байна' : 'Invalid email';
    }
    if (!formData.message.trim()) errors.message = t('form_required') || 'Required';
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const contactData = {
        name: formData.name,
        phone: formData.phone,
        email: formData.email || undefined,
        message: formData.message,
      };
      await submitContactForm(contactData);
      sendContactEmail(contactData);
      setSubmitted(true);
      setFormData({ name: '', phone: '', email: '', message: '' });
      setValidationErrors({});
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : language === 'mn' ? 'Алдаа гарлаа. Дахин оролдоно уу.' : 'Something went wrong. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Initialize with first branch
  const [selectedBranchIndex, setSelectedBranchIndex] = useState(0);
  const selectedBranch = contactData.branches[selectedBranchIndex];

  return (
    <div>
      <SEO
        title="Холбоо барих"
        description="Энх Файнанс ББСБ холбоо барих - Утас: 90067979, Имэйл: enkhfinance@gmail.com. Улаанбаатар хот, Хан-Уул дүүрэг, Вега сити хотхон. Ажлын цаг: Даваа-Баасан 09:00-18:00"
        keywords="Энх Файнанс холбоо барих, ББСБ хаяг, Enkh Finance contact, банк бус санхүү утас, зээлийн зөвлөгөө"
        url="https://www.enkhfinance.mn/contact"
      />
      {/* Page Header */}
      <section className="bg-gradient-to-br from-accent to-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-foreground mb-4">{contactData.title[locale]}</h1>
            <p className="text-gray-600 leading-relaxed">
              {contactData.description[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-accent w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-foreground mb-2">{contactData.cards.phone[locale]}</h3>
              <div className="text-muted-foreground">
                <p>{contactData.phone}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-accent w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-foreground mb-2">{contactData.cards.email[locale]}</h3>
              <div className="text-muted-foreground">
                <p>{contactData.email}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-accent w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-foreground mb-2">{contactData.cards.hours[locale]}</h3>
              <div className="text-muted-foreground">
                <p>{contactData.cards.days[locale]}</p>
                <p>{contactData.workingHours}</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto mb-16">
            <h2 className="text-foreground text-center mb-8">
              {locale === 'mn' ? 'Бидэнтэй холбогдох' : locale === 'ru' ? 'Связаться с нами' : 'Get in Touch'}
            </h2>

            {submitted ? (
              <div className="text-center p-8 bg-success/10 border border-success/20 rounded-xl">
                <CheckCircle2 className="h-12 w-12 text-success mx-auto mb-4" />
                <h3 className="text-primary mb-2">
                  {locale === 'mn' ? 'Амжилттай илгээгдлээ!' : locale === 'ru' ? 'Успешно отправлено!' : 'Successfully sent!'}
                </h3>
                <p className="text-muted-foreground">
                  {locale === 'mn' ? 'Бид тантай удахгүй холбогдох болно.' : locale === 'ru' ? 'Мы свяжемся с вами в ближайшее время.' : 'We will contact you shortly.'}
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setSubmitted(false)}
                >
                  {locale === 'mn' ? 'Дахин илгээх' : locale === 'ru' ? 'Отправить снова' : 'Send Another'}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 bg-white rounded-xl border border-gray-200 p-8">
                <div className="grid gap-2">
                  <Label>{locale === 'mn' ? 'Нэр' : locale === 'ru' ? 'Имя' : 'Name'} *</Label>
                  <Input
                    className="h-12"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (validationErrors.name) setValidationErrors(prev => { const n = {...prev}; delete n.name; return n; });
                    }}
                  />
                  {validationErrors.name && <p className="text-sm text-destructive">{validationErrors.name}</p>}
                </div>
                <div className="grid gap-2">
                  <Label>{locale === 'mn' ? 'Утас' : locale === 'ru' ? 'Телефон' : 'Phone'} *</Label>
                  <Input
                    type="tel"
                    className="h-12"
                    placeholder="+976 9999 9999"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (validationErrors.phone) setValidationErrors(prev => { const n = {...prev}; delete n.phone; return n; });
                    }}
                  />
                  {validationErrors.phone && <p className="text-sm text-destructive">{validationErrors.phone}</p>}
                </div>
                <div className="grid gap-2">
                  <Label>{locale === 'mn' ? 'Имэйл' : locale === 'ru' ? 'Эл. почта' : 'Email'}</Label>
                  <Input
                    type="email"
                    className="h-12"
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (validationErrors.email) setValidationErrors(prev => { const n = {...prev}; delete n.email; return n; });
                    }}
                  />
                  {validationErrors.email && <p className="text-sm text-destructive">{validationErrors.email}</p>}
                </div>
                <div className="grid gap-2">
                  <Label>{locale === 'mn' ? 'Мессеж' : locale === 'ru' ? 'Сообщение' : 'Message'} *</Label>
                  <Textarea
                    className="min-h-[120px]"
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (validationErrors.message) setValidationErrors(prev => { const n = {...prev}; delete n.message; return n; });
                    }}
                  />
                  {validationErrors.message && <p className="text-sm text-destructive">{validationErrors.message}</p>}
                </div>

                {submitError && (
                  <div className="flex items-center gap-2 p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive">
                    <AlertCircle className="h-5 w-5 flex-shrink-0" />
                    <p className="text-sm">{submitError}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 bg-primary hover:bg-primary/90 text-white"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {locale === 'mn' ? 'Илгээж байна...' : 'Sending...'}
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      {locale === 'mn' ? 'Илгээх' : locale === 'ru' ? 'Отправить' : 'Send'}
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Branch Image Display */}
            <div className="h-full min-h-[400px] relative group rounded-xl overflow-hidden shadow-lg">
              <ImageWithFallback
                key={selectedBranch.name[locale]}
                src={selectedBranch.image}
                alt={selectedBranch.name[locale]}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <h2 className="text-white text-3xl font-bold mb-2">{selectedBranch.name[locale]}</h2>
                <p className="text-white/90 text-lg">{selectedBranch.address[locale]}</p>
              </div>
            </div>

            {/* Branches List */}
            <div>
              <h2 className="text-foreground mb-6">{contactData.branchesTitle[locale]}</h2>
              <div className="space-y-4">
                {contactData.branches.map((branch, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedBranchIndex(index)}
                    className={`bg-white rounded-xl border p-6 transition-all cursor-pointer ${
                      index === selectedBranchIndex
                        ? 'border-primary ring-2 ring-primary/10 shadow-lg scale-[1.02]'
                        : 'border-gray-200 hover:border-primary/50 hover:shadow-md'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className={`font-semibold text-lg ${
                        index === selectedBranchIndex ? 'text-primary' : 'text-foreground'
                      }`}>
                        {branch.name[locale]}
                      </h3>
                      {index === selectedBranchIndex && (
                        <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full font-medium">
                          {contactData.selected[locale]}
                        </span>
                      )}
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <MapPin className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
                          index === selectedBranchIndex ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                        <span className="text-muted-foreground text-sm">{branch.address[locale]}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className={`h-5 w-5 flex-shrink-0 ${
                          index === selectedBranchIndex ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                        <span className="text-muted-foreground text-sm">{branch.phone}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className={`h-5 w-5 flex-shrink-0 ${
                          index === selectedBranchIndex ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                        <span className="text-muted-foreground text-sm">{branch.hours[locale]}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}