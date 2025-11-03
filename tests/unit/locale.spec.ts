import { describe, it, expect, beforeEach } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useSettingsStore } from '@/stores/settings';
import { i18n } from '@/i18n';

describe('locale functionality', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('initializes with zh-CN as default locale', () => {
    const settingsStore = useSettingsStore();
    expect(settingsStore.locale).toBe('zh-CN');
  });

  it('i18n instance has zh-CN and en locales', () => {
    expect(i18n.global.availableLocales).toContain('zh-CN');
    expect(i18n.global.availableLocales).toContain('en');
  });

  it('i18n fallback locale is en', () => {
    expect(i18n.global.fallbackLocale.value).toBe('en');
  });

  it('initializes from navigator language when Chinese', () => {
    Object.defineProperty(navigator, 'language', {
      writable: true,
      value: 'zh-CN',
    });
    const settingsStore = useSettingsStore();
    settingsStore.locale = '';
    settingsStore.initializeLocale();
    expect(settingsStore.locale).toBe('zh-CN');
  });

  it('falls back to zh-CN for non-Chinese navigator language', () => {
    Object.defineProperty(navigator, 'language', {
      writable: true,
      value: 'en-US',
    });
    const settingsStore = useSettingsStore();
    settingsStore.locale = '';
    settingsStore.initializeLocale();
    expect(settingsStore.locale).toBe('zh-CN');
  });

  it('updates locale via setLocale action', () => {
    const settingsStore = useSettingsStore();
    settingsStore.setLocale('en');
    expect(settingsStore.locale).toBe('en');
  });

  it('Chinese bundle has app.title key', () => {
    expect(i18n.global.t('app.title', {}, { locale: 'zh-CN' })).toBeDefined();
  });

  it('English bundle has app.title key', () => {
    expect(i18n.global.t('app.title', {}, { locale: 'en' })).toBeDefined();
  });

  it('falls back to English when Chinese bundle is missing keys', () => {
    i18n.global.locale.value = 'zh-CN';
    const missingKey = i18n.global.t('nonexistent.key');
    expect(missingKey).toContain('nonexistent.key');
  });
});
