import { useState, useEffect } from 'react';
import { CheckCircle2, ArrowRight, ArrowLeft, FileText, Upload, Car, User, Building2, Phone, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { Checkbox } from '@/shared/components/ui/checkbox';
import { useLanguage } from '@/shared/contexts/LanguageContext';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/shared/components/ui/card';
import { loanProducts, LoanProduct, LocalizedString } from '@/features/loans/data/loanProducts';
import { submitLoanApplication, sendLoanApplicationEmail, type LoanApplicationData } from '@/features/loans/services/loanApplications';

type Page = 'home' | 'about' | 'products' | 'calculator' | 'application' | 'contact' | 'faq' | 'reports';

interface LoanApplicationProps {
  onNavigate: (page: Page) => void;
}

export function LoanApplication({ onNavigate }: LoanApplicationProps) {
  const { t, language } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<LoanProduct | null>(null);

  // Dynamic form data state
  const [formData, setFormData] = useState<Record<string, any>>({
    product: '',
    amount: '',
    term: '',
    lastName: '',
    firstName: '',
    register: '',
    dateOfBirth: '',
    gender: '',
    maritalStatus: '',
    hasCoBorrower: false,
    coLastName: '',
    coFirstName: '',
    company: '',
    employmentStatus: '',
    salary: '',
    carModel: '',
    carYear: '',
    carPrice: '',
    carDownPayment: '',
    phone: '',
    email: '',
    address: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [birthdayAutoFilled, setBirthdayAutoFilled] = useState(false);
  const [birthdayWarning, setBirthdayWarning] = useState<string | null>(null);
  const [autoFilledBirthday, setAutoFilledBirthday] = useState<string | null>(null);

  // Parse Mongolian РД to extract birthday
  function parseBirthdayFromRegister(register: string): string | null {
    const trimmed = register.trim();
    const match = trimmed.match(/^[А-ЯӨҮа-яөү]{2}(\d{2})(\d{2})(\d{2})\d{2}$/);
    if (!match) return null;

    const yearDigits = parseInt(match[1], 10);
    const monthDigits = parseInt(match[2], 10);
    const dayDigits = parseInt(match[3], 10);

    let year: number;
    let month: number;

    if (monthDigits > 20) {
      // Born 2000+
      month = monthDigits - 20;
      year = 2000 + yearDigits;
    } else {
      // Born before 2000
      month = monthDigits;
      year = 1900 + yearDigits;
    }

    if (month < 1 || month > 12 || dayDigits < 1 || dayDigits > 31) return null;

    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(dayDigits).padStart(2, '0')}`;
    return dateStr;
  }

  // Check if person is at least 18 years old
  function isAtLeast18(dateOfBirth: string): boolean {
    const birth = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age >= 18;
  }

  // Auto-fill birthday from РД
  useEffect(() => {
    const parsed = parseBirthdayFromRegister(formData.register);
    if (parsed) {
      setAutoFilledBirthday(parsed);
      setFormData(prev => ({ ...prev, dateOfBirth: parsed }));
      setBirthdayAutoFilled(true);
      setBirthdayWarning(null);
    } else {
      setAutoFilledBirthday(null);
      setBirthdayAutoFilled(false);
    }
  }, [formData.register]);

  const updateFormData = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
    // Clear validation error for this field on change
    if (validationErrors[field]) {
      setValidationErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Update selected product when product is selected
  useEffect(() => {
    if (formData.product) {
      const product = Object.values(loanProducts).find(p => p.id === formData.product);
      setSelectedProduct(product || null);
      
      // Reset to step 1 when product changes
      if (currentStep > 1) {
        setCurrentStep(1);
      }
    }
  }, [formData.product]);

  // Validate current step before moving forward
  const validateStep = (stepKey: string): boolean => {
    const errors: Record<string, string> = {};

    if (stepKey === 'product') {
      if (!formData.product) errors.product = t('form_required') || 'Required';
      if (selectedProduct && !formData.amount) errors.amount = t('form_required') || 'Required';
      if (selectedProduct && formData.amount) {
        const amount = Number(formData.amount);
        if (amount < selectedProduct.terms.minAmount || amount > selectedProduct.terms.maxAmount) {
          errors.amount = `${selectedProduct.terms.minAmount.toLocaleString()} - ${selectedProduct.terms.maxAmount.toLocaleString()} ₮`;
        }
      }
    }

    if (stepKey === 'personal') {
      if (!formData.lastName) errors.lastName = t('form_required') || 'Required';
      if (!formData.firstName) errors.firstName = t('form_required') || 'Required';
      if (formData.register) {
        const trimmedReg = formData.register.trim();
        if (!/^[А-ЯӨҮа-яөү]{2}\d{8}$/.test(trimmedReg)) {
          errors.register = language === 'mn' ? 'РД: АА12345678 форматтай байна' : 'Format: АА12345678';
        } else if (!parseBirthdayFromRegister(trimmedReg)) {
          errors.register = language === 'mn' ? 'Регистрийн дугаар буруу байна' : 'Invalid register number';
        }
      }
      if (formData.dateOfBirth && !isAtLeast18(formData.dateOfBirth)) {
        errors.dateOfBirth = language === 'mn' ? '18 наснаас дээш байх шаардлагатай' : 'Must be at least 18 years old';
      }
    }

    if (stepKey === 'vehicle') {
      if (formData.carYear) {
        const year = Number(formData.carYear);
        if (formData.carYear.length !== 4 || year < 1886 || year > new Date().getFullYear()) {
          errors.carYear = language === 'mn' ? `1886 - ${new Date().getFullYear()} оны хооронд байх ёстой` : `Must be between 1886 - ${new Date().getFullYear()}`;
        }
      }
    }

    if (stepKey === 'contact') {
      if (!formData.phone) errors.phone = t('form_required') || 'Required';
      if (formData.phone && !/^\+?976?\d{8}$/.test(formData.phone.replace(/\s/g, ''))) {
        errors.phone = language === 'mn' ? 'Утасны дугаар буруу байна' : 'Invalid phone number';
      }
      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = language === 'mn' ? 'Имэйл хаяг буруу байна' : 'Invalid email';
      }
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (!agreedToTerms || !selectedProduct) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const applicationData: LoanApplicationData = {
        productSlug: selectedProduct.slug,
        productName: selectedProduct.name[language as keyof LocalizedString],
        amount: Number(formData.amount),
        term: formData.term ? Number(formData.term) : undefined,
        lastName: formData.lastName,
        firstName: formData.firstName,
        register: formData.register || undefined,
        dateOfBirth: formData.dateOfBirth || undefined,
        gender: formData.gender || undefined,
        hasCoBorrower: formData.hasCoBorrower || false,
        coLastName: formData.coLastName || undefined,
        coFirstName: formData.coFirstName || undefined,
        company: formData.company || undefined,
        employmentStatus: formData.employmentStatus || undefined,
        salary: formData.salary ? Number(formData.salary) : undefined,
        carModel: formData.carModel || undefined,
        carYear: formData.carYear ? Number(formData.carYear) : undefined,
        carPrice: formData.carPrice ? Number(formData.carPrice) : undefined,
        carDownPayment: formData.carDownPayment ? Number(formData.carDownPayment) : undefined,
        phone: formData.phone,
        email: formData.email || undefined,
        address: formData.address || undefined,
      };

      await submitLoanApplication(applicationData);
      sendLoanApplicationEmail(applicationData);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'instant' });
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

  // Dynamic steps based on selected product
  const getDynamicSteps = () => {
    if (!selectedProduct) {
      // Default steps before product selection
      return [
        { number: 1, title: t('apply_step1'), key: 'product' },
      ];
    }

    const productSteps = selectedProduct.formConfig.steps.map((step, index) => {
      let translationKey = '';
      switch (step.stepKey) {
        case 'product':
          translationKey = 'apply_step1';
          break;
        case 'personal':
          translationKey = 'apply_step2';
          break;
        case 'employment':
          translationKey = 'apply_step3';
          break;
        case 'vehicle':
          translationKey = 'apply_step4';
          break;
        case 'documents':
          translationKey = 'apply_step5';
          break;
        case 'contact':
          translationKey = 'apply_step6';
          break;
        case 'review':
          translationKey = 'apply_step7';
          break;
        default:
          translationKey = 'apply_step1';
      }
      
      // Get the translation and extract the part after the colon
      const fullTranslation = t(translationKey);
      const descriptionPart = fullTranslation.includes(':') 
        ? fullTranslation.split(':').slice(1).join(':').trim() 
        : fullTranslation;
      
      // Construct title with correct sequential step number
      const stepLabel = language === 'mn' ? 'Алхам' : language === 'ru' ? 'Шаг' : 'Step';
      const title = `${stepLabel} ${index + 1}: ${descriptionPart}`;
      
      return {
        number: index + 1, // Use sequential numbering based on array index
        title,
        key: step.stepKey
      };
    });

    return productSteps;
  };

  const steps = getDynamicSteps();
  const currentStepKey = steps[currentStep - 1]?.key;

  // Get product name in current language
  const getProductName = (productId: string): string => {
    const product = Object.values(loanProducts).find(p => p.id === productId);
    if (!product) return productId;
    return product.name[language as keyof LocalizedString];
  };

  if (submitted) {
    return (
      <div>
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <div className="bg-success/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="h-10 w-10 text-success" />
              </div>
              <h1 className="text-primary mb-4">
                {t('apply_success').split('.')[0]}
              </h1>
              <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                {t('trust_fast_response')}
              </p>

              <div className="bg-card border border-border rounded-xl p-6 mb-8 shadow-sm">
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button
                    size="lg"
                    onClick={() => onNavigate('home')}
                    className="bg-primary hover:bg-primary/90 text-white"
                  >
                    {t('nav_home')}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary/5 to-secondary/5 py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-primary mb-4">{t('apply_title')}</h1>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {selectedProduct 
                ? selectedProduct.name[language as keyof LocalizedString]
                : t('apply_header')}
            </p>
          </div>
        </div>
      </section>

      {/* Progress Steps (Desktop) */}
      <section className="bg-card border-b border-border sticky top-20 z-40 hidden md:block">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center relative">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${
                      currentStep >= step.number
                        ? 'bg-primary border-primary text-white'
                        : 'bg-transparent border-border text-muted-foreground'
                    }`}
                  >
                    {currentStep > step.number ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <span className="font-semibold text-sm">{step.number}</span>
                    )}
                  </div>
                  <span className={`text-xs mt-2 absolute -bottom-6 w-32 text-center font-medium transition-colors ${
                    currentStep >= step.number ? 'text-primary' : 'text-muted-foreground'
                  }`}>
                    {step.title.split(':')[0]}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-4 transition-all duration-500 ${
                      currentStep > step.number ? 'bg-primary' : 'bg-border'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Progress Bar (Mobile) */}
      <section className="md:hidden bg-card border-b border-border sticky top-16 z-40 p-4">
        <div className="flex items-center justify-between mb-2">
           <span className="text-sm font-medium text-primary">{t('apply_step_label')} {currentStep} / {steps.length}</span>
           <span className="text-xs text-muted-foreground">{steps[currentStep - 1]?.title}</span>
        </div>
        <div className="h-2 bg-secondary/20 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-300" 
            style={{ width: `${(currentStep / steps.length) * 100}%` }} 
          />
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <Card className="border-border shadow-lg">
              <CardHeader className="border-b border-border bg-accent/10">
                <CardTitle className="text-xl text-primary flex items-center gap-2">
                  {currentStepKey === 'product' && <FileText className="w-5 h-5" />}
                  {currentStepKey === 'personal' && <User className="w-5 h-5" />}
                  {currentStepKey === 'employment' && <Building2 className="w-5 h-5" />}
                  {currentStepKey === 'vehicle' && <Car className="w-5 h-5" />}
                  {currentStepKey === 'documents' && <Upload className="w-5 h-5" />}
                  {currentStepKey === 'contact' && <Phone className="w-5 h-5" />}
                  {currentStepKey === 'review' && <CheckCircle2 className="w-5 h-5" />}
                  {steps[currentStep - 1]?.title}
                </CardTitle>
                <CardDescription>
                  {currentStepKey === 'product' && t('services_title')}
                  {currentStepKey === 'personal' && t('apply_step2')}
                  {currentStepKey === 'employment' && t('apply_income_info')}
                  {currentStepKey === 'vehicle' && t('apply_vehicle_details')}
                  {currentStepKey === 'documents' && t('apply_documents')}
                  {currentStepKey === 'contact' && t('contact_title')}
                  {currentStepKey === 'review' && t('footer_terms')}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="p-6 lg:p-8 space-y-6">
                {/* Step 1: Product Selection */}
                {currentStepKey === 'product' && (
                  <div className="space-y-4">
                    <div className="grid gap-2">
                      <Label>{t('nav_loan_products')}</Label>
                      <Select onValueChange={(v) => updateFormData('product', v)} value={formData.product}>
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder={t('nav_loan_products')} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="express-loan">{t('services_express_loan')}</SelectItem>
                          <SelectItem value="car-loan">{t('services_car_loan')}</SelectItem>
                          <SelectItem value="trust-services">{t('services_trust')}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {selectedProduct && (
                      <>
                        <div className="grid gap-2">
                          <Label>
                            {selectedProduct.id === 'trust-services' 
                              ? t('trust_amount')
                              : t('calc_loan_amount')}
                          </Label>
                          <Input 
                            type="text"
                            inputMode="numeric"
                            className="h-12" 
                            placeholder={`${selectedProduct.terms.minAmount.toLocaleString()} - ${selectedProduct.terms.maxAmount.toLocaleString()}`}
                            value={formData.amount ? Number(formData.amount).toLocaleString('en-US') : ''}
                            onChange={(e) => {
                              const value = e.target.value.replace(/[^0-9]/g, '');
                              updateFormData('amount', value);
                            }}
                          />
                          <p className="text-xs text-muted-foreground">
                            {language === 'mn' ? 'Хамгийн бага' : language === 'ru' ? 'Минимум' : 'Minimum'}: {selectedProduct.terms.minAmount.toLocaleString()} ₮ | 
                            {' '}{language === 'mn' ? 'Хамгийн их' : language === 'ru' ? 'Максимум' : 'Maximum'}: {selectedProduct.terms.maxAmount.toLocaleString()} ₮
                          </p>
                        </div>
                        <div className="grid gap-2">
                          <Label>
                            {selectedProduct.id === 'trust-services'
                              ? (language === 'mn' ? 'Итгэлцлийн хугацаа' : language === 'ru' ? 'Срок траста' : 'Trust Term')
                              : t('calc_loan_term')}
                          </Label>
                          {selectedProduct.terms.minTerm === selectedProduct.terms.maxTerm ? (
                            <Input
                              type="text"
                              className="h-12"
                              value={`${selectedProduct.terms.minTerm} ${t('form_months')}`}
                              disabled
                            />
                          ) : (
                            <Select onValueChange={(v) => updateFormData('term', v)} value={formData.term}>
                              <SelectTrigger className="h-12">
                                <SelectValue placeholder={t('calc_loan_term')} />
                              </SelectTrigger>
                              <SelectContent>
                                {Array.from(
                                  { length: (selectedProduct.terms.maxTerm - selectedProduct.terms.minTerm) / 6 + 1 },
                                  (_, i) => selectedProduct.terms.minTerm + i * 6
                                ).filter(month => month <= selectedProduct.terms.maxTerm).map(month => (
                                  <SelectItem key={month} value={month.toString()}>
                                    {month} {t('form_months')}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Step 2: Personal Info */}
                {currentStepKey === 'personal' && (
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label>{t('form_last_name')}</Label>
                        <Input className="h-12" value={formData.lastName} onChange={(e) => updateFormData('lastName', e.target.value)} />
                      </div>
                      <div className="grid gap-2">
                        <Label>{t('form_first_name')}</Label>
                        <Input className="h-12" value={formData.firstName} onChange={(e) => updateFormData('firstName', e.target.value)} />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label>{t('form_reg_number')}</Label>
                      <Input className="h-12" placeholder="АБ12345678" value={formData.register} onChange={(e) => updateFormData('register', e.target.value)} />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label>{t('form_date_of_birth')}</Label>
                        <Input type="date" className="h-12" value={formData.dateOfBirth} onChange={(e) => {
                          const newValue = e.target.value;
                          updateFormData('dateOfBirth', newValue);
                          if (birthdayAutoFilled && autoFilledBirthday && newValue !== autoFilledBirthday) {
                            // Allow feb 29 -> feb 28 change without warning
                            const autoMonth = autoFilledBirthday.slice(5, 7);
                            const autoDay = autoFilledBirthday.slice(8, 10);
                            const newMonth = newValue.slice(5, 7);
                            const newDay = newValue.slice(8, 10);
                            const isFeb29To28 = autoMonth === '02' && autoDay === '29' && newMonth === '02' && newDay === '28';
                            if (!isFeb29To28) {
                              setBirthdayWarning('Төрсөн огноог дахин нягтлана уу.');
                            } else {
                              setBirthdayWarning(null);
                            }
                          } else {
                            setBirthdayWarning(null);
                          }
                        }} />
                        {birthdayWarning && (
                          <p className="text-xs text-amber-500 font-medium">{birthdayWarning}</p>
                        )}
                        {validationErrors.dateOfBirth && (
                          <p className="text-xs text-destructive">{validationErrors.dateOfBirth}</p>
                        )}
                      </div>
                      <div className="grid gap-2">
                        <Label>{t('form_gender')}</Label>
                        <Select onValueChange={(v) => updateFormData('gender', v)} value={formData.gender}>
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder={t('form_gender')} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">{t('form_male')}</SelectItem>
                            <SelectItem value="female">{t('form_female')}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    {selectedProduct?.formConfig.requiresCoBorrower && (
                      <>
                        <div className="flex items-center space-x-2 pt-4 border-t border-border">
                          <Checkbox 
                            id="coborrower" 
                            checked={formData.hasCoBorrower}
                            onCheckedChange={(c) => updateFormData('hasCoBorrower', c)}
                          />
                          <Label htmlFor="coborrower" className="cursor-pointer">{t('apply_coborrower')}</Label>
                        </div>

                        {formData.hasCoBorrower && (
                          <div className="space-y-4 p-4 bg-accent/20 rounded-lg animate-in fade-in slide-in-from-top-2">
                            <h4 className="font-medium text-primary">{t('apply_coborrower')}</h4>
                            <div className="grid md:grid-cols-2 gap-4">
                              <div className="grid gap-2">
                                <Label>{t('form_coborrower_last_name')}</Label>
                                <Input className="h-12" value={formData.coLastName} onChange={(e) => updateFormData('coLastName', e.target.value)} />
                              </div>
                              <div className="grid gap-2">
                                <Label>{t('form_coborrower_first_name')}</Label>
                                <Input className="h-12" value={formData.coFirstName} onChange={(e) => updateFormData('coFirstName', e.target.value)} />
                              </div>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}

                {/* Step 3: Employment */}
                {currentStepKey === 'employment' && (
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground mb-2">{t('apply_income_info')}</p>
                    <div className="grid gap-2">
                      <Label>{t('form_employment_status')}</Label>
                      <Select onValueChange={(v) => updateFormData('employmentStatus', v)} value={formData.employmentStatus}>
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder={t('form_employment_status')} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="employed">{t('form_employed')}</SelectItem>
                          <SelectItem value="self-employed">{t('form_self_employed')}</SelectItem>
                          <SelectItem value="business">{t('form_business_owner')}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>{t('form_company_name')}</Label>
                      <Input className="h-12" value={formData.company} onChange={(e) => updateFormData('company', e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                      <Label>{t('calc_monthly_payment')} ({t('form_income_label')})</Label>
                      <Input type="text" inputMode="numeric" className="h-12" value={formData.salary ? Number(formData.salary).toLocaleString('en-US') : ''} onChange={(e) => { const value = e.target.value.replace(/[^0-9]/g, ''); updateFormData('salary', value); }} />
                    </div>
                  </div>
                )}

                {/* Step 4: Vehicle (only for car loans) */}
                {currentStepKey === 'vehicle' && selectedProduct?.formConfig.requiresVehicle && (
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground mb-2">{t('apply_vehicle_details')}</p>
                    <div className="grid gap-2">
                      <Label>{t('form_car_model')}</Label>
                      <Input className="h-12" placeholder="Toyota Land Cruiser" value={formData.carModel} onChange={(e) => updateFormData('carModel', e.target.value)} />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label>{t('form_car_year')}</Label>
                        <Input type="text" inputMode="numeric" className="h-12" placeholder="2020" maxLength={4} value={formData.carYear} onChange={(e) => {
                          const value = e.target.value.replace(/[^0-9]/g, '');
                          if (value.length <= 4) updateFormData('carYear', value);
                        }} />
                      </div>
                      <div className="grid gap-2">
                        <Label>{t('form_purchase_price')}</Label>
                        <Input type="text" inputMode="numeric" className="h-12" value={formData.carPrice ? Number(formData.carPrice).toLocaleString('en-US') : ''} onChange={(e) => { const value = e.target.value.replace(/[^0-9]/g, ''); updateFormData('carPrice', value); }} />
                      </div>
                    </div>
                    {selectedProduct.terms.downPayment && (
                      <div className="grid gap-2">
                        <Label>{t('form_down_payment')} ({selectedProduct.terms.downPayment}% {language === 'mn' ? 'шаардлагатай' : 'required'})</Label>
                        <Input type="text" inputMode="numeric" className="h-12" value={formData.carDownPayment ? Number(formData.carDownPayment).toLocaleString('en-US') : ''} onChange={(e) => { const value = e.target.value.replace(/[^0-9]/g, ''); updateFormData('carDownPayment', value); }} />
                      </div>
                    )}
                  </div>
                )}

                {/* Step 5: Documents */}
                {currentStepKey === 'documents' && (
                  <div className="space-y-6">
                    <p className="text-sm text-muted-foreground">{t('apply_documents')}</p>
                    
                    {selectedProduct?.requirements.documents.map((doc, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 border border-dashed border-border rounded-lg hover:bg-accent/5 transition-colors">
                        <div className="flex items-center gap-3">
                          <FileText className="w-8 h-8 text-muted-foreground" />
                          <div>
                            <p className="font-medium text-foreground">{doc[language as keyof LocalizedString]}</p>
                            <p className="text-xs text-muted-foreground">{t('form_file_hint')}</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Upload className="w-4 h-4 mr-2" />
                          {t('form_upload')}
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Step 6: Contact */}
                {currentStepKey === 'contact' && (
                  <div className="space-y-4">
                    <div className="grid gap-2">
                      <Label>{t('contact_phone')}</Label>
                      <Input type="tel" className="h-12" placeholder="+976 9999 9999" value={formData.phone} onChange={(e) => updateFormData('phone', e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                      <Label>{t('contact_email')}</Label>
                      <Input type="email" className="h-12" placeholder="example@email.com" value={formData.email} onChange={(e) => updateFormData('email', e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                      <Label>{t('contact_address')}</Label>
                      <Input className="h-12" value={formData.address} onChange={(e) => updateFormData('address', e.target.value)} />
                    </div>
                  </div>
                )}

                {/* Step 7: Review & Submit */}
                {currentStepKey === 'review' && (
                  <div className="space-y-6">
                    <div className="bg-accent/20 p-6 rounded-lg border border-accent/30">
                      <h3 className="font-semibold text-primary mb-4">{t('form_review_title')}</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">{t('form_review_product')}:</span>
                          <span className="font-medium">{formData.product ? getProductName(formData.product) : '-'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">{t('form_review_amount')}:</span>
                          <span className="font-medium">{formData.amount ? Number(formData.amount).toLocaleString() : '-'} ₮</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">{t('form_review_name')}:</span>
                          <span className="font-medium">{formData.lastName} {formData.firstName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">{t('contact_phone')}:</span>
                          <span className="font-medium">{formData.phone || '-'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Checkbox 
                        id="terms" 
                        checked={agreedToTerms}
                        onCheckedChange={(c) => setAgreedToTerms(c as boolean)}
                      />
                      <Label htmlFor="terms" className="text-sm leading-relaxed cursor-pointer">
                        {t('form_agree_1')} {t('footer_terms')} {t('form_agree_2')} {t('reports_disclosure')}{t('form_agree_3')}
                      </Label>
                    </div>
                  </div>
                )}

                {/* Error Message */}
                {submitError && (
                  <div className="flex items-center gap-2 p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive">
                    <AlertCircle className="h-5 w-5 flex-shrink-0" />
                    <p className="text-sm">{submitError}</p>
                  </div>
                )}

                {/* Validation Errors */}
                {Object.keys(validationErrors).length > 0 && (
                  <div className="flex items-start gap-2 p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive">
                    <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <div className="text-sm space-y-1">
                      {Object.entries(validationErrors).map(([field, msg]) => (
                        <p key={field}>{msg}</p>
                      ))}
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex gap-4 pt-6 border-t border-border mt-6">
                  {currentStep > 1 && (
                    <Button
                      variant="outline"
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="h-12 px-6"
                      disabled={isSubmitting}
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      {t('back_button')}
                    </Button>
                  )}

                  <div className="flex-1" />

                  {currentStep < steps.length ? (
                    <Button
                      onClick={() => {
                        if (currentStepKey && validateStep(currentStepKey)) {
                          setCurrentStep(currentStep + 1);
                        }
                      }}
                      disabled={currentStepKey === 'product' && !formData.product}
                      className="bg-primary hover:bg-primary/90 h-12 px-8 disabled:bg-gray-300 disabled:hover:bg-gray-300"
                    >
                      {t('continue_button')}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmit}
                      disabled={!agreedToTerms || isSubmitting}
                      className="bg-[#00B894] hover:bg-[#00B894]/90 h-12 px-8 text-white disabled:bg-gray-300 disabled:hover:bg-gray-300"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          {language === 'mn' ? 'Илгээж байна...' : 'Submitting...'}
                        </>
                      ) : (
                        <>
                          {t('submit_button')}
                          <CheckCircle2 className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}