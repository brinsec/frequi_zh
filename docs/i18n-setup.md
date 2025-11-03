# Internationalization (i18n) Setup

This document describes the vue-i18n setup for the Freqtrade UI application.

## Overview

The application uses **vue-i18n v9** for internationalization with the Composition API mode. The i18n infrastructure is fully configured but not yet wired into the app (pending future integration).

## Dependencies

- **Runtime**: `vue-i18n@^9.14.1`
- **Build tooling**: `@intlify/unplugin-vue-i18n@^5.2.0`

## Directory Structure

```
src/
├── locales/
│   ├── README.md          # Locale documentation and guidelines
│   ├── en/                # English (source language)
│   │   ├── common.json    # Common UI strings (navigation, actions, status)
│   │   ├── errors.json    # Error messages
│   │   └── tooltips.json  # Tooltip texts
│   └── zh-CN/             # Chinese (Simplified)
│       ├── common.json
│       ├── errors.json
│       └── tooltips.json
├── plugins/
│   ├── i18n.ts            # i18n plugin configuration (exports createI18n instance)
│   └── i18n.test.ts       # Unit tests for i18n setup
└── types/
    └── i18n.d.ts          # TypeScript type definitions for i18n
```

## Configuration

### Vite Configuration

The `@intlify/unplugin-vue-i18n` plugin is registered in `vite.config.ts`:

```typescript
VueI18nPlugin({
  include: [resolve(__dirname, './src/locales/**/*.json')],
  strictMessage: false,
  escapeHtml: false,
})
```

This configuration:
- Watches all JSON files in `src/locales/` for changes (HMR support)
- Pre-compiles messages at build time for performance
- Automatically reloads locale files during development

### TypeScript Configuration

`tsconfig.app.json` has been updated to:
- Enable `resolveJsonModule: true` for importing JSON files
- Include type definitions from `src/types/i18n.d.ts`

### Auto-Import Configuration

The `vue-i18n` composables (like `useI18n`) are automatically imported via `unplugin-auto-import`, so no manual imports are needed in components.

## i18n Plugin Configuration

The i18n instance is configured in `src/plugins/i18n.ts`:

```typescript
const i18n = createI18n({
  legacy: false,              // Use Composition API mode
  locale: 'en',               // Default locale
  fallbackLocale: 'en',       // Fallback locale
  messages,                   // Locale messages
  globalInjection: true,      // Enable $t() global function
  missingWarn: import.meta.env.DEV,    // Warn about missing keys in dev
  fallbackWarn: import.meta.env.DEV,   // Warn about fallbacks in dev
});
```

## Usage Examples

### In Vue Components (Composition API)

```vue
<script setup lang="ts">
// useI18n is auto-imported
const { t } = useI18n();
</script>

<template>
  <button>{{ t('common.actions.save') }}</button>
  <span>{{ t('errors.general.unknown') }}</span>
</template>
```

### Using Global $t Function

```vue
<template>
  <button>{{ $t('common.actions.cancel') }}</button>
  <div :title="$t('tooltips.bot.online')">Status</div>
</template>
```

## Adding New Locales

1. Create a new directory under `src/locales/` with the locale code (e.g., `de/` for German)
2. Copy the JSON files from `src/locales/en/` to the new directory
3. Translate the values (keep the keys in English)
4. Update `src/plugins/i18n.ts` to import and register the new locale:

```typescript
import deCommon from '@/locales/de/common.json';
// ... other imports

const messages = {
  // ... existing locales
  de: {
    common: deCommon,
    // ... other namespaces
  },
};
```

## Adding New Translation Keys

1. Add the key to `src/locales/en/` first (English is the source of truth)
2. Add the same key to all other locale files with appropriate translations
3. Update `src/types/i18n.d.ts` to include the new key for TypeScript support

## Testing

Unit tests for the i18n setup are located in `src/plugins/i18n.test.ts`. Run them with:

```bash
pnpm run test:unit src/plugins/i18n.test.ts
```

## Development Workflow

- **HMR**: Locale JSON files support Hot Module Replacement - changes are reflected immediately during development
- **Console logs**: In development mode, the i18n plugin logs available locales and message keys to the console
- **Type safety**: All locale keys are type-checked via TypeScript definitions

## Integration (Future)

To wire the i18n plugin into the app, add the following to `src/main.ts`:

```typescript
import i18n from './plugins/i18n';

// ... other imports

myApp.use(i18n);
```

## Notes

- **English (`en/`) is the source language**: All new keys must be added to English first
- **Namespace organization**: Messages are organized into logical namespaces (common, errors, tooltips) for better maintainability
- **Pre-compilation**: The unplugin pre-compiles messages at build time for optimal runtime performance
- **Type safety**: TypeScript will warn if you try to use a non-existent translation key
