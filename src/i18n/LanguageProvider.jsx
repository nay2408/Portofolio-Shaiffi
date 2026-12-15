import { useEffect, useMemo, useState } from 'react';
import { translations } from './translations';
import { LanguageContext } from './LanguageContext';

const STORAGE_KEY = 'portfolio-language';
const SUPPORTED = ['fr', 'en'];

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'fr';

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (SUPPORTED.includes(stored)) return stored;

  const browserLanguage = window.navigator.language?.toLowerCase() ?? '';
  return browserLanguage.startsWith('en') ? 'en' : 'fr';
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage);

  useEffect(() => {
    const meta = translations[lang].meta;
    document.documentElement.lang = lang;
    document.title = meta.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', meta.description);

    const setMetaContent = (selector, attribute, key, content) => {
      let tag = document.head.querySelector(selector);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMetaContent('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMetaContent(
      'meta[property="og:description"]',
      'property',
      'og:description',
      meta.description
    );
    setMetaContent(
      'meta[property="og:locale"]',
      'property',
      'og:locale',
      lang === 'en' ? 'en_US' : 'fr_FR'
    );
    setMetaContent('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMetaContent(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      meta.description
    );

    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: translations[lang],
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
