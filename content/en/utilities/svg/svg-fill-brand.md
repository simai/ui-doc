---
title: "Brand SVG fill"
description: "Fill an SVG icon with a social network or service’s brand color."
---

# Brand SVG fill

These classes set `fill` to a service’s brand color, such as `fill-telegram`, `fill-vk`, or `fill-youtube`. Use them for social link icons.

## Example

### Colors

:::example {id="utilities/svg/svg-fill-brand" label="Brand colors"}
:::

### On hover

Hover over an icon to switch from a neutral color to its brand color.

:::example {id="utilities/svg/svg-fill-brand-hover" label="Brand color with hover:fill-*"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `fill-fb` | `fill: #2B74E1` | — |
| `fill-youtube` | `fill: #F60D00` | — |
| `fill-whatsapp` | `fill: #30B944` | — |
| `fill-wechat` | `fill: #2CAD19` | — |
| `fill-tiktok` | `fill: #000000` | — |
| `fill-sinaweibo` | `fill: #E32429` | — |
| `fill-qq` | `fill: #000000` | — |
| `fill-telegram` | `fill: #36A7E7` | — |
| `fill-snapchat` | `fill: #FDFC02` | — |
| `fill-kuaishou` | `fill: #F74908` | — |
| `fill-qzone` | `fill: #FACE00` | — |
| `fill-pinterest` | `fill: #CD0900` | — |
| `fill-twitter` | `fill: #349AEF` | — |
| `fill-reddit` | `fill: #F74502` | — |
| `fill-quora` | `fill: #B92C26` | — |
| `fill-msteams` | `fill: #2C3794` | — |
| `fill-linkedin` | `fill: #2466C2` | — |
| `fill-vk` | `fill: #0077FF` | — |
| `fill-viber` | `fill: #7360F2` | — |
| `fill-vimeo` | `fill: #1AB7EA` | — |
| `fill-ok` | `fill: #EE8208` | — |
| `fill-tumblr` | `fill: #001935` | — |
| `fill-behance` | `fill: #0057FF` | — |
| `fill-soundcloud` | `fill: #FF5500` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — `hover:`. Example: `hover:fill-fb`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Neutral icon with brand color on hover

Keep a row of social icons neutral at rest and show each brand color on hover:

```html
<a href="https://t.me/…" aria-label="Telegram">
  <svg class="svg-3 fill-on-surface-variant hover:fill-telegram transition" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

Use [brand background color](/en/utilities/background/background-color-brand/) classes for the background of a social button.

## Limitations

- Brand colors use fixed values across themes. `fill-tiktok` and `fill-qq` are black, and `fill-tumblr` is nearly black. On dark surfaces, give the icon a contrasting background or a neutral theme role so it remains visible.
- Give an icon-only link an accessible name using `aria-label` on the link.
- This family has no viewport prefixes.

## See also

- [Fill color](/en/utilities/svg/svg-fill-color/)
- [Brand background color](/en/utilities/background/background-color-brand/)
