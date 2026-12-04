---
title: "Rich text"
description: "Compose text with headings, lists, links, and quotations. The field returns HTML using a small set of allowed tags."
---

# Rich text

:badge[sf-input-rich]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

This form field supports paragraphs, level 2–4 headings, bold, italic, links, lists, and quotations. Its toolbar includes undo and redo. The field returns HTML limited to a small set of tags. For plain text, use a [text area](/en/smart/forms/textarea/).

Rich text editing is available as a smart component only.

## Example

:::example {id="smart-components/rich-text/overview" label="Page text"}
:::

## Markup

Give the field a label and a form name.

```html
<sf-input-rich label="Page text" name="body"></sf-input-rich>
```

`label` supplies a visible label. Without one, name the field with `aria-label`. Use `hint` for a hint below the field and `placeholder` for a placeholder shown when empty. `value` accepts HTML using the allowed tags.

### Label help

`help` • [Reference](#attributes)

`help` adds a help button after the label without increasing its height. Clicking it opens optional guidance. Its accessible name includes the label, for example “More about product description.” Use `hint` for persistent help below the field.

:::example {id="smart-components/rich-text/help" label="Help button beside the label"}
:::

## Variants

### Appearance

Set `appearance` to `bordered` for a border or `filled` for a tonal fill, as with a [text area](/en/smart/forms/textarea/).

:::example {id="smart-components/rich-text/appearance" label="Appearances"}
:::

### Size

Set `size` to the form field size: `1/2`, `1`, or `2`. The toolbar scales with it. Its buttons and icons are one step smaller than the field, so they are larger at `2` than at `1/2`.

:::example {id="smart-components/rich-text/sizes" label="Sizes"}
:::

### Height

`rows` sets the minimum number of visible rows (default 6). The field grows with its content. `max-rows` sets the maximum number of rows, after which the text scrolls internally.

:::example {id="smart-components/rich-text/rows" label="Height"}
:::

### Text length

`maxlength`, `counter` • [Reference](#attributes)

As with a [text area](/en/smart/forms/textarea/#text-length), the counter appears at 80% of the character limit. Above the limit, the counter and border take the error color and the form cannot submit. The text stays intact. Markup does not count toward the limit. `counter` always shows the counter.

:::example {id="smart-components/rich-text/counter" label="Summary with a character count"}
:::

## States

### Error

`required` requires nonempty text. `invalid` and `error-message` show an error below the field.

:::example {id="smart-components/rich-text/state-error" label="Error"}
:::

### Read-only

`readonly` keeps text readable and selectable and disables the toolbar. The value is submitted with the form.

:::example {id="smart-components/rich-text/state-readonly" label="Read-only"}
:::

### Disabled

`disabled` disables the entire field and excludes it from form submission.

:::example {id="smart-components/rich-text/state-disabled" label="Disabled field"}
:::

## Behavior

### Value

The value is an HTML string using `p`, `h2`, `h3`, `h4`, `strong`, `em`, `a`, `ul`, `ol`, `li`, `blockquote`, and `br`.

- Links retain only `href`, with a `https:`, `mailto:`, or `tel:` address or a local site path (`/en/guide/`). Other link targets become plain text.
- Other tags are removed while retaining their text. `script`, `style`, and similar elements are removed along with their contents. `b` and `i` become `strong` and `em`.
- Text outside a block is wrapped in `p`. An empty field returns an empty string instead of `<p></p>`.
- Incoming values are also sanitized. The field displays only allowed markup, including for values received from a server.

Validate the value on the server before saving. Browser-side sanitization protects the person viewing the field. Storage requires its own validation.

:::example {id="smart-components/rich-text/cleaning" label="Value sanitization"}
:::

### Toolbar and keyboard

The toolbar sits in one row above the text. It provides paragraph and heading levels 2–4, bold, italic, link, bulleted and numbered lists, quotation, undo, and redo. Related buttons sit close together, with thin dividers between groups. Toolbar buttons are one size smaller than the field.

As the user scrolls long text, the toolbar stays at the top of the visible field. On pages with a fixed header, set the top offset with `--sf-rich-text-sticky-top`. Scroll the text in the example.

:::example {id="smart-components/rich-text/toolbar" label="Toolbar at the top while scrolling"}
:::

| Action | On macOS | On other systems |
| :--- | :--- | :--- |
| Bold | ⌘ B | Ctrl B |
| Italic | ⌘ I | Ctrl I |
| Link | ⌘ K | Ctrl K |
| Undo | ⌘ Z | Ctrl Z |
| Redo | ⇧ ⌘ Z | Ctrl Shift Z or Ctrl Y |

Edit a link in a small popover. The URL field and buttons align at the left, with Apply followed by Remove link. Enter applies the URL and Escape closes the popover.

The editor also sanitizes pasted and dropped content. It keeps only supported formatting from Word or web pages and splits plain text into paragraphs at blank lines. Copy a paragraph from this page and paste it into the [example](#example). Links are preserved while custom colors and fonts are removed.

### Narrow toolbar

`overflow` • default `more` • [Reference](#attributes)

When tools no longer fit, `more` keeps the toolbar on one line and moves whole groups and their dividers into a trailing More menu. Undo and redo move first, then the lists and quotation. Text levels, bold, italic, and link stay visible. `overflow="wrap"` wraps groups to a new row.

:::example {id="smart-components/rich-text/overflow" label="Narrow field with More or wrapping"}
:::

### Form value and events

The field participates in forms like a native control. Its value is submitted under `name`, and `form.reset()` restores its initial value.

- `input` fires once per change after sanitization, whether the change came from typing, pasting, a toolbar action, undo, or redo.
- `change` fires when the value has changed and focus leaves the whole field. Moving between the toolbar, link input, and text stays within the field.
- Programmatic changes, form resets, and browser restoration do not dispatch events.

```js
const field = document.querySelector('sf-input-rich[name="body"]');
field.addEventListener('change', () => save(field.value));
```

## Usage

### News article

Use a text field for the headline and this field for formatted body text. Change the text and click Publish. The log below the example shows the HTML submitted with the form.

:::example {id="smart-components/rich-text/news" label="News article" preview=sandbox log_console=true log_open=false}
:::

## Accessibility

- Provide a visible `label`, or name the field with `aria-label`.
- The toolbar is one `Tab` stop. Arrow keys, `Home`, and `End` move between buttons. The next `Tab` moves into the text. In the text, `Tab` leaves the field without inserting a tab.
- Formatting buttons convey their state with `aria-pressed`. A currently inapplicable action, such as a heading inside a list, remains reachable and is marked `aria-disabled`.
- Text and buttons meet at least AA contrast in both light and dark themes.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | The field ladder, as sf-input's (1/3, 1/2, 1, 2, 3): the frame, the padding and the text of the same size; the toolbar's buttons a rung below (1/3 at 1/3). |
| `appearance` | string | `bordered` | `bordered`, `filled` | How the field looks: a bordered box or a filled one, sf-textarea's two boxes. |
| `overflow` | string | `more` | `more`, `wrap` | Toolbar behavior when space runs out. `more` (default) keeps a single row and moves whole groups and dividers into More at the end, starting with undo and redo, then lists and quotation. Text levels, bold, italic, and link stay visible. `wrap` wraps the toolbar. |
| `label` | string | empty | — | The visible name of the field; it names the editing surface. Without it the host's aria-label does. |
| `required` | boolean | false | — | The form is not sent while the value is empty (value-missing). |
| `placeholder` | string | empty | — | Shown while the field holds no text; said as aria-placeholder. |
| `hint` | string | empty | — | The line under the field; it describes the editing surface. |
| `help` | string | empty | — | Help text behind the sf-help-mark button after the label. The mark uses the label’s size, one step below the value, without increasing the label row height. Its name includes the subject (“More about &lt;label>”). Empty omits the mark. |
| `name` | string | empty | — | The form name the value is sent under. |
| `rows` | number | `6` | — | The fewest lines the text area shows; it grows with the text. |
| `max-rows` | number | — | — | The most lines before the text scrolls inside. Unset means no cap; a value below rows is rows. |
| `maxlength` | number | — | — | Maximum text length excluding markup, as with sf-input-textarea. The counter appears at 80% of the limit. Above it, the counter and border take the error color and the field becomes invalid (too-long), blocking submission. Text stays intact. Unset means no limit or counter. |
| `counter` | boolean | false | — | With maxlength, always show the counter, including below 80% of the limit. |
| `disabled` | boolean | false | — | Not editable, not focusable and not sent with the form; a disabled fieldset does the same. |
| `readonly` | boolean | false | — | Read and selected but not changed; the toolbar is disabled, the value is sent. |
| `invalid` | boolean | false | — | The page's verdict: the error look and aria-invalid, with error-message under the field. |
| `error-message` | string | empty | — | Shown in place of the hint while invalid. |
| `value` | string | empty | — | HTML of the subset p, h2, h3, h4, strong, em, a[href], ul, ol, li, blockquote, br; href only https:, mailto:, tel: or a /path on the site. Cleaned when it is given and as it is edited; "" when there is no text. |
| `aria-label` | string | empty | — | Accessible name for a field drawn without a visible label; it names the editing surface. A visible label wins. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `template` | string | `default` | — | Template variant name. |
| `root-class` | string | empty | — | Classes added to the root element the component draws. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
| :--- | :--- | :--- |
| `runCommand(command: string)` | boolean | Runs a toolbar command on the current selection: paragraph, heading-2, heading-3, heading-4, bold, italic, link (opens the link editor), bulleted-list, numbered-list, quote, undo, redo. The result is cleaned, recorded for undo and said with input. Returns whether it ran (false while disabled or read-only). |
| `undo()` | boolean | Steps back one cleaned state and says input; false when there is nothing to undo. |
| `redo()` | boolean | Steps forward one cleaned state and says input; false when there is nothing to redo. |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `input` | `null` | The text changed while it is edited: typing, a paste or a drop, a toolbar command, undo or redo; once per change, after the value is cleaned. The native event bubbles from the editing surface, which is its target. |
| `change` | `null` | The value was committed: the person left the field with a value other than the one it had; a native Event from the editing surface, as a textarea's on leaving it. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-input-rich>`, contract `smart.input-rich` version `1.11.1` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | A block skeleton reserves the component’s space while its code loads. The server writes `data-sf-skeleton="block"`. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a text field. Supply a label or `aria-label`. `Tab` moves to the toolbar (one stop), then into the text and out of the field. `←`, `→`, `Home`, and `End` navigate toolbar buttons. `Ctrl/Cmd+B` and `Ctrl/Cmd+I` toggle bold and italic, `Ctrl/Cmd+K` opens the link input, `Ctrl/Cmd+Z` undoes, and `Ctrl/Cmd+Shift+Z` and `Ctrl/Cmd+Y` redo. In the link input, `Enter` applies the address and `Esc` closes the input. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-rich` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-rich` |

## See also

- [Text area](/en/smart/forms/textarea/) for plain text.
