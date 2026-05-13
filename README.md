# Dart Dev Documentation

`dart-dev` is a Hugo-based documentation website for learning Dart and Flutter fundamentals through structured tutorials.

The site includes:

- English and French content trees
- Topic-based sections (Introduction, Collections, Async, OOP, File Handling, Flutter, and more)
- Custom branding assets (logo, touch logo, favicon)
- Static output ready for CDN/static hosting

## Tech Stack

- [Hugo](https://gohugo.io/) static site generator
- Markdown content in `content/`
- Theme/config-driven rendering via Hugo templates
- Additional CSS/JS in `assets/` and `static/`

## Project Structure

- `content/english/` and `content/french/`: documentation source content
- `assets/`: processed assets (CSS, JS, Sass, examples)
- `static/`: static files copied as-is
- `templates/configuration/`: language/site configuration templates
- `public/`: generated site output (build artifact)
- `hugo.toml`: Hugo site-level config

## Run Locally

### 1. Install Hugo

Install Hugo Extended (recommended) and verify:

```bash
hugo version
```

### 2. Start the development server

From the repository root:

```bash
hugo server
```

Hugo will print a local URL (commonly `http://localhost:1313`) with live reload enabled.

## Build for Production

Generate the static site into `public/`:

```bash
hugo
```

Optional clean build:

```bash
hugo --cleanDestinationDir
```

## Content Authoring

- Add or edit docs under:
  - `content/english/...`
  - `content/french/...`
- Keep `_index.md` files organized by section to control navigation and ordering.
- Use front matter fields consistently (`title`, `weight`, etc.) to maintain menu order and UX.

## Branding and UI Assets

- Logo: `public/images/logo.png`
- Touch logo: `public/images/logoTouch.png`
- Favicon: `public/images/favicon.png`
- Custom shortcuts/sidebar styling: `assets/css/shortcuts.css` and `static/css/shortcuts.min.css`

## Deployment

Because this is a static Hugo site, you can deploy `public/` to:

- Cloudflare Pages
- Netlify
- Vercel
- GitHub Pages
- S3 + CloudFront

Typical CI flow:

1. Install Hugo
2. Run `hugo`
3. Publish `public/`

## Notes

- `public/` contains generated files and may change frequently.
- If you update source content/config, rebuild the site before deployment.

All rights reserved © 2026
