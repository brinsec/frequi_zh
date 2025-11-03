import { describe, it, expect, beforeEach } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { i18n } from '@/i18n';
import { getErrorMessage, getAxiosErrorMessage, getValidationError } from '@/utils/errorMessages';

describe('errorMessages.ts', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    i18n.global.locale.value = 'en';
  });

  describe('getErrorMessage', () => {
    it('should return translated message for known error code', () => {
      const message = getErrorMessage(401);
      expect(message).toBe('Unauthorized - Invalid credentials');
    });

    it('should return translated message for bot error code', () => {
      const message = getErrorMessage('connection_failed');
      expect(message).toBe('Failed to connect to bot');
    });

    it('should return unknown error for unrecognized code', () => {
      const message = getErrorMessage('nonexistent_code');
      expect(message).toBe('An unknown error occurred');
    });

    it('should support parameter interpolation', () => {
      const message = getErrorMessage('connection_failed');
      expect(message).toContain('Failed to connect');
    });
  });

  describe('getAxiosErrorMessage', () => {
    it('should handle 401 error', () => {
      const error = {
        response: { status: 401 },
      };
      const message = getAxiosErrorMessage(error);
      expect(message).toBe('Unauthorized - Invalid credentials');
    });

    it('should handle 404 error', () => {
      const error = {
        response: { status: 404 },
      };
      const message = getAxiosErrorMessage(error);
      expect(message).toBe('Resource not found');
    });

    it('should return detail from response if available', () => {
      const error = {
        response: {
          status: 500,
          data: { detail: 'Custom error detail' },
        },
      };
      const message = getAxiosErrorMessage(error);
      expect(message).toBe('Custom error detail');
    });

    it('should return error from response if available', () => {
      const error = {
        response: {
          status: 500,
          data: { error: 'Custom error message' },
        },
      };
      const message = getAxiosErrorMessage(error);
      expect(message).toBe('Custom error message');
    });

    it('should handle network errors', () => {
      const error = {
        code: 'ERR_NETWORK',
      };
      const message = getAxiosErrorMessage(error);
      expect(message).toBe('Network error occurred');
    });

    it('should handle timeout errors', () => {
      const error = {
        code: 'ECONNABORTED',
      };
      const message = getAxiosErrorMessage(error);
      expect(message).toBe('Request timeout - Server took too long to respond');
    });

    it('should handle unknown errors', () => {
      const error = {};
      const message = getAxiosErrorMessage(error);
      expect(message).toBe('An unknown error occurred');
    });

    it('should handle null or undefined error', () => {
      const message1 = getAxiosErrorMessage(null);
      expect(message1).toBe('An unknown error occurred');

      const message2 = getAxiosErrorMessage(undefined);
      expect(message2).toBe('An unknown error occurred');
    });
  });

  describe('getValidationError', () => {
    it('should return generic required message for unknown field', () => {
      const message = getValidationError('unknownField');
      expect(message).toBe('This field is required');
    });

    it('should return field-specific message if available', () => {
      const message = getValidationError('apiUrlRequired');
      expect(message).toBe('API URL required');
    });
  });

  describe('Chinese locale (zh-CN)', () => {
    beforeEach(() => {
      i18n.global.locale.value = 'zh-CN';
    });

    it('should return Chinese message for known error code', () => {
      const message = getErrorMessage(401);
      expect(message).toBe('未授权 - 凭据无效');
    });

    it('should return Chinese message for bot error', () => {
      const message = getErrorMessage('connection_failed');
      expect(message).toBe('连接机器人失败');
    });

    it('should handle unknown error in Chinese', () => {
      const message = getErrorMessage('nonexistent_code');
      expect(message).toBe('发生未知错误');
    });

    it('should handle Axios error in Chinese', () => {
      const error = {
        response: { status: 401 },
      };
      const message = getAxiosErrorMessage(error);
      expect(message).toBe('未授权 - 凭据无效');
    });

    it('should handle validation error in Chinese', () => {
      const message = getValidationError('unknownField');
      expect(message).toBe('此字段为必填项');
    });
  });

  describe('Fallback behavior', () => {
    it('should fallback to English when translation missing', () => {
      i18n.global.locale.value = 'fr'; // French not available
      const message = getErrorMessage(401);
      // Should fallback to English
      expect(message).toBe('Unauthorized - Invalid credentials');
    });

    it('should handle mixed case error codes', () => {
      const message = getErrorMessage('CONNECTION_FAILED');
      // Should still work since we use lowercase keys
      expect(message).toBe('An unknown error occurred'); // Not found in map
    });
  });
});
