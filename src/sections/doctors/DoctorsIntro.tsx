import { motion } from 'framer-motion';
import { Users, Award, Siren, Stethoscope } from 'lucide-react';
import Reveal from '../../components/Reveal';
import SectionHeader from '../../components/SectionHeader';
import { useLanguage } from '../../context/LanguageContext';

const pillars = [
  { icon: Award, label: 'Years of Excellence', value: '20+' },
  { icon: Stethoscope, label: 'Medical Professionals', value: '150+' },
  { icon: Siren, label: 'Emergency Care', value: '24/7' },
  { icon: Users, label: 'Patients Treated', value: '50k+' },
];

export default function DoctorsIntro() {
  const { t } = useLanguage();
  const d = t.doctorsPage.intro;

  return (
    <section className="section-y bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader eyebrow={d.eyebrow} title={d.title} subtitle={d.subtitle} />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p, i) => (
            <Reveal key={i} delay={0.07 * i}>
              <motion.div
                className="rounded-2xl border border-slate-100 bg-slate-50 p-7 text-center hover:shadow-lg hover:border-medical-100 transition-all duration-500"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mx-auto mb-4 grid place-items-center h-12 w-12 rounded-xl bg-medical-50 text-medical-600">
                  <p.icon className="h-6 w-6" />
                </div>
                <div className="font-display font-bold text-3xl text-medical-700">{p.value}</div>
                <div className="mt-1.5 text-sm text-slate-500 leading-snug">{p.label}</div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
