import { useI18n } from 'vue-i18n';
import { computed } from 'vue';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useLocale(): any {
  const i18n = useI18n();

  const currentLocale = computed({
    get: () => i18n.locale.value,
    set: (locale: string) => {
      i18n.locale.value = locale;
      localStorage.setItem('ftLanguage', locale);
      document.documentElement.lang = locale;
    },
  });

  const setLocale = (locale: string) => {
    currentLocale.value = locale;
  };

  const t = i18n.t;

  return {
    currentLocale,
    setLocale,
    t,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    i18n: i18n as any,
  };
}
