import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import shopStrings from './strings';
import adminStrings from './adminStrings';

const strings = {
  en: { ...shopStrings.en, ...adminStrings.en },
  bn: { ...shopStrings.bn, ...adminStrings.bn },
};
const LanguageContext = createContext(null);
const BN_DIGITS = '০১২৩৪৫৬৭৮৯';

const readLang = () => {
  try {
    return localStorage.getItem('em_lang') || 'bn';
  } catch {
    return 'bn';
  }
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readLang);

  useEffect(() => {
    try {
      localStorage.setItem('em_lang', lang);
    } catch {
      /* storage unavailable */
    }
    document.documentElement.lang = lang;
  }, [lang]);

  // Converts western digits to Bangla digits when the site is in Bangla.
  const num = useCallback(v => (lang === 'bn' ? String(v).replace(/[0-9]/g, d => BN_DIGITS[d]) : String(v)), [lang]);

  const t = useCallback(
    (key, vars = {}) => {
      let s = strings[lang][key] ?? strings.en[key] ?? key;
      Object.entries(vars).forEach(([k, v]) => {
        s = s.replace(`{${k}}`, typeof v === 'number' ? num(v) : v);
      });
      return s;
    },
    [lang, num]
  );

  const formatPrice = useCallback(n => `৳${num(Number(n).toLocaleString('en-IN'))}`, [num]);

  // Picks the right language from a { en, bn } object (falls back to English).
  const pick = useCallback(v => (v && typeof v === 'object' ? v[lang] || v.en : v), [lang]);

  const value = useMemo(
    () => ({ lang, setLang, toggle: () => setLang(l => (l === 'bn' ? 'en' : 'bn')), t, num, formatPrice, pick }),
    [lang, t, num, formatPrice, pick]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLang = () => useContext(LanguageContext);
