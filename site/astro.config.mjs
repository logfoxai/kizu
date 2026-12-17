import {defineConfig} from 'astro/config';
import ossDocs from '@logfox/oss-docs';

export default defineConfig(
    ossDocs({
        name: 'kizu',
        site: 'https://kizu.logfox.ai',
        repo: 'logfoxai/kizu',
        description:
            'Readable tests for TypeScript and JavaScript. The code is measured against them, including code an agent wrote, so a spec stays one assertion you can read.',
        ogImageAlt: 'kizu — tests are the straight edge',
        search: {
            lead: 'Search the API, JSX, the CLI, and more.',
            suggestions: ['assert', 'diff', 'jsx', 'cli', 'esm'],
        },
        sidebar: [
            {
                label: 'Introduction',
                items: [
                    {label: 'Getting started', slug: 'getting-started'},
                    {label: 'ESM and CJS', slug: 'esm'},
                    {label: 'TSX and JSX', slug: 'react'},
                ],
            },
            {
                label: 'Writing tests',
                items: [
                    {label: 'API', slug: 'api'},
                    {label: 'Visual diff', slug: 'visual-diff'},
                    {label: 'Mocking dependencies', slug: 'mocking'},
                    {label: 'Best practices', slug: 'best-practices'},
                ],
            },
            {
                label: 'Reference',
                items: [
                    {label: 'CLI', slug: 'cli'},
                    {label: 'FAQ', slug: 'faq'},
                ],
            },
            {
                label: 'Project',
                items: [
                    {label: 'Inspiration', slug: 'inspiration'},
                    {label: 'Development', slug: 'development'},
                ],
            },
        ],
    }),
);
