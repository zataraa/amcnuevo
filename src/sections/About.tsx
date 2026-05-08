import { Check } from 'lucide-react';
import Reveal from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';
import amcExterior from '../assets/amc/amc-exterior.jpg';

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="section-y bg-white">
      <div className="container-px mx-auto max-w-7xl grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-100 shadow-xl">
            <img
              src={amcExterior}
              alt="AMC Hospitals exterior in Cabo San Lucas"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/90 backdrop-blur p-5 shadow-lg">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-display font-bold text-medical-700">20+</span>
                <span className="text-sm text-slate-600">years of excellence</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-medical-100 bg-medical-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-medical-700">
              {t.about.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 text-balance">
              {t.about.title}
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 text-slate-600 md:text-lg">{t.about.paragraph1}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-slate-600 md:text-lg">{t.about.paragraph2}</p>
          </Reveal>
          <ul className="mt-8 space-y-3">
            {t.about.points.map((p, i) => (
              <Reveal key={i} delay={0.25 + i * 0.05}>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 grid place-items-center h-6 w-6 rounded-full bg-medical-600 text-white flex-none">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-slate-700">{p}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
