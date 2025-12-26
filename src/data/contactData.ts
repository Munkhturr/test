import { LocalizedString } from './loanProducts';

export interface Branch {
  name: LocalizedString;
  address: LocalizedString;
  phone: string;
  hours: LocalizedString;
  image: string;
}

export const contactData = {
  title: { mn: "Холбоо барих", en: "Contact Us", ru: "Связаться с нами" },
  description: {
    mn: "Бидэнтэй холбогдож, таны санхүүгийн асуултад хариулт өгье. Бид танд үргэлж туслахад бэлэн байна.",
    en: "Contact us for answers to your financial questions. We are always ready to help you.",
    ru: "Свяжитесь с нами для получения ответов на ваши финансовые вопросы. Мы всегда готовы помочь вам."
  },
  phone: "+976 90067979",
  email: "enkhfinance@gmail.com",
  workingHours: "09:00 - 18:00",
  cards: {
    phone: { mn: "Утас", en: "Phone", ru: "Телефон" },
    email: { mn: "Имэйл", en: "Email", ru: "Электронная почта" },
    hours: { mn: "Ажлын цаг", en: "Working Hours", ru: "Рабочие часы" },
    days: { mn: "Даваа-Баасан", en: "Monday-Friday", ru: "Понедельник-Пятница" }
  },
  branchesTitle: { mn: "Салбаруудын байршил", en: "Branch Locations", ru: "Расположен��е филиалов" },
  selected: { mn: "Сонгогдсон", en: "Selected", ru: "Выбрано" },
  branches: [
    {
      name: { mn: 'Төв оффис', en: 'Head Office', ru: 'Главный офис' },
      address: { mn: 'Монгол улс, Улаанбаатар хот, Хан-Уул дүүрэг 15-р хороо, Вега сити хотхон 201-р байр 202 тоот', en: 'Mongolia, Ulaanbaatar, Khan-Uul District, 15th Khoroo, Vega City Complex, Building 201, Unit 202', ru: 'Монголия, Улан-Батор, Район Хан-Уул, 15-й хороо, Комплекс Вега Сити, Здание 201, офис 202' },
      phone: '90067979',
      hours: { mn: 'Даваа-Баасан: 09:00-18:00', en: 'Mon-Fri: 09:00-18:00', ru: 'Пн-Пт: 09:00-18:00' },
      image: 'https://images.unsplash.com/photo-1624213012413-fda54df1810f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb3Jwb3JhdGUlMjBvZmZpY2UlMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc2NDQyMjY4N3ww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ]
};