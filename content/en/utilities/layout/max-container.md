---
title: "Maximum container width"
description: "Sets a custom width limit for nested containers on wide screens, overriding their breakpoint limits."
---

# Maximum container width

Apply `max-container-{1–8}` to an ancestor to change the width limit of nested [`container`](/en/utilities/layout/container/) elements. Use it when a page or section should be narrower or wider than the usual container on wide screens.

## Example

The dashed outline marks the `max-container-*` element. The fill marks the nested `container m-inline-auto`. Widen the viewport to `lg` or above to see the limit take effect. Below `lg`, the three containers have the same width.

:::example {id="utilities/layout/max-container" label="container inside max-container-1 and max-container-8"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `max-container-1` (`.max-container-1 .container`) | `width: 100%; from lg: max-width: var(--sf-container-1--size-max)` | — |
| `max-container-2` (`.max-container-2 .container`) | `width: 100%; from lg: max-width: var(--sf-container-2--size-max)` | — |
| `max-container-3` (`.max-container-3 .container`) | `width: 100%; from lg: max-width: var(--sf-container-3--size-max)` | — |
| `max-container-4` (`.max-container-4 .container`) | `width: 100%; from lg: max-width: var(--sf-container-4--size-max)` | — |
| `max-container-5` (`.max-container-5 .container`) | `width: 100%; from lg: max-width: var(--sf-container-5--size-max)` | — |
| `max-container-6` (`.max-container-6 .container`) | `width: 100%; from lg: max-width: var(--sf-container-6--size-max)` | — |
| `max-container-7` (`.max-container-7 .container`) | `width: 100%; from lg: max-width: var(--sf-container-7--size-max)` | — |
| `max-container-8` (`.max-container-8 .container`) | `width: 100%; from lg: max-width: var(--sf-container-8--size-max)` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — none.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-container-1--size-max` | `from lg: var(--sf-h5)` |
| `--sf-container-2--size-max` | `from lg: var(--sf-h6)` |
| `--sf-container-3--size-max` | `from lg: var(--sf-h8)` |
| `--sf-container-4--size-max` | `from lg: var(--sf-i0)` |
| `--sf-container-5--size-max` | `from lg: var(--sf-i1)` |
| `--sf-container-6--size-max` | `from lg: var(--sf-i2)` |
| `--sf-container-7--size-max` | `from lg: var(--sf-i3)` |
| `--sf-container-8--size-max` | `from lg: var(--sf-i4)` |

## Usage

### How the class works

`max-container-{N}` acts on every nested element with the `container` class. It leaves the element carrying the class unchanged:

- At every viewport width, it sets `width: 100%`.
- From `lg` upward, it sets `max-width: var(--sf-container-{N}--size-max)` in place of the container’s breakpoint limit.

The container keeps its padding. Below `lg`, it follows its usual breakpoint sizing.

```html
<body class="max-container-4">
  <header class="container m-inline-auto">…</header>
  <main class="container m-inline-auto">…</main>
</body>
```

### Choose a value

Higher numbers allow wider containers. A limit below the container’s breakpoint width narrows it. A higher limit lets it grow beyond that width. `max-container-1` matches the `lg` limit, `max-container-3` matches `xl`, and `max-container-4` matches `xxl`. The default limits are 60rem for `1`, 64rem for `2`, 72rem for `3`, 80rem for `4`, 88rem for `5`, 96rem for `6`, 104rem for `7`, and 112rem for `8`. To change these sizes across the project, set the `--sf-container-{N}--size-max` variables from the table above in your theme.

## Limitations

- The class targets elements with the plain `container` class. It has no effect on breakpoint-prefixed containers such as `md:container`.
- This class has no breakpoint or state variants. For example, there is no `md:max-container-4`.
- The `lg` breakpoint refers to the viewport width, regardless of the ancestor’s width.

## See also

- [Container](/en/utilities/layout/container/)
- [Maximum width](/en/utilities/sizes/max-width/)
