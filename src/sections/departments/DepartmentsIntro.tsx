import { Building2, Users, ClipboardList, ArrowRight } from 'lucide-react';
import Reveal from '../../components/Reveal';
import SectionHeader from '../../components/SectionHeader';
import { useLanguage } from '../../context/LanguageContext';

const pillars = [
  {
    icon: Building2,
    label: 'Departments',
    description: 'Major medical areas of the hospital — specialized clinical units with dedicated teams and infrastructure.',
  },
  {
    icon: ClipboardList,
    label: 'Services',
    description: 'Specific medical procedures, diagnostics and patient solutions delivered within and across departments.',
  },
  {
    icon: Users,
    label: 'Specialists',
    description: 'Board-certified physicians organized by specialty — each aligned to one or more departments.',
  },
];

export default function DepartmentsIntro() {
  const { t } = useLanguage();
  const i = t.departmentsPage.intro;

  return (
    <section className="section-y bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <SectionHeader
              eyebrow={i.eyebrow}
              title={i.title}
              subtitle={i.subtitle}
              align="left"
            />

            <Reveal delay={0.3} className="mt-10">
              <a
                href="#departments-overview"
                className="group inline-flex items-center gap-2 rounded-full bg-medical-700 px-6 py-3 text-sm font-semibold text-white hover:bg-medical-800 transition-colors shadow-lg shadow-medical-900/20"
              >
                Explore Departments
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          </div>

          {/* Right: care model cards */}
          <div className="space-y-4">
            {pillars.map((p, i) => (
              <Reveal key={p.label} delay={0.1 + i * 0.1}>
                <div className="group flex items-start gap-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md hover:border-medical-100 transition-all duration-300">
                  <div className="flex-none grid place-items-center h-12 w-12 rounded-xl bg-medical-50 text-medical-600 group-hover:bg-medical-100 transition-colors">
                    <p.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-base">{p.label}</h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{p.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
