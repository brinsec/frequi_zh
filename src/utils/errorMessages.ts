/**
 * Central error message mapping utility
 *
 * This module provides utilities for translating error messages from the backend
 * to i18n translation keys. It handles both direct error codes and contextual
 * error scenarios.
 */

import { i18n } from '@/i18n';

const { t } = i18n.global;

/**
 * Maps backend error codes or HTTP status codes to i18n translation keys
 */
export const ERROR_CODE_MAP: Record<string, string> = {
  // HTTP status codes
  401: 'errors.http.unauthorized',
  403: 'errors.http.forbidden',
  404: 'errors.http.notFound',
  408: 'errors.http.timeout',
  500: 'errors.http.serverError',
  502: 'errors.http.badGateway',
  503: 'errors.http.serviceUnavailable',

  // Bot-specific error codes
  bot_offline: 'errors.bot.offline',
  connection_failed: 'errors.bot.connectionFailed',
  login_failed: 'errors.bot.loginFailed',
  api_error: 'errors.bot.apiError',
};

/**
 * Get translated error message from error code
 */
export function getErrorMessage(
  errorCode: string | number,
  params?: Record<string, unknown>,
): string {
  const key = ERROR_CODE_MAP[errorCode] ?? 'errors.general.unknown';
  return t(key, params ?? {});
}

/**
 * Get error message from Axios error response
 */
export function getAxiosErrorMessage(error: unknown): string {
  if (!error || typeof error !== 'object') {
    return t('errors.general.unknown');
  }

  const axiosError = error as {
    response?: { status?: number; data?: { detail?: string; error?: string } };
    message?: string;
    code?: string;
  };

  // Check for specific error details from backend first (they are more specific)
  const detail = axiosError.response?.data?.detail;
  const errorMsg = axiosError.response?.data?.error;

  if (detail) {
    return detail;
  }

  if (errorMsg) {
    return errorMsg;
  }

  // Check for response status
  if (axiosError.response?.status) {
    const statusKey = ERROR_CODE_MAP[axiosError.response.status];
    if (statusKey) {
      return t(statusKey);
    }
  }

  // Network errors
  if (axiosError.code === 'ECONNABORTED') {
    return t('errors.http.timeout');
  }

  if (axiosError.code === 'ERR_NETWORK') {
    return t('errors.general.network');
  }

  return t('errors.general.unknown');
}

/**
 * Get validation error message
 */
export function getValidationError(field: string): string {
  const key = `errors.validation.${field}`;
  // Try specific field validation error, fallback to generic required message
  if (i18n.global.te(key)) {
    return t(key);
  }
  return t('errors.validation.required');
}
