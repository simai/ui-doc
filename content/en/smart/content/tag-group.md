---
title: "Tag group"
description: "Group tags with one Tab stop, arrow-key navigation, Delete, an overflow count, and single or multiple filter selection."
---

# Tag group

:badge[sf-tag-group]{variant=outline scheme=on-surface size=1/2} :badge[1.2.1]{variant=outline scheme=on-surface size=1/2}

A tag group arranges [tags](/en/smart/content/tags/) for removable selections, list filters, table cells, cards, or articles. The group handles spacing, single-row overflow with “+N,” keyboard controls, and list semantics. The page supplies the tags. For a choice between two to five options, use a [segmented control](/en/smart/actions/segmented/).

## Example

Remove a city with its close button or `Delete`. The group reports the action and the page removes the tag. See the JavaScript tab for the code.

:::example {id="smart-components/tag-group/overview" label="Selected cities" log="sf-tag-close" log_console=true log_open=false}
:::

## Markup

Place ordinary `<sf-tag>` elements inside the group. The group names and lays out the row without moving or rerendering its tags.

```html
<sf-tag-group aria-label="Cities">
  <sf-tag kind="default" closable text="Moscow" close-label="Remove Moscow"></sf-tag>
  <sf-tag kind="default" closable text="Kazan" close-label="Remove Kazan"></sf-tag>
</sf-tag-group>
```

- Set `aria-label` to describe the tags for screen readers.
- The page handles removal. The close button and `Delete` dispatch `sf-tag-close` from the tag, and the page removes the element:

```js
group.addEventListener('sf-tag-close', (event) => event.target.remove());
```

## Variants

### Layout

`layout` • default `row` • [reference](#attributes)

| Value | When to use it |
|:---|:---|
| `row` | Filters, table cells, or cards: keep one row. Tags retain their width. Items that do not fit move behind a trailing “+N” control. The first tag always remains visible. |
| `wrap` | Forms: wrap onto additional lines so all tags stay visible. |

Tags are 4 px apart horizontally and vertically. “+N” opens a panel with the hidden tags. Their close buttons and checkboxes work as they do in the row.

:::example {id="smart-components/tag-group/layout" label="Single row and wrapping"}
:::

### Filter selection

`selection` • default `none` • [reference](#attributes)

For filter tags (`kind="checkbox"`), the group manages selection:

| Value | When to use it |
|:---|:---|
| `none` | Each tag acts independently. The group does not track selection. |
| `one` | Allow one selected filter. Selecting a tag clears the others. Pressing the selected tag again clears it. |
| `many` | Allow any combination of filters. |

A tag is identified by its `key` or, if omitted, its text. `selected` gives the selected key (the first in `many` mode). `selectedIds` gives all selected keys in order. A user selection dispatches `sf-tag-group-select` with `detail` of `{ids, id, selected}`: the entire selection, the activated tag, and its new selection state.

:::example {id="smart-components/tag-group/selection" label="Single and multiple filters" log="sf-tag-group-select" log_console=true log_open=false}
:::

## Behavior

### Keyboard

The row occupies one `Tab` stop. Focus returns to the last focused tag.

| Key | Behavior |
|:---|:---|
| `←`, `→` | Move between adjacent tags and “+N.” Directions reverse on right-to-left pages. |
| `Home`, `End` | Move to the first or last tag. |
| `Delete`, `Backspace` | Remove the focused tag if removable, then focus a neighbor. |
| `Enter`, `Space` | Activate the tag to select a filter or open “+N.” |
| `Escape` | Close the overflow panel and return focus to “+N.” |

## Accessibility

- The group is a list (`role="list"`) with each tag as an item. Name it with `aria-label`, for example “Selected cities” or “Order filters.”
- By default, close buttons are named “Remove” without the tag name. Set a distinct `close-label` such as “Remove Boston” on each tag.
- `Delete` and `Backspace` remove a tag and focus its neighbor.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `layout` | string | `row` | `row`, `wrap` | `row` keeps one line for filters, a table cell, or a card. Tags that do not fit appear in a popover opened by “+N.” `wrap` displays every tag over as many lines as needed, suitable for forms. |
| `selection` | string | `none` | `none`, `one`, `many` | For filter tags (`kind="checkbox"`), `none` leaves each tag independent, `one` allows one selection that can be cleared, and `many` allows any combination. In `one` and `many`, the group reports selection with `sf-tag-group-select`. |
| `selected` | string | empty | — | The chosen tag's key (its key, else its text; §18.2); with selection many, the first chosen. Writable: chooses that tag and no other |
| `aria-label` | string | empty | — | Accessible name for the row announced with the list, such as “Cities” or “Filters.” Recommended. Alternatively, use `aria-labelledby` to reference a heading. |
| `selected-ids` | list | `[]` | — | The keys of the chosen tags in the row's order (§18.2). Writable: chooses those tags and no other (with selection one, the first) |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding element property in camelCase. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

The component exposes no public methods.

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-tag-group-select` | `{ ids: array, id: any, selected: boolean }` | A user selected or cleared a filter tag in `one` or `many` mode. `ids` contains the whole selection, `id` identifies the activated tag, and `selected` gives its new state. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-tag-group>`, contract `smart.tag-group`, version `1.2.1` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product verification is pending, and future releases may change the component. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a list. Provide a label or `aria-label`. Tab enters the row once. Left and Right navigate tags and “+N.” Home and End reach either end. Delete or Backspace removes a removable focused tag and focuses its neighbor. Enter or Space opens “+N,” and Escape closes it. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tag-group` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tag-group` |

## See also

- [Tags](/en/smart/content/tags/) — tag variants, sizes, selection, and removal.
- [Segmented control](/en/smart/actions/segmented/) — choose between two to five options with buttons.
- [Popover](/en/smart/overlays/popover/) — displays hidden tags from “+N.”
