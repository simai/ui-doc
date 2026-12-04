---
title: "Choice cards"
description: "Select one or more form values from cards with a title, description, icon, and badge."
---

# Choice cards

:badge[sf-input-choice]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

Use choice cards to select one or more options. Each has a title and description, and can include a price and term, image, or short badge. Use them for a few options that need explanation, such as delivery or payment methods, plans, modules, or site templates. All choices are visible at once and stack vertically on phones.

For many options or choices that need no description, use [radio buttons](/en/smart/forms/radio/), [checkboxes](/en/smart/forms/checkbox/), or a [dropdown](/en/smart/navigation/dropdown/).

## Example

:::example {id="smart-components/input-choice/overview" label="Delivery" preview=sandbox}
:::

## Markup

Supply options through `items` as a property, a `<script type="application/json" data-sf-settings>` JSON block inside the tag, or a JSON attribute.

```html
<sf-input-choice layout="list" label="Delivery" name="delivery" value="pickup">
  <script type="application/json" data-sf-settings>{"items": [
    {"value": "courier", "label": "Courier", "caption": "Choose a delivery window", "price": "₽350", "term": "2–3 days"},
    {"value": "pickup", "label": "Pickup point", "caption": "More than 2,000 locations nationwide", "price": "₽150", "term": "1–2 days", "badge": "Best value"}
  ]}</script>
</sf-input-choice>
```

Option fields:

| Field |  | Value |
| :--- | :--- | :--- |
| `value` | required | Value submitted with the form. Options with missing or duplicate values are skipped. |
| `label` |  | Title on the card. You can also use `title`. Defaults to the value. |
| `caption` |  | Description below the title. |
| `price` |  | Price, shown in a trailing column on the title row in row layout or below a divider at the bottom of a tile. |
| `term` |  | Delivery time or billing period below the price, such as “2–3 days” or “per month.” |
| `image` |  | Image URL for the `picture` layout. |
| `icon` |  | Icon before the title. |
| `badge` |  | Short badge next to the title, such as “Best value” or “New.” |
| `disabled` |  | Prevents selection of this card. |

`label` supplies the label above the cards and names the group. `hint` supplies the hint below.

## Variants

### Layout

`layout` • default `tile` • [Reference](#attributes)

Choose a layout based on what users compare. The entire card is clickable. Its selection indicator is a native radio button or checkbox on the title row.

**Rows** (`list`) suit delivery and payment options. Rows share a border, with divider lines, a leading indicator, and a trailing column for price and term. `columns` has no effect in this layout.

:::example {id="smart-components/input-choice/layout-list" label="Rows: payment" preview=sandbox}
:::

**Tiles** (`tile`) suit plans and modules. The indicator sits in the upper-right corner. The title, description, and price align on the left, and the price appears below a divider at the bottom.

:::example {id="smart-components/input-choice/layout-tile" label="Tiles: plan" preview=sandbox}
:::

**Image tiles** (`picture`) suit templates and themes. The image fills the card width, with the caption below and the indicator at the end of the caption row. When the field is narrower than 30rem, as on a phone, each tile becomes a row with a leading image.

:::example {id="smart-components/input-choice/layout-picture" label="Image tiles: site template" preview=sandbox}
:::

### Single or multiple selection

`multiple` • off by default • [Reference](#attributes)

Without `multiple`, cards act as radio buttons and allow one selection. With `multiple`, each has a checkbox and multiple selections are allowed. A selected card combines a filled indicator with a primary-colored border on a light fill, so selection does not depend on color alone.

:::example {id="smart-components/input-choice/multiple" label="Multiple choices: modules" preview=sandbox}
:::

### Title icon

Option field `icon` • [Reference](#attributes)

An icon helps users recognize options such as a site type, section, or sign-in method when there is no price or image. Use icons on every option in a field or omit them throughout.

:::example {id="smart-components/input-choice/icons" label="Icons: site type" preview=sandbox}
:::

### Grid

`columns` • default `auto` • [Reference](#attributes)

`auto` fills the available width with cards at least `--sf-choice-min-inline-size` (15rem) wide. A number from `1` to `4` caps the column count. The grid uses fewer columns if a card would otherwise fall below the minimum width. Cards stack automatically on phones.

:::example {id="smart-components/input-choice/columns" label="Grid: auto, 2, and 1" preview=sandbox}
:::

## States

### Error and disabled states

`invalid`, `error-message`, `disabled` • [Reference](#attributes)

Set `invalid` when the page determines the value is invalid. Unselected cards receive an error border, and `error-message` replaces `hint` below the group. `disabled` disables all cards and excludes the value from form submission. Set `disabled` on an option to disable only that card, as in the previous example.

:::example {id="smart-components/input-choice/states" label="Error and disabled field" preview=sandbox}
:::

## Behavior

### Form value

`name`, `value`, `required` • [Reference](#attributes)

`value` is the selected value. With `multiple`, values are comma-separated in option order, as in `local,s3`. A form reset restores the `value` attribute’s value. The form submits `name` with the selected value. With `multiple`, it submits one entry per selected value. With no selection, the field is omitted. If `required` is set, the form cannot submit without a selection.

In code, `value` accepts a string or list, for example `field.value = ['local', 's3']`. Read the selected values as a list from `selected`.

Try submitting the example without selecting a type. Then select one and submit again. The log shows the form values.

:::example {id="smart-components/input-choice/form" label="Two fields" preview=sandbox log_console=true log_open=false}
:::

### Events

Selecting an option or clearing a checkbox dispatches `input` then `change`, once per action. In `detail`, `value` is the new value, `values` contains all selected values, `item` identifies the activated option, and `checked` indicates whether it is now selected. Assigning `value` in code, resetting the form, and browser restoration do not dispatch events.

:::example {id="smart-components/input-choice/events" label="Events" preview=sandbox log_console=true log_open=false}
:::

```js
const field = document.querySelector('sf-input-choice');
field.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
```

## Accessibility

- The component uses native radio buttons and checkboxes with familiar keyboard behavior.
- Single selection: `Tab` focuses the selected card, or the first if none is selected. Arrow keys move to and select an adjacent card, wrapping from the last to the first.
- Multiple selection: `Tab` visits each card, and `Space` toggles it.
- The element’s `label` or `aria-label` names the group, and the hint or error describes it. Each card uses its own title as its name and its description as its accessible description.
- Keyboard focus draws a ring around the card. Clicking does not display the ring.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `searchable` | boolean | false | — | appearance list: a search field over the options. Without a provider it searches the options in hand by name and description, case and accents folded; with one, the provider is asked with the query. The search box's own input and change stay inside. With a search or a provider the options chosen when the list opened stand first; what is chosen while it is open moves nothing (FO4-5). |
| `option-look` | string | empty | `badge`, `dot` | How to display an option color. `badge` displays the name in a tonal badge, as in a table cell. `dot` shows a colored dot before the name. If omitted, the legacy option key selects the style (`scheme` for a badge, `swatch` for a dot), otherwise a badge is used. The pattern applies to dropdowns, buttons, checkbox lists, views, and cells. |
| `control-position` | string | `start` | `start`, `end` | Position of the row’s checkbox or radio button with `appearance="list"`. `start` places it before the name by default. `end` places it at the far end of a full-width row, as in a single-field filter panel. The input still comes first in document order. |
| `panel` | boolean | false | — | Use `appearance="list"` inside a dropdown panel, such as a field filter. Search becomes the panel header, as in an open `sf-dropdown` list. It spans the list width with a bottom line and panel padding above and below (48 tall, 44 on phones). Its icon aligns with row images, or the end of rows without images, and search text aligns with names. Rows use panel padding and a row inset between image and name. During a multiple-selection search, the first row, “Select matches (N),” selects all N matching unselected items. |
| `multiple` | boolean | false | — | Several options: the cards are checkboxes in a group. Without it one option is chosen, the cards are a radio group. |
| `appearance` | string | `cards` | `cards`, `list` | `cards` shows cards in `tile`, `list`, or `picture` layout. `list` shows a ready-made group of checkboxes or radio buttons with a medium-weight `1` heading, required marker and help button, and a hint below it. Each option uses a class-based control row like sf-checkbox or sf-radio: 40 at size `1`, 60 with a description. Only the control and its text are clickable. An error with an icon follows the last row. Option icons, badges, prices, terms, and images are omitted. Both appearances share the same form value, keyboard support, and events. |
| `layout` | string | `tile` | `tile`, `list`, `picture` | Card layout. tile uses a grid with the control at the end of the title row. Title, description, and price align at the left, and a divider separates the price at the bottom, useful for plans or modules. list groups rows in one frame separated by lines, with a leading control and trailing column for price and term, useful for delivery or payment choices. columns has no effect. picture fills each tile’s width with an image and places the caption and trailing control below it. Fields narrower than 30rem switch to rows with leading images. |
| `flow` | string | `auto` | `auto`, `row`, `column` | Row layout for `list`. Applies only with `list`. Cards continue to use `layout`. `auto` places up to three short options in a row when names are at most 20 characters and have no description, otherwise in a column. `row` places them side by side with `--sf-space-1` spacing, wrapping as needed. Below 24rem of field width (g2 container step), they stack, so a phone stacks but a half-width form column can still fit a row. `column` always stacks the options. |
| `columns` | string | `auto` | `auto`, `1`, `2`, `3`, `4` | The grid of tile and picture: auto fills the width with cards no narrower than --sf-choice-min-inline-size (15rem); a number is the most columns, fewer where a card would be narrower than that, so a phone stacks them. A list is one column. |
| `label` | string | empty | — | The visible name of the field over the cards; it names the group. Without it the host's aria-label does. |
| `hint` | string | empty | — | The line under the cards; it describes the group. |
| `help` | string | empty | — | Help text behind an sf-help-mark after the label. Use size `1/3` and `--sf-space-1/4` spacing after the label on its baseline to preserve the row height. The accessible name includes the subject (“More about &lt;label>”, `lang` runtime `help`). Empty omits the mark. |
| `name` | string | empty | — | The form name: one entry with the chosen value, or one entry per chosen value when multiple. |
| `required` | boolean | false | — | The form is not sent while nothing is chosen (value-missing). |
| `disabled` | boolean | false | — | No card can be chosen or focused, and nothing is sent with the form; a disabled fieldset does the same. An option's own disabled turns off its card alone. |
| `invalid` | boolean | false | — | The page's verdict: the cards not chosen take the error edge, aria-invalid is set, and error-message shows under them. |
| `error-message` | string | empty | — | Shown in place of the hint while invalid. |
| `value` | string | empty | — | The chosen option's value; multiple, the chosen values joined by commas in the order of the options ('' when nothing is). The value attribute is the default a form reset returns to; set from code (a string, or a list of values) it says nothing. The property selected gives the values as a list. |
| `aria-label` | string | empty | — | — |
| `items` | list | `[]` | for example `[{"value":"courier","label":"Courier","caption":"Choose a delivery window","price":"₽350","term":"2–3 days"},{"value":"pickup","label":"Pickup point","caption":"More than 2,000 locations nationwide","price":"₽150","term":"1–2 days","badge":"Best value"}]` | The options, [{value, label, caption?, icon?, badge?, price?, term?, image?, disabled?}]: each a card with its name (label, or title; text, sf-dropdown's first spelling, is read until 2027-01-01 and noted in SF.deprecations), a description under it (caption), an icon on the name line, a short badge (sf-badge) beside the name, a price and its term (list: a column at the end of the name line; tile and picture: the foot of the card, after a divider) and an image (picture: to the card's edges, over the caption). A property, the JSON island or the attribute as JSON. An option without a value or repeating one is left out. Three visuals draw in every appearance (FO-4, FO4-1, FO4-3): avatar, an address or {image, text}, a picture before the name (sf-avatar on the row's line); icon before the name; color, a badge scheme, a palette hue or a hex color, drawn by option-look. swatch (a circle) and scheme (a badge) are former names of color with their look, read until 2027-01-01 (FO4-2). |
| `provider` | object | `null` | — | appearance list: the options come from the host a page at a time (FO-4): async function (query, {cursor, limit, signal}) answering {items, nextCursor?}, as sf-input-lookup's provider. Asked for the first page when given, again after a search (200 ms after the last key) and with nextCursor when the list is scrolled to its end, “Show more” staying the last row for the keyboard (FO4-4); a thrown error or a rejected promise is the error line with “Retry”. The previous call is aborted through signal and an answer for an older call is dropped. The options in hand (items) stay first, so a chosen option the pages have not reached keeps its row. A property only. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `template` | string | `default` | — | Template variant name. |
| `root-class` | string | empty | — | Classes added to the root element the component draws. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

There are no public methods.

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `input` | `{ value: string, values: array, item: object, checked: boolean }` | A person chose an option or, multiple, turned one off. Sent before change, with the same detail; the inner inputs' own events do not leave the host. |
| `change` | `{ value: string, values: array, item: object, checked: boolean }` | The value changed by the person, once per press, as a native radio group's or checkbox's: detail.value is the new value, detail.values the chosen values, detail.item the option pressed, detail.checked whether it is chosen now. A value set from code, a form reset and a restore say nothing. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-input-choice>`, contract `smart.input-choice` version `1.12.1` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | No initial placeholder. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a group of choice controls. Supply a label or `aria-label`. For single selection, `Tab` focuses the selected card or the first card. Arrows move to and select adjacent cards, wrapping at the end. For multiple selection, `Tab` visits each card and `Space` toggles it. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-choice` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-choice` |

## See also

- [Radio buttons](/en/smart/forms/radio/) for one choice from a short list without descriptions.
- [Checkbox](/en/smart/forms/checkbox/) for a single yes/no setting.
- Recipes: [Choice cards](/en/recipes/find/choice-cards/), [Checkout](/en/recipes/edit/checkout/)
