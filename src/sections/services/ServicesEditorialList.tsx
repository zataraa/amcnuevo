import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Building2, CheckCircle2, ChevronDown, Users } from 'lucide-react';
import { useState } from 'react';
import { Link } from '../../router';
import { serviceRows } from '../../data/services';
import { serviceRowsEs } from '../../data/services.es';
import { useLanguage } from '../../context/LanguageContext';

export default function ServicesEditorialList() {
  const { t, lang } = useLanguage();
  const editorial = t.servicesPage.editorial;
  const rows = lang === 'es' ? serviceRowsEs : serviceRows;
  const [openId, setOpenId] = useState<string | null>(serviceRows[0]?.id ?? null);

  return (
    <section className="py-14 md:py-18 lg:py-20 bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-[1240px]">
        <div className="max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-medical-100 bg-medical-50 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] eyebrow-accent"
          >
            <span className="h-1.5 w-1.5 rounded-full eyebrow-dot" />
            {editorial.eyebrow}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 institutional-heading text-slate-900 leading-[0.98] text-balance"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            {editorial.title}
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.96 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 h-px bg-slate-200"
        />

        <div className="mt-3">
          {rows.map((row, index) => {
            const open = openId === row.id;

            return (
              <motion.div
                key={row.id}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.95,
                delay: Math.min(index * 0.11, 0.55),
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -2 }}
                className={`group border-b border-slate-200/90 rounded-[1.1rem] transition-colors duration-500 ${
                  open ? 'bg-slate-50/70' : 'hover:bg-slate-50/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : row.id)}
                  className="w-full cursor-pointer text-left py-8 md:py-10 px-3 sm:px-5 transition-all duration-500 rounded-[1.1rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-medical-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  aria-expanded={open}
                >
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-[96px_minmax(0,1.25fr)_minmax(0,1fr)_72px] md:items-start">
                    <div className="font-display text-[2rem] md:text-[2.2rem] font-semibold text-medical-700 transition-all duration-500 group-hover:translate-x-0.5">
                      {row.number}
                    </div>

                    <div>
                      <h3 className="text-[1.6rem] md:text-[1.9rem] font-semibold tracking-tight text-slate-900 transition-all duration-500 group-hover:translate-x-1 group-hover:text-medical-950">
                        {row.title}
                      </h3>
                    </div>

                    <p className="text-sm md:text-[15px] leading-relaxed text-slate-500 md:pt-1 max-w-[36ch] transition-all duration-500 group-hover:translate-x-0.5">
                      {row.description}
                    </p>

                    <div className="md:justify-self-end">
                      <span
                        className={`grid place-items-center h-14 w-14 rounded-full border transition-all duration-700 ${
                          open
                            ? 'border-medical-500 bg-medical-50 text-medical-700 shadow-[0_10px_30px_rgba(117,63,84,0.14)]'
                            : 'border-slate-300 bg-white text-slate-700 group-hover:border-medical-400 group-hover:bg-medical-50 group-hover:text-medical-700 group-hover:scale-110'
                        }`}
                      >
                        <motion.span
                          animate={{ rotate: open ? 90 : 0, x: open ? 1 : 0 }}
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <ArrowRight className="h-4 w-4" />
                        </motion.span>
                      </span>
                    </div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="panel"
                      initial={{ opacity: 0, height: 0, y: -8, scale: 0.99 }}
                      animate={{ opacity: 1, height: 'auto', y: 0, scale: 1 }}
                      exit={{ opacity: 0, height: 0, y: -8, scale: 0.99 }}
                      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 md:pb-10 px-3 sm:px-5">
                        <div className="rounded-[1.75rem] border border-slate-200/80 bg-slate-50/80 p-5 sm:p-6 md:p-8">
                          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                            <ChevronDown className="h-3.5 w-3.5" />
                            {editorial.expandLabel}
                          </div>

                          <div className="mt-5 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                            <div>
                              <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
                                {editorial.overview}
                              </h4>
                              <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-slate-600 max-w-[60ch]">
                                {row.overview}
                              </p>

                              <h4 className="mt-7 text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
                                {editorial.includes}
                              </h4>
                              <ul className="mt-4 grid gap-2.5">
                                {row.includes.map((item) => (
                                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                                    <CheckCircle2 className="h-4 w-4 text-medical-600 mt-0.5 shrink-0" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-6">
                              <div>
                                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
                                  <Users className="h-3.5 w-3.5" />
                                  {editorial.idealFor}
                                </h4>
                                <div className="mt-4 flex flex-wrap gap-2">
                                  {row.idealFor.map((item) => (
                                    <span
                                      key={item}
                                      className="inline-flex items-center rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-sm text-slate-700"
                                    >
                                      {item}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
                                  <Building2 className="h-3.5 w-3.5" />
                                  {editorial.relatedDepartments}
                                </h4>
                                <div className="mt-4 flex flex-wrap gap-2">
                                  {row.relatedDepartments.map((item) => (
                                    <span
                                      key={item}
                                      className="inline-flex items-center rounded-full bg-white border border-slate-200 px-3 py-1 text-sm font-medium text-slate-700"
                                    >
                                      {item}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
                                  <Users className="h-3.5 w-3.5" />
                                  {editorial.relatedSpecialists}
                                </h4>
                                <div className="mt-4 flex flex-wrap gap-2">
                                  {row.relatedSpecialists.map((item) => (
                                    <span
                                      key={item}
                                      className="inline-flex items-center rounded-full bg-medical-50 border border-medical-100 px-3 py-1 text-sm font-medium text-medical-700"
                                    >
                                      {item}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 rounded-full bg-medical-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-medical-900/20 hover:bg-medical-800 transition-colors"
                              >
                                {editorial.requestAppointment}
                                <ArrowRight className="h-4 w-4" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
