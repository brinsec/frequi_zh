# Contributing to FreqUI

Thank you for your interest in contributing to FreqUI! This document provides guidelines for contributing to the project.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Code Style](#code-style)
- [Testing](#testing)
- [Documentation](#documentation)
- [Submitting Changes](#submitting-changes)

## Code of Conduct

Please be respectful and constructive when contributing to this project. We aim to maintain a welcoming environment for all contributors.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/frequi.git`
3. Install dependencies: `pnpm install`
4. Create a branch for your changes: `git checkout -b feature/your-feature-name`

## Development Workflow

### Running the Development Server

```bash
pnpm run dev
```

The application will be available at `http://localhost:3000`.

### Prerequisites

- A running Freqtrade instance with API enabled
- Properly configured CORS settings in Freqtrade (see README.md)

### Project Structure

- `src/components/` - Reusable Vue components
- `src/composables/` - Vue composables for shared logic
- `src/stores/` - Pinia stores for state management
- `src/views/` - Page-level components
- `src/router/` - Vue Router configuration
- `src/types/` - TypeScript type definitions
- `tests/` - Unit tests
- `e2e/` - End-to-end tests

## Code Style

### General Guidelines

- Use TypeScript for all new code
- Follow Vue 3 Composition API patterns
- Use Pinia for state management
- Leverage VueUse composables where appropriate
- Write meaningful variable and function names
- Keep components focused and single-purpose

### Formatting and Linting

Before committing, ensure your code passes linting:

```bash
pnpm run lint
```

The project uses ESLint with Vue and TypeScript configurations. Most issues can be auto-fixed by running lint.

### TypeScript

Run type checking:

```bash
pnpm run typecheck
```

Ensure no TypeScript errors are introduced by your changes.

## Testing

### Unit Tests

Write unit tests for new functionality:

```bash
pnpm run test:unit
```

### End-to-End Tests

For UI changes, consider adding E2E tests:

```bash
pnpm run test:e2e
```

## Documentation

### Maintaining Multi-language Documentation

FreqUI provides documentation in multiple languages. **English documentation is the source of truth**, and all updates should be made to the English documentation first.

#### Workflow for Updating Documentation

1. **Update English documentation first**
   - Make changes to `README.md` or `docs/index.en.md`
   - Ensure all information is accurate and up-to-date

2. **Synchronize Chinese documentation**
   - Apply corresponding changes to `README_zh-CN.md` or `docs/index.zh-CN.md`
   - Maintain consistency in structure and content

3. **Keep technical terms consistent**
   
   Use the following terminology conventions:

   | English Term | Chinese Translation | Notes |
   |-------------|-------------------|-------|
   | Freqtrade | Freqtrade | Keep in English |
   | Bot | 机器人 | Translate |
   | API | API | Keep in English |
   | Docker | Docker | Keep in English |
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

4. **Validate documentation changes**
   
   Before committing:
   - Verify all relative links work in both language versions
   - Ensure code examples are identical in both versions
   - Check that badges and external links function correctly
   - Run `pnpm run lint` to check formatting

#### Adding New Documentation Files

When creating new documentation:

1. Create the English version first (e.g., `docs/new-doc.en.md`)
2. Create the Chinese version (e.g., `docs/new-doc.zh-CN.md`)
3. Add language toggle links at the top of both files:
   ```markdown
   English | [简体中文](new-doc.zh-CN.md)
   ```
   and
   ```markdown
   [English](new-doc.en.md) | 简体中文
   ```
4. Update the main documentation index files to reference the new docs

#### Documentation Best Practices

- Use clear, concise language
- Include code examples where helpful
- Keep formatting consistent across languages
- Use proper markdown syntax
- Test all links before committing
- Update table of contents if applicable

## Submitting Changes

### Commit Messages

Write clear, descriptive commit messages:

```
feat: add new trade analysis chart
fix: resolve WebSocket reconnection issue
docs: update Chinese README with deployment section
style: format code according to ESLint rules
```

Use conventional commit prefixes:
- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

### Pull Requests

1. Ensure all tests pass
2. Update documentation if needed
3. Provide a clear description of your changes
4. Reference any related issues
5. Ensure CI checks pass

### Review Process

- Maintainers will review your PR
- Address any feedback or requested changes
- Once approved, your PR will be merged

## Questions?

If you have questions about contributing, feel free to:
- Open an issue for discussion
- Join the [Freqtrade Discord](https://discord.gg/freqtrade)
- Check existing documentation and issues

Thank you for contributing to FreqUI!
