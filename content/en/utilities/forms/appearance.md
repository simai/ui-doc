---
title: "Native appearance"
description: "Remove native form control styling to apply your own classes."
---

# Native appearance

`appearance-none` sets `appearance: none`, removing browser-drawn details such as a dropdown arrow, a search field’s native border, or a checkmark. Use it when Framework classes provide all the control’s styling.

## Example

The controls on the left use native styling. Those on the right use `appearance-none` and a custom border. The checkbox loses its checkmark, so your styles must draw the checked state.

:::example {id="utilities/forms/appearance" label="Form controls with appearance-none"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `appearance-none` | `appearance: none` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Usage

After the reset, the control looks like a plain block. Use classes for its border, padding, background, and text color.

```html
<select class="appearance-none w-full p-x-2 p-y-1 border border-outline radius-ui bg-surface-area color-on-surface">
  <option>Moscow</option>
  <option>Kazan</option>
</select>
```

Give a dropdown a visible indicator, such as an icon on the right. After the reset, checkboxes and radio buttons need styles for their selected, focused, and disabled states.

## Limitations

- This class has no counterpart to restore the browser appearance and no breakpoint or state prefixes.
- The reset also removes visible cues such as checkmarks, dots, and arrows. Supply replacements so users can see their selection.
- [Accent color](/en/utilities/forms/accent-color/) has no effect on the selection mark of a control with `appearance-none`.

## See also

- [Accent color](/en/utilities/forms/accent-color/)
- [Input fields](/en/components/forms/inputs/)
