---
title: "Text area"
description: "Enter multiline text such as a comment, description, or review, with a label, hint, and error message."
---

# Text area

:badge[sf-input-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.14.0]{variant=outline scheme=on-surface size=1/2}

A text area accepts free-form text spanning multiple lines, such as a comment, task description, review, or message. Its label, hint, and error message follow the [text field](/en/smart/forms/inputs/) pattern.

For static markup without JavaScript, see [Class-based text area](/en/components/forms/textarea/).

## Example

Fill out the request and click Send. A description that is too short shows an error. Add text and leave the field to clear it. The example log shows events and submitted values.

:::example {id="smart-components/textarea/overview" label="Request" preview=sandbox log_console=true log_open=false}
:::

Give the field a label and a form name.

```html
<sf-input-textarea label="What happened" name="details" rows="4"></sf-input-textarea>
```

## When to use it

- **Free-form text longer than one line**, such as a comment, description, review, or cover letter.
- **A message composer** that grows with the text. Use the `flush` appearance inside a custom container. See [Message composer](#message-composer).

## When to use another component

- **A single-line value**, such as a name, email address, or subject. Use a [text field](/en/smart/forms/inputs/).
- **Text with headings, lists, and links.** Use [Rich text](/en/smart/forms/rich-text/).

## Common tasks

### Label help

`help` • [Reference](#attributes)

`help` adds a help button after the label without increasing its height. Clicking it opens optional guidance. Its accessible name includes the label, for example “More about delivery instructions.” Use `hint` for persistent help below the field.

:::example {id="smart-components/textarea/help" label="Help button beside the label"}
:::

### Text length

`maxlength`, `counter`, `minlength` • [Reference](#attributes)

With `maxlength`, a character count appears below the field once text reaches 80% of the limit. Above the limit, the counter and border take the error color and the form cannot submit. The user’s text stays intact so they can choose what to remove. `counter` always shows the count. Values shorter than `minlength` also prevent submission. State the limit in the hint, as in the [example](#example), so users know it before an error occurs.

:::example {id="smart-components/textarea/counter" label="Character count"}
:::

### Automatic height

`auto-grow`, `min-rows`, `max-rows` • default `3` to `10` rows • [Reference](#attributes)

The field grows from three to ten lines, then scrolls internally. It shrinks as text is removed. Adjust the bounds with `min-rows` and `max-rows`. Type several lines in the first example field.

:::example {id="smart-components/textarea/auto-grow" label="Automatic height" preview=inline}
:::

One line matches the height of a text field or button of the same size. `Enter` inserts a line break. Submitting on `Enter` is behavior the chat window supplies.

### Code and technical text

`spell-check`, `wrap` • [Reference](#attributes)

For code, addresses, and configuration files, disable spell checking with `spell-check="false"`. Set `wrap="hard"` to submit the line breaks introduced by wrapping the text to the field’s width.

:::example {id="smart-components/textarea/code" label="Configuration file without spell checking"}
:::

### Message composer

`appearance="flush"` • [Reference](#attributes)

Place a borderless field inside a shared container with a send button. The container draws the border, background, and focus indicator. The field fills the available width and grows with its text.

:::example {id="smart-components/textarea/flush" label="Message input row"}
:::

The example uses custom page markup. The field’s wrapper takes the available width and the button sits beside it. The container shows focus when an element inside it has focus. The field draws no separate focus border. Supply a name with `label` or `aria-label`, as in the example.

### Inherited value

`inherited-value`, `inherited-text`, `reset-label` • [Reference](#attributes)

Inherited text applies until the field has its own value, for example a signature from site settings or text inherited from a parent section. An empty field displays it in the hint color with an “Inherited” label and omits it from form submission. Enter a signature and click Reset to restore the inherited text.

:::example {id="smart-components/textarea/inherited" label="Signature" preview=sandbox log_console=true log_open=false}
:::

## Appearance

### Appearance

`appearance` • default `bordered` • [Reference](#attributes)

Bordered is the default appearance. Reserve filled fields for search and filters above a table. See [Form backgrounds and grouping](/en/guide/colour/forms/#choose-a-field-appearance) for guidance.

:::example {id="smart-components/textarea/appearance" label="Appearances" preview=inline}
:::

| Value | When to use it |
| :--- | :--- |
| `bordered` | Default for all forms and surfaces |
| `filled` | Only for search and filters on a white surface above a table or list. Use one appearance per form. |
| `flush` | A field inside a custom container, such as a [message composer](#message-composer) |

### Size

`size` • default `1` • [Reference](#attributes)

Match the size of the other form fields. The padding and text match a text field of the same size.

:::example {id="smart-components/textarea/sizes" label="Sizes" preview=inline}
:::

### Height

`rows` • default `3` • [Reference](#attributes)

Set `rows` without `auto-grow` for a fixed height. Use two rows for short text or six for a longer description. Longer text scrolls inside the field. `resize` adds a vertical resize handle to a fixed-height field. Touchscreens omit the handle.

:::example {id="smart-components/textarea/rows" label="Two and six rows" preview=inline}
:::

## States

### Disabled

`disabled` • [Reference](#attributes)

A disabled field cannot be edited and is omitted from form submissions.

:::example {id="smart-components/textarea/state-disabled" label="Disabled field"}
:::

### Read-only

`readonly` • [Reference](#attributes)

Users can select and copy read-only text, and it is submitted with the form.

:::example {id="smart-components/textarea/state-readonly" label="Read-only"}
:::

### Error

`invalid`, `error-message` • [Reference](#attributes)

An error indicates that the text needs correction. The message replaces the hint and is associated with the field. The page sets and clears errors, as shown in the [example](#example).

:::example {id="smart-components/textarea/state-error" label="Field with an error"}
:::

## Working with code

### Value and events

`value` • [Class reference](#events)

Inside `<sf-input-textarea>` is a native `<textarea>` with the supplied `name`. The text appears in `FormData` and in form submissions. The browser validates `required` and length before submission. Read or write the current text through the element’s `value` property.

| Event | When it fires |
| :--- | :--- |
| `input` | Each time the text changes |
| `change` | The user commits changed text by leaving the field |
| `sf-field-reset` | The user requests a reset to inherited text |

`input` and `change` are native field events. They bubble through `<sf-input-textarea>` without `detail`. Read the text from `event.target.value`. The log below the [example](#example) shows the events.

```js
const details = document.querySelector('sf-input-textarea[name="details"]');
details.addEventListener('change', (event) => {
  saveDraft(event.target.value);
});
details.focus();
```

Call `focus()` on `<sf-input-textarea>` itself to focus the field without looking up the internal `<textarea>`.

## Accessibility

- Supply a visible `label` to name the field. A `placeholder` alone does not provide an accessible name. Without a visible label, set `aria-label`.
- The field uses `aria-describedby` to associate the hint and error message. With `invalid`, it receives `aria-invalid` and `aria-errormessage`.
- The field is a standard `Tab` stop. `Enter` inserts a line break without submitting the form.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | The field ladder, as sf-input's (1/3, 1/2, 1, 2, 3): the text size, the side padding and the height of one row are those of sf-input of the same size. |
| `width` | string | empty | empty, `short`, `medium`, `long` | Width for the expected value: `short` for 20 characters (`--sf-field--width-short`, dates, numbers, codes), `medium` for 28 (names, phone numbers), or `long` for 44 (paths, emails, addresses). Width is capped by the container and scales with text size and density: 160/224/352 px with 16 px text or 140/196/308 px in compact layouts and on phones. Empty uses the full container width. |
| `appearance` | string | `bordered` | `bordered`, `filled`, `flush` | How the field looks: a bordered box, a filled one, or flush -- no box of its own, inside a composite control that draws the box and the focus. |
| `label` | string | empty | — | The visible label above the field; it names the native control. Without it, give aria-label. |
| `required` | boolean | false | — | The field must hold a value: the label gets the required mark and the native control the required constraint. |
| `placeholder` | string | empty | — | Example text shown in the empty field in the quiet ink; it disappears with the first character and is not a label. |
| `autocomplete` | string | empty | — | The autofill hint the browser reads, as the native autocomplete (email, tel, current-password, off). Empty: not written. |
| `inputmode` | string | empty | empty, `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | Which on-screen keyboard a phone opens, as the native inputmode (numeric, decimal, tel, email, url, search). Empty: the keyboard of the type. |
| `minlength` | number | — | — | The fewest characters the text may have, as the native minlength; a shorter text is invalid (too short). Unset: no limit. |
| `maxlength` | number | — | — | Maximum text length. The counter appears at 80% of the limit. Above the limit, the counter and border take the error color and the field becomes invalid (too-long), blocking submission. Unlike native maxlength, text stays intact. Unset means no limit or counter. |
| `counter` | boolean | false | — | With maxlength, always show the counter, including below 80% of the limit. |
| `spell-check` | boolean | true | — | Whether the browser checks spelling in the text, as the native spellcheck. On by default; turn it off for codes and identifiers. |
| `wrap` | string | `soft` | `soft`, `hard` | How the text is sent: soft sends it as typed; hard also sends the line breaks the field draws at its width, as the native wrap. |
| `text` | string | `plain` | `plain`, `code` | Content type. plain is ordinary text. code is for scripts, robots.txt, JSON, or configuration. It uses the system monospace font, disables spell checking and autocorrection, preserves line breaks, and scrolls horizontally. It provides no syntax highlighting or suggestions. |
| `hint` | string | empty | — | The help line under the field; on an error the error message takes its place. |
| `help` | string | empty | — | Help text behind the sf-help-mark button after the label. The mark uses the label’s size, one step below the value, without increasing the label row height. Its name includes the subject (“More about &lt;label>”). Empty omits the mark. |
| `name` | string | empty | — | The name the value is sent under in a form, as the native name. |
| `rows` | number | `3` | — | How many lines a field of fixed height shows; longer text scrolls inside. Given without auto-grow it fixes the height (no growing); given with auto-grow it is the fewest rows when min-rows is not. |
| `auto-grow` | boolean | true | — | Grow the field between min-rows and max-rows, scrolling internally beyond the maximum. A form field defaults to 3–10 rows. Enabled unless auto-grow="false", rows sets a fixed height without auto-grow, or the field is flush. Flush fields grow only with auto-grow, starting at one line with no maximum unless min-rows or max-rows override it. Uses CSS field-sizing where available and a script fallback elsewhere. |
| `min-rows` | number | `3` | — | The fewest rows a growing field shows: unset, rows when given, else 3 (a flush field 1). One row is the height of an input of the same size. |
| `max-rows` | number | `10` | — | The most rows a growing field shows before it scrolls inside: unset, 10 (a flush field no cap); a value below min-rows is min-rows. |
| `resize` | boolean | false | — | Show a native vertical resize handle for fixed-height fields (rows or auto-grow="false"). Off by default. Touchscreens and auto-growing fields never show the handle. |
| `disabled` | boolean | false | — | The field takes no input, no focus and is not sent with the form; it draws the disabled look. |
| `readonly` | boolean | false | — | The value can be read, selected and copied but not changed; it is sent with the form. The field draws the region line instead of the control border. |
| `invalid` | boolean | false | — | Marks the value as wrong: the error border, aria-invalid on the native control and error-message under the field. |
| `error-message` | string | empty | — | The text shown under the field while it is invalid, in the error color, in place of the hint; it is the control's error message for assistive technology. |
| `mask` | boolean | false | — | Turns on the input mask: typing is held to mask-pattern (or mask-options) and the fixed characters are drawn by the mask. |
| `mask-pattern` | string | empty | — | The mask with mask on: 0 a digit, a a letter, * any character, {...} a fixed part kept in the value, [ ] an optional tail, \ escapes the next character; any other character is shown only. Example: +{7} (000) 000-00-00. |
| `mask-options` | string | empty | — | The full mask configuration as JSON, for what mask-pattern cannot say; it wins over mask-pattern. Invalid JSON is ignored. |
| `value` | string | empty | — | The current text. Written by the page, it controls the field; the value property reads what is typed. |
| `aria-label` | string | empty | — | Accessible name for a textarea drawn without a visible label; it lands on the native textarea. A visible label wins. |
| `aria-labelledby` | string | empty | — | Ids of the elements that name the textarea; it lands on the native textarea. |
| `inherited-value` | string | empty | — | What the field falls back to while it holds no value of its own. Shown as inherited, in the placeholder's ink with an “inherited” marker under the field, never as the value: the form value stays empty. Once the field holds a value of its own, a reset button returns it here. |
| `inherited-text` | string | empty | — | Text of the inherited-value marker. Defaults to the page language (“Inherited”). |
| `reset-label` | string | empty | — | Accessible name of the button that restores the inherited value. Defaults to the page language (“Reset to inherited”). |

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
| `setState(nextState: object)` | boolean | Applies disabled, error or invalid, errorMessage and value to the inner textarea and resyncs its field semantics; setting value dispatches input. Returns false when the textarea is not rendered. |
| `resetToInherited()` | boolean | Returns the field to its inherited value, as the reset button does: fires the cancellable sf-field-reset, then empties the own value and focuses the control. Returns whether it was reset (false without an inherited value, without an own value, while disabled or readonly, or when the event was prevented). |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `change` | `null` | The value was committed; the native event bubbles from the inner textarea, which is its target. |
| `input` | `null` | The value changed while typing; the native event bubbles from the inner textarea, which is its target. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | The person pressed the reset back to the inherited value. The event of the trait field-inherit@1: one name for every field of the family, so a form hears them all at once and tells them apart by detail.tag. Fired before the field is emptied and cancellable: preventDefault keeps the value. When it is not prevented the field empties, says so with its ordinary change, shows the inherited value again and takes focus back. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-input-textarea>`, contract `smart.input-textarea` version `1.14.0` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | A block skeleton reserves the component’s space while its code loads. The server writes `data-sf-skeleton="block"`. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a text field. Supply a label or `aria-label`. Keyboard support: `Tab` and standard multiline text editing. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-textarea` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-textarea` |

## See also

- [Text field](/en/smart/forms/inputs/) for a short single-line value.
- [Rich text](/en/smart/forms/rich-text/) for headings, lists, and links.
- [Class-based text area](/en/components/forms/textarea/) for the same control in static markup.
- Recipe: [Settings form](/en/recipes/edit/settings-form/)
