---
title: "Typography"
description: "Choose a text role in markup to set font size, line height, family, and weight consistently across the interface."
---

# Typography

SIMAI Framework uses text roles. Choose the purpose of the text in markup, and the role supplies the font size, line height, and style. Changing a shared variable updates typography throughout the interface.

## Choose a text role

Choose a role according to the **purpose of the text**, such as a heading, paragraph, or label. The role supplies its font size, line height, family, and style across viewport sizes. To change a font or size wherever the role appears, update its variables.

There are four families of roles:

| Role | Purpose | Sizes or levels | Class | Scale steps |
|:---|:---|:---|:---|:---|
| Label | Control labels, annotations, and supporting text | small, medium, large | `.sf-label-small` through `.sf-label-large` | 1/4, 1/3, 1/2 ([fixed across viewport sizes](#how-labels-differ-from-body-text)) |
| Body | Paragraphs | small, medium, large | `.sf-body-small` through `.sf-body-large` | 1/2, 1, 2 |
| Heading | Document headings | 1–6 | `.sf-h-1` through `.sf-h-6` and `h1`–`h6` | 6, 5, 3, 2, 1, 1 ([Heading scale](#heading-scale)) |
| Display | Short, prominent text and numbers | 1–6 | `.sf-display-1` through `.sf-display-6` | 12, 11, 10, 9, 8, 7 |

Labels and body text use named sizes to distinguish them from heading levels. Heading levels run in descending order of prominence: `h1` is the largest and uses step `6`.

## Heading scale

A lower-level heading never exceeds the size of a higher-level one. The two top levels are large, then the steps get closer together. The font size of `h5` and `h6` matches body text, with a different weight to distinguish headings.

| Level | Step | Desktop font size / line height | Mobile font size / line height |
|:---|:---|---:|---:|
| `h1`, `.sf-h-1` | `6` | 36 / 40 | 24 / 28 |
| `h2`, `.sf-h-2` | `5` | 32 / 36 | 22 / 26 |
| `h3`, `.sf-h-3` | `3` | 24 / 28 | 18 / 24 |
| `h4`, `.sf-h-4` | `2` | 20 / 24 | 16 / 18 |
| `h5`, `.sf-h-5` | `1` | 16 / 18 | 14 / 16 |
| `h6`, `.sf-h-6` | `1` | 16 / 18 | 14 / 16 |

Heading line heights use the `title` family. On mobile, `h3` uses step 3 for font size and step 4 for line height (see [Line height](#line-height)). Margins above and below headings are independent of the step. They use `--sf-heading--space-top` and `--sf-heading--space-bottom`. See [Default text](/en/guide/size-and-type/default-text/).

:::example {id="guide/fundamentals/heading-ladder" label="Heading levels h1–h6"}
:::

Choose the HTML heading level according to document structure. Use a [heading size class](/en/utilities/typography/title-size/) to change its visual size.

This example uses three roles:

```html
<h2 class="sf-h-2">Section heading</h2>
<p class="sf-body-medium">Primary interface text.</p>
<span class="sf-label-small">Supporting label</span>
```

For finer control, use numeric classes from `.sf-text-1/4` through `.sf-text-12`, or the [`text-N` utilities](/en/guide/utilities/values/#ui-spacing-scale). Each sets both font size and line height for one step.

## Font size scale

The responsive text scale runs from `1/4` to `12`. On desktop it has three ranges:

| Range | Steps | Increment | Desktop values (px) |
|:---|:---|---:|:---|
| Small | `1/4`–`1/2` | 2 px | 10, 12, 14 |
| Regular | `1`–`6` | 4 px | 16, 20 … 36 |
| Large | `7`–`12` | 8 px | 40, 48 … 80 |

On mobile, the regular and large ranges use half the desktop increment. The difference is greatest at larger sizes: step `12` is 48 px on mobile and 80 px on desktop. The small steps on mobile are 10, 12, and 12 px.

See the [Vertical sizing reference](/en/guide/size-and-type/vertical-sizing/) for font size and line height at every step in both modes.

The smallest supported text step is `1/4`. The deprecated variables `--sf-text--size-1/5`, `1/6`, and `1/7` have no corresponding line height or text role. Avoid them in new code. See [Legacy variable names](/en/guide/connection/updating/#previous-variable-names) for the removal date.

No text role uses 13 px. It exists on the primitive scale as `b3`.

## Line height

Text uses two line height families:

- **Body text** uses `--sf-text--height-*`, approximately 1.5 times the font size.
- **Headings** use `--sf-title--height-*`, approximately 1.2 times the font size.

Round the result **down** to a multiple of 4 px, or to a multiple of 8 px from 80 px upward. Three heading line heights are exceptions: 18 px for `--sf-title--height-1` on desktop and `--sf-title--height-2` on phones, and 26 px for `--sf-title--height-5` on phones. At desktop step `6`, for example, the font size is 36 px. Body line height rounds from 36 × 1.5 = 54 to 52 px. Heading line height rounds from 36 × 1.2 = 43.2 to 40 px. The additional space helps readers follow a paragraph, while tighter lines keep a two-line heading together.

Headings and display text use the `title` family. Labels and body text use the `text` family. A numeric `text-N` class uses body line height by default. Add `.heading` to select heading line height while retaining the font size:

```html
<div class="text-6 heading">Large text on two lines</div>
```

[Line height utilities](/en/utilities/typography/line-height/) also provide unitless values: `line-none` (1), `line-tight` (1.25), `line-snug` (1.375), `line-normal` (1.5), `line-relaxed` (1.625), and `line-loose` (2).

## How labels differ from body text

Label and body font sizes overlap. Choose between them by behavior:

| Behavior | `body` | `label` |
|:---|:---|:---|
| Grows on wide screens | Yes | No |
| Includes a paragraph bottom margin | Yes | No |

Paragraph text grows with the reading area and carries spacing before the next paragraph. A label stays paired with its control. Label sizes are the same in both modes: `small` is 10/12 px, `medium` is 12/16 px, and `large` is 14/20 px (font size / line height). By comparison, `.sf-body-small` is 12/16 px on narrow screens and 14/20 px on wide screens.

- Use a body role for text that should grow with the viewport.

## Font families and weights

Set body, heading, and display fonts with `--sf-text--family`, `--sf-heading--family`, and `--sf-display--family`. All three default to **Inter Variable** with the same fallback stack:

```css
--sf-text--family: "Inter Variable", "Inter Fallback", system-ui, -apple-system,
  Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, "Segoe UI", sans-serif;
```

The framework includes the font files. The browser loads them directly from the distribution. Files are split by script using `unicode-range`, so only the subsets needed for the page's characters are downloaded.

Before Inter loads, the browser uses `Inter Fallback`, a local Arial face with adjusted metrics. It provides regular Arial for weights 100–549 and Arial Bold for 550–1000, preserving emphasis during fallback. Inter uses `font-display: optional`. On a cold visit the page can stay on its fallback without shifting when the font arrives late. On later visits it can use cached Inter immediately. Projects do not need to reserve height or preload the font.

Use these font weight tokens:

| Token | Weight | Token | Weight |
|:---|---:|:---|---:|
| `--sf-weight--thin` | 100 | `--sf-weight--semi-bold` | 600 |
| `--sf-weight--extra-light` | 200 | `--sf-weight--bold` | 700 |
| `--sf-weight--light` | 300 | `--sf-weight--extra-bold` | 800 |
| `--sf-weight--regular` | 400 | `--sf-weight--black` | 900 |
| `--sf-weight--medium` | 500 | | |

Utilities and base elements also have shorter names: `--sf-font-weight-light` (300), `--sf-font-weight-regular` (400), `--sf-font-weight-medium` (500), and `--sf-font-weight-bold` (700). Defaults are 400 for body text, 700 for headings, and 300 for display text. Framework components use 400 and 500 for labels, buttons, and fields, and 600 or 700 for selected elements. Large `sf-display-*` headings use 300. Supply weights 300, 400, 500, 600, and 700 or a variable weight axis. If a weight is missing, the browser synthesizes it from the closest available face, changing the appearance. System font stacks are available as `--sf-mono`, `--sf-sans`, and `--sf-serif`. Code uses `--sf-mono`.

The bundled Inter covers Latin and Latin extensions, Cyrillic, Greek, and Vietnamese. For Arabic, Hebrew, and Asian scripts outside that coverage, the browser selects a system fallback. Supply a project font if the page needs a specific face for those scripts.

Fields, buttons, lists, and other components, including smart components, all read `--sf-text--family`. Changing that variable also updates the controls.

To replace the project font, override the family and weight variables. Roles, responsive behavior, and spacing remain intact. This example loads a project font and applies it to all three families:

```css
@font-face {
  font-family: "Project Sans";
  src: url("/assets/fonts/project-sans.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Project Sans", system-ui, sans-serif;
    --sf-heading--family: "Project Sans", system-ui, sans-serif;
    --sf-display--family: "Project Sans", system-ui, sans-serif;
  }
}
```

The Inter `@font-face` declarations remain in `core.css`. The browser downloads a font file only when page text uses it. If no family selects Inter, the browser skips its files.

To keep Inter while adding a script it does not cover, put a font for that script immediately after Inter in the stack. The browser selects a font for each character. In this example Latin and Cyrillic still use Inter, while Arabic uses the second font:

```css
@font-face {
  font-family: "Project Arabic";
  src: url("/assets/fonts/project-arabic.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Inter Variable", "Project Arabic", "Inter Fallback", system-ui, sans-serif;
  }
}
```

See [Default text](/en/guide/size-and-type/default-text/) for the variables read by unclassed text and the default styles for paragraphs, lists, and headings.

## Line length

The reading-width scale uses approximate character counts: `--sf-measure-20`, `-28`, `-36`, `-44`, `-52`, `-64`, `-80`, and `-96`. One nominal character width (`--sf-measure--char`) is half the body font size. Each step is N such units. At a 16 px font size the widths are 160, 224, 288, 352, 416, 512, 640, and 768 px. They scale with the text in compact regions, on phones, and when the browser font size changes, keeping the approximate character count stable.

| Step | Use |
|:---|:---|
| `--sf-measure-20` | Narrowest menu or short value such as a date, number, or code |
| `--sf-measure-28` | Medium-length value such as a name or phone number |
| `--sf-measure-36` | Widest menu |
| `--sf-measure-44` | Dropdown list, panel, form, tooltip, help text, label, size `1/2` panel, or a long value such as a path, email, or address |
| `--sf-measure-52` | Wide pop-up form, confirmation dialog, notification area, or size `1` panel |
| `--sf-measure-64` | Size `2` panel or chat welcome message |
| `--sf-measure-80` | Form dialog or reading column |
| `--sf-measure-96` | Wide dialog or wide reading column |

Limit a reading column with `measure-narrow`, `measure`, or `measure-wide` (52, 80, or 96 characters). See [Line length](/en/utilities/typography/text-max-width/). Use [`w-measure-*` or `max-w-measure-*`](/en/utilities/sizes/width/) for any step. Field widths follow their values: `short` is 20 characters, `medium` is 28, and `long` is 44. See [Text field widths](/en/components/forms/inputs/#width).

## Links

Unclassed text links use `--sf-link`. Hover, active, and visited states use `--sf-link-hover`, `--sf-link-active`, and `--sf-link-visited`. See [Utility color roles](/en/guide/colour/colour-roles/#utility-color-roles). The underline is offset by `--sf-a3`. Links retain their [focus outline](/en/guide/size-and-type/focus/) for keyboard navigation.

## Variable names

Base text scale names use a double hyphen: `--sf-text--size-*`, `--sf-text--height-*`, and `--sf-title--height-*`. Use these forms in your code.

## See also

- [Utility color roles](/en/guide/colour/colour-roles/#utility-color-roles) — link and focus colors.
- [Text flow](/en/guide/size-and-type/spacing/#text-flow) — spacing in running text.
- [Interface scale](/en/guide/utilities/values/#ui-spacing-scale) — the `text-N` utilities.
- [Default text](/en/guide/size-and-type/default-text/) — Core styles for unclassed text.
- [Vertical sizing reference](/en/guide/size-and-type/vertical-sizing/) — font size and line height at every step.
