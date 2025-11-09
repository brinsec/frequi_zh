import { syncLocaleFromStorage, syncLocaleToStorage, getCurrentLocale } from '@/utils/localeSync';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

describe('localeSync.ts', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(Storage.prototype, 'getItem');
    vi.spyOn(Storage.prototype, 'setItem');
  });

  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  describe('syncLocaleFromStorage', () => {
    it('should sync locale from localStorage', () => {
      localStorage.setItem('ftLanguage', 'zh-CN');
      const locale = syncLocaleFromStorage();

      expect(locale).toBe('zh-CN');
      expect(document.documentElement.lang).toBe('zh-CN');
    });

    it('should default to en if not set in localStorage', () => {
      const locale = syncLocaleFromStorage();

      expect(locale).toBe('en');
      expect(document.documentElement.lang).toBe('en');
    });
  });

  describe('syncLocaleToStorage', () => {
    it('should sync locale to localStorage and DOM', () => {
      syncLocaleToStorage('zh-CN');

      expect(localStorage.getItem('ftLanguage')).toBe('zh-CN');
      expect(document.documentElement.lang).toBe('zh-CN');
    });

    it('should handle multiple locale switches', () => {
      syncLocaleToStorage('zh-CN');
      expect(localStorage.getItem('ftLanguage')).toBe('zh-CN');
      expect(document.documentElement.lang).toBe('zh-CN');

      syncLocaleToStorage('en');
      expect(localStorage.getItem('ftLanguage')).toBe('en');
      expect(document.documentElement.lang).toBe('en');
    });
  });

  describe('getCurrentLocale', () => {
    it('should return current locale from localStorage', () => {
      localStorage.setItem('ftLanguage', 'zh-CN');
      expect(getCurrentLocale()).toBe('zh-CN');
    });

    it('should default to en if not set', () => {
      expect(getCurrentLocale()).toBe('en');
    });
  });
});
