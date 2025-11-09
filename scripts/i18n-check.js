#!/usr/bin/env node

/**
 * i18n consistency check script
 * Verifies that en and zh-CN locale files have matching keys
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const localesDir = path.join(__dirname, '../src/locales');
const enFile = path.join(localesDir, 'en.json');
const zhFile = path.join(localesDir, 'zh-CN.json');

/**
 * Recursively extracts all keys from a nested object
 * @param obj The object to extract keys from
 * @param prefix The prefix for nested keys
 * @returns Set of all keys with dot notation
 */
function extractKeys(obj, prefix = '') {
  const keys = new Set();

  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;

    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      const nestedKeys = extractKeys(value, fullKey);
      nestedKeys.forEach((k) => keys.add(k));
    } else {
      keys.add(fullKey);
    }
  }

  return keys;
}

/**
 * Loads and parses a locale file
 * @param filePath The path to the file
 * @returns The parsed JSON object
 */
function loadLocaleFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content);
  } catch (error) {
    console.error(`Error loading file ${filePath}:`, error.message);
    process.exit(1);
  }
}

/**
 * Main check function
 */
function checkLocales() {
  console.log('Checking i18n locale consistency...\n');

  // Load both locale files
  const en = loadLocaleFile(enFile);
  const zh = loadLocaleFile(zhFile);

  // Extract all keys
  const enKeys = extractKeys(en);
  const zhKeys = extractKeys(zh);

  // Find differences
  const missingInZh = Array.from(enKeys).filter((key) => !zhKeys.has(key));
  const missingInEn = Array.from(zhKeys).filter((key) => !enKeys.has(key));

  let hasErrors = false;

  // Report missing keys
  if (missingInZh.length > 0) {
    console.error('❌ Missing keys in zh-CN locale:');
    missingInZh.forEach((key) => console.error(`   - ${key}`));
    hasErrors = true;
  }

  if (missingInEn.length > 0) {
    console.error('❌ Missing keys in en locale:');
    missingInEn.forEach((key) => console.error(`   - ${key}`));
    hasErrors = true;
  }

  if (!hasErrors) {
    console.log('✅ All locales are consistent!');
    console.log(`✅ Total keys checked: ${enKeys.size}`);
    process.exit(0);
  } else {
    console.log();
    console.error(`❌ Locale inconsistencies found!`);
    process.exit(1);
  }
}

// Run the check
checkLocales();
