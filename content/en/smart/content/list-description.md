---
title: "Description list"
description: "Present label–value pairs in a site overview, server summary, record header, or task description."
---

# Description list

:badge[sf-list-description]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

Use label–value pairs for a site overview, server details, record header, task parameters, or license details. A value can be a link or a monospaced path with a copy button. It can also include a status icon and a line of supporting text. The component displays data supplied by the page and does not fetch or save it.

For inline editing, see [Record properties](/en/sets/view/properties/).

## Example

:::example {id="smart-components/list-description/overview" label="Site details" preview=sandbox log_console=true log_open=false}
:::

## Markup

Pass rows in a server-rendered JSON block or via the `items` property:

```html
<sf-list-description label="Site details">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"label": "Address", "value": "posuda.ru", "href": "https://posuda.ru/"},
      {"label": "Site root", "value": "/var/www/posuda/public", "mono": true, "copy": true},
      {"label": "Certificate", "value": "Valid through December 12", "status": "success",
       "hint": "Let's Encrypt, renews automatically"}
    ]}
  </script>
</sf-list-description>
```

Row fields:

| Field | Requirement | Value |
|:---|:---|:---|
| `label` | Required | Label. Rows without a label are omitted. |
| `value` | Optional | Value as plain text. Numbers display directly and lists are comma-separated. |
| `id` | Optional | Row ID included in the navigation event. |
| `mono` | Optional | Monospaced font for a path, hash, or key. |
| `copy` | Optional | Copy button after the value. |
| `href` | Optional | Makes the value a link. |
| `status` | Optional | `success`, `warning`, `error`, or `info` shows a status icon before the value. `neutral` or an empty value omits the icon. |
| `hint` | Optional | Supporting text below the value. |

Labels share a column as wide as the longest label, up to `--sf-list-description-label-width` (40%). Values align in the adjacent column. Set the element’s `label` to name the list for screen readers if it has no heading. An empty list renders nothing.

## Variants

### Layout

`layout` • default `auto` • [reference](#attributes)

`columns` always uses two columns. `stacked` places each label above its value. `auto` switches from columns to stacked labels when the container is narrower than 24rem, as on a phone or in a narrow sidebar.

:::example {id="smart-components/list-description/layout" label="Layout" preview=sandbox}
:::

### Size

`size` • default `1` • [reference](#attributes)

Use `1/2` in a sidebar, `1` for regular size, and `2` for large size. Size applies to the label, value, supporting text, and row height. A single-line row matches a field of the same size.

:::example {id="smart-components/list-description/sizes" label="Sizes 1/2, 1, and 2" preview=sandbox}
:::

### Row dividers

`dividers` • off by default • [reference](#attributes)

Add thin lines between rows for a long list or a settings table.

:::example {id="smart-components/list-description/dividers" label="With and without dividers" preview=sandbox}
:::

### Long values

`overflow` • default `wrap` • [reference](#attributes)

`wrap` allows long values, including paths and hashes, to wrap within the page. `truncate` keeps each value on one line with an ellipsis. A tooltip shows the complete value. Clicking or tabbing to it expands it in place while it has focus.

:::example {id="smart-components/list-description/overflow" label="Wrapping and ellipsis" preview=sandbox}
:::

## States

### Empty value

`empty-text` • default “—” • [reference](#attributes)

A row with an empty value displays `empty-text` without a link or copy button.

:::example {id="smart-components/list-description/empty" label="Empty values" preview=sandbox}
:::

## Behavior

### Links and copying

Activating a linked value first dispatches `sf-list-description-navigate` with `{id, href}`. A page router can cancel this request and handle navigation itself. Otherwise, the browser follows `href`. A modified or middle click uses the browser’s alternate navigation without dispatching the request. The first example cancels the event and logs it.

The [copy button](/en/smart/actions/copy-button/) is one size smaller than the list and centered on the value’s first line. It preserves row height.

```js
const facts = document.querySelector('sf-list-description');
facts.addEventListener('sf-list-description-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

## Accessibility

- The internal description list uses `dl`, with `dt` for each label and `dd` for its value. Screen readers associate each value with the label and announce the number of pairs.
- With `label`, the list is a group with that accessible name.
- The status is announced as a word before the value. Its icon is decorative.
- The copy button’s name is “Copy: label.”
- The list itself does not take focus. `Tab` moves through links, copy buttons, and truncated values. `Enter` follows a link or copies.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `label` | string | empty | — | The list's accessible name, when the page has no heading above it that names it |
| `size` | string | `1` | `1/2`, `1`, `2` | The ladder rung: the label and the value are the rung's line and type, the hint and a stacked label the rung below's, a one-line row the rung's control height. 1/2 for a side panel |
| `layout` | string | `auto` | `auto`, `columns`, `stacked`, `grid` | columns: the labels in a column of their own (as wide as the longest label, up to --sf-list-description-label-width), the values beside them; stacked: each label over its value; auto: columns, stacked in a column of 20rem or narrower (a 20rem side panel) and on a phone (below md), beside from a 24rem side panel up (owner decision C180 (3)); grid: the summary under a record's heading -- each label over its value, as many columns as fit at 11rem each and at most columns, every value on one line with an ellipsis and its whole text as title |
| `columns` | string | `4` | `1`, `2`, `3`, `4` | layout grid: at most this many columns (as many as fit at 11rem each) |
| `dividers` | boolean | no | — | A hairline between rows |
| `overflow` | string | `wrap` | `wrap`, `truncate` | A value longer than its column: wrap breaks it over lines (anywhere, so a path or a hash wraps too); truncate keeps it on one line with an ellipsis, the full value shown under the pointer (title) and while the value has focus (a press or Tab) |
| `empty-text` | string | — | — | Display text for an empty value when the row supplies no `empty` text. Defaults to “Not set.” |
| `heading-level` | integer | `3` | 2 to 6 | The level of the section titles in the page's outline |
| `items` | list | `[]` | — | An ordered list of `{label, value, id?, hint?, mono?, numeric?, copy?, href?, status?, badge?, help?, empty?, action?, slot?}` items and `{type: "section", label, id?, action?}` section headers. Set the property or render a JSON island on the server. A `value` can be text or a number (displayed with tabular digits). Through the property it may also be a DOM node or Lit render result from a field template’s display slot, rendered inside the value cell. Copying uses its text. `slot` names a component slot for custom value content. With slotted content, `value` still supplies the copy text and truncation tooltip, and `href` does not apply. An empty slot falls back to text. When there is neither text nor a badge, the row shows its `empty` string or `empty-text` and omits the link, copy button, and status. `mono` enables a monospaced font for paths, hashes, or keys. `numeric` uses tabular digits for amounts. `copy` adds an always-visible copy button. `href` links the value. `status` adds an icon before it (`success`, `warning`, `error`, `info`). `neutral` and `none` add no icon, leaving a badge as the sole indicator if provided with `none`. `badge` renders an `sf-badge` in the value row (`{text, status \| scheme, icon?}`). `hint` adds a line below the value. `help` places an `sf-help-mark` after the label. `action` adds one link-style button after the value, including a “Set” action for an empty value (`{label, event?, href?}`). Activating it requests `apply`, or `navigate` with `href`. A section label is a heading at `heading-level` with its action at the end of the header. Labels across all sections share one column. Items without labels are skipped. |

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
| `sf-list-description-navigate` | `{ id: string, href: string }` | A person pressed a value link or an action link (an action with href) (vocabulary §5 navigate {id, href}). A request: a page cancels it to go there itself (a router); not cancelled, the browser follows href. A press with a modifier key or a middle button opens the link elsewhere and asks nothing |
| `sf-list-description-apply` | `{ action: string, scope: string, ids: array, id: string, kind: string }` | A person pressed an item's or a section's action button, one without href (vocabulary §5 apply {action, scope: entry, ids}): action is the action's event (“edit” when it names none), ids and id the item's or the section's id, kind item or section. The page does it (opens a form, a dialog) and sets the list again |

### About this component

| | |
|:---|:---|
| Tag | `<sf-list-description>`, contract `smart.list-description`, version `1.4.1` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product verification is pending, and future releases may change the component. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a group. Provide a label or `aria-label`. Tab follows reading order through section actions, help marks, value links, copy buttons, item actions, and, with `overflow="truncate"`, truncated values. Enter follows the link, copies, or runs the action. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/list-description` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-list-description` |

## See also

- [List](/en/smart/content/list/) — interactive rows with selection, actions, and renaming.
- [Needs attention](/en/smart/feedback/list-attention/) — issues that need a person’s attention.
- Recipes: [Record card](/en/recipes/edit/record-card/) and [Checkout](/en/recipes/edit/checkout/).
