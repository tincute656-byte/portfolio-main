# Working on the Osmo Editorial portfolio

These rules apply across the Vietnamese–English portfolio built with Next.js App Router, next-intl, and Tailwind CSS v4. Choose the row that matches your task. For a small change, go straight to the relevant step.

## Choose a workflow

| Task                                                                                                 | Steps, in order                                                                                                                                                                                        | Expected outcome                                                                                |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Set up the portfolio                                                                                 | Start with step 1 of [Build the Next.js UI](docs/nextjs-ui.md) → [Build design tokens](docs/design-tokens.md) → [Map tokens to Tailwind](docs/tailwind-v4.md) → continue with the app shell and pages. | Both languages can open the same page, and readers can switch languages in place.               |
| Add a page, section, or component                                                                    | Read the [design guidelines](DESIGN.md) → start [Build the Next.js UI](docs/nextjs-ui.md) at the relevant step → [Review the UI](docs/ui-review.md).                                                   | Both versions have real, fully translated content, and readers can complete the primary action. |
| Change the visual identity or a design rule                                                          | Update the [design guidelines](DESIGN.md) → [Build design tokens](docs/design-tokens.md) → check screens that share the affected styles.                                                               | The implementation and design guidelines reflect the same decision.                             |
| Derive type, spacing, color, radius, shadow, or duration values from seeds                           | Use the [seed-to-primitive formulas](docs/seed-to-primitive.md) → [Build design tokens](docs/design-tokens.md) to assign semantic roles.                                                               | The formulas have concrete inputs and meet the design targets at supported sizes.               |
| Handle a one-off UI value                                                                            | See “Handle a new value” in [Build design tokens](docs/design-tokens.md) → [Map tokens to Tailwind](docs/tailwind-v4.md) if a new utility is needed.                                                   | Reuse an existing role, keep the exception local, or migrate matching uses to a shared token.   |
| Fix a utility that shows the wrong color in a dark section or the wrong type after a language switch | See “Trace an incorrect utility value” in [Map tokens to Tailwind](docs/tailwind-v4.md) → [Build design tokens](docs/design-tokens.md) if the source value is wrong.                                   | The same component picks up the correct value for its section and language.                     |
| Update translations, language switching, or SEO                                                      | See “Stay on the same page when switching languages” in [Build the Next.js UI](docs/nextjs-ui.md) → check the routes using [Review the UI](docs/ui-review.md).                                         | The equivalent page displays the correct data, labels, and metadata.                            |
| Review the UI or investigate a defect                                                                | [Review the UI](docs/ui-review.md) → use the ownership table below to find where the fix belongs.                                                                                                      | Record the scenarios tested, their results, and any open issues.                                |

## Project rules

1. **Give each decision one home.** This file owns project-wide rules and directs readers to the right workflow. [DESIGN.md](DESIGN.md) defines how the interface looks, how it behaves, and how it addresses readers. Each file in `docs/` guides one task. When a rule changes, update the file that owns it and link to it from related guides.
2. **Implement styles by role.** Tokens follow three layers, `Seed → Primitive → Semantic`. Components consume semantic tokens or utilities mapped to those roles. Put light and dark variants and locale-specific adjustments in the semantic layer. The token workflow explains when to keep an exception local to a component.
3. **Share components across both languages.** Use `src/app/[locale]/` for routes, dictionaries for labels, and localized data for project content. Pass content to components through props or children. Set the correct `lang` and keep readers on the same item when they switch languages.
4. **Reuse before extending.** Look for tokens, utilities, and components that already serve the same purpose. Assemble base elements into composites, then sections and pages. If the repository has HTML component samples, look up the relevant `<!-- COMPONENT: … -->` markers before building a variant.
5. **Test the scope of the change.** Try the affected flow in Vietnamese and English, on narrow and wide screens, and with a keyboard. For color or motion changes, also check the relevant themes or reduced-motion setting. Run the repository's existing checks for the code you changed.

## Where to make a correction

| Decision to change                                                       | Where to update it                                                                    |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| Color, typography, layout, imagery, motion, component behavior, or voice | [DESIGN.md](DESIGN.md), then the affected implementation                              |
| Shared CSS value or context-dependent variable                           | `src/styles/tokens.css`, following the [token workflow](docs/design-tokens.md)        |
| Class name or utility-to-token mapping                                   | `src/app/globals.css`, following the [Tailwind workflow](docs/tailwind-v4.md)         |
| Route structure, data, dictionaries, or components                       | The corresponding part of `src/`, following the [Next.js workflow](docs/nextjs-ui.md) |
| Project rules, order of work, or a link to a workflow                    | This file. If only the steps for one task have changed, update its skill in `docs/`.  |

If a code sample uses different colors, fonts, or durations, check it against [DESIGN.md](DESIGN.md). The Osmo Editorial specification supplies the design values. The token and Tailwind guides explain how to implement them. For a deliberate change to the specification, record the new design decision before applying it throughout the codebase.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
