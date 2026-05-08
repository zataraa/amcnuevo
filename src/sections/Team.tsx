import { GraduationCap, HeartHandshake, Sparkles, Globe as Globe2 } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

const icons = [GraduationCap, HeartHandshake, Sparkles, Globe2];

export default function Team() {
  const { t } = useLanguage();
  return (
    <section className="section-y bg-slate-50/70">
      <div className="container-px mx-auto max-w-7xl grid lg:grid-cols-2 gap-14 items-start">
        <div>
          <SectionHeader
            eyebrow={t.team.eyebrow}
            title={t.team.title}
            subtitle={t.team.subtitle}
            align="left"
          />
          <Reveal delay={0.2}>
            <div className="mt-10 relative overflow-hidden rounded-3xl aspect-[5/4] border border-slate-200/70 shadow-lg">
              <img
                src="https://images.pexels.com/photos/4173324/pexels-photo-4173324.jpeg?auto=compress&cs=tinysrgb&w=1400"
                alt="Medical team"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {t.team.values.map((v, i) => {
            const Icon = icons[i] ?? Sparkles;
            return (
              <Reveal key={i} delay={i * 0.08}>
                <div className="h-full rounded-2xl bg-white border border-slate-200/70 p-7 hover:shadow-xl hover:border-medical-200 transition-all">
                  <div className="grid place-items-center h-12 w-12 rounded-xl bg-medical-50 text-medical-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-semibold text-slate-900">{v.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{v.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
