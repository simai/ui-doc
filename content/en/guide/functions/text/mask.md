---
title: "Input masks"
description: "Use SF.Mask to apply phone, code, and numeric masks to an input or format a value without creating a field."
---

# Input masks

An input mask guides typing by adding phone number punctuation, code separators, or digit grouping to an amount. Framework inputs support masks through the `data-mask-pattern` attribute. Use `SF.Mask` to apply one from a script to a custom or dynamically created field, or to format a value without an input.

## Usage

```js
const phone = await SF.Mask.create(input, {mask: '+{7} (000) 000-00-00', lazy: false});
phone.unmaskedValue;   // '79161234567'
phone.destroy();

await SF.Mask.pipe('9161234567', '+{7} (000) 000-00-00');       // '+7 (916) 123-45-67'
await SF.Mask.pipe(1234.5, {mask: Number, thousandsSeparator: ',', radix: '.', scale: 2, padFractionalZeros: true}); // '1,234.50'
```

| Member | Behavior |
|:---|:---|
| `create(target, options)` | Applies a mask to a field specified by element or selector. Resolves to the field’s mask instance, or `null` if the field or options are missing. |
| `pipe(value, mask)` | Resolves to the formatted string without creating a field. Pass a pattern string or options object as `mask`. |
| `destroy(instance)` | Removes the mask, equivalent to `instance.destroy()`. |
| `load()` | Resolves to the function that creates a mask. `create` calls it automatically. |

In a pattern, `0` matches a digit, `a` matches a letter, and `*` matches any character. Braces enclose a fixed part included in the value, as in `+{7}`. A backslash (`\`) treats the next character literally. Other literal characters appear in the field but are excluded from the unmasked value.

| Option | Behavior |
|:---|:---|
| `mask` | A pattern string, `Number` for a numeric mask, a regular expression, or a function. |
| `lazy` | Set to `false` to show the full pattern with placeholders immediately. By default, placeholders appear as the user types. |
| `placeholderChar` | Placeholder character. Defaults to `_`. |
| `radix`, `thousandsSeparator`, `scale`, `padFractionalZeros`, `min`, `max`, `signed` | Numeric options for the decimal separator (comma by default), grouping separator, decimal places (two by default), trailing zero padding, lower and upper limits, and whether to allow a minus sign. |

On a mask instance, `value` is the displayed string, `unmaskedValue` contains only entered characters and fixed parts, and `typedValue` is a number for a numeric mask. All three properties are writable. Call `updateValue()` to reread the field or `destroy()` to remove the mask.

## Availability

Available from Core as soon as `core.js` runs.

## Example

The script applies a phone mask and an amount mask to two fields. The log shows the unmasked value after each input.

:::example {id="guide/functions/mask" label="Input masks" preview=sandbox log_console=true}
:::

## Special cases

- Numeric validation applies `min`, `max`, and `scale` when the user leaves the field. Partial input such as `12,` or `-` stays visible while the user types.
- A character that does not fit the current pattern position moves to the next position that accepts it.

## See also

- [Text inputs](/en/components/forms/inputs/) describes the `data-mask-pattern` attribute.
- [Dates, numbers, and sizes](/en/guide/functions/text/format/) shows how to display a number in the page language.
