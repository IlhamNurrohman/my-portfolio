'use client';

import React, { createContext, useContext, useSyncExternalStore, useCallback } from 'react';
import { Locale, translations } from '@/data/translations';

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (typeof translations)['id'];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener('storage', callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', callback);
  };
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function getSnapshot(): Locale {
  if (typeof window === 'undefined') return 'id';
  try {
    const saved = localStorage.getItem('portfolio_lang');
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // Ignore if localStorage unavailable
  }
  return 'id';
}

function getServerSnapshot(): Locale {
  return 'id';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLocale = useCallback((newLocale: Locale) => {
    try {
      localStorage.setItem('portfolio_lang', newLocale);
      document.documentElement.lang = newLocale;
    } catch {
      // Ignore
    }
    emitChange();
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'id' ? 'en' : 'id');
  }, [locale, setLocale]);

  const value: LanguageContextType = {
    locale,
    setLocale,
    toggleLocale,
    t: translations[locale],
  };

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
