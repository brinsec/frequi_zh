/**
 * Locale-aware formatting utilities using Intl API
 *
 * This module provides centralized locale-aware formatting for numbers and dates,
 * respecting the user's selected locale and timezone from settings.
 */

// Global locale state - will be set by the app on initialization
let currentLocale = 'en-US';
let currentTimezone = 'UTC';

/**
 * Set the global locale for formatting
 * @param locale Locale string (e.g., 'en-US', 'zh-CN')
 */
export function setLocale(locale: string) {
  currentLocale = locale;
}

/**
 * Get the current locale
 * @returns Current locale string
 */
export function getLocale(): string {
  return currentLocale;
}

/**
 * Set the global timezone for date formatting
 * @param timezone Timezone string (e.g., 'UTC', 'Asia/Shanghai')
 */
export function setIntlTimezone(timezone: string) {
  currentTimezone = timezone;
}

/**
 * Get the current timezone
 * @returns Current timezone string
 */
export function getIntlTimezone(): string {
  return currentTimezone;
}

/**
 * Format a number according to the current locale
 * @param value Number to format
 * @param options Intl.NumberFormat options
 * @returns Formatted number string
 */
export function formatNumber(value: number, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(currentLocale, options).format(value);
}

/**
 * Format a date according to the current locale and timezone
 * @param date Date to format (Date object or timestamp)
 * @param options Intl.DateTimeFormat options
 * @param timezone Optional timezone override
 * @returns Formatted date string
 */
export function formatDate(
  date: Date | number,
  options?: Intl.DateTimeFormatOptions,
  timezone?: string,
): string {
  const tz = timezone || currentTimezone;
  return new Intl.DateTimeFormat(currentLocale, {
    ...options,
    timeZone: tz,
  }).format(date);
}

/**
 * Format a number with specific precision (maximum fraction digits)
 * Removes trailing zeros and uses locale-specific formatting
 * @param value Number to format
 * @param decimals Maximum number of decimal places
 * @param useGrouping Whether to use grouping separators (default: false)
 * @returns Formatted number string
 */
export function formatPrecision(value: number, decimals: number, useGrouping = false): string {
  return formatNumber(value, {
    useGrouping,
    maximumFractionDigits: decimals,
  });
}

/**
 * Get the decimal separator for the current locale
 * @returns Decimal separator character
 */
export function getDecimalSeparator(): string {
  const formatted = formatNumber(1.1, { useGrouping: false });
  return formatted.charAt(1); // The character between 1 and 1
}

/**
 * Get the grouping separator for the current locale
 * @returns Grouping separator character
 */
export function getGroupingSeparator(): string {
  const formatted = formatNumber(1000, { useGrouping: true });
  // For most locales, the separator is at position 1
  // For some locales like zh-CN, it might be different
  return formatted.charAt(1);
}

/**
 * Format a currency value with locale-aware formatting
 * @param value Amount to format
 * @param currency Currency code (e.g., 'USD', 'EUR', 'CNY')
 * @param decimals Maximum decimal places (default: 2)
 * @returns Formatted currency string
 */
export function formatCurrency(value: number, currency: string, decimals = 2): string {
  return formatNumber(value, {
    style: 'currency',
    currency,
    maximumFractionDigits: decimals,
  });
}

/**
 * Format a percentage with locale-aware formatting
 * @param value Percentage value (0-1 range)
 * @param decimals Decimal places (default: 2)
 * @returns Formatted percentage string
 */
export function formatPercentLocale(value: number, decimals = 2): string {
  return formatNumber(value, {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export default {
  setLocale,
  getLocale,
  setIntlTimezone,
  getIntlTimezone,
  formatNumber,
  formatDate,
  formatPrecision,
  formatCurrency,
  formatPercentLocale,
  getDecimalSeparator,
  getGroupingSeparator,
};
