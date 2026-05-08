import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, CheckCircle2, Users, X } from 'lucide-react';
import { Link } from '../../router';
import { type ServiceDetail } from '../../data/services';

type ModalLabels = {
  label: string;
  overview: string;
  includes: string;
  idealFor: string;
  relatedDepartments: string;
  relatedSpecialists: string;
  requestAppointment: string;
  close: string;
};

type Props = {
  service: ServiceDetail;
  onClose: () => void;
  labels: ModalLabels;
};

export default function ServiceModal({ service, onClose, labels }: Props) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[70] bg-slate-950/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.945, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.965, y: 24 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[71] flex items-end sm:items-center justify-center p-0 sm:p-6 pointer-events-none"
      >
        <div
          className="relative bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto pointer-events-auto shadow-2xl"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 grid place-items-center h-9 w-9 rounded-full bg-white/90 border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors shadow-sm"
            aria-label={labels.close}
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative overflow-hidden rounded-t-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-medical-950 px-8 py-10 sm:px-10 sm:py-12">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 70% 50%, rgba(14,116,144,0.6) 0%, transparent 60%)',
              }}
            />
            <span className="relative inline-flex items-center gap-1.5 rounded-full bg-medical-700/70 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-medical-300" />
              {labels.label}
            </span>
            <h2 className="relative font-display font-bold text-white text-2xl sm:text-3xl leading-tight">
              {service.name}
            </h2>
            <p className="relative mt-3 text-slate-300 text-sm leading-relaxed max-w-2xl">
              {service.shortDescription}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 sm:p-8 space-y-8"
          >
            <div>
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {labels.overview}
              </h3>
              <p className="text-sm leading-relaxed text-slate-700">{service.fullDescription}</p>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {labels.includes}
              </h3>
              <ul className="space-y-2.5">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-medical-500 mt-0.5 flex-none" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                <Users className="h-3.5 w-3.5" />
                {labels.idealFor}
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.idealFor.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-xl bg-slate-50 border border-slate-200 px-3 py-1.5 text-sm text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-5">
                <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                  <Building2 className="h-3.5 w-3.5" />
                  {labels.relatedDepartments}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.relatedDepartments.map((department) => (
                    <span
                      key={department}
                      className="inline-flex items-center rounded-full bg-white border border-slate-200 px-3 py-1 text-sm font-medium text-slate-700"
                    >
                      {department}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-medical-100 bg-medical-50/80 p-5">
                <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-medical-700/70 mb-4">
                  <Users className="h-3.5 w-3.5" />
                  {labels.relatedSpecialists}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.relatedSpecialists.map((specialist) => (
                    <span
                      key={specialist}
                      className="inline-flex items-center rounded-full bg-white border border-medical-100 px-3 py-1 text-sm font-medium text-medical-700"
                    >
                      {specialist}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-medical-700 px-6 py-4 text-sm font-semibold text-white hover:bg-medical-800 transition-all duration-500 shadow-lg shadow-medical-900/20 hover:-translate-y-0.5 hover:scale-[1.015]"
              >
                {labels.requestAppointment}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
