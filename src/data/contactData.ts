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
    },
    {
      name: { mn: 'Салбар 1', en: 'Branch 1', ru: 'Филиал 1' },
      address: { mn: 'БЗД, 24-р хороо, Цахлай, Да хүрээ гудамж, 62/17 тоот (Дизель хүрээ зах, захиргааны байранд)', en: 'BZD, 24th Khoroo, Tsakhlai, Da Khuree Street, 62/17 (Diesel Khuree Market, Admin Building)', ru: 'БЗД, 24-й хороо, Цахлай, Улица Да Хурээ, 62/17 (Рынок Дизель Хурээ, Административное здание)' },
      phone: '86072216',
      hours: { mn: 'Даваа-Баасан: 09:00-18:00', en: 'Mon-Fri: 09:00-18:00', ru: 'Пн-Пт: 09:00-18:00' },
      image: 'https://images.unsplash.com/photo-1674557062437-8198b67df9a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5rJTIwYnJhbmNoJTIwaW50ZXJpb3IlMjB3YWl0aW5nJTIwYXJlYXxlbnwxfHx8fDE3NjQ0OTM0NTV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: { mn: 'Салбар 2', en: 'Branch 2', ru: 'Филиал 2' },
      address: { mn: 'СХД, 32-р хороо, “Автоком” худалдаа үйлчилгээний төвийн “Б” блок 226 тоот', en: 'SKhD, 32nd Khoroo, "Autocom" Trade Center, Block B, Room 226', ru: 'СХД, 32-й хороо, Торговый центр «Автоком», Блок Б, офис 226' },
      phone: '89982117',
      hours: { mn: 'Даваа-Баасан: 09:00-18:00', en: 'Mon-Fri: 09:00-18:00', ru: 'Пн-Пт: 09:00-18:00' },
      image: 'https://images.unsplash.com/photo-1742156524915-f72d6332f38f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBnbGFzcyUyMGZhY2FkZXxlbnwxfHx8fDE3NjQ0OTM0NTh8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: { mn: 'Салбар 3', en: 'Branch 3', ru: 'Филиал 3' },
      address: { mn: 'Өвөрхангай, Арвайхээр сум, 5-р баг, Арвайхээр 239 байр, 18 тоот', en: 'Uvurkhangai, Arvaikheer Soum, 5th Bag, Arvaikheer 239 Building, Apt 18', ru: 'Уверхангай, Арвайхээр сум, 5-я бригада, Дом Арвайхээр 239, кв. 18' },
      phone: '-',
      hours: { mn: 'Даваа-Баасан: 09:00-18:00', en: 'Mon-Fri: 09:00-18:00', ru: 'Пн-Пт: 09:00-18:00' },
      image: 'https://images.unsplash.com/photo-1700168333952-3d44a3f427af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMG9mZmljZSUyMGJ1aWxkaW5nJTIwc3VubnklMjBkYXl8ZW58MXx8fHwxNzY0NDkzNDYxfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
  ]
};