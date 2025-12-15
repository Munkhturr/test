import { Menu, X, ChevronDown, Package, Calculator, FileText, Building2, HelpCircle, Phone, Shield, Home, Briefcase, Newspaper, Users, FileCheck, Scale } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import LogoSymbol from '../imports/LogoSymbol';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../contexts/LanguageContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

type Page = 'home' | 'about' | 'products' | 'calculator' | 'application' | 'contact' | 'faq' | 'reports' | 'car-loan' | 'express-loan' | 'trust-services' | 'news' | 'company-structure' | 'board' | 'governance' | 'regulatory';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const loanPages = ['products', 'calculator', 'application'];
  const isLoanActive = loanPages.includes(currentPage);
  
  const servicesPages = ['trust-services'];
  const isServicesActive = servicesPages.includes(currentPage);
  
  const newsPages = ['news'];
  const isNewsActive = newsPages.includes(currentPage);
  
  const aboutPages = ['about', 'company-structure', 'board', 'governance', 'regulatory', 'reports', 'faq', 'contact'];
  const isAboutActive = aboutPages.includes(currentPage);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 ease-out ${
      scrolled ? 'py-3' : 'py-6'
    }`}>
      <div className={`container mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-500 ${
        scrolled ? 'max-w-6xl' : 'max-w-7xl'
      }`}>
        <div className={`bg-white rounded-full shadow-lg transition-all duration-500 ${
          scrolled ? 'shadow-xl px-6 py-3' : 'shadow-md px-8 py-5'
        }`}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => onNavigate('home')}
              className="hover:opacity-80 transition-opacity duration-300"
            >
              <div className={`relative transition-all duration-500 ${
                scrolled ? 'h-8 w-8' : 'h-10 w-48'
              }`}>
                <LogoSymbol variant={scrolled ? 'symbol' : 'full'} />
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-2">
              {/* Home Link */}
              <button
                onClick={() => onNavigate('home')}
                className={`px-5 py-2.5 rounded-full transition-all duration-300 ${
                  currentPage === 'home'
                    ? 'text-primary bg-accent'
                    : 'text-foreground hover:text-primary hover:bg-accent'
                } ${
                  scrolled ? 'px-4 py-2' : 'px-5 py-2.5'
                }`}
              >
                {t('nav_home')}
              </button>

              {/* Loans Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className={`px-5 py-2.5 rounded-full transition-all duration-300 flex items-center gap-2 ${
                      isLoanActive
                        ? 'text-primary bg-accent'
                        : 'text-foreground hover:text-primary hover:bg-accent'
                    } ${
                      scrolled ? 'px-4 py-2' : 'px-5 py-2.5'
                    }`}
                  >
                    {t('nav_loans')}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-72 p-2">
                  <DropdownMenuItem 
                    onClick={() => onNavigate('products')} 
                    className="cursor-pointer p-4 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                        <Package className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{t('nav_loan_products')}</span>
                        <span className="text-xs text-muted-foreground leading-relaxed">{t('nav_loan_products_desc')}</span>
                      </div>
                    </div>
                  </DropdownMenuItem>

                  <DropdownMenuItem 
                    onClick={() => onNavigate('calculator')} 
                    className="cursor-pointer p-4 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center flex-shrink-0">
                        <Calculator className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{t('nav_calculator')}</span>
                        <span className="text-xs text-muted-foreground leading-relaxed">{t('nav_calculator_desc')}</span>
                      </div>
                    </div>
                  </DropdownMenuItem>

                  <DropdownMenuItem 
                    onClick={() => onNavigate('application')} 
                    className="cursor-pointer p-4 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                        <FileText className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{t('nav_apply')}</span>
                        <span className="text-xs text-muted-foreground leading-relaxed">{t('nav_apply_desc')}</span>
                      </div>
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Services Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className={`px-5 py-2.5 rounded-full transition-all duration-300 flex items-center gap-2 ${
                      isServicesActive
                        ? 'text-primary bg-accent'
                        : 'text-foreground hover:text-primary hover:bg-accent'
                    } ${
                      scrolled ? 'px-4 py-2' : 'px-5 py-2.5'
                    }`}
                  >
                    {t('nav_trust')}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-72 p-2">
                  <DropdownMenuItem 
                    onClick={() => onNavigate('trust-services')} 
                    className="cursor-pointer p-4 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                        <Briefcase className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{t('nav_trust_products')}</span>
                        <span className="text-xs text-muted-foreground leading-relaxed">{t('nav_trust_products_desc')}</span>
                      </div>
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* News Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className={`px-5 py-2.5 rounded-full transition-all duration-300 flex items-center gap-2 ${
                      isNewsActive
                        ? 'text-primary bg-accent'
                        : 'text-foreground hover:text-primary hover:bg-accent'
                    } ${
                      scrolled ? 'px-4 py-2' : 'px-5 py-2.5'
                    }`}
                  >
                    {t('nav_news')}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-72 p-2">
                  <DropdownMenuItem 
                    onClick={() => onNavigate('news')} 
                    className="cursor-pointer p-4 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                        <Newspaper className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{t('nav_news_list')}</span>
                        <span className="text-xs text-muted-foreground leading-relaxed">{t('nav_news_list_desc')}</span>
                      </div>
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* About/Tanilcuulga Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className={`px-5 py-2.5 rounded-full transition-all duration-300 flex items-center gap-2 ${
                      isAboutActive
                        ? 'text-primary bg-accent'
                        : 'text-foreground hover:text-primary hover:bg-accent'
                    } ${
                      scrolled ? 'px-4 py-2' : 'px-5 py-2.5'
                    }`}
                  >
                    {t('nav_about')}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-72 p-2">
                  <DropdownMenuItem 
                    onClick={() => onNavigate('about')} 
                    className="cursor-pointer p-4 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                        <Building2 className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{t('nav_about_us')}</span>
                        <span className="text-xs text-muted-foreground leading-relaxed">{t('nav_about_us_desc')}</span>
                      </div>
                    </div>
                  </DropdownMenuItem>

                  <DropdownMenuItem 
                    onClick={() => onNavigate('company-structure')} 
                    className="cursor-pointer p-4 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                        <Building2 className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{t('nav_company_structure')}</span>
                        <span className="text-xs text-muted-foreground leading-relaxed">{t('nav_company_structure_desc')}</span>
                      </div>
                    </div>
                  </DropdownMenuItem>

                  <DropdownMenuItem 
                    onClick={() => onNavigate('board')} 
                    className="cursor-pointer p-4 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center flex-shrink-0">
                        <Users className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{t('nav_board')}</span>
                        <span className="text-xs text-muted-foreground leading-relaxed">{t('nav_board_desc')}</span>
                      </div>
                    </div>
                  </DropdownMenuItem>

                  <DropdownMenuItem 
                    onClick={() => onNavigate('governance')} 
                    className="cursor-pointer p-4 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center flex-shrink-0">
                        <FileCheck className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{t('nav_governance')}</span>
                        <span className="text-xs text-muted-foreground leading-relaxed">{t('nav_governance_desc')}</span>
                      </div>
                    </div>
                  </DropdownMenuItem>

                  <DropdownMenuItem 
                    onClick={() => onNavigate('regulatory')} 
                    className="cursor-pointer p-4 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center flex-shrink-0">
                        <Scale className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{t('nav_regulatory')}</span>
                        <span className="text-xs text-muted-foreground leading-relaxed">{t('nav_regulatory_desc')}</span>
                      </div>
                    </div>
                  </DropdownMenuItem>

                  <DropdownMenuItem 
                    onClick={() => onNavigate('contact')} 
                    className="cursor-pointer p-4 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center flex-shrink-0">
                        <Phone className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{t('nav_contact')}</span>
                        <span className="text-xs text-muted-foreground leading-relaxed">{t('nav_contact_desc')}</span>
                      </div>
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>

            {/* CTA Button + Language Switcher */}
            <div className="hidden lg:flex items-center gap-3">
              <LanguageSwitcher />
              <Button 
                onClick={() => onNavigate('application')} 
                className={`bg-primary hover:bg-secondary text-white rounded-full transition-all duration-500 ${
                  scrolled ? 'px-4 py-2 text-sm' : 'px-6 py-2.5'
                }`}
              >
                {scrolled ? t('cta_apply_short') : t('cta_submit_loan')}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-200 mt-4 bg-white rounded-2xl shadow-lg px-4">
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  onNavigate('home');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-3 text-left rounded-md hover:bg-accent transition-colors"
              >
                {t('nav_home')}
              </button>
              <button
                onClick={() => {
                  onNavigate('products');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-3 text-left rounded-md hover:bg-accent transition-colors"
              >
                {t('nav_loan_products')}
              </button>
              <button
                onClick={() => {
                  onNavigate('calculator');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-3 text-left rounded-md hover:bg-accent transition-colors"
              >
                {t('nav_calculator')}
              </button>
              <button
                onClick={() => {
                  onNavigate('trust-services');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-3 text-left rounded-md hover:bg-accent transition-colors"
              >
                {t('nav_trust_products')}
              </button>
              <button
                onClick={() => {
                  onNavigate('news');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-3 text-left rounded-md hover:bg-accent transition-colors"
              >
                {t('nav_news')}
              </button>
              <button
                onClick={() => {
                  onNavigate('about');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-3 text-left rounded-md hover:bg-accent transition-colors"
              >
                {t('nav_about')}
              </button>
              <button
                onClick={() => {
                  onNavigate('contact');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-3 text-left rounded-md hover:bg-accent transition-colors"
              >
                {t('nav_contact')}
              </button>
              <Button
                onClick={() => {
                  onNavigate('application');
                  setMobileMenuOpen(false);
                }}
                className="mt-2 w-full bg-primary hover:bg-secondary rounded-full"
              >
                {t('cta_submit_loan')}
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}