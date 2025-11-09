import { createI18n } from 'vue-i18n';
import en from '@/locales/en.json';
import zhCN from '@/locales/zh-CN.json';

export type MessageSchema = typeof en;

const i18n = createI18n<{ message: MessageSchema }, 'en' | 'zh-CN'>({
  legacy: false,
  locale: localStorage.getItem('ftLanguage') || 'en',
  fallbackLocale: 'en',
  messages: {
    en,
    'zh-CN': zhCN,
  },
});

export default i18n;
