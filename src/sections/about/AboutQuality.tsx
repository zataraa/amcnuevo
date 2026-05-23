import { motion } from 'framer-motion';
import { ShieldCheck, Leaf, Microscope, User as User2, TrendingUp, MessageCircle } from 'lucide-react';
import Reveal from '../../components/Reveal';
import SectionHeader from '../../components/SectionHeader';
import { useLanguage } from '../../context/LanguageContext';
import amcAerial from '../../assets/amc/about/about-quality-aerial.jpg';

const pillarIcons = [ShieldCheck, Leaf, Microscope, User2, TrendingUp, MessageCircle];

export default function AboutQuality() {
  const { t } = useLanguage();
  const q = t.aboutPage.quality;

  return (
    <section className="section-y bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        {/* Two-col intro: text left, image right */}
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center mb-20">
          <div>
            <SectionHeader
              eyebrow={q.eyebrow}
              title={q.title}
              subtitle={q.subtitle}
              align="left"
            />
          </div>
          <Reveal delay={0.1} y={20}>
            <div className="relative overflow-hidden rounded-3xl aspect-video shadow-2xl shadow-slate-900/10">
              <img
                src={amcAerial}
                alt="AMC Hospitals campus aerial view"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-medical-900/40 to-transparent" />

              {/* Overlay stat */}
              <motion.div
                className="absolute bottom-6 left-6 bg-white/95 backdrop-blur rounded-2xl px-5 py-4 shadow-xl"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="font-display font-bold text-3xl text-medical-700">150+</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">Medical professionals</div>
              </motion.div>
            </div>
          </Reveal>
        </div>

        {/* Pillars grid — 3×2 */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {q.pillars.map((p, i) => {
            const Icon = pillarIcons[i] ?? ShieldCheck;
            return (
              <Reveal key={i} delay={i * 0.07}>
                <motion.div
                  className="group flex gap-5 rounded-2xl border border-slate-200/70 bg-slate-50/60 p-7 hover:bg-white hover:shadow-lg hover:border-medical-100 transition-all duration-500"
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="shrink-0 grid place-items-center h-12 w-12 rounded-xl bg-white border border-medical-100 text-medical-600 shadow-sm group-hover:bg-medical-700 group-hover:text-white group-hover:border-medical-700 transition-colors duration-500">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">{p.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{p.description}</p>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
