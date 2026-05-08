import { motion } from 'framer-motion';
import { Link } from '../../router';
import { ArrowRight } from 'lucide-react';
import Reveal from '../../components/Reveal';
import { useLanguage } from '../../context/LanguageContext';

const doctorImages = [
  'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=600',
];

export default function AboutTeamPreview() {
  const { t } = useLanguage();
  const tp = t.aboutPage.teamPreview;

  return (
    <section className="section-y bg-slate-950 overflow-hidden relative">
      {/* Background texture */}
      <div className="absolute inset-0 grid-pattern opacity-10" />
      <motion.div
        className="absolute top-0 right-0 h-[700px] w-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(110,53,80,0.18) 0%, transparent 65%)' }}
        animate={{ scale: [1, 1.07, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container-px mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Doctor image mosaic */}
          <Reveal delay={0.05} y={24}>
            <div className="grid grid-cols-2 gap-4">
              {doctorImages.map((src, i) => (
                <motion.div
                  key={i}
                  className={`relative overflow-hidden rounded-2xl shadow-xl ${i === 1 ? 'mt-8' : ''} ${i === 3 ? '-mt-8' : ''}`}
                  style={{ aspectRatio: '3/4' }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={src}
                    alt="AMC Hospitals physician"
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
                </motion.div>
              ))}
            </div>
          </Reveal>

          {/* Text column */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-medical-600/40 bg-medical-950/50 backdrop-blur px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-medical-300 mb-8">
                <span className="h-1.5 w-1.5 rounded-full bg-medical-400" />
                {tp.eyebrow}
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h2
                className="font-display font-bold text-white leading-tight text-balance"
                style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
              >
                {tp.title}
              </h2>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-5 text-slate-400 leading-relaxed">{tp.subtitle}</p>
            </Reveal>

            {/* Highlight stats */}
            <Reveal delay={0.24}>
              <div className="mt-10 grid grid-cols-3 gap-4">
                {tp.highlights.map((h, i) => (
                  <div key={i} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-5 text-center">
                    <div className="font-display font-bold text-2xl text-medical-300">{h.value}</div>
                    <div className="text-xs text-slate-500 mt-1 leading-snug">{h.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <Link
                to="/doctors"
                className="mt-10 group inline-flex items-center gap-3 rounded-full bg-medical-700 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-medical-900/30 hover:bg-medical-600 transition-colors"
              >
                {tp.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
