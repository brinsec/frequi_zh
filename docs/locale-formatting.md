# Locale-Aware Formatting

This document describes the locale-aware formatting system implemented in the application.

## Overview

The application now supports locale-aware formatting for numbers, currencies, percentages, and dates using the JavaScript `Intl` API. This allows for proper display of values according to the user's selected locale (e.g., `en-US`, `zh-CN`).

## Key Components

### 1. Core Utilities (`src/utils/formatters/intl.ts`)

The `intl.ts` module provides the foundation for locale-aware formatting:

- **`setLocale(locale: string)`** - Set the global locale (e.g., 'en-US', 'zh-CN')
- **`getLocale()`** - Get the current locale
- **`setIntlTimezone(timezone: string)`** - Set the global timezone
- **`getIntlTimezone()`** - Get the current timezone
- **`formatNumber(value, options)`** - Format numbers with locale-specific separators
- **`formatDate(date, options, timezone)`** - Format dates with locale and timezone
- **`formatPrecision(value, decimals, useGrouping)`** - Format numbers with specific precision
- **`formatCurrency(value, currency, decimals)`** - Format currency values
- **`formatPercentLocale(value, decimals)`** - Format percentages

### 2. Refactored Formatters

#### Number Formatting (`src/utils/formatters/numberformat.ts`)

The existing number formatting functions have been updated to use the locale-aware utilities:

- **`formatPrice(value, decimals)`** - Formats prices without grouping separators
- **`formatPriceCurrency(price, currency, decimals)`** - Formats price with currency symbol
- **`formatDecimal(value)`** - Formats decimals with adaptive precision

These functions now respect the user's locale setting while preserving their original precision logic.

#### Time Formatting (`src/utils/formatters/timeformat.ts`)

Time formatting functions continue to use `date-fns-tz` for robust timezone handling, but now integrate with the locale system:

- **`setTimezone(tz)`** - Updates both date-fns and Intl timezone settings
- All existing timestamp formatting functions work as before

#### Locale-Aware Date Formatting (`src/utils/formatters/dateTimeFormat.ts`)

New helpers that combine Intl date formatting with timezone support:

- **`formatTimestampLocale(ts, options, timezone)`** - Format with custom Intl options
- **`formatTimestampStandard(ts, timezone)`** - Standard date-time format
- **`formatTimestampDate(ts, timezone)`** - Date-only format
- **`formatTimestampWithTimezone(ts, timezone)`** - Date-time with timezone abbreviation

## Usage

### Setting the Locale

The locale is stored in `settingsStore.locale` and automatically applied on app initialization:

```typescript
// In App.vue
import { setLocale } from '@/utils/formatters/intl';
setLocale(settingsStore.locale);
```

The locale can be changed at runtime:

```typescript
settingsStore.locale = 'zh-CN'; // Chinese
settingsStore.locale = 'en-US'; // English
```

### Formatting Numbers

```typescript
import { formatPrice, formatDecimal, formatPriceCurrency } from '@/utils/formatters/numberformat';

// Format a price (no grouping)
formatPrice(1234.5678, 2); // "1234.57" (any locale)

// Format with currency
formatPriceCurrency(1234.56, 'USDT', 2); // "1234.56 USDT"

// Adaptive decimal formatting
formatDecimal(1234.5678); // "1234.57"
```

### Formatting Dates

```typescript
import { timestampms, timestampmsWithTimezone } from '@/utils/formatters/timeformat';

// Format timestamp with current timezone
timestampms(1651057500000); // "2022-04-27 11:05:00"

// Format with timezone indicator
timestampmsWithTimezone(1651057500000); // "2022-04-27 11:05:00 (UTC)"
```

### Using Locale-Specific Formatting

```typescript
import { formatNumber, formatCurrency, formatPercentLocale } from '@/utils/formatters/intl';

// Number with grouping (locale-specific separators)
formatNumber(1234567.89, { useGrouping: true }); 
// en-US: "1,234,567.89"
// zh-CN: "1,234,567.89"

// Currency (locale-specific symbol placement)
formatCurrency(1234.56, 'USD', 2);
// en-US: "$1,234.56"
formatCurrency(1234.56, 'CNY', 2);
// zh-CN: "¥1,234.56"

// Percentage
formatPercentLocale(0.1234, 2);
// en-US: "12.34%"
// zh-CN: "12.34%" (with locale-specific formatting)
```

## Locale Support

### Supported Locales

- **`en-US`** - English (United States) - Default
- **`zh-CN`** - Chinese (China)
- More locales can be added as needed

### Locale-Specific Behavior

#### English (en-US)
- Decimal separator: `.` (period)
- Grouping separator: `,` (comma)
- Currency symbol placement: Before amount (`$100`)
- Date format: MM/DD/YYYY (via Intl.DateTimeFormat)

#### Chinese (zh-CN)
- Decimal separator: `.` (period)
- Grouping separator: `,` (comma)
- Currency symbol placement: Before amount (`¥100`)
- Date format: YYYY/MM/DD (via Intl.DateTimeFormat)

## Timezone Handling

Timezone settings are preserved from the original implementation:

1. Timezone is stored in `settingsStore.timezone`
2. Can be changed at runtime
3. Affects both date-fns and Intl date formatting
4. Individual functions can override the global timezone

Example:
```typescript
settingsStore.timezone = 'Asia/Shanghai';
// All date formatting will use Shanghai timezone unless overridden
```

## Testing

Comprehensive tests are provided in:

- `tests/unit/intl.spec.ts` - Core locale-aware utilities
- `tests/unit/formatters.spec.ts` - Updated number formatters with locale tests
- `tests/unit/timeformat.spec.ts` - Time formatting with locale initialization

Each test suite includes scenarios for both English and Chinese locales.

## Migration Notes

### For Developers

1. Existing components using `formatPrice`, `formatDecimal`, etc., will automatically benefit from locale-aware formatting
2. No changes needed to components that already use the formatter functions
3. New components should use the shared formatters instead of calling `toLocaleString` directly
4. For custom formatting needs, use the utilities in `intl.ts`

### Backward Compatibility

- All existing formatter functions maintain their original API
- Precision and rounding behavior is preserved
- Tests confirm no regressions in number formatting
- The `useGrouping: false` behavior (no thousand separators) is maintained for price formatters

## Future Enhancements

Potential improvements for the locale system:

1. Add more locale options (de-DE, fr-FR, ja-JP, etc.)
2. Integrate with a full i18n library (e.g., vue-i18n) for UI translations
3. Add locale-specific number input validation
4. Support for right-to-left (RTL) locales
5. Locale-specific units (e.g., `{value} 天` for Chinese date ranges)
