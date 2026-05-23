import { motion } from 'framer-motion';
import { ScanLine, Scissors, FlaskConical, ShieldAlert, BedDouble, MapPinned } from 'lucide-react';
import Reveal from '../../components/Reveal';
import SectionHeader from '../../components/SectionHeader';
import { useLanguage } from '../../context/LanguageContext';
import aboutFacilitiesImaging from '../../assets/amc/about/about-facilities-01-imaging.jpg';
import aboutFacilitiesSurgery from '../../assets/amc/about/about-facilities-02-surgery.jpg';
import aboutFacilitiesLaboratory from '../../assets/amc/about/about-facilities-03-laboratory.jpg';
import aboutFacilitiesEmergency from '../../assets/amc/about/about-facilities-04-emergency.jpg';
import aboutFacilitiesRecoveryRoom from '../../assets/amc/about/about-facilities-05-recovery-room.jpg';
import aboutFacilitiesWalkInClinic from '../../assets/amc/about/about-facilities-06-walkin-clinic.jpg';

const facilityIcons = [ScanLine, Scissors, FlaskConical, ShieldAlert, BedDouble, MapPinned];
const facilityImages = [
  aboutFacilitiesImaging,
  aboutFacilitiesSurgery,
  aboutFacilitiesLaboratory,
  aboutFacilitiesEmergency,
  aboutFacilitiesRecoveryRoom,
  aboutFacilitiesWalkInClinic,
];

export default function AboutFacilities() {
  const { t } = useLanguage();
  const f = t.aboutPage.facilities;

  return (
    <section className="section-y bg-slate-50/80 overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />

        {/* Editorial grid: balanced 2 rows on desktop */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {f.items.map((item, i) => {
            const Icon = facilityIcons[i] ?? ScanLine;
            const img = facilityImages[i] ?? amcExterior;
            return (
              <Reveal key={item.title} delay={0.05 + i * 0.07}>
                <motion.div
                  className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/70 h-full flex flex-col hover:shadow-xl hover:border-medical-200 transition-all duration-500"
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="relative overflow-hidden aspect-[16/10]">
                    <img
                      src={img}
                      alt={item.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/10 to-transparent" />
                    <div className="absolute top-4 left-4 grid place-items-center h-10 w-10 rounded-2xl bg-white/90 backdrop-blur-sm text-medical-700 shadow-sm border border-white/40">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="p-6 flex-1">
                    <h3 className="font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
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
