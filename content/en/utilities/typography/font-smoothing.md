---
title: "Font smoothing"
description: "Selects grayscale or system-default font smoothing on macOS."
---

# Font smoothing

These classes control font smoothing in macOS browsers. Use `antialiased` for light text on a dark background. Grayscale smoothing makes it look thinner and sharper.

## Example

The same light text appears on a dark background in both examples. The difference is visible in macOS browsers. On other systems the examples look identical.

:::example {id="utilities/typography/font-smoothing" label="antialiased and smoothing"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `antialiased` | `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` | — |
| `smoothing` | `-webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

`antialiased` enables grayscale smoothing. `smoothing` restores the browser's default. Children inherit the setting, so you can apply it to a container such as a dark panel:

```html
<aside class="bg-surface-inverse color-on-surface-inverse antialiased">…</aside>
```

## Limitations

- `-webkit-font-smoothing` and `-moz-osx-font-smoothing` work only on macOS. The classes have no effect on Windows, Linux, iOS, or Android.
- This family has no screen width or state prefixes.

## See also

- [Font weight](/en/utilities/typography/font-weight/)
