import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import heroImg from '../assets/hospital-doctor-happy-man-and-closeup-heart-hands-2026-01-09-10-39-25-utc.jpg';

export default function Hero() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  const rawImageY = useTransform(scrollY, [0, 900], [0, 220]);
  const rawImageScale = useTransform(scrollY, [0, 600], [1.05, 1.15]);
  const rawTextY = useTransform(scrollY, [0, 600], [0, -60]);
  const rawTextOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  const imageY = useSpring(rawImageY, { stiffness: 120, damping: 30, mass: 0.6 });
  const imageScale = useSpring(rawImageScale, { stiffness: 120, damping: 30, mass: 0.6 });
  const textY = useSpring(rawTextY, { stiffness: 140, damping: 28, mass: 0.5 });

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.18, delayChildren: 0.4 } },
  };
  const item = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
    },
  };
  const titleWord = {
    hidden: { opacity: 0, y: 60, filter: 'blur(8px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="top" ref={ref} className="relative h-screen min-h-[700px] w-full overflow-hidden">
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: imageY, scale: imageScale }}
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1.05, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={heroImg}
          alt={t.hero.imageAlt}
          className="h-full w-full object-cover object-top"
          loading="eager"
        />
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(248,245,242,0.92)_0%,rgba(248,245,242,0.72)_18%,rgba(248,245,242,0.38)_40%,rgba(248,245,242,0)_72%)]" />
      </div>

      <motion.div
        style={{ y: textY, opacity: rawTextOpacity }}
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-[2] h-full container-px mx-auto max-w-[1400px] flex flex-col justify-end pb-20 md:pb-28"
      >
        <div className="relative z-10 flex flex-col justify-end h-full pb-20 md:pb-28">
        <motion.span variants={item} className="text-[11px] md:text-xs font-medium tracking-[0.32em] eyebrow-accent mb-6">
          {t.hero.eyebrow.toUpperCase()}
        </motion.span>

        <h1
          className="institutional-heading text-medical-950 leading-[0.94] tracking-tight"
          style={{ fontSize: 'clamp(2.1rem, 5vw, 4.2rem)' }}
        >
          {t.hero.title.split('\n').map((line) => (
            <span key={line} className="block overflow-hidden">
              <motion.span variants={titleWord} className="block">
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-sm md:text-lg leading-relaxed text-[#504b4c]"
        >
          {t.hero.subtitle}
        </motion.p>

        {t.hero.supportingLine && (
          <motion.p
            variants={item}
            className="mt-3 text-xs md:text-sm text-[#504b4c]/88"
          >
            {t.hero.supportingLine}
          </motion.p>
        )}

        <motion.a
          variants={item}
          href="#about"
          className="mt-10 md:mt-14 inline-flex items-center gap-3 text-[#504b4c] text-sm md:text-base font-medium group w-max"
          whileHover={{ x: 4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <motion.span
            className="grid place-items-center h-9 w-9 rounded-full border border-[#504b4c]/30 bg-white/45 group-hover:border-medical-700 group-hover:bg-medical-700 group-hover:text-white transition-colors"
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
          <span className="group-hover:text-medical-700 transition-colors">{t.hero.scroll}</span>
        </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
