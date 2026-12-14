# sanchezpizarro.com

Source code for [www.sanchezpizarro.com](https://www.sanchezpizarro.com) — personal portfolio and technical blog of Ángel Sánchez, built as a static site with [Astro](https://astro.build/) and TypeScript.

## Features

- **Internationalization (i18n):** Full English (`en`, default) and Spanish (`es`) support with localized routes, `hreflang` alternates, and type-safe translation dictionaries.
- **Technical Blog:** Powered by Astro Content Collections (`Markdown` / `MDX`) with Zod frontmatter validation, `draft` support, automatic reading-time calculation, and localized RSS feeds (`/rss.xml` and `/es/rss.xml`).
- **SEO & Metadata:** Canonical URLs, sitemap (`/sitemap-index.xml`), `robots.txt`, Open Graph tags with a `1200×630` fallback image (`public/og-default.jpg`), Twitter `summary_large_image` cards, and JSON-LD structured data.
- **Contact Form:** Integrated with [Web3Forms](https://web3forms.com/), progressively enhanced to remain functional without JavaScript.
- **Automated Quality Gates:** CI/CD pipelines via GitHub Actions running Prettier, ESLint, Astro/TypeScript typechecks, and production builds before deploying to GitHub Pages.

## Prerequisites

- **Node.js** `24.x`
- **npm** (bundled with Node.js)

## Getting Started

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Create a `.env` file in the project root (optional for local development and builds; required for the contact form to submit):

   ```env
   PUBLIC_WEB3FORMS_KEY=your_web3forms_access_key
   ```

3. Start the local development server at `http://localhost:4321`:

   ```bash
   npm run dev
   ```

## Commands

All commands are run from the root of the project:

| Command           | Action                                                                    |
| :---------------- | :------------------------------------------------------------------------ |
| `npm ci`          | Clean-installs dependencies from `package-lock.json`                      |
| `npm run dev`     | Starts the local dev server at `localhost:4321`                           |
| `npm run check`   | Runs Prettier formatting check, ESLint, and Astro/TypeScript typechecking |
| `npm run lint`    | Runs ESLint across the codebase                                           |
| `npm run build`   | Builds the static production site into `./dist/`                          |
| `npm run preview` | Previews the production build locally                                     |

## Project Structure

```text
├── .github/workflows/    # CI (PR checks) and GitHub Pages deployment workflows
├── public/               # Static assets served as-is (favicon, robots.txt, og-default.jpg)
├── src/
│   ├── assets/           # Optimized images processed by Astro
│   ├── components/       # Reusable Astro UI components
│   ├── constants/        # Strongly typed domain constants (skills, categories)
│   ├── content/
│   │   └── blog/         # Markdown/MDX blog posts
│   ├── i18n/             # Translation dictionaries (en.ts, es.ts) and locale config
│   ├── layouts/          # Page layouts and head/SEO metadata
│   ├── models/           # Domain models (SkillCategoryModel, SkillItemModel)
│   ├── pages/            # File-based localized routes and RSS endpoints
│   ├── styles/           # Global SCSS styles (main.scss)
│   ├── types/            # Shared TypeScript utility and domain types
│   ├── utils/            # Helper utilities (blog, i18n)
│   └── content.config.ts # Content Collections loader and Zod schema
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Writing Blog Posts

Add `.md` or `.mdx` files under `src/content/blog/` using the validated frontmatter schema:

```yaml
---
title: 'Post Title'
description: 'Short summary used for previews and meta tags.'
pubDate: 2026-04-01
updatedDate: 2026-04-10 # optional
image: ./cover.jpg # optional; falls back to /og-default.jpg
skills: # optional; camelCase values from src/constants/skill.ts
  - typescript
  - webmcp
draft: false # optional (defaults to false)
---
```

## CI/CD & Deployment

- **Pull Requests (`ci.yml`):** Any PR targeting `master` runs `npm ci`, `npm run check`, and `npm run build`.
- **Production (`astro.yml`):** Pushes to `master` (or manual workflow dispatches) verify `npm run check`, build the static bundle with `PUBLIC_WEB3FORMS_KEY` from GitHub Secrets, and deploy to GitHub Pages.
