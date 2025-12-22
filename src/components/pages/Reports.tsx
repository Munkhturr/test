import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { FileText, Shield } from 'lucide-react';

export function Reports() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-12 lg:py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12 text-center"
      >
        <h1 className="text-primary mb-4">{t('reports_title')}</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t('reports_disclosure')}</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="h-full hover:shadow-lg transition-shadow border-t-4 border-t-primary">
            <CardHeader>
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4 text-primary">
                <FileText size={24} />
              </div>
              <CardTitle className="text-2xl text-primary">{t('reports_financial')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[2024, 2023, 2022].map((year) => (
                  <div key={year} className="flex items-center justify-between p-4 bg-secondary/5 rounded-lg group cursor-pointer hover:bg-secondary/10 transition-colors">
                    <span className="font-medium">{t('reports_financial')} {year}</span>
                    <FileText className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="h-full hover:shadow-lg transition-shadow border-t-4 border-t-secondary">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4 text-secondary">
                <Shield size={24} />
              </div>
              <CardTitle className="text-2xl text-primary">{t('reports_governance')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-secondary/5 rounded-lg hover:bg-secondary/10 transition-colors cursor-pointer">
                  <h4 className="font-medium mb-1">{t('about_company')}</h4>
                  <p className="text-sm text-muted-foreground">PDF • 2.4 MB</p>
                </div>
                <div className="p-4 bg-secondary/5 rounded-lg hover:bg-secondary/10 transition-colors cursor-pointer">
                  <h4 className="font-medium mb-1">{t('reports_disclosure')}</h4>
                  <p className="text-sm text-muted-foreground">PDF • 1.8 MB</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
