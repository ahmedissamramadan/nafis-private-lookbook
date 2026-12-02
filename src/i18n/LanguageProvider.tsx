import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import ar from '../content/ar.json';
import en from '../content/en.json';

export type Lang = 'ar' | 'en';
export type Localized<T = string> = { ar: T; en: T };
type Dict = typeof ar;

interface LanguageContextValue {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  t: Dict;
  toggle: () => void;
  L: <T>(obj: Localized<T>) => T;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'ar';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'en' || param === 'ar') return param;
  try {
    const saved = window.localStorage.getItem('nafis.lang');
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // ignore storage errors
  }
  return 'ar';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const t = lang === 'ar' ? ar : en;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = t.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t.meta.description);
    try {
      window.localStorage.setItem('nafis.lang', lang);
    } catch {
      // ignore
    }
  }, [lang, dir, t]);

  const toggle = () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  const L = <T,>(obj: Localized<T>): T => obj[lang];

  return (
    <LanguageContext.Provider value={{ lang, dir, t, toggle, L }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}
