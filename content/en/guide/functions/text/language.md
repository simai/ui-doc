---
title: "Page language"
description: "Use SF.language to set the page language and add or override individual component strings in any language."
---

# Page language

Framework components use the page language. Call `SF.language` from a script to change it, as the [language selector](/en/smart/navigation/language/) does. You can also register strings for a new language or override one label while keeping the rest. Components on the page rerender automatically.

## Usage

```js
SF.language.use('en');                                     // page-wide language
SF.language.register('sf-pager', 'fr', {next: 'Suivant'});  // override one word
SF.language.registerAll('de', {'sf-pager': {next: 'Weiter'}});
const stop = SF.language.onChange(() => redraw());
```

| Member | Behavior |
|:---|:---|
| `current(node)` | Returns the locale, including its region, in effect for a node. Defaults to `<html>`. |
| `use(language)` | Selects the page language and writes it to `<html lang>`. Call `use(null)` to restore the language from the markup. Returns the selected language. |
| `register(component, language, words)` | Adds or replaces strings for one component in one language. New entries merge with existing ones. Pass `null` for `words` to remove the registered additions. |
| `registerAll(language, {component: words})` | Registers strings for several components at once. |
| `known(component)` | Lists languages with registered strings for the component. |
| `components()` | Lists components with registered strings. |
| `onChange(listener)` | Calls `listener` when the language or strings change. Returns a function that unsubscribes. |
| `forget()` | Clears registered strings and the language selection. |

## Availability

Available from Core as soon as `core.js` runs.

## Example

The buttons change the page language. The third button supplies a custom “Next” label for the pager. The pager rerenders, and the log shows the language after each change.

:::example {id="guide/functions/language" label="Page language" preview=sandbox log_console=true}
:::

## Special cases

- A region with its own `lang` keeps that language after `use()` changes the page language.
- A label set directly on an element, such as the pager’s `next-label`, stays in effect when the language changes or `register` supplies new strings.
- Calling `register` without a component or language throws a `TypeError`.

## See also

- [Interface language](/en/guide/size-and-type/language/) explains how components resolve languages and strings.
- [Language selector](/en/smart/navigation/language/) provides a ready-made site language switcher.
- [Component strings](/en/guide/functions/text/page-text/) retrieves text in a node’s language for project code.
