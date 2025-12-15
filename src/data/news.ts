import { LocalizedString } from './loanProducts';

export interface NewsItem {
  id: string;
  title: LocalizedString;
  date: string;
  excerpt: LocalizedString;
  content: LocalizedString;
  image: string;
}

export const newsData: NewsItem[] = [
  {
    id: '1',
    title: {
      mn: "Зээлийн түүх гэж юу вэ? Яагаад чухал вэ?",
      en: "What is Credit History? Why is it Important?",
      ru: "Что такое кредитная история? Почему это важно?"
    },
    date: "2025.11.10",
    excerpt: {
      mn: "Таны санхүүгийн нэрийн хуудас — зээлийн түүх ба оноо. Банк, ББСБ-аас зээл авахад зээлийн түүх хамгийн чухал шалгуур болдог.",
      en: "Your financial reputation — credit history and score. Credit history is the most important criterion when getting a loan from banks and NBFIs.",
      ru: "Ваша финансовая репутация — кредитная история и рейтинг. Кредитная история является важнейшим критерием при получении кредита в банках и НБФИ."
    },
    content: {
      mn: `ТАНЫ САНХҮҮГИЙН НЭРИЙН ХУУДАС — ЗЭЭЛИЙН ТҮҮХ БА ОНОО

Өнөөдөр банк, банк бус санхүүгийн байгууллага (ББСБ)-аас зээл авах гэж буй хүн бүрийн хувьд зээлийн түүх гэдэг ойлголт хамгийн чухал шалгуур болдог. Энэ нь таны өмнөх зээл, төлбөрийн зан төлөвийг илтгэдэг бөгөөд санхүүгийн нэр хүндийн "оноо" гэж хэлж болно.

Зээлийн түүх гэж юу вэ?

Зээлийн түүх гэдэг нь таны өмнө нь авч байсан зээл, зээлийн карт, төлбөрийн мэдээлэл, хугацаа хэтэрсэн эсэх зэрэг мэдээллийг багтаасан санхүүгийн бүртгэл юм. Энэ мэдээллийг Монгол Улсад зээлийн мэдээллийн төв хадгалж дараа нь банк болон ББСБ-ууд зээл олгохдоо таны итгэлцлийг үнэлэхэд ашигладаг мэдээлэл. Зээлжих зэрэглэл тооцож оноон дээр тулгуурлан таны ямар зээлдэгч вэ гэдгийг илүү хялбар байдлаар гаргадаг болсон.

Зээлийн оноо Score гэж юу вэ?

Зээлийн түүх дээр үндэслэн танд оноо өгдөг бөгөөд үүнийг "Credit Score" гэж нэрлэдэг. Энэ оноо нь таны санхүүгийн сахилга бат, итгэлцлийг тоон хэлбэрээр илэрхийлдэг үзүүлэлт юм. Монгол улсад зээлийн оноо ихэвчлэн 300–999 хооронд хэлбэлздэг.

• 700 ба түүнээс дээш — Маш сайн түүхтэй, итгэлтэй зээлдэгч
• 550–699 — Дундаж түвшин, зээлийн нөхцөл хязгаартай
• 550-аас доош — Эрсдэлтэй зээлдэгч гэж үздэг

Таны оноо өндөр байх тусам дараагийн зээлийг илүү хялбар, бага хүүтэй авах боломж нэмэгддэг.

Тэгвэл, яагаад зээлийн түүх болон оноо чухал вэ?

Хамгийн түрүүнд зээл авах боломжийг тодорхойлдог: Сайн зээлийн түүхтэй хүн бол банк, ББСБ-д итгэл төрүүлдэг. Харин хугацаа хэтэрсэн, төлөөгүй зээлтэй бол дараагийн удаа зээл авахад хүндрэлтэй болдог.

Зээлийн хүү, нөхцөлд нөлөөлдөг: Итгэлтэй зээлдэгчид илүү бага хүүтэй, урт хугацаатай нөхцөл санал болгодог. Харин муу түүхтэй бол хүү өндөр, барьцаа чанга байх магадлалтай.

Таны санхүүгийн сахилга бат харуулдаг: Төлбөрөө цагт нь төлдөг, хариуцлагатай хүн гэдгийг банк болон санхүүгийн байгууллагууд зээлийн түүхээр дамжуулан хардаг.

Ирээдүйн боломжуудыг нэмэгдүүлдэг: Машин, орон сууцны лизинг, гар утасны гэрээ, бүр ажилд орох үед ч таны зээлийн түүхийг шалгах тохиолдол ч бий.

Зээлийн оноогоо сайжруулах зөвлөгөө

Зээлийн төлбөрөө хугацаандаа төлж хэвших. Төлөхөд хүндрэл гарвал банк, ББСБ-тайгаа урьдчилан тохиролц ярилцах. Хэт олон зээл зэрэг авахгүй байх энэ нь маш эрсдэлтэй байдаг. Жилд нэг удаа зээлийн мэдээллээ шалгаж, алдаа гарсан эсэхийг нягталж хэвшээрэй.

Зээлийн түүх бол таны санхүүгийн нэрийн хуудас юм. Түүнийг зөв удирдаж, итгэлтэй түүх бий болгосноор ирээдүйд илүү уян хатан, ашигтай нөхцөлөөр зээл авах боломж бүрдэнэ.

Товчхондоо — сайн зээлийн түүхтэй хүн бол сайн итгэл даадаг зээлдэгч юм.`,
      en: `YOUR FINANCIAL REPUTATION — CREDIT HISTORY AND SCORE

Today, for anyone seeking a loan from banks or non-bank financial institutions (NBFIs), credit history has become the most important criterion. It reflects your past loan and payment behavior and can be called your financial reputation "score."

What is Credit History?

Credit history is a financial record that includes information about your previous loans, credit cards, payment information, whether you've missed payments, and more. In Mongolia, this information is stored by the credit information center and is used by banks and NBFIs to assess your creditworthiness when granting loans. Credit ratings are calculated and based on your score, making it easier to determine what kind of borrower you are.

What is a Credit Score?

Based on your credit history, you are given a score, which is called a "Credit Score." This score is a numerical indicator that expresses your financial discipline and creditworthiness. In Mongolia, credit scores typically range from 300 to 999.

• 700 and above — Excellent history, trustworthy borrower
• 550–699 — Average level, limited loan terms
• Below 550 — Considered a risky borrower

The higher your score, the easier it becomes to get your next loan with lower interest rates.

So, why are credit history and score important?

First, it determines your ability to get a loan: A person with good credit history builds trust with banks and NBFIs. However, if you have overdue or unpaid loans, it becomes difficult to get a loan next time.

It affects loan interest rates and terms: Trustworthy borrowers are offered lower interest rates and longer-term conditions. Those with poor history may face higher interest rates and stricter collateral requirements.

It shows your financial discipline: Banks and financial institutions use credit history to see if you pay on time and are a responsible person.

It increases future opportunities: Your credit history may be checked when leasing a car or apartment, signing a mobile phone contract, or even when applying for a job.

Tips for Improving Your Credit Score

Pay your loan payments on time. If you have difficulty paying, communicate with your bank or NBFI in advance. Don't take out too many loans at once; this is very risky. Check your credit information once a year and verify if there are any errors.

Credit history is your financial resume. By managing it properly and building a trustworthy history, you'll have the opportunity to get loans with more flexible and favorable terms in the future.

In short — a person with good credit history is a trustworthy borrower.`,
      ru: `ВАША ФИНАНСОВАЯ РЕПУТАЦИЯ — КРЕДИТНАЯ ИСТОРИЯ И РЕЙТИНГ

Сегодня для всех, кто хочет получить кредит в банке или небанковской финансовой организации (НБФИ), кредитная история стала важнейшим критерием. Она отражает ваше прошлое поведение в отношении кредитов и платежей и может называться вашим финансовым "рейтингом".

Что такое кредитная история?

Кредитная история — это финансовая запись, которая включает информацию о ваших предыдущих кредитах, кредитных картах, платежной информации, просрочках и т.д. В Монголии эта информация хранится в центре кредитной информации и используется банками и НБФИ для оценки вашей кредитоспособности при выдаче кредитов. Кредитный рейтинг рассчитывается на основе вашего балла, что облегчает определение того, каким заемщиком вы являетесь.

Что такое кредитный рейтинг (Score)?

На основе вашей кредитной истории вам присваивается балл, который называется "Credit Score". Этот балл является числовым показателем, выражающим вашу финансовую дисциплину и кредитоспособность. В Монголии кредитный рейтинг обычно колеблется от 300 до 999.

• 700 и выше — Отличная история, надежный заемщик
• 550–699 — Средний уровень, ограниченные условия кредитования
• Ниже 550 — Считается рискованным заемщиком

Чем выше ваш балл, тем легче получить следующий кредит с более низкой процентной ставкой.

Итак, почему кредитная история и рейтинг важны?

Во-первых, это определяет вашу возможность получить кредит: Человек с хорошей кредитной историей вызывает доверие у банков и НБФИ. Однако, если у вас есть просроченные или неоплаченные кредиты, в следующий раз получить кредит будет сложно.

Это влияет на процентные ставки и условия кредита: Надежным заемщикам предлагаются более низкие процентные ставки и долгосрочные условия. Тем, у кого плохая история, могут столкнуться с более высокими ставками и строгими требованиями к залогу.

Это показывает вашу финансовую дисциплину: Банки и финансовые организации через кредитную историю видят, платите ли вы вовремя и являетесь ли ответственным человеком.

Это увеличивает будущие возможности: Ваша кредитная история может проверяться при лизинге автомобиля или квартиры, заключении контракта на мобильный телефон или даже при приеме на работу.

Советы по улучшению кредитного рейтинга

Оплачивайте кредитные платежи вовремя. Если возникают трудности с оплатой, заранее свяжитесь с вашим банком или НБФИ. Не берите слишком много кредитов одновременно; это очень рискованно. Раз в год проверяйте свою кредитную информацию и проверяйте наличие ошибок.

Кредитная история — это ваше финансовое резюме. Правильно управляя ею и создавая надежную историю, вы получите возможность в будущем получать кредиты на более гибких и выгодных условиях.

Короче говоря — человек с хорошей кредитной историей — это надежный заемщик.`
    },
    image: "https://images.unsplash.com/photo-1761264889404-a194af20ae90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBrZXlzJTIwaGFuZCUyMGRyaXZpbmclMjBsdXh1cnl8ZW58MXx8fHwxNzY0MzIwNzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: '2',
    title: {
      mn: "Шуурхай зээлийн үйлчилгээ",
      en: "Express Loan Service",
      ru: "Услуга экспресс-кредитования"
    },
    date: "2025.11.05",
    excerpt: {
      mn: "Барьцаагүй, шуурхай зээлийг 5 минутад авах боломж. 10 сая хүртэлх төгрөгийн зээл.",
      en: "Opportunity to get an unsecured, express loan in 5 minutes. Loans up to 10 million MNT.",
      ru: "Возможность получить беззалоговый экспресс-кредит за 5 минут. Кредиты до 10 млн тугриков."
    },
    content: {
      mn: `Таны санхүүгийн яаралтай хэрэгцээг шийдвэрлэх Шуурхай зээлийн үйлчилгээг бид санал болгож байна.
      
      Давуу талууд:
      • Барьцаа хөрөнгө шаардахгүй
      • Зөвхөн цахим үнэмлэхтэй байхад хангалттай
      • 5 минутын дотор шийдвэрлэгдэнэ
      • 10 сая төгрөг хүртэлх зээлийн эрх
      
      Та манай салбар дээр биеэр ирэх эсвэл цахимаар хүсэлтээ илгээх боломжтой. Цалингийн орлоготой эсвэл тогтмол орлоготой иргэн бүр хамрагдах боломжтой.`,
      en: `We offer Express Loan services to solve your urgent financial needs.

      Advantages:
      • No collateral required
      • Only digital ID required
      • Resolved within 5 minutes
      • Credit limit up to 10 million MNT

      You can visit our branch in person or submit a request online. Anyone with salary income or regular income can apply.`,
      ru: `Мы предлагаем услуги экспресс-кредитования для решения ваших срочных финансовых потребностей.

      Преимущества:
      • Залог не требуется
      • Требуется только цифровое удостоверение личности
      • Решение в течение 5 минут
      • Кредитный лимит до 10 млн тугриков

      Вы можете посетить наш филиал лично или отправить запрос онлайн. Подать заявку может любой, у кого есть зарплата или постоянный доход.`
    },
    image: "https://images.unsplash.com/photo-1661246625079-b6a5c6802c46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBiYW5raW5nJTIwYXBwJTIwcGhvbmUlMjBjb2ZmZWV8ZW58MXx8fHwxNzY0MzIwNzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: '3',
    title: {
      mn: "Хамтын ажиллагаа өргөжлөө",
      en: "Partnership Expanded",
      ru: "Партнерство расширено"
    },
    date: "2025.11.01",
    excerpt: {
      mn: "Бид харилцагчдадаа илүү ойртож, салбар сүлжээгээ өргөжүүлж байна. Шинэ салбарын нээлт.",
      en: "We are getting closer to our customers and expanding our branch network. Opening of a new branch.",
      ru: "Мы становимся ближе к нашим клиентам и расширяем филиальную сеть. Открытие нового филиала."
    },
    content: {
      mn: `Alliance Capital нь харилцагчдадаа илүү ойртож, үйлчилгээний чанар хүртээмжийг нэмэгдүүлэх зорилгоор шинэ салбараа нээлээ.
      
      Шинэ салбарын байршил:
      Хан-Уул дүүрэг, 11-р хороо, Зайсан Сквер худалдааны төв, 3 давхар
      
      Цагийн хуваарь:
      Даваа - Баасан: 09:00 - 18:00
      Бямба: 10:00 - 15:00
      Ням: Амарна
      
      Бид шинэ салбартаа харилцагч таныг тав тухтай орчинд, түргэн шуурхай үйлчилгээг үзүүлэхээр хүлээж байна.`,
      en: `Alliance Capital has opened a new branch to get closer to our customers and increase the quality and accessibility of our services.

      New branch location:
      Khan-Uul District, 11th Khoroo, Zaisan Square Shopping Center, 3rd Floor

      Schedule:
      Monday - Friday: 09:00 - 18:00
      Saturday: 10:00 - 15:00
      Sunday: Closed

      We look forward to welcoming you to our new branch in a comfortable environment and providing fast service.`,
      ru: `Alliance Capital открыла новый филиал, чтобы стать ближе к нашим клиентам и повысить качество и доступность наших услуг.

      Расположение нового филиала:
      Район Хан-Уул, 11-й хороо, торговый центр Zaisan Square, 3-й этаж

      Расписание:
      Понедельник - Пятница: 09:00 - 18:00
      Суббота: 10:00 - 15:00
      Воскресенье: Выходной

      Мы с нетерпением ждем возможности приветствовать вас в нашем новом филиале в комфортной обстановке и предоставить быстрое обслуживание.`
    },
    image: "https://images.unsplash.com/photo-1731034036513-a16e89a2b40d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBtb25nb2xpYSUyMG9mZmljZSUyMGZpbmFuY2V8ZW58MXx8fHwxNzY0MzIwNzQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];