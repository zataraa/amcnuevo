import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../router';
import { useLanguage } from '../../context/LanguageContext';
import amcExterior from '../../assets/amc/amc-exterior.jpg';

export default function ServicesImageBlock() {
  const { t } = useLanguage();
  const imageBlock = t.servicesPage.imageBlock;

  return (
    <section className="py-8 md:py-10 lg:py-12 bg-white overflow-hidden pt-0">
      <div className="container-px mx-auto max-w-[1380px]">
        <motion.div
          initial={{ opacity: 0, y: 56, scale: 0.965 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[2rem] overflow-hidden shadow-[0_32px_80px_rgba(15,23,42,0.12)]"
        >
          <div className="aspect-[16/12] sm:aspect-[16/9] lg:aspect-[16/7.3]">
            <img
              src={amcExterior}
              alt="AMC Hospitals exterior"
              className="h-full w-full object-cover object-center"
              loading="lazy"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-slate-950/28 to-transparent" />

          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.92, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 bottom-0 p-5 sm:p-7 md:p-8 lg:p-10"
          >
            <div className="max-w-xl rounded-[1.6rem] border border-white/12 bg-slate-950/82 px-5 py-5 sm:px-6 sm:py-6 text-white shadow-[0_20px_60px_rgba(80,75,76,0.28)]">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/92">
                <span className="h-1.5 w-1.5 rounded-full bg-amc-teal" />
                {imageBlock.eyebrow}
              </span>

              <h3 className="mt-5 font-display text-[1.9rem] sm:text-[2.15rem] md:text-[2.45rem] font-bold leading-[1.02] text-balance">
                {imageBlock.title}
              </h3>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/82 max-w-[46ch]">
                {imageBlock.text}
              </p>

              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-all duration-500 hover:-translate-y-0.5 hover:scale-[1.02]"
              >
                {imageBlock.button}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
