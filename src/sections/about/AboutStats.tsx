import { animate, motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Reveal from '../../components/Reveal';
import { useLanguage } from '../../context/LanguageContext';
import amcAerial from '../../assets/amc/about/about-stats-aerial.jpg';

function Counter({ to, suffix }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to]);
  const formatted = to >= 1000 ? Math.round(val).toLocaleString() : Math.round(val).toString();
  return <span ref={ref}>{formatted}{suffix}</span>;
}

export default function AboutStats() {
  const { t } = useLanguage();
  const s = t.aboutPage.stats;

  return (
    <section className="section-y bg-white overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        {/* Wide split: text left, stats right */}
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Left: image only */}
          <Reveal delay={0.05} y={20}>
            <div className="relative overflow-hidden rounded-3xl aspect-[4/3] shadow-2xl shadow-slate-900/10">
              <img
                src={amcAerial}
                alt={s.imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>

          {/* Right: eyebrow + title + stat grid */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-medical-100 bg-medical-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] eyebrow-accent">
                <span className="h-1.5 w-1.5 rounded-full eyebrow-dot" />
                {s.eyebrow}
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h2
                className="mt-5 institutional-heading-soft text-slate-900 leading-tight text-balance"
                style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
              >
                {s.title}
              </h2>
            </Reveal>

            {/* Stats 2×2 */}
            <div className="mt-10 grid grid-cols-2 gap-5">
              {s.items.map((item, i) => (
                <Reveal key={i} delay={0.15 + i * 0.08}>
                  <motion.div
                    className="rounded-2xl border border-slate-200/70 bg-gradient-to-b from-white to-slate-50 p-7"
                    whileHover={{ scale: 1.03, boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="font-display font-semibold text-4xl md:text-5xl text-medical-700 leading-none">
                      <Counter to={item.value} suffix={item.suffix} />
                    </div>
                    <div className="mt-2 text-sm text-slate-600">{item.label}</div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
