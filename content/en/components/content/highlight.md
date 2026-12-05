---
title: "Syntax highlighting"
description: "Highlight syntax in code blocks and add a toolbar with a language label and copy button."
profile: reference
---

# Syntax highlighting

:badge[sf-highlight]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

Syntax highlighting colors tokens in `pre code` blocks and adds a surface with a toolbar showing the language and a copy button. Use it for code examples in documentation and developer interfaces. Use a plain `code` element for a short inline identifier.

## Example

:::example {id="components/highlight/overview" label="Highlighted code block"}
:::

## Markup

The example above shows the minimal markup: `<pre><code data-lang="html">` containing the code. The script builds the `sf-highlight sf-code-surface` wrapper, toolbar, and scrolling region automatically.

- Set the language with `data-lang` or a `language-*` class on `code`. Supported languages include `xml` (also `html`), `css`, `scss`, `javascript` (`js`), `typescript` (`ts`), `json`, `bash` (`sh`, `shell`), `php`, `python`, `sql`, `yaml` (`yml`), `markdown` (`md`), `blade`, `dotenv` (`env`), `1c`, and `plaintext` (`text`).
- The script trims spaces and blank lines from the beginning and end of the code.
- Escape code inside `code`, for example `&lt;` for `<`.
- Long lines scroll horizontally until the user enables wrapping in the toolbar. Code always runs left to right, including on right-to-left pages.

## Variants

### Toolbar

Set `data-chrome` on `code` or the wrapper to choose the toolbar. The default `auto` shows the language and copy button. Use `none` for code alone in short excerpts, or `static` to omit both the toolbar and scroll wrapper when the page provides its own. The Framework adds neither scrolling nor focus to a `static` block. To make long lines keyboard-accessible, give the block `tabindex="0"` and scrolling as shown in the example.

:::example {id="components/highlight/chrome" label="Code block with and without a toolbar"}
:::

### File name

Set `data-title` on `code`, `pre`, or the wrapper to replace the toolbar’s language label with a file name. Highlighting still follows `data-lang`. In a terminal block (`sf-highlight--terminal`), the file name replaces the terminal label and the icon remains visible.

:::example {id="components/highlight/title" label="File name in the toolbar"}
:::

### Wrap long lines

Next to the copy button, the toolbar provides a wrap button that switches between horizontal scrolling (default) and wrapping. The page needs no additional control.

Set `data-wrap="true"` on the block wrapper to enable wrapping initially. Use `data-wrap-control="none"` to hide the button where wrapping is unsuitable. The button exposes its state through `aria-pressed`. Override its label with `data-wrap-label`.

:::example {id="components/highlight/wrap" label="Wrap long lines"}
:::

### Line numbers

Set `data-lines` on `code` to display each line with its number in a separate column. Use `data-lines="false"` to disable numbering. Numbers start at one. Use `data-start` to specify the real starting line of an excerpt. Selecting or copying code excludes the line numbers.

:::example {id="components/highlight/line-numbers" label="Line numbers"}
:::

### Language

Supported languages use their own highlighting grammar. If the language is missing or unsupported, the block shows plain text and the toolbar shows the name from `data-lang`. The wrapper’s `data-highlight-state` attribute accepts `ready` and `unsupported`.

:::example {id="components/highlight/fallback" label="Supported and unsupported languages"}
:::

## Accessibility

- The copy button’s accessible name is “Copy code” in the page language. A visually hidden status region announces the result. Override the wording with `data-copy-label` and `data-copy-success` on `code` or the wrapper.
- The scroll region takes keyboard focus so users can read a long line using the arrow keys.
- Line numbers are hidden from assistive technology so screen readers announce only the code.
- Keep the code readable without highlighting. Color alone cannot convey meaning.
- In high-contrast mode the surface has a border in the system text color.

## JavaScript

The script highlights `pre code` blocks on page load and when new blocks are inserted. The `SF.Highlight` object exposes two functions.

- `SF.Highlight.highlight(code)` highlights one `code` element unless already highlighted. It returns a promise with `true`.
- `SF.Highlight.refresh(target, source)` highlights all blocks inside `target` again. If supplied, the `source` string replaces the code text. Returns a promise with the list of blocks.

```js
const block = document.querySelector('#snippet');
await SF.Highlight.refresh(block, 'const total = price * count;');
```

The component emits no events. It exposes its highlighting engine as `window.hljs` and registers it under `hljs`. `SF.Loader.ready('hljs', callback)` invokes the function once registration completes. `SF.Loader` is available at the `sf-loader-init` event on `window`.

## Classes

**`sf-highlight`**

| Item | Classes |
|:---|:---|
| Block | `sf-highlight` |
| Parts | `sf-highlight__head`, `sf-highlight__language`, `sf-highlight__language-text`, `sf-highlight__status`, `sf-highlight__wrap`, `sf-highlight__wrap-toggle` |
| Modifiers | `sf-highlight--terminal`, `sf-highlight--wrap` |

**`sf-code-surface`**

| Item | Classes |
|:---|:---|
| Block | `sf-code-surface` |
| Parts | `sf-code-surface__scroll` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These variables are the component’s public styling interface. Renames and removals require advance notice in the change log, just like attribute changes. The Framework leaves them unset, so you can define them on the component (`.sf-code-surface`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence to keep those states visible.

| Variable | Description | Default |
|:---|:---|:---|
| `--sf-highlight-radius` | Code block corner radius. A host, such as a chat message containing code, can set this to match its own radius. | `var(--sf-radius--surface)` |
| `--sf-highlight-background-color` | Background fill behind the toolbar and code. | `var(--sf-surface-container)` |
| `--sf-highlight-color` | Default text color for code with no token-specific color. | `var(--sf-on-surface)` |
| `--sf-highlight-border-color` | Color of the block border and the line beneath its toolbar. | `var(--sf-outline-variant)` |
| `--sf-highlight-border-width` | Width of the block border and the line beneath its toolbar. | `var(--sf-px)` |

```css
.sf-code-surface {
  --sf-highlight-radius: 0;
}
```

## See also

- [Copy to clipboard](/en/components/actions/clipboard/)
- [Document](/en/components/content/doc/)
- Recipes: [Copy to clipboard](/en/recipes/notify/copy/)
