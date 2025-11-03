import type { AlertSeverity } from '@/types/alertTypes';
import { i18n } from '@/i18n';

/**
 * Show alert message with optional translation support
 * @param message - Translation key (e.g., 'errors.bot.connectionFailed') or plain text message
 * @param severity - Alert severity level
 * @param bot - Bot name to display in alert title
 * @param params - Parameters for i18n interpolation
 */
export function showAlert(
  message: string,
  severity: AlertSeverity = 'warn',
  bot: string = '',
  params?: Record<string, unknown>,
) {
  const alertStore = useAlertsStore();
  const { t, te } = i18n.global;

  // Check if message is a translation key
  const translatedMessage = te(message) ? t(message, params ?? {}) : message;

  alertStore.addAlert({
    message: translatedMessage,
    title: `${bot ? 'Bot: ' + bot : 'Notification'}`,
    severity,
    timeout: 5000,
  });
}

/**
 * Create a bot-specific alert helper
 */
export function useAlertForBot(botName: string) {
  return {
    showAlert: (message: string, severity: AlertSeverity = 'warn', params?: Record<string, unknown>) => {
      showAlert(message, severity, botName, params);
    },
  };
}

export type ShowAlertType = typeof showAlert;
