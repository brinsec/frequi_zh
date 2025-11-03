# Error Message Localization

This document describes the error message localization system implemented in FreqUI.

## Overview

All error messages, validation messages, and notifications in the application are now localized through the Vue I18n system. This allows the application to display error messages in multiple languages (currently English and Simplified Chinese) with proper fallback handling.

## Architecture

### Central Error Mapping

The core error message mapping utility is located at `src/utils/errorMessages.ts`. This module provides:

- **`ERROR_CODE_MAP`**: Maps HTTP status codes and bot-specific error codes to i18n translation keys
- **`getErrorMessage(errorCode, params?)`**: Translates an error code to a localized message
- **`getAxiosErrorMessage(error)`**: Extracts and translates error messages from Axios errors
- **`getValidationError(field)`**: Gets localized validation error messages

### Alert System

The alert system (`src/utils/alerts.ts`) has been enhanced to support both:
- **Plain text messages**: Passed through as-is for display
- **Translation keys**: Automatically translated using the current locale

The `showAlert()` function signature:
```typescript
showAlert(
  message: string,           // Translation key or plain text
  severity?: AlertSeverity,  // 'error' | 'warn' | 'info' | 'success'
  bot?: string,              // Bot name for title
  params?: Record<string, unknown>  // Interpolation parameters
)
```

### Locale Resources

Error messages are organized in JSON files under `src/locales/{locale}/errors.json`:

```
src/locales/
├── en/
│   ├── errors.json       # English error messages
│   └── tooltips.json     # English tooltips
├── zh-CN/
│   ├── errors.json       # Chinese error messages
│   └── tooltips.json     # Chinese tooltips
├── en.ts                 # Main English locale (imports errors.json)
└── zh-CN.ts              # Main Chinese locale (imports errors.json)
```

### Error Message Categories

Error messages are organized into the following categories:

- **`errors.general.*`**: Generic errors (unknown, network, etc.)
- **`errors.http.*`**: HTTP status code errors (401, 404, 500, etc.)
- **`errors.bot.*`**: Bot-specific errors (connection, login, API errors)
- **`errors.validation.*`**: Form validation errors
- **`errors.login.*`**: Login-specific errors
- **`errors.history.*`**: Historical data fetch errors
- **`errors.lock.*`**: Pair lock operation messages
- **`errors.trade.*`**: Trade operation messages (delete, cancel, force exit/entry)
- **`errors.blacklist.*`**: Blacklist operation messages
- **`errors.backtest.*`**: Backtesting error messages
- **`errors.backgroundJob.*`**: Background task error messages
- **`errors.notification.*`**: WebSocket notification messages

## Usage Examples

### In Store Actions (TypeScript)

```typescript
// Using translation keys
try {
  await api.delete(`/locks/${lockid}`);
  showAlert('errors.lock.deleteSuccess', 'success', '', { lockid });
} catch (error) {
  showAlert('errors.lock.deleteFailed', 'error', '', { lockid });
}

// Using Axios error handler
try {
  await api.get('/some-endpoint');
} catch (error) {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail;
    if (detail) {
      showAlert('errors.history.fetchErrorDetail', 'error', '', { detail });
    } else {
      showAlert('errors.history.fetchError', 'error');
    }
  }
}
```

### In Vue Components

```vue
<script setup lang="ts">
const { t: $t } = useI18n();

async function handleLogin() {
  try {
    // ...
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      errorMessage.value = $t('errors.bot.loginFailed');
    } else {
      errorMessage.value = $t('errors.login.connectionError', { url: auth.value.url });
    }
  }
}
</script>

<template>
  <span v-if="urlState === false">
    {{ $t('errors.validation.apiUrlRequired') }}
  </span>
</template>
```

### Parameter Interpolation

Error messages support parameter interpolation using curly braces:

```json
{
  "errors": {
    "lock": {
      "deleteSuccess": "Deleted Lock {lockid}."
    }
  }
}
```

```typescript
showAlert('errors.lock.deleteSuccess', 'success', '', { lockid: '12345' });
// Results in: "Deleted Lock 12345."
```

## Log Viewer Localization

The log viewer component (`src/components/ftbot/LogViewer.vue`) has been localized for:
- Button tooltips (Reload Logs, Scroll to bottom)
- Any surrounding UI controls

**Important**: The raw log content itself remains in its original language and is not translated.

## Testing

Comprehensive unit tests ensure the error localization system works correctly:

- **`tests/unit/errorMessages.spec.ts`**: Tests error code mapping, Axios error handling, validation errors, and locale switching
- **`tests/unit/alerts.spec.ts`**: Tests the alert system with both plain text and translation keys

Run tests with:
```bash
npm run test:unit -- errorMessages.spec.ts alerts.spec.ts
```

## Adding New Error Messages

To add a new error message:

1. Add the message to `src/locales/en/errors.json` (English is the source of truth)
2. Add the corresponding Chinese translation to `src/locales/zh-CN/errors.json`
3. Optionally, add error code mappings to `ERROR_CODE_MAP` in `src/utils/errorMessages.ts`
4. Use the translation key in your code: `showAlert('errors.your.newKey', 'error', '', { param: value })`

## Fallback Behavior

The i18n system provides robust fallback handling:

1. If a translation key doesn't exist in the current locale, it falls back to English
2. If a message is not a valid translation key, it's displayed as plain text
3. Unknown error codes map to `errors.general.unknown`

## Best Practices

1. **Always use translation keys** for error messages in stores and composables
2. **Include interpolation parameters** to make messages more informative
3. **Test in multiple locales** to ensure translations are accurate
4. **Keep error keys descriptive** and follow the namespace structure
5. **Don't translate raw data** (log content, backend error details that are meant to be technical)
6. **Maintain consistency** - use existing error keys when possible before creating new ones
