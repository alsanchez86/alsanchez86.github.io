# sanchezpizarro.com

Source code for [www.sanchezpizarro.com](https://www.sanchezpizarro.com) — personal portfolio and technical blog of Ángel Sánchez, built as a static site with [Astro](https://astro.build/) and TypeScript.

## Features

- **Internationalization (i18n):** Full English (`en`, default) and Spanish (`es`) support with localized routes, `hreflang` alternates, and type-safe translation dictionaries.
- **Technical Blog:** Powered by Astro Content Collections (`Markdown` / `MDX`) with Zod frontmatter validation, `draft` support, automatic reading-time calculation, and localized RSS feeds (`/rss.xml` and `/es/rss.xml`).
- **SEO & Metadata:** Canonical URLs, sitemap (`/sitemap-index.xml`), `robots.txt`, Open Graph tags with a `1200×630` fallback image (`public/og-default.jpg`), Twitter `summary_large_image` cards, and JSON-LD structured data.
- **Analytics:** Google Analytics 4 integrated with Astro's `ClientRouter` via `astro:page-load`, enabled exclusively in production builds.
- **Contact Form:** Integrated with [Web3Forms](https://web3forms.com/), progressively enhanced to remain functional without JavaScript.
- **Automated Quality Gates:** CI/CD pipelines via GitHub Actions running Prettier, ESLint, Astro/TypeScript typechecks, and production builds before deploying to GitHub Pages.

## Prerequisites

- **Node.js** `24.x`
- **npm** (bundled with Node.js)

## Getting Started

No `.env` file is required for local development.

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Start the local development server at `http://localhost:4321`:

   ```bash
   npm run dev
   ```

## Environment Variables

This project does not use a local `.env` file. All environment variables are stored as **GitHub Actions Secrets** and injected exclusively during production deployments in `.github/workflows/astro.yml`:

| Variable                   | Purpose                                                                                                                                   |
| :------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------- |
| `PUBLIC_WEB3FORMS_KEY`     | Web3Forms access key for the contact form. When unset (local dev / PR checks), submissions fall back gracefully to the direct email link. |
| `PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 measurement ID. When unset (local dev / PR checks), the analytics scripts are omitted from the build.                  |

If you ever need to test one of these integrations locally without creating a `.env` file, pass it inline when starting Astro:

```bash
PUBLIC_WEB3FORMS_KEY=your_key npm run dev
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

- **Pull Requests (`ci.yml`):** Any PR targeting `master` runs `npm ci`, `npm run check`, and `npm run build` without injecting production secrets.
- **Production (`astro.yml`):** Pushes to `master` (or manual workflow dispatches) verify `npm run check`, build the static bundle with `PUBLIC_WEB3FORMS_KEY` and `PUBLIC_GA_MEASUREMENT_ID` from GitHub Secrets, and deploy to GitHub Pages.
