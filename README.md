# Learn Dart Documentation

Interactive documentation website for learning Dart and Flutter fundamentals, built with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/), and configured for zero-config static hosting on [Vercel](https://vercel.com/).

## Tech Stack

- **Framework:** Astro 5 + Starlight
- **Syntax Highlighting & Interactive Code:** Expressive Code + on-demand DartPad (`<dart-runner>`) for runnable browser snippets
- **Search:** Pagefind static full-text search
- **SEO & AI Discovery:** Automatic canonical URLs, OpenGraph & `TechArticle` JSON-LD metadata, XML sitemap (`/sitemap-index.xml`), `/robots.txt`, `/llms.txt`, and `/llms-full.txt`
- **Hosting & Redirects:** Vercel static Edge deployment with permanent `301` redirects in `vercel.json`

## Project Structure

- `src/content/docs/` — Markdown & MDX documentation lessons ordered by curriculum topic
- `src/plugins/dart-runner-plugin.mjs` — Expressive Code plugin wrapping ```` ```dart live ```` blocks with the interactive DartPad bar
- `src/scripts/dart-runner.ts` — Custom `<dart-runner>` element for lazy-loading DartPad embeds on demand
- `src/components/Head.astro` — SEO OpenGraph, JSON-LD, and script injection
- `src/pages/llms.txt.ts` & `src/pages/llms-full.txt.ts` — LLM-friendly curriculum endpoints
- `src/styles/custom.css` — Dart theme palette and DartPad runner styles
- `public/` — Static assets (`favicon.png`, `apple-touch-icon.png`, `robots.txt`, `images/og-default.png`)
- `vercel.json` — Security headers, asset caching, and legacy URL `301` redirects

## Local Development

Install dependencies and start the Astro dev server:

```bash
npm install
npm run dev
```

## Production Build & Type Check

```bash
npm run check
npm run build
npm run preview
```

Build output is emitted to `dist/` (gitignored).

## Authoring Lessons

- Add or edit `.md` / `.mdx` pages under `src/content/docs/<section>/`.
- Include `title`, `description`, and `sidebar: { order: N }` in frontmatter.
- Mark browser-runnable Dart programs with ```` ```dart live title="main.dart" ```` to enable the **Run in DartPad** button; keep `dart:io`, isolates, and external package examples as standard blocks (`title="main.dart (Dart VM / CLI)"`).

## Deployment (Vercel)

Connect this repository to Vercel:

1. Framework Preset: **Astro** (auto-detected)
2. Build Command: `npm run build`
3. Output Directory: `dist`

Vercel applies `vercel.json` automatically for security headers, caching, and legacy Hugo URL redirects.
