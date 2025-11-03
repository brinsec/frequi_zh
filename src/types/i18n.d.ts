import type { DefineLocaleMessage } from 'vue-i18n';

declare module 'vue-i18n' {
  export interface DefineLocaleMessage {
    common: {
      app: {
        name: string;
        title: string;
      };
      nav: {
        trade: string;
        dashboard: string;
        chart: string;
        logs: string;
        settings: string;
        backtest: string;
        downloadData: string;
        pairlistConfig: string;
        openTrades: string;
        history: string;
        pairlist: string;
        balance: string;
      };
      menu: {
        version: string;
        settings: string;
        lockLayout: string;
        resetLayout: string;
        logout: string;
      };
      actions: {
        close: string;
        cancel: string;
        save: string;
        edit: string;
        delete: string;
        confirm: string;
        reset: string;
      };
      status: {
        online: string;
        offline: string;
        noBot: string;
      };
      theme: {
        toggleNight: string;
      };
    };
    errors: {
      general: {
        unknown: string;
        network: string;
        notFound: string;
        unauthorized: string;
        forbidden: string;
      };
      bot: {
        connectionFailed: string;
        loginExpired: string;
      };
      validation: {
        required: string;
        invalid: string;
      };
    };
    tooltips: {
      bot: {
        online: string;
        offline: string;
        autoRefresh: string;
        editBot: string;
        deleteBot: string;
        loginAgain: string;
      };
      layout: {
        resetLayout: string;
        lockLayout: string;
      };
      theme: {
        toggleNightMode: string;
      };
      confirmDialog: {
        deactivated: string;
      };
    };
  }
}

declare module '*.json' {
  const value: DefineLocaleMessage;
  export default value;
}
