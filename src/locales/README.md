# Locale Resources

This directory contains internationalization (i18n) resources for the Freqtrade UI application.

## Directory Structure

```
locales/
├── en/              # English (source language)
│   ├── common.json  # Common UI strings (navigation, actions, status)
│   ├── errors.json  # Error messages
│   └── tooltips.json # Tooltip texts
└── zh-CN/           # Chinese (Simplified)
    ├── common.json
    ├── errors.json
    └── tooltips.json
```

## Adding New Locales

1. Create a new directory with the locale code (e.g., `de/` for German, `fr/` for French)
2. Copy the JSON files from the `en/` directory
3. Translate the values (keep the keys in English)
4. Update the i18n plugin configuration in `src/plugins/i18n.ts` if needed

## Translation Guidelines

- **English (`en/`) is the source of truth**: All new keys should be added to English first
- Keep keys descriptive and namespace them logically (e.g., `nav.settings`, `errors.bot.connectionFailed`)
- Only translate the values, never the keys
- Use proper Unicode characters for non-ASCII languages
- Test translations in the UI to ensure they fit within the layout

## Key Namespaces

- `common.json`: General UI strings, navigation labels, common actions, status messages
- `errors.json`: Error messages for validation, network issues, and bot operations
- `tooltips.json`: Helpful tooltip texts for UI elements

## Usage in Components

Import and use the translation function in Vue components:

```vue
<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
</script>

<template>
  <button>{{ t('actions.save') }}</button>
</template>
```

Or use the global `$t` function:

```vue
<template>
  <button>{{ $t('actions.save') }}</button>
</template>
```
