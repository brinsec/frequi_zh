/**
 * Syncs locale state from localStorage to application
 * @returns The synced locale code
 */
export function syncLocaleFromStorage(): string {
  const savedLocale = localStorage.getItem('ftLanguage') || 'en';
  document.documentElement.lang = savedLocale;
  return savedLocale;
}

/**
 * Syncs locale to localStorage and DOM
 * @param locale The locale code to sync
 */
export function syncLocaleToStorage(locale: string): void {
  localStorage.setItem('ftLanguage', locale);
  document.documentElement.lang = locale;
}

/**
 * Gets the current applied locale
 * @returns The current locale code
 */
export function getCurrentLocale(): string {
  return localStorage.getItem('ftLanguage') || 'en';
}
