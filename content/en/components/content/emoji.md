---
title: "Emoji"
description: "Deprecated component, supported until 2027-01-01. Insert emoji in text as characters without a class."
profile: reference
---

# Emoji

:badge[sf-emoji]{variant=outline scheme=on-surface size=1/2} :badge[1.1.1]{variant=outline scheme=on-surface size=1/2}

`sf-emoji` is being retired from SIMAI Framework (C187 (8)). Its appearance stays the same until 2027-01-01, and its first use on a page is recorded in `SF.deprecations`. In new markup, insert an emoji character directly. Use [icons](/en/components/content/icons/) and words to communicate status and actions.

The following sections describe the legacy markup for pages that still use it.

## Example

:::example {id="components/emoji/overview" label="Inline emoji"}
:::

## Markup

The example above shows the minimal markup: `<span class="sf-emoji">` containing the character.

- Without a size class, the emoji uses size `1` like regular text.
- Give a meaningful emoji `role="img"` and `aria-label`. For a decorative emoji, use `aria-hidden="true"` (see Accessibility).

## Variants

### Size

Sizes `1/3`, `1/2`, `1`, `2`, and `3` match the text scale. Choose the size of the surrounding line. An oversized emoji increases the line height: a size 2 emoji in a size 1 line raises it from 24 px to 28 px, and a size 3 emoji raises it to 36 px. Place a large emoji outside the paragraph.

:::example {id="components/emoji/sizes" label="Emoji sizes"}
:::

## Accessibility

- Give a meaningful character `role="img"` and a descriptive `aria-label`. Otherwise a screen reader may announce its system name or skip it.
- Hide decorative characters with `aria-hidden="true"`.
- Add text whenever an emoji indicates a status, error, or action.

:::example {id="components/emoji/semantics" label="Meaningful and decorative emoji"}
:::

## JavaScript

The `sf-emoji` markup works without JavaScript. The component registers the `Emoji` class, which builds an element from these parameters: `emoji` for the character, `name` for a short code instead, `label` or `title` for the accessible name, `decorative` to hide the character from assistive technology, and `size`. Without `decorative`, the element gets `role="img"` and `aria-label`. The component emits no events.

`skin` sets the skin tone. Use `1`–`5` or `light`, `medium-light`, `medium`, `medium-dark`, or `dark`. Skin tone is part of the character. The class appends a modifier to emoji that support it, such as hands and people, and leaves other characters unchanged.

`SF.Loader` becomes available at the `sf-loader-init` event on `window`. `SF.Loader.ready('Emoji', callback)` provides the class once it is registered.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Emoji', (Emoji) => {
  const emoji = new Emoji({param: {emoji: '🎉', label: 'Celebration', size: '2'}});
  const wave = new Emoji({param: {emoji: '👋', label: 'Waving hand', skin: 'medium'}});
  document.querySelector('#release-note').prepend(emoji.render(), wave.render());
}));
```

## Classes

| Item | Classes |
|:---|:---|
| Sizes | `sf-emoji--size-1`, `sf-emoji--size-1/2`, `sf-emoji--size-1/3`, `sf-emoji--size-2`, `sf-emoji--size-3` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

The component reads these internal variables and its modifiers set them. The table shows how they affect its appearance. Their names and structure may change. Use shared tokens to style a project and a smart component’s template to customize its internal presentation (see [Component variables](/en/guide/components/what-is/#component-variables)). Defaults come from the base block rule (`.sf-emoji`). Only modifiers set variables with no base value.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-emoji--font-family` | `"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif` | `font-family` |
| `--sf-emoji--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-emoji--line-height` | `var(--sf-text-height-1)` | `height`, `block-size`, `width`, `inline-size`, `line-height` |

## See also

- [Icons](/en/components/content/icons/)
