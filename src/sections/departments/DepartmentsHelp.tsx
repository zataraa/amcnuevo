import { motion } from 'framer-motion';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { Link } from '../../router';
import { useLanguage } from '../../context/LanguageContext';

export default function DepartmentsHelp() {
  const { t } = useLanguage();
  const h = t.departmentsPage.help;

  return (
    <section className="section-y bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#504b4c] via-[#4a2638] to-[#2a1220] px-8 md:px-14 py-14 md:py-16 text-center"
        >
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(1,174,158,0.16) 0%, transparent 70%)',
            }}
          />
          <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />

          {/* Icon */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="inline-grid place-items-center h-16 w-16 rounded-2xl bg-[rgba(1,174,158,0.16)] border border-[rgba(1,174,158,0.24)] text-[#5ce0d3] mb-7"
          >
            <PhoneCall className="h-7 w-7" />
          </motion.div>

          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="inline-flex items-center gap-2 rounded-full border border-medical-600/40 bg-medical-950/50 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-medical-300 mb-5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amc-teal" />
            {h.eyebrow}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display font-bold text-white text-3xl sm:text-4xl leading-tight mb-5"
          >
            {h.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.27 }}
            className="text-white/78 text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-10"
          >
            {h.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors shadow-lg"
            >
              {h.primary}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              {h.secondary}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
