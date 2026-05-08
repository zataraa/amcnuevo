import { motion } from 'framer-motion';
import {
  Link2,
  ScanLine,
  Users,
  ShieldCheck,
  RefreshCw,
  Zap,
} from 'lucide-react';
import Reveal from '../../components/Reveal';
import SectionHeader from '../../components/SectionHeader';
import { useLanguage } from '../../context/LanguageContext';

const ICONS = [Link2, ScanLine, Users, ShieldCheck, RefreshCw, Zap];

export default function DepartmentsIntegrated() {
  const { t } = useLanguage();
  const ig = t.departmentsPage.integrated;

  return (
    <section className="section-y bg-slate-950 overflow-hidden relative">
      {/* Background texture */}
      <div className="absolute inset-0 grid-pattern opacity-[0.06] pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(14,116,144,0.1) 0%, transparent 70%)',
        }}
      />

      <div className="relative container-px mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-medical-600/40 bg-medical-950/60 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-medical-300">
              <span className="h-1.5 w-1.5 rounded-full bg-medical-400" />
              {ig.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-semibold text-white text-balance">
              {ig.title}
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-base md:text-lg text-slate-400 text-balance leading-relaxed">
              {ig.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Pillars grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ig.pillars.map((pillar, i) => {
            const Icon = ICONS[i] ?? ShieldCheck;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 28, filter: 'blur(5px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                  delay: Math.min(i * 0.07, 0.35),
                }}
                className="group rounded-2xl border border-white/8 bg-white/5 hover:bg-white/10 hover:border-medical-500/30 backdrop-blur p-7 transition-all duration-400"
              >
                <div className="grid place-items-center h-11 w-11 rounded-xl bg-medical-700/20 text-medical-400 group-hover:bg-medical-700/30 group-hover:text-medical-300 transition-colors mb-5">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-white text-base mb-2.5">{pillar.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{pillar.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
