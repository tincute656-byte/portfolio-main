---
name: ui-review
description: Use this guide to review a page, component, or token change across the relevant viewport sizes, languages, themes, and input methods.
---

# Review the UI before handoff

**Inputs** are the implemented page or component, the scope of the change, and an action the reader needs to complete. Compare the result with [DESIGN.md](../DESIGN.md). **Outputs** are the results for each scenario, reproducible defects, and the place to fix each one.

## Choose test cases

Open a real URL in Vietnamese and English. Choose a short piece of content and a long one with diacritics. For a shared token change, include another place that uses the same role. For LanguageSwitcher, start on a project anchor such as `/projects#wordsprint`. For a theme change, place the same component on a light surface, on a dark surface, and in a light section nested inside a dark one.

## Run the checks

| Check                             | Action                                                                                                                                                       | Pass criteria                                                                                                                                      |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hierarchy and content             | Scan the heading, image, and CTA, then perform the action named on the button.                                                                               | The subject and next step are clear. Relevant terms appear beside the action. Feedback describes what actually happened.                           |
| Layout and images                 | Resize from a wide to a narrow viewport. Inspect comparisons, image crops, and card strips.                                                                  | Columns stack in reading order, labels align, and the image subject remains in frame. Horizontal scrolling is confined to regions designed for it. |
| Vietnamese and English typography | Switch languages with a two-line heading and a long button label visible. Watch animated headings during the transition as well.                             | Upper and lower marks are visible, lines stay clear of each other, and labels fit. Font and line-height values match their design roles.           |
| Themes and contrast               | Measure text against its actual background, including secondary text, links, CTAs, and error states. Move keyboard focus across light and dark surfaces.     | Text, controls, and focus indicators meet the project's contrast criteria. Selection remains recognizable without color cues.                      |
| Keyboard and accessible names     | Use Tab, Shift+Tab, Enter, and Space as appropriate. Try the arrow keys in a tab group. Inspect names and states in the accessibility tree.                  | The primary action is reachable, focus order is logical, icon buttons have names, and expanded or selected states match the content.               |
| FAQ, filters, and carousel        | Activate the entire FAQ row, reselect a filter, try previous/next, and swipe the strip.                                                                      | The correct panel toggles, filter selection and results update together, and all cards are reachable by keyboard and touch.                        |
| Reduced motion                    | Enable reduced motion, reload, then open a panel or navigate.                                                                                                | Readers can see the content and new state and complete navigation with the effects disabled.                                                       |
| Routes and SEO                    | Open a project anchor directly (such as `/projects#wordsprint`), switch VI → EN → VI, reload each URL, and inspect the document head and language attribute. | Both switches stay on the same project. The title, description, canonical URL, hreflang links, and document language identify the correct version. |

Run the rows that apply to the change. For a card that showed the wrong color in a dark section, retest that card in all three theme contexts, check its focus state, then try another card of the same type. For a new portfolio, run every row on pages that contain the corresponding components.

## Record and route defects

Record the **location · test conditions · action · expected result · actual result · result after the fix**. For example, on a narrow Vietnamese project page, a two-line heading clips the mark above “Ấ” when its animation finishes. Record which line clips and the computed `line-height` on that heading. This helps locate the cause in either the shared type token or the component's clipping container.

| Observation                                                               | Workflow                                                                                         |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| The same role is wrong in several components                              | [Build design tokens](design-tokens.md)                                                          |
| The semantic variable is correct but the class produces a different value | [Map tokens to Tailwind](tailwind-v4.md)                                                         |
| A single component clips text, loses focus, or lacks a translated label   | [Build the Next.js UI](nextjs-ui.md)                                                             |
| Switching locale loses the page, anchor, or metadata                      | See “Stay on the same page when switching languages” in [Build the Next.js UI](nextjs-ui.md).    |
| A color, type role, or behavior still needs a design decision             | Consult the [design guidelines](../DESIGN.md), then follow the [project workflow](../AGENTS.md). |

**Done when** you have recorded the scenarios you actually tested, compared observations with the expected results, and retested the fixes. Note any untested scope so the person receiving the handoff knows what remains.
