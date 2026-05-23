import { Phone, Siren } from 'lucide-react';
import Reveal from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';
import amcExterior from '../assets/amc/amc-exterior.jpg';

export default function Emergency() {
  const { t } = useLanguage();
  return (
    <section id="emergency" className="section-y">
      <div className="container-px mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-medical-700 via-medical-800 to-medical-950 text-white p-10 md:p-16 shadow-2xl shadow-medical-900/20">
          <div className="absolute inset-0 opacity-20 mix-blend-overlay">
            <img
              src={amcExterior}
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[rgba(1,174,158,0.18)] blur-3xl" />

          <div className="relative grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] backdrop-blur">
                  <Siren className="h-3.5 w-3.5" />
                  {t.emergency.eyebrow}
                </span>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-semibold text-balance">
                  {t.emergency.title}
                </h2>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-5 text-white/80 md:text-lg max-w-xl">{t.emergency.subtitle}</p>
              </Reveal>
              <Reveal delay={0.2}>
                <a
                  href={`tel:${t.emergency.phone.replace(/\s/g, '')}`}
                  className="mt-8 inline-flex items-center gap-3 rounded-full bg-white text-medical-800 px-6 py-3.5 text-sm font-semibold shadow-xl hover:bg-medical-50 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  {t.emergency.cta} · {t.emergency.phone}
                </a>
              </Reveal>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {t.emergency.stats.map((s, i) => (
                <Reveal key={i} delay={0.15 + i * 0.08}>
                  <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur p-5">
                    <div className="font-display font-semibold text-3xl">{s.value}</div>
                    <div className="mt-1 text-sm text-white/75">{s.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
