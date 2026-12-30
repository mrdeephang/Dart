# Learn Dart Documentation

Open-source interactive documentation for learning Dart and Flutter fundamentals, built with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/), and ready for static hosting on [Vercel](https://vercel.com/).

## Features

- **Structured 17-Section Curriculum**: Covers Dart setup, variables, control flow, functions, collections, null safety, OOP, Dart 3 records and patterns, async programming, isolates, file handling, performance, DevTools, and Flutter fundamentals.
- **Interactive Dart Runner**: Browser-runnable Dart blocks include a **Run Code** toggle powered by an on-demand DartPad console embed (`sample=dart`, `mode=console`) that runs the exact snippet shown in the lesson.
- **Full-Text Search**: Powered by Pagefind in production builds and a live dev-server index (`/_dev-search.json`) during local development.
- **SEO & LLM Discovery**: Canonical URLs, OpenGraph and `TechArticle` JSON-LD metadata, `/sitemap-index.xml`, `/robots.txt`, `/llms.txt`, and `/llms-full.txt`.
- **Legacy URL Redirects**: Permanent `301` redirects configured in `vercel.json` so older links resolve cleanly.

## Tech Stack

- **Framework**: Astro 5 + Starlight
- **Syntax Highlighting**: Expressive Code + custom `dartRunnerPlugin`
- **Search**: Pagefind (production) + Vite dev search middleware (local dev)
- **Hosting**: Vercel static Edge deployment

## Project Structure

- `src/content/docs/`: Markdown and MDX lessons organized by topic
- `src/plugins/dart-runner-plugin.mjs`: Expressive Code plugin that wraps ```` ```dart live ```` code blocks with `<dart-runner>`
- `src/plugins/dev-search-plugin.mjs`: Vite dev middleware serving `/_dev-search.json` during `astro dev`
- `src/scripts/dart-runner.ts`: Custom `<dart-runner>` element for lazy-loading DartPad and injecting exact snippet code via `postMessage`
- `src/components/Head.astro`: SEO OpenGraph, JSON-LD schema, and client script loader
- `src/components/Search.astro`: Dev live search modal and production Pagefind wrapper
- `src/pages/`: Static endpoints for `/llms.txt`, `/llms-full.txt`, and `/robots.txt`
- `src/styles/custom.css`: Dart color palette, DartPad runner, and search styles
- `public/`: Static assets (`favicon.png`, `apple-touch-icon.png`, `images/og-default.png`)
- `vercel.json`: Security headers, asset cache headers, and legacy URL redirects

## Local Development

Prerequisites: Node.js 18+ and npm.

```bash
git clone https://github.com/mrdeephang/Dart.git
cd Dart
npm install
npm run dev
```

## Build, Type Check & Preview

```bash
npm run check
npm run build
npm run preview
```

Production output is generated into `dist/` (gitignored).

## Contributing

Contributions are welcome! Whether you want to fix a typo, improve an explanation, add runnable Dart examples, or expand a topic, follow this workflow:

1. **Fork & Branch**: Fork this repository and create a feature branch from `main` (for example, `docs/improve-streams-examples`).
2. **Edit or Add Lessons**:
   - Place lessons under `src/content/docs/<section>/` using lowercase kebab-case filenames (`.md` or `.mdx`).
   - Include `title`, a concise 1-sentence `description`, and `sidebar: { order: N }` in frontmatter:

     ```yaml
     ---
     title: "Example Lesson Title"
     description: "Concise one-sentence summary of what this lesson covers."
     sidebar:
       order: 1
     ---
     ```

3. **Code Block Conventions**:
   - Use ```` ```dart live title="main.dart" ```` for standalone Dart examples that include `main()` and can run in DartPad's console mode (avoid `dart:io`, `dart:isolate`, or unsupported third-party packages on `live` blocks).
   - Use ```` ```dart title="main.dart (Dart VM / CLI)" ```` for local CLI, file I/O, or isolate examples.
   - Use plain ```` ```dart ```` for short inline syntax fragments.
4. **Verify Locally**:
   - Run `npm run check` and `npm run build` to confirm there are no TypeScript, Astro, or content schema errors.
   - Test new or edited runnable snippets with `npm run dev` or `npm run preview`.
5. **Open a Pull Request**:
   - Keep commits focused and describe what changed and why in your PR description.
   - Found a bug, outdated Dart syntax, or missing topic? Open an issue on GitHub with steps or references.

## Deployment (Vercel)

Connect the repository in Vercel with these settings:

- **Framework Preset**: Astro (auto-detected)
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

Optionally set `SITE_URL` if deploying to a custom domain; otherwise `astro.config.mjs` picks up `VERCEL_PROJECT_PRODUCTION_URL` automatically.

## License

This project is open source under the [MIT License](./LICENSE.md).
