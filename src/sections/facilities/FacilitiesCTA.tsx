import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Reveal from '../../components/Reveal';
import { Link } from '../../router';
import { useLanguage } from '../../context/LanguageContext';

export default function FacilitiesCTA() {
  const { t } = useLanguage();
  const c = t.facilitiesPage.cta;

  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-5xl">
        <Reveal>
          <motion.div
            className="relative overflow-hidden rounded-3xl border border-[rgba(255,255,255,0.22)] bg-[#504b4c] px-8 py-12 md:px-16 md:py-16 text-center"
            whileHover={{ scale: 1.01, y: -2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-0 grid-pattern opacity-10" />
            <div
              className="absolute -top-28 -left-28 h-96 w-96 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(110,53,80,0.34) 0%, transparent 70%)' }}
            />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(1,174,158,0.3)] bg-[rgba(1,174,158,0.1)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
                <span className="h-1.5 w-1.5 rounded-full bg-amc-teal" />
                {c.eyebrow}
              </span>
              <h2
                className="mt-7 mx-auto max-w-3xl text-3xl md:text-5xl font-normal leading-tight text-white text-balance"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                {c.title}
              </h2>
              <p className="mt-5 mx-auto max-w-2xl text-white leading-relaxed">{c.subtitle}</p>
              <div className="mt-9 flex items-center justify-center">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-medical-700 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-medical-900/40 hover:bg-medical-600 transition-all duration-500"
                >
                  {c.primary}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
