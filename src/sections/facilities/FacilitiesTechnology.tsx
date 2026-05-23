import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Reveal from '../../components/Reveal';
import { useLanguage } from '../../context/LanguageContext';
import amcRoom from '../../assets/amc/home-commitment-room.webp';

export default function FacilitiesTechnology() {
  const { t } = useLanguage();
  const tech = t.facilitiesPage.technology;

  return (
    <section className="section-y bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-16 items-start">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2 rounded-full border border-medical-100 bg-medical-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-medical-700">
                <span className="h-1.5 w-1.5 rounded-full bg-medical-500" />
                {tech.eyebrow}
              </span>
              <h2 className="mt-6 institutional-heading text-3xl md:text-5xl text-slate-900 text-balance">
                {tech.title}
              </h2>
              <p className="mt-5 text-base md:text-lg text-slate-600 leading-relaxed">{tech.subtitle}</p>
              <p className="mt-4 text-slate-500 leading-relaxed">{tech.intro}</p>

              <motion.div
                className="mt-8 overflow-hidden rounded-3xl border border-slate-200 shadow-xl shadow-slate-900/10"
                whileHover={{ y: -3, scale: 1.01 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={amcRoom}
                  alt="AMC Hospitals medical technology room"
                  className="h-[320px] w-full object-cover object-center"
                  loading="lazy"
                />
              </motion.div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tech.items.map((item, index) => (
              <Reveal key={item} delay={index * 0.04} blur={false}>
                <motion.div
                  className="flex h-full gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5 transition-all duration-500 hover:bg-white hover:border-medical-200 hover:shadow-lg hover:shadow-slate-900/5"
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-medical-700" />
                  <p className="text-sm leading-relaxed text-slate-700">{item}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
