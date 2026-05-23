import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function DepartmentsIntro() {
  const { t } = useLanguage();
  const i = t.departmentsPage.intro;

  return (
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
          {i.eyebrow}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 institutional-heading text-slate-900 text-balance leading-[0.98]"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          {i.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.05, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 mx-auto max-w-3xl text-base md:text-lg text-[#504b4c]/78 leading-relaxed text-balance"
        >
          {i.subtitle}
        </motion.p>

        <motion.a
          href="#departments-specialties"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.95, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-medical-700 px-6 py-3 text-sm font-semibold text-white hover:bg-medical-800 transition-colors shadow-lg shadow-medical-900/20"
        >
          Explore specialties
          <ArrowRight className="h-4 w-4" />
        </motion.a>
      </div>
    </section>
  );
}
