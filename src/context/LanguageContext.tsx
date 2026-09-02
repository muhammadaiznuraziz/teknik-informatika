import React, { createContext, useContext, useState } from 'react';
import { id } from '../translations/id';
import { en } from '../translations/en';

export type Language = 'id' | 'en';

const translations = { id, en };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('umc_informatics_lang');
      if (saved === 'id' || saved === 'en') {
        return saved;
      }
    }
    return 'id';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('umc_informatics_lang', lang);
  };

  const t = (path: string): string => {
    const dict = translations[language] as any;
    const value = path.split('.').reduce((acc, part) => acc && acc[part], dict);
    return typeof value === 'string' ? value : path;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
export default LanguageContext;
