# Internationalization (i18n) Guide

This document describes the internationalization setup for FreqUI documentation.

## Current Language Support

FreqUI documentation is currently available in:

- **English** (source of truth)
- **简体中文** (Simplified Chinese)

## Documentation Files

### Root Level

- `README.md` - English main README
- `README_zh-CN.md` - Simplified Chinese main README

### Docs Folder

- `docs/index.en.md` - English detailed documentation
- `docs/index.zh-CN.md` - Simplified Chinese detailed documentation

### Contributing Guidelines

- `CONTRIBUTING.md` - Comprehensive contribution guidelines including i18n workflow

## Language Toggle

All documentation files include a language toggle at the top:

**English files:**
```markdown
English | [简体中文](filename_zh-CN.md)
```

**Chinese files:**
```markdown
[English](filename.md) | 简体中文
```

## Workflow for Contributors

### Updating Existing Documentation

1. **Update English version first** - English is the source of truth
2. **Synchronize Chinese version** - Apply the same changes to the Chinese version
3. **Maintain consistency** - Ensure structure and code examples match
4. **Validate changes** - Run `pnpm run docs:check` and `pnpm run lint`

### Adding New Documentation

1. Create English version: `docs/new-doc.en.md`
2. Create Chinese version: `docs/new-doc.zh-CN.md`
3. Add language toggles at the top of both files
4. Update index files to reference new documentation

## Technical Term Glossary

Maintain consistency when translating technical terms:

| English | 简体中文 | Notes |
|---------|---------|-------|
| Freqtrade | Freqtrade | Keep as-is |
| API | API | Keep as-is |
| Docker | Docker | Keep as-is |
| Bot | 机器人 | Translate |
| Trading | 交易 | Translate |
| Strategy | 策略 | Translate |
| Backtesting | 回测 | Translate |
| Trade | 交易 | Translate |
| Pair | 交易对 | Translate |
| Profit | 盈利/利润 | Translate |
| Loss | 亏损 | Translate |
| Stake | 投入 | Translate |
| UI/Interface | 界面 | Translate |
| Dashboard | 仪表板 | Translate |
| Configuration | 配置 | Translate |
| WebSocket | WebSocket | Keep as-is |
| REST | REST | Keep as-is |
| Pinia | Pinia | Keep as-is (library name) |
| Vue | Vue | Keep as-is (framework name) |
| Vite | Vite | Keep as-is (tool name) |

## Validation Scripts

### Check All i18n Files Present

```bash
pnpm run docs:check
```

This script verifies that all required documentation files exist:
- README.md
- README_zh-CN.md
- docs/index.en.md
- docs/index.zh-CN.md

### Lint Documentation

```bash
pnpm run lint
```

Checks code style and formatting across the project.

## Best Practices

### Structure Consistency

- Keep the same heading hierarchy in both languages
- Maintain identical code blocks
- Use the same formatting and markdown syntax
- Preserve badge ordering and styling

### Link Management

- Use relative links within documentation
- Test links in both language versions
- Update cross-references when adding new sections

### Code Examples

- Code snippets must be identical in all languages
- Only translate comments within code if necessary
- Keep command-line examples the same

### Review Checklist

Before submitting documentation changes:

- [ ] English documentation updated
- [ ] Chinese documentation synchronized
- [ ] Technical terms follow the glossary
- [ ] Code examples are identical
- [ ] All links work correctly
- [ ] Language toggles are present
- [ ] `pnpm run docs:check` passes
- [ ] `pnpm run lint` passes
- [ ] Structure matches across languages

## Future Language Support

To add support for a new language:

1. Create new documentation files with appropriate suffix (e.g., `_ja-JP.md` for Japanese)
2. Update language toggles in all existing files
3. Add the new language to this guide
4. Update the `docs:check` script in `package.json`
5. Create language-specific glossary entries

## Questions?

For questions about documentation or i18n:
- Open an issue on GitHub
- Check the CONTRIBUTING.md file
- Join the Freqtrade Discord community
