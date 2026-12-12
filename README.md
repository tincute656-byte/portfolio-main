# Xuân Tín — Portfolio

A bilingual personal portfolio built with Next.js App Router, next-intl, and Tailwind CSS v4. English is the default language; Vietnamese is available at /vi.

## Run locally

Use Node.js 26 or newer and pnpm:

~~~bash
pnpm install
pnpm dev
~~~

Open [http://localhost:3000](http://localhost:3000). The home route forwards to /en.

## Update the portfolio

Most portfolio content lives in [src/data/portfolio.ts](src/data/portfolio.ts):

- Profile name, role, location, email, and GitHub link
- Home page introduction and about preview
- Project titles, descriptions, roles, tags, artwork labels, and source links
- About page story, working approach, and career milestones

Change the visible interface labels in src/messages/en.json and src/messages/vi.json. Both files use matching sections and keys.

The page structure and visual styling live in src/app/[locale]/ and src/components/. Edit a shared component there when a visual change should apply to both languages. Design values are collected in src/styles/tokens.css; page and component rules are in src/app/[locale]/globals.css.

Set NEXT_PUBLIC_SITE_URL to the deployed website origin to generate absolute canonical and language-alternate URLs. Until then, the pages still render with local routes.

## Routes

- /en and /vi — home
- /en/projects and /vi/projects — project explorer
- /en/about and /vi/about — story and roadmap
- /en/contact and /vi/contact — contact links
