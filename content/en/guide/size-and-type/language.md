---
title: "Interface language"
description: "Control the language of component messages, default labels, and accessible names through page markup and the language API."
---

# Interface language

Framework components supply accessible names for buttons, default labels, keyboard hints, and messages. This page explains how components choose the language for those strings.

## Rule

Components use the **page language** when they have a translation and **English** as the fallback. This rule applies to strings the components supply themselves.

All components determine the language in the same order:

> Nearest `lang` below `<html>` → language selected with `SF.language.use()` → document `lang` → English.

The search for a nearby `lang` crosses shadow DOM boundaries to the elements containing the component. A region with its own `lang` uses that language. Elsewhere, an explicit language selection takes precedence over the document language. If neither is available, the component uses English. The shared rule keeps components on the same page consistent.

```html
<html lang="ru">
  …
  <sf-tag closable text="Q3.pdf"></sf-tag>
  <!-- the remove button uses the Russian translation of “Remove” -->
</html>
```

The default `kind` for `sf-tag` is `checkbox`. The `closable` attribute adds a remove button.

Set the language of just one region with its own attribute:

```html
<section lang="en">
  <sf-input-country></sf-input-country>
  <!-- the field and country names are in English -->
</section>
```

## Message lookup order

For each message, the component uses the first match:

1. A component attribute. An explicitly supplied label appears exactly as written, in any language.
2. A project message registered for the selected language (see [Register a language and select it explicitly](#register-a-language-and-select-it-explicitly)).
3. A message from the framework pack for that language, or the component's built-in message for English. See [Language file standard](/en/guide/size-and-type/language-file/).
4. Repeat steps 2 and 3 for the base language of a regional locale, such as `pt` for `pt-BR`.
5. Repeat steps 2 and 3 for English.
6. Display the key itself so that missing messages are visible.

A message missing from the project's translations therefore falls back to English.

## Register a language and select it explicitly

Add missing translations in project code:

```js
SF.language.registerAll('de', {
  'sf-pagination': { 'show-more-text': 'Mehr anzeigen' },
});
SF.language.use('de');   // explicitly select the language for the whole page
SF.language.use(null);   // clear the explicit choice and follow the lang attribute again
```

- `SF.language.register(component, code, words)` adds messages for one component. `registerAll(code, byComponent)` adds them for several. New entries merge with existing ones. Pass `null` for `words` to remove that component's registered entries for the language. Use the keys from the component language file, such as `show-more-text` or `pages-label`. See [Components and keys](/en/guide/size-and-type/language-file/#components-and-keys).
- `SF.language.use(code)` switches languages without a page reload. Smart components render again, and Core updates `lang` on `<html>` so browsers, assistive technology, and `:lang()` styles see the same language. The original markup determines the first render. The selected code, including its region, also controls formatting. For example, the `sf-input-date` calendar uses `Intl` for month and weekday names. Regional codes can affect digits: depending on the browser's locale data, `ar` can produce Latin digits for the year while `ar-EG` produces Arabic-Indic digits. For a bare language code, `Intl` resolves the regional defaults, for example `en-US` for `en`. A component's own `locale` attribute takes precedence.
- `SF.language.use(null)` clears the explicit selection, restores the original document `lang`, and renders components using the nearest applicable `lang`.
- `SF.language.current(node)` returns the active language including the region, for example `ru-ru`. Omit the argument for the document language. `known(component)` lists languages with project registrations for a component. `components()` lists components with registered messages. `onChange(listener)` subscribes to language and message changes and returns an unsubscribe function.
- `SF.language.forget()` removes all registered messages and clears the explicit language selection.

Project elements can use the same resolution rules. `SF.pageLanguage(node)` returns the node's language without its region. `SF.pageText(dictionary, key, node, component?)` looks up a message in a dictionary such as `{ en: { key: '…' }, ru: { key: '…' } }`. Missing entries fall back to the base language, then English, then the key itself. For messages registered with `SF.language`, `pageText` identifies the component by the node's tag name. Pass the optional fourth argument, `component`, to specify the name explicitly.

A page language switcher calls `SF.language.use()` to select the language and update the document's `lang`. Set `dir` separately for writing direction:

```js
function switchLanguage(code, direction = 'ltr') {
  SF.language.use(code);                      // strings, formats, and document lang
  document.documentElement.dir = direction;   // writing direction
}

switchLanguage('ar', 'rtl');
```

The framework does not persist the language selection in a cookie or browser storage as it does for the theme (`sf-theme`). To retain the choice, save it in your project and restore it before `core.js` runs. An inline script can set `lang` and `dir` on `<html>` so the first render already uses the saved language.

```html
<script>
  try {
    const saved = JSON.parse(localStorage.getItem('project-language') || 'null');
    if (saved) {
      document.documentElement.lang = saved.code;
      document.documentElement.dir = saved.dir;
    }
  } catch {}
</script>
```

Save the switcher's selection in the same format with `localStorage.setItem('project-language', JSON.stringify({code, dir: direction}))`. After restoration, call `SF.language.use()` if a region-specific selection is needed for the calendar or number formatting. The API is available as soon as `core.js` finishes executing.

An explicit attribute wins in the [message lookup order](#message-lookup-order). Update author-supplied `aria-label` values and other label attributes yourself when switching languages.

### Language switcher example

The [language picker](/en/smart/navigation/language/) (`sf-language`) provides a button showing the current language code and a menu with native language names, a URL for each language, an indicator for untranslated pages, and a saved selection. It calls `SF.language.use()` and sets `dir` for right-to-left languages. The example below builds a switcher manually to illustrate those steps.

Switch among the three languages. For Arabic, the example registers messages for pagination and tags and sets `dir="rtl"`. Untranslated messages remain in English. The last line shows the active language and the accessible name of the tag's remove button.

:::example {id="guide/language-switch" label="Switch interface language"}
:::

Observe the following behavior:

- **Core supplies `SF.language`, `SF.pageLanguage`, and `SF.pageText`.** All three work immediately after `core.js` executes, including on a page without smart elements. See [Loader events](/en/guide/connection/loader/#loader-events). Registering messages after the first render also updates the components.
- **All smart elements respond to language changes.** This includes project components extending `SF.smart.SfBaseElement`. The base class subscribes them to `SF.language.onChange`.
- **Components observe `lang`.** Calling `use()` sets the attribute on `<html>`. Updating `lang` on the document or a region rerenders its components without a page reload. A region's own `lang` takes precedence over an explicit page selection. Both `SF.pageLanguage()` and `SF.pageText()` honor the selection.
- **Set writing direction separately** using `dir`. See [Inline start and inline end](/en/guide/size-and-type/directions/#inline-start-and-inline-end).
- **Look up the dictionary key separately from the attribute name.** The `sf-tag` remove button uses the `close-label` attribute, but its dictionary key is `remove`. An unrecognized key has no effect, and the component follows the [normal lookup order](#message-lookup-order).

**Component dictionary keys.** Register messages under the tag name. The [class-based modal](/en/components/overlays-media/modal/) shares the `sf-modal` dictionary with `<sf-modal>`, so one registration translates both.

| Component | Key | Built-in message (`en`) | Russian pack message (English meaning) |
|:---|:---|:---|:---|
| `sf-alert` | `close-label` | Close alert | Close message |
| `sf-breadcrumbs` | `aria-label` | Breadcrumb | Breadcrumb |
| `sf-breadcrumbs` | `expand-label` | Show hidden breadcrumbs | Show hidden breadcrumbs |
| `sf-drawer` | `close-label` | Close drawer | Close panel |
| `sf-drawer` | `handle-label` | Resize the panel | Resize panel |
| `sf-drawer` | `back-label` | Back | Back |
| `sf-file-preview` | `aria-label` | File | File |
| `sf-file-preview` | `error-text` | Not uploaded | Upload failed |
| `sf-file-preview` | `retry-text` | Retry | Retry |
| `sf-file-preview` | `delete-text` | Delete | Delete |
| `sf-file-preview` | `viewer-previous` | Previous file | Previous file |
| `sf-file-preview` | `viewer-next` | Next file | Next file |
| `sf-modal` | `close` | Close | Close |
| `sf-modal` | `loading` | Loading… | Loading… |
| `sf-modal` | `minimize` | Minimize | Minimize |
| `sf-modal` | `title` | Dialog | Dialog |
| `sf-pagination` | `aria-label` | Result pages | Result pages |
| `sf-pagination` | `next-label` | Next page | Next page |
| `sf-pagination` | `pages-label` | Pages: | Pages: |
| `sf-pagination` | `previous-label` | Previous page | Previous page |
| `sf-pagination` | `show-more-text` | Show more | Show more |
| `sf-pagination` | `total-label` | Total: | Total: |
| `sf-spinner` | `label` | Loading… | Loading… |
| `sf-tag` | `remove` | Remove | Delete |
| `sf-toast` | `close-label` | Close message | Close message |

The table shows selected messages. For the complete set of keys, see the `runtime` section in the component's English `lang/en.json`. See [Components and keys](/en/guide/size-and-type/language-file/#components-and-keys).

The following example adds Arabic messages to tags and pagination:

```js
SF.language.registerAll('ar', {
  'sf-tag': { remove: 'إزالة' },
  'sf-pagination': { 'previous-label': 'الصفحة السابقة', 'next-label': 'الصفحة التالية' },
});
```

## Project responsibilities

The framework translates messages supplied by its components. Your project handles:

- Data, including record names, section titles, and option labels.
- Number and date formats for values supplied by the application. Components that display their own values handle their own formatting. For example, `sf-input-date` uses Latin digits and its `format` mask (such as `DD.MM.YYYY`) for the date, and obtains localized month and weekday names from `Intl`.
- Plural forms in project-specific messages.

## Rules for new components

- Read messages through `pageText`. Provide an English message under the dictionary's `en` entry.
- Give explicit label attributes precedence. For example, use `this.getAttribute('close-label') || SF.pageText(TEXT, 'remove', this)`. If the property defaults to `'Remove'`, the component cannot distinguish a missing attribute from an explicitly supplied English label and may show English in another locale. Use an empty string as the property default.
- Follow the page's language selection. If the page does not specify a language, use English without consulting the browser language preference.
- Format dates and numbers using the same language resolution rules, including the region and any explicit `SF.language.use()` selection.

## See also

- [Text direction](/en/guide/size-and-type/directions/) — direction-aware layout.
- [Language file standard](/en/guide/size-and-type/language-file/) — the format for a custom language pack.
- [Smart components](/en/smart/) — language behavior for individual components.
