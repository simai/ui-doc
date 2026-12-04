---
title: "Breadcrumbs"
description: "Show the path from the site root to the current page and collapse long paths."
---

# Breadcrumbs

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.2.11]{variant=outline scheme=on-surface size=1/2}

Breadcrumbs show where a page fits in the site hierarchy. They link to its parents and end with the current page’s name. Long paths collapse automatically. Supply the path as a string or structured data. Use breadcrumbs below the second level when people need a way back to a section.

For static markup without JavaScript, use [class-based breadcrumbs](/en/components/navigation/breadcrumbs/).

## Example

:::example {id="smart-components/breadcrumbs/overview" label="Path to a product" preview=sandbox log="sf-breadcrumbs-press" log_console=true log_open=false}
:::

## Markup

Set the path with `items`.

```html
<sf-breadcrumbs aria-label="Product breadcrumb" items="Catalog::href=/catalog|Lamps"></sf-breadcrumbs>
```

The shorthand is a string with `|` between items and comma-separated fields after `::`, as in `Catalog::href=/catalog|Lamps`. Fields include `href`, `icon`, `target`, `rel`, `aria-label`, and the `disabled` flag. Alternatively, pass a JSON array with the same fields and the text in `label`, or add `<sf-breadcrumbs-item>` children with the same attributes.

The last item represents the current page. It renders as text with `aria-current="page"`. Other items with `href` render as links. An item without a URL renders as a button, and the application handles its activation event.

## Variants

### Icon

`separator-icon`, `home-label`, `home-icon` • [attribute reference](#attributes)

Use `icon` to add an icon to an item. Set `separator-icon` to change the default `chevron_right` separator. Use `home-label` and `home-icon` for the first item when it lacks its own label.

:::example {id="smart-components/breadcrumbs/icons" label="Icon"}
:::

### Long paths

`max-items` • default `0` • [attribute reference](#attributes)

If the path cannot fit on one line, the middle items collapse into an ellipsis (…). The first and last items remain visible. When pressed, the ellipsis includes the hidden items in `item.hiddenItems`. Set `max-items` to 3 or greater to also collapse paths that exceed that count. The default, `0`, sets no count limit.

:::example {id="smart-components/breadcrumbs/long-path" label="Long path"}
:::

### Current page

`current` • default `last` • [attribute reference](#attributes)

With `current="last"`, the last breadcrumb represents the current page and displays as text. Use `current="none"` for a trail of parent links above a heading that names the current page. Every breadcrumb with a URL remains a link. This is the default in an `sf-header-page` header.

:::example {id="smart-components/breadcrumbs/current" label="Current page and parent links above a heading"}
:::

### Sibling sections

`siblings` • [attribute reference](#attributes)

Enable `siblings` to show an arrow button after a breadcrumb. The button opens a menu of sections at the same level, so users can move from Frying pans to Saucepans without returning to the catalog. Supply the item’s siblings as a list of `{label, href}` objects in its `siblings` field. Items without siblings have no arrow button.

:::example {id="smart-components/breadcrumbs/siblings" label="Sibling section menu"}
:::

## States

### Disabled item

Set the item’s `disabled` flag to make it unavailable.

:::example {id="smart-components/breadcrumbs/state-disabled" label="Disabled item"}
:::

## Behavior

### Activating an item

Activating an item emits the bubbling, cancelable `sf-breadcrumbs-press` event. Its `event.detail` contains `item` (including `label`, `href`, `value`, `ellipsis`, and other fields), `index` (its position among visible items), and `items` (all visible items). The ellipsis item has `ellipsis: true` and `hiddenItems`. The `onItemClick(handler)` helper passes `(item, detail, event)` to the handler.

`event.preventDefault()` cancels expansion of the ellipsis only. An item with `href` still follows its link.

In a single-page application, give the item a `value` and omit `href`. The item renders as a button and the page handles navigation.

```js
const crumbs = document.querySelector('sf-breadcrumbs');
crumbs.onItemClick((item) => {
  if (item.href || item.ellipsis) return;
  router.navigate(item.value);
});
```

In the example, each item has a `value` and no `href`. A small page router displays the selected section without reloading.

:::example {id="smart-components/breadcrumbs/router" label="Navigate without reloading" preview=sandbox log="sf-breadcrumbs-press" log_open=false}
:::

## Accessibility

- The root is a named `nav` landmark. Its default name is localized (“Breadcrumb” in English). If a page has several trails, give each a distinct `aria-label`.
- The ellipsis button’s default accessible name is localized (“Show hidden breadcrumbs” in English). Use `expand-label` to override it.
- Links and the ellipsis button are ordinary `Tab` stops. The current page is outside the tab order and marked with `aria-current="page"`.
- Separators and icons are hidden from assistive technology. Give an icon-only item a name with its `aria-label` field.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `current` | string | `last` | `last`, `none` | Which crumb is the page. last: the crumb that says current, else the last crumb, unless it says current: false. none: a trail of parents above the page's heading, every crumb with an address a link. In sf-header-page's path slot the default is none. |
| `siblings` | boolean | false | — | Offer a crumb's siblings (items[].siblings) as a menu from a button after it. Off by default. |
| `separator-icon` | string | `chevron_right` | — | — |
| `home-icon` | string | `home` | — | — |
| `home-label` | string | empty | — | — |
| `item-class` | string | empty | — | — |
| `link-class` | string | empty | — | — |
| `current-class` | string | empty | — | — |
| `separator-class` | string | empty | — | — |
| `container-class` | string | empty | — | — |
| `expand-label` | string | — | — | Empty: the text of the page's language ("Show hidden breadcrumbs" in English). |
| `expand-on-ellipsis` | boolean | true | — | Whether a press on “…” opens its hidden crumbs as a menu beside it. false: the page handles sf-breadcrumbs-press itself. |
| `max-items` | integer | `0` | 0 or greater | A cap on the crumbs shown (3 or more): the start, “…” and the end. 0, the default: no cap; the trail folds only when it has no room for one line. |
| `aria-label` | string | empty | — | Empty: the text of the page's language ("Breadcrumb" in English). |
| `items` | array | `[]` | — | — |

#### Shared by all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Template variant name. |
| `root-class` | string | empty | — | Classes added to the root element the component draws. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` becomes `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `getCapturedItems()` | array of objects | Reads the captured sf-breadcrumbs-item children into plain item objects (label, href, icon, current, active, disabled, ellipsis, target, rel, itemClass, containerClass, ariaLabel, value, hiddenItems). |
| `getDisplayItems(items?: array)` | array of objects | Returns the items as they are shown: unless the ellipsis is open, the crumbs that fold -- by the max-items cap and by room -- are replaced by one ellipsis item holding them; every item is reindexed and at most one is current. |
| `setState(nextState?: object)` | object | Writes each key as a host attribute (camelCase to kebab-case): arrays as JSON, true as an empty attribute, false/null/undefined remove it. Returns the element. |
| `onItemClick(handler: function, options?: object\|boolean)` | object | Adds a listener for sf-breadcrumbs-press; the handler receives (item, detail, event). Returns the element. |

### Events

Events fire on the element and bubble. Event names use the [shared vocabulary](/en/guide/smart-components/names/). For base element events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-breadcrumbs-press` | `{ item: object, index: number, items: array }` | — |

### About the component

| | |
|:---|:---|
| Tag | `<sf-breadcrumbs>`, contract `smart.breadcrumbs` version `1.2.11` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. May change in future releases. Documented and tested in its own scenario, with product verification pending. |
| Before the code loads | The server reserves space with a line skeleton (`data-sf-skeleton="line"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Navigation landmark. Supply a label or `aria-label`. Use `Tab` to navigate, `Enter` on links, and `Enter` or `Space` on the ellipsis button. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/breadcrumbs` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-breadcrumbs` |

## See also

- [Steps](/en/smart/navigation/steps/) shows stages of a sequential process.
- [Tree](/en/smart/navigation/tree/) shows an entire hierarchy at once.
- [Class-based breadcrumbs](/en/components/navigation/breadcrumbs/) renders the same path with static markup.
- Recipes: [Admin shell](/en/recipes/navigate/admin-frame/), [Record card](/en/recipes/edit/record-card/), [Record list](/en/recipes/find/resource-list/)
