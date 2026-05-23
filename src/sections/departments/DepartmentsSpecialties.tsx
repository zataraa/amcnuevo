import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Activity,
  Brain,
  Bone,
  ChevronDown,
  FlaskConical,
  HeartPulse,
  Ribbon,
  Scissors,
  ShieldCheck,
  Siren,
  Stethoscope,
  Users,
  Wind,
  ScanLine,
  type LucideIcon,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from '../../router';
import { medicalSpecialties } from '../../data/departments';
import { medicalSpecialtiesEs } from '../../data/departments.es';
import { useLanguage } from '../../context/LanguageContext';

const ICONS: Record<string, LucideIcon> = {
  Stethoscope,
  Scissors,
  Brain,
  Ribbon,
  Wind,
  HeartPulse,
  ScanLine,
  ShieldCheck,
  Activity,
  Users: Users,
  Bone,
  FlaskConical,
  Siren,
};

export default function DepartmentsSpecialties() {
  const { t, lang } = useLanguage();
  const s = t.departmentsPage.specialties;
  const [openId, setOpenId] = useState<string | null>(null);

  const rows = useMemo(() => (lang === 'es' ? medicalSpecialtiesEs : medicalSpecialties), [lang]);

  return (
    <section id="departments-specialties" className="py-14 md:py-16 lg:py-20 bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-[1280px]">
        <div className="max-w-3xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-medical-100 bg-medical-50 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] eyebrow-accent"
          >
            <span className="h-1.5 w-1.5 rounded-full eyebrow-dot" />
            {s.eyebrow}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 institutional-heading text-slate-900 text-balance leading-[0.98]"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            {s.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 mx-auto max-w-2xl text-base md:text-lg text-[#504b4c]/78 leading-relaxed text-balance"
          >
            {s.subtitle}
          </motion.p>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-4 md:gap-5">
          {rows.map((specialty, index) => {
            const open = openId === specialty.id;
            const Icon = ICONS[specialty.iconName] ?? Stethoscope;

            return (
              <motion.article
                key={specialty.id}
                initial={{ opacity: 0, y: 28, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.9,
                  delay: Math.min(index * 0.045, 0.45),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className={`group rounded-3xl border transition-all duration-500 overflow-hidden ${
                  open
                    ? 'border-medical-200 bg-slate-50/80 shadow-[0_24px_60px_rgba(15,23,42,0.08)]'
                    : 'border-slate-200/80 bg-white hover:border-medical-200 hover:bg-slate-50/50 hover:shadow-[0_18px_45px_rgba(15,23,42,0.06)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : specialty.id)}
                  className="w-full cursor-pointer text-left px-5 py-5 sm:px-6 sm:py-6 transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-medical-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  aria-expanded={open}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`grid h-11 w-11 sm:h-12 sm:w-12 place-items-center rounded-2xl border transition-all duration-500 ${
                        open
                          ? 'border-medical-200 bg-medical-50 text-medical-700'
                          : 'border-slate-200 bg-white text-medical-700 group-hover:border-medical-200 group-hover:bg-medical-50'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-[1.25rem] sm:text-[1.45rem] font-semibold text-slate-900 transition-colors duration-500 group-hover:text-medical-950">
                            {specialty.name}
                          </h3>
                          <p className="mt-1 text-sm sm:text-[15px] text-slate-500 leading-relaxed max-w-[54ch]">
                            {specialty.shortDescription}
                          </p>
                        </div>

                        <span
                          className={`grid h-11 w-11 flex-none place-items-center rounded-full border transition-all duration-500 ${
                            open
                              ? 'border-medical-500 bg-medical-50 text-medical-700 shadow-[0_10px_24px_rgba(117,63,84,0.14)]'
                              : 'border-slate-300 bg-white text-slate-600 group-hover:border-medical-400 group-hover:bg-medical-50 group-hover:text-medical-700'
                          }`}
                        >
                          <motion.span
                            animate={{ rotate: open ? 180 : 0 }}
                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </motion.span>
                        </span>
                      </div>
                    </div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="panel"
                      initial={{ opacity: 0, height: 0, y: -8 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -8 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                        <div className="rounded-[1.5rem] border border-slate-200/80 bg-white px-5 py-5 sm:px-6 sm:py-6">
                          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                            <div>
                              <h4 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                                {s.overview}
                              </h4>
                              <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-slate-600 max-w-[58ch]">
                                {specialty.overview}
                              </p>

                              <h4 className="mt-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                                {s.commonCareAreas}
                              </h4>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {specialty.commonCareAreas.map((area) => (
                                  <span
                                    key={area}
                                    className="inline-flex items-center rounded-full bg-medical-50 border border-medical-100 px-3 py-1 text-sm text-medical-700"
                                  >
                                    {area}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-6">
                              <div>
                                <h4 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                                  {s.whenPatientsMayNeed}
                                </h4>
                                <ul className="mt-3 grid gap-2">
                                  {specialty.whenPatientsMayNeed.map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                                      <span className="mt-1.5 h-2 w-2 rounded-full bg-medical-500 shrink-0" />
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div>
                                <h4 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                                  {s.relatedServices}
                                </h4>
                                <div className="mt-3 flex flex-wrap gap-2">
                                  {specialty.relatedServices.map((item) => (
                                    <span
                                      key={item}
                                      className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700"
                                    >
                                      {item}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 rounded-full bg-medical-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-medical-900/20 hover:bg-medical-800 transition-colors"
                              >
                                {s.requestAppointment}
                                <ArrowRight className="h-4 w-4" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
