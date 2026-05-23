import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Reveal from '../../components/Reveal';
import { useLanguage } from '../../context/LanguageContext';
import amcRoom from '../../assets/amc/about/about-story-room.jpg';

export default function AboutStory() {
  const { t } = useLanguage();
  const s = t.aboutPage.story;

  return (
    <section className="section-y bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Text column */}
          <div className="order-2 lg:order-1">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-medical-100 bg-medical-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] eyebrow-accent">
                <span className="h-1.5 w-1.5 rounded-full eyebrow-dot" />
                {s.eyebrow}
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-5 institutional-heading-soft text-slate-900 leading-tight text-balance"
                style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)' }}>
                {s.title}
              </h2>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-6 text-slate-600 leading-relaxed">{s.paragraph1}</p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 text-slate-600 leading-relaxed">{s.paragraph2}</p>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="mt-4 text-slate-600 leading-relaxed">{s.paragraph3}</p>
            </Reveal>

            <Reveal delay={0.28}>
              <ul className="mt-8 space-y-3">
                {s.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-medical-600 shrink-0 mt-0.5" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Image column */}
          <div className="order-1 lg:order-2">
            <Reveal delay={0.1} y={24}>
              <div className="relative">
                {/* Main image */}
                <motion.div
                  className="relative overflow-hidden rounded-3xl aspect-[4/5] shadow-2xl shadow-slate-900/15"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={amcRoom}
                    alt="AMC Hospitals patient room"
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
                </motion.div>

                {/* Floating badge — years */}
                <motion.div
                  className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl border border-slate-100 px-6 py-5"
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="font-display font-bold text-4xl text-medical-700">20+</div>
                  <div className="text-xs text-slate-500 mt-0.5 font-medium">Years of excellence</div>
                </motion.div>

                {/* Floating badge — accreditation */}
                <motion.div
                  className="absolute -top-5 -right-5 bg-medical-700 rounded-2xl shadow-xl px-5 py-4 text-white"
                  initial={{ opacity: 0, y: -16, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="text-xs font-semibold uppercase tracking-wider text-medical-200">Accredited</div>
                  <div className="text-sm font-bold mt-0.5">International Standard</div>
                </motion.div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
