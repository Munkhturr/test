import { Languages } from 'lucide-react';
import { motion } from 'motion/react';

type Page = 'home' | 'about' | 'products' | 'calculator' | 'application' | 'contact' | 'faq' | 'reports' | 'languages';

interface LanguageSystemButtonProps {
  onNavigate: (page: Page) => void;
}

export function LanguageSystemButton({ onNavigate }: LanguageSystemButtonProps) {
  return (
    <motion.button
      onClick={() => onNavigate('languages')}
      className="fixed bottom-6 right-6 z-40 bg-gradient-to-br from-primary to-secondary text-white rounded-full p-4 shadow-2xl hover:shadow-xl transition-all group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      title="View Language System"
    >
      <Languages className="h-6 w-6" />
      <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-foreground text-background text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Language System
      </div>
    </motion.button>
  );
}
