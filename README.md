<div align="center">
  <picture>
    <source srcset="assets/kizu-lockup-dark.svg" media="(prefers-color-scheme: dark)" />
    <source srcset="assets/kizu-lockup-light.svg" media="(prefers-color-scheme: light)" />
    <img src="assets/kizu-lockup-light.svg" height="56" alt="kizu" />
  </picture>
  <h3 align="center">Screamingly fast tests you can trust.</h3>
  <p align="center">
    <a href="https://kizu.logfox.ai">kizu.logfox.ai</a>
  </p>
</div>

[![CI](https://github.com/logfoxai/kizu/actions/workflows/ci.yml/badge.svg)](https://github.com/logfoxai/kizu/actions/workflows/ci.yml)
[![AutoRel](https://img.shields.io/badge/%F0%9F%9A%80%20AutoRel-2D4DDE)](https://github.com/logfoxai/autorel)

Kizu is a screamingly fast test runner for TypeScript and JavaScript. Agents write tests by the hundred, and the suite runs on every change, so the runner has to be quick. Kizu runs spec files in parallel across every CPU core, with no plugins or transforms in the way.

The tests stay plain enough to review: one deep assertion, a readable diff, and a failure for any test that never asserts.

```typescript
import {test} from 'kizu';

test('user object', (assert) => {
  const actual = {
    name: 'John',
    age: 30,
    email: 'john@example.com',
  };
  const expected = {
    name: /^[A-Za-z]+$/,
    age: /^\d+$/,
    email: /^[^@]+@[^@]+\.[^@]+$/,
  };

  assert.equal(actual, expected);
});
```

## Features

### **🚀 Fast & Reliable**

- Fast, multi-process parallel test runner. Each test file is run in its own process/runtime for performance and isolation benefits. _Use on a multicore machine for even better results!_
- Optimized for speed and simplicity.
- Minimal dependencies.

### **😀 Easy to Use**

- Plain functions and a small [assertion API](site/src/content/docs/api.md), so a spec reads like the code it tests.
- Powerful `assert.equal()` assertion method handles primitives, deep objects, arrays, Maps, Sets, and even RegExp pattern matching. Uses strict equality and comparison by value. Helps keep your tests simple and readable.
- Built-in [powerful diff visualization tool](site/src/content/docs/visual-diff.md) to help you debug failed assertions.
- Clean, organized output.
- Failed tests are easy to find, grouped at the end of the output.
- Errors or unhandled promise rejections are buffered and grouped under the test file in the output. This helps you know where they came from.
- Clean stack traces with no extra noise.

### **🛡 Defensive**

- Uncaught errors and unhandled promise rejections will cause the test to fail.
- Any spec files without tests, or tests without assertions, result in a failed test.
- Strict and deep equality comparison by default.

### **🔒 Out-of-the-box Typescript support**

- No special configuration needed, and no plugins to install.
- Automatically detects and uses your project's `tsconfig.json` and uses `tsx` for TypeScript compilation.
- Works great with [c8](https://github.com/bcoe/c8) for code coverage out of the box (see [Getting started](site/src/content/docs/getting-started.md)).
- Handles compilation errors gracefully.

### **⚛️ TSX/JSX Support**

- Full support for TypeScript (TSX) and JavaScript (JSX) files
- Works with React, Preact, Solid, and other JSX-based frameworks
- Built-in React Testing Library integration with jsdom environment
- Type-safe testing with full TypeScript support

## Quick start

```bash
npm i -D kizu
npx kizu 'src/**/*.spec.ts'
```

[Getting started](site/src/content/docs/getting-started.md) is install, source maps, and a `package.json` script. Coverage uses [c8](https://github.com/bcoe/c8).

## Contents

Same guides as [kizu.logfox.ai](https://kizu.logfox.ai). Links are repo-relative, so they work in a checkout and on GitHub.

### Introduction

- [Getting started](site/src/content/docs/getting-started.md)
- [ESM and CJS](site/src/content/docs/esm.md)
- [TSX and JSX](site/src/content/docs/react.md)

### Writing tests

- [API](site/src/content/docs/api.md)
- [Visual diff](site/src/content/docs/visual-diff.md)
- [Mocking dependencies](site/src/content/docs/mocking.md)
- [Best practices](site/src/content/docs/best-practices.md)

### Reference

- [CLI](site/src/content/docs/cli.md)
- [FAQ](site/src/content/docs/faq.md)

### Project

- [Inspiration](site/src/content/docs/inspiration.md)
- [Development](site/src/content/docs/development.md)

## Releases

Merges to `main` release through [AutoRel](https://github.com/logfoxai/autorel). The `next` branch publishes a prerelease. The squash-merge title's conventional commit type sets the semver bump (`feat!:` → major). Do not hand-edit `package.json` version — it stays `0.0.0-autorel` in git; npm gets the real version at publish time.

## License

MIT
