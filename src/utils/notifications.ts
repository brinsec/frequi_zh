import type { FTWsMessage } from '@/types/wsMessageTypes';
import { FtWsMessageTypes } from '@/types/wsMessageTypes';

export function showNotification(msg: FTWsMessage, botname: string) {
  const settingsStore = useSettingsStore();
  if (settingsStore.notifications && settingsStore.notifications[msg.type]) {
    switch (msg.type) {
      case FtWsMessageTypes.entryFill:
        console.log('entryFill', msg);
        showAlert('errors.notification.entryFill', 'success', botname, {
          pair: msg.pair,
          direction: msg.direction,
          open_rate: msg.open_rate,
        });
        break;
      case FtWsMessageTypes.exitFill:
        console.log('exitFill', msg);
        showAlert('errors.notification.exitFill', 'success', botname, {
          pair: msg.pair,
          direction: msg.direction,
          open_rate: msg.open_rate,
        });
        break;
      case FtWsMessageTypes.exitCancel:
        console.log('exitCancel', msg);
        showAlert('errors.notification.exitCancel', 'warn', botname, {
          pair: msg.pair,
          reason: msg.reason,
        });
        break;
      case FtWsMessageTypes.entryCancel:
        console.log('entryCancel', msg);
        showAlert('errors.notification.entryCancel', 'warn', botname, {
          pair: msg.pair,
          reason: msg.reason,
        });
        break;
    }
  } else {
    console.log(`${botname}: Message ${msg.type} not shown.`);
  }
}
