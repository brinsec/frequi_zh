import { describe, it, expect } from 'vitest';
import i18n from './i18n';

describe('i18n Plugin', () => {
  it('should load the i18n instance', () => {
    expect(i18n).toBeDefined();
    expect(i18n.global).toBeDefined();
  });

  it('should have en as default locale', () => {
    expect(i18n.global.locale.value).toBe('en');
  });

  it('should have available locales', () => {
    const availableLocales = i18n.global.availableLocales;
    expect(availableLocales).toContain('en');
    expect(availableLocales).toContain('zh-CN');
  });

  it('should have loaded common messages for en', () => {
    const messages = i18n.global.messages.value.en;
    expect(messages).toBeDefined();
    expect(messages.common).toBeDefined();
    expect(messages.common.app).toBeDefined();
    // Messages are pre-compiled by the plugin
    expect(messages.common.app.name).toBeDefined();
  });

  it('should have loaded error messages for en', () => {
    const messages = i18n.global.messages.value.en;
    expect(messages.errors).toBeDefined();
    expect(messages.errors.general).toBeDefined();
    // Messages are pre-compiled by the plugin
    expect(messages.errors.general.unknown).toBeDefined();
  });

  it('should have loaded tooltip messages for en', () => {
    const messages = i18n.global.messages.value.en;
    expect(messages.tooltips).toBeDefined();
    expect(messages.tooltips.bot).toBeDefined();
  });

  it('should have loaded messages for zh-CN', () => {
    const messages = i18n.global.messages.value['zh-CN'];
    expect(messages).toBeDefined();
    expect(messages.common).toBeDefined();
    // Messages are pre-compiled by the plugin
    expect(messages.common.app.name).toBeDefined();
    expect(messages.common.nav.trade).toBeDefined();
  });
});
