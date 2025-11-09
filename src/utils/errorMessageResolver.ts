/**
 * Resolves error messages from i18n with fallback support
 * @param i18n The i18n instance
 * @param key The message key
 * @param fallback The fallback message if key not found
 * @returns The resolved message
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function resolveErrorMessage(i18n: any, key: string, fallback?: string): string {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const message = (i18n.global.t as any)(key) as string;
    // Check if translation actually exists (not the key itself)
    if (message && message !== key) {
      return message;
    }
  } catch {
    // If i18n fails, use fallback
  }

  return fallback || key;
}

/**
 * Gets a translated message with nested key support
 * @param i18n The i18n instance
 * @param path The dot-separated path to the message (e.g., 'login.title')
 * @param fallback The fallback message if path not found
 * @returns The resolved message
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getTranslatedMessage(i18n: any, path: string, fallback?: string): string {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const message = (i18n.global.t as any)(path) as string;
    if (message && message !== path) {
      return message;
    }
  } catch {
    // If i18n fails, use fallback
  }

  return fallback || path;
}
