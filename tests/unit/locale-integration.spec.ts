import { describe, it, expect, beforeEach } from 'vitest';
import { setLocale } from '@/utils/formatters/intl';
import {
  formatPrice,
  formatDecimal,
  formatPriceCurrency,
  formatPercent,
} from '@/utils/formatters/numberformat';
import { setTimezone, timestampms, timestampmsWithTimezone } from '@/utils/formatters/timeformat';

/**
 * Integration tests for locale-aware formatting
 * These tests verify that the entire formatting system works together correctly
 */
describe('Locale Integration Tests', () => {
  beforeEach(() => {
    setLocale('en-US');
    setTimezone('UTC');
  });

  describe('Number formatting integration', () => {
    it('formats prices consistently across locales', () => {
      // Test with English
      setLocale('en-US');
      const enPrice1 = formatPrice(1234.56789, 5);
      const enPrice2 = formatDecimal(1234.56789);
      expect(enPrice1).toEqual('1234.56789');
      expect(enPrice2).toEqual('1234.57'); // 2 decimals by default

      // Test with Chinese
      setLocale('zh-CN');
      const zhPrice1 = formatPrice(1234.56789, 5);
      const zhPrice2 = formatDecimal(1234.56789);
      expect(zhPrice1).toEqual('1234.56789');
      expect(zhPrice2).toEqual('1234.57');

      // Results should be identical (no grouping)
      expect(enPrice1).toEqual(zhPrice1);
      expect(enPrice2).toEqual(zhPrice2);
    });

    it('formats currency with locale-specific symbols', () => {
      setLocale('en-US');
      const enUSDT = formatPriceCurrency(1234.56, 'USDT', 2);
      expect(enUSDT).toEqual('1234.56 USDT');

      setLocale('zh-CN');
      const zhUSDT = formatPriceCurrency(1234.56, 'USDT', 2);
      expect(zhUSDT).toEqual('1234.56 USDT');

      // Both should format the same way (custom format, not using currency symbols)
      expect(enUSDT).toEqual(zhUSDT);
    });

    it('handles very small numbers consistently', () => {
      const testNumber = 0.00000123456;

      setLocale('en-US');
      const enResult = formatPrice(testNumber, 10);

      setLocale('zh-CN');
      const zhResult = formatPrice(testNumber, 10);

      expect(enResult).toEqual(zhResult);
      expect(enResult).toMatch(/0\.0000012/);
    });

    it('handles very large numbers consistently', () => {
      const testNumber = 1234567890.12345;

      setLocale('en-US');
      const enResult = formatPrice(testNumber, 5);

      setLocale('zh-CN');
      const zhResult = formatPrice(testNumber, 5);

      expect(enResult).toEqual(zhResult);
      expect(enResult).toEqual('1234567890.12345');
    });
  });

  describe('Date/time formatting integration', () => {
    const testTimestamp = 1651057500000; // 2022-04-27T11:05:00+00:00

    it('formats timestamps consistently with timezone changes', () => {
      setTimezone('UTC');
      const utcTime = timestampms(testTimestamp);
      expect(utcTime).toEqual('2022-04-27 11:05:00');

      setTimezone('CET');
      const cetTime = timestampms(testTimestamp);
      expect(cetTime).toEqual('2022-04-27 13:05:00');

      // Reset
      setTimezone('UTC');
    });

    it('formats timestamps with timezone indicator', () => {
      setTimezone('UTC');
      const withTZ = timestampmsWithTimezone(testTimestamp);
      expect(withTZ).toContain('2022-04-27 11:05:00');
      expect(withTZ).toContain('UTC');
    });

    it('maintains timezone consistency after locale changes', () => {
      setTimezone('Asia/Shanghai');
      setLocale('zh-CN');

      // Timezone should remain set correctly
      const time1 = timestampms(testTimestamp);

      setLocale('en-US');
      const time2 = timestampms(testTimestamp);

      // Times should be the same regardless of locale (using same timezone)
      expect(time1).toEqual(time2);
    });
  });

  describe('Mixed formatting scenarios', () => {
    it('handles a typical trade display scenario', () => {
      setLocale('en-US');
      setTimezone('UTC');

      const price = formatPrice(45123.456789, 8);
      const profit = formatPercent(0.0523, 2);
      const currency = formatPriceCurrency(45123.456789, 'USDT', 2);
      const timestamp = timestampms(1651057500000);

      expect(price).toEqual('45123.456789');
      expect(profit).toEqual('5.23%');
      expect(currency).toEqual('45123.46 USDT');
      expect(timestamp).toEqual('2022-04-27 11:05:00');
    });

    it('handles Chinese locale trade display', () => {
      setLocale('zh-CN');
      setTimezone('Asia/Shanghai');

      const price = formatPrice(45123.456789, 8);
      const profit = formatPercent(0.0523, 2);
      const currency = formatPriceCurrency(45123.456789, 'USDT', 2);
      const timestamp = timestampms(1651057500000);

      expect(price).toEqual('45123.456789');
      expect(profit).toEqual('5.23%');
      expect(currency).toEqual('45123.46 USDT');
      // Shanghai is UTC+8, so should be 8 hours ahead
      expect(timestamp).toEqual('2022-04-27 19:05:00');
    });

    it('handles null/undefined values gracefully', () => {
      setLocale('en-US');

      expect(formatPrice(null)).toEqual('N/A');
      expect(formatDecimal(null)).toEqual('N/A');
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      expect(formatPercent(null as any)).toEqual('');

      setLocale('zh-CN');

      expect(formatPrice(null)).toEqual('N/A');
      expect(formatDecimal(null)).toEqual('N/A');
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      expect(formatPercent(null as any)).toEqual('');
    });
  });

  describe('Locale switching behavior', () => {
    it('switches locales without losing data', () => {
      const testValue = 9876.54321;

      // Start with English
      setLocale('en-US');
      const result1 = formatPrice(testValue, 5);

      // Switch to Chinese
      setLocale('zh-CN');
      const result2 = formatPrice(testValue, 5);

      // Switch back to English
      setLocale('en-US');
      const result3 = formatPrice(testValue, 5);

      // All should be identical
      expect(result1).toEqual('9876.54321');
      expect(result2).toEqual('9876.54321');
      expect(result3).toEqual('9876.54321');
      expect(result1).toEqual(result2);
      expect(result1).toEqual(result3);
    });

    it('maintains precision settings across locale changes', () => {
      const testValue = 0.123456789;

      setLocale('en-US');
      const en3 = formatPrice(testValue, 3);
      const en6 = formatPrice(testValue, 6);

      setLocale('zh-CN');
      const zh3 = formatPrice(testValue, 3);
      const zh6 = formatPrice(testValue, 6);

      expect(en3).toEqual('0.123');
      expect(en6).toEqual('0.123457');
      expect(zh3).toEqual('0.123');
      expect(zh6).toEqual('0.123457');
    });
  });

  describe('Edge cases', () => {
    it('handles zero values', () => {
      setLocale('en-US');
      expect(formatPrice(0, 2)).toEqual('0');
      expect(formatDecimal(0)).toEqual('0');

      setLocale('zh-CN');
      expect(formatPrice(0, 2)).toEqual('0');
      expect(formatDecimal(0)).toEqual('0');
    });

    it('handles negative values', () => {
      setLocale('en-US');
      const enNeg = formatPrice(-1234.56, 2);
      expect(enNeg).toEqual('-1234.56');

      setLocale('zh-CN');
      const zhNeg = formatPrice(-1234.56, 2);
      expect(zhNeg).toEqual('-1234.56');
    });

    it('handles scientific notation input', () => {
      setLocale('en-US');
      const en = formatPrice(1.23e-8, 10);

      setLocale('zh-CN');
      const zh = formatPrice(1.23e-8, 10);

      expect(en).toEqual(zh);
      expect(en).toMatch(/0\.0000000123/);
    });
  });
});
