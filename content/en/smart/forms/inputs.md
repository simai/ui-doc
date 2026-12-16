---
title: "Text field"
description: "Enter a single line such as a name, email address, password, phone number, or URL, with a label, hint, error, and input mask."
---

# Text field

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.17.1]{variant=outline scheme=on-surface size=1/2}

A text field accepts a name, email address, password, phone number, URL, or search query on one line. It provides a label, hint, and error message and submits its value like a native form field.

For static markup without JavaScript, see [Class-based text fields](/en/components/forms/inputs/).

## Example

Fill out the application and click Sign up. An empty required field or incomplete email address shows an error. Correct the value and leave the field to clear the error. The example log shows events and submitted values.

:::example {id="smart-components/inputs/overview" label="Application form" preview=sandbox log_console=true log_open=false}
:::

Give the field a label and a form name.

```html
<sf-input label="Work email" name="email" input-type="email" required></sf-input>
```

## When to use it

- **Single-line text entered by the user.** Examples include a name, email address, password, phone number, URL, or search query.
- **A number entered directly.** For an amount, weight, or dimension, use `input-type="number"`. See [Value type](#value-type).

## When to use another component

- **Multiline text.** Use a [text area](/en/smart/forms/textarea/).
- **Small integers adjusted in steps.** For item or guest counts, use [Quantity](/en/smart/forms/quantity/).
- **Known choices.** Use [radio buttons](/en/smart/forms/radio/) for several visible options, or a [lookup](/en/smart/forms/lookup/) for a long list of people or objects.
- **Dates or times.** Use a [date picker](/en/smart/forms/datepicker/).
- **Phone numbers with country selection.** Use [Country calling code](/en/smart/forms/country-code/).

## Common tasks

### Label and hint

`label`, `hint`, `help`, `placeholder`, `required`, `aria-label` • [Reference](#attributes)

The label names the field for sighted users and screen reader users alike. The hint below the field stays visible. `placeholder` shows a format example in an empty field and disappears when the user types. Keep a separate label. `required` adds an asterisk and prevents submission when the field is empty. `help` adds a help button after the label for optional guidance without increasing the label’s height.

:::example {id="smart-components/inputs/label" label="Label and search" preview=inline}
:::

If the page already shows the label or the field sits in a toolbar without one, as in the search example, set `aria-label`. This names the input that screen readers announce. With a visible label, `aria-label` has no effect. To supply markup for hints and errors, use the `hint` and `error` slots.

The label row has no slot for a [custom help button](/en/smart/feedback/help-mark/). To assemble this layout with classes, see [Text fields: Field with label help](/en/components/forms/inputs/#field-with-label-help).

### Value type

`input-type`, `autocomplete`, `inputmode` • default `input-type="text"` • [Reference](#attributes)

The type tells the browser how to handle the value. It validates email addresses and URLs, masks passwords, and offers an appropriate keyboard and autofill suggestions. The browser also checks `minlength`, `maxlength`, and `pattern` before submitting the form.

:::example {id="smart-components/inputs/types" label="Value types" preview=inline}
:::

| Value | When to use it |
| :--- | :--- |
| `text` | Name, title, or other single-line text |
| `email` | Email address. The browser validates the address and phones show a keyboard with an @ key. |
| `password` | Password with concealed characters |
| `tel` | Phone number with a numeric keypad. Use an [input mask](#input-mask) to specify the format. |
| `url` | URL. The browser checks for a complete URL. |
| `search` | Search within a page or list |
| `number` | Number entered directly, such as an amount or weight. Set `min`, `max`, and `step` for the bounds and step. |

For small integers that are easier to adjust with minus and plus buttons, use [Quantity](/en/smart/forms/quantity/).

### Icons and text inside the field

`icon-start`, `text-start`, `text-end`, `hint-icon` • [Reference](#attributes)

A leading icon suggests what to enter. Leading text displays a fixed prefix such as “https://” or “+7” outside the value. Trailing text shows a unit or currency, and a trailing hint icon indicates help. Start and end follow the writing direction, so the same markup works in right-to-left layouts. Use the `start` and `end` slots for custom content.

:::example {id="smart-components/inputs/composition" label="Icons and text" preview=inline}
:::

Icons are decorative. Repeat their meaning in the label or hint.

### Length and character count

`maxlength`, `counter`, `minlength` • [Reference](#attributes)

With `maxlength`, a character count appears at the end of the hint row when the value reaches 80% of the limit. If it exceeds the limit, the counter and border take the error color. `counter` always shows the count. Values shorter than `minlength` prevent submission.

:::example {id="smart-components/inputs/counter" label="Character count" preview=inline}
:::

### Action icons inside the field

`clearable`, `input-type`, `shortcut` • [Reference](#attributes)

Field actions appear inside the trailing edge of the frame. They have no background and use the hint color at rest and the text color on hover and press. Their targets span the full field height, while the focus outline surrounds the icon.

- `clearable` shows a Clear icon when the field has text. Activating it clears the field, dispatches `input` and `change`, and restores input focus. Search fields (`input-type="search"`) include this icon automatically in place of the browser’s clear button.
- A password field (`input-type="password"`) shows a Show password eye icon. Activating it reveals the password and changes to a crossed-out eye that hides it again.
- `shortcut` displays a keyboard shortcut such as ⌘K at the end of the field. It is a visual hint. The page handles the shortcut.

From the text toward the edge, the icons are Clear, the field action (such as the password eye), and finally an arrow or calendar for fields with a picker. Buttons outside fields, such as toolbar, table, and dialog header buttons, retain their backgrounds.

:::example {id="smart-components/inputs/actions" label="Clear, show password, and shortcut"}
:::

### Input mask

`mask`, `mask-pattern`, `mask-options` • [Reference](#attributes)

An input mask helps users enter a phone number, document number, or code in the required format. Type ten digits in the example. The field inserts parentheses, spaces, and hyphens automatically.

:::example {id="smart-components/inputs/mask" label="Phone number with a mask" preview=sandbox log_console=true log_open=false}
:::

In a pattern, `0` matches a digit, `a` a letter, and `*` any character. `{…}` marks a fixed part, such as `+`mask-lazy="false"`` in the example. `\` escapes the following character. Other literals are display-only. The field stores the formatted number, such as `+7 (900) 123-45-67`. Use `mask-lazy="false"` to display the entire pattern, `mask-placeholder-char` for the empty-position character, and `mask-options` for full options as a JSON string, such as the numeric mask `{"mask": "Number"}`. See [Text fields](/en/components/forms/inputs/#input-mask) for pattern syntax and numeric options.

A mask assists entry. Validate the value on the server.

### Inherited value

`inherited-value`, `inherited-text`, `reset-label` • [Reference](#attributes)

An inherited value applies until the field has a value of its own, for example a site-wide sender name or parent section setting. An empty field displays it in the hint color with an “Inherited” label and omits it from form submission. Enter a different name and click Reset at the end of the field to restore the inherited value.

:::example {id="smart-components/inputs/inherited" label="Sender name" preview=sandbox log_console=true log_open=false}
:::

Before resetting, the field dispatches the cancelable `sf-field-reset` event. Call `resetToInherited()` to reset programmatically.

## Appearance

### Appearance

`appearance` • default `bordered` • [Reference](#attributes)

Bordered is the default appearance for any form or placement. Reserve filled fields for search and filters on a white surface above a table or list. A filled field blends into gray or colored backgrounds. Use a single appearance throughout each form (see [Form backgrounds and grouping](/en/guide/colour/forms/#choose-a-field-appearance)).

:::example {id="smart-components/inputs/appearance" label="Appearances" preview=inline}
:::

### Size

`size` • default `1` • [Reference](#attributes)

Match the field size to neighboring buttons. Each field has the same height as a button of its size, as shown below. Use `1/3` for compact toolbar search and `3` for a prominent home page search field.

:::example {id="smart-components/inputs/sizes" label="Sizes" preview=inline}
:::

### Corner radius

`radius` • default `default` • [Reference](#attributes)

Match the corner radius to adjacent buttons. Use `rounded` for search next to round buttons or `square` for a field that joins adjacent controls.

:::example {id="smart-components/inputs/radius" label="Corner radius" preview=inline}
:::

## States

### Disabled

`disabled` • [Reference](#attributes)

A disabled field cannot be edited and is omitted from form submissions.

:::example {id="smart-components/inputs/state-disabled" label="Disabled field"}
:::

### Read-only

`readonly` • [Reference](#attributes)

Users can select and copy a read-only value, and it is submitted with the form.

:::example {id="smart-components/inputs/state-readonly" label="Read-only"}
:::

### Error

`invalid`, `error-message` • [Reference](#attributes)

An error indicates a value that needs correction. The message replaces the hint and is associated with the field. The page sets and clears the error. Complete the address in the example and leave the field to clear it.

:::example {id="smart-components/inputs/state-error" label="Email address with an error" preview=sandbox log_console=true log_open=false}
:::

```js
email.addEventListener('change', () => {
  const valid = email.getInputElement().checkValidity();
  email.toggleAttribute('invalid', !valid);
});
```

The field returns to its normal appearance. The error border, message, and `aria-invalid` are all cleared.

## Working with code

### Value and events

`value`, `default-value` • [Class reference](#events)

Inside `<sf-input>` is a native `<input>` with the supplied `name`, so the value appears in `FormData` and in form submissions. Use `value` for a page-controlled value that the field displays on every render. `default-value` sets only the initial value, after which the field retains user input. Read or write the current value through the element’s `value` property.

| Event | When it fires |
| :--- | :--- |
| `input` | Each time the user edits the value |
| `change` | The user commits the value by leaving the field |
| `sf-field-reset` | The user requests a reset to the inherited value |

`input` and `change` are native input events. They bubble through `<sf-input>` without `detail`. Read the value from `event.target.value`. The log below the [example](#example) shows the events.

```js
const email = document.querySelector('sf-input[name="email"]');
email.addEventListener('change', (event) => {
  console.log(event.target.value);
});
email.focus();
```

`focus()` focuses the field. `getInputElement()` returns the native `<input>` so you can call its methods, such as `checkValidity()`.

## Accessibility

- Supply a visible `label` to name the field. A `placeholder` alone does not provide an accessible name. If the page displays its own label, set `aria-label`.
- The hint and error message are associated with the input via `aria-describedby`. When `invalid` is set, the field receives `aria-invalid` and `aria-errormessage`. Clearing it removes `aria-invalid`.
- Icons at the edges of the field are decorative. Repeat their meaning in the label or hint.
- The field is a standard `Tab` stop with native text editing and visible keyboard focus.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | The step of the control ladder the field stands on, the height of sf-button and sf-button-icon of the same size. sf-input and every field of the family (lookup, quantity, date, code, color, phone, textarea, rich text, dropdown, file upload, image) stand on all five steps. |
| `width` | string | empty | empty, `short`, `medium`, `long` | Width for the expected value: `short` for 20 characters (`--sf-field--width-short`, dates, numbers, codes), `medium` for 28 (names, phone numbers), or `long` for 44 (paths, emails, addresses). Width is capped by the container and scales with text size and density: 160/224/352 px with 16 px text or 140/196/308 px in compact layouts and on phones. Empty uses the full container width. |
| `radius` | string | empty | empty, `default`, `square`, `rounded` | The field's corners, as sf-button's radius names them: empty and default are the controls' rounded square, square has none, rounded is a pill (a search field beside rounded buttons). --sf-input-radius still wins. |
| `appearance` | string | `bordered` | `bordered`, `filled`, `hidden`, `plain` | Field appearance: bordered, filled, or hidden. `plain` uses no border, fill, or rounding. Text sits at the edge, with a `primary`-colored bottom line on focus. Use this for the value row in a toolbar field filter. |
| `label` | string | empty | — | Visible label above the field. It names the native control and uses text one step smaller than the value (14 with a 16-unit value, also 14 on phones). If omitted, supply `aria-label`. |
| `required` | boolean | false | — | Require a value. The label shows an asterisk in its own color. Explain the marker once per form (“* Required fields”). The native element receives `required`. |
| `placeholder` | string | empty | — | Example text shown in the empty field in the quiet ink; it disappears with the first character and is not a label. |
| `input-type` | string | `text` | `text`, `email`, `password`, `search`, `tel`, `url`, `number` | Native `input` type: `text`, `email`, `password`, `search`, `tel`, `url`, or `number` with `min`, `max`, and `step`. Numeric fields hide browser steppers and use tabular digits. For exact numbers with units or steps, use sf-input-quantity (`steppers="none"`). |
| `autocomplete` | string | empty | — | The autofill hint the browser reads, as the native autocomplete (email, tel, current-password, off). Empty: not written. |
| `inputmode` | string | empty | empty, `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | Which on-screen keyboard a phone opens, as the native inputmode (numeric, decimal, tel, email, url, search). Empty: the keyboard of the type. |
| `minlength` | string | empty | — | The fewest characters the value may have, as the native minlength; a shorter value is invalid (too short). Empty: no limit. |
| `maxlength` | string | empty | — | Maximum character count. The counter appears at the end of the message row at 80% of the limit. Above it, the counter and border take the error color and the field becomes invalid (`too-long`), blocking submission. Text stays intact rather than being truncated by the native `maxlength`. Masked fields keep the native limit. Empty means no limit or counter. |
| `counter` | boolean | false | — | With `maxlength`, always show the counter, including below 80% of the limit. |
| `pattern` | string | empty | — | A regular expression the whole value must match, as the native pattern; a value that does not match is invalid (pattern mismatch). |
| `min` | string | empty | — | The smallest number a number field (input-type number) takes, as the native input's min; below it the field is invalid (range underflow). Not written on other types. |
| `max` | string | empty | — | The largest number a number field takes, as the native input's max; above it the field is invalid (range overflow). Not written on other types. |
| `step` | string | empty | — | The step of a number field, as the native input's step: 1 when empty, any for any number; a value off the step is invalid (step mismatch). Not written on other types. |
| `hint` | string | empty | — | The help line under the field; on an error the error message takes its place. |
| `help` | string | empty | — | Help text behind an sf-help-mark after the label. Like the label, it is one text size below the value, with `--sf-space-1/4` after the final word, and does not increase the row height. The accessible name includes the subject, such as “More about &lt;label>.” Empty omits the mark. |
| `default-value` | string | empty | — | The value the field starts with and returns to on a form reset, without controlling it afterwards. Empty: value is used. |
| `name` | string | empty | — | The name the value is sent under in a form, as the native name. |
| `icon-start` | string | empty | — | The name of an icon drawn at the start of the field, before the value (a search glass, an envelope). Empty: no icon. |
| `text-start` | string | empty | — | Short text before the value, the counterpart to `text-end`, such as “https://”, “@”, or “+7”. It uses the hint color at the input inset and describes the native control without becoming part of the value. Empty omits the prefix. |
| `text-end` | string | empty | — | A short text drawn at the end of the field, after the value: a unit or a currency (kg, ₽, %). Empty: no text. |
| `shortcut` | string | empty | — | A trailing shortcut hint with muted keycaps. Separate key names with `+`, for example `mod+k` (⌘K on Mac, Ctrl K elsewhere), `shift+mod+p`, `/`, or `escape`. `mod` means Cmd on Apple platforms and Ctrl elsewhere. Keycaps use text one step smaller than the value. Sets the field’s `aria-keyshortcuts`. The page handles the shortcut. Empty omits the hint. |
| `hint-icon` | string | empty | — | The name of an icon drawn at the end of the field as a hint (info, help). Empty: no icon. |
| `disabled` | boolean | false | — | The field takes no input, no focus and is not sent with the form; it draws the disabled look. |
| `readonly` | boolean | false | — | The value can be read, selected and copied but not changed; it is sent with the form. The field draws the region line instead of the control border. |
| `clearable` | boolean | false | — | Show a trailing Clear (×) icon when the field has a value. Activating it clears the field, dispatches `input` and `change`, and returns focus to the input. The icon is outside the Tab order. Escape clears a nonempty input and propagates if it is empty. Search fields (`input-type` `search`) provide both behaviors by default in place of the browser’s clear icon. |
| `invalid` | boolean | false | — | Mark the value invalid from the page. Applies an error border and `aria-invalid` on the native control and displays `error-message` below the field. Otherwise the field displays its own errors after a failed submission, focusing the first invalid input, and then on blur after editing. Errors clear as soon as valid. The component displays its own messages without browser validation popovers. |
| `error-message` | string | empty | — | The text shown under the field while it is invalid, in the error color, in place of the hint; it is the control's error message for assistive technology. |
| `mask` | boolean | false | — | Turns on the input mask: typing is held to mask-pattern (or mask-options) and the fixed characters are drawn by the mask. |
| `mask-pattern` | string | empty | — | The mask with mask on: 0 a digit, a a letter, * any character, {...} a fixed part kept in the value, [ ] an optional tail, \ escapes the next character; any other character is shown only. Example: +{7} (000) 000-00-00. |
| `mask-lazy` | string | empty | — | With mask: true (or empty) shows the fixed characters only as they are reached, false shows the whole mask with placeholder characters from the start. |
| `mask-placeholder-char` | string | empty | — | With mask and mask-lazy false: the character that stands for a position still to be typed. Empty: the mask's own, _. |
| `mask-options` | string | empty | — | The full mask configuration as JSON, for what mask-pattern cannot say; it wins over mask-pattern. Invalid JSON is ignored. |
| `value` | string | empty | — | The current value. Written by the page, it controls the field; the value property reads what is typed. |
| `aria-label` | string | empty | — | Accessible name for a field rendered without a visible label; it lands on the native input. |
| `inherited-value` | string | empty | — | What the field falls back to while it holds no value of its own -- a default from a parent setting, a brand, a theme. Shown as inherited, in the placeholder's ink with an “inherited” marker, never as the value: the form value stays empty. Once the field holds a value of its own, a reset button returns it here. A number field is sf-input with inputmode numeric or decimal and takes it the same way. |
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
| `getInputElement()` | object or null | Returns the inner native input, or null before render. |
| `onInput(handler: function, options?: object\|boolean)` | object | Adds a listener for input on the host. Returns the element. |
| `onChange(handler: function, options?: object\|boolean)` | object | Adds a listener for change on the host. Returns the element. |
| `onKeyUp(handler: function, options?: object\|boolean)` | object | Adds a listener for keyup on the host. Returns the element. |
| `onKeyDown(handler: function, options?: object\|boolean)` | object | Adds a listener for keydown on the host. Returns the element. |
| `onFocus(handler: function, options?: object\|boolean)` | object | Adds a listener for focusin on the host. Returns the element. |
| `onBlur(handler: function, options?: object\|boolean)` | object | Adds a listener for focusout on the host. Returns the element. |
| `resetToInherited()` | boolean | Returns the field to its inherited value, as the reset button does: fires the cancellable sf-field-reset, then empties the own value and focuses the control. Returns whether it was reset (false without an inherited value, without an own value, while disabled or readonly, or when the event was prevented). |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `change` | `null` | The value was committed; the native event bubbles from the inner input, which is its target. It carries no detail. |
| `input` | `null` | The value changed while typing; the native event bubbles from the inner input, which is its target. It carries no detail. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | The person pressed the reset back to the inherited value. The event of the trait field-inherit@1: one name for every field of the family, so a form hears them all at once and tells them apart by detail.tag. Fired before the field is emptied and cancellable: preventDefault keeps the value. When it is not prevented the field empties, says so with its ordinary change, shows the inherited value again and takes focus back. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-input>`, contract `smart.input` version `1.17.1` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | A block skeleton reserves the component’s space while its code loads. The server writes `data-sf-skeleton="block"`. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a text field. Supply a label or `aria-label`. Keyboard support: `Tab` and standard text editing. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input` |

## See also

- [Text area](/en/smart/forms/textarea/) for multiline text.
- [Date picker](/en/smart/forms/datepicker/) for choosing dates.
- [Class-based text fields](/en/components/forms/inputs/) for the same field in static markup.
- Recipes: [Copy to clipboard](/en/recipes/notify/copy/), [Dialog with a form](/en/recipes/edit/dialog-form/), [List toolbar](/en/recipes/find/list-toolbar/), [Saving and errors in a form](/en/recipes/edit/save-and-errors/), [Record list](/en/recipes/find/resource-list/), [Delete](/en/recipes/remove/delete/), [Filter drawer](/en/recipes/find/filter-drawer/), [Settings form](/en/recipes/edit/settings-form/)
