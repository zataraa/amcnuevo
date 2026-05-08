import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import WhatsAppFloat from '../components/WhatsAppFloat';
import Footer from '../sections/Footer';
import { type ServiceDetail } from '../data/services';
import ServiceModal from '../sections/services/ServiceModal';
import ServicesCTA from '../sections/services/ServicesCTA';
import ServicesEditorialList from '../sections/services/ServicesEditorialList';
import ServicesGrid from '../sections/services/ServicesGrid';
import ServicesHero from '../sections/services/ServicesHero';
import ServicesImageBlock from '../sections/services/ServicesImageBlock';
import ServicesIntegrated from '../sections/services/ServicesIntegrated';
import { useLanguage } from '../context/LanguageContext';

export default function ServicesPage() {
  const { t } = useLanguage();
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);

  return (
    <div className="min-h-screen bg-white text-slate-800 overflow-x-hidden">
      <Navbar />
      <main>
        <ServicesHero />
        <ServicesGrid onSelectService={setSelectedService} />
        <ServicesIntegrated />
        <ServicesEditorialList />
        <ServicesImageBlock />
        <ServicesCTA />
      </main>
      <Footer />
      <WhatsAppFloat />

      <AnimatePresence>
        {selectedService && (
          <ServiceModal
            service={selectedService}
            onClose={() => setSelectedService(null)}
            labels={t.servicesPage.modal}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
