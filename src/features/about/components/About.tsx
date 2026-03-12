import { useState, useEffect } from 'react';
import { Target, Eye, Award, FileText, Download, Loader2 } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { ImageWithFallback } from '@/shared/components/figma/ImageWithFallback';
import { useLanguage } from '@/shared/contexts/LanguageContext';
import { aboutData } from '@/features/about/data/aboutData';
import { SEO } from '@/shared/components/SEO';
import { getLicenseDocument, getFileUrl, type DownloadableFile } from '@/features/reports/services/downloadableFiles';

export function About() {
  const { t, locale } = useLanguage();
  const [licenseDoc, setLicenseDoc] = useState<DownloadableFile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLicense() {
      try {
        const doc = await getLicenseDocument();
        setLicenseDoc(doc);
      } catch (error) {
        console.error('Failed to fetch license document:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchLicense();
  }, [locale]);

  return (
    <div>
      <SEO
        title="Бидний тухай"
        description="Энх Файнанс ББСБ - 2015 оноос хойш үйл ажиллагаа явуулж буй банк бус санхүүгийн байгууллага. СЗХ-ны тусгай зөвшөөрөлтэй. Алсын хараа, эрхэм зорилго, үнэт зүйлс."
        keywords="Энх Файнанс бидний тухай, ББСБ танилцуулга, банк бус санхүү Монгол, Enkh Finance about, NBFI Mongolia"
        url="https://www.enkhfinance.mn/about"
      />
      {/* Page Header with Background Image */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1694702740570-0a31ee1525c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjI5NDA4NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Office Building"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-secondary/90 to-primary/80"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-white mb-6">{aboutData.hero.title[locale]}</h1>
            <div className="text-white/90 text-lg leading-relaxed mb-8 space-y-4">
              {aboutData.hero.description.map((desc, index) => (
                <p key={index}>{desc[locale]}</p>
              ))}
            </div>
            <div className="flex flex-wrap gap-8 text-white">
              <div>
                <div className="mb-1 opacity-80">{aboutData.hero.stats.founded.label[locale]}</div>
                <div className="text-2xl">{aboutData.hero.stats.founded.value}</div>
              </div>
              <div>
                <div className="mb-1 opacity-80">{aboutData.hero.stats.branches.label[locale]}</div>
                <div className="text-2xl">{aboutData.hero.stats.branches.value}</div>
              </div>
              <div>
                <div className="mb-1 opacity-80">{aboutData.hero.stats.customers.label[locale]}</div>
                <div className="text-2xl">{aboutData.hero.stats.customers.value}</div>
              </div>
              <div>
                <div className="mb-1 opacity-80">{aboutData.hero.stats.employees.label[locale]}</div>
                <div className="text-2xl">{aboutData.hero.stats.employees.value}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-accent p-3 rounded-lg">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-foreground">{aboutData.vision.title[locale]}</h2>
              </div>
              {aboutData.vision.description.map((desc, index) => (
                 <p key={index} className="text-muted-foreground leading-relaxed mb-6 last:mb-0">
                   "{desc[locale]}"
                 </p>
              ))}
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1694702740570-0a31ee1525c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                alt={aboutData.vision.title[locale]}
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="order-2 lg:order-1">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1760657045486-f455ffe66b45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                alt={aboutData.mission.title[locale]}
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-accent p-3 rounded-lg">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-foreground">{aboutData.mission.title[locale]}</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                "{aboutData.mission.description[locale]}"
              </p>
              <ul className="space-y-3 text-muted-foreground">
                {aboutData.mission.points.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="bg-accent rounded-full p-1 mt-1">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                    </div>
                    <span>{point[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-accent/30 rounded-2xl p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-accent p-3 rounded-lg">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-foreground">{aboutData.values.title[locale]}</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {aboutData.values.items.map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-6">
                  <h3 className="text-foreground mb-2">{item.title[locale]}</h3>
                  <p className="text-muted-foreground">
                    {item.description[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Licenses & Legal */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-foreground mb-4">{aboutData.legal.title[locale]}</h2>
              <p className="text-muted-foreground">
                {aboutData.legal.subtitle[locale]}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-gray-200 p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-accent p-2 rounded-lg">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-foreground">{aboutData.legal.license.title[locale]}</h3>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-muted-foreground">{aboutData.legal.license.number.label[locale]}</span>
                    <span className="text-foreground">{aboutData.legal.license.number.value}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-muted-foreground">{aboutData.legal.license.date.label[locale]}</span>
                    <span className="text-foreground">{aboutData.legal.license.date.value}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-muted-foreground">{aboutData.legal.license.validity.label[locale]}</span>
                    <span className="text-foreground">{aboutData.legal.license.validity.value[locale]}</span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  disabled={loading}
                  onClick={() => {
                    if (licenseDoc?.slug) {
                      window.open(getFileUrl(licenseDoc.slug, licenseDoc.file?.ext), '_blank');
                    } else {
                      // Fallback - navigate to reports page where documents are listed
                      window.location.href = '/reports';
                    }
                  }}
                >
                  {loading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Download className="mr-2 h-4 w-4" />
                  )}
                  {aboutData.legal.license.button[locale]}
                </Button>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-accent p-2 rounded-lg">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-foreground">{aboutData.legal.authority.title[locale]}</h3>
                </div>
                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-muted-foreground mb-1">{aboutData.legal.authority.name.label[locale]}</p>
                    <p className="text-foreground">
                      {aboutData.legal.authority.name.value[locale]}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">{aboutData.legal.authority.address.label[locale]}</p>
                    <p className="text-foreground">
                      {aboutData.legal.authority.address.value[locale]}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">{aboutData.legal.authority.phone.label[locale]}</p>
                    <p className="text-foreground">{aboutData.legal.authority.phone.value}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => window.open('https://www.frc.mn', '_blank')}
                >
                  {aboutData.legal.authority.button[locale]}
                </Button>
              </div>
            </div>

            <div className="mt-8 bg-accent/50 rounded-xl p-6 text-center">
              <p className="text-foreground/80">
                {aboutData.legal.disclaimer[locale]}
              </p>
            </div>

            {/* Reports & Documents Section */}
            <div className="mt-12">
              <div className="text-center mb-8">
                <h3 className="text-foreground text-xl mb-2">{aboutData.reports.title[locale]}</h3>
                <p className="text-muted-foreground text-sm">
                  {aboutData.reports.subtitle[locale]}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {aboutData.reports.items.map((report, index) => (
                  <a
                    key={index}
                    href={report.file}
                    download
                    className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-red-50 p-3 rounded-lg group-hover:bg-red-100 transition-colors">
                        <FileText className="h-5 w-5 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {report.name[locale]}
                        </p>
                        <p className="text-xs text-muted-foreground">PDF</p>
                      </div>
                    </div>
                    <Download className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}