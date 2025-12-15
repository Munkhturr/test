import { LocalizedString } from './loanProducts';

export interface AboutData {
  hero: {
    title: LocalizedString;
    description: LocalizedString[];
    stats: {
      founded: { label: LocalizedString; value: string };
      branches: { label: LocalizedString; value: string };
      customers: { label: LocalizedString; value: string };
      employees: { label: LocalizedString; value: string };
    };
  };
  vision: {
    title: LocalizedString;
    description: LocalizedString[];
  };
  mission: {
    title: LocalizedString;
    description: LocalizedString;
    points: LocalizedString[];
  };
  values: {
    title: LocalizedString;
    items: { title: LocalizedString; description: LocalizedString }[];
  };
  legal: {
    title: LocalizedString;
    subtitle: LocalizedString;
    license: {
      title: LocalizedString;
      number: { label: LocalizedString; value: string };
      date: { label: LocalizedString; value: string };
      validity: { label: LocalizedString; value: LocalizedString };
      button: LocalizedString;
    };
    authority: {
      title: LocalizedString;
      name: { label: LocalizedString; value: LocalizedString };
      address: { label: LocalizedString; value: LocalizedString };
      phone: { label: LocalizedString; value: string };
      button: LocalizedString;
    };
    disclaimer: LocalizedString;
  };
  reports: {
    title: LocalizedString;
    subtitle: LocalizedString;
    items: {
      name: LocalizedString;
      file: string;
    }[];
  };
}

export const aboutData: AboutData = {
  hero: {
    title: {
      mn: "Бидний тухай",
      en: "About Us",
      ru: "О нас"
    },
    description: [
      {
        mn: "ЭНХ ФАЙНАНС ББСБ нь Монгол Улсын Санхүүгийн зохицуулах хорооны 2016 оны 05 дугаар сарын 17 өдрийн 163 тоот тогтоолоор банк бус санхүүгийн үйл ажиллагаа эрхлэх тусгай зөвшөөрлийг авч 2016 онд байгуулагдсан цагаасаа эхлэн бага болон дунд орлоготой хувиараа хөдөлмөр эрхлэгч иргэн, бичил болон жижиг дунд бизнес эрхлэгчдийг дэмжих замаар иргэд болон хуулийн этгээдэд зээл олгох болон хөрөнгө оруулалт оруулах эрхтэйгээр үйл ажиллагаагаа явуулсаар байна.",
        en: "ENKH FINANCE NBFI was established in 2016 with a special license for non-banking financial activities under Resolution No. 163 dated May 17, 2016, by the Financial Regulatory Commission of Mongolia. Since its establishment, we have been operating with the authority to provide loans and investments to individuals and legal entities by supporting low to medium-income self-employed citizens and micro, small, and medium business operators.",
        ru: "НБФО ЭНХ ФАЙНАНС была основана в 2016 году со специальной лицензией на небанковскую финансовую деятельность в соответствии с Постановлением № 163 от 17 мая 2016 года Комиссии по финансовому регулированию Монголии. С момента создания мы работаем с полномочиями по предоставлению кредитов и инвестиций физическим и юридическим лицам, поддерживая самозанятых граждан с низким и средним доходом и операторов микро-, малого и среднего бизнеса."
      },
      {
        mn: "Үйлчлүүлэгчдийнхээ эрэлт хэрэгцээ, шаардлагад нийцсэн бүтээгдэхүүн үйлчилгээг мэргэжлийн өндөр түвшинд хурдан шуурхай үзүүлж, түүнийгээ улам бүр төгөлдөржүүлж, санхүүгийн үйлчилгээний үлгэр жишээ байгууллага болохоор ажиллаж байна.",
        en: "We strive to provide high-quality, fast, and efficient products and services that meet our customers' needs and requirements, continuously improving them to become an exemplary financial service institution.",
        ru: "Мы стремимся предоставлять высококачественные, быстрые и эффективные продукты и услуги, которые соответствуют потребностям и требованиям наших клиентов, постоянно совершенствуя их, чтобы стать образцовым финансовым учреждением."
      }
    ],
    stats: {
      founded: { label: { mn: "Байгуулагдсан", en: "Founded", ru: "Основан" }, value: "2016" },
      branches: { label: { mn: "Салбар", en: "Branches", ru: "Филиалы" }, value: "3" },
      customers: { label: { mn: "Үйлчлүүлэгч", en: "Customers", ru: "Клиенты" }, value: "1500+" },
      employees: { label: { mn: "Ажилчид", en: "Employees", ru: "Сотрудники" }, value: "6" }
    }
  },
  vision: {
    title: { mn: "Алсын хараа", en: "Vision", ru: "Видение" },
    description: [
      {
        mn: "Бид тогтвортой тасралтгүй өсөн дэвжиж, Харилцагчдынхаа эрэлт хэрэгцээнд нийцсэн чанартай, шинэлэг санхүүгийн бүтээгдэхүүн үйлчилгээ үзүүлж Улс эх орныхоо нийгмийн сайн сайханд хөрөнгө оруулна.",
        en: "We will grow steadily and continuously, providing quality and innovative financial products and services that meet our customers' needs, and invest in the social welfare of our country.",
        ru: "Мы будем расти стабильно и непрерывно, предоставляя качественные и инновационные финансовые продукты и услуги, отвечающие потребностям наших клиентов, и инвестировать в социальное благосостояние нашей страны."
      }
    ]
  },
  mission: {
    title: { mn: "Эрхэм зорилго", en: "Mission", ru: "Миссия" },
    description: {
      mn: "Түргэн шуурхай, найдвартай санхүүгийн үйлчилгээг үзүүлэх. Жижиг дунд бизнес эрхлэгч, аж ахуйн нэгж, иргэдийн хүсэл сонирхолд нийцсэн уян хатан, таатай нөхцөл бүхий санхүүгийн үйлчилгээг түргэн шуурхай хүргэнэ. Монгол улсынхаа нийгэм эдийн засгийн хөгжилд тодорхой хувь нэмэр оруулж ажиллах.",
      en: "To provide fast and reliable financial services. Quickly deliver flexible and favorable financial services that match the interests of small and medium business operators, enterprises, and citizens. To contribute to the socio-economic development of Mongolia.",
      ru: "Предоставлять быстрые и надежные финансовые услуги. Быстро предоставлять гибкие и выгодные финансовые услуги, соответствующие интересам операторов малого и среднего бизнеса, предприятий и граждан. Способствовать социально-экономическому развитию Монголии."
    },
    points: [
      { mn: "Хурдан шуурхай үйлчилгээ", en: "Fast and efficient service", ru: "Быстрое и эффективное обслуживание" },
      { mn: "Найдвартай санхүүгийн шийдэл", en: "Reliable financial solutions", ru: "Надежные финансовые решения" },
      { mn: "Уян хатан нөхцөл", en: "Flexible terms", ru: "Гибкие условия" }
    ]
  },
  values: {
    title: { mn: "Үнэт зүйлс", en: "Core Values", ru: "Ценности" },
    items: [
      {
        title: { mn: "Итгэл", en: "Trust", ru: "Доверие" },
        description: { mn: "Үйлчлүүлэгчдийнхээ итгэлийг хүлээн авч, хариуцлагатай ажиллах", en: "Receiving the trust of our customers and working responsibly", ru: "Получение доверия наших клиентов и ответственная работа" }
      },
      {
        title: { mn: "Ил тод байдал", en: "Transparency", ru: "Прозрачность" },
        description: { mn: "Бүх үйлчилгээ, нөхцөлийг ойлгомжтой, тодорхой байлгах", en: "Keeping all services and conditions clear and specific", ru: "Сохранение всех услуг и условий ясными и конкретными" }
      },
      {
        title: { mn: "Шуурхай байдал", en: "Speed", ru: "Скорость" },
        description: { mn: "Хурдан шийдвэр, үр дүнтэй үйлчилгээ үзүүлэх", en: "Providing fast decisions and effective service", ru: "Обеспечение быстрых решений и эффективного обслуживания" }
      },
      {
        title: { mn: "Хариуцлага", en: "Responsibility", ru: "Ответственность" },
        description: { mn: "Нийгэм, байгаль орчинд хариуцлагатай үйл ажиллагаа явуулах", en: "Conducting operations responsibly towards society and the environment", ru: "Ответственное ведение деятельности по отношению к обществу и окружающей среде" }
      }
    ]
  },
  legal: {
    title: { mn: "Лиценз болон эрх зүйн мэдээлэл", en: "License and Legal Information", ru: "Лицензионная и правовая информация" },
    subtitle: { mn: "Бид Монгол Улсын Санхүүгийн зохицуулах хорооны хяналтад үйл ажиллагаа явуулдаг", en: "We operate under the supervision of the Financial Regulatory Commission of Mongolia", ru: "Мы работаем под надзором Комиссии по финансовому регулированию Монголии" },
    license: {
      title: { mn: "Лицензийн мэдээлэл", en: "License Information", ru: "Информация о лицензии" },
      number: { label: { mn: "Лицензийн дугаар", en: "License Number", ru: "Номер лицензии" }, value: "ТЗ 101/579" },
      date: { label: { mn: "Олгосон огноо", en: "Issued Date", ru: "Дата выдачи" }, value: "2016.07.27" },
      validity: { label: { mn: "Хүчинтэй хугацаа", en: "Validity", ru: "Срок действия" }, value: { mn: "Хугацаагүй", en: "Indefinite", ru: "Бессрочный" } },
      button: { mn: "Лиценз харах (PDF)", en: "View License (PDF)", ru: "Псмотреть лицензию (PDF)" }
    },
    authority: {
      title: { mn: "Хяналтын байгууллага", en: "Regulatory Authority", ru: "Регулирующий орган" },
      name: { label: { mn: "Байгууллагын нэр", en: "Organization Name", ru: "Название организации" }, value: { mn: "Санхүүгийн зохицуулах хороо", en: "Financial Regulatory Commission", ru: "Комиссия по финансовому регулированию" } },
      address: { label: { mn: "Хаяг", en: "Address", ru: "Адрес" }, value: { mn: "Засгийн газрын IV байр, Бага тойруу 3, Чингэлтэй дүүрэг, Улаанбаатар хот, Монгол улс 15160", en: "Government Building IV, Baga Toiruu 3, Chingeltei District, Ulaanbaatar, Mongolia 15160", ru: "Дом правительства IV, Бага Тойруу 3, Район Чингэлтэй, Улан-Батор, Монголия 15160" } },
      phone: { label: { mn: "Утас", en: "Phone", ru: "Телефон" }, value: "+976 51-261665" },
      button: { mn: "Вэб хуудас руу очих", en: "Visit Website", ru: "Посетить веб-сайт" }
    },
    disclaimer: { mn: "Бид хууль тогтоомжийг бүрэн дагаж мөрдөж, үйлчлүүлэгчдийнхээ эрх ашгийг хамгаалахыг эрхэмлэдэг.", en: "We fully comply with laws and regulations and value protecting our customers' interests.", ru: "Мы полностью соблюдаем законы и правила и ценим защиту интересов наших клиентов." }
  },
  reports: {
    title: { mn: "Тайлан ба баримт бичиг", en: "Reports & Documents", ru: "Отчеты и документы" },
    subtitle: { mn: "Манай үйл ажиллагааны тайлан болон бодлого, дүрмүүдтэй танилцана уу", en: "View our activity reports and policies", ru: "Ознакомьтесь с нашими отчетами о деятельности и политиками" },
    items: [
      {
        name: { mn: "2024 оны үйл ажиллагааны тайлан", en: "2024 Activity Report", ru: "Отчет о деятельности за 2024 год" },
        file: "/2024-оны-үйл-ажиллагааны-тайлан.pdf"
      },
      {
        name: { mn: "Ашиг сонирхлын зөрчлөөс сэргийлэх дүрэм", en: "Conflict of Interest Prevention Policy", ru: "Политика предотвращения конфликта интересов" },
        file: "/Ашиг сонирхлын зөрчлөөс сэргийлэх дурэм.pdf"
      }
    ]
  }
};