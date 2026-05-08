import { motion } from 'framer-motion';
import { ScanLine, Scissors, FlaskConical, ShieldAlert } from 'lucide-react';
import Reveal from '../../components/Reveal';
import SectionHeader from '../../components/SectionHeader';
import { useLanguage } from '../../context/LanguageContext';
import amcExterior from '../../assets/amc/amc-exterior.jpg';
import amcRoom from '../../assets/amc/amc-room.jpg';
import amcWalkInClinic from '../../assets/amc/amc-walkin-clinic.jpg';
import amcAerial from '../../assets/amc/amc-aerial.jpg';

const facilityIcons = [ScanLine, Scissors, FlaskConical, ShieldAlert];
const facilityImages = [
  amcExterior,
  amcRoom,
  amcWalkInClinic,
  amcAerial,
];

export default function AboutFacilities() {
  const { t } = useLanguage();
  const f = t.aboutPage.facilities;

  return (
    <section className="section-y bg-slate-50/80 overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />

        {/* Split layout: large image left + 2×2 grid right */}
        <div className="mt-14 grid lg:grid-cols-5 gap-5">

          {/* Large hero image — col span 2 */}
          <Reveal delay={0.05} y={20}>
            <div className="lg:col-span-2 relative overflow-hidden rounded-3xl shadow-2xl shadow-slate-900/10 h-full min-h-[420px]">
              <img
                src={amcWalkInClinic}
                alt="AMC walk-in clinic in Cabo San Lucas"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-medical-300 mb-2">State of the Art</div>
                <div className="text-xl font-display font-bold text-white leading-snug">Modern facilities built for clinical excellence</div>
              </div>
            </div>
          </Reveal>

          {/* 2×2 facility cards — col span 3 */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-5">
            {f.items.map((item, i) => {
              const Icon = facilityIcons[i] ?? ScanLine;
              return (
                <Reveal key={i} delay={0.1 + i * 0.08}>
                  <motion.div
                    className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/70 h-full flex flex-col hover:shadow-xl transition-all duration-500"
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden aspect-video">
                      <img
                        src={facilityImages[i]}
                        alt={item.title}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
                      <div className="absolute top-3 left-3 grid place-items-center h-9 w-9 rounded-xl bg-white/90 backdrop-blur-sm text-medical-700 shadow-sm">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                    </div>
                    {/* Text */}
                    <div className="p-5 flex-1">
                      <h3 className="font-semibold text-slate-900 mb-1.5">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
