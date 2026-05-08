import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import Reveal from '../../components/Reveal';
import { useLanguage } from '../../context/LanguageContext';
import { Link } from '../../router';
import amcRoom from '../../assets/amc/amc-room.jpg';

export default function DoctorsHelp() {
  const { t } = useLanguage();
  const h = t.doctorsPage.help;

  return (
    <section className="section-y bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: image collage */}
          <Reveal delay={0.05} y={24}>
            <div className="relative rounded-3xl overflow-hidden" style={{ aspectRatio: '4/3' }}>
              <img
                src={amcRoom}
                alt="Care coordination team"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-medical-950/40 to-transparent" />

              {/* Floating card */}
              <motion.div
                className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 backdrop-blur p-5 shadow-xl"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-4">
                  <div className="grid place-items-center h-12 w-12 rounded-xl bg-medical-50 text-medical-600 flex-none">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Care Coordination</div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5">Available Monday – Sunday, 24 hours</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Reveal>

          {/* Right: text content */}
          <div className="lg:pl-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-medical-100 bg-medical-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-medical-700 mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-medical-500" />
                {h.eyebrow}
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h2
                className="font-display font-bold text-slate-900 leading-tight text-balance"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}
              >
                {h.title}
              </h2>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-5 text-slate-600 leading-relaxed text-base md:text-lg">{h.subtitle}</p>
            </Reveal>

            <Reveal delay={0.25}>
              <ul className="mt-7 space-y-3.5">
                {[
                  'Personalized specialist matching based on your needs',
                  'Bilingual support in English and Spanish',
                  'Same-day appointment scheduling available',
                  'Coordination across multiple departments if needed',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="mt-1 h-5 w-5 rounded-full bg-medical-50 border border-medical-200 flex-none grid place-items-center">
                      <span className="h-2 w-2 rounded-full bg-medical-500" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-10 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-medical-700 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-medical-900/20 hover:bg-medical-800 transition-colors"
                >
                  {h.primary}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-7 py-3.5 text-sm font-semibold text-slate-700 hover:border-medical-300 hover:text-medical-700 transition-colors"
                >
                  {h.secondary}
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
