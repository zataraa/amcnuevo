import { Quote, Star } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

export default function Testimonials() {
  const { t } = useLanguage();
  return (
    <section className="section-y bg-white">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {t.testimonials.items.map((tt, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure className="h-full rounded-2xl border border-slate-200/70 bg-gradient-to-b from-white to-slate-50 p-7 relative">
                <Quote className="absolute top-5 right-5 h-7 w-7 text-medical-100" />
                <div className="flex items-center gap-1 text-medical-600">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-slate-700 leading-relaxed">&ldquo;{tt.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-medical-100 text-medical-700 grid place-items-center font-semibold">
                    {tt.author.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{tt.author}</div>
                    {tt.role ? <div className="text-xs text-slate-500">{tt.role}</div> : null}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
