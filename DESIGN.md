# Osmo Editorial design guidelines

A portfolio page should tell readers what problem a project solves, show the result, and give them a clear next step. Open a project page with a short heading and an image of the outcome. For comparisons and process descriptions, switch to a background that supports reading and align the columns. Give each section one focal point and one primary action.

## Color

Change the background where the subject changes. Charcoal suits an introduction or showcase. Light backgrounds suit articles, lists, and comparisons. A section can set its own theme within a page. The roles below also apply to a light section nested inside a dark one.

| Role                         | Light                 | Dark                | Use                                                             |
| ---------------------------- | --------------------- | ------------------- | --------------------------------------------------------------- |
| `surface`                    | `#F4F4F4`             | `#1F1E1C`           | Page or section background                                      |
| `surface-container`          | `#EAEAEA`             | `#2A2926`           | Cards, image frames, and nested content                         |
| `surface-container-high`     | `#FFFFFF`             | `#353430`           | A surface that needs an additional level of separation          |
| `on-surface`                 | `#1F1E1C`             | `#F4F4F4`           | Primary text                                                    |
| `on-surface-variant`         | `#605E5B`             | `#AEABA7`           | Secondary text and metadata                                     |
| `outline`                    | `#797774`             | `#605E5B`           | More prominent boundaries                                       |
| `outline-variant`            | `#D8D6D2`             | `#3B3A36`           | Subtle row dividers                                             |
| `primary` / `on-primary`     | `#6840FF` / `#FFFFFF` | Same as light theme | Electric violet for the primary action                          |
| `secondary` / `on-secondary` | `#A1FF61` / `#1F1E1C` | Same as light theme | Lime for a selected option, a key figure, or a featured benefit |
| `error` / `on-error`         | `#BA1A1A` / `#FFFFFF` | Same as light theme | Error message background and its text                           |

The extended palette includes `primary-40` (#5E32F5), `primary-90` (#E6DEFF), `secondary-90` (#9CFA5D), and `coral-cta` (#F2543D with #1F1E1C text). Violet is the default for a primary call to action (CTA). Reserve coral for a distinct decision and let one accent dominate the section. Use a neutral button when the image already carries strong color. Check every text and background pair where it appears, including hover and focus states. Indicate selection with a check mark, text, or a distinct border as well as color.

## Typography

Use **Inter** with Vietnamese glyph support for headings, body text, and labels. Use **JetBrains Mono** for index numbers, code, and technical metadata. Reserve **Caveat** for short handwritten notes beside images. Set prices, terms, and instructions in Inter. Left-align long passages and break headings at natural phrase boundaries.

The three middle columns give font size and line height, weight, and letter spacing. Dimensions are in pixels at the browser's default font size and can be implemented in rem.

| Role          | Size / line height            | Weight | Letter spacing  | Use                 |
| ------------- | ----------------------------- | ------ | --------------- | ------------------- |
| `display-lg`  | 32 / 36 narrow · 72 / 76 wide | 500    | −1 → −2.5 px    | Page heading        |
| `headline-lg` | 28 / 34 narrow · 48 / 55 wide | 500    | −0.75 → −1.5 px | Section heading     |
| `headline-md` | 32 / 38                       | 500    | −0.75 px        | Major group heading |
| `title-lg`    | 24 / 31                       | 500    | −0.3 px         | Card title          |
| `body-lg`     | 18 / 27                       | 400    | 0               | Lead paragraph      |
| `body-md`     | 16 / 24                       | 400    | 0               | Body copy           |
| `label-md`    | 14 / 18                       | 500    | 0               | Buttons and labels  |
| `label-sm`    | 13 / 16                       | 500    | 0.2 px          | Secondary label     |
| `mono-sm`     | 12 / 15                       | 500    | 0.5 px          | Technical index     |
| `annotation`  | 20 / 24                       | 500    | 0               | Handwritten note    |

For `display-lg` and `headline-lg`, interpolate from a viewport width of 25rem to 75rem (400 and 1200 px when 1rem = 16 px). Outside that range, use the nearest endpoint. Interpolate each role's font size, line height, and letter spacing. Test a two-line heading containing “Ấ”, “Ồ”, “Ử”, and “ự” both at rest and inside its animation container. If the marks clip, increase the line-height token for `lang="vi"` or expand the clipping area. Leave room for marks above and below the letters and for the space between lines.

## Grid and spacing

| Context           | Guideline                                                                                                                                                                                                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Content container | Center the container and cap its width at 1200 px. Use horizontal margins of 16–24 px on phones and 24–64 px on wide screens. Align headings, hero images, and controls to the same edges.                                                                                                                                     |
| Reading           | Use a single text column up to 42rem wide. Illustrations may extend to the page's alignment edges.                                                                                                                                                                                                                             |
| Comparison        | For three items, use one column below 48rem, two from 48rem, and three from 75rem. For two items, cap the grid at two columns. Use column gaps of 16, 24, and 32 px across these viewport ranges. Align labels, prices, and specifications, and keep image ratios consistent. On narrow screens, stack items in reading order. |
| Showcase          | Show part of the next card or use a counter. Confine horizontal scrolling to the card strip. Keep the heading and previous/next controls aligned with the rest of the page.                                                                                                                                                    |
| Spacing scale     | Use 4, 8, 16, 24, 32, 48, 64, and 96 px. Leave 4–8 px between a label and its value, and 16–24 px between groups inside a card. Independent sections usually need 64–96 px on wide screens and 48 or 64 px on narrow screens.                                                                                                  |

Leave more space between groups than within them. If the heading, image, and button compete for attention, first reduce the size or colored area of a secondary element.

## Imagery, shape, and depth

- Choose an image that answers a reader's question. For software, show the screen at the step being explained. For a service, show the deliverable. For a physical object, show it in context to convey scale. Recheck the crop on phones. Give informative images alt text in the page's language.
- The radius scale is `sm` 4 px, default 8 px, `md` 12 px, `lg` 16 px, `xl` 24 px, `arch` 48 px, and `full` 9999 px. Use 4–12 px for images, videos, and information-dense cards. Use pill shapes for short buttons, chips, and filters. An arch or oval frame suits a showcase image when the crop leaves enough room around the subject.
- Separate surfaces with tonal changes and a 1 px border. For an inset image in a rounded card, subtract the inset from the outer radius and clamp the inner radius to a minimum of 0. Give peer items the same dimensions, perspective, and elevation. Overlap items when their stacking order indicates which item is active.
- Content cards sit flat on their background. An overlay that needs separation may use two charcoal shadow layers. Use a vertical offset / blur of 2 / 4 px at 6% opacity for the first layer and 4 / 8 px at 3% for the second. Keep the boundary visible on a dark background.
- Choose an icon set with consistent stroke weight in sizes of 14, 16, 20, and 24 px. Use arrows for navigation and a plus or chevron for expansion. Give icon-only buttons an accessible name that describes the action. Place decorative marks outside the hit area and hide purely decorative marks from screen readers.

## Motion

| Interaction           | Duration | Easing                          |
| --------------------- | -------- | ------------------------------- |
| State feedback        | 120 ms   | `cubic-bezier(0.2, 0, 0, 1)`    |
| Interactive card lift | 220 ms   | `cubic-bezier(0.2, 0, 0, 1)`    |
| Surface entrance      | 300 ms   | `cubic-bezier(0.16, 1, 0.3, 1)` |
| Accordion open/close  | 200 ms   | `cubic-bezier(0.2, 0, 0, 1)`    |

The default delay is 0. When the order of showcase images matters, stagger their entrances by 40 ms and cap the total delay at 120 ms. Make content and controls available immediately. Animate only `transform` and `opacity`. Update colors, layout height, and accessibility states immediately. Show or hide accordion panels according to their state. The icon may rotate or the content may fade in. When `prefers-reduced-motion` is active, disable movement, smooth scrolling, and page transitions. Make the final state and content usable immediately.

## Home portrait stage

The Home introduction uses a pure white editorial surface with the owner’s high-contrast monochrome stipple portrait (`public/images/profile/head-stipple-contrast.png`, prepared from `head-stipple.png`). Preserve its fine marks on white with multiply blending; keep eyes, nose, and lips distinct at hero size. Crossfade a restrained, animated code-stipple canvas into the sharp source as the scroll scene progresses. Keep the greeting ink-dark and the name and subtitle in contrast-safe muted ink. Keep a shared 2:3 coordinate stage for the head, glasses, beanie, and alignment layers; size the beanie to the hairline and keep the glasses frame light enough to leave the eyes legible. Use charcoal ink, with blue reserved for lens tint and small details. Keep ambient code marks at or below 0.14 opacity. Place brief annotations beside the portrait on wide screens and in normal flow on narrow screens. Keep the localized heading, concise role and UTC2 / Ho Chi Minh City line, social links, and featured-project action readable without overlap.

The portrait stage may use a sticky scroll scene when motion is allowed. Hold the portrait for a deliberate sequence: lift the beanie first, slide the glasses away second, then hold on the uncovered face before the featured-project section follows. Keep the sequence long enough to make those steps distinct. Keep the headline, portrait, social links, and featured-project action available at rest. Buttons remain keyboard reachable and clearly named. On narrow screens and when reduced motion is active, return the scene to natural document flow, stop ambient loops, and expose its content without a scroll sequence.

## Components and interaction cues

| Component                 | Appearance and behavior                                                                                                                                                                                                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Buttons and links         | Give each decision one primary action. Use a filled primary button and a quieter treatment for secondary actions. Use links for navigation. Underline inline links or give them another recognizable cue. Show keyboard focus and press feedback. Let buttons grow to fit their Vietnamese or English label. |
| Cards                     | Use a consistent order for the image, project name, and comparison details. Give each link to a project detail page the project's name.                                                                                                                                                                      |
| Filters, badges, and tabs | A badge describes a state. A filter shows its selection and updates together with the results. Associate each tab with its panel and support arrow-key navigation. Make keyboard focus visually distinguishable from selection.                                                                              |
| Accordion / FAQ           | Make the entire question row a button. Its name, icon, and expanded state must match the visible panel. Enter and Space toggle it.                                                                                                                                                                           |
| Carousel                  | Provide keyboard-operable previous/next buttons and support swiping. Show part of the next item or a counter so readers can tell there is more content.                                                                                                                                                      |
| Text and annotations      | Place labels close to what they describe. Use handwriting only to add context to an image. Follow the type roles for headings, paragraphs, labels, and metadata.                                                                                                                                             |

## Voice and copy

Write directly and specifically. Use sentence case for body copy, questions, and filters. Label actions with a **verb and an object**, such as “View project” or “Book a consultation”. Put durations, terms, and benefits that affect the decision beside the button. While a booking request awaits approval, show “Booking request sent”. Show “Booking confirmed” only after the system confirms it.
