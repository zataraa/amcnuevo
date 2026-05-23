import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Link, useLocation } from '../router';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import logo from '../assets/cropped-AMC_logo.png';

// Nav structure — add `href` when internal page is built, remove `soon` flag
type NavLink = {
  label: string;
  to: string;
};

export default function Navbar() {
  const { t } = useLanguage();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const links: NavLink[] = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.about, to: '/about' },
    { label: t.nav.specialties, to: '/medical-specialties' },
    { label: t.nav.services, to: '/services' },
    { label: t.nav.facilities, to: '/our-facilities' },
    { label: t.nav.contact, to: '/contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  // Reset scroll position when navigating to a new page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/70 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div
          className={`container-px mx-auto max-w-[1400px] flex items-center justify-between gap-4 transition-all duration-500 ${
            scrolled ? 'h-20' : 'pt-5 md:pt-7 pb-3'
          }`}
        >
          <Link to="/" className="flex items-center group" aria-label="AMC American Medical Center">
            <img
              src={logo}
              alt="AMC American Medical Center"
              className={`w-auto transition-all duration-500 ${
                scrolled ? 'h-10' : 'h-12 md:h-14 drop-shadow-sm'
              }`}
            />
          </Link>

          <nav
            className={`hidden lg:flex items-center gap-1 rounded-full transition-all duration-500 ${
              scrolled
                ? 'bg-transparent px-0 py-0'
                : 'bg-slate-300/35 backdrop-blur-xl border border-white/40 px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.08)]'
            }`}
          >
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`text-sm font-medium rounded-full transition-colors ${
                  scrolled
                    ? `px-4 py-2 ${isActive(l.to) ? 'text-medical-700 font-semibold' : 'text-slate-700 hover:text-medical-700'}`
                    : `px-4 py-1.5 ${isActive(l.to) ? 'text-medical-800 bg-white/50' : 'text-slate-800 hover:text-medical-800 hover:bg-white/40'}`
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher compact />
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-medical-700 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-medical-900/20 hover:bg-medical-800 transition-colors"
            >
              {scrolled ? t.nav.cta : t.nav.appointment}
              {scrolled && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
            </Link>
          </div>

          <button
            className={`lg:hidden grid place-items-center h-11 w-11 rounded-full backdrop-blur-xl transition-all ${
              scrolled
                ? 'bg-white/90 border border-slate-200 text-slate-700'
                : 'bg-slate-300/40 border border-white/40 text-slate-800'
            }`}
            onClick={() => setOpen(true)}
            aria-label={t.common.openMenu}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="absolute top-0 right-0 h-full w-[84%] max-w-sm bg-white shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-slate-100">
                <img src={logo} alt="AMC" className="h-9 w-auto" />
                <button
                  onClick={() => setOpen(false)}
                  className="grid place-items-center h-10 w-10 rounded-full border border-slate-200"
                  aria-label={t.common.closeMenu}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 p-5 flex flex-col gap-1">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={`px-3 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive(l.to)
                        ? 'bg-medical-50 text-medical-700'
                        : 'text-slate-800 hover:bg-medical-50 hover:text-medical-700'
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="p-5 border-t border-slate-100 space-y-4">
                <LanguageSwitcher />
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 w-full rounded-full bg-medical-700 px-5 py-3 text-sm font-semibold text-white hover:bg-medical-800 transition-colors"
                >
                  {t.nav.appointment}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
