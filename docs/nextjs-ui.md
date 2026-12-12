---
name: nextjs-ui
description: Use this guide to set up a Next.js App Router portfolio, add a page or component, or update routing, data, and SEO for Vietnamese and English.
---

# Build the Vietnamese–English portfolio UI in Next.js

**Inputs** include the page type, the question the reader wants answered, real data or imagery, and the next action. For a project detail page, gather the project name in both languages, an image of the outcome, a description of the work, and a link to view the project. **Output** is a page that readers can reach through the site's usual entry points, with a route and content for each locale.

## Where the implementation belongs

| Project location                                                                                                      | Responsibility                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `src/app/[locale]/layout.tsx`                                                                                         | Shared layout for the locale, fonts, document language, Navbar, and Footer                                         |
| `src/app/[locale]/page.tsx`, `work/page.tsx`, `work/[slug]/page.tsx` (the last two paths are relative to `[locale]/`) | Home page, project list, and project detail pages                                                                  |
| `src/i18n/routing.ts`, `src/messages/{vi,en}.json`                                                                    | Locale configuration, navigation, and translations for UI labels                                                   |
| `src/data/projects.ts`                                                                                                | Project data types and localized content. Projects using MDX can store content in `content/vi/` and `content/en/`. |
| `src/components/ui/`, `composite/`, `sections/`, `layout/` (all under `src/components/`)                              | Base elements, composite components, sections, and layout components                                               |
| `src/styles/tokens.css`, `src/app/globals.css`                                                                        | Token values and Tailwind mappings                                                                                 |

## Seven steps from app shell to pages

1. **Set up locales and fonts.** Configure `vi` and `en` for next-intl and the `[locale]` route. Set `<html lang={locale}>` to the current locale in the layout that owns the `html` element. Use `next/font` to load the fonts specified in [DESIGN.md](../DESIGN.md), including Vietnamese glyphs. Assign the font to the source variable for its type role. Give both dictionaries matching keys for navigation and footer labels.
2. **Create the first tokens.** Follow [Build design tokens](design-tokens.md), then [Map tokens to Tailwind](tailwind-v4.md). Test one heading and one surface/text pair in a section before applying them more widely.
3. **Build the shell and navigation.** Place Navbar, LanguageSwitcher, and Footer in the shared layout. Test a direct link to a detail page. If you use Lenis or page transitions, preserve natural scrolling, keyboard focus, and reduced-motion behavior.
4. **Build the base elements.** Start with Button, Badge or Tag, Divider, Icon, and headings as the page needs them. A button takes its label through children or props and grows to fit. If the repository has samples in `components/button.html`, `card.html`, `accordion.html`, `tabs.html`, or `typography.html`, use the `COMPONENT` comments to find the matching variants. Follow [DESIGN.md](../DESIGN.md) for appearance and behavior.
5. **Assemble composite components.** Build ProjectCard from an image, title, and link. Use the same approach for BentoCard, InteractivePreview, or FaqAccordion when the content calls for them. Test the longest name in each language at the narrowest supported width.
6. **Connect data to sections.** Give each project a stable identity. Store shared UI labels in dictionaries and keep project-specific titles, descriptions, image alt text, and content with the project. Connect the data to Hero, SelectedWork, About, or Contact according to the page's purpose. Show a section when it contains something readers need.
7. **Assemble pages and metadata.** Compose the home page, project list, and detail pages from sections. Use `generateMetadata` with the current locale and data to generate the title, description, canonical URL, and language alternates. Run the relevant checks in [Review the UI](ui-review.md).

## Stay on the same page when switching languages

| Starting point                                         | Action            | Expected result                                                                                                                |
| ------------------------------------------------------ | ----------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `/en/work`                                             | Choose Vietnamese | Open `/vi/work` with the list and labels in Vietnamese.                                                                        |
| `/en/work/du-an-a`, with a shared slug in both locales | Choose Vietnamese | Open `/vi/work/du-an-a` and stay on project A.                                                                                 |
| A detail page with a different slug for each locale    | Switch languages  | Look up the same project ID and use its slug in the target locale. LanguageSwitcher and `hreflang` links use the same mapping. |

Read the pathname and dynamic parameters from the project's routing configuration. On a locale switch, build the equivalent destination route and carry over any query parameters that still apply. Test the reverse direction and reload the destination URL directly. Publish a language alternate only when the corresponding content exists.

**Done when** readers can enter from the list, open a project, switch languages, and continue the same task. Both versions have the necessary labels, headings, metadata, and interaction states.
