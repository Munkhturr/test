import { Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';
import LogoSymbol from '@/shared/imports/LogoSymbol';
import { useLanguage } from '@/shared/contexts/LanguageContext';
import { contactData } from '@/features/contact/data/contactData';

type Page = 'home' | 'about' | 'products' | 'calculator' | 'application' | 'contact' | 'faq' | 'reports';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-br from-primary to-secondary text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top Section: Logo + Description */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12 pb-12 border-b border-white/20">
          {/* Logo and Tagline */}
          <div className="flex items-start">
            <div className="w-64 h-20">
              <div className="w-full h-full brightness-0 invert">
                <LogoSymbol />
              </div>
            </div>
          </div>

          {/* Company Description */}
          <div className="flex items-center">

          </div>
        </div>

        {/* Middle Section: Links in Horizontal Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Get Started */}
          <div>
            <div className="text-xs uppercase tracking-wider text-white/60 mb-4">{t('footer_menu')}</div>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => onNavigate('application')}
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  {t('nav_apply')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('calculator')}
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  {t('nav_calculator')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products')}
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  {t('nav_loan_products')}
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <div className="text-xs uppercase tracking-wider text-white/60 mb-4">{t('footer_about_us')}</div>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  {t('about_title')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('reports')}
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  {t('reports_title')}
                </button>
              </li>

            </ul>
          </div>

          {/* Connect */}
          <div>
            <div className="text-xs uppercase tracking-wider text-white/60 mb-4">{t('footer_contact')}</div>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  {t('footer_contact')}
                </button>
              </li>
              <li>
                <a href={`tel:${contactData.phone.replace(/\s/g, '')}`} className="text-sm text-white/80 hover:text-white transition-colors">
                  {contactData.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contactData.email}`} className="text-sm text-white/80 hover:text-white transition-colors">
                  {contactData.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <div className="text-xs uppercase tracking-wider text-white/60 mb-4">{t('footer_help')}</div>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => onNavigate('faq')}
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  {t('faq_title')}
                </button>
              </li>
              <li>
                <a href="#" className="text-sm text-white/80 hover:text-white transition-colors">
                  {t('footer_terms')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media Icons - Right Aligned */}
        <div className="flex justify-end gap-3 mb-8">
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
            <Linkedin className="h-4 w-4 text-white" />
          </a>
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
            <Instagram className="h-4 w-4 text-white" />
          </a>
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
            <Twitter className="h-4 w-4 text-white" />
          </a>
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
            <Facebook className="h-4 w-4 text-white" />
          </a>
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
            <Youtube className="h-4 w-4 text-white" />
          </a>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/60">
            <p>ENKH FINANCE © 2025. {t('footer_rights')}</p>

          </div>
        </div>
      </div>
    </footer>
  );
}