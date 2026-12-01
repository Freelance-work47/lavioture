import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import en from '@/lib/translations/en';
import fr from '@/lib/translations/fr';
import ar from '@/lib/translations/ar';

const dictionaries = { en, fr, ar };
const STORAGE_KEY = 'lavoiture-lang';
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null;
    return dictionaries[saved] ? saved : 'fr';
  });

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, t: dictionaries[lang], dir: lang === 'ar' ? 'rtl' : 'ltr' }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLang = () => useContext(LanguageContext);