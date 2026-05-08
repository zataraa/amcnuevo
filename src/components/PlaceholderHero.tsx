import { motion } from 'framer-motion';
import { Link } from '../router';
import { ArrowLeft, Clock } from 'lucide-react';

type Props = {
  title: string;
  subtitle: string;
  eyebrow: string;
};

export default function PlaceholderHero({ title, subtitle, eyebrow }: Props) {
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
  };
  const item = {
    hidden: { opacity: 0, y: 32, filter: 'blur(6px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] bg-slate-950 flex flex-col justify-end overflow-hidden">
        {/* Grid pattern */}
        <div className="absolute inset-0 grid-pattern opacity-30" />
        {/* Gradient orb */}
        <motion.div
          className="absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(110,53,80,0.5) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative container-px mx-auto max-w-[1400px] pb-20 md:pb-28 pt-52"
        >
          <motion.span variants={item} className="inline-flex items-center gap-2 rounded-full border border-medical-700/40 bg-medical-950/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-medical-300 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-medical-400" />
            {eyebrow}
          </motion.span>
          <motion.h1
            variants={item}
            className="font-display font-bold text-white leading-tight tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)' }}
          >
            {title}
          </motion.h1>
          <motion.p variants={item} className="mt-5 text-base md:text-lg text-slate-400 max-w-2xl">
            {subtitle}
          </motion.p>
          <motion.div variants={item}>
            <Link
              to="/"
              className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Coming soon notice */}
      <section className="section-y bg-white">
        <div className="container-px mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-col items-center gap-6 rounded-3xl border border-slate-100 bg-slate-50 px-10 py-14"
          >
            <div className="grid place-items-center h-14 w-14 rounded-2xl bg-medical-50 text-medical-600">
              <Clock className="h-7 w-7" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">
                Content coming soon
              </h2>
              <p className="mt-3 text-slate-500 text-base leading-relaxed max-w-lg">
                This page is ready and waiting for real content. A developer can build it out
                from the existing codebase — the layout, style, and components are all in place.
              </p>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-medical-700 px-6 py-3 text-sm font-semibold text-white hover:bg-medical-800 transition-colors shadow-lg shadow-medical-900/20"
            >
              <ArrowLeft className="h-4 w-4" />
              Return to Homepage
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
