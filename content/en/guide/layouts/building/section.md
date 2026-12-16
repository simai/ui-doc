---
title: "Section"
description: "Use layout.section to group related page content, such as an introduction, benefits, catalog results, or contact details."
---

# Section

Use `layout.section` for elements that share a topic or purpose, such as an introduction, benefits, catalog results, or contact details. The following section contains a heading and specifies presentation options:

```json
{
  "id": "intro",
  "type": "layout.section",
  "presentation": {"preset": "surface", "modifiers": ["contained"]},
  "slots": {"default": [
    {"id": "title", "type": "content.heading",
     "data": {"level": 1, "content": [{"type": "text", "value": "About us"}]}}
  ]}
}
```

The `presentation` field accepts only options declared in the type manifest. A section supports the `surface` and `contrast` presets and the `contained` and `spacious` modifiers. Validation rejects other values. The built-in renderer omits these presentation settings from its markup. See [Built-in types](/en/guide/layouts/introduction/levels/#built-in-types). A Document cannot supply arbitrary CSS classes.

By default, a section has top and bottom padding and keeps text away from the page edges. The renderer applies SIMAI Framework utilities based on the type defaults: `normal` width and `padding_y: 8`. The example above produces this markup:

```html
<section class="p-y-8" data-sf-composition-id="intro">
  <div class="container m-inline-auto" data-sf-composition-part="frame">
    <div class="gap-y-3" data-sf-composition-part="content">
      <h1 data-sf-composition-id="title">About us</h1>
    </div>
  </div>
</section>
```

- `frame` centers the page container and supplies its side margins.
- `content` holds the section's blocks. A `flex flex-col` column with `gap-y-3` spaces them evenly, 24 px apart on desktop and 16 px on phones. Set `gap` to customize the spacing per breakpoint. Setting `columns` turns the content into a grid and uses the grid's `gap` for spacing.
- A container inside the section receives `container-flush` to avoid a second set of side margins. On a phone, its text has the same available width as the section's text.

Document values override these defaults. For example, a section with `"props": {"width": "full", "padding_y": 4}` renders as `<section class="p-y-4" data-sf-composition-id="intro">` without the `frame` and `content` parts.

The section stores its child nodes in order. The project handles data loading and actions. In the [Product catalog](/en/guide/layouts/examples/catalog/) example, the heading, introduction, and columns share one section. Edit the JSON to see the result immediately.
