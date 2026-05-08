import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Globe, Clock, GraduationCap, Star, Calendar } from 'lucide-react';
import { type Doctor } from '../../data/doctors';
import { Link } from '../../router';

type ModalLabels = {
  education: string;
  areasOfFocus: string;
  languages: string;
  experience: string;
  availability: string;
  requestAppointment: string;
  close: string;
};

type Props = {
  doctor: Doctor;
  onClose: () => void;
  labels: ModalLabels;
};

export default function DoctorModal({ doctor, onClose, labels }: Props) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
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
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 grid place-items-center h-9 w-9 rounded-full bg-white/90 border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors shadow-sm"
            aria-label={labels.close}
          >
            <X className="h-4 w-4" />
          </button>

          {/* Hero strip */}
          <div className="relative h-52 sm:h-64 overflow-hidden rounded-t-3xl sm:rounded-t-3xl">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

            {/* Name over image */}
            <div className="absolute bottom-5 left-6 right-16">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-medical-700/80 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white mb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-medical-300" />
                {doctor.specialty}
              </span>
              <h2 className="font-display font-bold text-white text-2xl sm:text-3xl leading-tight">
                {doctor.name}
              </h2>
              <p className="text-medical-300 text-sm font-medium mt-0.5">{doctor.title}</p>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 space-y-7">
            {/* Quick stats row */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 text-center">
                <div className="flex items-center justify-center gap-1.5 text-medical-600 mb-1.5">
                  <Clock className="h-4 w-4" />
                </div>
                <div className="font-bold text-slate-900 text-lg">{doctor.experience}+</div>
                <div className="text-xs text-slate-500 mt-0.5">{labels.experience}</div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 text-center">
                <div className="flex items-center justify-center gap-1.5 text-medical-600 mb-1.5">
                  <Globe className="h-4 w-4" />
                </div>
                <div className="font-bold text-slate-900 text-lg">{doctor.languages.length}</div>
                <div className="text-xs text-slate-500 mt-0.5">{labels.languages}</div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 text-center">
                <div className="flex items-center justify-center gap-1.5 text-medical-600 mb-1.5">
                  <Star className="h-4 w-4" />
                </div>
                <div className="font-bold text-slate-900 text-lg">{doctor.areasOfFocus.length}</div>
                <div className="text-xs text-slate-500 mt-0.5">Focus Areas</div>
              </div>
            </div>

            {/* Summary */}
            <div>
              <p className="text-slate-700 leading-relaxed">{doctor.summary}</p>
            </div>

            {/* Languages */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
                <Globe className="h-3.5 w-3.5" /> {labels.languages}
              </h4>
              <div className="flex flex-wrap gap-2">
                {doctor.languages.map((lang) => (
                  <span key={lang} className="rounded-full bg-medical-50 border border-medical-100 px-3 py-1 text-sm text-medical-700 font-medium">
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Areas of focus */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
                <Star className="h-3.5 w-3.5" /> {labels.areasOfFocus}
              </h4>
              <div className="flex flex-wrap gap-2">
                {doctor.areasOfFocus.map((area) => (
                  <span key={area} className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-1.5 text-sm text-slate-700">
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
                <GraduationCap className="h-3.5 w-3.5" /> {labels.education}
              </h4>
              <ul className="space-y-2.5">
                {doctor.education.map((edu, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-medical-400 flex-none" />
                    {edu}
                  </li>
                ))}
              </ul>
            </div>

            {/* Availability */}
            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-5 flex items-start gap-4">
              <div className="grid place-items-center h-10 w-10 rounded-xl bg-medical-50 text-medical-600 flex-none">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">{labels.availability}</div>
                <div className="text-sm font-medium text-slate-800">{doctor.availability}</div>
              </div>
            </div>

            {/* CTA */}
            <Link
              to="/contact"
              className="block text-center rounded-2xl bg-medical-700 px-6 py-4 text-sm font-semibold text-white hover:bg-medical-800 transition-colors shadow-lg shadow-medical-900/20"
              onClick={onClose}
            >
              {labels.requestAppointment}
            </Link>
          </div>
        </div>
      </motion.div>
    </>
  );
}
