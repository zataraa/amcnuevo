import { motion } from 'framer-motion';
import { Car, Coffee, Users, Wifi } from 'lucide-react';
import Reveal from '../../components/Reveal';
import SectionHeader from '../../components/SectionHeader';
import { useLanguage } from '../../context/LanguageContext';

const icons = [Coffee, Wifi, Users, Car];

export default function FacilitiesAmenities() {
  const { t } = useLanguage();
  const a = t.facilitiesPage.amenities;

  return (
    <section className="section-y bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader eyebrow={a.eyebrow} title={a.title} subtitle={a.subtitle} />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {a.items.map((item, index) => {
            const Icon = icons[index] ?? Users;
            return (
              <Reveal key={item.title} delay={index * 0.06}>
                <motion.article
                  className="h-full rounded-3xl border border-slate-200/80 bg-white p-7 text-center shadow-sm transition-all duration-500 hover:border-medical-200 hover:shadow-xl hover:shadow-slate-900/5"
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-medical-50 text-medical-700 ring-1 ring-medical-100">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
