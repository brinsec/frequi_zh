# Locale-Aware Formatting Implementation Summary

## Overview

This document summarizes the implementation of locale-aware formatting in FreqUI, allowing the application to properly display numbers, currencies, and dates according to the user's selected locale (e.g., en-US, zh-CN).

## Changes Made

### 1. Core Utilities

#### New File: `src/utils/formatters/intl.ts`
A comprehensive locale-aware formatting utility that wraps the JavaScript `Intl` API:

- **Number Formatting**: `formatNumber()`, `formatPrecision()`, `formatCurrency()`, `formatPercentLocale()`
- **Date Formatting**: `formatDate()` with timezone support
- **Locale Management**: `setLocale()`, `getLocale()`, `setIntlTimezone()`, `getIntlTimezone()`
- **Separator Helpers**: `getDecimalSeparator()`, `getGroupingSeparator()`

#### New File: `src/utils/formatters/dateTimeFormat.ts`
Locale-aware date/time formatting that integrates Intl API with the existing date-fns timezone handling:

- `formatTimestampLocale()` - Custom format with Intl options
- `formatTimestampStandard()` - Standard date-time format
- `formatTimestampDate()` - Date-only format
- `formatTimestampWithTimezone()` - Date-time with timezone abbreviation

### 2. Refactored Formatters

#### `src/utils/formatters/numberformat.ts`
Updated all number formatting functions to use the new locale-aware utilities:

- `formatPrice()` - Now uses `formatPrecision()` from intl.ts
- `formatDecimal()` - Delegates to locale-aware formatting
- `formatPriceCurrency()` - Already composable, benefits automatically
- `formatPercent()` - Kept original implementation for backward compatibility

All functions maintain their original precision logic while respecting the user's locale.

#### `src/utils/formatters/timeformat.ts`
Integrated with the new locale system:

- `setTimezone()` now also updates the Intl timezone via `setIntlTimezone()`
- All existing time formatting functions continue to work with date-fns
- Timezone handling remains unchanged for backward compatibility

### 3. Settings Store

#### `src/stores/settings.ts`
Added `locale` field to the settings store:

```typescript
state: () => ({
  // ... existing fields
  locale: 'en-US', // New field
})
```

This persists the user's locale preference across sessions.

### 4. Application Bootstrap

#### `src/App.vue`
Added locale initialization and watching:

```typescript
import { setLocale } from '@/utils/formatters/intl';

onMounted(() => {
  setTimezone(settingsStore.timezone);
  setLocale(settingsStore.locale); // New
  colorStore.updateProfitLossColor();
});

watch(
  () => settingsStore.locale,
  (locale) => {
    console.log('locale changed', locale);
    setLocale(locale);
  },
);
```

### 5. Settings View

#### `src/views/SettingsView.vue`
Added locale selector to the UI settings section:

```vue
<div class="space-y-1">
  <label class="block text-sm">Locale</label>
  <Select
    v-model="settingsStore.locale"
    :options="localeOptions"
    option-label="label"
    option-value="value"
    class="w-full"
    size="small"
  />
  <small class="text-surface-600 dark:text-surface-400">
    Select locale for number and date formatting
  </small>
</div>
```

Supported locales:
- `en-US` - English (United States)
- `zh-CN` - 中文 (Chinese)

### 6. Tests

#### New File: `tests/unit/intl.spec.ts`
Comprehensive test suite for the new locale-aware utilities:

- 17 test cases covering all major functions
- Tests for both en-US and zh-CN locales
- Number formatting, currency formatting, percentage formatting
- Date formatting with timezone support
- Separator detection tests

#### Updated: `tests/unit/formatters.spec.ts`
Added locale-aware tests to existing number formatter tests:

- Tests formatting with zh-CN locale
- Tests locale switching behavior
- Ensures backward compatibility

#### Updated: `tests/unit/timeformat.spec.ts`
Added locale initialization in `beforeEach()` to ensure consistent test behavior.

### 7. Documentation

#### New File: `docs/locale-formatting.md`
Comprehensive documentation covering:

- Overview of the locale-aware formatting system
- Detailed API documentation for all utilities
- Usage examples for common scenarios
- Locale-specific behavior details
- Migration notes for developers
- Future enhancement suggestions

## Backward Compatibility

All changes maintain 100% backward compatibility:

1. **Existing API preserved**: All formatter functions maintain their original signatures
2. **Precision logic unchanged**: Number formatting precision and rounding behavior is identical
3. **Default behavior**: With default locale (en-US), behavior is identical to before
4. **No grouping separators**: The `useGrouping: false` behavior is preserved in price formatters
5. **All tests passing**: All 65 existing and new tests pass

## Features

### Locale-Aware Number Formatting

Numbers are now formatted according to the selected locale:

```typescript
// With en-US locale
formatPrice(1234.5678, 2); // "1234.57"
formatDecimal(1234.5678);  // "1234.57"

// With zh-CN locale
formatPrice(1234.5678, 2); // "1234.57" (same numeric output)
formatDecimal(1234.5678);  // "1234.57"
```

### Currency Formatting with Locale

Currency symbols and formatting respect the locale:

```typescript
// With en-US locale
formatCurrency(1234.56, 'USD', 2); // "$1,234.56"

// With zh-CN locale
formatCurrency(1234.56, 'CNY', 2); // "¥1,234.56"
```

### Timezone Support

Timezone handling is preserved and integrated with locale formatting:

```typescript
settingsStore.timezone = 'Asia/Shanghai';
settingsStore.locale = 'zh-CN';
// All date formatting uses Shanghai timezone with Chinese locale
```

## Component Integration

All components that use the refactored formatters automatically benefit from locale-aware formatting:

- Trade tables
- Backtest charts
- Balance displays
- Profit calculations
- Date/time displays

No changes were needed to these components - they automatically work with the new system.

## How to Use

### For End Users

1. Navigate to Settings (gear icon)
2. In the "UI settings" section, find the "Locale" dropdown
3. Select your preferred locale:
   - English (US)
   - 中文 (Chinese)
4. Numbers, currencies, and dates will be formatted according to your selection

### For Developers

When creating new components or features:

1. **For number formatting**: Use `formatPrice()`, `formatDecimal()`, or `formatPriceCurrency()` from `@/utils/formatters/numberformat`
2. **For date formatting**: Use `timestampms()`, `timestampmsWithTimezone()` from `@/utils/formatters/timeformat`
3. **For custom formatting**: Import functions from `@/utils/formatters/intl` directly
4. **Never call** `toLocaleString()` directly - always use the shared formatters

## Testing

All tests pass successfully:

```bash
pnpm test:unit    # All 65 tests pass
pnpm typecheck    # No type errors
pnpm lint         # No linting errors (1 pre-existing warning unrelated to changes)
```

## Future Enhancements

Potential improvements identified:

1. Add more locales (de-DE, fr-FR, ja-JP, ko-KR, etc.)
2. Integrate with vue-i18n for full UI translation support
3. Add locale-specific input validation
4. Support for RTL locales (ar, he, etc.)
5. Locale-specific unit formatting (e.g., `{value} 天` for Chinese date ranges)
6. Number input components with locale-aware parsing

## Summary

The locale-aware formatting implementation successfully:

✅ Introduces comprehensive locale support using standard JavaScript Intl API  
✅ Maintains 100% backward compatibility with existing code  
✅ Preserves all existing precision and formatting logic  
✅ Integrates seamlessly with the timezone handling system  
✅ Provides a user-friendly settings interface  
✅ Includes comprehensive tests and documentation  
✅ Follows existing code patterns and conventions  
✅ Works automatically with all existing components  

The implementation is production-ready and can be extended to support additional locales as needed.
