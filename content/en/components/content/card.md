---
title: "Card"
description: "Group content blocks on a filled surface with a thin border and rounded corners."
profile: reference
---

# Card

:badge[sf-card]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

A card groups content such as a heading, paragraph, list, and action on a separate surface with a thin border and rounded corners. Use it to distinguish a group from the surrounding page, for example a catalog product, pricing plan, or feed item. The component has no JavaScript of its own.

## Example

:::example {id="components/card/overview" label="Card with a heading"}
:::

## Markup

The example above shows the minimal markup: `<div class="sf-card">` containing the content blocks.

- Blocks form a single column with a uniform gap taken from the content text spacing token (`--sf-content--space-text`).
- The card resets child margins so headings and paragraphs do not add their usual page spacing.
- A card has no semantics of its own. If its content is an article or link, place that element inside the card.

The `content.card` content block uses this component (`props.variant`: `default` or `plain`). A `content.grid` containing cards arranges them into columns. See [Content blocks](/en/guide/layouts/content-and-data/content-types/).

## Variants

### Borderless

`sf-card--plain` • [Reference](#classes)

Use `sf-card--plain` to keep the column layout without a fill, border, or padding. This works for a card grid that needs no frames.

:::example {id="components/card/plain" label="Cards with and without borders"}
:::

### Composition

Use ordinary content blocks inside the card, such as a heading, paragraphs, a list, and a button. They form one column with the standard text gap. The card needs no special parts. Use `sf-button--full-width` for a full-width button.

:::example {id="components/card/composition" label="Pricing plan card"}
:::

### Card grid

A grid lays cards out in one column on a phone and in two or three columns at wider sizes. Mark up a collection of similar cards as a `ul` list. Link the heading so a screen reader announces the title instead of the entire card.

:::example {id="components/card/grid" label="Three article cards in a list"}
:::

## Accessibility

In forced colors mode the border uses `CanvasText`.
## Classes

| Item | Classes |
|:---|:---|
| Block | `sf-card` |
| Parts | `sf-card-header` |
| Modifiers | `sf-card--plain` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These variables are the component’s public styling interface. Renames and removals require advance notice in the change log, just like attribute changes. The Framework leaves them unset, so you can define them on the component (`.sf-card`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence to keep those states visible.

| Variable | Description | Default |
|:---|:---|:---|
| `--sf-card-background-color` | Card fill. | `var(--sf-surface-card)` |
| `--sf-card-color` | Card text color. | `var(--sf-on-surface)` |
| `--sf-card-border-color` | Card border color. | `var(--sf-outline-variant)` |
| `--sf-card-border-width` | Card border width. | `var(--sf-px)` |
| `--sf-card-radius` | Card corner radius. | `var(--sf-radius--surface)` |
| `--sf-card-padding-block` | Padding above and below the content. | `var(--sf-space-2)` |
| `--sf-card-padding-inline` | Padding to the left and right of the content. | `min(var(--sf-space-2), 8%)` |
| `--sf-card-gap` | Gap between content blocks. | `var(--sf-content--space-text)` |
| `--sf-card-title-size` | Card title font size. | `var(--sf-heading-6--size)` |
| `--sf-card-title-weight` | Card title font weight. | `var(--sf-text--font-weight-6)` |

```css
.sf-card {
  --sf-card-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change with any release, so leave them unset in project code. Defaults come from the base block rule (`.sf-card`). Only modifiers set variables that have no default.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-card--radius` | `var(--sf-card-radius, var(--sf-radius--surface))` | `border-radius`, `border-start-start-radius`, `border-start-end-radius` |

## See also

- Recipes: [Record card](/en/recipes/edit/record-card/), [Tile dashboard](/en/recipes/notify/dashboard/), [Settings form](/en/recipes/edit/settings-form/)
