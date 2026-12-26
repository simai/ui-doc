---
title: "Structured text"
description: "Headings and paragraphs store their text as a small tree of text runs, line breaks, links, and inline components."
---

# Structured text

A heading or paragraph stores its content as a small tree with these entries:

- A text run, `{"type": "text", "value": "…"}`, with optional `marks`: `strong`, `em`, `code`, or `strike`.
- A line break within a paragraph, `{"type": "break"}`, with the same optional `marks`.
- A link, `{"type": "link", "href": "…", "children": [...]}`, whose children can contain only text runs and line breaks.
- An inline component, `{"type": "component", "name": "…", "props": {…}}`, as described below.

The following example defines a paragraph with a bold link:

```json
{"id": "lead", "type": "content.paragraph", "data": {"content": [
  {"type": "text", "value": "Open the "},
  {"type": "link", "href": "/catalog/",
   "children": [{"type": "text", "value": "catalog", "marks": ["strong"]}]}
]}}
```

The built-in renderer produces this HTML:

```html
<p data-sf-composition-id="lead">Open the <a href="/catalog/"><strong>catalog</strong></a></p>
```

- Marks produce `<strong>`, `<em>`, `<code>`, and `<s>` tags. A line break produces `<br>`. Marks nest in list order, with the first mark innermost. For example, `"marks": ["strong", "code"]` produces `<code><strong>…</strong></code>`.
- A link renders as `<a href="…">` with no classes or additional attributes.
- By default, headings and paragraphs use the page's text styles without adding classes. Only the `align` and `hidden` settings and the paragraph modifiers `lead` and `muted` add utilities. See [Built-in types](/en/guide/layouts/introduction/levels/#built-in-types).

The framework escapes text before rendering, so the editor does not need to accept arbitrary HTML.

Link URLs follow these rules:

- Allowed forms are `http`, `https`, `mailto`, `tel`, root-relative and relative paths (`/`, `./`, `../`), and fragment identifiers starting with `#`.
- Other forms produce `unsafe_url`.

Validation rejects executable and file schemes, network-path references such as `//host`, and URLs containing backslashes.

Use structured text for headings and paragraphs edited by an author, a CMS, or an AI tool. The renderer generates HTML from that source.

## Inline components

Starting with Core 1.10, text can contain inline components: `{"type": "component", "name": "…", "props": {…}}`. Choose one of the four supported names and supply only its declared props:

- `badge` accepts `text`, `icon`, `appearance`, `scheme`, `status`, `size`, and `compact`.
- `kbd` requires `text`.
- `icon` requires `icon` and also accepts `label`, `size`, and `filled`.
- `button` accepts `text`, `icon`, `appearance`, `scheme`, and `size`.

```json
{"type": "text", "value": "Select "},
{"type": "component", "name": "kbd", "props": {"text": "Enter"}}
```

Each component renders as its corresponding element (`<sf-badge>`, `<kbd>`, `<sf-icon>`, or `<sf-button>`). Prop values are escaped as text and cannot become markup or event handlers. Document validation rejects marks on components, components inside links, unsupported component names, undeclared props, and values of the wrong type.

During inline editing, a component occupies one cursor position. Arrow keys move past it, and Backspace or Delete removes it as a unit. Its contents are not editable in place. If the editor encounters an unknown entry, for example from a newer source, it preserves the entry unchanged through edits. Document validation reports it on save.

## Long-form content

Structured text provides text runs, links, and inline components. To author longer documents with lists, tables, and notes, assemble [content blocks](/en/guide/layouts/content-and-data/content-types/) in the [page editor](/en/sets/editor/editor/).
