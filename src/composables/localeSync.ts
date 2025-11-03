import { watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useSettingsStore } from '@/stores/settings';

export function useLocaleSync() {
  const { locale: i18nLocale } = useI18n();
  const settingsStore = useSettingsStore();

  settingsStore.initializeLocale();

  i18nLocale.value = settingsStore.locale;

  watch(
    () => settingsStore.locale,
    (newLocale) => {
      i18nLocale.value = newLocale;
    },
  );

  return {
    locale: computed(() => settingsStore.locale),
    setLocale: (newLocale: string) => settingsStore.setLocale(newLocale),
  };
}
