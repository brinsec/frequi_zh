/* Global constants injected by Vite */
declare const __COMMIT_HASH__: string;

/* Provide Type for Vite's import.meta.env structure */
interface ImportMetaEnv extends Readonly<Record<string, string>> {
  readonly BASE_URL: string;
  readonly MODE: string;
  readonly PROD: boolean;
  readonly DEV: boolean;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Augment Vue types for i18n global injection
import type { Composer } from 'vue-i18n';

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $t: Composer['t'];
    $d: Composer['d'];
    $n: Composer['n'];
    $tm: Composer['tm'];
    $te: Composer['te'];
  }
}
