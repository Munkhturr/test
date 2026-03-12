import { Calendar, ArrowLeft, Share2 } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { ImageWithFallback } from '@/shared/components/figma/ImageWithFallback';
import { motion } from 'motion/react';
import { Page } from '@/App';
import { useLanguage } from '@/shared/contexts/LanguageContext';

export interface NewsDetail {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
}

interface NewsDetailPageProps {
  news: NewsDetail | null;
  onNavigate: (page: Page) => void;
}

export function NewsDetailPage({ news, onNavigate }: NewsDetailPageProps) {
  const { t } = useLanguage();

  if (!news) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex flex-col items-center justify-center">
        <p className="text-muted-foreground mb-4">{t('news_not_found')}</p>
        <Button onClick={() => onNavigate('home')}>{t('go_home')}</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero Section with Image */}
      <div className="relative w-full h-[50vh] min-h-[400px] bg-gray-900 overflow-hidden">
        <ImageWithFallback
          src={news.image}
          alt={news.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        <div className="absolute top-4 left-4 md:top-8 md:left-8 z-10">
          <Button 
            variant="outline" 
            className="bg-background/50 backdrop-blur-sm border-white/20 text-white hover:bg-background/70 hover:text-white"
            onClick={() => onNavigate('home')}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t('back_button')}
          </Button>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative h-full flex flex-col justify-end pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 text-white/90 text-sm md:text-base mb-4 font-medium bg-primary/80 backdrop-blur-sm w-fit px-3 py-1 rounded-full">
              <Calendar className="h-4 w-4" />
              <span>{news.date}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-4xl drop-shadow-sm">
              {news.title}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-xl md:text-2xl text-primary font-medium mb-8 leading-relaxed">
              {news.excerpt}
            </p>
            
            <div className="prose prose-lg prose-gray dark:prose-invert max-w-none text-muted-foreground leading-relaxed whitespace-pre-line">
              {news.content}
            </div>

            <div className="mt-12 pt-8 border-t border-border flex justify-between items-center">
              <Button variant="ghost" onClick={() => onNavigate('home')} className="text-muted-foreground hover:text-foreground pl-0 hover:bg-transparent">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t('go_home')}
              </Button>
              <Button className="gap-2" variant="outline">
                <Share2 className="h-4 w-4" />
                {t('share_button')}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}