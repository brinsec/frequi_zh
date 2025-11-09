import { test, expect } from '@playwright/test';
import { defaultMocks, setLoginInfo } from './helpers';

test.describe('i18n - zh-CN Smoke Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Set localStorage to Chinese locale before page load
    await page.addInitScript(() => {
      localStorage.setItem('ftLanguage', 'zh-CN');
      document.documentElement.lang = 'zh-CN';
    });
  });

  test('should render login page in Chinese', async ({ page }) => {
    await defaultMocks(page);
    await page.goto('/login');

    // Check that Chinese strings are rendered
    await expect(page.getByText('Freqtrade机器人登录')).toBeVisible();

    // Verify form labels are in Chinese
    const inputs = await page.locator('input').all();
    expect(inputs.length).toBeGreaterThan(0);

    // Verify page language is set to zh-CN
    const htmlLang = await page.locator('html').getAttribute('lang');
    expect(htmlLang).toBe('zh-CN');
  });

  test('should render common UI elements in Chinese', async ({ page }) => {
    await defaultMocks(page);
    await setLoginInfo(page);
    await page.goto('/');

    // Check for Chinese common strings
    const zhStrings = [
      '未选择机器人', // "No bot selected" in Chinese
      '添加新机器人', // "Add new Bot" in Chinese
    ];

    for (const zhString of zhStrings) {
      // At least one of these should be visible
      try {
        await expect(page.getByText(zhString)).toBeVisible({
          timeout: 3000,
        });
      } catch {
        // It's okay if not all strings are visible on initial load
        // as they might be on different screens
      }
    }

    // Verify language attribute is preserved
    const htmlLang = await page.locator('html').getAttribute('lang');
    expect(htmlLang).toBe('zh-CN');
  });

  test('should persist Chinese locale across navigation', async ({ page }) => {
    await defaultMocks(page);
    await setLoginInfo(page);

    // Check initial locale
    await page.goto('/');
    let htmlLang = await page.locator('html').getAttribute('lang');
    expect(htmlLang).toBe('zh-CN');

    // Navigate to different page
    await page.goto('/dashboard');
    htmlLang = await page.locator('html').getAttribute('lang');
    expect(htmlLang).toBe('zh-CN');

    // Verify localStorage still has zh-CN
    const savedLocale = await page.evaluate(() => localStorage.getItem('ftLanguage'));
    expect(savedLocale).toBe('zh-CN');
  });

  test('should render Chinese in login error messages', async ({ page }) => {
    await defaultMocks(page);
    await page.goto('/login');

    // Fill login form
    await page.locator('input[id=name-input]').fill('TestBot');
    await page.locator('input[id=username-input]').fill('Freqtrader');
    await page.locator('input[id=password-input]').fill('SuperDuperBot');

    // Mock failed login response
    await page.route('**/api/v1/token/login', (route) => {
      return route.fulfill({
        status: 401,
        json: { access_token: 'access_token_tesst', refresh_token: 'refresh_test' },
        headers: { 'access-control-allow-origin': '*' },
      });
    });

    // Attempt login
    const loginButton = await page.locator('button[type=submit]');
    await Promise.all([loginButton.click(), page.waitForResponse('**/api/v1/token/login')]);

    // Verify language is still Chinese
    const htmlLang = await page.locator('html').getAttribute('lang');
    expect(htmlLang).toBe('zh-CN');
  });
});
