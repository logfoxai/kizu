<div align="center">
  <picture>
    <source srcset="assets/kizu-lockup-dark.svg" media="(prefers-color-scheme: dark)" />
    <source srcset="assets/kizu-lockup-light.svg" media="(prefers-color-scheme: light)" />
    <img src="assets/kizu-lockup-light.svg" height="56" alt="kizu" />
  </picture>
  <h3 align="center">A fast, defensive test runner.</h3>
  <p align="center">
    <a href="https://kizu.logfox.ai">kizu.logfox.ai</a>
  </p>
</div>

[![CI](https://github.com/logfoxai/kizu/actions/workflows/ci.yml/badge.svg)](https://github.com/logfoxai/kizu/actions/workflows/ci.yml)
[![AutoRel](https://img.shields.io/badge/%F0%9F%9A%80%20AutoRel-2D4DDE)](https://github.com/logfoxai/autorel)

Kizu runs each test file in its own process. A file with no tests fails, and so does a test that never asserts. `assert.equal` compares by value and prints a diff when the values disagree.

```typescript
import {test} from 'kizu';

function greet(name: string): string {
  return `hello, ${name}`;
}

test('greet', (assert) => {
  assert.equal(greet('world'), 'hello, world');
});
```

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
