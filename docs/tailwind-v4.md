---
name: tailwind-v4
description: Use this guide to expose tokens as Tailwind CSS v4 utilities or trace a class that resolves to the wrong value in a theme or language context.
---

# Map design tokens to Tailwind CSS v4

**Inputs** are the CSS variables declared using the [token workflow](design-tokens.md) and a component that needs them. **Outputs** are utilities the component can use in JSX across all its supported contexts.

## Define the mappings

1. Import Tailwind and `src/styles/tokens.css` in `src/app/globals.css`. Load the global stylesheet once from the active root layout.
2. When a theme variable references a project CSS variable, declare it in a top-level `@theme inline` block. The generated utility uses the reference directly, so the browser resolves the semantic token where the class is applied. Use different names on the two sides of the mapping to avoid a circular reference.
3. Expose only the namespaces you need. For a numeric scale utility, use the base variable in the mapping calculation. For card padding, section spacing, and other design roles, choose names that describe the purpose.

| Purpose                            | Tailwind variable                               | Example source variable                          | Resulting class                        |
| ---------------------------------- | ----------------------------------------------- | ------------------------------------------------ | -------------------------------------- |
| Page surface, primary text, border | `--color-canvas`, `--color-ink`, `--color-line` | `--bg-page`, `--text-primary`, `--border-subtle` | `bg-canvas`, `text-ink`, `border-line` |
| CTA background and text            | `--color-accent`, `--color-on-accent`           | `--bg-accent`, `--text-on-accent`                | `bg-accent text-on-accent`             |
| Primary font                       | `--font-sans`                                   | `--type-family-sans`                             | `font-sans`                            |
| Font size with line height         | `--text-hero`, `--text-hero--line-height`       | `--type-hero`, `--leading-display`               | `text-hero`                            |
| Spacing scale                      | `--spacing`                                     | `--seed-space-unit`                              | `gap-4`, `p-6`                         |
| Semantic spacing                   | `--spacing-card`, `--spacing-section`           | `--card-padding`, `--section-gap-y`              | `p-card`, `py-section`                 |
| Outer and inner radii              | `--radius-card`, `--radius-card-inner`          | `--card-radius`, `--card-inner-radius`           | `rounded-card`, `rounded-card-inner`   |
| Container width                    | `--container-page`                              | `--container-max`                                | `max-w-page`                           |
| Easing                             | `--ease-state`                                  | `--motion-ease-state`                            | `ease-state`                           |

This minimal example uses three variables from the token workflow. Extend the block with entries from the table as the component needs more roles.

```css
@import 'tailwindcss';
@import '../styles/tokens.css';

@theme inline {
    --color-canvas: var(--bg-page);
    --color-ink: var(--text-primary);
    --spacing-card: var(--card-padding);
}
```

```tsx
import type {ReactNode} from 'react'

export function ProjectIntro({children}: {children: ReactNode}) {
    return (
        <section data-theme="dark" className="bg-canvas p-card text-ink">
            {children}
        </section>
    )
}
```

4. To use a named duration, apply `duration-(--motion-state-duration)` together with `transition-opacity` or `transition-transform` on the element that moves. Choose the effect and its reduced-motion behavior according to [DESIGN.md](../DESIGN.md).
5. When a group of properties recurs, encapsulate it in a shared component or with `@utility`. If the project deliberately restricts the default color utilities, inventory the classes in use, then place `--color-*: initial;` before the theme's color mappings.

## Trace an incorrect utility value

| Symptom                                                           | What to inspect on the affected element                                                                                                      | Where to fix it                                                                                                                                |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| A class appears in JSX but is missing from the built CSS          | Check the full class name in a source file Tailwind scans, its namespace, and the stylesheet import.                                         | Class declaration, import path, or theme mapping                                                                                               |
| A background works on a light page but is wrong in a dark section | Inspect `background-color`, `--bg-page`, and the nearest element with `data-theme`. Also test a light section nested inside a dark one.      | If the token value is wrong, fix its scope in `tokens.css`. If the token is correct but the class reads another variable, fix `@theme inline`. |
| Font size is correct but Vietnamese line height is wrong          | Compare `html.lang`, `--leading-display`, and the computed `line-height`. Look for an overriding `leading-*` utility or local style.         | Correct the language attribute or line-height mapping, or remove the override where it is applied.                                             |
| A value is empty or falls back to its default                     | Trace `var()` back to its declaration. Check for an undefined variable, a reference cycle, or a derived value calculated in the wrong scope. | Correct the name or move the calculation into the scope where all its inputs are available.                                                    |

**Done when** the build contains the utilities in use, the same JSX gets the correct surface and text colors in both themes, and the heading's computed style matches the locale. If you need another color or type size, return to the [token workflow](design-tokens.md) before opening a new namespace.
