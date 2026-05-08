import { useState, useMemo, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, Globe, Clock, ChevronRight, Star } from 'lucide-react';
import Reveal from '../../components/Reveal';
import SectionHeader from '../../components/SectionHeader';
import { useLanguage } from '../../context/LanguageContext';
import { doctors, SPECIALTIES, type Doctor, type Specialty } from '../../data/doctors';
import DoctorModal from './DoctorModal';
import { Link } from '../../router';

export default function DoctorsDirectory() {
  const { t } = useLanguage();
  const d = t.doctorsPage.directory;

  const [query, setQuery] = useState('');
  const [activeSpecialty, setActiveSpecialty] = useState<Specialty>('All');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return doctors.filter((doc) => {
      const matchesSpecialty = activeSpecialty === 'All' || doc.specialty === activeSpecialty;
      if (!matchesSpecialty) return false;
      if (!q) return true;
      return (
        doc.name.toLowerCase().includes(q) ||
        doc.specialty.toLowerCase().includes(q) ||
        doc.areasOfFocus.some((a) => a.toLowerCase().includes(q)) ||
        doc.languages.some((l) => l.toLowerCase().includes(q)) ||
        doc.summary.toLowerCase().includes(q)
      );
    });
  }, [query, activeSpecialty]);

  const handleSpecialty = useCallback((s: Specialty) => {
    setActiveSpecialty(s);
  }, []);

  return (
    <section className="section-y bg-slate-50/70 overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={d.eyebrow}
          title={d.title}
        />

        {/* Search bar */}
        <Reveal delay={0.1} className="mt-10 max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={d.searchPlaceholder}
              className="w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-12 py-4 text-sm text-slate-800 outline-none shadow-sm focus:border-medical-400 focus:ring-2 focus:ring-medical-100 transition-all"
            />
            <AnimatePresence>
              {query && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => setQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-slate-100 grid place-items-center hover:bg-slate-200 transition-colors"
                >
                  <X className="h-3.5 w-3.5 text-slate-500" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Specialty filter tabs */}
        <Reveal delay={0.15} className="mt-6">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 justify-start lg:justify-center flex-wrap lg:flex-nowrap">
            {SPECIALTIES.map((s) => (
              <button
                key={s}
                onClick={() => handleSpecialty(s as Specialty)}
                className={`relative flex-none rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                  activeSpecialty === s
                    ? 'bg-medical-700 text-white shadow-md shadow-medical-900/20'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-medical-200 hover:text-medical-700'
                }`}
              >
                {s}
                {activeSpecialty === s && (
                  <motion.span
                    layoutId="specialty-pill"
                    className="absolute inset-0 rounded-full bg-medical-700 -z-10"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Results count */}
        <Reveal delay={0.05} className="mt-8 mb-6">
          <p className="text-sm text-slate-500 text-center">
            {filtered.length} {filtered.length === 1 ? 'specialist' : 'specialists'} found
            {activeSpecialty !== 'All' && <span> in <span className="text-medical-700 font-medium">{activeSpecialty}</span></span>}
          </p>
        </Reveal>

        {/* Doctor cards grid */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((doc, i) => (
                <DoctorCard
                  key={doc.id}
                  doctor={doc}
                  index={i}
                  onViewProfile={() => setSelectedDoctor(doc)}
                  labels={d}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-24 text-center"
            >
              <div className="grid place-items-center h-16 w-16 rounded-2xl bg-slate-100 text-slate-400 mb-5">
                <Search className="h-7 w-7" />
              </div>
              <p className="text-lg font-semibold text-slate-700">{d.noResults}</p>
              <p className="mt-2 text-sm text-slate-500">{d.noResultsHint}</p>
              <button
                onClick={() => { setQuery(''); setActiveSpecialty('All'); }}
                className="mt-6 text-sm text-medical-700 font-medium hover:underline"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Doctor profile modal */}
      <AnimatePresence>
        {selectedDoctor && (
          <DoctorModal
            doctor={selectedDoctor}
            onClose={() => setSelectedDoctor(null)}
            labels={t.doctorsPage.modal}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

// ─── Doctor Card ─────────────────────────────────────────────────────────────

type CardLabels = {
  experience: string;
  viewProfile: string;
  requestAppointment: string;
};

function DoctorCard({
  doctor,
  index,
  onViewProfile,
  labels,
}: {
  doctor: Doctor;
  index: number;
  onViewProfile: () => void;
  labels: CardLabels;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: Math.min(index * 0.06, 0.4) }}
      whileHover={{ y: -6 }}
      className="group rounded-3xl bg-white border border-slate-200/70 overflow-hidden shadow-sm hover:shadow-xl hover:border-medical-100 transition-all duration-500 flex flex-col"
    >
      {/* Photo */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
        <img
          src={doctor.image}
          alt={doctor.name}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
        {/* Specialty badge */}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-semibold text-medical-700 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-medical-500" />
            {doctor.specialty}
          </span>
        </div>
        {/* Languages on image */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5">
          <Globe className="h-3.5 w-3.5 text-white/70" />
          <span className="text-xs text-white/80">{doctor.languages.slice(0, 2).join(' · ')}{doctor.languages.length > 2 ? ' +more' : ''}</span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="font-display font-semibold text-slate-900 text-lg leading-snug">{doctor.name}</h3>
            <p className="text-sm text-medical-600 font-medium mt-0.5">{doctor.title}</p>
          </div>
          <div className="flex-none flex items-center gap-1 rounded-full bg-medical-50 border border-medical-100 px-2.5 py-1">
            <Clock className="h-3 w-3 text-medical-600" />
            <span className="text-xs font-semibold text-medical-700">{doctor.experience}+ yrs</span>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-4">{doctor.summary}</p>

        {/* Areas of focus */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {doctor.areasOfFocus.slice(0, 3).map((area) => (
            <span key={area} className="inline-flex items-center gap-1 rounded-full bg-slate-50 border border-slate-200 px-2.5 py-0.5 text-xs text-slate-600">
              <Star className="h-2.5 w-2.5 text-medical-400" />
              {area}
            </span>
          ))}
          {doctor.areasOfFocus.length > 3 && (
            <span className="inline-flex items-center rounded-full bg-slate-50 border border-slate-200 px-2.5 py-0.5 text-xs text-slate-500">
              +{doctor.areasOfFocus.length - 3}
            </span>
          )}
        </div>

        {/* CTA row */}
        <div className="mt-auto flex gap-2.5">
          <button
            onClick={onViewProfile}
            className="flex-1 group/btn inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-medical-300 hover:text-medical-700 transition-all duration-300"
          >
            {labels.viewProfile}
            <ChevronRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
          </button>
          <Link
            to="/contact"
            className="flex-1 inline-flex items-center justify-center rounded-xl bg-medical-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-medical-800 transition-colors shadow-sm shadow-medical-900/10"
          >
            {labels.requestAppointment}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
