import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  CheckCircle2,
  Stethoscope,
  FlaskConical,
  Users,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import { type Department } from '../../data/departments';
import { Link } from '../../router';

type ModalLabels = {
  whatWeProvide: string;
  commonReasons: string;
  relatedServices: string;
  relatedSpecialties: string;
  requestAppointment: string;
  findDoctors: string;
  close: string;
};

type Props = {
  department: Department;
  onClose: () => void;
  labels: ModalLabels;
};

export default function DepartmentModal({ department: dept, onClose, labels }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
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
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[70] bg-slate-950/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[71] flex items-end sm:items-center justify-center p-0 sm:p-6 pointer-events-none"
      >
        <div
          className="relative bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto pointer-events-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 grid place-items-center h-9 w-9 rounded-full bg-white/90 border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors shadow-sm"
            aria-label={labels.close}
          >
            <X className="h-4 w-4" />
          </button>

          {/* Header strip */}
          <div className="relative overflow-hidden rounded-t-3xl sm:rounded-t-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-medical-950 px-8 py-10">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 70% 50%, rgba(14,116,144,0.6) 0%, transparent 60%)',
              }}
            />
            <span className="relative inline-flex items-center gap-1.5 rounded-full bg-medical-700/70 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-medical-300" />
              Medical Department
            </span>
            <h2 className="relative font-display font-bold text-white text-2xl sm:text-3xl leading-tight">
              {dept.name}
            </h2>
            <p className="relative mt-3 text-slate-300 text-sm leading-relaxed max-w-lg">
              {dept.fullDescription}
            </p>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 space-y-8">
            {/* What this department provides */}
            <div>
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                <Stethoscope className="h-3.5 w-3.5" />
                {labels.whatWeProvide}
              </h3>
              <ul className="space-y-2.5">
                {dept.keyCareAreas.map((area) => (
                  <li key={area} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-medical-500 mt-0.5 flex-none" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            {/* Common reasons to visit */}
            <div>
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                <Calendar className="h-3.5 w-3.5" />
                {labels.commonReasons}
              </h3>
              <div className="flex flex-wrap gap-2">
                {dept.commonReasonsToVisit.map((reason) => (
                  <span
                    key={reason}
                    className="inline-flex items-center rounded-xl bg-slate-50 border border-slate-200 px-3 py-1.5 text-sm text-slate-700"
                  >
                    {reason}
                  </span>
                ))}
              </div>
            </div>

            {/* Related services */}
            <div>
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                <FlaskConical className="h-3.5 w-3.5" />
                {labels.relatedServices}
              </h3>
              <div className="flex flex-wrap gap-2">
                {dept.relatedServices.map((svc) => (
                  <span
                    key={svc}
                    className="inline-flex items-center gap-1 rounded-full bg-medical-50 border border-medical-100 px-3 py-1 text-sm text-medical-700 font-medium"
                  >
                    {svc}
                  </span>
                ))}
              </div>
            </div>

            {/* Related specialties */}
            <div>
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
                <Users className="h-3.5 w-3.5" />
                {labels.relatedSpecialties}
              </h3>
              <div className="flex flex-wrap gap-2">
                {dept.relatedSpecialties.map((spec) => (
                  <span
                    key={spec}
                    className="inline-flex items-center rounded-full bg-slate-900 px-3 py-1 text-sm text-white font-medium"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                to="/contact"
                onClick={onClose}
                className="flex-1 group inline-flex items-center justify-center gap-2 rounded-2xl bg-medical-700 px-6 py-4 text-sm font-semibold text-white hover:bg-medical-800 transition-colors shadow-lg shadow-medical-900/20"
              >
                {labels.requestAppointment}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/doctors"
                onClick={onClose}
                className="flex-1 group inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 px-6 py-4 text-sm font-semibold text-slate-800 hover:border-medical-300 hover:text-medical-700 transition-colors"
              >
                {labels.findDoctors}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
