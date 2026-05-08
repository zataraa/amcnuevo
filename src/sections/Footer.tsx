import { Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import { Link } from '../router';
import { useLanguage } from '../context/LanguageContext';
import logo from '../assets/cropped-AMC_logo.png';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="container-px mx-auto max-w-7xl py-16 grid lg:grid-cols-4 gap-10">
        <div className="lg:col-span-1">
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="AMC American Medical Center"
              className="h-11 w-auto brightness-0 invert"
            />
          </Link>
          <p className="mt-4 text-xs uppercase tracking-[0.28em] text-white/60 whitespace-pre-line">
            {t.footer.tagline}
          </p>
          <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">{t.footer.description}</p>
          <p className="mt-5 text-sm text-slate-300 leading-relaxed max-w-sm">{t.footer.insurance}</p>
          <Link
            to="/about"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/10 hover:border-white/30"
          >
            {t.footer.learnMore}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <div className="mt-6 flex items-center gap-2">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid place-items-center h-9 w-9 rounded-full border border-slate-800 hover:border-medical-500 hover:text-white transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">{t.footer.columns.explore}</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white transition-colors">{t.nav.about}</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">{t.nav.services}</Link></li>
            <li><Link to="/departments" className="hover:text-white transition-colors">{t.nav.specialties}</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">{t.nav.faq}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">{t.footer.columns.care}</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white transition-colors">{t.nav.emergency}</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">{t.services.items[0].title}</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">{t.services.items[3].title}</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">{t.services.items[5].title}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">{t.footer.columns.contact}</h4>
          <div className="space-y-5 text-sm text-slate-400">
            {t.footer.locations.map((location, index) => (
              <div key={location.name} className={index > 0 ? 'pt-5 border-t border-white/10' : ''}>
                <div className="text-[11px] uppercase tracking-[0.22em] text-white/60">{location.name}</div>
                <div className="mt-2 text-white">{location.phone}</div>
                <div className="mt-2 leading-relaxed">{location.address}</div>
                <div className="mt-2 text-xs text-slate-500">{location.hours}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-900">
        <div className="container-px mx-auto max-w-7xl py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>© {year} AMC Hospitals. {t.footer.rights}</div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-white">{t.footer.legal.privacy}</a>
            <a href="#" className="hover:text-white">{t.footer.legal.terms}</a>
            <a href="#" className="hover:text-white">{t.footer.legal.cookies}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
