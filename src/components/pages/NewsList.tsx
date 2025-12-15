import { useState, useEffect } from 'react';
import { Calendar, Search, TrendingUp, Clock, ArrowRight } from 'lucide-react';
import { NewsCard } from '../NewsCard';
import { useLanguage } from '../../contexts/LanguageContext';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { getNewsArticles, getMediaUrl, type NewsArticle } from '../../services/news';

type Page = 'home' | 'about' | 'products' | 'calculator' | 'application' | 'contact' | 'faq' | 'reports' | 'car-loan' | 'express-loan' | 'trust-services' | 'news' | 'news-detail' | 'company-structure' | 'board' | 'governance' | 'regulatory';

interface NewsListProps {
  onNavigate: (page: Page, newsId?: string) => void;
}

export function NewsList({ onNavigate }: NewsListProps) {
  const { t, locale } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch news articles from Strapi
  useEffect(() => {
    async function fetchNews() {
      try {
        setLoading(true);
        const response = await getNewsArticles({
          locale,
          status: 'published',
          sort: 'publishedDate:desc',
          pageSize: 20,
        });
        setNewsArticles(response.data);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch news:', err);
        setError('Failed to load news articles');
      } finally {
        setLoading(false);
      }
    }

    fetchNews();
  }, [locale]);

  // Filter news based on search query
  const filteredNews = newsArticles.filter((news) => {
    const title = news.title.toLowerCase();
    const excerpt = news.excerpt.toLowerCase();
    const query = searchQuery.toLowerCase();
    return title.includes(query) || excerpt.includes(query);
  });

  // Get featured news (latest one)
  const featuredNews = newsArticles.find(news => news.featured) || newsArticles[0];

  // Get recent news (excluding featured)
  const recentNews = newsArticles.filter(news => news.id !== featuredNews?.id);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="bg-white/20 text-white border-white/30 mb-4">
              <TrendingUp className="h-3 w-3 mr-1" />
              {t('news_title')}
            </Badge>
            <h1 className="mb-6">
              {t('news_title')}
            </h1>
            <p className="text-xl text-white/90 mb-8">
              {t('news_subtitle')}
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder={locale === 'mn' ? 'Мэдээ хайх...' : locale === 'ru' ? 'Поиск новостей...' : 'Search news...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-6 rounded-full bg-white text-foreground border-0 shadow-lg focus-visible:ring-2 focus-visible:ring-white/50"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div className="text-3xl text-primary mb-1">{newsArticles.length}</div>
              <div className="text-sm text-muted-foreground">
                {locale === 'mn' ? 'Нийт мэдээ' : locale === 'ru' ? 'Всего новостей' : 'Total News'}
              </div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary/10 mb-3">
                <Clock className="h-6 w-6 text-secondary" />
              </div>
              <div className="text-3xl text-secondary mb-1">
                {locale === 'mn' ? 'Өдөр бүр' : locale === 'ru' ? 'Каждый день' : 'Daily'}
              </div>
              <div className="text-sm text-muted-foreground">
                {locale === 'mn' ? 'Шинэчлэгдэнэ' : locale === 'ru' ? 'Обновляется' : 'Updated'}
              </div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div className="text-3xl text-primary mb-1">100%</div>
              <div className="text-sm text-muted-foreground">
                {locale === 'mn' ? 'Найдвартай' : locale === 'ru' ? 'Достоверно' : 'Verified'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured News Section */}
      {featuredNews && !searchQuery && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <TrendingUp className="h-6 w-6 text-primary" />
                <h2 className="text-foreground">
                  {locale === 'mn' ? 'Онцлох мэдээ' : locale === 'ru' ? 'Избранные новости' : 'Featured News'}
                </h2>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Image Side */}
                  <div className="relative h-64 md:h-full min-h-[400px]">
                    <img
                      src={getMediaUrl(featuredNews.featuredImage?.url) || 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c'}
                      alt={featuredNews.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    
                    {/* Date Badge */}
                    <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 flex items-center gap-2 shadow-lg">
                      <Calendar className="h-5 w-5 text-primary" />
                      <span className="text-foreground">{new Date(featuredNews.publishedDate).toLocaleDateString(locale === 'mn' ? 'mn-MN' : locale === 'ru' ? 'ru-RU' : 'en-US')}</span>
                    </div>

                    {/* Featured Badge */}
                    <div className="absolute bottom-6 left-6">
                      <Badge className="bg-primary text-white border-0 px-4 py-2">
                        {locale === 'mn' ? 'Онцлох' : locale === 'ru' ? 'Избранное' : 'Featured'}
                      </Badge>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <h3 className="text-foreground mb-4">
                      {featuredNews.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {featuredNews.excerpt}
                    </p>
                    <Button
                      onClick={() => onNavigate('news-detail' as Page, featuredNews.documentId)}
                      className="bg-primary hover:bg-secondary text-white rounded-full w-fit group"
                    >
                      {locale === 'mn' ? 'Дэлгэрэнгүй унших' : locale === 'ru' ? 'Читать далее' : 'Read More'}
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All News Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-foreground">
                {searchQuery
                  ? locale === 'mn'
                    ? 'Хайлтын үр дүн'
                    : locale === 'ru'
                    ? 'Результаты поиска'
                    : 'Search Results'
                  : locale === 'mn'
                  ? 'Сүүлийн үеийн мэдээ'
                  : locale === 'ru'
                  ? 'Последние новости'
                  : 'Latest News'}
              </h2>
              {searchQuery && (
                <Badge variant="outline" className="text-muted-foreground">
                  {filteredNews.length}{' '}
                  {locale === 'mn' ? 'мэдээ олдлоо' : locale === 'ru' ? 'новостей найдено' : 'news found'}
                </Badge>
              )}
            </div>

            {/* News Grid */}
            {filteredNews.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {(searchQuery ? filteredNews : recentNews).map((news) => (
                  <NewsCard
                    key={news.id}
                    title={news.title}
                    date={new Date(news.publishedDate).toLocaleDateString(locale === 'mn' ? 'mn-MN' : locale === 'ru' ? 'ru-RU' : 'en-US')}
                    excerpt={news.excerpt}
                    image={getMediaUrl(news.featuredImage?.url)}
                    onReadMore={() => onNavigate('news-detail' as Page, news.documentId)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                  <Search className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-foreground mb-2">
                  {locale === 'mn' ? 'Мэдээ олдсонгүй' : locale === 'ru' ? 'Новости не найдены' : 'No news found'}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {locale === 'mn'
                    ? 'Өөр түлхүүр үгээр хайж үзнэ үү'
                    : locale === 'ru'
                    ? 'Попробуйте другие ключевые слова'
                    : 'Try different keywords'}
                </p>
                <Button onClick={() => setSearchQuery('')} variant="outline" className="rounded-full">
                  {locale === 'mn' ? 'Хайлт цэвэрлэх' : locale === 'ru' ? 'Очистить поиск' : 'Clear Search'}
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-white mb-4">
              {locale === 'mn'
                ? 'Зээлийн хүсэлт илгээх'
                : locale === 'ru'
                ? 'Подать заявку на кредит'
                : 'Apply for a Loan'}
            </h2>
            <p className="text-xl text-white/90 mb-8">
              {locale === 'mn'
                ? 'Та өөрийн хэрэгцээнд тохирсон зээлээ сонгон хүсэлт илгээнэ үү'
                : locale === 'ru'
                ? 'Выберите кредит, который соответствует вашим потребностям, и подайте заявку'
                : 'Choose a loan that fits your needs and apply now'}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                onClick={() => onNavigate('products')}
                variant="outline"
                className="bg-white text-primary hover:bg-white/90 rounded-full border-0"
              >
                {locale === 'mn' ? 'Бүтээгдэхүүн үйлчилгээ' : locale === 'ru' ? 'Продукты и услуги' : 'Products & Services'}
              </Button>
              <Button
                onClick={() => onNavigate('application')}
                className="bg-white/20 text-white hover:bg-white/30 rounded-full border border-white/30"
              >
                {locale === 'mn' ? 'Зээл хүсэлт илгээх' : locale === 'ru' ? 'Подать заявку' : 'Apply Now'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
