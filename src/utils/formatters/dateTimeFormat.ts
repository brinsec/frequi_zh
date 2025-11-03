/**
 * Locale-aware date/time formatting utilities
 *
 * These functions provide a locale-aware wrapper around date formatting,
 * integrating the Intl API with the existing date-fns timezone handling.
 */

import { toDate } from 'date-fns';
import { formatDate as intlFormatDate, getIntlTimezone } from './intl';

/**
 * Format a timestamp for display with locale-aware formatting
 * @param ts Timestamp as number or Date
 * @param options Intl.DateTimeFormat options
 * @param timezone Optional timezone override
 * @returns Formatted date string
 */
export function formatTimestampLocale(
  ts: number | Date,
  options?: Intl.DateTimeFormatOptions,
  timezone?: string,
): string {
  const date = toDate(ts);
  return intlFormatDate(date, options, timezone);
}

/**
 * Format a timestamp with a standard date-time format
 * Uses locale-aware formatting with the user's timezone
 * @param ts Timestamp as number or Date
 * @param timezone Optional timezone override
 * @returns Formatted date-time string
 */
export function formatTimestampStandard(ts: number | Date, timezone?: string): string {
  return formatTimestampLocale(
    ts,
    {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    },
    timezone,
  );
}

/**
 * Format a timestamp as a date only (no time)
 * @param ts Timestamp as number or Date
 * @param timezone Optional timezone override
 * @returns Formatted date string
 */
export function formatTimestampDate(ts: number | Date, timezone?: string): string {
  return formatTimestampLocale(
    ts,
    {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    },
    timezone,
  );
}

/**
 * Format a timestamp with timezone information
 * @param ts Timestamp as number or Date
 * @param timezone Optional timezone override
 * @returns Formatted date-time string with timezone
 */
export function formatTimestampWithTimezone(ts: number | Date, timezone?: string): string {
  const tz = timezone || getIntlTimezone();
  return formatTimestampLocale(
    ts,
    {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZoneName: 'short',
    },
    tz,
  );
}

export default {
  formatTimestampLocale,
  formatTimestampStandard,
  formatTimestampDate,
  formatTimestampWithTimezone,
};
