import { createContext, useContext, useState, ReactNode } from 'react';

export type Locale = 'mn' | 'en' | 'ru';

interface LanguageContextType {
  locale: Locale;
  language: Locale; // Alias for convenience
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [locale, setLocale] = useState<Locale>('mn');

  const t = (key: string): string => {
    const translation = translations[locale]?.[key];
    // Fallback to English if translation missing, then key
    if (!translation && locale !== 'en') {
      return translations['en']?.[key] || key;
    }
    return translation || key;
  };

  return (
    <LanguageContext.Provider value={{ locale, language: locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Translation dictionary
const translations: Record<Locale, Record<string, string>> = {
  mn: {
    // Header
    header_logo: "Үндсэн лого",
    header_menu: "Үндсэн цэс",
    nav_home: "Нүүр",
    nav_loans: "Зээл",
    nav_trust: "Итгэлцэл",
    nav_news: "Мэдээ",
    nav_about: "Танилцуулга",
    nav_contact: "Холбоо барих",
    nav_contact_desc: "Бидэнтэй холбогдох",
    nav_loan_products: "Бүтээгдэхүүн үйлчилгээ",
    nav_loan_products_desc: "Зээлийн бүтээгдэхүүн",
    nav_retail: "Жижиглэн худалдаа",
    nav_retail_desc: "Жижиглэн зээлийн үйлчилгээ",
    nav_calculator: "Зээлийн тооцоолуур",
    nav_calculator_desc: "Зээлийн төлбөр тооцоолох",
    nav_apply: "Зээл хүсэлт өгөх",
    nav_apply_desc: "Онлайн хүсэлт илгээх",
    nav_trust_products: "Итгэлцэлийн бүтээгдэхүүн танилцуулга",
    nav_trust_products_desc: "Итгэлцлийн үйлчилгээний дэлгэрэнгүй",
    nav_news_list: "Мэдээний жагсаалт",
    nav_news_list_desc: "Сүүлийн үеийн мэдээ",
    nav_about_us: "Бидний тухай",
    nav_about_us_desc: "Компанийн танилцуулга",
    nav_company_structure: "Компанийн бүтэц",
    nav_company_structure_desc: "Зохион байгуулалтын бүтэц",
    nav_board: "Төлөөлөн удирдах зөвлөл",
    nav_board_desc: "Удирдах зөвлөлийн гишүүд",
    nav_governance: "Засаглалтай холбоотой хуулга",
    nav_governance_desc: "Корпорат засаглалын баримт бичиг",
    nav_regulatory: "Үйл ажиллагааны тайлан",
    nav_regulatory_desc: "Үйл ажиллагааны тайлан болон мэдээлэл",
    cta_contact: "Холбоо барих",
    cta_submit_loan: "Зээлийн хүсэлт илгээх",
    cta_apply_short: "Зээл хүсэлт",
    cta_questions: "Танд асуулт байна уу?",
    cta_questions_desc: "Манай мэргэжилтнүүд танд туслахад бэлэн байна. Бидэнтэй холбогдоорой.",

    // Home Page
    home_title: "Нүүр хуудас",
    home_hero_title: "Таны санхүүгийн түнш",
    home_hero_subtitle: "Итгэлтэй, хурдан, найдвартай зээлийн үйлчилгээ",

    // Services Page
    services_title: "Бүтээгдэхүүн үйлчилгээ",
    services_loan_products: "Бүтээгдэхүүн үйлчилгээ",
    services_car_loan: "Автомашины зээл",
    services_express_loan: "Шуурхай зээл",
    services_trust: "Итгэлцлийн үйлчилгээ",

    // Loan Calculator
    calc_title: "Зээлийн тооцоолуур",
    calc_loan_amount: "Зээлийн дүн",
    calc_loan_term: "Зээлийн хугацаа",
    calc_interest_rate: "Хүүгийн хувь",
    calc_monthly_payment: "Сарын төлбөр",
    calc_button: "Тооцоолох",
    trust_yield: "Итгэлцлийн үр шим",
    trust_term: "Итгэлцлийн хугацаа",
    trust_amount: "Итгэлцлийн хэмжээ",

    // Loan Application
    apply_title: "Зээлийн хүсэлт илгээх",
    apply_header: "Үндсэн дээд хэсэг",
    apply_step1: "Алхам 1: Бүтээгдэхүүн үйлчилгээ",
    apply_step2: "Алхам 2: Хувийн мэдээлэл",
    apply_coborrower: "Хамтран зээлдэгчийн мэдээлэл",
    apply_step3: "Алхам 3: Ажил эрхлэлтийн мэдээлэл",
    apply_income_info: "Орлогын мэдээлэл (НДШ лавлагаа эсвэл банкны дансны хуулга-6 сар)",
    apply_step4: "Алхам 4: Автомашины мэдээлэл",
    apply_vehicle_details: "Машины загвар, худалдан авах үнэ, урьдчилгаа мөнгөний хэмжээ",
    apply_step5: "Алхам 5: Бусад лавлагаанууд",
    apply_documents: "emongolia - Зээлийн мэдээллийн сангийн лавлагаа, Оршин суугаа лавлагаа, гэрлэлтийн лавлагаа, эрүүгийн хариуцлага хүлээж байсан эсэх лавлагаа, үл хөдлөхийн лавлагаа",
    apply_step6: "Алхам 6: Холбоо барих",
    apply_step7: "Алхам 7: Хүсэлт илгээх",
    apply_success: "Хүсэлт илгээлээ. Хариу өгөх тайлбар мэдээлэл байна",

    // Loan Application Form
    form_last_name: "Овог",
    form_first_name: "Нэр",
    form_coborrower_last_name: "Хамтран зээлдэгчийн овог",
    form_coborrower_first_name: "Хамтран зээлдэгчийн нэр",
    form_reg_number: "Регистрийн дугаар",
    form_date_of_birth: "Төрсөн огноо",
    form_gender: "Хүйс",
    form_male: "Эрэгтэй",
    form_female: "Эмэгтэй",
    form_employment_status: "Ажил эрхлэлт",
    form_employed: "Ажилтан",
    form_self_employed: "Хувиараа хөдөлмөр эрхлэгч",
    form_business_owner: "Бизнес эрхлэгч",
    form_company_name: "Байгууллагын нэр",
    form_income_label: "Орлого",
    form_car_model: "Машины загвар",
    form_car_year: "Үйлдвэрлэсэн он",
    form_purchase_price: "Худалдан авах үнэ",
    form_down_payment: "Урьдчилгаа төлбөр",
    form_months: "сар",
    form_doc_id: "Иргэний үнэмлэх",
    form_doc_social: "Нийгмийн даатгал",
    form_doc_bank: "Дансны хуулга",
    form_upload: "Хуулах",
    form_file_hint: "PDF эсвэл JPG, дээд хэмжээ 5MB",
    form_review_title: "Мэдээллээ шалгах",
    form_review_product: "Бүтээгдэхүүн",
    form_review_amount: "Хэмжээ",
    form_review_name: "Нэр",
    form_agree_1: "Би",
    form_agree_2: "болон",
    form_agree_3: "-г зөвшөөрч байна.",

    // About Us
    about_title: "Танилцуулга",
    about_company: "Компаний танилцуулга",
    about_mission: "Эрхэм зорилго",

    // Reports
    reports_title: "Ил тод байдлын тайлан",
    reports_disclosure: "Тайлагал, мэдээллийн ил тод байдал",
    reports_financial: "Санхүүгийн тайлан",
    reports_governance: "Компаний засаглал",

    // FAQ
    faq_title: "Түгээмэл асуулт хариулт",
    faq_search: "Асуулт хайх",

    // Contact
    contact_title: "Холбоо барих & Салбарын мэдээлэл",
    contact_phone: "Утас",
    contact_email: "Имэйл",
    contact_address: "Хаяг",
    contact_branch: "Салбарын мэдээлэл",

    // Footer
    footer_logo: "Лого",
    footer_nbfi_info: "NBFI товч мэдээлэл",
    footer_menu: "Меню",
    footer_loan_info: "Зээлийн мэдээлэл",
    footer_loan_products: "Бүтээгдэхүүн үйлчилгээ",
    footer_apply: "Зээлийн хүсэлт илгээх",
    footer_calculator: "Зээлийн тооцоолуур",
    footer_about_us: "Бидний тухай",
    footer_about: "Танилцуулга",
    footer_reports: "Тайлан",
    footer_help: "Тусламж",
    footer_branches: "Салбарын мэдээлэл",
    footer_faq: "Түгээмэл асуулт хариулт",
    footer_terms: "Үйлчилгээний нөхцөл",
    footer_contact: "Холбоо барих",
    
    // Common
    submit_button: "Илгээх",
    cancel_button: "Цуцлах",
    close_button: "Хаах",
    save_button: "Хадгалах",
    edit_button: "Засах",
    delete_button: "Устгах",
    view_all_products: "Бүх бүтээгдэхүүн харах",
    learn_more: "Дэлгэрэнгүй",
    
    // New additions
    nav_home: "Нүүр",
    footer_rights: "БҮХ ЭРХ ХУУЛИАР ХАМГААЛАГДСАН.",
    news_title: "Мэдээ мэдээлэл",
    news_subtitle: "Харилцагч танд дуулгах шинэлэг мэдээ, мэдээлэл",
    trust_fast_response: "Хурдан шуурхай",
    trust_licensed: "Тусгай зөвшөөрөлтэй",
    trust_customers: "6000+ Харилцагч",
    cta_subtitle: "Зээлийн хүсэлтээ одоо илгээгээрэй",
    calculator_subtitle: "Сарын төлбөрөө тооцоолох",
    continue_button: "Үргэлжлүүлэх",
    back_button: "Буцах",
    apply_step_label: "Алхам",
    share_button: "Хуваалцах",
    news_not_found: "Мэдээ олдсонгүй.",
    go_home: "Нүүр хуудас руу буцах",
    benefit_secure_title: "баталгаатай, найдвартай үйлчилгээ",
  },
  en: {
    // Header
    header_logo: "Main Logo",
    header_menu: "Main Menu",
    nav_home: "Home",
    nav_loans: "Loans",
    nav_trust: "Trust",
    nav_news: "News",
    nav_about: "About",
    nav_contact: "Contact",
    nav_contact_desc: "Contact us",
    nav_loan_products: "Loan Products",
    nav_loan_products_desc: "Loan Products",
    nav_retail: "Retail Sales",
    nav_retail_desc: "Retail Loan Services",
    nav_calculator: "Loan Calculator",
    nav_calculator_desc: "Calculate Loan Payment",
    nav_apply: "Apply for Loan",
    nav_apply_desc: "Submit Online Application",
    nav_trust_products: "Trust Products Overview",
    nav_trust_products_desc: "Detailed Trust Services",
    nav_news_list: "News List",
    nav_news_list_desc: "Latest News",
    nav_about_us: "About Us",
    nav_about_us_desc: "Company Overview",
    nav_company_structure: "Company Structure",
    nav_company_structure_desc: "Organizational Structure",
    nav_board: "Board of Directors",
    nav_board_desc: "Board Members",
    nav_governance: "Corporate Governance Documents",
    nav_governance_desc: "Corporate Governance Documents",
    nav_regulatory: "Activity Report",
    nav_regulatory_desc: "Activity Reports and Information",
    cta_contact: "Contact Us",
    cta_submit_loan: "Submit Loan Request",
    cta_apply_short: "Loan Application",
    cta_questions: "Do you have a question?",
    cta_questions_desc: "Our experts are ready to help you. Contact us.",

    // Home Page
    home_title: "Home Page",
    home_hero_title: "Your Financial Partner",
    home_hero_subtitle: "Trusted, Fast, Reliable Loan Services",

    // Services Page
    services_title: "Products & Services",
    services_loan_products: "Loan Products",
    services_car_loan: "Car Loan",
    services_express_loan: "Express Loan",
    services_trust: "Trust Services",

    // Loan Calculator
    calc_title: "Loan Calculator",
    calc_loan_amount: "Loan Amount",
    calc_loan_term: "Loan Term",
    calc_interest_rate: "Interest Rate",
    calc_monthly_payment: "Monthly Payment",
    calc_button: "Calculate",
    trust_yield: "Trust Yield",
    trust_term: "Trust Term",
    trust_amount: "Trust Amount",

    // Loan Application
    apply_title: "Submit Loan Application",
    apply_header: "Main Header",
    apply_step1: "Step 1: Loan Product",
    apply_step2: "Step 2: Personal Information",
    apply_coborrower: "Co-borrower Information",
    apply_step3: "Step 3: Employment Information",
    apply_income_info: "Income Information (Tax certificate or bank statement - 6 months)",
    apply_step4: "Step 4: Vehicle Information",
    apply_vehicle_details: "Vehicle model, purchase price, down payment amount",
    apply_step5: "Step 5: Additional Documents",
    apply_documents: "Credit bureau report, residence certificate, marriage certificate, criminal record check, real estate certificate",
    apply_step6: "Step 6: Contact Information",
    apply_step7: "Step 7: Submit Application",
    apply_success: "Application submitted. Response information will follow",

    // Loan Application Form
    form_last_name: "Last Name",
    form_first_name: "First Name",
    form_coborrower_last_name: "Co-borrower Last Name",
    form_coborrower_first_name: "Co-borrower First Name",
    form_reg_number: "Registration Number",
    form_date_of_birth: "Date of Birth",
    form_gender: "Gender",
    form_male: "Male",
    form_female: "Female",
    form_employment_status: "Employment Status",
    form_employed: "Employed",
    form_self_employed: "Self-employed",
    form_business_owner: "Business Owner",
    form_company_name: "Company Name",
    form_income_label: "Income",
    form_car_model: "Car Model",
    form_car_year: "Year of Manufacture",
    form_purchase_price: "Purchase Price",
    form_down_payment: "Down Payment",
    form_months: "months",
    form_doc_id: "ID Card",
    form_doc_social: "Social Insurance",
    form_doc_bank: "Bank Statement",
    form_upload: "Upload",
    form_file_hint: "PDF or JPG, max 5MB",
    form_review_title: "Review your application",
    form_review_product: "Product",
    form_review_amount: "Amount",
    form_review_name: "Name",
    form_agree_1: "I agree to the",
    form_agree_2: "and",
    form_agree_3: ".",

    // About Us
    about_title: "About Us",
    about_company: "Company Overview",
    about_mission: "Mission & Vision",

    // Reports
    reports_title: "Transparency Reports",
    reports_disclosure: "Reporting & Information Transparency",
    reports_financial: "Financial Reports",
    reports_governance: "Corporate Governance",

    // FAQ
    faq_title: "Frequently Asked Questions",
    faq_search: "Search Questions",

    // Contact
    contact_title: "Contact Us & Branch Locations",
    contact_phone: "Phone",
    contact_email: "Email",
    contact_address: "Address",
    contact_branch: "Branch Information",

    // Footer
    footer_logo: "Logo",
    footer_nbfi_info: "NBFI Brief Information",
    footer_menu: "Menu",
    footer_loan_info: "Loan Information",
    footer_loan_products: "Loan Products",
    footer_apply: "Submit Loan Request",
    footer_calculator: "Loan Calculator",
    footer_about_us: "About Us",
    footer_about: "Introduction",
    footer_reports: "Reports",
    footer_help: "Help",
    footer_branches: "Branch Information",
    footer_faq: "FAQ",
    footer_terms: "Terms of Service",
    footer_contact: "Contact Us",

    // Common
    submit_button: "Submit",
    cancel_button: "Cancel",
    close_button: "Close",
    save_button: "Save",
    edit_button: "Edit",
    delete_button: "Delete",
    view_all_products: "View All Products",
    learn_more: "Learn More",

    // New additions
    nav_home: "Home",
    footer_rights: "ALL RIGHTS RESERVED.",
    news_title: "News & Information",
    news_subtitle: "Latest news and updates for our customers",
    trust_fast_response: "Fast Response",
    trust_licensed: "Fully Licensed",
    trust_customers: "6000+ Customers",
    cta_subtitle: "Apply for a loan now",
    calculator_subtitle: "Calculate your monthly payment",
    continue_button: "Continue",
    back_button: "Back",
    apply_step_label: "Step",
    share_button: "Share",
    news_not_found: "News article not found.",
    go_home: "Go Back Home",
    benefit_secure_title: "secure, reliable service",
  },
  ru: {
    // Header
    header_logo: "Основной логотип",
    header_menu: "Главное меню",
    nav_home: "Главная",
    nav_loans: "Кредиты",
    nav_trust: "Траст",
    nav_news: "Новости",
    nav_about: "О нас",
    nav_contact: "Контакты",
    nav_contact_desc: "Свяжитесь с нами",
    nav_loan_products: "Кредитные продукты",
    nav_loan_products_desc: "Кредитные продукты",
    nav_retail: "Розничные продажи",
    nav_retail_desc: "Розничные кредитные услуги",
    nav_calculator: "Калькулятор кредита",
    nav_calculator_desc: "Рассчитать платеж по кредиту",
    nav_apply: "Подать заявку",
    nav_apply_desc: "Отправить онлайн-заявку",
    nav_trust_products: "Обзор продуктов траста",
    nav_trust_products_desc: "Подробные трастовые услуги",
    nav_news_list: "Список новостей",
    nav_news_list_desc: "Последние новости",
    nav_about_us: "О нас",
    nav_about_us_desc: "Обзор компании",
    nav_company_structure: "Структура компании",
    nav_company_structure_desc: "Организационная структура",
    nav_board: "Дирекционный совет",
    nav_board_desc: "Члены совета",
    nav_governance: "Документы по корпоративной губернансе",
    nav_governance_desc: "Документы по корпоративной губернансе",
    nav_regulatory: "Отчет о деятельности",
    nav_regulatory_desc: "Отчеты о деятельности и информация",
    cta_contact: "Связаться",
    cta_submit_loan: "Отправить заявку",
    cta_apply_short: "Заявка на кредит",
    cta_questions: "У вас есть вопрос?",
    cta_questions_desc: "Наши эксперты готовы помочь вам. Свяжитесь с нами.",

    // Home Page
    home_title: "Главная страница",
    home_hero_title: "Ваш финансовый партнер",
    home_hero_subtitle: "Надежные, быстрые, проверенные кредитные услуги",

    // Services Page
    services_title: "Продукты и услуги",
    services_loan_products: "Кредитные продукты",
    services_car_loan: "Автокредит",
    services_express_loan: "Экспресс-кредит",
    services_trust: "Трастовые услуги",

    // Loan Calculator
    calc_title: "Калькулятор кредита",
    calc_loan_amount: "Сумма кредита",
    calc_loan_term: "Срок кредита",
    calc_interest_rate: "Процентная ставка",
    calc_monthly_payment: "Ежемесячный платеж",
    calc_button: "Рассчитать",
    trust_yield: "Доходность",
    trust_term: "Срок траста",
    trust_amount: "Сумма траста",

    // Loan Application
    apply_title: "Подать заявку на кредит",
    apply_header: "Основной заголовок",
    apply_step1: "Шаг 1: Кредитный продукт",
    apply_step2: "Шаг 2: Личная информация",
    apply_coborrower: "Информация о созаемщике",
    apply_step3: "Шаг 3: Информация о занятости",
    apply_income_info: "Информация о доходах (Справка о налогах или банковская выписка - 6 месяцев)",
    apply_step4: "Шаг 4: Информация о транспортном средстве",
    apply_vehicle_details: "Модель автомобиля, цена покупки, сумма первоначального взноса",
    apply_step5: "Шаг 5: Дополнительные документы",
    apply_documents: "Кредитный отчет, справка о проживании, свидетельство о браке, справка о судимости, справка о недвижимости",
    apply_step6: "Шаг 6: Контактная информация",
    apply_step7: "Шаг 7: Отправить заявку",
    apply_success: "Заявка отправлена. Информация об ответе будет предоставлена",

    // Loan Application Form
    form_last_name: "Фамилия",
    form_first_name: "Имя",
    form_coborrower_last_name: "Фамилия созаемщика",
    form_coborrower_first_name: "Имя созаемщика",
    form_reg_number: "Регистрационный номер",
    form_date_of_birth: "Дата рождения",
    form_gender: "Пол",
    form_male: "Мужской",
    form_female: "Женский",
    form_employment_status: "Статус занятости",
    form_employed: "Работаю",
    form_self_employed: "Самозанятый",
    form_business_owner: "Владелец бизнеса",
    form_company_name: "Название компании",
    form_income_label: "Доход",
    form_car_model: "Модель автомобиля",
    form_car_year: "Год выпуска",
    form_purchase_price: "Цена покупки",
    form_down_payment: "Первоначальный взнос",
    form_months: "месяцев",
    form_doc_id: "Удостоверение личности",
    form_doc_social: "Социальное страхование",
    form_doc_bank: "Банковская выписка",
    form_upload: "Загрузить",
    form_file_hint: "PDF или JPG, макс. 5 МБ",
    form_review_title: "Проверьте заявку",
    form_review_product: "Продукт",
    form_review_amount: "Сумма",
    form_review_name: "Имя",
    form_agree_1: "Я согласен с",
    form_agree_2: "и",
    form_agree_3: ".",

    // About Us
    about_title: "О нас",
    about_company: "О компании",
    about_mission: "Миссия и видение",

    // Reports
    reports_title: "Отчеты о прозрачности",
    reports_disclosure: "Отчетность и прозрачность информации",
    reports_financial: "Финансовые отчеты",
    reports_governance: "Корпоративное управление",

    // FAQ
    faq_title: "Часто задаваемые вопросы",
    faq_search: "Поиск вопросов",

    // Contact
    contact_title: "Контакты и адреса филиалов",
    contact_phone: "Телефон",
    contact_email: "Электронная почта",
    contact_address: "Адрес",
    contact_branch: "Информация о филиале",

    // Footer
    footer_logo: "Логотип",
    footer_nbfi_info: "Краткая информация о НБФИ",
    footer_menu: "Меню",
    footer_loan_info: "Информация о кредитах",
    footer_loan_products: "Кредитные продукты",
    footer_apply: "Подать заявку на кредит",
    footer_calculator: "Калькулятор кредита",
    footer_about_us: "О нас",
    footer_about: "Введение",
    footer_reports: "Отчеты",
    footer_help: "Помощь",
    footer_branches: "Информация о филиалах",
    footer_faq: "ЧаВо",
    footer_terms: "Условия обслуживания",
    footer_contact: "Связаться с нами",

    // Common
    submit_button: "Отправить",
    cancel_button: "Отмена",
    close_button: "Закрыть",
    save_button: "Сохранить",
    edit_button: "Редактировать",
    delete_button: "Удалить",
    view_all_products: "Все продукты",
    learn_more: "Подробнее",
    
    // New additions
    nav_home: "Главная",
    footer_rights: "ВСЕ ПРАВА ЗАЩИЩЕНЫ.",
    news_title: "Новости и информация",
    news_subtitle: "Последние новости и обновления для наших клиентов",
    trust_fast_response: "Быстрый ответ",
    trust_licensed: "Лицензировано",
    trust_customers: "6000+ Клиентов",
    cta_subtitle: "Подайте заявку сейчас",
    calculator_subtitle: "Рассчитайте платеж",
    continue_button: "Продолжить",
    back_button: "Назад",
    apply_step_label: "Шаг",
    share_button: "Поделиться",
    news_not_found: "Новость не найдена.",
    go_home: "Вернуться на главную",
    benefit_secure_title: "безопасная, надежная услуга",
  }
};