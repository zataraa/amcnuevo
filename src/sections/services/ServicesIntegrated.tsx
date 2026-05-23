import { motion } from 'framer-motion';
import {
  ClipboardPlus,
  HeartHandshake,
  ScanLine,
  ShieldPlus,
  type LucideIcon,
} from 'lucide-react';
import Reveal from '../../components/Reveal';
import { useLanguage } from '../../context/LanguageContext';

const ICONS: LucideIcon[] = [HeartHandshake, ClipboardPlus, ScanLine, ShieldPlus];

export default function ServicesIntegrated() {
  const { t } = useLanguage();
  const premium = t.servicesPage.premium;

  return (
    <section className="py-16 md:py-20 lg:py-24 overflow-hidden relative bg-gradient-to-br from-[#504b4c] via-[#4a2638] to-[#2a1220]">
      <div className="absolute inset-0 grid-pattern opacity-[0.06] pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(1,174,158,0.1) 0%, transparent 70%)',
        }}
      />

      <div className="relative container-px mx-auto max-w-[1240px]">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-medical-400" />
              {premium.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2
              className="mt-5 font-semibold text-white text-balance leading-[1.02]"
              style={{
                fontFamily: 'Times New Roman, Times, serif',
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              }}
            >
              {premium.title}
            </h2>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mt-5 text-base md:text-lg text-slate-300 text-balance leading-relaxed max-w-2xl mx-auto">
              {premium.subtitle}
            </p>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {premium.cards.map((card, index) => {
            const Icon = ICONS[index] ?? ShieldPlus;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 28, filter: 'blur(5px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 1.02,
                  ease: [0.22, 1, 0.36, 1],
                  delay: Math.min(index * 0.12, 0.52),
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group rounded-[1.7rem] border border-slate-100/80 bg-white p-6 sm:p-7 transition-all duration-700 shadow-[0_18px_40px_rgba(8,15,30,0.16)] hover:shadow-[0_28px_62px_rgba(8,15,30,0.22)]"
              >
                <div className="grid place-items-center h-11 w-11 rounded-xl border mb-6 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-110 bg-[rgba(1,174,158,0.08)] text-[#01ae9e] border-[rgba(1,174,158,0.16)]">
                  <Icon className="h-5 w-5 stroke-[1.6]" />
                </div>
                <h3 className="font-semibold text-slate-900 text-[1.15rem] leading-snug mb-3 transition-transform duration-500 group-hover:-translate-y-0.5">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed transition-transform duration-500 group-hover:-translate-y-0.5">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
