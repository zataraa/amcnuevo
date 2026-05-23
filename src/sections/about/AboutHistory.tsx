import { motion } from 'framer-motion';
import Reveal from '../../components/Reveal';
import SectionHeader from '../../components/SectionHeader';
import { useLanguage } from '../../context/LanguageContext';
import amcExterior from '../../assets/amc/about/about-history-hospital-night.jpg';

export default function AboutHistory() {
  const { t } = useLanguage();
  const h = t.aboutPage.history;

  return (
    <section className="section-y bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-start">
          <div>
            <SectionHeader eyebrow={h.eyebrow} title={h.title} subtitle={h.subtitle} align="left" />
            <div className="mt-10 space-y-4">
              {h.items.map((it, i) => (
                <Reveal key={it.year} delay={0.05 + i * 0.06}>
                  <motion.div
                    className="rounded-2xl border border-slate-200/70 bg-white p-6 hover:shadow-lg hover:border-medical-100 transition-all duration-500"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-none">
                        <div className="font-display font-bold text-2xl text-medical-700 leading-none">{it.year}</div>
                      </div>
                      <p className="text-sm md:text-base text-slate-600 leading-relaxed">{it.text}</p>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.08} y={24}>
            <div className="relative overflow-hidden rounded-3xl border border-slate-100 shadow-2xl shadow-slate-900/10 aspect-[4/5] lg:sticky lg:top-28">
              <img
                src={amcExterior}
                alt="AMC Hospital building in Los Cabos"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: '50% 50%' }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/90 backdrop-blur p-5 shadow-lg border border-white/40">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  AMC Hospital
                </div>
                <div className="mt-2 text-sm text-slate-700 leading-relaxed">
                  Since 2005, our focus has remained the same: clear, compassionate care for visitors and the local community.
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
