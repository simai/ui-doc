---
title: "Wait for an element"
description: "Use SF.whenDefined to wait until the smart elements on a page are defined and their properties and methods are available."
---

# Wait for an element

A smart element in the markup becomes usable once Loader has loaded its code and the tag has been defined. `SF.whenDefined` waits until the element’s properties and methods are available. It accepts short framework names and full package element names and can wait for several tags at once.

## Usage

```js
const [tag] = await SF.whenDefined('input-date');          // ['sf-input-date']
const tags = await SF.whenDefined(['button', 'dropdown']); // ['sf-button', 'sf-dropdown']
```

| Argument | Accepted values |
|:---|:---|
| Tags | A string, an array of strings, or multiple string arguments. A short name such as `input-date` resolves to `sf-input-date`. A full package element name such as `shop-catalog` is used as given if a package rule declares it. |

The promise resolves to an array of full tag names in argument order, even for a single tag. With no arguments, it resolves immediately to an empty array.

## Availability

Available alongside `SF.Loader` after `sf-loader-init`. Wait for Loader with [`await SF.ready`](/en/guide/functions/loading/ready/).

## Example

A metric card is already in the markup. Once Loader loads it, the promise resolves and the example reads the element’s value. The second button waits for a tag that is absent. After three seconds, the log shows that the promise is still pending.

:::example {id="guide/functions/when-defined" label="Wait for an element" preview=sandbox log_console=true}
:::

## Special cases

- `SF.whenDefined` does not initiate a load. If a tag is absent and nothing loads it, the promise remains pending indefinitely. Use [`SF.Loader.ensure()`](/en/guide/functions/loading/loader/) or [`SF.createAsync()`](/en/guide/functions/loading/create/) in that case.
- Definition can precede rendering. Before reading dimensions or content, also `await element.whenRendered()`. See [Wait for the element definition](/en/guide/smart-components/page/#wait-for-the-element-definition).
- For a package tag whose rules have not arrived yet, the function waits under both names, such as `shop-catalog` and `sf-shop-catalog`. The first definition resolves the wait.
- For a project tag with no package rule, use `customElements.whenDefined('project-greeting')`. Without a rule, `SF.whenDefined` interprets the name as a framework tag.

## See also

- [Loader events](/en/guide/connection/loader/#loader-events) explains when each API becomes available.
- [Using smart components on a page](/en/guide/smart-components/page/) covers element properties, methods, and events.
