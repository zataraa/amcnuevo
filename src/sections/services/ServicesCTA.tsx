import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Reveal from '../../components/Reveal';
import { useLanguage } from '../../context/LanguageContext';
import { Link } from '../../router';

const MotionLink = motion(Link);

export default function ServicesCTA() {
  const { t } = useLanguage();
  const cta = t.servicesPage.cta;

  return (
    <section className="section-y bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-5xl">
        <Reveal>
          <motion.div
            className="relative overflow-hidden rounded-3xl bg-slate-950 px-8 py-14 md:px-16 md:py-20 text-center"
            initial={{ opacity: 0, y: 34, scale: 0.985, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-70px' }}
            whileHover={{ scale: 1.01, y: -2 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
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
            <div className="absolute inset-0 grid-pattern opacity-10" />

            <div className="relative z-10">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-medical-600/40 bg-medical-950/60 backdrop-blur px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-medical-300 mb-8">
                  <span className="h-1.5 w-1.5 rounded-full bg-medical-400" />
                  {cta.eyebrow}
                </span>
              </Reveal>

              <Reveal delay={0.1}>
                <h2
                  className="font-display font-bold text-white leading-tight text-balance mx-auto"
                  style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', maxWidth: '720px' }}
                >
                  {cta.title}
                </h2>
              </Reveal>

              <Reveal delay={0.18}>
                <p className="mt-5 text-slate-400 max-w-2xl mx-auto leading-relaxed">
                  {cta.subtitle}
                </p>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <MotionLink
                    to="/contact"
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="group inline-flex items-center gap-3 rounded-full bg-medical-700 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-medical-900/40 hover:bg-medical-600 transition-all duration-500"
                  >
                    {cta.primary}
                    <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                  </MotionLink>
                  <MotionLink
                    to="/contact"
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 backdrop-blur px-8 py-4 text-sm font-semibold text-white hover:bg-white/10 hover:border-white/40 transition-all duration-500"
                  >
                    {cta.secondary}
                  </MotionLink>
                </div>
              </Reveal>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
