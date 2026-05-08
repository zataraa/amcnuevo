import { motion } from 'framer-motion';
import {
  Stethoscope,
  Building2,
  Siren,
  Microscope,
  HeartHandshake,
  LifeBuoy,
  ArrowUpRight,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

const icons = [Stethoscope, Building2, Siren, Microscope, HeartHandshake, LifeBuoy];

export default function Services() {
  const { t } = useLanguage();
  return (
    <section id="services" className="section-y bg-slate-50/70">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader eyebrow={t.services.eyebrow} title={t.services.title} subtitle={t.services.subtitle} />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.services.items.map((s, i) => {
            const Icon = icons[i] ?? Stethoscope;
            return (
              <Reveal key={i} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.015 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="group relative h-full overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-7 shadow-sm hover:shadow-2xl hover:shadow-medical-900/5 hover:border-medical-200 transition-all"
                >
                  <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-medical-50 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500" />
                  <motion.div
                    whileHover={{ rotate: [0, -6, 6, 0] }}
                    transition={{ duration: 0.6 }}
                    className="relative grid place-items-center h-12 w-12 rounded-xl bg-medical-50 text-medical-600 group-hover:bg-medical-600 group-hover:text-white transition-colors"
                  >
                    <Icon className="h-6 w-6" />
                  </motion.div>
                  <h3 className="relative mt-5 text-lg font-semibold text-slate-900">{s.title}</h3>
                  <p className="relative mt-2 text-sm text-slate-600 leading-relaxed">{s.description}</p>
                  <div className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-medical-700 opacity-0 group-hover:opacity-100 translate-x-[-4px] group-hover:translate-x-0 transition-all duration-300">
                    {t.common.learnMore}
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
