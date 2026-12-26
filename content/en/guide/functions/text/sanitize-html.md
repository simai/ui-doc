---
title: "External HTML"
description: "Use SF.sanitizeHtml and SF.safeHref to insert external HTML while removing scripts, event handlers, and unsafe links."
---

# External HTML

Before inserting HTML from an external source, such as a server response, user message, or AI assistant, pass it through `SF.sanitizeHtml`. The function keeps paragraphs, lists, emphasis, code, tables, and safe links. It removes scripts, event handlers, styles, and content that could load or execute external code. Use `SF.safeHref` to check a link destination.

## Usage

```js
element.replaceChildren(SF.sanitizeHtml(html));                // DocumentFragment
SF.sanitizeHtml(html, {elements: ['p', 'br', 'a']});            // an even narrower list
SF.sanitizeHtml(html, {codeLanguage: true});                    // keep language-* on <code>
SF.safeHref('https://example.com/a');                           // URL or null
```

| Parameter | Purpose |
|:---|:---|
| `html` | HTML string. An empty string or a non-string value produces an empty fragment. |
| `elements` | A narrower list of allowed elements. It cannot enable elements the sanitizer disallows. |
| `codeLanguage` | When `true`, keeps one `language-*` class on `<code>` for syntax highlighting. Off by default. |
| `document` | Document in which to create the fragment. Defaults to the page document. |

`SF.sanitizeHtml` returns a `DocumentFragment` that you can insert with `append` or `replaceChildren`. `SF.safeHref(url)` returns the URL for `http:`, `https:`, `mailto:`, or a site-root-relative path such as `/docs/a`. Otherwise, it returns `null`.

## What the sanitizer keeps

- **Allowed elements:** `p br strong em code pre ul ol li blockquote a table thead tbody tr th td h2 h3 h4 del`.
- **Removed with their contents:** `script`, `style`, `iframe`, `svg`, `img`, `video`, `form`, `input`, `button`, and other elements whose contents are not reader-facing text.
- **Unwrapped elements:** Other elements, including `div`, `span`, `h1`, and `b`, are replaced by their text and children.
- **Attributes:** The sanitizer keeps an approved `href` on links and `colspan`, `rowspan`, and `scope` on table cells. Other input attributes are stripped, apart from the optional code language class described above. Retained links open in a new tab with `rel="noopener noreferrer nofollow"`.

## Availability

Available from Core as soon as `core.js` runs.

## Example

The input contains HTML with a script, an event handler, an image, and a `javascript:` link. Click the button to sanitize the markup and insert the result below. The log shows the output.

:::example {id="guide/functions/sanitize-html" label="Sanitize external HTML" preview=sandbox log_console=true}
:::

## Special cases

- Parsing takes place inside a `<template>`. Scripts, resource loads, and event handlers stay inactive during sanitization.
- A link rejected by `SF.safeHref` becomes plain text. Paths such as `//host` and `/\host` can point outside the site and are rejected.
- Use sanitization for externally supplied content. The site’s own trusted markup can be inserted directly.

## See also

- [Include a page fragment](/en/smart/content/include/) loads the site’s own markup by URL.
- [Create an element](/en/guide/functions/loading/create/) sets element content from a script.
