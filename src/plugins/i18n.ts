/**
 * Vue I18n Plugin Configuration
 *
 * This module configures and exports the Vue I18n instance for internationalization.
 * Locale resources are organized by language code and namespace (common, errors, tooltips).
 *
 * @see src/locales/README.md for locale directory structure and usage guidelines
 */
import { createI18n } from 'vue-i18n';

import enCommon from '@/locales/en/common.json';
import enErrors from '@/locales/en/errors.json';
import enTooltips from '@/locales/en/tooltips.json';
import zhCNCommon from '@/locales/zh-CN/common.json';
import zhCNErrors from '@/locales/zh-CN/errors.json';
import zhCNTooltips from '@/locales/zh-CN/tooltips.json';

const messages = {
  en: {
    common: enCommon,
    errors: enErrors,
    tooltips: enTooltips,
  },
  'zh-CN': {
    common: zhCNCommon,
    errors: zhCNErrors,
    tooltips: zhCNTooltips,
  },
};

const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages,
  globalInjection: true,
  missingWarn: import.meta.env.DEV,
  fallbackWarn: import.meta.env.DEV,
});

if (import.meta.env.DEV) {
  console.log('[i18n] Available locales:', Object.keys(messages));
  console.log('[i18n] Available messages for en:', Object.keys(messages.en));
  console.log('[i18n] Sample message keys:', Object.keys(messages.en.common));
}

export default i18n;
