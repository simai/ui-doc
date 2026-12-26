---
title: "Component strings"
description: "Use SF.pageLanguage and SF.pageText to find a node’s language and look up a component string in that language."
---

# Component strings

Labels, messages, and project components should use the same language as nearby framework components. `SF.pageLanguage(node)` returns the language in effect for a node. `SF.pageText` looks up a string in the component dictionary, taking into account overrides registered through `SF.language.register`.

## Usage

```js
const WORDS = {de: {empty: 'Noch keine Einträge'}, en: {empty: 'Nothing yet'}};

SF.pageLanguage(node);                         // 'de' (for a node inside a German-language region)
SF.pageText(WORDS, 'empty', node);             // 'Noch keine Einträge'
SF.pageText(WORDS, 'empty', node, 'shop-cart'); // with the words registered for shop-cart
```

| Function | Return value |
|:---|:---|
| `SF.pageLanguage(node)` | The node’s language without a region, such as `pt`. Checks the nearest `[lang]` below `<html>`, the language selected by `SF.language.use()`, and then `<html lang>`. Defaults to `en`. |
| `SF.pageText(dictionary, key, node, component)` | The string for `key` in the node’s language. Checks registered strings for `component` (defaults to the node’s tag), then `dictionary`. Repeats the lookup for the language without the region, then for English. |

## Availability

Available from Core as soon as `core.js` runs.

## Example

Two blocks with different `lang` attributes look up the same key in the same dictionary. The button uses `SF.language.register` to override the string for one language. The corresponding block displays the new text.

:::example {id="guide/functions/page-text" label="Component strings" preview=sandbox log_console=true}
:::

## Special cases

- If the lookup finds no translation, it returns the key itself.
- Language lookup crosses shadow DOM boundaries. A node inside a smart element inherits the language of the region containing the element.

## See also

- [Page language](/en/guide/functions/text/language/) covers selecting a language and registering strings.
- [Interface language](/en/guide/size-and-type/language/) describes string lookup order.
