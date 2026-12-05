---
title: "Change"
description: "Show a field’s previous and new values in a sentence, in a list, or in two expandable blocks for longer text."
---

# Change

:badge[sf-change]{variant=outline scheme=on-surface size=1/2} :badge[1.2.5]{variant=outline scheme=on-surface size=1/2}

Show a field’s previous and new values, for example “Packed → Shipped.” The old value uses a muted color and the new value uses semibold text in the normal text color. Badges add visual clutter, and strikethrough can imply an error or deletion, so the component uses plain text. An empty value appears as “empty.” Use the component in a timeline event, a log’s Change column, a notification, or a version history.

## Example

:::example {id="smart-components/change/overview" label="In a sentence and a list" preview=sandbox}
:::

## Markup

For one field, set the values with `before` and `after` and the field name with `label`:

```html
<p>Anna Kotova changed the status
  <sf-change label="Status" before="Packed" after="Out for delivery"></sf-change></p>
```

For several fields in one update, pass a list of `{label, before, after}` objects in `changes`, as JSON in the attribute or an array in the property. Numbers render as text. `null` and empty strings render as “empty.”

```html
<sf-change layout="list"
  changes='[{"label":"Weight","before":"4.2 kg","after":"4.6 kg"},
            {"label":"Warehouse","before":"Moscow North","after":"Moscow South"}]'></sf-change>
```

When there is nothing to show, the component renders nothing and sets `data-empty`.

## Variants

### Inline

`layout` • default `inline` • [reference](#attributes)

`inline` places the pair in a sentence. The arrow stays with the first word of the new value. Short values, such as “4.6 kg,” a phone number, or a name, stay together. Longer text wraps within the available width. Add `show-label` to show the field name (“Assignee: …”) in a table cell or notification. Omit it if the sentence already names the field.

:::example {id="smart-components/change/inline" label="In a sentence and with a field label" preview=sandbox}
:::

### List

`layout` • default `inline` • [reference](#attributes)

Use `list` for several fields in one update. Labels share a column sized to the longest name, with value pairs beside them. Below 24rem, each label moves above its pair.

:::example {id="smart-components/change/list" label="Four fields in one update" preview=sandbox}
:::

### Long text

`reveal` • default `auto` • [reference](#attributes)

If a value exceeds 80 characters, a “Show changes” button expands two blocks labeled “Before” and “After” in place. “Hide changes” collapses them. Use `reveal="none"` to keep the pair inline regardless of length.

:::example {id="smart-components/change/long" label="Expandable and inline values" preview=sandbox}
:::

## Usage

### Change confirmation

[Change confirmation](/en/smart/actions/confirm-change/) uses this component for its list of previous and proposed values, giving pending changes the same appearance as completed changes in a timeline.

:::example {id="smart-components/change-confirm/overview" label="Change awaiting confirmation" preview=sandbox}
:::

## Accessibility

- The arrow is decorative (`aria-hidden`). A visually hidden word connects the values so a screen reader announces “Packed to Shipped.”
- The list is a description list (`dl`), with the field label as the term and the value pair as its description.
- The disclosure button reports its state with `aria-expanded` and identifies the blocks with `aria-controls`. The blocks carry “Before” and “After” labels.
- Empty values are announced as “empty.”

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `before` | string | empty | — | Previous value as text. An empty value reads “empty.” Attribute only (C279): `element.before` is a native `ChildNode` method. Scripts and server `data-sf-settings` islands use `changes`, even for a single change. An island skips `before` with a console warning. |
| `after` | string | empty | — | New value as text. An empty value reads “empty.” Attribute only (C279): `element.after` is a native `ChildNode` method. Scripts and server `data-sf-settings` islands use `changes`, even for a single change. An island skips `after` with a console warning. |
| `label` | string | empty | — | Field name, such as “Status.” Include `show-label` to display it before the pair. In `layout="list"`, each change label is a term. |
| `show-label` | boolean | no | — | Display the field name before the pair, such as “Status: ” in a table cell or notification. Omit it in a sentence that already names the field. |
| `layout` | string | `inline` | `inline`, `list` | `inline` puts “Packed → Shipped” within a sentence, keeping the arrow with the new value. `list` displays a description list with a column of labels and adjacent value pairs. Below 24rem each label moves above its pair. |
| `reveal` | string | `auto` | `auto`, `none` | With `auto` and `layout="inline"`, values longer than 80 characters appear in two expandable “Before” and “After” blocks under a “Show changes” button. `none` always keeps the pair inline. |
| `changes` | list | `[]` | — | A list of `{label, before, after}` changes in one update for `layout="list"`. Pass the property, a server-rendered JSON block, or JSON in `changes`. Numbers display as text and `null` or empty strings as “empty.” For `layout="inline"` without `before` and `after`, the first change supplies the pair. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute maps to a camelCase property, for example `icon-start` to `iconStart`, with `template` mapped to `templateName`. Set `before` and `after` only as attributes. Use the `changes` property from script.

### Methods

The component exposes no public methods.

### Events

The component defines no events of its own. See [Component model](/en/guide/smart-components/model/#base-interface) for events inherited from the base element.

### About this component

| | |
|:---|:---|
| Tag | `<sf-change>`, contract `smart.change`, version `1.2.5` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product verification is pending, and future releases may change the component. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | No explicit screen reader role. Provide a label or `aria-label`. When long values are collapsed, `Tab` reaches “Show changes.” `Enter` or `Space` shows or hides the values. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/change` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-change` |

## See also

- [Time](/en/smart/content/time/) — when a change occurred.
- [Timeline](/en/smart/content/list-timeline/) — events and changes along a timeline.
- [Change confirmation](/en/smart/actions/confirm-change/) — a change that still needs approval.
