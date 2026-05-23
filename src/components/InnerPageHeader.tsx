import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from '../router';
import { useLanguage } from '../context/LanguageContext';

type Props = {
  eyebrow: string;
  /** Title supports an optional \n split: text before \n = dark, text after = brand color */
  title: string;
  subtitle: string;
  breadcrumb?: string;
  /** Optional Pexels image URL. Image will be faded/blurred on the right side. */
  image?: string;
  imageAlt?: string;
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 22, filter: 'blur(5px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function InnerPageHeader({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  image,
  imageAlt = '',
}: Props) {
  const { t } = useLanguage();
  const parts = title.split('\n');
  const firstLine = parts[0] ?? '';
  const accentLine = parts[1] ?? '';

  return (
    <section className="relative w-full overflow-hidden bg-white flex items-center">
      {/* Soft background image — right side only, very faded */}
      {image && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={image}
            alt={imageAlt}
            className="absolute inset-0 h-full w-full object-cover object-center scale-105"
            style={{ filter: 'blur(1px)', transform: 'scale(1.06)' }}
            loading="eager"
          />
          {/* White wash — very heavy on left, lighter on right */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/55" />
          {/* Top & bottom fade */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
        </div>
      )}

      {/* Subtle dot pattern overlay */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(1,174,158,0.9) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Very subtle brand accent strip on the left edge */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-medical-200 via-amc-teal to-medical-300 z-[2]" />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-[3] container-px mx-auto max-w-[1400px] w-full py-16 md:py-20 lg:py-24 pt-28 md:pt-32 lg:pt-36"
      >
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-medical-200 bg-medical-50 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.26em] eyebrow-accent mb-6"
          >
            <span className="h-1.5 w-1.5 rounded-full eyebrow-dot" />
            {eyebrow}
          </motion.span>

          {/* Title */}
          <h1
            className="institutional-heading tracking-tight leading-[1.05]"
            style={{ fontSize: 'clamp(1.8rem, 4.5vw, 4rem)' }}
          >
            {firstLine && (
              <span className="block overflow-hidden">
                <motion.span variants={item} className="block text-slate-900">
                  {firstLine}
                </motion.span>
              </span>
            )}
            {accentLine && (
              <span className="block overflow-hidden">
                <motion.span variants={item} className="block text-medical-700">
                  {accentLine}
                </motion.span>
              </span>
            )}
          </h1>

          {/* Subtitle */}
          <motion.p
            variants={item}
            className="mt-5 text-base md:text-lg text-[#504b4c]/82 leading-relaxed max-w-xl"
          >
            {subtitle}
          </motion.p>

          {/* Breadcrumb */}
          {breadcrumb && (
            <motion.div
              variants={item}
              className="mt-7 flex items-center gap-1.5 text-xs text-[#504b4c]/55"
            >
              <Link to="/" className="hover:text-medical-600 transition-colors font-medium">
                {t.nav.home}
              </Link>
              <ChevronRight className="h-3 w-3 flex-none" />
              <span className="text-medical-600 font-semibold">{breadcrumb}</span>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
