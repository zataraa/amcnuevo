import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../router';
import { useLanguage } from '../../context/LanguageContext';

export default function DepartmentsCTA() {
  const { t } = useLanguage();
  const c = t.departmentsPage.cta;

  return (
    <section className="section-y bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-4xl text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-medical-100 bg-medical-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-medical-700"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-medical-500" />
          {c.eyebrow}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="mt-6 font-normal text-slate-900 text-balance leading-[1.02]"
          style={{
            fontFamily: 'Times New Roman, Times, serif',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          }}
        >
          {c.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.18 }}
          className="mt-5 text-base md:text-lg text-slate-600 text-balance max-w-2xl mx-auto leading-relaxed"
        >
          {c.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.26 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-medical-700 px-8 py-4 text-sm font-semibold text-white hover:bg-medical-800 transition-colors shadow-lg shadow-medical-900/20"
          >
            {c.primary}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            to="/doctors"
            className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 px-8 py-4 text-sm font-semibold text-slate-800 hover:border-medical-300 hover:text-medical-700 transition-colors"
          >
            {c.secondary}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
