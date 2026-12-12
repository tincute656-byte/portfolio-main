---
name: design-tokens
description: Use this guide to build a token set, vary values by theme or language, or decide when to promote a local exception to a shared token.
---

# Build and maintain design tokens

**Input** is a specific need, such as “the project card surface in a dark section”, and the place where it occurs. Look up the value and context in [DESIGN.md](../DESIGN.md). **Output** is a reusable role in `src/styles/tokens.css` or an exception scoped to one component.

## Choose the layer that owns the value

| What needs to change                                  | Layer     | How to handle it                                                                                                                           |
| ----------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| A parameter that shapes the whole system              | Seed      | Define an input such as the spacing unit or an approved brand color. Keep only parameters you need to control.                             |
| A value on a scale that has no assigned role yet      | Primitive | Name it for its place in the scale, such as `--space-6` or `--neutral-charcoal`. Derive it from a formula or use the exact approved value. |
| A purpose or a mapping that varies by theme or locale | Semantic  | Use names such as `--bg-page`, `--text-primary`, or `--card-padding`. A role may point to different primitives in different contexts.      |
| A geometric adjustment for one component              | Local     | Scope the variable to that component. Derive it from an existing token where possible.                                                     |

Values flow from Seed to Primitive to Semantic. Keep formulas easy to trace in DevTools, usually with at most two nested `calc()` expressions. Brand color anchors, icon sizes, border widths, and easing curves can be set directly as primitives to preserve their specified values.

## Build the initial token set

1. **Identify the roles.** Start with the first screen and list the roles it needs across five groups (color, typography, spacing and radius, motion, and layout). In layout, give container width and header height separate roles if the page uses both throughout. Add roles when you have a use for them.
2. **Build the underlying scales.** Choose the relevant group in the [seed-to-primitive formulas](seed-to-primitive.md). Use the worked examples to calculate values and check them at narrow, intermediate, and wide viewports before assigning roles.
3. **Name tokens by purpose.** Map surface/text pairs, secondary text, borders, font families, size and line height, card padding, section spacing, and motion. Give text on a CTA and text on a selected item distinct roles. Choose names that work across pages.
4. **Define each context.** Assign the full set of color roles to `:root, [data-theme="light"]` and `[data-theme="dark"]`. If Vietnamese diacritics clip in testing, adjust line height at `html[lang="vi"]`. Let theme colors and locale-specific type roles inherit independently.
5. **Test a real component.** Place the same component in a light section, a dark section, and a light section nested inside a dark one. Switch between Vietnamese and English and inspect the computed values on the element itself. Expose the roles needed in JSX through the [Tailwind workflow](tailwind-v4.md).

The example traces card padding from the base unit to its semantic role. The multiplier `6` identifies a step on the spacing scale.

```css
:root {
    --seed-space-unit: 0.25rem;
    --space-6: calc(var(--seed-space-unit) * 6);
    --card-padding: var(--space-6);
}
```

For the theme example, assume that `--neutral-off-white` and `--neutral-charcoal` already contain the colors specified in [DESIGN.md](../DESIGN.md). Set both the surface and text roles at each theme boundary.

```css
:root,
[data-theme='light'] {
    --bg-page: var(--neutral-off-white);
    --text-primary: var(--neutral-charcoal);
}

[data-theme='dark'] {
    --bg-page: var(--neutral-charcoal);
    --text-primary: var(--neutral-off-white);
}
```

For a derived value such as `color-mix(in oklch, var(--bg-accent), black 10%)`, test the hover color with the text color that appears on it. If an input changes in a nested theme, redeclare the mix at that boundary so the browser uses the local input. Likewise, when padding varies between cards, calculate `max(0px, calc(var(--card-radius) - var(--card-padding)))` on the card so its inner radius follows the actual inset.

## Handle a new value

1. Look for an existing role with the same purpose. An error message and a CTA may share a color code. Give them separate role names so each can change independently.
2. Keep the first occurrence of an exception local to the component. At the second occurrence, note both locations and compare their purpose. At the third independent use for the same purpose, promote the value to a shared token. You can declare a core state already defined in the design guidelines as soon as it is needed.
3. When promoting a value, use the table above to choose its layer, name it, and add a mapping if JSX needs a utility. Find **all** previous uses by value and purpose, then migrate them to the new name. One existing primitive can serve several semantic roles.
4. Test the affected scope. Change a semantic variable on one section in DevTools. Components using that role within the section should change together, while the surrounding area retains its own theme.

**Done when** you can trace the component to the correct role and design value, each context produces the expected result, and all uses serving the same purpose have migrated to the shared token.
