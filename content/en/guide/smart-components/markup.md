---
title: "Markup and templates"
description: "Use the default template as component markup, express state in HTML, and hydrate server-rendered markup in the browser."
---

# Markup and templates

The smart component standard specifies HTML templates that use SIMAI Framework classes and compile at build time. Components in the current distribution render their markup in JavaScript (`js/templates/`) and ship a snapshot of their initial appearance. See [First paint and lazy loading](/en/guide/smart-components/first-paint/). This page describes the template syntax, how markup expresses visible state, and how servers render the initial HTML.

## The default template defines the markup

The `default` template defines a component’s markup using SIMAI Framework CSS classes. These classes provide a shared visual vocabulary, so a new smart component can use them directly without first creating a class-based component of its own.

## Template syntax

| Syntax | Behavior |
|:---|:---|
| `{{name}}` | Inserts text or part of an attribute value. |
| `:attr="name"` | Sets an attribute from a value. A value of `false`, `null`, or an empty string removes the attribute. For `checked`, `value`, and `disabled`, it also sets the property. |
| `@event="action"` | Runs an action from `behaviour.js`. |
| `if="name"` | Includes the element only while the value is truthy. |
| `each="item in name" key="item.id"` | Repeats an element for each record. A `key` is required. |
| `<x-include name="…">` | Includes a template fragment supplied by a shared trait. |

- A template name refers to a setting, a value, or a computed value from `behaviour.js`. Templates support `!name` and `a || b`. Put more complex logic in a computed value.
- An `each` block can contain another `each` over a different list, such as `each="column in columns"`.
- Inside a repeated element, `{{row.x}}`, `:attr="row.x"`, and `@event="action(row)"` can access the record. Use `{{row.@current}}` to read its per-record state.
- A text field receives updates to `:value` only while it is unfocused. This keeps the caret in place as the user types.
- Existing components can use Lit templates in JavaScript during the transition.

**Templates compile to Lit.** The standard defines the authoring syntax independently of the rendering engine. The build converts each template into a Lit template. Lit handles updates, keyed repetition, events, and writes to attributes and properties. A future build could target another engine without changes to manifests or templates. The standard has no rendering engine of its own.

The following example illustrates the template syntax. The snapshot later on this page shows the markup shipped with `sf-switch`.

```html
<label class="sf-switch flex items-cross-center gap-1/2">
  <input type="checkbox" class="sf-switch-input" role="switch"
         :name="name" :value="value" :checked="checked" :disabled="disabled">
  <span class="sf-switch-track"></span>
  <span class="sf-switch-label" if="label">{{label}}</span>
</label>

<ul class="sf-list">
  <li each="row in items" key="row.id" :aria-current="row.@current">
    <button type="button" @click="open(row)">{{row.title}}</button>
  </li>
</ul>
```

## State is visible in markup

The markup itself determines how a state looks. Styles can match `:checked`, `[disabled]`, `[aria-*]`, or attributes and classes written by the template. The correct appearance must be available before a script runs.

- Declare **visible states** outside the component’s public values as host attributes. Examples include reaching a range limit, displaying an inherited value, and dragging an item over an element:

  ```json
  "host-states": {"data-at-min": "boolean", "data-at-max": "boolean", "data-inherited": "boolean"}
  ```

  These states do not emit `change`.
- If a component changes appearance based on such a state, reflect it on the host and declare it in `host-states`. Validation rejects a state class added by a script.
- Style the focus ring with `:focus-visible`.

## Static markup

**What the build produces.** The build opens every example of every component in a browser and saves the rendered HTML as a snapshot. Commit the snapshot alongside the sources and ship it with the component. See [Build-time snapshots](/en/guide/smart-components/first-paint/#build-time-snapshots).

| File | Contents |
|:---|:---|
| `static/<template>/<example>.html` | Rendered markup for the example |
| `static/<template>/<example>.skeleton.html` | Skeleton for an example whose component receives its data later |
| `static/sheets.json` | Stylesheets required by the markup (Core, component, icons, utility families) and whether `<html>` needs a theme class |

For example, the switch requires ten stylesheets in addition to `core.css`, plus `theme-light` or `theme-dark` on `<html>`.

**Where the HTML comes from.** Static markup provides the component’s first render. Larena and Bitrix servers, static Docara pages, and class-based component documentation can emit the snapshot or render the template themselves using settings marked as safe for server rendering.

**Which templates support static rendering?** Every name in the template must refer to one of the following:

- A setting.
- A value with a default.
- A computed value declared as a pure function of settings, for example `"computed": {"state-classes": {"from": ["checked", "disabled"]}}`. Express the computation once in template syntax, or implement it in both JavaScript and server code.

Supply lists and objects as a JSON data block on the host using `<script type="application/json" data-sf-settings>`. The element reads it before its first render. For information available only in the browser, such as dimensions, focus, or port data, use `skeleton.html` as the static fallback. Its outer dimensions must match those of the loaded component. See [First paint and lazy loading](/en/guide/smart-components/first-paint/).

## Hydration in the browser

When a live element takes over static markup, it:

1. **Adopts or replaces** the static children marked with `data-sf-static` on its first render, within a single frame. Only one copy appears.
2. **Produces the same DOM** for the same settings.
3. **Reads its initial values from the host attributes.** Differences in the static children cannot reverse the component’s state.
4. **Submits the same form value** as the static markup.

The shared smart element base implements hydration. A part rendered inside a server-rendered parent claims its own markup, avoiding a second copy. Core keeps the page visible when it contains static markup or skeletons. Only undefined elements lacking both may be hidden.

Here is the snapshot for the shipped `sf-switch` (`reference` example, `static/default/reference.html`). The server emits this file directly:

```html
<sf-switch style="display: contents;">
  <label class="sf-switch sf-switch--size-1 flex" data-sf-switch-bound="1" data-sf-static>
    <span class="sf-switch-toggler transition flex items-cross-center content-main-start">
      <input type="checkbox" role="switch" value="on">
      <span class="sf-switch-inner transition" aria-hidden="true"></span>
    </span>
  </label>
</sf-switch>
```

Static rendering relies on state being visible in markup. If styling depended on a script, a switch that was on could initially appear off.

## Email rendering

SIMAI Framework stylesheets use `@layer`, `var()`, `:has()`, and `light-dark()`. Email clients strip these features as well as forms. To present a display component in an email, a separate build step produces a dedicated template with inline styles.

## See also

- [Appearance](/en/guide/smart-components/look/) explains when to use a different template or change a setting.
- [Entries: Rows and nodes](/en/guide/smart-components/entries/) describes per-record state such as `row.@current`.
- [Checks](/en/guide/smart-components/quality/) covers static markup and hydration checks.
