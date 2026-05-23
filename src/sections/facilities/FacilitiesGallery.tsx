import { motion } from 'framer-motion';
import Reveal from '../../components/Reveal';
import SectionHeader from '../../components/SectionHeader';
import { useLanguage } from '../../context/LanguageContext';
import hospital01 from '../../assets/amc/facilities/hospital/hospital-01-exterior.jpg';
import hospital02 from '../../assets/amc/facilities/hospital/hospital-02-exterior-entrance.jpg';
import hospital03 from '../../assets/amc/facilities/hospital/hospital-03-waiting-area.jpg';
import hospital04 from '../../assets/amc/facilities/hospital/hospital-04-consultation-room.jpg';
import hospital05 from '../../assets/amc/facilities/hospital/hospital-05-consultation-office.jpg';
import hospital06 from '../../assets/amc/facilities/hospital/hospital-06-patient-room.jpg';
import hospital07 from '../../assets/amc/facilities/hospital/hospital-07-patient-suite.jpg';
import hospital08 from '../../assets/amc/facilities/hospital/hospital-08-private-room.jpg';
import hospital09 from '../../assets/amc/facilities/hospital/hospital-09-exam-room.jpg';
import hospital10 from '../../assets/amc/facilities/hospital/hospital-10-surgery-room.jpg';
import hospital11 from '../../assets/amc/facilities/hospital/hospital-11-surgery-equipment.jpg';
import hospital12 from '../../assets/amc/facilities/hospital/hospital-12-ct-room.jpg';
import hospital13 from '../../assets/amc/facilities/hospital/hospital-13-additional-room.jpg';
import sanJose01 from '../../assets/amc/facilities/walkin-san-jose/san-jose-01-facade.jpg';
import sanJose02 from '../../assets/amc/facilities/walkin-san-jose/san-jose-02-reception.jpg';
import sanJose03 from '../../assets/amc/facilities/walkin-san-jose/san-jose-03-reception.jpg';
import sanJose04 from '../../assets/amc/facilities/walkin-san-jose/san-jose-04-consultation-room.jpg';
import sanJose05 from '../../assets/amc/facilities/walkin-san-jose/san-jose-05-consultation-room.jpg';
import sanJose06 from '../../assets/amc/facilities/walkin-san-jose/san-jose-06-trauma-room.jpg';
import sanJose07 from '../../assets/amc/facilities/walkin-san-jose/san-jose-07-patient-room.jpg';
import sanJose08 from '../../assets/amc/facilities/walkin-san-jose/san-jose-08-patient-room.jpg';
import sanJose09 from '../../assets/amc/facilities/walkin-san-jose/san-jose-09-patient-room.jpg';
import sanJose10 from '../../assets/amc/facilities/walkin-san-jose/san-jose-10-patient-room.jpg';
import caboSanLucas01 from '../../assets/amc/facilities/walkin-cabo-san-lucas/cabo-san-lucas-01-reception.jpg';
import caboSanLucas02 from '../../assets/amc/facilities/walkin-cabo-san-lucas/cabo-san-lucas-02-entry-corridor.jpg';
import caboSanLucas03 from '../../assets/amc/facilities/walkin-cabo-san-lucas/cabo-san-lucas-03-consultation-room.jpg';
import caboSanLucas04 from '../../assets/amc/facilities/walkin-cabo-san-lucas/cabo-san-lucas-04-consultation-room.jpg';
import caboSanLucas05 from '../../assets/amc/facilities/walkin-cabo-san-lucas/cabo-san-lucas-05-patient-room.jpg';
import caboSanLucas06 from '../../assets/amc/facilities/walkin-cabo-san-lucas/cabo-san-lucas-06-patient-room.jpg';
import caboSanLucas07 from '../../assets/amc/facilities/walkin-cabo-san-lucas/cabo-san-lucas-07-patient-room.jpg';
import caboSanLucas08 from '../../assets/amc/facilities/walkin-cabo-san-lucas/cabo-san-lucas-08-recovery-room.jpg';
import caboSanLucas09 from '../../assets/amc/facilities/walkin-cabo-san-lucas/cabo-san-lucas-09-additional-room.jpg';

type GalleryImage = {
  src: string;
  alt: string;
  variant?: 'feature' | 'wide' | 'tall';
};

const galleryImages: GalleryImage[][] = [
  [
    { src: hospital01, alt: 'AMC Hospital exterior facade', variant: 'feature' },
    { src: hospital02, alt: 'AMC Hospital admissions entrance', variant: 'wide' },
    { src: hospital03, alt: 'AMC Hospital waiting area', variant: 'wide' },
    { src: hospital04, alt: 'AMC Hospital consultation room', variant: 'wide' },
    { src: hospital05, alt: 'AMC Hospital consultation office', variant: 'wide' },
    { src: hospital06, alt: 'AMC Hospital patient room', variant: 'wide' },
    { src: hospital07, alt: 'AMC Hospital patient suite', variant: 'wide' },
    { src: hospital08, alt: 'AMC Hospital private room', variant: 'tall' },
    { src: hospital09, alt: 'AMC Hospital exam room', variant: 'tall' },
    { src: hospital10, alt: 'AMC Hospital surgery room', variant: 'wide' },
    { src: hospital11, alt: 'AMC Hospital surgical equipment', variant: 'wide' },
    { src: hospital12, alt: 'AMC Hospital tomography room', variant: 'wide' },
    { src: hospital13, alt: 'AMC Hospital additional room', variant: 'wide' },
  ],
  [
    { src: sanJose01, alt: 'Walk-In Clinic San Jose del Cabo facade', variant: 'feature' },
    { src: sanJose02, alt: 'Walk-In Clinic San Jose del Cabo reception', variant: 'wide' },
    { src: sanJose03, alt: 'Walk-In Clinic San Jose del Cabo reception area', variant: 'wide' },
    { src: sanJose04, alt: 'Walk-In Clinic San Jose del Cabo consultation room', variant: 'wide' },
    { src: sanJose05, alt: 'Walk-In Clinic San Jose del Cabo consultation room two', variant: 'wide' },
    { src: sanJose06, alt: 'Walk-In Clinic San Jose del Cabo trauma room', variant: 'wide' },
    { src: sanJose07, alt: 'Walk-In Clinic San Jose del Cabo patient room', variant: 'wide' },
    { src: sanJose08, alt: 'Walk-In Clinic San Jose del Cabo patient room two', variant: 'wide' },
    { src: sanJose09, alt: 'Walk-In Clinic San Jose del Cabo patient room three', variant: 'wide' },
  ],
  [
    { src: caboSanLucas01, alt: 'Walk-In Clinic Cabo San Lucas reception area', variant: 'feature' },
    { src: caboSanLucas02, alt: 'Walk-In Clinic Cabo San Lucas entry corridor', variant: 'wide' },
    { src: caboSanLucas03, alt: 'Walk-In Clinic Cabo San Lucas consultation room', variant: 'wide' },
    { src: caboSanLucas04, alt: 'Walk-In Clinic Cabo San Lucas consultation room two', variant: 'wide' },
    { src: caboSanLucas05, alt: 'Walk-In Clinic Cabo San Lucas patient room', variant: 'wide' },
    { src: caboSanLucas06, alt: 'Walk-In Clinic Cabo San Lucas patient room two', variant: 'wide' },
    { src: caboSanLucas07, alt: 'Walk-In Clinic Cabo San Lucas patient room three', variant: 'wide' },
    { src: caboSanLucas08, alt: 'Walk-In Clinic Cabo San Lucas recovery room', variant: 'wide' },
    { src: caboSanLucas09, alt: 'Walk-In Clinic Cabo San Lucas additional room', variant: 'wide' },

  ],
];

function getImageClass(variant: GalleryImage['variant']) {
  if (variant === 'feature') {
    return 'md:col-span-4 md:row-span-2';
  }

  if (variant === 'tall') {
    return 'md:col-span-2 md:row-span-2';
  }

  return 'md:col-span-2';
}

function getAspectClass(variant: GalleryImage['variant']) {
  if (variant === 'feature') {
    return 'aspect-[4/3] md:aspect-auto md:h-full';
  }

  if (variant === 'tall') {
    return 'aspect-[2/3] md:h-full';
  }

  return 'aspect-[4/3]';
}

export default function FacilitiesGallery() {
  const { t } = useLanguage();
  const g = t.facilitiesPage.gallery;

  return (
    <section className="section-y bg-slate-50/80 overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader eyebrow={g.eyebrow} title={g.title} subtitle={g.subtitle} />

        <div className="mt-12 space-y-14">
          {g.groups.map((group, groupIndex) => {
            const images = galleryImages[groupIndex] ?? galleryImages[0];
            const isCenteredGallery = groupIndex < 3;

            return (
              <Reveal key={group.title} delay={groupIndex * 0.08}>
                <article className="rounded-3xl border border-slate-200/70 bg-white p-5 md:p-7 shadow-sm">
                  {isCenteredGallery ? (
                    <div className="space-y-8">
                      <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(1,174,158,0.24)] bg-[rgba(1,174,158,0.08)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#504b4c]">
                          <span className="h-1.5 w-1.5 rounded-full bg-amc-teal" />
                          {g.eyebrow}
                        </span>
                        <h3 className="mt-5 institutional-heading text-2xl md:text-3xl text-slate-900">
                          {group.title}
                        </h3>
                        <p className="mt-4 text-sm md:text-base leading-relaxed text-[#504b4c]/80">
                          {group.text}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-6 auto-rows-[minmax(180px,auto)] gap-4">
                        {images.map((image, imageIndex) => (
                          <motion.figure
                            key={`${group.title}-${image.alt}`}
                            className={`group/image relative overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-50 shadow-sm ${getImageClass(image.variant)}`}
                            whileHover={{ y: -3 }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <div className={`${getAspectClass(image.variant)} overflow-hidden`}>
                              <img
                                src={image.src}
                                alt={image.alt}
                                className="h-full w-full object-cover transition-transform duration-700 group-hover/image:scale-[1.035]"
                                loading={groupIndex === 0 && imageIndex === 0 ? 'eager' : 'lazy'}
                              />
                            </div>
                          </motion.figure>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.6fr] lg:items-start">
                      <div className="lg:sticky lg:top-24">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(1,174,158,0.24)] bg-[rgba(1,174,158,0.08)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#504b4c]">
                          <span className="h-1.5 w-1.5 rounded-full bg-amc-teal" />
                          {g.eyebrow}
                        </span>
                        <h3 className="mt-5 institutional-heading text-2xl md:text-3xl text-slate-900">
                          {group.title}
                        </h3>
                        <p className="mt-4 text-sm md:text-base leading-relaxed text-[#504b4c]/80">
                          {group.text}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-6 auto-rows-[minmax(180px,auto)] gap-4">
                        {images.map((image, imageIndex) => (
                          <motion.figure
                            key={`${group.title}-${image.alt}`}
                            className={`group/image relative overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-50 shadow-sm ${getImageClass(image.variant)}`}
                            whileHover={{ y: -3 }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <div className={`${getAspectClass(image.variant)} overflow-hidden`}>
                              <img
                                src={image.src}
                                alt={image.alt}
                                className="h-full w-full object-cover transition-transform duration-700 group-hover/image:scale-[1.035]"
                                loading={groupIndex === 0 && imageIndex === 0 ? 'eager' : 'lazy'}
                              />
                            </div>
                          </motion.figure>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
