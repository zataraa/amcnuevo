import { animate, motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { useLanguage } from '../context/LanguageContext';

function Counter({ to, suffix }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to]);
  const formatted = to >= 1000 ? Math.round(val).toLocaleString() : Math.round(val).toString();
  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const { t } = useLanguage();
  return (
    <section className="section-y bg-white">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader eyebrow={t.stats.eyebrow} title={t.stats.title} />
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {t.stats.items.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: '-80px' }}
              className="rounded-2xl border border-slate-200/70 bg-gradient-to-b from-white to-slate-50 p-7 text-center"
            >
              <div className="font-display font-bold text-4xl md:text-5xl text-medical-700">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-sm text-slate-600">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
