// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { dartRunnerPlugin } from './src/plugins/dart-runner-plugin.mjs';
import { devSearchPlugin } from './src/plugins/dev-search-plugin.mjs';

const siteUrl = process.env.SITE_URL
  ? process.env.SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://learn-dart.vercel.app';

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'always',
  vite: {
    plugins: [devSearchPlugin()],
  },
  integrations: [
    starlight({
      title: 'Learn Dart',
      description:
        'Learn Dart programming from fundamentals to Dart 3 records, async programming, isolates, and Flutter readiness with interactive DartPad examples.',
      favicon: '/favicon.png',
      logo: {
        src: './src/assets/dart-icon.png',
        alt: 'Learn Dart',
      },
      customCss: ['./src/styles/custom.css'],
      components: {
        Head: './src/components/Head.astro',
        Search: './src/components/Search.astro',
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/mrdeephang/Dart',
        },
      ],
      expressiveCode: {
        plugins: [dartRunnerPlugin()],
      },
      sidebar: [
        {
          label: '1. Introduction',
          autogenerate: { directory: 'introduction' },
        },
        {
          label: '2. Control Flow & Exceptions',
          collapsed: true,
          autogenerate: { directory: 'control-flow' },
        },
        {
          label: '3. Functions',
          link: '/functions/',
        },
        {
          label: '4. Collections',
          collapsed: true,
          autogenerate: { directory: 'collections' },
        },
        {
          label: '5. Null Safety',
          link: '/null-safety/',
        },
        {
          label: '6. Access Modifiers',
          collapsed: true,
          autogenerate: { directory: 'access-modifiers' },
        },
        {
          label: '7. Getters & Setters',
          collapsed: true,
          autogenerate: { directory: 'getters-and-setters' },
        },
        {
          label: '8. Static Members',
          collapsed: true,
          autogenerate: { directory: 'static-members' },
        },
        {
          label: '9. Advanced Classes',
          collapsed: true,
          autogenerate: { directory: 'advanced-classes' },
        },
        {
          label: '10. Polymorphism',
          collapsed: true,
          autogenerate: { directory: 'polymorphism' },
        },
        {
          label: '11. Dart 3 Records & Patterns',
          collapsed: true,
          autogenerate: { directory: 'records-and-patterns' },
        },
        {
          label: '12. Async & Isolates',
          collapsed: true,
          autogenerate: { directory: 'async-programming' },
        },
        {
          label: '13. Libraries & Packages',
          collapsed: true,
          autogenerate: { directory: 'libraries-and-packages' },
        },
        {
          label: '14. File Handling (dart:io)',
          collapsed: true,
          autogenerate: { directory: 'file-handling' },
        },
        {
          label: '15. Memory & Performance',
          collapsed: true,
          autogenerate: { directory: 'performance' },
        },
        {
          label: '16. DevTools & Debugging',
          collapsed: true,
          autogenerate: { directory: 'devtools' },
        },
        {
          label: '17. Introduction to Flutter',
          collapsed: true,
          autogenerate: { directory: 'flutter' },
        },
      ],
    }),
  ],
});
