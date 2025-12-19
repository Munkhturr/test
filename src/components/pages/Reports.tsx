import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { FileText, Download, Calendar } from 'lucide-react';

export function Reports() {
  const { t } = useLanguage();

  const reports = [
    {
      year: 2024,
      title: '2024 оны үйл ажиллагааны тайлан',
      file: '/2024-оны-үйл-ажиллагааны-тайлан.pdf',
      available: true
    },
    {
      year: 2025,
      title: '2025 оны үйл ажиллагааны тайлан',
      file: null,
      available: false
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12 text-center"
      >
        <h1 className="text-primary mb-4">Үйл ажиллагааны тайлан</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Энх Файнанс ББСБ-ын үйл ажиллагааны тайлангуудтай танилцана уу
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto">
        <div className="space-y-4">
          {reports.map((report, index) => (
            <motion.div
              key={report.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`hover:shadow-lg transition-all ${report.available ? 'border-l-4 border-l-primary' : 'opacity-60'}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${report.available ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                        <Calendar size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{report.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {report.available ? 'PDF тайлан' : 'Удахгүй нийтлэгдэнэ'}
                        </p>
                      </div>
                    </div>
                    {report.available && report.file && (
                      <a
                        href={report.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors"
                      >
                        <Download size={18} />
                        <span className="hidden sm:inline">Татах</span>
                      </a>
                    )}
                    {!report.available && (
                      <span className="text-sm text-muted-foreground italic">
                        Тун удахгүй...
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
