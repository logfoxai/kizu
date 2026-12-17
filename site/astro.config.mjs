import {defineConfig} from 'astro/config';
import ossDocs from '@logfox/oss-docs';

export default defineConfig(
    ossDocs({
        name: 'kizu',
        site: 'https://kizu.logfox.ai',
        repo: 'logfoxai/kizu',
        description:
            'A screamingly fast test runner for TypeScript and JavaScript. Spec files run in parallel across every CPU core, and tests stay plain enough to review.',
        ogImageAlt: 'kizu — screamingly fast tests you can trust',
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
