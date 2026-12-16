---
title: "Empty state"
description: "Explain why a list, panel, or page is empty: no data, no matches, insufficient access, or a loading error."
---

# Empty state

:badge[sf-empty-state]{variant=outline scheme=on-surface size=1/2} :badge[1.6.10]{variant=outline scheme=on-surface size=1/2}

An empty state explains why a list, panel, or page has nothing to show. Each reason has a corresponding icon, heading, explanation, and optional action.

## Example

:::example {id="smart-components/empty-state/overview" label="Four reasons"}
:::

## Markup

Supply the reason. Without `kind`, the component uses `no-data`:

```html
<sf-empty-state kind="nothing-found" heading-level="4"></sf-empty-state>
```

Set `heading-level` from 2 to 6 (default 3) to match the page’s heading structure. A full-page state typically needs level 2, while a panel needs level 3 or 4. The level does not affect visual styling. Pass any `sf-button` elements in the `actions` slot.

## Variants

### Reason

`kind`, `icon`, `heading` • [reference](#attributes)

| `kind` | Icon | Default heading and text |
|:---|:---|:---|
| `no-data` (default) | `inbox` | “Nothing here yet” / “Records will appear here when available” |
| `nothing-found` | `search_off` | “No results found” / “Try changing your query or filters” |
| `no-access` | `lock` | “Access denied” / “Contact your administrator” |
| `error` | `error` | “Unable to load” / “Try again” and a Retry button |
| `first-use` | `inbox` | First visit to a section: an explanation and a primary Create button |
| `offline` | `cloud_off` | “Offline” and Retry. Retries automatically when connectivity returns. |
| `processing` | Loading indicator | Work continues without user input. Explain what is happening and how long it will take. With `value`, a ring shows the percentage. |

Default text follows the page language. Override `icon`, `heading`, and `text` for a more specific reason, such as “No vehicles yet” and “Create your first vehicle.” Set the heading with `heading`. Browsers display the HTML `title` attribute as a tooltip when the pointer hovers over the block.

:::example {id="smart-components/empty-state/kinds" label="Reasons and custom text"}
:::

First visit, lost connection, and data being prepared:

:::example {id="smart-components/empty-state/more-kinds" label="first-use, offline, and processing"}
:::

### Size

`size` • default `1` • [reference](#attributes)

- Use `size="1/2"` inside a table or panel.
- `size="1"` — default;
- Use `size="2"` for a full page.

The size determines the icon, heading style, body text, and spacing. The maximum width is 28rem. Override it with `--sf-empty-state-max-inline-size`.

:::example {id="smart-components/empty-state/sizes" label="Empty state sizes"}
:::

### Compact layout

`layout`, `size`, `text` • [reference](#attributes)

`layout="inline"` (always used for `size="1/3"`) displays one row the height of a size 1/2 control with list-row padding. It contains a small icon, text (`text` or the reason’s default heading), and at most one link action, without a separate heading. Use it in menu, dropdown, and search lists. In a `listbox` or menu, keep it outside the list item so it is not treated as an option.

:::example {id="smart-components/empty-state/inline" label="Compact layout"}
:::

## Behavior

### Actions

Supply `sf-button` elements through the `actions` slot or set the `actions` property to `[{id, text, appearance}]`. Buttons from the property match the component size and dispatch `sf-empty-state-action` with `{id}`. With `kind="error"` and no custom actions, the component adds Retry (`id: retry`). An empty `actions = []` array or buttons in the slot count as custom actions and suppress Retry. Restore it with `actions = null`.

```html
<sf-empty-state kind="error" id="failed"></sf-empty-state>
<script>
  failed.addEventListener('sf-empty-state-action', (event) => {
    if (event.detail.id === 'retry') reload();
  });
</script>
```

## Accessibility

- With the default `live="auto"`, no results and errors are announced politely (`role="status"`). Other reasons are silent. Use `live="alert"` for an error triggered by a user action or `live="off"` when the host handles announcements.
- The heading is a real heading at `heading-level`, so the state appears in the page outline.
- The icon is decorative.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `kind` | string | `no-data` | `no-data`, `first-use`, `nothing-found`, `no-access`, `error`, `offline`, `processing` | Reason that supplies the default icon, tone, heading, and text. first-use offers Create (id create). error and offline offer Retry (id retry). offline also retries when connectivity returns. processing displays a loading indicator in the icon circle for work that completes without user input, or a percentage ring when value is set. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2` | `1/3` always uses the inline layout. Use `1/2` in a table or panel and `2` for a full page. The icon, heading style, and text scale together. Spacing matches sf-placeholder at all sizes. |
| `icon` | string | empty | — | Section icon (matching its menu item) for no-data and first-use. Defaults to inbox. Use filter_alt_off for no filter matches. Other reasons retain their own icon when unset. |
| `heading` | string | empty | — | — |
| `value` | number | — | 0 to 100 | For processing only. Completed percentage from 0 to 100, bounded and rounded to an integer. When set, the icon circle contains sf-progress-ring with a percentage. Otherwise a loading indicator spins. The inline layout always retains the indicator. The attribute name is provisional. |
| `text` | string | empty | — | — |
| `heading-level` | integer | `3` | 2 to 6 | Heading level in the page structure. Size controls its appearance. |
| `layout` | string | `block` | `block`, `inline` | inline gives a single row for a menu, dropdown, or search list, with a small icon, text, and at most one link action. It omits the heading. |
| `live` | string | `auto` | `auto`, `alert`, `off` | auto politely announces nothing-found and error. Other reasons are silent. Use alert for an error triggered by a user action or off when the application announces it. |
| `expressive` | boolean | false | — | Optional decoration. Adds one soft primary-colored circle behind the full-page icon (size 2) for no data or no matches. Lists, tables, and cards stay plain. The strict style is the default. Set data-sf-style="expressive" on the root or a container to enable decoration for its descendants. Set data-sf-style="strict" to disable it again. |
| `actions` | list | — | — | — |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Rendering template name. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes on the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, for example `max-width: 20rem`. |

Each attribute has a corresponding camelCase property on the element: for example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

No public methods.

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). For inherited events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-empty-state-action` | `{ id: string, auto: boolean }` | The user activated an action (retry for error and offline without custom actions, create for first-use). For offline, the window’s online event also triggers it with auto: true when connectivity returns. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-empty-state>`, contract `smart.empty-state` version `1.6.10` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Available in Studio. Product validation is pending and the component may change in later releases. |
| Before the code loads | A block skeleton occupies the component’s space while its code loads (the server writes `data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a status region. The component supplies its name. Keyboard: `Tab`, `Enter`, and `Space`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/empty-state` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-empty-state` |

## See also

- [Empty states in composite components](/en/guide/smart-components/data/#empty-state)

- [Skeleton](/en/smart/feedback/skeleton/)
- [Data view](/en/sets/view/table/)
- Recipes:  [Admin frame](/en/recipes/navigate/admin-frame/), [List bottom](/en/recipes/find/list-bottom/), [Onboarding checklist](/en/recipes/progress/onboarding-checklist/), [First paint](/en/recipes/progress/first-paint/), [Empty state](/en/recipes/progress/empty-state/), [Resource list](/en/recipes/find/resource-list/), [Filter drawer](/en/recipes/find/filter-drawer/)
