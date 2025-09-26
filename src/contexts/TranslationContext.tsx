import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import enTranslations from '../translations/en.json';
import swTranslations from '../translations/sw.json';

export type Language = 'en' | 'sw';

interface TranslationContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, fallback?: string) => string;
  translations: typeof enTranslations;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

interface TranslationProviderProps {
  children: ReactNode;
}

export const TranslationProvider: React.FC<TranslationProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    // Get language from localStorage or default to 'en'
    const savedLanguage = localStorage.getItem('language') as Language;
    return savedLanguage && ['en', 'sw'].includes(savedLanguage) ? savedLanguage : 'en';
  });

  const translations = language === 'sw' ? swTranslations : enTranslations;

  // Save language preference to localStorage
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // Translation function with dot notation support and fallback
  const t = (key: string, fallback?: string): string => {
    const keys = key.split('.');
    let value: any = translations;

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        // If translation not found, try English as fallback
        if (language === 'sw') {
          let englishValue: any = enTranslations;
          for (const englishKey of keys) {
            if (englishValue && typeof englishValue === 'object' && englishKey in englishValue) {
              englishValue = englishValue[englishKey];
            } else {
              englishValue = null;
              break;
            }
          }
          if (englishValue && typeof englishValue === 'string') {
            return englishValue;
          }
        }
        
        // Return fallback or key if no translation found
        return fallback || key;
      }
    }

    return typeof value === 'string' ? value : (fallback || key);
  };

  const contextValue: TranslationContextType = {
    language,
    setLanguage,
    t,
    translations
  };

  return (
    <TranslationContext.Provider value={contextValue}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = (): TranslationContextType => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};

export default TranslationContext;
