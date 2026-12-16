---
title: "Create an element"
description: "Create a component element by name with SF.create or SF.createAsync and supply its attributes, event handlers, and child content."
---

# Create an element

Use `SF.create` when a script needs to build an element, such as a button in a table row or a field in a dialog. In one call, you can provide a short tag name, attributes, event handlers, and children. `SF.createAsync` also loads the component code and waits for the tag definition.

## Usage

```js
const button = SF.create('button', {
  text: 'Save',
  appearance: 'filled',
  disabled: true,
  onClick: () => save(),
});

const tag = await SF.createAsync('tag', {text: 'New'});
list.append(tag);
```

| Parameter | Behavior |
|:---|:---|
| `name` | A short framework name (`button` for `sf-button`) or a full package tag. An old name for a renamed tag creates an element with its current name. An empty name raises `SF.create(name, params): name is required`. |
| `params` keys | Each key supplies an attribute. `appearanceKind` becomes `appearance-kind`, and `className` becomes `class`. A value of `true` sets an empty attribute. Values of `false`, `null`, or `undefined` omit it. Arrays are joined with spaces. A `style` object becomes an inline style string. |
| `onName` with a function | Registers an event handler. For example, `onClick` listens for `click`, and `onSfTabsChange` listens for `sf-tabs-change`. |
| `attrs`, `attributes` | Supply the same attributes in a separate object. |
| `dataset` | Sets `data-*` attributes. For example, `{rowId: 7}` sets `data-row-id="7"`. |
| `children` | Nodes and strings to insert inside the element. Nested arrays are flattened. |
| `html`, `textContent` | String content, interpreted as markup for `html` or as plain text for `textContent`. |

`SF.create` returns the element immediately. `SF.createAsync` returns a promise that resolves to the element once its tag is defined. Your script inserts the element into the page.

## Availability

`SF.create` and `SF.createAsync` are available after `sf-loader-init`. Wait for Loader with [`await SF.ready`](/en/guide/functions/loading/ready/).

## Example

The button creates a quantity field through `SF.createAsync` and appends it to a row. The log shows the tag and whether it was defined at insertion time.

:::example {id="guide/functions/create" label="Create an element" preview=sandbox log_console=true}
:::

## Special cases

- `SF.create` creates the element without loading code. A new component’s tag remains undefined until Loader discovers it. Use `SF.createAsync` if you need a defined element immediately.
- Attributes hold strings. Assign an object or array of data to an element property after creation.
- `html` inserts markup as supplied. Sanitize content from an external source first with [`SF.sanitizeHtml`](/en/guide/functions/text/sanitize-html/).

## See also

- [Wait for an element](/en/guide/functions/loading/when-defined/) waits for a tag already in the markup.
- [On-demand loading](/en/guide/functions/loading/loader/) loads code without creating an element.
