import { motion } from 'framer-motion';
import { Target, Eye, Gem, Star, MessageSquare, Lightbulb, Globe as Globe2 } from 'lucide-react';
import Reveal from '../../components/Reveal';
import SectionHeader from '../../components/SectionHeader';
import { useLanguage } from '../../context/LanguageContext';

const valueIcons = [Star, MessageSquare, Lightbulb, Globe2];

export default function AboutMission() {
  const { t } = useLanguage();
  const m = t.aboutPage.mission;

  return (
    <section className="section-y bg-slate-50/80 overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader eyebrow={m.eyebrow} title={m.title} />

        {/* Mission + Vision — 2 col */}
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {/* Mission */}
          <Reveal delay={0.05}>
            <motion.div
              className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 md:p-10 h-full"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* bg orb */}
              <div
                className="absolute -top-16 -right-16 h-64 w-64 rounded-full opacity-25 pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(110,53,80,0.8) 0%, transparent 70%)' }}
              />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2.5 rounded-full bg-medical-700/20 border border-medical-700/30 px-4 py-2 mb-6">
                  <Target className="h-4 w-4 text-medical-400" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-medical-300">{m.mission.label}</span>
                </div>
                <p className="text-lg md:text-xl text-white/90 leading-relaxed font-light">
                  {m.mission.text}
                </p>
              </div>
            </motion.div>
          </Reveal>

          {/* Vision */}
          <Reveal delay={0.1}>
            <motion.div
              className="relative overflow-hidden rounded-3xl bg-medical-700 p-8 md:p-10 h-full"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full opacity-25 pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)' }}
              />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2.5 rounded-full bg-white/15 border border-white/20 px-4 py-2 mb-6">
                  <Eye className="h-4 w-4 text-white" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">{m.vision.label}</span>
                </div>
                <p className="text-lg md:text-xl text-white/90 leading-relaxed font-light">
                  {m.vision.text}
                </p>
              </div>
            </motion.div>
          </Reveal>
        </div>

        {/* Values */}
        <div className="mt-12">
          <Reveal delay={0.05}>
            <div className="text-center">
              <div className="mx-auto mb-4 grid place-items-center h-12 w-12 rounded-2xl bg-medical-50 text-medical-700 border border-medical-100">
              <Gem className="h-6 w-6" />
            </div>
              <h3
                className="institutional-heading-soft text-slate-900 font-normal tracking-tight text-balance"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
              >
                {m.values.label}
              </h3>
            </div>
          </Reveal>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {m.values.items.map((v, i) => {
              const Icon = valueIcons[i] ?? Star;
              return (
                <Reveal key={i} delay={0.1 + i * 0.07}>
                  <motion.div
                    className="rounded-2xl bg-white border border-slate-200/70 p-7 hover:shadow-xl hover:border-medical-200 transition-all duration-500 h-full"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="grid place-items-center h-11 w-11 rounded-xl bg-medical-50 text-medical-600 mb-5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">{v.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{v.description}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
