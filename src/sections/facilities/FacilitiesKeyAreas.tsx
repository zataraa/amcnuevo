import { motion } from 'framer-motion';
import { Activity, Bed, HeartPulse, Stethoscope } from 'lucide-react';
import Reveal from '../../components/Reveal';
import SectionHeader from '../../components/SectionHeader';
import { useLanguage } from '../../context/LanguageContext';

const icons = [HeartPulse, Activity, Stethoscope, Bed];

export default function FacilitiesKeyAreas() {
  const { t } = useLanguage();
  const k = t.facilitiesPage.keyFacilities;

  return (
    <section className="section-y bg-slate-50/80 overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader eyebrow={k.eyebrow} title={k.title} subtitle={k.subtitle} />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {k.items.map((item, index) => {
            const Icon = icons[index] ?? Stethoscope;
            return (
              <Reveal key={item.title} delay={index * 0.06}>
                <motion.article
                  className="group h-full rounded-3xl border border-slate-200/80 bg-white p-7 md:p-8 shadow-sm transition-all duration-500 hover:border-medical-200 hover:shadow-xl hover:shadow-slate-900/5"
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-medical-50 text-medical-700 ring-1 ring-medical-100 transition-transform duration-500 group-hover:scale-105">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-3 text-sm md:text-base leading-relaxed text-slate-600">{item.description}</p>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
