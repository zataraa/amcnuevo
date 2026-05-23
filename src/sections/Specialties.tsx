import { motion } from 'framer-motion';
import { HeartPulse, Siren, Scissors, ScanLine, Bone, Stethoscope } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import { Link } from '../router';
import { useLanguage } from '../context/LanguageContext';

const icons = [Stethoscope, HeartPulse, Siren, Scissors, ScanLine, Bone];

export default function Specialties() {
  const { t } = useLanguage();
  return (
    <section id="specialties" className="section-y bg-white">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={t.specialties.eyebrow}
          title={t.specialties.title}
          subtitle={t.specialties.subtitle}
        />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.specialties.items.map((s, i) => {
            const Icon = icons[i] ?? Stethoscope;
            return (
              <Reveal key={i} delay={i * 0.05}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/70 bg-gradient-to-br from-white to-slate-50 p-7 h-full transition-all hover:shadow-xl hover:border-medical-200"
                >
                  <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-medical-100/0 group-hover:bg-medical-100/60 blur-2xl transition-all duration-500" />
                  <div className="relative flex items-start gap-4">
                    <div className="grid place-items-center h-12 w-12 rounded-xl bg-white border border-medical-100 text-medical-600 shadow-sm">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{s.name}</h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{s.description}</p>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/departments"
            className="group inline-flex items-center gap-2 rounded-full border border-medical-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:border-medical-300 hover:text-medical-700"
          >
            {t.specialties.cta}
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
