import { motion } from 'framer-motion';
import { Link } from '../../router';
import { ArrowRight } from 'lucide-react';
import Reveal from '../../components/Reveal';
import { useLanguage } from '../../context/LanguageContext';

export default function AboutCTA() {
  const { t } = useLanguage();
  const c = t.aboutPage.cta;

  return (
    <section className="section-y bg-slate-50/80 overflow-hidden">
      <div className="container-px mx-auto max-w-5xl">
        <Reveal>
          <motion.div
            className="relative overflow-hidden rounded-3xl border border-[rgba(1,174,158,0.18)] bg-slate-950 px-8 py-14 md:px-16 md:py-20 text-center"
            whileHover={{ scale: 1.005 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Background orbs */}
            <motion.div
              className="absolute -top-24 -left-24 h-96 w-96 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(110,53,80,0.35) 0%, transparent 70%)' }}
              animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(90,44,66,0.3) 0%, transparent 70%)' }}
              animate={{ scale: [1.1, 1, 1.1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Grid texture */}
            <div className="absolute inset-0 grid-pattern opacity-10" />

            {/* Content */}
            <div className="relative z-10">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(1,174,158,0.3)] bg-[rgba(1,174,158,0.1)] backdrop-blur px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/90 mb-8">
                  <span className="h-1.5 w-1.5 rounded-full bg-amc-teal" />
                  {c.eyebrow}
                </span>
              </Reveal>

              <Reveal delay={0.1}>
                <h2
                  className="institutional-heading-soft text-white leading-tight text-balance mx-auto"
                  style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', maxWidth: '700px' }}
                >
                  {c.title}
                </h2>
              </Reveal>

              <Reveal delay={0.18}>
                <p className="mt-5 max-w-xl mx-auto leading-relaxed" style={{ color: 'rgba(255,255,255,0.92)' }}>
                  {c.subtitle}
                </p>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="mt-10 flex items-center justify-center">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-3 rounded-full bg-medical-700 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-medical-900/40 hover:bg-medical-600 transition-colors"
                  >
                    {c.primary}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
