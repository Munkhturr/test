export interface LocalizedString {
  mn: string;
  en: string;
  ru: string;
}

export interface OrganizationalNode {
  id: string;
  title: LocalizedString;
  description?: LocalizedString;
  level: number;
  children?: string[];
}

export const organizationalStructure: Record<string, OrganizationalNode> = {
  shareholder: {
    id: 'shareholder',
    title: {
      mn: 'Хувьцаа эзэмшигч',
      en: 'Shareholder',
      ru: 'Акционер'
    },
    description: {
      mn: 'Компанийн эзэмшил, стратегийн чиглэл тодорхойлогч',
      en: 'Company ownership and strategic direction',
      ru: 'Владелец компании и стратегическое направление'
    },
    level: 1,
    children: ['audit-committee', 'board']
  },
  'audit-committee': {
    id: 'audit-committee',
    title: {
      mn: 'Дотоод Аудитын хороо',
      en: 'Internal Audit Committee',
      ru: 'Комитет внутреннего аудита'
    },
    description: {
      mn: 'Үйл ажиллагааны хяналт, эрсдэлийн үнэлгээ',
      en: 'Operations oversight and risk assessment',
      ru: 'Надзор за операциями и оценка рисков'
    },
    level: 2,
    children: []
  },
  board: {
    id: 'board',
    title: {
      mn: 'Төлөөлөн удирдах зөвлөл',
      en: 'Board of Directors',
      ru: 'Совет директоров'
    },
    description: {
      mn: 'Стратегийн удирдлага, шийдвэр гаргалт',
      en: 'Strategic management and decision making',
      ru: 'Стратегическое управление и принятие решений'
    },
    level: 2,
    children: ['ceo']
  },
  ceo: {
    id: 'ceo',
    title: {
      mn: 'Гүйцэтгэх захирал',
      en: 'Executive Director / CEO',
      ru: 'Исполнительный директор / Генеральный директор'
    },
    description: {
      mn: 'Өдөр тутмын үйл ажиллагааны удирдлага',
      en: 'Day-to-day operational management',
      ru: 'Повседневное операционное управление'
    },
    level: 3,
    children: ['finance', 'credit-committee', 'branch']
  },
  finance: {
    id: 'finance',
    title: {
      mn: 'Санхүү бүртгэлийн газар',
      en: 'Finance Department',
      ru: 'Финансовый отдел'
    },
    description: {
      mn: 'Санхүүгийн удирдлага, тайлагнал',
      en: 'Financial management and reporting',
      ru: 'Финансовое управление и отчетность'
    },
    level: 4,
    children: []
  },
  'credit-committee': {
    id: 'credit-committee',
    title: {
      mn: 'Зээлийн хороо',
      en: 'Credit Committee',
      ru: 'Кредитный комитет'
    },
    description: {
      mn: 'Зээлийн шийдвэр гаргалт, эрсдэлийн үнэлгээ',
      en: 'Credit decision making and risk assessment',
      ru: 'Принятие кредитных решений и оценка рисков'
    },
    level: 4,
    children: []
  },
  branch: {
    id: 'branch',
    title: {
      mn: 'Салбар',
      en: 'Branch',
      ru: 'Филиал'
    },
    description: {
      mn: 'Харилцагчийн үйлчилгээ, зээлийн гүйцэтгэл',
      en: 'Customer service and loan execution',
      ru: 'Обслуживание клиентов и исполнение кредитов'
    },
    level: 4,
    children: []
  }
};

export const rootNodeId = 'shareholder';
