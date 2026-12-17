import {defineConfig} from 'astro/config';
import ossDocs from '@logfox/oss-docs';

export default defineConfig(
    ossDocs({
        name: 'kizu',
        site: 'https://kizu.logfox.ai',
        repo: 'logfoxai/kizu',
        description:
            'A fast test runner for TypeScript and JavaScript. Plain tests with one deep assertion, so you can review what an agent wrote and trust the result.',
        ogImageAlt: 'kizu — tests you can read and trust',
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
