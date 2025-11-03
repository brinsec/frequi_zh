import { describe, it, expect, beforeEach, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { showAlert, useAlertForBot } from '@/utils/alerts';
import { useAlertsStore } from '@/stores/alertsStore';
import { i18n } from '@/i18n';

vi.mock('@primevue/core/usetoast', () => ({
  default: () => ({
    add: vi.fn(),
  }),
}));

describe('alerts.ts', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    i18n.global.locale.value = 'en';
  });

  describe('showAlert', () => {
    it('should show alert with plain text message', () => {
      const alertStore = useAlertsStore();
      const addAlertSpy = vi.spyOn(alertStore, 'addAlert');

      showAlert('Plain text message', 'warn');

      expect(addAlertSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Plain text message',
          severity: 'warn',
        }),
      );
    });

    it('should translate message when translation key is provided', () => {
      const alertStore = useAlertsStore();
      const addAlertSpy = vi.spyOn(alertStore, 'addAlert');

      showAlert('errors.bot.connectionFailed', 'error');

      expect(addAlertSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Failed to connect to bot',
          severity: 'error',
        }),
      );
    });

    it('should interpolate parameters in translated message', () => {
      const alertStore = useAlertsStore();
      const addAlertSpy = vi.spyOn(alertStore, 'addAlert');

      showAlert('errors.lock.deleteSuccess', 'success', '', { lockid: '12345' });

      expect(addAlertSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Deleted Lock 12345.',
        }),
      );
    });

    it('should include bot name in title', () => {
      const alertStore = useAlertsStore();
      const addAlertSpy = vi.spyOn(alertStore, 'addAlert');

      showAlert('Test message', 'warn', 'MyBot');

      expect(addAlertSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'Bot: MyBot',
        }),
      );
    });

    it('should use default title when no bot name provided', () => {
      const alertStore = useAlertsStore();
      const addAlertSpy = vi.spyOn(alertStore, 'addAlert');

      showAlert('Test message', 'warn');

      expect(addAlertSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'Notification',
        }),
      );
    });

    it('should default to warn severity', () => {
      const alertStore = useAlertsStore();
      const addAlertSpy = vi.spyOn(alertStore, 'addAlert');

      showAlert('Test message');

      expect(addAlertSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          severity: 'warn',
        }),
      );
    });
  });

  describe('useAlertForBot', () => {
    it('should create bot-specific alert helper', () => {
      const alertStore = useAlertsStore();
      const addAlertSpy = vi.spyOn(alertStore, 'addAlert');

      const { showAlert: showBotAlert } = useAlertForBot('TestBot');
      showBotAlert('Test message', 'info');

      expect(addAlertSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Test message',
          title: 'Bot: TestBot',
          severity: 'info',
        }),
      );
    });

    it('should support translation keys in bot alert', () => {
      const alertStore = useAlertsStore();
      const addAlertSpy = vi.spyOn(alertStore, 'addAlert');

      const { showAlert: showBotAlert } = useAlertForBot('TestBot');
      showBotAlert('errors.bot.startFailed', 'error');

      expect(addAlertSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Error starting bot.',
          title: 'Bot: TestBot',
          severity: 'error',
        }),
      );
    });

    it('should support parameters in bot alert', () => {
      const alertStore = useAlertsStore();
      const addAlertSpy = vi.spyOn(alertStore, 'addAlert');

      const { showAlert: showBotAlert } = useAlertForBot('TestBot');
      showBotAlert('errors.trade.exitSuccess', 'success', { tradeid: '98765' });

      expect(addAlertSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Exit order for 98765 created',
          title: 'Bot: TestBot',
        }),
      );
    });
  });

  describe('Chinese locale', () => {
    beforeEach(() => {
      i18n.global.locale.value = 'zh-CN';
    });

    it('should translate to Chinese when locale is set', () => {
      const alertStore = useAlertsStore();
      const addAlertSpy = vi.spyOn(alertStore, 'addAlert');

      showAlert('errors.bot.connectionFailed', 'error');

      expect(addAlertSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          message: '连接机器人失败',
        }),
      );
    });

    it('should interpolate in Chinese', () => {
      const alertStore = useAlertsStore();
      const addAlertSpy = vi.spyOn(alertStore, 'addAlert');

      showAlert('errors.lock.deleteFailed', 'error', '', { lockid: '12345' });

      expect(addAlertSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          message: '删除锁 12345 失败',
        }),
      );
    });
  });

  describe('Fallback behavior', () => {
    it('should show original text if not a translation key', () => {
      const alertStore = useAlertsStore();
      const addAlertSpy = vi.spyOn(alertStore, 'addAlert');

      showAlert('This is not a translation key', 'info');

      expect(addAlertSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'This is not a translation key',
        }),
      );
    });

    it('should handle missing translation gracefully', () => {
      const alertStore = useAlertsStore();
      const addAlertSpy = vi.spyOn(alertStore, 'addAlert');

      // Use a key that doesn't exist
      showAlert('errors.nonexistent.key', 'error');

      // Should not throw, might show key or fallback
      expect(addAlertSpy).toHaveBeenCalled();
    });
  });
});
