import { describe, it, expect, beforeEach } from 'vitest';
import {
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
} from '@/utils/formatters/intl';

describe('intl.ts', () => {
  beforeEach(() => {
    // Reset to defaults
    setLocale('en-US');
    setIntlTimezone('UTC');
  });

  describe('Locale management', () => {
    it('sets and gets locale correctly', () => {
      expect(getLocale()).toEqual('en-US');
      setLocale('zh-CN');
      expect(getLocale()).toEqual('zh-CN');
    });

    it('sets and gets timezone correctly', () => {
      expect(getIntlTimezone()).toEqual('UTC');
      setIntlTimezone('Asia/Shanghai');
      expect(getIntlTimezone()).toEqual('Asia/Shanghai');
    });
  });

  describe('Number formatting', () => {
    it('formats numbers with en-US locale', () => {
      setLocale('en-US');
      expect(formatNumber(1234.56, { useGrouping: true })).toEqual('1,234.56');
      expect(formatNumber(1234.56, { useGrouping: false })).toEqual('1234.56');
    });

    it('formats numbers with zh-CN locale', () => {
      setLocale('zh-CN');
      // Chinese locale uses comma for grouping and period for decimal
      const formatted = formatNumber(1234.56, { useGrouping: true });
      expect(formatted).toEqual('1,234.56');
    });

    it('formats precision correctly', () => {
      setLocale('en-US');
      expect(formatPrecision(5123.5123512, 8, false)).toEqual('5123.5123512');
      expect(formatPrecision(5123.5123512, 3, false)).toEqual('5123.512');
      expect(formatPrecision(5123.512000000001, 8, false)).toEqual('5123.512');
    });

    it('formats precision with zh-CN locale', () => {
      setLocale('zh-CN');
      expect(formatPrecision(5123.5123512, 8, false)).toEqual('5123.5123512');
      expect(formatPrecision(5123.5123512, 3, false)).toEqual('5123.512');
    });

    it('formats very small numbers correctly', () => {
      setLocale('en-US');
      expect(formatPrecision(2.701e-9, 11, false)).toEqual('0.0000000027');
      expect(formatPrecision(0.001, 3, false)).toEqual('0.001');
      expect(formatPrecision(0.0019, 3, false)).toEqual('0.002');
    });
  });

  describe('Decimal and grouping separators', () => {
    it('gets correct separators for en-US', () => {
      setLocale('en-US');
      expect(getDecimalSeparator()).toEqual('.');
      expect(getGroupingSeparator()).toEqual(',');
    });

    it('gets correct separators for zh-CN', () => {
      setLocale('zh-CN');
      expect(getDecimalSeparator()).toEqual('.');
      // Chinese uses comma for grouping like English
      expect(getGroupingSeparator()).toEqual(',');
    });
  });

  describe('Currency formatting', () => {
    it('formats currency with en-US locale', () => {
      setLocale('en-US');
      const formatted = formatCurrency(1234.56, 'USD', 2);
      expect(formatted).toContain('1,234.56');
      expect(formatted).toContain('$');
    });

    it('formats currency with zh-CN locale', () => {
      setLocale('zh-CN');
      const formatted = formatCurrency(1234.56, 'CNY', 2);
      expect(formatted).toContain('1,234.56');
      expect(formatted).toContain('¥');
    });
  });

  describe('Percentage formatting', () => {
    it('formats percentages with en-US locale', () => {
      setLocale('en-US');
      expect(formatPercentLocale(0.5, 2)).toEqual('50.00%');
      expect(formatPercentLocale(0.123456, 3)).toEqual('12.346%');
    });

    it('formats percentages with zh-CN locale', () => {
      setLocale('zh-CN');
      const formatted = formatPercentLocale(0.5, 2);
      expect(formatted).toContain('50');
      expect(formatted).toContain('%');
    });
  });

  describe('Date formatting', () => {
    const testTimestamp = 1651057500000; // 2022-04-27T11:05:00+00:00

    it('formats dates with en-US locale and UTC timezone', () => {
      setLocale('en-US');
      setIntlTimezone('UTC');
      const formatted = formatDate(testTimestamp, {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      expect(formatted).toContain('2022');
      expect(formatted).toContain('04');
      expect(formatted).toContain('27');
    });

    it('formats dates with zh-CN locale and UTC timezone', () => {
      setLocale('zh-CN');
      setIntlTimezone('UTC');
      const formatted = formatDate(testTimestamp, {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      expect(formatted).toContain('2022');
    });

    it('respects timezone parameter', () => {
      setLocale('en-US');
      setIntlTimezone('UTC');
      const utcFormatted = formatDate(
        testTimestamp,
        {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        },
        'UTC',
      );
      const shanghaiFormatted = formatDate(
        testTimestamp,
        {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        },
        'Asia/Shanghai',
      );
      // These should be different due to timezone difference
      expect(utcFormatted).not.toEqual(shanghaiFormatted);
    });

    it('uses global timezone when no override provided', () => {
      setLocale('en-US');
      setIntlTimezone('Asia/Shanghai');
      const formatted = formatDate(testTimestamp, {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });
      // Should use Asia/Shanghai timezone
      expect(formatted).toContain('2022');
    });
  });
});
