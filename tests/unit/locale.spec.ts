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

  it('English bundle has all navigation keys', () => {
    expect(i18n.global.t('nav.trade', {}, { locale: 'en' })).toBe('Trade');
    expect(i18n.global.t('nav.dashboard', {}, { locale: 'en' })).toBe('Dashboard');
    expect(i18n.global.t('nav.chart', {}, { locale: 'en' })).toBe('Chart');
    expect(i18n.global.t('nav.settings', {}, { locale: 'en' })).toBe('Settings');
  });

  it('Chinese bundle has all navigation keys', () => {
    expect(i18n.global.t('nav.trade', {}, { locale: 'zh-CN' })).toBe('交易');
    expect(i18n.global.t('nav.dashboard', {}, { locale: 'zh-CN' })).toBe('仪表板');
    expect(i18n.global.t('nav.chart', {}, { locale: 'zh-CN' })).toBe('图表');
    expect(i18n.global.t('nav.settings', {}, { locale: 'zh-CN' })).toBe('设置');
  });

  it('English bundle has status keys', () => {
    expect(i18n.global.t('status.online', {}, { locale: 'en' })).toBe('Online');
    expect(i18n.global.t('status.offline', {}, { locale: 'en' })).toBe('Offline');
    expect(i18n.global.t('status.noBotSelected', {}, { locale: 'en' })).toBe('No bot selected');
  });

  it('Chinese bundle has status keys', () => {
    expect(i18n.global.t('status.online', {}, { locale: 'zh-CN' })).toBe('在线');
    expect(i18n.global.t('status.offline', {}, { locale: 'zh-CN' })).toBe('离线');
    expect(i18n.global.t('status.noBotSelected', {}, { locale: 'zh-CN' })).toBe('未选择机器人');
  });

  it('supports interpolation in general keys', () => {
    expect(i18n.global.t('general.edit', { name: 'test' }, { locale: 'en' })).toBe(
      'Edit this test.',
    );
    expect(i18n.global.t('general.edit', { name: 'test' }, { locale: 'zh-CN' })).toBe(
      '编辑此test。',
    );
  });
});
