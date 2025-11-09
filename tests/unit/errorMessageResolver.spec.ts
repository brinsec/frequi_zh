import { resolveErrorMessage, getTranslatedMessage } from '@/utils/errorMessageResolver';
import { createI18n } from 'vue-i18n';
import { describe, it, expect } from 'vitest';

const mockMessages = {
  en: {
    login: {
      title: 'Freqtrade bot Login',
      failed: 'Login failed.',
    },
    common: {
      noBotSelected: 'No bot selected',
    },
  },
  'zh-CN': {
    login: {
      title: 'Freqtrade机器人登录',
      failed: '登录失败。',
    },
    common: {
      noBotSelected: '未选择机器人',
    },
  },
};

describe('errorMessageResolver.ts', () => {
  describe('resolveErrorMessage', () => {
    it('should resolve error message in English', () => {
      const i18n = createI18n({
        legacy: false,
        locale: 'en',
        fallbackLocale: 'en',
        messages: mockMessages,
      });

      const message = resolveErrorMessage(i18n, 'login.failed');
      expect(message).toBe('Login failed.');
    });

    it('should resolve error message in Chinese', () => {
      const i18n = createI18n({
        legacy: false,
        locale: 'zh-CN',
        fallbackLocale: 'en',
        messages: mockMessages,
      });

      const message = resolveErrorMessage(i18n, 'login.failed');
      expect(message).toBe('登录失败。');
    });

    it('should return fallback if key not found', () => {
      const i18n = createI18n({
        legacy: false,
        locale: 'en',
        fallbackLocale: 'en',
        messages: mockMessages,
      });

      const message = resolveErrorMessage(i18n, 'nonexistent.key', 'Default message');
      expect(message).toBe('Default message');
    });

    it('should return key if no fallback and key not found', () => {
      const i18n = createI18n({
        legacy: false,
        locale: 'en',
        fallbackLocale: 'en',
        messages: mockMessages,
      });

      const message = resolveErrorMessage(i18n, 'nonexistent.key');
      expect(message).toBe('nonexistent.key');
    });
  });

  describe('getTranslatedMessage', () => {
    it('should get translated message with nested key', () => {
      const i18n = createI18n({
        legacy: false,
        locale: 'en',
        fallbackLocale: 'en',
        messages: mockMessages,
      });

      const message = getTranslatedMessage(i18n, 'login.title');
      expect(message).toBe('Freqtrade bot Login');
    });

    it('should handle Chinese translations', () => {
      const i18n = createI18n({
        legacy: false,
        locale: 'zh-CN',
        fallbackLocale: 'en',
        messages: mockMessages,
      });

      const message = getTranslatedMessage(i18n, 'login.title');
      expect(message).toBe('Freqtrade机器人登录');
    });

    it('should return fallback if path not found', () => {
      const i18n = createI18n({
        legacy: false,
        locale: 'en',
        fallbackLocale: 'en',
        messages: mockMessages,
      });

      const message = getTranslatedMessage(i18n, 'deep.nested.path', 'Fallback message');
      expect(message).toBe('Fallback message');
    });

    it('should return path if no fallback and not found', () => {
      const i18n = createI18n({
        legacy: false,
        locale: 'en',
        fallbackLocale: 'en',
        messages: mockMessages,
      });

      const message = getTranslatedMessage(i18n, 'nonexistent.path');
      expect(message).toBe('nonexistent.path');
    });
  });
});
