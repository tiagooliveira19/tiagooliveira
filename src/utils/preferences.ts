import type { Locale, ThemeMode } from '../types/content';

export const THEME_STORAGE_KEY = 'theme';
export const LOCALE_STORAGE_KEY = 'locale';
export const DEFAULT_LOCALE: Locale = 'pt';
export const SUPPORTED_LOCALES: readonly Locale[] = ['pt', 'en'];

function isLocale(value: string | null): value is Locale {
  return value === 'pt' || value === 'en';
}

export function getInitialTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Fallback to media query below when storage is unavailable
  }

  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  return 'light';
}

export function persistTheme(theme: ThemeMode): void {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function getInitialLocale(): Locale {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('lang');
    if (isLocale(fromQuery)) {
      return fromQuery;
    }
  }

  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage errors
  }

  return DEFAULT_LOCALE;
}

export function persistLocale(locale: Locale): void {
  document.documentElement.setAttribute('lang', locale === 'pt' ? 'pt-BR' : 'en');
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage errors
  }

  if (typeof window !== 'undefined') {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', locale);
    window.history.replaceState({}, '', url);
  }
}
