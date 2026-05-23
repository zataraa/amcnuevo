import { useState } from 'react';
import Navbar from '../components/Navbar';
import WhatsAppFloat from '../components/WhatsAppFloat';
import Footer from '../sections/Footer';
import ServicesCTA from '../sections/services/ServicesCTA';
import ServicesEditorialList from '../sections/services/ServicesEditorialList';
import ServicesHero from '../sections/services/ServicesHero';
import ServicesImageBlock from '../sections/services/ServicesImageBlock';
import ServicesIntegrated from '../sections/services/ServicesIntegrated';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

export default function ServicesPage() {
  const { t } = useLanguage();
  const intro = t.servicesPage.intro;

  return (
    <div className="min-h-screen bg-white text-slate-800 overflow-x-hidden">
      <Navbar />
      <main>
        <ServicesHero />
        <ServicesEditorialList />
        <section className="py-12 md:py-14 bg-white overflow-hidden">
          <div className="container-px mx-auto max-w-[1100px] text-center">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-medical-100 bg-medical-50 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] eyebrow-accent"
            >
              <span className="h-1.5 w-1.5 rounded-full eyebrow-dot" />
              {intro.eyebrow}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 institutional-heading text-slate-900 text-balance leading-[0.98]"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              {intro.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.05, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 mx-auto max-w-3xl text-base md:text-lg text-[#504b4c]/78 leading-relaxed text-balance"
            >
              {intro.text}
            </motion.p>
          </div>
        </section>

        <ServicesIntegrated />
        <ServicesImageBlock />
        <ServicesCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
