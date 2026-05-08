import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Siren,
  Stethoscope,
  HeartPulse,
  Baby,
  Heart,
  Bone,
  Scissors,
  ScanLine,
  FlaskConical,
  ShieldCheck,
  Activity,
  Monitor,
  ChevronRight,
  Users,
  type LucideIcon,
} from 'lucide-react';
import Reveal from '../../components/Reveal';
import SectionHeader from '../../components/SectionHeader';
import { useLanguage } from '../../context/LanguageContext';
import { departments, type Department } from '../../data/departments';
import DepartmentModal from './DepartmentModal';
import { Link } from '../../router';

const ICON_MAP: Record<string, LucideIcon> = {
  Siren,
  Stethoscope,
  HeartPulse,
  Baby,
  Heart,
  Bone,
  Scissors,
  ScanLine,
  FlaskConical,
  ShieldCheck,
  Activity,
  Monitor,
};

export default function DepartmentsOverview() {
  const { t } = useLanguage();
  const ov = t.departmentsPage.overview;
  const [selected, setSelected] = useState<Department | null>(null);

  return (
    <section id="departments-overview" className="section-y bg-slate-50/70 overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader eyebrow={ov.eyebrow} title={ov.title} subtitle={ov.subtitle} />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, i) => (
            <DepartmentCard
              key={dept.id}
              department={dept}
              index={i}
              labels={ov}
              onLearnMore={() => setSelected(dept)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <DepartmentModal
            department={selected}
            onClose={() => setSelected(null)}
            labels={t.departmentsPage.modal}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

// ─── Department Card ──────────────────────────────────────────────────────────

type CardLabels = {
  learnMore: string;
  findDoctors: string;
  keyCareAreas: string;
};

function DepartmentCard({
  department: dept,
  index,
  labels,
  onLearnMore,
}: {
  department: Department;
  index: number;
  labels: CardLabels;
  onLearnMore: () => void;
}) {
  const Icon = ICON_MAP[dept.iconName] ?? Stethoscope;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: Math.min(index * 0.05, 0.35),
      }}
      whileHover={{ y: -6 }}
      className="group relative rounded-3xl bg-white border border-slate-200/70 overflow-hidden shadow-sm hover:shadow-xl hover:border-medical-100 transition-all duration-500 flex flex-col"
    >
      {/* Subtle gradient accent top */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-medical-600 to-medical-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="flex flex-col flex-1 p-7">
        {/* Icon + name */}
        <div className="flex items-start gap-4 mb-5">
          <div className="flex-none grid place-items-center h-13 w-13 rounded-2xl bg-medical-50 text-medical-600 group-hover:bg-medical-100 group-hover:text-medical-700 transition-colors duration-300">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-slate-900 text-lg leading-snug">
              {dept.name}
            </h3>
          </div>
        </div>

        {/* Short description */}
        <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
          {dept.shortDescription}
        </p>

        {/* Key care areas */}
        <div className="mb-6">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-2.5">
            {labels.keyCareAreas}
          </p>
          <ul className="space-y-1.5">
            {dept.keyCareAreas.slice(0, 3).map((area) => (
              <li key={area} className="flex items-start gap-2 text-xs text-slate-600">
                <span className="mt-1.5 h-1 w-1 rounded-full bg-medical-400 flex-none" />
                {area}
              </li>
            ))}
            {dept.keyCareAreas.length > 3 && (
              <li className="text-xs text-slate-400 pl-3">
                +{dept.keyCareAreas.length - 3} more
              </li>
            )}
          </ul>
        </div>

        {/* CTA row */}
        <div className="mt-auto flex gap-2.5">
          <button
            onClick={onLearnMore}
            className="flex-1 group/btn inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-medical-300 hover:text-medical-700 transition-all duration-300"
          >
            {labels.learnMore}
            <ChevronRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
          </button>
          <Link
            to="/doctors"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-medical-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-medical-800 transition-colors shadow-sm shadow-medical-900/10"
          >
            <Users className="h-3.5 w-3.5" />
            {labels.findDoctors}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
