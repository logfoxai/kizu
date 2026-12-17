# Development

```bash
git clone https://github.com/logfoxai/kizu.git
cd kizu
npm ci
npm run astro:sync
npm run validate
```

After `npm ci`, run **`npm run astro:sync`** once so `site/.astro/types.d.ts` exists for the docs site. The editor uses `site/tsconfig.json` for the site and `tsconfig.json` for the library.

The site's look (header, search, theme, code blocks, home layout) comes from [`@logfox/oss-docs`](https://github.com/logfoxai/oss-docs), shared by every Logfox OSS docs site.

## Scripts

| Script | What it does |
|---|---|
| `npm run build` | `tsc` → `dist/` |
| `npm run test` | The `kizu` binary on `src/` and `examples/` |
| `npm run lint` | `eslint --fix` |
| `npm run dev` | The docs site at `localhost:4321` (only one dev server at a time) |
| `npm run astro:build` | The docs site → `site/docs-site/` |
| `npm run validate` | Library checks, then the docs site. Run it before you push. You can keep `dev` up. |

## Layout

| Path | What is in it |
|---|---|
| `src/` | The runner and assertions. |
| `examples/` | Specs you can copy, including JSX. |
| `bin/entrypoint.js` | The `kizu` executable. |
| `site/src/content/docs/` | These guides. Same files serve GitHub and the site. |
| `assets/` | The README's lockups. |
| `site/assets/` | The docs site's public files. |

## Contributing

- Open an [issue](https://github.com/logfoxai/kizu/issues) for a bug, a feature request, or a question.
- Submit a PR to `main`. All tests must pass.
