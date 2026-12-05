---
title: "Country calling code"
description: "Accept a phone number with country selection, a flag, calling code, and number mask, and submit it with the form."
---

# Country calling code

:badge[sf-input-country]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

This phone field includes a country selector. The flag and calling code precede the number, and the mask follows the selected country. For a phone number without country selection, use a masked [text field](/en/smart/forms/inputs/).

For the class-based equivalent, see [Country calling code](/en/components/forms/country-code/). The `<sf-input-country>` element builds the markup from its attributes.

## Example

:::example {id="smart-components/country-code/overview" label="Result" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Give the field a label, a form name, and an initial country.

```html
<sf-input-country label="Phone" name="phone" iso2="RU"></sf-input-country>
```

`label` supplies the visible field label. Without `label`, the label row is omitted entirely. If the page already shows a label, for example beside the field in a record panel, supply `aria-label` to name the native phone input without duplicating the visible label. With a visible label, `aria-label` has no effect. Use `hint` for a hint below the field and `placeholder` for an example in the empty field. `required` makes the number required.

### Label help

`help` • [Reference](#attributes)

`help` adds a help button after the label without increasing its height. Clicking it opens optional guidance. Its accessible name includes the label, for example “More about delivery phone number.” Use `hint` for persistent help below the field.

:::example {id="smart-components/country-code/help" label="Help button beside the label"}
:::

## Variants

### Country selection

`iso2`, `dial-code`, `fixed-country` • [Reference](#attributes)

Set the initial country with a two-letter code in `iso2` or a calling code in `dial-code`. By default, the flag button lets the user change countries. A small down arrow after the flag indicates that it opens a list. With `fixed-country`, the country is fixed. The arrow and list are omitted and the calling code stays before the number.

:::example {id="components/country-code/smart-modes" label="Country selection"}
:::

### Size

`size` • default `1` • [Reference](#attributes)

Set `size` to `1/2`, `1`, or `2`. The label, field, and hint retain the same structure at every size.

:::example {id="components/country-code/smart-sizes" label="Sizes 1/2, 1, and 2"}
:::

### Input mask

`use-mask`, `fixed-mask`, `mask-pattern` • [Reference](#attributes)

`use-mask="true"` enables a number mask. It uses the selected country’s data and changes with the country. `fixed-mask` disables country-specific masks and uses the shared pattern from `mask-pattern`. A mask assists entry. The application and server must verify the number.

:::example {id="smart-components/country-code/masks" label="Input mask"}
:::

### Frequently selected countries

`preferred` • [Reference](#attributes)

Set `preferred` to comma-separated ISO codes such as `RU,KZ,BY` to show a “Frequently selected” group at the top of the list. The group begins with up to two recent choices and contains at most six rows. Without `preferred`, the list is alphabetical with no group, regardless of page language. An empty `preferred=""` shows recent choices only.

:::example {id="smart-components/country-code/preferred" label="Frequently selected group" preview=sandbox}
:::

### Custom country list

`iso2`, `label`, `max-items` • [Reference](#attributes)

The `countries` property accepts an array of objects with `iso2`, `code` or `dialCode`, `label`, and optional `maskPattern`. For known ISO codes, the built-in directory fills in omitted fields. `max-items` limits the number of countries in the list. Set the property after element registration using `await customElements.whenDefined('sf-input-country')`.

:::example {id="components/country-code/smart-countries" label="Two-country list"}
:::

### Styling

`root-class` adds SIMAI Framework utilities to the root. Use them to change the container surface, padding, and radius without custom styles. The field retains its standard radius.

:::example {id="components/country-code/smart-customization" label="Styling"}
:::

## States

### Open list

`open` • [Reference](#attributes)

`open` displays the country list open. Call `setState({open: true})` to open it programmatically.

:::example {id="smart-components/country-code/state-open" label="Open country list" preview=sandbox}
:::

### Disabled

`disabled` • [Reference](#attributes)

`disabled` disables the field and prevents its list from opening.

:::example {id="smart-components/country-code/state-disabled" label="Disabled field"}
:::

## Behavior

### Form value

The native `<input type="tel">` holds the number with the supplied `name`, `form`, and `required`. The number appears in `FormData`, participates in native required-field validation, and resets to its original value and country on form reset.

:::example {id="components/country-code/smart-form" label="Form value"}
:::

### Flags and language

By default, the flag is a country emoji. Set `flag-base` to a folder of flag images. The component loads `<iso2>.svg` from it.

Country names and field labels follow the page language. To override it, set `locale`, for example `locale="fr"`. For a French country name, the component first looks for a `country-<ISO2>` translation registered for `sf-input-country`, then asks the browser via `Intl.DisplayNames`. If neither supplies a name, it uses a name from the country data or the country code.

### Programmatic state and events

When a number or country selection is committed, a native `change` event bubbles from the internal input through `<sf-input-country>` without `detail`. Read the number from `event.target.value`. For the country and calling code, read `state`, which includes `value`, `iso2`, `dialCode`, `open`, and `disabled`.

`setState()` accepts the same fields. `iso2` changes country while preserving the local part of the number, `value` replaces the number, and `open` opens the list. Changing the number or country through `setState()` also dispatches `change`.

```js
const phone = document.querySelector('sf-input-country[name="phone"]');
phone.addEventListener('change', () => {
  const {value, iso2, dialCode} = phone.state;
  savePhone({value, iso2, dialCode});
});
phone.setState({iso2: 'KZ'});
```

:::example {id="components/country-code/smart-state" label="Set the number and country from code" preview=sandbox log="change" log_open=false}
:::

## Accessibility

- Supply a visible `label` and let the component associate it with the phone input. If the page supplies the label, use `aria-label`.
- The flag button opens a single-selection country list. Arrow keys, `Home`, `End`, and typing initial letters navigate without changing the number. `Enter` or `Space` selects a country. `Escape` closes the list without selecting. In either case focus returns to the button.
- `Tab` moves out of the component without trapping focus in the list. A disabled field cannot open its list.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | The field ladder step, as sf-input's (1/3, 1/2, 1, 2, 3): the frame, the flag and the number of the same size. |
| `width` | string | empty | empty, `short`, `medium`, `long` | Width for the expected value: `short` for 20 characters (`--sf-field--width-short`, dates, numbers, codes), `medium` for 28 (names, phone numbers), or `long` for 44 (paths, emails, addresses). Width is capped by the container and scales with text size and density: 160/224/352 px with 16 px text or 140/196/308 px in compact layouts and on phones. Empty uses the full container width. |
| `label` | string | empty | — | — |
| `required` | boolean | false | — | Native required phone input; the country prefix alone does not satisfy the requirement. |
| `name` | string | empty | — | Native input name used by FormData and form submission. |
| `hint` | string | empty | — | — |
| `help` | string | empty | — | Help text behind the sf-help-mark button after the label. The mark uses the label’s size, one step below the value, without increasing the label row height. Its name includes the subject (“More about &lt;label>”). Empty omits the mark. |
| `invalid` | boolean | false | — | The error state: the edge and the line under the field take the error color and the number field carries aria-invalid. |
| `error-message` | string | empty | — | The error shown under the field in place of the hint while the field is invalid. |
| `placeholder` | string | — | — | — |
| `disabled` | boolean | false | — | — |
| `locale` | string | empty | — | Language of country names and field labels. Defaults to the page language. |
| `use-mask` | boolean | false | — | — |
| `fixed-mask` | boolean | false | — | With use-mask, one mask for every country -- mask-pattern -- instead of each country's own. The presence form of use-country-masks="false". |
| `hide-code` | boolean | false | — | The dial code is not written before the number. The presence form of show-code="false". |
| `mask-style` | string | `native` | — | — |
| `fixed-country` | boolean | false | — | Only the country iso2 or dial-code names: the flag and the code are a picture, not a list. The presence form of multi-country="false". |
| `iso2` | string | empty | — | — |
| `dial-code` | string | empty | — | — |
| `mask-pattern` | string | empty | — | — |
| `flag-base` | string | empty | — | — |
| `eager-flags` | boolean | false | — | Every flag of the list is fetched when the list is built, not as its row comes into view. The presence form of lazy-flags="false". |
| `show-mask-placeholder` | boolean | false | — | — |
| `mask-placeholder-char` | string | `_` | — | — |
| `max-items` | number | `0` | — | — |
| `preferred` | string | empty | — | Optional. Countries on top of the list under “Frequently chosen”, as ISO codes: RU,KZ,BY. Up to two of the person's last choices come first, six rows at most. Without the attribute there is no group and no locale default; an empty value shows the recent choices alone. |
| `value` | string | empty | — | — |
| `open` | boolean | false | — | — |
| `aria-label` | string | empty | — | Accessible name for a telephone field rendered without a visible label. |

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
| `setState(nextState?: object)` | boolean | Applies disabled, open (or active), value, iso2 and dialCode to the rendered field; setting value dispatches native input and change from the inner input. Returns true when applied, false before render. |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `change` | `null` | The phone value or country was committed; the native event bubbles from the inner input, which is its target. It carries no detail. The name to bind. |
| `input` | `null` | — |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-input-country>`, contract `smart.input-country` version `1.11.1` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | A block skeleton reserves the component’s space while its code loads. The server writes `data-sf-skeleton="block"`. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a text field. Provide a label or `aria-label`. Keyboard support: `Tab`, `Enter`, `Space`, `Esc`, `↓`, `↑`, `Home`, `End`, and type-ahead search. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-country` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-country` |

## See also

- [Text field](/en/smart/forms/inputs/) for a masked phone number without country selection.
- [Class-based country calling code](/en/components/forms/country-code/) for the same field in static markup.
- Recipe: [Checkout](/en/recipes/edit/checkout/)
