import {
  BadgeCheck,
  HeartHandshake,
  Languages,
  MapPinned,
  Network,
  Building2,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';
import commitmentRoom from '../assets/amc/home-commitment-room.webp';

const icons = [BadgeCheck, HeartHandshake, Languages, MapPinned, Network, Building2];

export default function Team() {
  const { t } = useLanguage();
  return (
    <section className="section-y bg-slate-50/70">
      <div className="container-px mx-auto max-w-7xl grid lg:grid-cols-[0.98fr_1.02fr] gap-12 lg:gap-14 items-start">
        <div>
          <SectionHeader
            eyebrow={t.team.eyebrow}
            title={t.team.title}
            subtitle={t.team.subtitle}
            align="left"
          />
          <Reveal delay={0.2}>
            <div className="mt-8 relative overflow-hidden rounded-3xl aspect-[5/4] border border-slate-200/70 shadow-lg">
              <img
                src={commitmentRoom}
                alt="AMC Hospitals recovery room in Los Cabos"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: 'center center' }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/18 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>

        <div className="grid auto-rows-fr sm:grid-cols-2 gap-5">
          {t.team.values.map((v, i) => {
            const Icon = icons[i] ?? BadgeCheck;
            return (
              <Reveal key={i} delay={i * 0.08}>
                <div className="h-full rounded-2xl bg-white border border-slate-200/70 p-6 hover:shadow-xl hover:border-medical-200 transition-all">
                  <div className="grid place-items-center h-12 w-12 rounded-xl bg-medical-50 text-medical-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-semibold text-slate-900">{v.title}</h3>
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
