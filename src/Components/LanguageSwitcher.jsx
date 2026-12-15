import { Languages } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const LANGUAGES = [
  { code: 'fr', short: 'FR', label: 'Français' },
  { code: 'en', short: 'EN', label: 'English' },
];

export default function LanguageSwitcher({ className = '' }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.language.label}
      className={`inline-flex shrink-0 items-center gap-0.5 rounded-full border border-white/10 bg-surface-card p-0.5 ${className}`}
    >
      <Languages
        size={13}
        className="ml-1.5 mr-0.5 shrink-0 text-white/55"
        aria-hidden="true"
      />
      {LANGUAGES.map((language) => {
        const isActive = lang === language.code;
        return (
          <button
            key={language.code}
            type="button"
            onClick={() => setLang(language.code)}
            aria-pressed={isActive}
            aria-label={language.label}
            title={language.label}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full px-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card ${
              isActive
                ? 'bg-accent text-surface-page'
                : 'text-white/60 hover:text-white'
            }`}
          >
            {language.short}
          </button>
        );
      })}
    </div>
  );
}
