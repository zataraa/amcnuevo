import { motion } from 'framer-motion';
import { Link } from '../../router';
import { ArrowRight } from 'lucide-react';
import Reveal from '../../components/Reveal';
import { useLanguage } from '../../context/LanguageContext';
import drAtilano from '../../assets/amc/team/dr-alvaro-atilano.png';
import drAndrade from '../../assets/amc/team/dr-arturo-andrade.png';
import drRocha from '../../assets/amc/team/francisco-rocha.png';

const leadershipPhotos = [
  { src: drAtilano, alt: 'Dr. Alvaro Atilano' },
  { src: drAndrade, alt: 'Dr. Arturo Andrade' },
  { src: drRocha, alt: 'Francisco Rocha' },
];

export default function AboutTeamPreview() {
  const { t } = useLanguage();
  const tp = t.aboutPage.teamPreview;
  const leadership = tp.leadership;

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
      <div
        className="absolute inset-x-0 top-0 h-40 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 80% at 50% 0%, rgba(1,174,158,0.14) 0%, transparent 78%)',
        }}
      />

      <div className="container-px mx-auto max-w-7xl relative z-10">
        {/* Title + subtitle */}
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(1,174,158,0.3)] bg-[rgba(1,174,158,0.1)] backdrop-blur px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/90 mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-amc-teal" />
              {tp.eyebrow}
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2
              className="institutional-heading-soft text-white leading-tight text-balance"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)' }}
            >
              {tp.title}
            </h2>
          </Reveal>

          <Reveal delay={0.18}>
            <p
              className="mt-5 leading-relaxed max-w-2xl mx-auto"
              style={{ color: 'rgba(255,255,255,0.92)' }}
            >
              {tp.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Leadership photos */}
        <Reveal delay={0.22} y={18}>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadershipPhotos.map((img, i) => (
              <motion.figure
                key={img.alt}
                className="rounded-2xl border border-[rgba(1,174,158,0.18)] bg-white/[0.06] backdrop-blur overflow-hidden shadow-xl"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative aspect-[4/5] bg-slate-900/30 overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="absolute inset-0 h-full w-full object-cover object-top scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <figcaption className="px-6 py-5 text-center">
                  <div className="text-base font-semibold text-white leading-snug">
                    {leadership?.[i]?.name ?? img.alt}
                  </div>
                  <div className="mt-1.5 text-sm text-white/90">
                    {leadership?.[i]?.title ?? ''}
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </Reveal>

        {/* Highlights + CTA */}
        <div className="mt-10">
          <Reveal delay={0.28}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {tp.highlights.map((h, i) => (
                <div key={i} className="rounded-2xl border border-[rgba(1,174,158,0.16)] bg-white/[0.06] backdrop-blur p-6 text-center">
                  <div className="font-display font-bold text-3xl text-medical-300 leading-none">{h.value}</div>
                  <div className="mt-2 text-xs leading-snug" style={{ color: 'rgba(255,255,255,0.92)' }}>
                    {h.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.34}>
            <div className="mt-10 flex justify-center">
              <Link
                to="/doctors"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-medical-700 px-9 py-4 text-base font-semibold text-white shadow-lg shadow-medical-900/30 hover:bg-medical-600 transition-colors"
              >
                {tp.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
