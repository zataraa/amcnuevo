import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGES, Lang } from '../i18n';

type Props = { compact?: boolean };

export default function LanguageSwitcher({ compact = false }: Props) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      className={`relative inline-flex items-center rounded-full border border-slate-200/80 bg-white/70 p-1 backdrop-blur-md ${
        compact ? 'text-xs' : 'text-[13px]'
      }`}
      role="group"
      aria-label={t.common.languageSelector}
    >
      {LANGUAGES.map((l) => {
        const active = lang === l.code;
        return (
          <button
            key={l.code}
            onClick={() => setLang(l.code as Lang)}
            aria-pressed={active}
            aria-label={l.name}
            className={`relative px-3 py-1.5 font-medium rounded-full transition-colors ${
              active ? 'text-white' : 'text-slate-600 hover:text-medical-700'
            }`}
          >
            {active && (
              <motion.span
                layoutId="langPill"
                className="absolute inset-0 rounded-full bg-medical-600 shadow-sm"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
              />
            )}
            <span className="relative">{l.label}</span>
          </button>
        );
      })}
    </div>
  );
}
