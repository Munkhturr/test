import { Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { ImageWithFallback } from '@/shared/components/figma/ImageWithFallback';

interface NewsCardProps {
  title: string;
  date: string;
  excerpt: string;
  onReadMore?: () => void;
  image?: string;
}

export function NewsCard({ title, date, excerpt, onReadMore, image }: NewsCardProps) {
  // Default images based on content
  const getDefaultImage = () => {
    if (title.includes('онлайн') || title.includes('апп') || title.includes('технологи')) {
      return 'https://images.unsplash.com/photo-1726065235158-d9c3f817f331?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYmFua2luZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYzMDI2MjAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral';
    }
    if (title.includes('бүтээгдэхүүн') || title.includes('зээл')) {
      return 'https://images.unsplash.com/photo-1496180470114-6ef490f3ff22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYyOTQyMjM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral';
    }
    if (title.includes('цаг') || title.includes('амралт') || title.includes('баяр')) {
      return 'https://images.unsplash.com/photo-1617106400445-2a7a84cec8c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxlbmRhciUyMHNjaGVkdWxlJTIwcGxhbm5pbmd8ZW58MXx8fHwxNzYzMDI2MjA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral';
    }
    return 'https://images.unsplash.com/photo-1758518730384-be3d205838e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGhhbmRzaGFrZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjI5NTUyNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral';
  };

  const newsImage = image || getDefaultImage();

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src={newsImage}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        
        {/* Date Badge */}
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center gap-2">
          <Calendar className="h-4 w-4 text-primary" />
          <span className="text-sm text-foreground">{date}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h4 className="text-foreground mb-2 group-hover:text-primary transition-colors">{title}</h4>
        <p className="text-muted-foreground mb-4 line-clamp-2">{excerpt}</p>
        {onReadMore && (
          <Button variant="ghost" onClick={onReadMore} className="group/btn w-full justify-center text-primary hover:text-primary/80">
            Дэлгэрэнгүй унших
            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        )}
      </div>
    </div>
  );
}