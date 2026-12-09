import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  getInitialLocale,
  getInitialTheme,
  persistLocale,
  persistTheme,
} from '../utils/preferences';

describe('preferences helpers', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState({}, '', '/');
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('lang');
  });

  it('defaults to pt locale when query and storage are empty', () => {
    expect(getInitialLocale()).toBe(DEFAULT_LOCALE);
  });

  it('prioritizes ?lang query param over localStorage', () => {
    localStorage.setItem(LOCALE_STORAGE_KEY, 'pt');
    window.history.replaceState({}, '', '/?lang=en');
    expect(getInitialLocale()).toBe('en');
  });

  it('persists locale to storage, html lang and URL', () => {
    persistLocale('en');
    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en');
    expect(document.documentElement.getAttribute('lang')).toBe('en');
    expect(new URLSearchParams(window.location.search).get('lang')).toBe('en');
  });

  it('persists and reads theme mode from localStorage', () => {
    persistTheme('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(getInitialTheme()).toBe('dark');
  });
});
