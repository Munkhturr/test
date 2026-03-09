import { LocalizedString } from './loanProducts';

export interface FAQItem {
  question: LocalizedString;
  answer: LocalizedString;
}

export interface FAQCategory {
  category: LocalizedString;
  questions: FAQItem[];
}

export const faqData: {
  title: LocalizedString;
  subtitle: LocalizedString;
  categories: FAQCategory[];
  cta: {
    title: LocalizedString;
    description: LocalizedString;
    callButton: LocalizedString;
    emailButton: LocalizedString;
  };
} = {
  title: { mn: "Түгээмэл асуултууд", en: "Frequently Asked Questions", ru: "Часто задаваемые вопросы" },
  subtitle: { mn: "Манай үйлчилгээний талаар түгээмэл асуудаг асуултууд болон хариултууд", en: "Frequently asked questions about our services", ru: "Часто задаваемые вопросы о наших услугах" },
  categories: [
    {
      category: { mn: 'Ерөнхий асуултууд', en: 'General Questions', ru: 'Общие вопросы' },
      questions: [
        {
          question: { mn: 'ББСБ гэж юу вэ?', en: 'What is an NBFI?', ru: 'Что такое НБФИ?' },
          answer: { 
            mn: 'ББСБ буюу Банк Бус Санхүүгийн Байгууллага нь банк биш боловч зээл олгох эрх бүхий санхүүгийн байгууллага юм. Бид Монгол Улсын Санхүүгийн зохицуулах хорооны лицензтэй, хяналтанд үйл ажиллагаа явуулдаг.',
            en: 'NBFI stands for Non-Banking Financial Institution. We are a licensed financial institution authorized to provide loans under the supervision of the Financial Regulatory Commission of Mongolia.',
            ru: 'НБФИ — это небанковская финансовая организация. Мы являемся лицензированным финансовым учреждением, уполномоченным предоставлять кредиты под надзором Комиссии по финансовому регулированию Монголии.'
          },
        },
        {
          question: { mn: 'Та нар хаана байрладаг вэ?', en: 'Where are you located?', ru: 'Где вы находитесь?' },
          answer: {
            mn: 'Манай төв салбар Улаанбаатар хотын Сүхбаатар дүүрэгт байрладаг. Мөн Хан-Уул, Баянзүрх дүүрэгт салбартай. Дэлгэрэнгүй хаягийг "Холбоо барих" хэсгээс харна уу.',
            en: 'Our head office is located in Sukhbaatar District, Ulaanbaatar. We also have branches in Khan-Uul and Bayanzurkh districts. Please see the "Contact" section for detailed addresses.',
            ru: 'Наш головной офис находится в районе Сухэ-Батор, Улан-Батор. У нас также есть филиалы в районах Хан-Уул и Баянзурх. Подробные адреса см. в разделе «Контакты».'
          },
        },
        {
          question: { mn: 'Ажлын цаг хэдээс хэдий вэ?', en: 'What are your working hours?', ru: 'Каковы ваши рабочие часы?' },
          answer: {
            mn: 'Бид Даваа-Баасан гарагт 09:00-18:00 цагийн хооронд үйлчилгээ үзүүлдэг. Амралт, баярын өдрүүд хаалттай байна. Онлайн үйлчилгээ 24/7 ажиллаж байна.',
            en: 'We are open Monday-Friday from 09:00 to 18:00. We are closed on weekends and holidays. Online services are available 24/7.',
            ru: 'Мы открыты с понедельника по пятницу с 09:00 до 18:00. Мы закрыты в выходные и праздничные дни. Онлайн-услуги доступны 24/7.'
          },
        },
      ],
    },
    {
      category: { mn: 'Зээлийн хүсэлт', en: 'Loan Application', ru: 'Заявка на кредит' },
      questions: [
        {
          question: { mn: 'Зээлийн хүсэлт гаргахад ямар баримт бичиг шаардлагатай вэ?', en: 'What documents are required for a loan application?', ru: 'Какие документы требуются для заявки на кредит?' },
          answer: {
            mn: 'Үндсэн баримтууд: 1) Иргэний үнэмлэх, 2) Орлогын баталгаа (цалингийн хуудас, татварын тайлан гэх мэт), 3) Ажлын байрны баталгаа. Зээлийн төрлөөс хамаарч нэмэлт баримт шаардагдаж болно.',
            en: 'Basic documents: 1) ID card, 2) Proof of income (payslip, tax return, etc.), 3) Proof of employment. Additional documents may be required depending on the loan type.',
            ru: 'Основные документы: 1) Удостоверение личности, 2) Подтверждение дохода (расчетный листок, налоговая декларация и т. д.), 3) Подтверждение трудоустройства. В зависимости от типа кредита могут потребоваться дополнительные документы.'
          },
        },
        {
          question: { mn: 'Онлайн хүсэлт гаргаж болох уу?', en: 'Can I apply online?', ru: 'Могу ли я подать заявку онлайн?' },
          answer: {
            mn: 'Тийм, бид онлайн зээлийн хүсэлт хүлээн авдаг. Вэб сайт дээрх "Зээл хүсэх" хэсгээр хүсэлтээ илгээнэ үү. Манай мэргэжилтэн танд 24 цагийн дотор холбогдож, дэлгэрэнгүй зааварчилна.',
            en: 'Yes, we accept online loan applications. Please submit your request through the "Apply for Loan" section on our website. Our specialist will contact you within 24 hours.',
            ru: 'Да, мы принимаем онлайн-заявки на кредит. Пожалуйста, отправьте запрос через раздел «Подать заявку» на нашем сайте. Наш специалист свяжется с вами в течение 24 часов.'
          },
        },
      ],
    },
    {
      category: { mn: 'Зээлийн нөхцөл', en: 'Loan Terms', ru: 'Условия кредита' },
      questions: [
        {
          question: { mn: 'Зээлийн хүү хэдээс эхэлдэг вэ?', en: 'What are the interest rates?', ru: 'Каковы процентные ставки?' },
          answer: {
            mn: 'Зээлийн хүү төрөл бүрт өөр: Цалингийн зээл 15%-иас, Хэрэглээний зээл 18%-иас, Бизнесийн зээл 20%-иас эхэлдэг. Бодит хүү таны эрсдэлийн үнэлгээ, зээлийн хэмжээ, хугацаанаас хамаарна.',
            en: 'Interest rates vary by type: Salary loans start from 15%, Consumer loans from 18%, Business loans from 20%. The actual rate depends on your risk assessment, loan amount, and term.',
            ru: 'Процентные ставки варьируются в зависимости от типа: Зарплатные кредиты от 15%, Потребительские кредиты от 18%, Бизнес-кредиты от 20%. Фактическая ставка зависит от вашей оценки рисков, суммы кредита и срока.'
          },
        },
        {
          question: { mn: 'Барьцаа хөрөнгө шаардлагатай юу?', en: 'Is collateral required?', ru: 'Требуется ли залог?' },
          answer: {
            mn: '10 сая хүртэл хэрэглээний болон цалингийн зээлд барьцаа хөрөнгө шаардлагагүй. Их хэмжээний зээл, бизнесийн зээл, орон сууц, авто машины зээлд барьцаа хөрөнгө шаардлагатай.',
            en: 'Collateral is not required for consumer and salary loans up to 10 million MNT. Collateral is required for large loans, business loans, housing, and car loans.',
            ru: 'Залог не требуется для потребительских и зарплатных кредитов до 10 млн тугриков. Залог требуется для крупных кредитов, бизнес-кредитов, жилищных и автокредитов.'
          },
        },
      ],
    },
  ],
  cta: {
    title: { mn: "Хариулт олдсонгүй юу?", en: "Didn't find an answer?", ru: "Не нашли ответ?" },
    description: { 
      mn: "Хэрэв та хайж буй хариултаа олоогүй бол манай тусламжийн багтай холбогдоорой. Бид танд туслахад таатай байх болно.",
      en: "If you didn't find the answer you were looking for, please contact our support team. We will be happy to help you.",
      ru: "Если вы не нашли искомый ответ, пожалуйста, свяжитесь с нашей службой поддержки. Мы будем рады помочь вам."
    },
    callButton: { mn: "+976 90067979 руу залгах", en: "Call +976 90067979", ru: "Позвонить +976 90067979" },
    emailButton: { mn: "enkhfinance@gmail.com руу бичих", en: "Email enkhfinance@gmail.com", ru: "Написать на enkhfinance@gmail.com" }
  }
};