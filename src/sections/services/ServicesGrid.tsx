import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { featuredServices, type ServiceDetail } from '../../data/services';

type Props = {
  onSelectService: (service: ServiceDetail) => void;
};

export default function ServicesGrid({ onSelectService }: Props) {
  const { t } = useLanguage();
  const grid = t.servicesPage.grid;

  return (
    <section id="services-grid" className="section-y bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-[1240px]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-medical-100 bg-medical-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-medical-700"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-medical-500" />
            {grid.eyebrow}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display font-bold text-slate-900 text-balance leading-[0.98]"
            style={{ fontSize: 'clamp(2.4rem, 6vw, 4.85rem)' }}
          >
            {grid.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.05, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-3xl mx-auto text-base md:text-lg text-slate-500 leading-relaxed text-balance"
          >
            {grid.subtitle}
          </motion.p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 xl:grid-cols-3 gap-7 xl:gap-8">
          {featuredServices.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onSelectService={onSelectService}
              learnMoreLabel={grid.learnMore}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
  onSelectService,
  learnMoreLabel,
}: {
  service: ServiceDetail;
  index: number;
  onSelectService: (service: ServiceDetail) => void;
  learnMoreLabel: string;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 52, scale: 0.965, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 1.05,
        ease: [0.22, 1, 0.36, 1],
        delay: Math.min(index * 0.12, 0.6),
      }}
      whileHover={{ y: -10, scale: 1.015 }}
      onClick={() => onSelectService(service)}
      className="group text-left relative rounded-[1.9rem] bg-white border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-[0_32px_75px_rgba(15,23,42,0.11)] hover:border-slate-300 transition-all duration-900 flex flex-col"
    >
      <div className="p-5 sm:p-6">
        <div className="relative overflow-hidden rounded-[1.5rem] aspect-[1.12/0.88] bg-slate-100">
          <img
            src={service.image}
            alt={service.name}
            className="h-full w-full object-cover transition-transform duration-1200 group-hover:scale-[1.065]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/12 via-transparent to-transparent" />
        </div>

        <div className="pt-8 pb-5 px-1">
          <h3 className="font-display text-[1.95rem] leading-none font-semibold tracking-tight text-slate-900 transition-transform duration-500 group-hover:-translate-y-0.5">
            {service.name}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-slate-500 max-w-[36ch] transition-transform duration-500 group-hover:-translate-y-0.5">
            {service.shortDescription}
          </p>

          <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-medical-700">
            {learnMoreLabel}
            <span className="grid place-items-center h-8 w-8 rounded-full border border-slate-200 text-slate-700 transition-all duration-700 group-hover:border-medical-300 group-hover:text-medical-700 group-hover:bg-medical-50 group-hover:scale-110">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}
