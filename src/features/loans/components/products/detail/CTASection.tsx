import { Button } from '@/shared/components/ui/button';
import { LocalizedString } from '@/features/loans/data/loanProducts';
import { Shield, Zap, TrendingUp, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import enkhFinanceSymbol from "@/assets/a8113a6a7713ca0607f95b1879f21df9fcab979c.png";

interface CTASectionProps {
  productName: string;
  language: keyof LocalizedString;
  onNavigate?: (page: 'application' | 'contact') => void;
}

export default function CTASection({ productName, language, onNavigate }: CTASectionProps) {
  const labels = {
    mn: {
      ready: 'Бэлэн үү?',
      apply: 'Хүсэлт илгээх',
      contact: 'Холбоо барих',
      desc: 'Та яг одоо хүсэлтээ илгээгээд шийдвэрээ хурдан аваарай.',
      licensed: 'СЗХ-ны зөвшөөрөлтэй',
      fastResponse: 'Хурдан шийдвэр',
      customers: '1000+ үйлчлүүлэгч',
    },
    en: {
      ready: 'Ready to apply?',
      apply: 'Apply Now',
      contact: 'Contact Us',
      desc: 'Submit your application now and get a fast decision.',
      licensed: 'FRC Licensed',
      fastResponse: 'Fast Decision',
      customers: '1000+ Customers',
    },
    ru: {
      ready: 'Готовы подать заявку?',
      apply: 'Подать заявку',
      contact: 'Связаться с нами',
      desc: 'Отправьте заявку прямо сейчас и получите быстрое решение.',
      licensed: 'Лицензия FRC',
      fastResponse: 'Быстрое решение',
      customers: '1000+ клиентов',
    }
  };

  const t = labels[language];

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Subtle waving gradient background */}
      <div className="absolute inset-0 overflow-hidden bg-primary">
        {/* Animated Mesh Gradient Background */}
        <div className="absolute inset-0 opacity-60">
          <motion.div
            className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full bg-secondary/60 blur-[100px]"
            animate={{
              x: [0, 150, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full bg-accent/40 blur-[120px]"
            animate={{
              x: [0, -150, 0],
              y: [0, -80, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] rounded-full bg-primary-foreground/10 blur-[80px]"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
        </div>
        
        {/* Grid & Glow Background */}
        <div className="absolute inset-0 overflow-hidden" style={{
          background: 'linear-gradient(135deg, #0D3F3A 0%, #1B5E5A 50%, #0D3F3A 100%)'
        }}>
          {/* Background Gradients */}
          <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-[#1B5E5A]/40 blur-[100px] rounded-full mix-blend-screen pointer-events-none" />
          <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-[#C9A961]/30 blur-[100px] rounded-full mix-blend-screen pointer-events-none" />
          
          {/* Rotating Logo Watermark */}
          <motion.div
            className="absolute left-[-20%] top-[-50%] w-[100%] h-[200%] opacity-[0.07] pointer-events-none"
            animate={{ rotate: 360 }}
            transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          >
             <img 
               src={enkhFinanceSymbol} 
               alt="" 
               className="w-full h-full object-contain" 
             />
          </motion.div>

          {/* Subtle Overlay Grid */}
          <div 
            className="absolute inset-0 opacity-20" 
            style={{ 
              backgroundImage: `linear-gradient(45deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(-45deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
              backgroundSize: '60px 60px'
            }} 
          />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-white mb-4">{t.ready}</h2>
        </motion.div>

        <motion.p 
          className="text-white/80 mb-10 max-w-2xl mx-auto text-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {t.desc}
        </motion.p>
        
        {/* CTA Buttons */}
        <motion.div 
          className="flex flex-wrap gap-6 justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-accent text-lg px-8 py-6 rounded-full shadow-xl border-0"
              onClick={() => onNavigate?.('application')}
            >
              {t.apply}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Button 
              size="lg" 
              variant="outline"
              className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 hover:border-white/50 text-lg px-8 py-6 rounded-full"
              onClick={() => onNavigate?.('contact')}
            >
              {t.contact}
            </Button>
          </motion.div>
        </motion.div>

        {/* Trust indicators */}
        <motion.div 
          className="flex flex-wrap justify-center items-center gap-8 text-white/80 text-sm font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            <span>{t.licensed}</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            <span>{t.fastResponse}</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            <span>{t.customers}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
