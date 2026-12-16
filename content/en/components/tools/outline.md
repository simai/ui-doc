---
title: "Table of contents"
description: "The deprecated table of contents class works until 2027-01-01. Use sf-contents for a page’s table of contents."
profile: reference
---

# Table of contents

:badge[sf-outline]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

SIMAI Framework is retiring `sf-outline` because its name overlaps with the `--sf-outline` color role. Its classes keep their existing appearance until 2027-01-01. The first use on each page is recorded in `SF.deprecations`. For a page’s table of contents, use [Table of contents](/en/smart/navigation/contents/) (`<sf-contents>`), which marks the current section as the user scrolls.

| Previous markup | Replacement |
|:---|:---|
| `nav.sf-outline` with `sf-outline__list` lists | `<sf-contents>` |

The following reference covers pages that still use the original markup.

## Example

:::example {id="components/outline/overview" label="Page table of contents"}
:::

## Markup

The example above shows the minimum markup. Inside `nav.sf-outline`, nest a `ul.sf-outline__list` containing an `li` for each `sf-outline__link` link. A nested `ul.sf-outline__list` inside an `li` adds an indented level.

- Give the `<nav>` root an accessible name to distinguish the table of contents from the site’s main navigation.
- Match the list hierarchy to the headings. An `h2` is a top-level entry and an `h3` is nested. Avoid skipping levels for indentation.
- Link to each heading’s `id` (for example, `href="#install"`).
- The component works without JavaScript. The application marks the current section.

## States

### Current section

A link with `aria-current="location"` uses the `--sf-primary-container-active` background and `--sf-on-primary-container` text color, with no stripe at the start of the line. Set this attribute only on the link to the section currently on screen. The `data-sf-outline-active` attribute gives a link the same appearance, but screen readers do not announce it.

:::example {id="components/outline/state-current" label="Default and current links"}
:::

### Focus

When the user tabs to a link, `:focus-visible` displays a focus ring. The example uses the `focus-visible` class, which the component styles the same way as `:focus-visible`.

:::example {id="components/outline/state-focus" label="Focused link"}
:::

## Accessibility

- Give the `nav` an `aria-label` such as “Page contents” to distinguish it from other navigation regions.
- Set `aria-current="location"` so screen readers can announce the current section.
- Keep links in the same order as headings on the page.
- Each nested level is indented at the logical start of the line. The indentation mirrors in right-to-left text.

## Classes

| Role | Classes |
|:---|:---|
| Parts | `sf-outline__link`, `sf-outline__list` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

The component reads its own variables, and modifiers set their values. The table shows how these values affect its appearance. Component variables are internal and can change. To customize the project, use shared tokens. To change a smart component’s presentation more extensively, edit its template (see [Component variables](/en/guide/components/what-is/#component-variables)). Defaults come from the base block rule (`.sf-outline`). Only modifiers set variables without a default.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-outline--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-outline--current-background` | `var(--sf-primary-container-active)` | `background-color` |
| `--sf-outline--current-color` | `var(--sf-on-primary-container)` | `color` |
| `--sf-outline--current-indicator` | `var(--sf-transparent)` | `border-inline-start-color` |
| `--sf-outline--gap` | `var(--sf-space-1/3)` | `gap`, `padding-top`, `padding-block-start` |
| `--sf-outline--hover-background` | `var(--sf-surface-container-hover)` | `background-color` |
| `--sf-outline--hover-color` | `var(--sf-on-surface)` | `color` |
| `--sf-outline--indent` | `var(--sf-space-2)` | `padding-inline-start` |
| `--sf-outline--indicator-width` | `var(--sf-a2)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-outline--link-padding-block` | `var(--sf-space-1/4)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-outline--link-padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-start` |

## See also

- [Scrollbar](/en/components/tools/scrollbar/)
- [Table of contents (`<sf-contents>`)](/en/smart/navigation/contents/)
