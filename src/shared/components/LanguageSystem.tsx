import { Languages, Globe, Check } from 'lucide-react';

export function LanguageSystem() {
  const translationKeys = [
    { key: 'home_title', mn: 'Таны санхүүгийн найдвартай түнш', en: 'Your Trusted Financial Partner', ru: 'Ваш надежный финансовый партнер' },
    { key: 'apply_button', mn: 'Зээл хүсэх', en: 'Apply for Loan', ru: 'Подать заявку' },
    { key: 'loan_amount_label', mn: 'Зээлийн хэмжээ (₮)', en: 'Loan Amount (₮)', ru: 'Сумма кредита (₮)' },
    { key: 'contact_title', mn: 'Холбоо барих', en: 'Contact Us', ru: 'Контакты' },
    { key: 'faq_title', mn: 'Түгээмэл асуултууд', en: 'Frequently Asked Questions', ru: 'Часто задаваемые вопросы' },
    { key: 'submit_button', mn: 'Илгээх', en: 'Submit', ru: 'Отправить' },
    { key: 'monthly_payment', mn: 'Сарын төлбөр (ойролцоогоор)', en: 'Monthly Payment (approx.)', ru: 'Ежемесячный платеж (прибл.)' },
    { key: 'branch_location', mn: 'Салбарын байршил', en: 'Branch Location', ru: 'Расположение филиалов' },
    { key: 'company_overview', mn: 'Компанийн тойм', en: 'Company Overview', ru: 'Обзор компании' },
    { key: 'mission_vision', mn: 'Эрхэм зорилго, алсын хараа', en: 'Mission & Vision', ru: 'Миссия и видение' },
    { key: 'benefits_title', mn: 'Бидний давуу тал', en: 'Our Advantages', ru: 'Наши преимущества' },
    { key: 'products_title', mn: 'Бүтээгдэхүүн үйлчилгээ', en: 'Loan Products', ru: 'Кредитные продукты' },
    { key: 'calculator_title', mn: 'Зээлийн тооцоолуур', en: 'Loan Calculator', ru: 'Кредитный калькулятор' },
    { key: 'news_title', mn: 'Мэдээ, мэдээлэл', en: 'News & Updates', ru: 'Новости и обновления' },
    { key: 'footer_company', mn: 'Санхүүгийн байгууллага', en: 'Financial Institution', ru: 'Финансовая организация' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center shadow-xl">
                <Languages className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="text-blue-900 mb-4">
              Language System
            </h1>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Multi-language support system for Dreamon BBCB. The website supports Mongolian (MN), English (EN), and Russian (RU) languages with seamless translation management.
            </p>
          </div>

          {/* Supported Languages Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🇲🇳</span>
                <div>
                  <h3 className="text-blue-900">Монгол</h3>
                  <p className="text-sm text-gray-500">Mongolian (Default)</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-green-600">
                <Check className="h-5 w-5" />
                <span className="text-sm">Primary Language</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🇬🇧</span>
                <div>
                  <h3 className="text-blue-900">English</h3>
                  <p className="text-sm text-gray-500">English</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-blue-600">
                <Globe className="h-5 w-5" />
                <span className="text-sm">International</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🇷🇺</span>
                <div>
                  <h3 className="text-blue-900">Русский</h3>
                  <p className="text-sm text-gray-500">Russian</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-purple-600">
                <Globe className="h-5 w-5" />
                <span className="text-sm">Regional</span>
              </div>
            </div>
          </div>

          {/* Translation Table */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
              <h2 className="text-white">
                Translation Keys
              </h2>
              <p className="text-blue-100 text-sm mt-1">
                Core translation strings used across the application
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-4 text-left text-xs uppercase tracking-wider text-gray-600">
                      Key
                    </th>
                    <th className="px-6 py-4 text-left text-xs uppercase tracking-wider text-gray-600">
                      <span className="flex items-center gap-2">
                        <span>🇲🇳</span> MN
                      </span>
                    </th>
                    <th className="px-6 py-4 text-left text-xs uppercase tracking-wider text-gray-600">
                      <span className="flex items-center gap-2">
                        <span>🇬🇧</span> EN
                      </span>
                    </th>
                    <th className="px-6 py-4 text-left text-xs uppercase tracking-wider text-gray-600">
                      <span className="flex items-center gap-2">
                        <span>🇷🇺</span> RU
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {translationKeys.map((item, index) => (
                    <tr 
                      key={item.key} 
                      className={`border-b border-gray-100 hover:bg-blue-50/50 transition-colors ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                      }`}
                    >
                      <td className="px-6 py-4">
                        <code className="text-sm bg-gray-100 px-2 py-1 rounded text-purple-600">
                          {item.key}
                        </code>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {item.mn}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {item.en}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {item.ru}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Implementation Notes */}
          <div className="mt-12 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
            <h3 className="text-blue-900 mb-4">
              Implementation Details
            </h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <strong>Language Context:</strong> Global state management using React Context API for language selection
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <strong>Language Switcher:</strong> Dropdown component in header with globe icon and language selection
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <strong>Translation Hook:</strong> <code className="bg-gray-200 px-2 py-0.5 rounded">useLanguage()</code> hook provides <code className="bg-gray-200 px-2 py-0.5 rounded">t()</code> function for translations
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                  4
                </div>
                <div>
                  <strong>Fallback Strategy:</strong> If translation key is not found, the key itself is returned
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                  5
                </div>
                <div>
                  <strong>Layout Preservation:</strong> All text changes happen in-place without affecting layout or design
                </div>
              </div>
            </div>
          </div>

          {/* Usage Example */}
          <div className="mt-8 bg-gray-900 rounded-2xl p-6 overflow-x-auto">
            <div className="text-gray-400 text-xs mb-2">Usage Example:</div>
            <pre className="text-green-400 text-sm">
{`import { useLanguage } from '@/shared/contexts/LanguageContext';

function MyComponent() {
  const { t, locale, setLocale } = useLanguage();
  
  return (
    <div>
      <h1>{t('home_title')}</h1>
      <button onClick={() => setLocale('en')}>
        {t('apply_button')}
      </button>
    </div>
  );
}`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}