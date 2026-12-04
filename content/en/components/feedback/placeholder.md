---
title: "Placeholder"
description: "Explain why a section is empty, a search returned no results, or no data is available."
profile: reference
---

# Placeholder

:badge[sf-placeholder]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

A placeholder explains an empty state, such as no data, no search results, or a section with no entries. While waiting for data, show a [skeleton](/en/components/feedback/skeleton/). The [Empty state smart component](/en/smart/feedback/empty-state/) can show a processing state with a loading indicator or percentage ring in the icon circle (`kind="processing"`, `value`). It also provides predefined reasons and action buttons.

## Example

:::example {id="components/placeholder/basic" label="Empty section with an action"}
:::

## Markup

The example above shows the minimum markup. Inside `sf-placeholder`, place `sf-placeholder__visual` and `sf-placeholder__content`. Inside the content, put `sf-placeholder__header` with `sf-placeholder__title` and `sf-placeholder__description`, followed by `sf-placeholder__actions`.

- The block, `sf-placeholder__content`, and `sf-placeholder__title` are required. The title names the state.
- Use `sf-placeholder__description` to explain the reason or suggest a next step.
- `sf-placeholder__visual` holds an illustration or large icon. It is a direct child of the block and does not shrink.
- If the user can resolve the situation, place one clearly labeled button in `sf-placeholder__actions`.
- The component works without JavaScript.

## Variants

### Layout

`sf-placeholder--column`, `sf-placeholder--row` • [class reference](#classes)

The default `sf-placeholder--column` layout centers the illustration above the text. Use it for an empty state in the middle of a section. For a wide region such as the space above a table, use `sf-placeholder--row` to place the illustration beside the text and align the text to the inline start.

:::example {id="components/placeholder/overview" label="Placeholder layouts"}
:::

### Empty, no results, and error states

The same markup covers three common cases. In a new section, use the title to explain what belongs there and a primary button to create the first entry. For a search with no results, mention the query and provide a button to clear it. If data fails to load, use an error-colored icon, explain why, and offer a retry button.

:::example {id="components/placeholder/states" label="Empty section, no search results, and loading error"}
:::

## Accessibility

- Use a heading element (`h2`–`h4`) at the section’s level so the empty state appears in the page heading structure.
- The illustration is decorative. Give the icon `aria-hidden="true"` or the image an empty `alt`.
- If an empty state appears after a user action such as searching or filtering, wrap the placeholder in a region with `role="status"` to announce it.
- Label the button with the action, such as “Create project.” A state label such as “Empty” does not describe the action.

## Classes

| Role | Classes |
|:---|:---|
| Block | `sf-placeholder` |
| Parts | `sf-placeholder__actions`, `sf-placeholder__content`, `sf-placeholder__description`, `sf-placeholder__header`, `sf-placeholder__title`, `sf-placeholder__visual` |
| Modifiers | `sf-placeholder--column`, `sf-placeholder--row` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

Modifiers set the internal variables the component reads. The table shows how these values determine its appearance. Their names and implementation can change. Use shared tokens to style a project or edit a smart component’s template for deeper customization (see [Component variables](/en/guide/components/what-is/#component-variables)). Defaults come from the base block rule (`.sf-placeholder`). Where no default is listed, only modifiers set the variable.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-placeholder--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-placeholder--color` | `var(--sf-on-surface)` | `color` |
| `--sf-placeholder--description-color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-placeholder--description-height` | `var(--sf-text--height)` | `line-height` |
| `--sf-placeholder--description-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-placeholder--gap` | `var(--sf-space-1)` | `gap` |
| `--sf-placeholder--title-height` | `var(--sf-heading-4--height)` | `line-height` |
| `--sf-placeholder--title-size` | `var(--sf-heading-4--size)` | `font-size` |
| `--sf-placeholder-actions--gap` | `var(--sf-gap--actions)` | `gap` |
| `--sf-placeholder-content--gap` | `var(--sf-placeholder-right--gap, var(--sf-space-1))` | `gap` |
| `--sf-placeholder-header--gap` | `var(--sf-placeholder-top--gap, var(--sf-space-1/3))` | `gap` |

## See also

- [Skeleton](/en/components/feedback/skeleton/)
- [Featured icon](/en/components/content/featured-icon/)
