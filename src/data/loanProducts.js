export const loanProducts = {
    carLoan: {
        id: 'car-loan',
        slug: 'car-loan',
        name: {
            mn: 'Автомашины зээл',
            en: 'Car Loan',
            ru: 'Автокредит'
        },
        tagline: {
            mn: 'Гаальтай болон дугаартай автомашин авах зээл',
            en: 'Loan for imported and registered vehicles',
            ru: 'Кредит на импортные и зарегистрированные автомобили'
        },
        description: {
            mn: 'Та хүссэн автомашинаа худалдан авахад тань бид тусална. Бид танд хамгийн таатай нөхцөл, хурдан шуурхай үйлчилгээг санал болгож байна. Таны сонгосон автомашиныг бид зах зээлийн үнэлгээгээр үнэлж, зээлийн дээд хэмжээг тогтооно.',
            en: 'We help you buy the car you want. We offer you the most favorable conditions and fast service. We will value your chosen car at market value and determine the maximum loan amount.',
            ru: 'Мы поможем вам купить желаемый автомобиль. Мы предлагаем вам самые выгодные условия и быстрое обслуживание. Мы оценим выбранный вами автомобиль по рыночной стоимости и определим максимальную сумму кредита.'
        },
        terms: {
            interestRate: 34.8,
            interestRateRange: '2.5% - 3.0%',
            minAmount: 5000000,
            maxAmount: 200000000,
            maxAmountDisplay: 'Автомашины үнийн 60%',
            minTerm: 12,
            maxTerm: 48,
            downPayment: 40,
            processingTime: '10 минут'
        },
        features: [
            {
                icon: 'clock',
                title: { mn: 'Хурдан шийдвэр', en: 'Fast Decision', ru: 'Быстрое решение' },
                description: { mn: 'Зээлийн шийдвэр 10 минутанд гарна', en: 'Loan decision within 10 minutes.', ru: 'Решение по кредиту в течение 10 минут.' }
            },
            {
                icon: 'wallet',
                title: { mn: 'Харъяалал харгалзахгүй', en: 'Location Independent', ru: 'Независимо от местоположения' },
                description: { mn: 'Нийслэл, орон нутгийн иргэдэд зээл судлана', en: 'We serve both capital and rural residents.', ru: 'Обслуживаем как столичных, так и сельских жителей.' }
            },
            {
                icon: 'car',
                title: { mn: 'Бүх төрлийн машин', en: 'All Car Types', ru: 'Все типы автомобилей' },
                description: { mn: 'Гаальтай болон дугаартай бүх төрлийн автомашин.', en: 'All types of imported and registered cars.', ru: 'Все виды импортных и зарегистрированных автомобилей.' }
            }
        ],
        requirements: {
            eligibility: [
                { mn: 'Зээлийн түүх – Зээлийн муу түүхгүй байх', en: 'Credit history – No bad credit history', ru: 'Кредитная история – Нет плохой кредитной истории' },
                { mn: 'Төлбөрийн чадвар – Цалингийн эсвэл бизнесийн орлоготой байх', en: 'Payment ability – Have salary or business income', ru: 'Платежеспособность – Иметь зарплату или доход от бизнеса' },
                { mn: 'Хамтран зээлдэгч – Гэр бүлийн гишүүн байх', en: 'Co-borrower – Family member', ru: 'Созаемщик – Член семьи' },
                { mn: 'Барьцаа хөрөнгө – Худалдан авч буй автомашин', en: 'Collateral – Vehicle being purchased', ru: 'Залог – Приобретаемый автомобиль' },
                { mn: 'Оршин суугаа хаяг – Тодорхой оршин суугаа хаягтай байх', en: 'Residence – Have a specific address', ru: 'Место жительства – Иметь определенный адрес' }
            ],
            documents: [
                { mn: 'Банкны дансны хуулга (12 сар)', en: 'Bank statement (12 months)', ru: 'Банковская выписка (12 месяцев)' },
                { mn: 'Нийгмийн даатгалын лавлагаа (emongolia 2 жил)', en: 'Social insurance certificate (emongolia 2 years)', ru: 'Справка о социальном страховании (emongolia 2 года)' },
                { mn: 'Бусад лавлагаа (emongolia)', en: 'Other certificates (emongolia)', ru: 'Другие справки (emongolia)' }
            ]
        },
        applicationProcess: [
            { mn: 'Хүсэлт илгээх', en: 'Submit application', ru: 'Отправить заявку' },
            { mn: 'Бичиг баримт бүрдүүлэх', en: 'Submit documents', ru: 'Подать документы' },
            { mn: 'Зээлийн судалгаа', en: 'Loan analysis', ru: 'Кредитный анализ' },
            { mn: 'Гэрээ байгуулах', en: 'Sign contract', ru: 'Подписать контракт' },
            { mn: 'Зээл олгох', en: 'Disbursement', ru: 'Выдача' }
        ],
        faq: [
            {
                question: { mn: 'Зээл шийдвэрлэх хугацаа хэд вэ?', en: 'How long does approval take?', ru: 'Сколько времени занимает одобрение?' },
                answer: { mn: 'Бичиг баримт бүрэн бүрдсэнээс хойш 10 минутанд шийдвэрлэнэ.', en: 'Decision within 10 minutes after all documents are submitted.', ru: 'Решение в течение 10 минут после подачи всех документов.' }
            },
            {
                question: { mn: 'Зээлийг урьдчилан төлж болох уу?', en: 'Can I pay off early?', ru: 'Могу ли я погасить досрочно?' },
                answer: { mn: 'Болно. Урьдчилан төлөхөд ямар нэгэн торгуульгүй.', en: 'Yes. No penalty for early repayment.', ru: 'Да. Никаких штрафов за досрочное погашение.' }
            }
        ],
        formConfig: {
            steps: [
                { stepNumber: 1, stepKey: 'product', required: true, fields: ['loanProduct'] },
                { stepNumber: 2, stepKey: 'personal', required: true, fields: ['firstName', 'lastName', 'dateOfBirth', 'gender', 'maritalStatus'] },
                { stepNumber: 3, stepKey: 'employment', required: true, fields: ['employmentStatus', 'income'] },
                { stepNumber: 4, stepKey: 'vehicle', required: true, fields: ['vehicleMake', 'vehicleModel', 'vehicleYear', 'vehiclePrice'] },
                { stepNumber: 5, stepKey: 'documents', required: true, fields: ['bankStatement', 'socialInsuranceCertificate', 'otherCertificates'] },
                { stepNumber: 6, stepKey: 'contact', required: true, fields: ['phoneNumber', 'email', 'address'] },
                { stepNumber: 7, stepKey: 'review', required: true, fields: ['agreeToTerms'] }
            ],
            fields: [
                { name: 'loanProduct', type: 'select', required: true, options: ['carLoan'] },
                { name: 'firstName', type: 'text', required: true },
                { name: 'lastName', type: 'text', required: true },
                { name: 'dateOfBirth', type: 'text', required: true },
                { name: 'gender', type: 'select', required: true, options: ['male', 'female'] },
                { name: 'maritalStatus', type: 'select', required: true, options: ['single', 'married', 'divorced', 'widowed'] },
                { name: 'employmentStatus', type: 'select', required: true, options: ['employed', 'selfEmployed', 'unemployed'] },
                { name: 'income', type: 'number', required: true, min: 0 },
                { name: 'vehicleMake', type: 'text', required: true },
                { name: 'vehicleModel', type: 'text', required: true },
                { name: 'vehicleYear', type: 'number', required: true, min: 1900, max: new Date().getFullYear() },
                { name: 'vehiclePrice', type: 'number', required: true, min: 0 },
                { name: 'bankStatement', type: 'file', required: true },
                { name: 'socialInsuranceCertificate', type: 'file', required: true },
                { name: 'otherCertificates', type: 'file', required: true },
                { name: 'phoneNumber', type: 'text', required: true },
                { name: 'email', type: 'text', required: true },
                { name: 'address', type: 'text', required: true },
                { name: 'agreeToTerms', type: 'checkbox', required: true }
            ],
            requiresVehicle: true,
            requiresCoBorrower: true,
            requiresEmployment: true
        }
    },
    consumerLoan: {
        id: 'consumer-loan',
        slug: 'consumer-loan',
        name: {
            mn: 'Хэрэглээний зээл',
            en: 'Consumer Loan',
            ru: 'Потребительский кредит'
        },
        tagline: {
            mn: 'Санхүүгийн гэнэтийн хэрэгцээнд зориулсан зээл',
            en: 'Loan for unexpected financial needs',
            ru: 'Кредит на непредвиденные финансовые нужды'
        },
        description: {
            mn: 'Танд яаралтай мөнгө хэрэг болсон уу? Манай Хэрэглээний зээл танд тусална. Барьцаа хөрөнгөд үндэслэн хурдан шуурхай зээл олгоно.',
            en: 'Do you need urgent money? Our Consumer Loan will help you. Fast loan based on collateral.',
            ru: 'Вам срочно нужны деньги? Наш потребительский кредит поможет вам. Быстрый кредит под залог.'
        },
        terms: {
            interestRate: 33.6,
            interestRateRange: '2.5% - 3.0%',
            minAmount: 500000,
            maxAmount: 50000000,
            maxAmountDisplay: '< 50 сая төгрөг',
            minTerm: 6,
            maxTerm: 24,
            processingTime: '30 минут'
        },
        features: [
            {
                icon: 'zap',
                title: { mn: 'Хурдан шийдвэр', en: 'Fast Decision', ru: 'Быстрое решение' },
                description: { mn: 'Зээлийн шийдвэр 30 минутанд гарна', en: 'Loan decision within 30 minutes.', ru: 'Решение по кредиту в течение 30 минут.' }
            },
            {
                icon: 'shield',
                title: { mn: 'Даатгалтай', en: 'Insured', ru: 'Застрахован' },
                description: { mn: 'Албан журмын болон тээврийн хэрэгслийн даатгал хийгдэнэ', en: 'Mandatory and vehicle insurance included', ru: 'Обязательное и автомобильное страхование включено' }
            }
        ],
        requirements: {
            eligibility: [
                { mn: 'Зээлийн түүх – Зээлийн муу түүхгүй байх', en: 'Credit history – No bad credit history', ru: 'Кредитная история – Нет плохой кредитной истории' },
                { mn: 'Төлбөрийн чадвар – Цалингийн эсвэл бизнесийн орлоготой байх', en: 'Payment ability – Have salary or business income', ru: 'Платежеспособность – Иметь зарплату или доход от бизнеса' },
                { mn: 'Хамтран зээлдэгч – Гэр бүлийн гишүүн байх', en: 'Co-borrower – Family member', ru: 'Созаемщик – Член семьи' },
                { mn: 'Барьцаа хөрөнгө – Автомашин', en: 'Collateral – Vehicle', ru: 'Залог – Автомобиль' },
                { mn: 'Оршин суугаа хаяг – Тодорхой оршин суугаа хаягтай байх', en: 'Residence – Have a specific address', ru: 'Место жительства – Иметь определенный адрес' }
            ],
            documents: [
                { mn: 'Банкны дансны хуулга (12 сар)', en: 'Bank statement (12 months)', ru: 'Банковская выписка (12 месяцев)' },
                { mn: 'Нийгмийн даатгалын лавлагаа (emongolia 2 жил)', en: 'Social insurance certificate (emongolia 2 years)', ru: 'Справка о социальном страховании (emongolia 2 года)' },
                { mn: 'Бусад лавлагаа (emongolia)', en: 'Other certificates (emongolia)', ru: 'Другие справки (emongolia)' }
            ]
        },
        applicationProcess: [
            { mn: 'Хүсэлт илгээх', en: 'Submit application', ru: 'Отправить заявку' },
            { mn: 'Бичиг баримт бүрдүүлэх', en: 'Submit documents', ru: 'Подать документы' },
            { mn: 'Зээлийн судалгаа', en: 'Loan analysis', ru: 'Кредитный анализ' },
            { mn: 'Гэрээ байгуулах', en: 'Sign contract', ru: 'Подписать контракт' },
            { mn: 'Зээл олгох', en: 'Disbursement', ru: 'Выдача' }
        ],
        faq: [
            {
                question: { mn: 'Зээл шийдвэрлэх хугацаа хэд вэ?', en: 'How long does approval take?', ru: 'Сколько времени занимает одобрение?' },
                answer: { mn: 'Бичиг баримт бүрэн бүрдсэнээс хойш 10 минутанд шийдвэрлэнэ.', en: 'Decision within 10 minutes after all documents are submitted.', ru: 'Решение в течение 10 минут после подачи всех документов.' }
            },
            {
                question: { mn: 'Зээлийг урьдчилан төлж болох уу?', en: 'Can I pay off early?', ru: 'Могу ли я погасить досрочно?' },
                answer: { mn: 'Болно. Урьдчилан төлөхөд ямар нэгэн торгуульгүй.', en: 'Yes. No penalty for early repayment.', ru: 'Да. Никаких штрафов за досрочное погашение.' }
            }
        ],
        formConfig: {
            steps: [
                { stepNumber: 1, stepKey: 'product', required: true, fields: ['loanProduct'] },
                { stepNumber: 2, stepKey: 'personal', required: true, fields: ['firstName', 'lastName', 'dateOfBirth', 'gender', 'maritalStatus'] },
                { stepNumber: 3, stepKey: 'employment', required: true, fields: ['employmentStatus', 'income'] },
                { stepNumber: 4, stepKey: 'vehicle', required: true, fields: ['vehicleMake', 'vehicleModel', 'vehicleYear', 'vehiclePrice'] },
                { stepNumber: 5, stepKey: 'documents', required: true, fields: ['bankStatement', 'socialInsuranceCertificate', 'otherCertificates'] },
                { stepNumber: 6, stepKey: 'contact', required: true, fields: ['phoneNumber', 'email', 'address'] },
                { stepNumber: 7, stepKey: 'review', required: true, fields: ['agreeToTerms'] }
            ],
            fields: [
                { name: 'loanProduct', type: 'select', required: true, options: ['consumerLoan'] },
                { name: 'firstName', type: 'text', required: true },
                { name: 'lastName', type: 'text', required: true },
                { name: 'dateOfBirth', type: 'text', required: true },
                { name: 'gender', type: 'select', required: true, options: ['male', 'female'] },
                { name: 'maritalStatus', type: 'select', required: true, options: ['single', 'married', 'divorced', 'widowed'] },
                { name: 'employmentStatus', type: 'select', required: true, options: ['employed', 'selfEmployed', 'unemployed'] },
                { name: 'income', type: 'number', required: true, min: 0 },
                { name: 'vehicleMake', type: 'text', required: true },
                { name: 'vehicleModel', type: 'text', required: true },
                { name: 'vehicleYear', type: 'number', required: true, min: 1900, max: new Date().getFullYear() },
                { name: 'vehiclePrice', type: 'number', required: true, min: 0 },
                { name: 'bankStatement', type: 'file', required: true },
                { name: 'socialInsuranceCertificate', type: 'file', required: true },
                { name: 'otherCertificates', type: 'file', required: true },
                { name: 'phoneNumber', type: 'text', required: true },
                { name: 'email', type: 'text', required: true },
                { name: 'address', type: 'text', required: true },
                { name: 'agreeToTerms', type: 'checkbox', required: true }
            ],
            requiresVehicle: true,
            requiresCoBorrower: true,
            requiresEmployment: true
        }
    },
    businessLoan: {
        id: 'business-loan',
        slug: 'business-loan',
        name: {
            mn: 'Бизнесийн зээл',
            en: 'Business Loan',
            ru: 'Бизнес кредит'
        },
        tagline: {
            mn: 'Жижиг бизнес эрхлэгчийн бизнесийн үйл ажиллагаанд зориулсан зээл',
            en: 'Loan for small business operations',
            ru: 'Кредит для малого бизнеса'
        },
        description: {
            mn: 'Жижиг дунд бизнес эрхлэгчдэд зориулсан санхүүжилт. Таны бизнесийг өсгөхөд бид туслана.',
            en: 'Financing for small and medium businesses. We help your business grow.',
            ru: 'Финансирование для малого и среднего бизнеса. Мы помогаем вашему бизнесу расти.'
        },
        terms: {
            interestRate: 35.04,
            interestRateRange: '2.8% - 3.0%',
            minAmount: 1000000,
            maxAmount: 20000000,
            maxAmountDisplay: '< 20 сая төгрөг',
            minTerm: 6,
            maxTerm: 18,
            processingTime: '1 өдөр'
        },
        features: [
            {
                icon: 'briefcase',
                title: { mn: 'Бизнест тохирсон', en: 'Business Friendly', ru: 'Подходит для бизнеса' },
                description: { mn: 'Жижиг бизнесийн хэрэгцээнд тохируулсан', en: 'Tailored for small business needs', ru: 'Адаптирован для нужд малого бизнеса' }
            },
            {
                icon: 'trending-up',
                title: { mn: 'Уян хатан', en: 'Flexible', ru: 'Гибкий' },
                description: { mn: 'Таны бизнесийн орлогод тохируулж төлөх', en: 'Payment based on your business income', ru: 'Оплата на основе дохода вашего бизнеса' }
            }
        ],
        requirements: {
            eligibility: [
                { mn: 'Зээлийн түүх – Зээлийн муу түүхгүй байх', en: 'Credit history – No bad credit history', ru: 'Кредитная история – Нет плохой кредитной истории' },
                { mn: 'Төлбөрийн чадвар – Цалингийн эсвэл бизнесийн орлоготой байх', en: 'Payment ability – Have salary or business income', ru: 'Платежеспособность – Иметь зарплату или доход от бизнеса' },
                { mn: 'Барьцаа хөрөнгө – Автомашин', en: 'Collateral – Vehicle', ru: 'Залог – Автомобиль' },
                { mn: 'Шүүхийн журмаар шийдвэрлүүлж буй аливаа асуудалгүй байх', en: 'No pending legal issues', ru: 'Нет судебных разбирательств' }
            ],
            documents: [
                { mn: 'Банкны дансны хуулга (6 сар)', en: 'Bank statement (6 months)', ru: 'Банковская выписка (6 месяцев)' },
                { mn: 'Нийгмийн даатгалын лавлагаа (emongolia 2 жил)', en: 'Social insurance certificate (emongolia 2 years)', ru: 'Справка о социальном страховании (emongolia 2 года)' },
                { mn: 'Бусад лавлагаа (emongolia)', en: 'Other certificates (emongolia)', ru: 'Другие справки (emongolia)' }
            ]
        },
        applicationProcess: [
            { mn: 'Хүсэлт илгээх', en: 'Submit application', ru: 'Отправить заявку' },
            { mn: 'Бичиг баримт бүрдүүлэх', en: 'Submit documents', ru: 'Подать документы' },
            { mn: 'Зээлийн судалгаа', en: 'Loan analysis', ru: 'Кредитный анализ' },
            { mn: 'Гэрээ байгуулах', en: 'Sign contract', ru: 'Подписать контракт' },
            { mn: 'Зээл олгох', en: 'Disbursement', ru: 'Выдача' }
        ],
        faq: [
            {
                question: { mn: 'Бизнесийн баримт бичиг шаардлагатай юу?', en: 'Are business documents required?', ru: 'Требуются ли бизнес-документы?' },
                answer: { mn: 'Тийм, бизнесийн үйл ажиллагааны баримт шаардлагатай.', en: 'Yes, business operation documents are required.', ru: 'Да, требуются документы о бизнес-деятельности.' }
            }
        ],
        formConfig: {
            steps: [
                { stepNumber: 1, stepKey: 'product', required: true, fields: ['loanProduct'] },
                { stepNumber: 2, stepKey: 'personal', required: true, fields: ['firstName', 'lastName', 'dateOfBirth', 'gender', 'maritalStatus'] },
                { stepNumber: 3, stepKey: 'employment', required: true, fields: ['employmentStatus', 'income'] },
                { stepNumber: 4, stepKey: 'vehicle', required: true, fields: ['vehicleMake', 'vehicleModel', 'vehicleYear', 'vehiclePrice'] },
                { stepNumber: 5, stepKey: 'documents', required: true, fields: ['bankStatement', 'socialInsuranceCertificate', 'otherCertificates'] },
                { stepNumber: 6, stepKey: 'contact', required: true, fields: ['phoneNumber', 'email', 'address'] },
                { stepNumber: 7, stepKey: 'review', required: true, fields: ['agreeToTerms'] }
            ],
            fields: [
                { name: 'loanProduct', type: 'select', required: true, options: ['businessLoan'] },
                { name: 'firstName', type: 'text', required: true },
                { name: 'lastName', type: 'text', required: true },
                { name: 'dateOfBirth', type: 'text', required: true },
                { name: 'gender', type: 'select', required: true, options: ['male', 'female'] },
                { name: 'maritalStatus', type: 'select', required: true, options: ['single', 'married', 'divorced', 'widowed'] },
                { name: 'employmentStatus', type: 'select', required: true, options: ['employed', 'selfEmployed', 'unemployed'] },
                { name: 'income', type: 'number', required: true, min: 0 },
                { name: 'vehicleMake', type: 'text', required: true },
                { name: 'vehicleModel', type: 'text', required: true },
                { name: 'vehicleYear', type: 'number', required: true, min: 1900, max: new Date().getFullYear() },
                { name: 'vehiclePrice', type: 'number', required: true, min: 0 },
                { name: 'bankStatement', type: 'file', required: true },
                { name: 'socialInsuranceCertificate', type: 'file', required: true },
                { name: 'otherCertificates', type: 'file', required: true },
                { name: 'phoneNumber', type: 'text', required: true },
                { name: 'email', type: 'text', required: true },
                { name: 'address', type: 'text', required: true },
                { name: 'agreeToTerms', type: 'checkbox', required: true }
            ],
            requiresVehicle: true,
            requiresCoBorrower: false,
            requiresEmployment: true
        }
    },
    trustServices: {
        id: 'trust-services',
        slug: 'trust-services',
        name: {
            mn: 'Итгэлцлийн үйлчилгээ',
            en: 'Trust Services',
            ru: 'Доверительные услуги'
        },
        tagline: {
            mn: 'Найдвартай хөрөнгө оруулалт, өндөр өгөөж',
            en: 'Reliable investment, high returns',
            ru: 'Надежные инвестиции, высокая доходность'
        },
        description: {
            mn: 'Таны мөнгөн хөрөнгийг найдвартай өсгөх боломж. Бид танд зах зээлээс өндөр өгөөжийг санал болгож байна.',
            en: 'Opportunity to grow your funds safely. We offer you higher returns than the market.',
            ru: 'Возможность безопасно приумножить свои средства. Мы предлагаем вам более высокую доходность, чем на рынке.'
        },
        terms: {
            interestRate: 0,
            interestRateRange: 'Тохиролцоно',
            minAmount: 10000000,
            maxAmount: 500000000,
            maxAmountDisplay: '< 500 сая ₮',
            minTerm: 12,
            maxTerm: 24,
            processingTime: ''
        },
        features: [
            {
                icon: 'trending-up',
                title: { mn: 'Өндөр өгөөж', en: 'High Returns', ru: 'Высокая доходность' },
                description: { mn: 'Банкны хадгаламжаас өндөр хүү.', en: 'Higher interest than bank deposits.', ru: 'Более высокий процент, чем банковские депозиты.' }
            },
            {
                icon: 'shield',
                title: { mn: 'Найдвартай', en: 'Reliable', ru: 'Надежный' },
                description: { mn: 'СЗХ-ны байнгын хяналттай', en: 'Regulated by FRC', ru: 'Под контролем FRC' }
            }
        ],
        requirements: {
            eligibility: [
                { mn: 'Хувь хүн эсвэл хуулийн этгээд', en: 'Individual or Legal Entity', ru: 'Физическое или юридическое лицо' }
            ],
            documents: [
                { mn: 'Иргэний үнэмлэх / Улсын бүртгэлийн гэрчилгээ', en: 'ID Card / State Registration Certificate', ru: 'Удостоверение личности / Свидетельство о госрегистрации' }
            ]
        },
        applicationProcess: [
            { mn: 'Зөвлөгөө авах', en: 'Consultation', ru: 'Консультация' },
            { mn: 'Гэрээ байгуулах', en: 'Sign contract', ru: 'Подписать контракт' },
            { mn: 'Данс нээх', en: 'Open account', ru: 'Открыть счет' }
        ],
        faq: [
            {
                question: { mn: 'Үр шим хүртэх хугацаа', en: 'When do I get interest?', ru: 'Когда я получу проценты?' },
                answer: { mn: 'Тохиролцоно', en: 'Negotiable', ru: 'По договоренности' }
            }
        ],
        formConfig: {
            steps: [
                { stepNumber: 1, stepKey: 'product', required: true, fields: ['loanProduct'] },
                { stepNumber: 2, stepKey: 'personal', required: true, fields: ['firstName', 'lastName', 'dateOfBirth', 'gender', 'maritalStatus'] },
                { stepNumber: 3, stepKey: 'employment', required: true, fields: ['employmentStatus', 'income'] },
                { stepNumber: 4, stepKey: 'documents', required: true, fields: ['idCard', 'stateRegistrationCertificate'] },
                { stepNumber: 5, stepKey: 'contact', required: true, fields: ['phoneNumber', 'email', 'address'] },
                { stepNumber: 6, stepKey: 'review', required: true, fields: ['agreeToTerms'] }
            ],
            fields: [
                { name: 'loanProduct', type: 'select', required: true, options: ['trustServices'] },
                { name: 'firstName', type: 'text', required: true },
                { name: 'lastName', type: 'text', required: true },
                { name: 'dateOfBirth', type: 'text', required: true },
                { name: 'gender', type: 'select', required: true, options: ['male', 'female'] },
                { name: 'maritalStatus', type: 'select', required: true, options: ['single', 'married', 'divorced', 'widowed'] },
                { name: 'employmentStatus', type: 'select', required: true, options: ['employed', 'selfEmployed', 'unemployed'] },
                { name: 'income', type: 'number', required: true, min: 0 },
                { name: 'idCard', type: 'file', required: true },
                { name: 'stateRegistrationCertificate', type: 'file', required: true },
                { name: 'phoneNumber', type: 'text', required: true },
                { name: 'email', type: 'text', required: true },
                { name: 'address', type: 'text', required: true },
                { name: 'agreeToTerms', type: 'checkbox', required: true }
            ],
            requiresVehicle: false,
            requiresCoBorrower: false,
            requiresEmployment: true
        }
    }
};
