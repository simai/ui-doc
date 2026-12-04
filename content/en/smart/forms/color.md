---
title: "Color"
description: "Choose a Framework palette color, a product color, or a custom color. Restore an inherited color or build a site theme from a brand color."
---

# Color

:badge[sf-input-color]{variant=outline scheme=on-surface size=1/2} :badge[1.20.1]{variant=outline scheme=on-surface size=1/2}

The color field shows the selected color as a swatch and code. Activating it opens the SIMAI Framework picker with named palette colors, existing product colors, recent custom colors, and a Custom option. Use it for labels, chart series, or site appearance. In a site header or Appearance settings, use it for the brand color that generates the theme.

## Example

:::example {id="smart-components/color/overview" label="Result" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Markup

Give the field a label and, when using it in a form, a name.

```html
<sf-input-color name="accent" label="Accent color" value="blue"></sf-input-color>
```

`label` supplies a visible label above the field and its accessible name. Without a visible label, for example in a table row or toolbar, set `aria-label`. `value` holds a palette name (`blue` or `green`) or a custom `#rrggbb` code. The field accepts the short `#rgb` notation and stores its expanded lowercase form.

## Variants

### Appearance

`appearance` • default `bordered` • [Reference](#attributes)

The appearance sets the swatch edge: a thin border (`bordered`, the default), a field border (`outlined`), or none (`plain`). The color stays within the boundary in all three variants.

:::example {id="smart-components/color/appearance" label="Swatch appearances"}
:::

### Size

`size` • default `1` • [Reference](#attributes)

Choose a size from the field scale: `1/3`, `1/2`, `1`, `2`, or `3`. Match adjacent fields to align them on the same row.

:::example {id="smart-components/color/sizes" label="Sizes 1/2, 1, and 2"}
:::

### Palette and custom colors

`palette`, `custom` • both default to `true` • [Reference](#attributes)

The picker opens on the palette of named SIMAI Framework colors. The stored color name, such as `blue`, is independent of language. The theme selects the shade: the same blue is lighter in a dark theme, so a label using a palette color remains readable in either theme.

Custom opens a saturation and brightness field, hue slider, eyedropper when supported by the browser, and a code row with a Hex, RGB, HSL, or HSB selector and value. Custom colors are saved under Recent custom colors.

`custom="false"` limits selection to the palette, useful for labels and chart series. `palette="false"` hides the palette and opens the picker directly on Custom.

:::example {id="smart-components/color/palette" label="Palette only and palette with custom colors"}
:::

### Product colors

`swatches` • [Reference](#attributes)

The first row shows existing product colors so users can select an exact color by name. Supply comma-separated colors, each as `#hex`, `#hex|Name`, or a palette name, for example `#3375d9|Blue, green|Green`. Names may contain spaces.

Each chart series in the example has its own color field. Choose a product or custom color to update that series’ bars.

:::example {id="smart-components/color/swatches" label="Chart series colors" preview=sandbox}
:::

### Transparency

`alpha` • default `false` • [Reference](#attributes)

With `alpha`, custom colors include an opacity slider and percentage field and may use the `#rrggbbaa` format. A translucent swatch is split in half: the left shows the color fully opaque and the right shows its actual opacity over a checkerboard. This makes even faint hues recognizable.

Without `alpha`, translucent values retain their color but lose their transparency.

:::example {id="smart-components/color/alpha" label="Color with transparency"}
:::

### Theme color

`variant` • default `field` • [Reference](#attributes)

`variant="theme"` shows only a circle in the current color, as in the site header. It opens the same picker without text. As the user adjusts the color, the theme updates live across the site. Completing the selection commits it.

With `clearable`, a second button beside the circle restores the original theme color. It returns to the color the page used before the field was applied, defaulting to the SIMAI Framework color if the site has no custom color.

:::example {id="smart-components/color/theme" label="Theme color in the site header"}
:::

### Brand color

`variant`, `target` • [Reference](#attributes)

`variant="brand"` is the field for Appearance settings. Below it, messages explain potential issues: poor button text contrast, a nearly gray color, similarity to the error color, or a lighter or darker shade chosen for buttons. The theme updates live as it does with the header swatch.

The brand color drives four theme palettes and the header and cover fills (`--sf-brand`, `--sf-on-brand`). Status colors for error, warning, success, and information stay independent. Set `target` to a CSS selector to scope the theme, for example to a settings preview while the admin interface keeps its current colors. Without `target`, the theme applies to the page. Values for `theme` and `brand` are always opaque color codes.

See [Palettes](/en/guide/colour/palettes/#generate-palettes-from-one-color) for how to generate palettes from one color.

:::example {id="smart-components/color/brand" label="Brand color and header swatch" preview=sandbox log="change" log_open=false}
:::

## States

### Inherited color

`value`, `inherited-value`, `clearable` • [Reference](#attributes)

Until the user selects a color, the field uses the inherited color from the theme or parent setting. Set it with `inherited-value` while leaving `value` empty. The field displays it with an “Inherited” label. An unset field follows theme changes, while an explicitly set color stays fixed even if it currently matches the inherited one.

With `clearable`, a reset icon appears next to the selected value. It is named “Restore inherited color” or, for the brand color (`variant="brand"`), “Restore SIMAI color.” Like Clear and Show password in text fields, this inline icon has no background, uses the hint color at rest and the text color on hover, and shows a keyboard focus ring around the icon. The theme swatch’s reset button (`variant="theme"`) remains outside the field with its own background. Resetting first dispatches the cancelable `sf-field-reset` event. Calling `preventDefault()` preserves the selection. Use `clear()` to reset from code.

:::example {id="smart-components/color/state-inherited" label="Inherited color"}
:::

### Error

`invalid`, `error-message`, `hint` • [Reference](#attributes)

`hint` supplies the hint. With `invalid`, the border and line below the field take the error color, and `error-message` replaces the hint.

:::example {id="smart-components/color/state-invalid" label="Hint and error"}
:::

### Disabled

`disabled` • [Reference](#attributes)

A disabled field displays its color but cannot open the picker.

:::example {id="smart-components/color/state-disabled" label="Disabled field"}
:::

## Behavior

### Color picker

Click the swatch, or focus it and press `Enter` or `Space`, to open the picker. Arrow keys, `Home`, and `End` navigate colors. `Enter` and `Space` select, and `Escape` closes without selecting. Selecting a palette or product color closes the picker immediately. Try the [palette and custom colors example](#palette-and-custom-colors).

The swatch label (`choose-label`) and reset button label (`clear-label`) follow the page language. Set them explicitly to override the defaults.

### Value and events

As the user drags in the color field or along a slider, the element dispatches a bubbling `input` at every step. It dispatches one `change` when the change is committed: selecting a palette or product color, releasing a slider, leaving the code input or pressing `Enter`, or restoring the inherited color. Both events have the same `event.detail`.

| Field | Contents |
| :--- | :--- |
| `value` | Palette color name or code. An empty string restores the inherited color. |
| `name` | Value of the `name` attribute |
| `theme`, `variables`, `css`, `checks` | For `theme` and `brand` with a color: the theme, its variables, a CSS rule scoped to `:root`, and color evaluation messages |

The [brand color example](#brand-color) logs these events. `setValue(value)` sets a color like a user selection and dispatches `change` if it changed. `clear()` is equivalent to `setValue('')`.

### Form value

With `name`, the element adds a hidden input with the given name to the form. It holds the selected color or an empty string while the inherited color applies, so the form can submit an unset value without extra code. Try the example at the top of the page.

```js
const accent = document.querySelector('sf-input-color[name="accent"]');
accent.addEventListener('change', (event) => {
  saveTheme({accent: event.detail.value || null});
});
```

### Theme in code

Save the brand color once to apply it without keeping a picker on every page. The `css` field in the `detail` of the `change` event contains the complete theme rule. Save it in the site CSS, conventionally in `@layer project`, to apply it throughout the site.

The same calculations are available in code. The page receives `SF.ThemePalette` with a color field using the `theme` or `brand` variant.

```js
const theme = SF.ThemePalette.themeFromColor('#2e7d32');
const css = SF.ThemePalette.themeToCss(theme, ':root');
```

| Function | Behavior |
| :--- | :--- |
| `themeFromColor(color, options)` | Theme from color `#rgb` or `#rrggbb` |
| `themeFromHct({hue, chroma}, options)` | Theme from hue and saturation |
| `colorToHct(color)` | Color readability: `{hex, hue, chroma, tone}` |
| `themeVariables(theme)` | Theme variables `{name: value}`, including tones and translucent steps |
| `themeToCss(theme, selector)` | CSS rule with the same variables under the specified selector, defaulting to `:root` |
| `applyTheme(theme, target)` | Writes the variables to the inline style of `target` and returns a function to remove them |

Server or build code can use the same functions from the SIMAI Framework source. See `src/core/js/theme-palette.js` in the public [`simai/ui-source`](https://github.com/simai/ui-source) repository. The HCT model comes from Google’s `material-color-utilities` package under the Apache-2.0 license.

## Accessibility

- The field is a group named by `label`, or by `aria-label` without a visible label.
- The swatch is a button. `Tab` moves focus to it, `Enter` or `Space` opens the picker, and `Escape` closes it.
- The inline reset icon is the next `Tab` stop after the value. Its name and tooltip are “Restore inherited color” or, for a brand color, “Restore SIMAI color.” Set `clear-label` to customize the wording.
- The picker uses named buttons, such as “Blue” and “Custom color #1f6feb,” and marks the selected color. The saturation field and hue and opacity sliders announce values such as “Hue 210°” and “Opacity 50%.”
- The evaluation messages for `brand` are plain text below the field. Screen readers read them with the field.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | The field ladder step, as sf-input's (1/3, 1/2, 1, 2, 3), so a color beside a text field lines up with it. |
| `appearance` | string | `bordered` | `bordered`, `outlined`, `plain` | How the swatch in the field is bounded: bordered (the hairline of outline-variant), outlined (the field's stronger outline) or plain (no border). The paint stays inside the border, so the three looks differ (CO-06). |
| `variant` | string | `field` | `field`, `theme`, `brand` | field displays a swatch, value, and chevron and opens the Framework color picker. theme displays a circle in the current color for a site header, opening the same picker without a text field or theme row. brand provides an Appearance settings field with color quality messages below it from the core’s themeChecks. Both theme and brand regenerate the target’s theme live using SF.ThemePalette (four dynamic palettes and the --sf-brand and --sf-on-brand header and cover fills). Status colors stay independent. Selection commits the theme. Both variants always use an opaque color code. |
| `target` | string | empty | — | variant theme or brand: a CSS selector of the element the theme is put on, as inline variables (a settings screen's preview, so the admin keeps its own colors); empty, the document's root. A selector that names nothing puts the theme nowhere. |
| `swatches` | string | empty | — | Existing product colors, comma-separated. Supply each as #hex, #hex\|Name, or a palette name such as blue\|Name. Names may contain spaces. Unnamed entries may list several colors separated by spaces. The picker displays them in its first row so users can select an exact brand color. |
| `palette` | boolean | true | — | Show the sixteen named static palette hues. Each hue is stored under its language-independent name, such as blue. The field displays a localized label, and the theme chooses the tone (50 for light, 70 for dark). With palette="false", show only product swatches or Custom. |
| `custom` | boolean | true | — | Whether to offer Custom, with a color field, eyedropper where supported, hue slider, and a bottom row for the code and Apply. `custom="false"` keeps only the palette for uses such as task labels or chart series. When the palette is disabled, Custom is always available. |
| `alpha` | boolean | false | — | Whether an own color may be translucent: the alpha strip and the % field are drawn and the value may be #rrggbbaa. Without it a translucent code keeps its color and drops the alpha, and translucent recent colors are not shown. |
| `clearable` | boolean | false | — | Whether a chosen color can be returned to the inherited one. With variant theme: a second button takes the theme back to what the page had before the control changed it (the Framework color unless the page set its own). |
| `disabled` | boolean | false | — | — |
| `readonly` | boolean | false | — | The color can be read but not changed, as sf-input's readonly: the swatch and the name or code in the text's ink, the region line (outline-variant) for the frame, no chevron, no window, no reset; the field is not a Tab stop of its own and a screen reader reads “name: value” with the field. It is sent with the form. A record card's view draws a color so (module.smart-field-renderers); disabled stays the field a person cannot use now. |
| `name` | string | empty | — | The form name. A hidden input carries the value under it, empty while the inherited color applies. |
| `label` | string | empty | — | The field's label, drawn above the row as sf-input's label and naming the color input (1.6.0). For a name without a visible label, write aria-label. |
| `hint` | string | empty | — | Help text under the field, as sf-input's: the label's type, a step below the field's text. |
| `help` | string | empty | — | Optional help text shown by an sf-help-mark after the label, like `help` on sf-input. Its size matches the label, one step below the value, without changing row height. The accessible name includes the subject, such as “More about &lt;label>.” Omitted without help text or a label. |
| `invalid` | boolean | false | — | The error state: the frame's edge and the line under the field take the error color. |
| `error-message` | string | empty | — | The error shown under the field in place of the hint while the field is invalid. |
| `choose-label` | string | — | — | The words on the swatch. Unset, the component answers in the page's language ("Choose a color" in English). |
| `clear-label` | string | — | — | Label on the control that restores the inherited color. Defaults to the page language. With `variant` `theme`, it uses theme wording. With `variant` `brand`, it uses brand wording such as “Restore SIMAI color.” |
| `value` | string | empty | — | The color: a palette name (red, orange, amber, yellow, lime, green, teal, cyan, sky, blue, indigo, violet, purple, pink, brown, gray), stored the same in every language, or the code of an own color, #rrggbb (or #rrggbbaa with alpha; #rgb and #rgba are read and stored long, lowercase). Empty means nothing is chosen and the inherited color applies. variants theme and brand store a code. |
| `inherited-value` | string | empty | — | The color that applies while nothing is chosen. Shown as inherited rather than drawn as the value: a control that drew it as the value would make “not set” and “set to the same color” look identical, and only one of them follows the theme when the theme changes. |
| `inherited-text` | string | empty | — | What is read in place of a value while nothing is chosen. Unset, it follows the page's language. |
| `reset-label` | string | empty | — | Accessible name of the button that restores the inherited color. `clear-label` also sets it. Defaults to “Reset to inherited” in the page language. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `template` | string | `default` | — | Which template draws it. |
| `root-class` | string | empty | — | Classes added to the root element the component draws. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
| :--- | :--- | :--- |
| `clear()` | boolean | Return to the inherited color; the same as setValue(""). Returns whether it changed. |
| `setValue(value: string)` | boolean | Set and commit the color as a person would: normalized, reflected to value, input and then change dispatched when it differs from the committed one. Returns whether the value changed. |
| `resetToInherited()` | boolean | Returns the field to its inherited value, as the reset button does: fires the cancellable sf-field-reset, then empties the own value and focuses the control. Returns whether it was reset (false without an inherited value, without an own value, while disabled or readonly, or when the event was prevented). |
| `openPicker(options?: object)` | boolean | Opens the picker on the tab that supplied the value or on {view: 'palette' \| 'own'}. Set {anchor} to position it next to a page element, such as a settings menu row, and return focus there on close. Returns whether the picker opened (false when the field is disabled). |
| `closePicker(options?: object)` | boolean | Closes the color window and returns focus to the trigger unless {restoreFocus: false}. Returns true. |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `change` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | A color was committed: once when a swatch is chosen, a drag across the shade area or a strip is released, the code field is left or Enter pressed, a key on a strip rests, or clear is pressed -- not on every step of a drag. Carries the value and the form name; an empty value means the inherited color applies again. With variant theme or brand and a value, it also carries the theme, its variables (the four palettes and the brand fill), its CSS as a :root rule and its checks -- the names sf-theme-generator's events carried. |
| `input` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | The color moved: on every step of a drag across the shade area or a strip, on each key in the code field that reads as a color, and before each change. Carries the value and the form name. With variant theme or brand, the theme, variables, css and checks as change carries them. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | The person pressed the reset back to the inherited value. The event of the trait field-inherit@1: one name for every field of the family, so a form hears them all at once and tells them apart by detail.tag. Fired before the field is emptied and cancellable: preventDefault keeps the value. When it is not prevented the field empties, says so with its ordinary change, shows the inherited value again and takes focus back. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-input-color>`, contract `smart.input-color` version `1.20.1` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | A block skeleton reserves the component’s space while its code loads. The server writes `data-sf-skeleton="block"`. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a group. Provide a label or `aria-label`. Keyboard support: `Tab`, `Enter`, `Space`, and `Esc`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-color` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-color` |

## See also

- [Palettes](/en/guide/colour/palettes/) explains palette colors and how one color generates theme palettes.
- [Themes](/en/guide/colour/themes/) covers light and dark themes and custom project themes.
- Recipe: [Appearance: color and theme](/en/recipes/edit/brand-theme/)
