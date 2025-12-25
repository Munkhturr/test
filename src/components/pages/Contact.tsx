import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useLanguage } from '../../contexts/LanguageContext';
import { contactData } from '../../data/contactData';
import { SEO } from '../SEO';

export function Contact() {
  const { t, locale } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', message: '' });
    }, 3000);
  };

  // Initialize with first branch
  const [selectedBranchIndex, setSelectedBranchIndex] = useState(0);
  const selectedBranch = contactData.branches[selectedBranchIndex];

  return (
    <div>
      <SEO
        title="Холбоо барих"
        description="Энх Файнанс ББСБ холбоо барих - Утас: 7000-1234, Имэйл: info@enkhfinance.mn. Улаанбаатар хот, салбаруудын хаяг, ажлын цаг."
        keywords="Энх Файнанс холбоо барих, ББСБ хаяг, Enkh Finance contact, банк бус санхүү утас, зээлийн зөвлөгөө"
        url="https://www.enkhfinance.mn/contact"
      />
      {/* Page Header */}
      <section className="bg-gradient-to-br from-accent to-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-foreground mb-4">{contactData.title[locale]}</h1>
            <p className="text-gray-600 leading-relaxed">
              {contactData.description[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-accent w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-foreground mb-2">{contactData.cards.phone[locale]}</h3>
              <div className="text-muted-foreground">
                <p>+976 7000-1234</p>
                <p>+976 7000-5678</p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-accent w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-foreground mb-2">{contactData.cards.email[locale]}</h3>
              <div className="text-muted-foreground">
                <p>info@bbsb.mn</p>
                <p>support@bbsb.mn</p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-accent w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-foreground mb-2">{contactData.cards.hours[locale]}</h3>
              <div className="text-muted-foreground">
                <p>{contactData.cards.days[locale]}</p>
                <p>09:00 - 18:00</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Branch Image Display */}
            <div className="h-full min-h-[400px] relative group rounded-xl overflow-hidden shadow-lg">
              <ImageWithFallback
                key={selectedBranch.name[locale]}
                src={selectedBranch.image}
                alt={selectedBranch.name[locale]}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <h2 className="text-white text-3xl font-bold mb-2">{selectedBranch.name[locale]}</h2>
                <p className="text-white/90 text-lg">{selectedBranch.address[locale]}</p>
              </div>
            </div>

            {/* Branches List */}
            <div>
              <h2 className="text-foreground mb-6">{contactData.branchesTitle[locale]}</h2>
              <div className="space-y-4">
                {contactData.branches.map((branch, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedBranchIndex(index)}
                    className={`bg-white rounded-xl border p-6 transition-all cursor-pointer ${
                      index === selectedBranchIndex
                        ? 'border-primary ring-2 ring-primary/10 shadow-lg scale-[1.02]'
                        : 'border-gray-200 hover:border-primary/50 hover:shadow-md'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className={`font-semibold text-lg ${
                        index === selectedBranchIndex ? 'text-primary' : 'text-foreground'
                      }`}>
                        {branch.name[locale]}
                      </h3>
                      {index === selectedBranchIndex && (
                        <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full font-medium">
                          {contactData.selected[locale]}
                        </span>
                      )}
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <MapPin className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
                          index === selectedBranchIndex ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                        <span className="text-muted-foreground text-sm">{branch.address[locale]}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className={`h-5 w-5 flex-shrink-0 ${
                          index === selectedBranchIndex ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                        <span className="text-muted-foreground text-sm">{branch.phone}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className={`h-5 w-5 flex-shrink-0 ${
                          index === selectedBranchIndex ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                        <span className="text-muted-foreground text-sm">{branch.hours[locale]}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}