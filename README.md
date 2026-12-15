# Đoàn Xuân Tín — Osmo Editorial Portfolio

A bilingual portfolio for **Doan Xuan Tin / Đoàn Xuân Tín**, built with Next.js App Router, React, TypeScript, next-intl, Tailwind CSS v4, and the Osmo Editorial design system. The release candidate is prepared locally; it has not been deployed publicly.

## Routes

| Page     | English        | Tiếng Việt     |
| -------- | -------------- | -------------- |
| Home     | `/en`          | `/vi`          |
| Projects | `/en/projects` | `/vi/projects` |
| About    | `/en/about`    | `/vi/about`    |
| Contact  | `/en/contact`  | `/vi/contact`  |

`/` redirects to `/en`; `/projects`, `/about`, and `/contact` redirect to the English pages. `/contact.vcf` serves the UTF-8 vCard used by the NFC-ready Contact page.

## Stack and structure

- **Next.js 16.5, React 19, TypeScript** with App Router, Server Components, Cache Components, and React Compiler.
- **next-intl** provides English and Vietnamese routes and dictionaries.
- **Tailwind CSS v4** consumes semantic tokens defined in `src/styles/tokens.css` and `src/app/globals.css`.
- **Fonts** are self-hosted in `public/fonts` (Inter, JetBrains Mono, and Caveat, including Vietnamese glyphs).
- **Motion** uses tokenized CSS transitions and animations. Lenis and OGL remain unused.
- **Tests** use Node's test runner, Playwright, and Axe.

```text
src/app/          Localized pages, redirects, metadata routes, and vCard endpoint
src/components/   Shared UI, composites, page sections, and layout
src/content/      Profile, projects, and career roadmap data
src/i18n/         Locale routing and request configuration
src/lib/          vCard, navigation, UI behavior, and site metadata helpers
src/messages/     English and Vietnamese dictionaries
src/styles/       Design tokens
tests/e2e/        Browser, responsive, accessibility, identity, and SEO coverage
public/fonts/     Self-hosted font files
```

## Local development and release checks

Use Node.js 26 or later and pnpm 12.29.0 (the version in `package.json`).

```bash
pnpm install
pnpm dev
pnpm check
pnpm test:unit
pnpm test:e2e
pnpm build
pnpm start
```

`pnpm start` serves the most recent production build and should be run after `pnpm build`. Playwright starts the configured local development server automatically when one is not already available. The E2E suite covers 320, 390, 768, 1024, 1280, 1440, and 1920 pixel widths.

## Before a public deployment

Set `NEXT_PUBLIC_SITE_URL` to the site's real HTTPS origin before building. When it is unset or invalid, metadata, sitemap, and robots use `http://localhost:3000` so local builds remain usable.

```dotenv
NEXT_PUBLIC_SITE_URL=https://YOUR-REAL-DOMAIN
```

Supply the owner's approved portrait and About photo, real project screenshots and workflow imagery, and the official CV PDF. Update `src/content/profile.ts` and `src/content/projects.ts` only with assets and public URLs that have been provided and verified. Until those assets exist, image frames and unavailable links remain clean placeholders or are omitted. No photos, CV, or external project destinations are fabricated.

After adding the real domain and assets, rerun the checks above and review both locales on mobile and desktop before deploying. This repository is not deployed by the release-candidate workflow.
