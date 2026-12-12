---
name: seed-to-primitive
description: Use this guide to derive primitives for typography, grids, color, radius, shadows, and motion, and to check their values before assigning semantic roles.
---

# Derive Osmo Editorial primitives from seeds

**Inputs** are the role and visual targets in [DESIGN.md](../DESIGN.md). **Outputs** are CSS variables whose values you can measure. For example, the page heading should measure 32 px on a narrow screen, 72 px on a wide one, and 52 px halfway through the interpolation range.

Choose the group you need below. You can combine the CSS blocks in order in `src/styles/tokens.css`. Each block progresses from seeds to primitives and shows the semantic names that callers use. If a token already exists, update its declaration. Use the [token workflow](design-tokens.md) to decide where a new value belongs.

## 1. Typography — interpolate between two endpoints

Let `V` be the viewport width and let `t = clamp(0, (V − Vmin) / (Vmax − Vmin), 1)`. For endpoints `a` and `b`, the interpolated value is `a + (b − a) × t`. With widths in pixels, the coefficient of `vw` is `100 × (b − a) / (Vmax − Vmin)`, and the intercept is `a − Vmin × (b − a) / (Vmax − Vmin)`. For a heading that grows from 32 to 72 px across a 400–1200 px viewport range, the fluid part of the expression is `12px + 5vw` when 1rem = 16px.

In the CSS below, `--fluid-step` is a length that varies from 0 to 1rem. Its multipliers are the numerical differences between the endpoints expressed in rem. The same interpolation step drives font size, line height, and letter spacing.

```css
:root {
    --seed-viewport-start: 25rem;
    --seed-viewport-span-rem: 50;
    --fluid-step: clamp(0rem, calc((100vw - var(--seed-viewport-start)) / var(--seed-viewport-span-rem)), 1rem);

    --seed-display-min: 2rem;
    --seed-headline-min: 1.75rem;
    --size-display: calc(var(--seed-display-min) + 2.5 * var(--fluid-step));
    --size-headline: calc(var(--seed-headline-min) + 1.25 * var(--fluid-step));
    --line-display: calc(var(--size-display) + 0.25rem);
    --line-headline: calc(2.125rem + 1.3125 * var(--fluid-step));
    --track-display: calc(-0.0625rem - 0.09375 * var(--fluid-step));
    --track-headline: calc(-0.046875rem - 0.046875 * var(--fluid-step));

    --type-hero: var(--size-display);
    --leading-display: var(--line-display);
    --tracking-display: var(--track-display);
    --type-title-section: var(--size-headline);
    --leading-section: var(--line-headline);
    --tracking-section: var(--track-headline);
}
```

| Viewport at a 16 px root font size | Display size / line height / letter spacing | Headline size / line height / letter spacing |
| ---------------------------------- | ------------------------------------------- | -------------------------------------------- |
| ≤ 400 px                           | 32 / 36 / −1 px                             | 28 / 34 / −0.75 px                           |
| 800 px                             | 52 / 56 / −1.75 px                          | 38 / 44.5 / −1.125 px                        |
| ≥ 1200 px                          | 72 / 76 / −2.5 px                           | 48 / 55 / −1.5 px                            |

To explore a new type step, try the modular scale `base × rⁿ`. With a 16 px base and `r = 1.125`, step 1 gives 18 px, the lead paragraph size. Ratios of 1.2–1.333 create larger intervals. For display type, adding a fixed 4 px to the font size brings the line-height-to-size ratio from 1.125 to about 1.056 as the heading grows. You can estimate tracking with `−0.01em × k` (try `k` from 1 to 4), then match the two endpoints in the table. Test “Ấ”, “Ử”, and “ự” on both lines before adjusting `--leading-display` for a locale.

## 2. Spacing and grids — change column counts at breakpoints

Calculate spacing as `unit × k`. With a unit of 0.25rem, the multipliers 1, 2, 4, 6, 8, 12, 16, and 24 reproduce the full project scale. Choose a larger step for gaps between sections. A geometric scale such as `unit × rⁿ` or a Fibonacci sequence produces different steps and is suitable when exploring a new layout rhythm.

```css
:root {
    --seed-space-unit: 0.25rem;
    --seed-grid-cols: 1;
    --seed-grid-gap-units: 4;
    --space-6: calc(var(--seed-space-unit) * 6);
    --grid-track-count: var(--seed-grid-cols);
    --grid-gap: calc(var(--seed-space-unit) * var(--seed-grid-gap-units));
    --card-padding: var(--space-6);
    --comparison-gap: var(--grid-gap);
    --comparison-columns: var(--grid-track-count);
}

@media (min-width: 48rem) {
    :root {
        --seed-grid-cols: 2;
        --seed-grid-gap-units: 6;
    }
}

@media (min-width: 75rem) {
    :root {
        --seed-grid-cols: 3;
        --seed-grid-gap-units: 8;
    }
}

.comparison {
    display: grid;
    gap: var(--comparison-gap);
    grid-template-columns: repeat(min(var(--comparison-columns), var(--item-count, 3)), minmax(0, 1fr));
}
```

For two cards, set `--item-count: 2` on the grid. Each column's width is `(W − (N − 1) × G) / N`, where `W` is the **width of the grid's content box**, `N` is the actual column count, and `G` is the column gap. At a wide viewport, a 1024 px content box with three columns and two 32 px gaps gives three 320 px columns. Use `@media` for the discrete column change. Type sizes continue to interpolate through the breakpoint.

## 3. Color — anchor each scale to its brand color

Take violet and lime from their approved roles in the [color palette](../DESIGN.md). To derive a shade within a color family, keep the hue `H`, choose a lightness `Lᵢ`, and calculate chroma as `Cᵢ = Cbase × αᵢ`. The example uses `α = 0.15 / 1 / 0.55` for a pale tint, the base color, and an experimental dark shade. The numbers 100, 500, and 800 label the steps in this example scale.

```css
:root {
    --seed-violet: #6840ff;
    --seed-lime: #a1ff61;
    --violet-500: var(--seed-violet);
    --lime-500: var(--seed-lime);
    --violet-100: oklch(from var(--seed-violet) 94% calc(c * 0.15) h);
    --violet-800: oklch(from var(--seed-violet) 35% calc(c * 0.55) h);
    --violet-pressed: color-mix(in oklch, var(--violet-500), black 10%);
    --violet-wash: oklch(from var(--violet-500) l c h / 0.12);

    --bg-accent: var(--violet-500);
    --bg-accent-pressed: var(--violet-pressed);
    --bg-selection: var(--lime-500);
}
```

Use color mixing for derived states and alpha for overlays that let the background show through. If the base color changes in a nested theme, recalculate the derived color at that theme boundary. To explore a new palette, rotate hue using `(H + ΔH) mod 360`. Try ±30° for analogous colors, ±120° for a triad, ±150° for split complements, and 180° for the opposite hue. Lime has its own seed. For a new neutral step, try the charcoal hue with low chroma, around 0.004–0.015. Use the specified values for existing surfaces. Check colors you plan to use against the extended palette, and measure text contrast **after compositing over the actual background**. The contrast ratio depends on the resulting foreground and background colors together. Neither OKLCH lightness nor hue alone gives that ratio.

## 4. Corner radii — scale the radius and subtract the inset

Start with a base radius of 0.5rem. Multipliers of 0.5, 1, 1.5, 2, 3, and 6 produce 4, 8, 12, 16, 24, and 48 px at the default root font size. The pill radius is 9999 px. For concentric rounded shapes, measure the inset between the two edges in question, including the border width if present.

```css
:root {
    --seed-radius-base: 0.5rem;
    --shape-lg: calc(var(--seed-radius-base) * 2);
    --shape-pill: 9999px;
    --card-radius: var(--shape-lg);
}

.project-card {
    --card-inset: 0.5rem;
    --card-inner-radius: max(0px, calc(var(--card-radius) - var(--card-inset)));
    border-radius: var(--card-radius);
    padding: var(--card-inset);
}

.project-card > .preview {
    border-radius: var(--card-inner-radius);
    overflow: hidden;
}
```

In this borderless card, a 16 px outer radius and an 8 px inset give the image an 8 px radius. Increasing the inset to 20 px brings the inner radius to 0. Calculate the variable on the card so each variant can set its own inset.

## 5. Elevation — two shadow layers for an overlay

Cards get their default separation from surfaces and borders. Where [DESIGN.md](../DESIGN.md) calls for an overlay shadow, calculate the vertical offset and blur of layer `n` as `Y₀ × 2ⁿ` and `blur₀ × 2ⁿ`. Use two layers, `n = 0, 1`, with opacity weights of 1 and 0.5. Use the project's charcoal as the shadow color.

```css
:root {
    --seed-charcoal: #1f1e1c;
    --neutral-charcoal: var(--seed-charcoal);
    --seed-shadow-y: 2px;
    --seed-shadow-blur: 4px;
    --seed-shadow-alpha: 0.06;
    --shadow-layer-near: 0 var(--seed-shadow-y) var(--seed-shadow-blur)
        oklch(from var(--neutral-charcoal) l c h / var(--seed-shadow-alpha));
    --shadow-layer-far: 0 calc(var(--seed-shadow-y) * 2) calc(var(--seed-shadow-blur) * 2)
        oklch(from var(--neutral-charcoal) l c h / calc(var(--seed-shadow-alpha) * 0.5));
    --shadow-overlay: var(--shadow-layer-near), var(--shadow-layer-far);
    --elevation-card: none;
    --elevation-overlay: var(--shadow-overlay);
}
```

Compare the same overlay on light and dark backgrounds. On a dark surface, use a tonal difference and a visible border so readers can still identify the edge when the shadow is hard to see.

## 6. Motion — derive the four specified durations

Use a 20 ms unit so each approved duration has a whole-number multiplier. The duration is `T = 20 ms × m`. Choose the easing curve for the interaction from the [motion table](../DESIGN.md). For an ordered image sequence, calculate the delay on each image so the expression reads that image's index.

```css
:root {
    --seed-duration-unit: 20ms;
    --seed-stagger-unit: 40ms;
    --time-6: calc(var(--seed-duration-unit) * 6);
    --time-10: calc(var(--seed-duration-unit) * 10);
    --time-11: calc(var(--seed-duration-unit) * 11);
    --time-15: calc(var(--seed-duration-unit) * 15);
    --motion-state-duration: var(--time-6);
    --motion-accordion-duration: var(--time-10);
    --motion-lift-duration: var(--time-11);
    --motion-enter-duration: var(--time-15);
    --time-stagger: var(--seed-stagger-unit);
    --motion-sequence-step: var(--time-stagger);
    --motion-ease-state: cubic-bezier(0.2, 0, 0, 1);
    --motion-ease-enter: cubic-bezier(0.16, 1, 0.3, 1);
}

.showcase[data-sequence] .preview {
    transition-property: opacity;
    transition-duration: var(--motion-enter-duration);
    transition-timing-function: var(--motion-ease-enter);
    transition-delay: calc(clamp(0, var(--item-index, 0), 3) * var(--motion-sequence-step));
}

@media (prefers-reduced-motion: reduce) {
    :root {
        --seed-duration-unit: 0ms;
        --seed-stagger-unit: 0ms;
    }
}
```

Multipliers of 6, 10, 11, and 15 give 120, 200, 220, and 300 ms. Image indices start at 0. The first five images have delays of 0, 40, 80, 120, and 120 ms. Use this sequence only when the order of a showcase matters. With reduced motion enabled, all durations and delays in this example resolve to 0. Opening a panel and showing its content must work independently of an animation-end event.

**Done when** measurements at the two endpoints and the midpoint match the type table, the grid switches to the correct number of columns at each breakpoint, and all four durations resolve to 0 with reduced motion enabled. For color and elevation changes, check both themes using the [UI review workflow](ui-review.md).
