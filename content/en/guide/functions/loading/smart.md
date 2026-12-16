---
title: "Define a smart component"
description: "Use SF.smart, SF.SfBaseElement, SF.html, SF.render, and SF.nothing to build a project component on the shared smart component base."
---

# Define a smart component

A project can use the same base as framework components to read settings from attributes, use the page language, and render a template. `SF.smart` exposes the base class and helpers. The class and template functions are also available directly on `SF`.

## Usage

```js
await SF.loadSmartBase();
const {SfBaseElement, html} = SF.smart;

class ProjectGreeting extends SfBaseElement {
  static get props() { return {name: {type: String, default: 'guest'}}; }
  template() { return html`<p>Hello, ${this.getProp('name')}!</p>`; }
}
ProjectGreeting.define('project-greeting');
```

| Member | Purpose |
|:---|:---|
| `SF.smart.SfBaseElement`, `SF.SfBaseElement` | Smart element base class. A subclass declares settings in `static get props()`, renders with `template()`, and registers its tag with `define(tag)`. |
| `SF.smart.html`, `SF.html` | Lit template tag used to render smart elements. |
| `SF.smart.render`, `SF.render` | Renders a template into a node with `render(template, node)`. |
| `SF.smart.nothing`, `SF.nothing` | Represents an empty position in a template and renders no content. |
| `toBoolean`, `toNumber`, `normalizeEnum`, `parseJsonAttribute`, `toAttributeName` | Helpers for reading booleans, numbers, allowed values, and JSON, and converting a property name to an attribute name. |

## Availability

The first smart element on the page loads the base. A script can also [`await SF.loadSmartBase()`](/en/guide/functions/loading/smart-base/). On a page with neither, `SF.smart` is unavailable.

## Example

The `project-greeting` component reads a name from an attribute and renders a greeting. The button changes the attribute. The component rerenders and the log shows the new name.

:::example {id="guide/functions/smart" label="Define a smart component" preview=sandbox log_console=true}
:::

## Special cases

- Use your project’s own tag prefix. The `sf-` prefix is reserved for framework components.
- The project includes its own component script. To have Loader load the component by tag, register it as a [component package](/en/guide/connection/loader/#component-packages).

## See also

- [Component model](/en/guide/smart-components/model/) describes the parts of a smart component.
- [Project setup](/en/guide/connection/project-setup/) explains the boundary between the framework and project components.
