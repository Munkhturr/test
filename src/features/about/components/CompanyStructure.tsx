import { motion } from 'motion/react';
import { Building2, Users, Shield, Briefcase, Calculator, MapPin, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/shared/contexts/LanguageContext';
import { organizationalStructure, rootNodeId, OrganizationalNode, LocalizedString } from '@/features/about/data/organizationalStructure';

interface CompanyStructureProps {
  onNavigate: (page: string) => void;
}

const iconMap: Record<string, any> = {
  'shareholder': Users,
  'audit-committee': Shield,
  'board': Building2,
  'ceo': Briefcase,
  'finance': Calculator,
  'credit-committee': Shield,
  'branch': MapPin
};

const colorMap: Record<number, string> = {
  1: 'from-primary to-primary/80',
  2: 'from-secondary to-secondary/80',
  3: 'from-accent to-accent/80',
  4: 'from-primary/70 to-primary/50'
};

export default function CompanyStructure({ onNavigate }: CompanyStructureProps) {
  const { language, t } = useLanguage();

  const renderNode = (nodeId: string, index: number = 0) => {
    const node = organizationalStructure[nodeId];
    if (!node) return null;

    const Icon = iconMap[nodeId] || Building2;
    const gradient = colorMap[node.level];

    return (
      <div key={nodeId} className="flex flex-col items-center px-[0px] py-[28px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="relative"
        >
          {/* Node Card */}
          <div className="bg-white rounded-xl lg:rounded-2xl shadow-lg border border-border/50 p-4 sm:p-5 lg:p-6 w-[260px] sm:w-[280px] lg:min-w-[280px] lg:max-w-[320px] hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className={`w-12 h-12 sm:w-13 sm:h-13 lg:w-14 lg:h-14 rounded-lg lg:rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0`}>
                <Icon className="h-6 w-6 sm:h-6.5 sm:w-6.5 lg:h-7 lg:w-7 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground mb-1.5 sm:mb-2 text-sm sm:text-base">
                  {node.title[language as keyof LocalizedString]}
                </h3>
                {node.description && (
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {node.description[language as keyof LocalizedString]}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Connector Line Down */}
          {node.children && node.children.length > 0 && (
            <div className="w-0.5 h-8 sm:h-10 lg:h-12 bg-gradient-to-b from-border to-transparent mx-auto" />
          )}
        </motion.div>

        {/* Children Nodes */}
        {node.children && node.children.length > 0 && (
          <div className={`flex ${node.children.length > 1 ? 'flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-8' : 'flex-col items-center'} relative pt-4`}>
            {/* Horizontal connector for multiple children - hidden on mobile */}
            {node.children.length > 1 && (
              <div className="hidden sm:block absolute top-0 left-0 right-0 h-0.5 bg-border" style={{ 
                width: `calc(100% - ${280 / 2}px)`,
                left: '50%',
                transform: 'translateX(-50%)'
              }} />
            )}
            
            {node.children.map((childId, childIndex) => (
              <div key={childId} className="relative flex flex-col items-center">
                {/* Vertical connector for each child */}
                {node.children && node.children.length > 1 && (
                  <div className="w-0.5 h-3 sm:h-4 bg-border mx-auto mb-3 sm:mb-4" />
                )}
                {renderNode(childId, index + childIndex + 1)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const pageLabels = {
    mn: {
      title: 'Байгууллагын бүтэц',
      subtitle: 'Энх Файнанс ХХК-ийн удирдлагын бүтэц, үйл ажиллагааны зохион байгуулалт',
      breadcrumb_home: 'Нүүр',
      breadcrumb_about: 'Бидний тухай',
      breadcrumb_current: 'Байгууллагын бүтэц',
      description_title: 'Удирдлагын бүтцийн тухай',
      description_text: 'Энх Файнанс ХХК нь орчин үеийн удирдлагын бүтэцтэй, хувьцаа эзэмшигчдээс эхлэн салбарын түвшин хүртэлх тодорхой хариуцлага бүхий зохион байгуулалттай. Дотоод аудитын хороо нь үйл ажиллагааны хяналтыг хангаж, Төлөөлөн удирдах зөвлөл стратегийн удирдлагыг хэрэгжүүлдэг. Гүйцэтгэх захирал өдөр тутмын үйл ажиллагааг удирдан, мэргэжлийн хэлтсүүдтэй хамтран ажилладаг.',
      hierarchy_note: 'Байгууллагын бүтэц нь тодорхой хяналт, удирдлагын шатлалыг бий болгож, үр дүнтэй шийдвэр гаргалтыг хангадаг.'
    },
    en: {
      title: 'Organizational Structure',
      subtitle: 'Management structure and operational organization of Enkh Finance LLC',
      breadcrumb_home: 'Home',
      breadcrumb_about: 'About Us',
      breadcrumb_current: 'Organizational Structure',
      description_title: 'About Our Management Structure',
      description_text: 'Enkh Finance LLC has a modern management structure with clear responsibilities from shareholders to branch level. The Internal Audit Committee ensures operational oversight, while the Board of Directors implements strategic management. The Executive Director manages day-to-day operations, working with professional departments.',
      hierarchy_note: 'The organizational structure creates clear oversight and management levels, ensuring effective decision-making.'
    },
    ru: {
      title: 'Организационная структура',
      subtitle: 'Структура управления и организация деятельности Enkh Finance LLC',
      breadcrumb_home: 'Главная',
      breadcrumb_about: 'О нас',
      breadcrumb_current: 'Организационная структура',
      description_title: 'О нашей структуре управления',
      description_text: 'Enkh Finance LLC имеет современную структуру управления с четкими обязанностями от акционеров до уровня филиалов. Комитет внутреннего аудита обеспечивает надзор за операциями, а Совет директоров реализует стратегическое управление. Исполнительный директор управляет повседневными операциями, работая с профессиональными отделами.',
      hierarchy_note: 'Организационная структура создает четкие уровни надзора и управления, обеспечивая эффективное принятие решений.'
    }
  };

  const labels = pageLabels[language as keyof typeof pageLabels];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/95 to-secondary py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L2c+PC9zdmc+')] opacity-20" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-white/80 text-sm mb-8"
          >
            <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">
              {labels.breadcrumb_home}
            </button>
            <ChevronRight className="h-4 w-4" />
            <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
              {labels.breadcrumb_about}
            </button>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">{labels.breadcrumb_current}</span>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h1 className="text-white mb-6">{labels.title}</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              {labels.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Description Section */}
      <section className="bg-white pt-[96px] pb-[28px]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="mb-8">{labels.description_title}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-12">
              {labels.description_text}
            </p>
            <div className="p-8 bg-primary/5 rounded-2xl border border-primary/10">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {labels.hierarchy_note}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Organizational Chart Section */}
      <section className="bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center overflow-x-auto pb-8">
            <div className="min-w-max">
              {renderNode(rootNodeId)}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6">{t('cta_questions')}</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t('cta_questions_desc')}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('contact')}
                className="bg-primary text-white px-8 py-3 rounded-full hover:bg-primary/90 transition-colors"
              >
                {t('cta_contact')}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('about')}
                className="bg-white text-primary border border-primary px-8 py-3 rounded-full hover:bg-primary/5 transition-colors"
              >
                {t('nav_about')}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}