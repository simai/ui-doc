---
title: "Skeleton"
description: "Reserve space for content with matching shapes while its data loads."
---

# Skeleton

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

A skeleton reserves the space of the loading content with gray shapes for text lines, an avatar, image, or card. Users see the layout in advance, and the page stays still when data arrives. Use a [spinner](/en/smart/feedback/spinner/) when the layout is unknown, or a [progress bar](/en/smart/feedback/progress-bar/) when the completed fraction is known.

The element uses the [skeleton classes](/en/components/feedback/skeleton/). Use these classes for static markup without JavaScript.

## Example

:::example {id="smart-components/skeleton/overview" label="Loading an author card"}
:::

## Markup

A tag with no attributes represents one text line:

```html
<sf-skeleton></sf-skeleton>
```

Put the skeleton in place of the eventual content inside the region that is waiting for data. Give the region `aria-busy="true"` (see Accessibility).

## Variants

### Shape

`kind` • default `text` • [reference](#attributes)

Set `kind` to `text` for a line (default), `circle` for a circle, `square` for a button or thumbnail, or `rounded` for a card or image. Text bars and squares use the control radius (`--sf-radius--ui`), while rounded blocks use the card radius (`--sf-radius--surface`). Without `width` and `height`, circles, squares, and blocks have equal dimensions at their size step. At size `1` they match button and avatar height. A circle without `type` reserves avatar space, as in the first example. Use `type="icon"` to match an icon at the same step.

:::example {id="smart-components/skeleton/kind" label="Skeleton shapes"}
:::

### Size

`size` • default `1` • [reference](#attributes)

`size` sets each shape’s height on the text scale, from `1/7` to `7` (default `1`). Match the eventual text size.

:::example {id="smart-components/skeleton/sizes" label="Shape height on the text scale"}
:::

### Lines

`count`, `width`, `height` • [reference](#attributes)

`count` sets the number of shapes in an element from 1 to 20. `width` and `height` accept comma-separated lists that cycle through the shapes. For example, `width="100%,80%,60%"` defines three lines of different lengths. Use percentages, dimension tokens such as `a8` or `b4`, or `var(--sf-…)`. Other values are ignored.

:::example {id="smart-components/skeleton/lines" label="Lines"}
:::

### Motion

`animation` • default `pulse` • [reference](#attributes)

`animation` selects `pulse` for a gentle opacity change (default), `wave` for a moving highlight, or `none` for static shapes. With reduced motion enabled, the shapes stay still.

:::example {id="smart-components/skeleton/animation" label="Shape motion"}
:::

## Behavior

### Replace with content

The application controls the skeleton. Keep it in place until the response arrives, then replace it with the content.

```js
const region = document.querySelector('#author');
region.setAttribute('aria-busy', 'true');
const author = await api.getAuthor(id);
region.replaceChildren(renderAuthor(author));
region.removeAttribute('aria-busy');
```

In the example the response arrives after a second and a half. The button restores the skeleton and reloads the card.

:::example {id="smart-components/skeleton/replace" label="Card after the response" preview=sandbox}
:::

## Accessibility

- The shapes convey no information on their own. They are hidden from screen readers and do not receive focus.
- Set `aria-busy="true"` on the surrounding region to convey loading. Remove it once the content is in place.
- For a long wait, announce loading once per region with `role="status"` text instead of announcing each shape.
- When data is missing or loading fails, replace the skeleton with explanatory text.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `size` | string | `1` | `1/7`, `1/6`, `1/5`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | — |
| `width` | string | `100%` | — | Widths cycle through a comma-separated list: percentages, `a0`–`a9` or `b0`–`b9` dimensions, or `var(--sf-...)`. Other values are ignored. Defaults to 100%. |
| `height` | string | empty | — | Heights cycle through a comma-separated list: percentages, `a0`–`a9` or `b0`–`b9` dimensions, or `var(--sf-...)`. Other values are ignored. When empty, the size step determines height. A `type="icon"` shape ignores explicit width and height. |
| `count` | integer | `1` | 1 to 20 | — |
| `animation` | string | `pulse` | `pulse`, `wave`, `none` | — |
| `kind` | string | `text` | `text`, `circle`, `square`, `rounded` | Placeholder shape: text line, circle, square, or rounded block. |
| `type` | string | empty | empty, `icon` | `type="icon"` reserves icon space and works with any `kind`. |
| `items` | string | empty | — | — |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Rendering template name. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes on the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, for example `max-width: 20rem`. |

Each attribute has a corresponding camelCase property on the element: for example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
|:---|:---|:---|
| `setState(nextState: object)` | object | Writes each key as a kebab-case attribute. false, null, undefined, or an empty string removes it. true sets an empty attribute. Other values are converted to strings. |

### Events

The component has no events of its own. For inherited events, see [Base interface](/en/guide/smart-components/model/#base-interface).

### About this component

| | |
|:---|:---|
| Tag | `<sf-skeleton>`, contract `smart.skeleton` version `1.3.3` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Covered by its own documented test scenario. Product validation is pending and the component may change in later releases. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | No explicit screen reader role. Provide a label or `aria-label` where appropriate. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/skeleton` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-skeleton` |

## See also

- [Skeleton](/en/components/feedback/skeleton/) in class-based markup.
- [Spinner](/en/smart/feedback/spinner/) for a wait with an unknown layout.
- Recipes:  [Choice cards](/en/recipes/find/choice-cards/), [First paint](/en/recipes/progress/first-paint/)
