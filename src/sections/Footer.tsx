import { Link } from '../router';
import { useLanguage } from '../context/LanguageContext';
import logo from '../assets/cropped-AMC_logo.png';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const mainLocation = t.footer.locations[0];
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="container-px mx-auto max-w-7xl py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="AMC American Medical Center"
              className="h-10 w-auto brightness-0 invert"
            />
          </Link>
          <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-white/76">{t.footer.tagline}</p>
          <p className="mt-4 text-sm text-white/74 leading-relaxed max-w-sm">{t.footer.description}</p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amc-teal" />
            {t.footer.columns.explore}
          </h4>
          <ul className="space-y-2.5 text-sm">
            {t.footer.exploreLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-white/72 hover:text-[#5ce0d3] transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amc-teal" />
            {t.footer.columns.legal}
          </h4>
          <ul className="space-y-2.5 text-sm">
            {t.footer.legalLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.to}
                  onClick={(e) => {
                    if (l.to === '#') e.preventDefault();
                  }}
                  className="text-white/72 hover:text-[#5ce0d3] transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amc-teal" />
            {t.footer.columns.contact}
          </h4>
          <div className="space-y-6 text-sm text-white/72">
            <div>
              <div className="text-[11px] uppercase tracking-[0.24em] text-white/76">{mainLocation.name}</div>
              <a
                className="mt-2 inline-block text-white text-[15px] font-medium tracking-tight hover:text-[#5ce0d3] transition-colors"
                href={`tel:${mainLocation.phone.replace(/[^+\\d]/g, '')}`}
              >
                {mainLocation.phone}
              </a>
              <div className="mt-2 text-[13px] leading-relaxed text-white/74">{mainLocation.address}</div>
              <div className="mt-2 text-xs text-white/58">{mainLocation.hours}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[rgba(1,174,158,0.14)]">
        <div className="container-px mx-auto max-w-7xl py-6 text-xs text-white/56">
          © {year} AMC Hospitals. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
