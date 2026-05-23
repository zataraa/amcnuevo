import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import Reveal from '../../components/Reveal';
import { useLanguage } from '../../context/LanguageContext';
import amcRoom from '../../assets/amc/amc-room.jpg';

export default function FacilitiesOverview() {
  const { t } = useLanguage();
  const o = t.facilitiesPage.overview;

  return (
    <section className="py-14 md:py-18 lg:py-20 bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-center">
        <Reveal>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-medical-100 bg-medical-50 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] eyebrow-accent">
              <span className="h-1.5 w-1.5 rounded-full eyebrow-dot" />
              {o.eyebrow}
            </span>
            <h2 className="mt-6 institutional-heading text-3xl md:text-5xl leading-tight text-slate-900 text-balance">
              {o.title}
            </h2>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-[#504b4c]/82">{o.text}</p>
            <p className="mt-4 text-base leading-relaxed text-[#504b4c]/72">{o.supportingText}</p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm">
              <ShieldCheck className="h-5 w-5 text-medical-700" />
              {o.badge}
              <ArrowRight className="h-4 w-4 text-medical-600" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <motion.div
            className="relative overflow-hidden rounded-3xl border border-slate-200/80 shadow-2xl shadow-slate-900/10"
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={amcRoom}
              alt="AMC Hospitals patient room"
              className="h-[360px] md:h-[480px] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
