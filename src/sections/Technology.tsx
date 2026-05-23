import { ScanLine, Scissors, BedDouble, FlaskConical } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';
import amcExterior from '../assets/amc/amc-exterior.jpg';
import amcRoom from '../assets/amc/amc-room.jpg';
import fachadacsl from '../assets/amc/fachadacsl.webp';
import fachadasjd from '../assets/amc/fachadasjd.webp';

const icons = [ScanLine, Scissors, BedDouble, FlaskConical];
const images = [amcExterior, amcRoom, fachadacsl, fachadasjd];
const imagePositions = ['center center', 'center center', 'center 62%', 'center 56%'];

export default function Technology() {
  const { t } = useLanguage();
  return (
    <section id="technology" className="section-y bg-slate-50/70">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={t.technology.eyebrow}
          title={t.technology.title}
          subtitle={t.technology.subtitle}
        />
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.technology.features.map((f, i) => {
            const Icon = icons[i] ?? ScanLine;
            return (
              <Reveal key={i} delay={i * 0.08}>
                <div className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/70 shadow-sm hover:shadow-xl transition-all h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={images[i]}
                      alt={f.title}
                      style={{ objectPosition: imagePositions[i] ?? 'center center' }}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                    <div className="absolute top-4 left-4 grid place-items-center h-10 w-10 rounded-xl bg-white/90 backdrop-blur text-medical-700">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-slate-900">{f.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600">{f.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
