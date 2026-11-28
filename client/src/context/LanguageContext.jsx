import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getTranslation, SUPPORTED_LANGUAGES } from '../i18n';

const STORAGE_KEY = 'ceyloncompass_language';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGUAGES.some((item) => item.code === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access failures
    }
    return 'en';
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage write failures
    }
  }, [language]);

  const setLanguage = (code) => {
    if (SUPPORTED_LANGUAGES.some((item) => item.code === code)) {
      setLanguageState(code);
    }
  };

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      languages: SUPPORTED_LANGUAGES,
      t: (keyPath) => getTranslation(language, keyPath),
    }),
    [language]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
