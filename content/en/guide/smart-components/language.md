---
title: "Language"
description: "Use component language files for interface labels, runtime strings, rule message codes, and fixed lists. Learn how the Framework selects a language, responds to changes, handles missing translations, and chooses plural forms."
---

# Language

A component ships its user-facing text in `lang/<language>.json` files. Its manifest contains technical names. This page covers language files, messages selected by code, labels for fixed lists, language selection, fallback behavior, and plural forms.

## Language file

```json
{
  "title": "Record list",
  "settings": {"collection": "Section"},
  "values": {"selected": "Selected", "total": "Records"},
  "events": {"open": {"label": "Record opened", "carries": {"id": "record ID"}}},
  "actions": {"refresh": {"label": "Refresh"}, "delete": {"label": "Delete record", "with": {"ids": "record IDs"}}},
  "keys": {"chosen": "Selected record"},
  "roles": {
    "search": {"title": "Search", "settings": {"label": "Find a record"}},
    "confirm": {"title": "Confirmation", "words": {
      "delete": {"one": "Delete {n} record?", "other": "Delete {n} records?"}}},
    "toast": {"words": {"delete-failed": "Could not delete"}}
  },
  "rules": {"r-open": "Open record"},
  "runtime": {
    "decrement": "Decrease value",
    "inherited": "inherited",
    "close": "Close",
    "total": {"one": "{n} record", "other": "{n} records"}
  }
}
```

| Section | What it labels |
|:---|:---|
| `title` | The component itself |
| `settings`, `values`, `events`, `actions` | Interface members displayed in Studio, the documentation, and the log |
| `keys` | Assembly keys owned by `logic` |
| `roles` | Role titles, fixed setting labels in `roles.<role>.settings.<setting>`, rule messages in `roles.<role>.words.<code>`, and fixed list labels in `roles.<role>.items.<value>` and `roles.<role>.columns.<key>` |
| `rules` | Each rule, by its `id` |
| `runtime` | Text the component displays on the page |

- Label event payload fields and action parameters with terms from the shared glossary. Studio matches a parameter to a payload field with the same term and marks it as matched.
- Validation reports missing labels.
- Names entered in Studio go into the assembly’s language file. Role titles and fixed setting labels go under `roles`. Rule names go under `rules`.
- For a component-specific verb (`"own-verb": true`), store its label in `events.<name>.label` in the language file.

## Component runtime strings

Store strings such as “Decrease value,” “Inherited,” and “Close” under `runtime`.

- The build registers the strings with `SF.language`.
- A setting can use a runtime string as its default, for example `"default-from": "runtime.decrement"`.
- A setting can follow the page language with `"from-page": "lang"`. Use locale-specific formatting to display numbers. Submitted form values always use a locale-independent format.

## Messages selected by rule codes

A rule passes a code and a count to a part. The assembly’s language file supplies the message for that code. See [Rules](/en/guide/smart-components/rules/#rules-pass-codes).

- A role’s `words.<code>` entry can contain a single string or plural forms with `{n}` as the number placeholder. The categories come from `Intl.PluralRules`: `zero`, `one`, `two`, `few`, `many`, and `other`. Include `other`. Every form except `zero` must contain `{n}`.
- When a part receives `code` and `count`, it looks up `roles.<role>.words.<code>` in its assembly’s language file and selects the plural form for the count in the element’s language.
- Use a technical identifier in kebab-case for the code. For an unknown code, the part falls back to the host’s `message`, then to its own text, and logs a warning.
- Check 12 requires a translation in every shipped language file for each code supplied as a constant in a rule, such as `{"value": "delete-failed"}`. The host owns codes read from its response, such as `{"from": "reason"}` on a `failed` event or `{"outcome": "reason"}` in a fallback branch. Supply messages for the reasons the assembly expects.

In the admin screen test environment, rules passed three codes with plural forms to the confirmation dialog, five codes to an on-page notification, and one to a toast.

## Labels for fixed lists

A role can supply a fixed list of options, tabs, button group items, or table columns. Keep the values that rules compare and the host stores in the manifest. Put their display labels in the language file.

```json
"roles": {
  "status": {"part": "sf-dropdown", "settings": {"options": [{"value": "open"}, {"value": "won"}, {"value": "lost"}]}, "bind": {"values.value": "status"}},
  "table":  {"part": "sf-view-table", "settings": {"columns": [{"key": "title"}, {"key": "amount"}]}, "bind": {"settings.items": "deals"}}
}
```

```json
"roles": {
  "status": {"title": "Status", "items": {"open": "Open", "won": "Won", "lost": "Lost"}},
  "table":  {"title": "Deals", "columns": {"title": "Deal", "amount": "Amount"}}
}
```

- In the manifest, a list entry contains its identifying value and technical fields. Entries in `items` and `options` use `value`, or `id` if the part’s entries have no `value`, as with `sf-tabs`. Columns use `key`. Check 12 rejects fixed entries containing display text in `label`, `text`, `title`, `hint`, `placeholder`, or `description`. It also rejects plain text strings used as entries.
- Store labels in `roles.<role>.items.<value>` and `roles.<role>.columns.<key>`. Every label must refer to a fixed entry in that role, and each entry must have a label in every shipped language file.
- The part receives the list with labels in the element’s language. Its entry format determines whether the label appears in `label` or `text`.
- A list bound to a data key comes from the host, along with its labels. Those labels are outside the component language file.

## Language precedence

The project decision of October 26, 2026 gives **the language of a page region precedence over the page-wide language**. The lookup order is:

1. Text supplied directly to the element through an attribute or setting.
2. The nearest `[lang]` below `<html>`.
3. The language selected with `SF.language.use(<language>)`, which also sets `<html lang>`.
4. `<html lang>`.
5. `en`.

Regional variants resolve to the base language, for example `ru-RU` to `ru`.

```html
<html lang="ru">
  <body>
    <sf-input-quantity name="count"></sf-input-quantity>       <!-- uses Russian -->
    <section lang="en">
      <sf-input-quantity name="count-en"></sf-input-quantity>  <!-- uses English,
                                                      even after SF.language.use('ru') -->
    </section>
  </body>
</html>
```

## Changing the language at runtime

SIMAI Framework uses one observer to watch `lang` attributes throughout the document. When an attribute changes, the Framework rerenders the elements beneath it. Components follow `[lang]` changes without a page reload or a call to `SF.language.use`.

## Missing translations

When a translation is missing at runtime, the component tries English, then its source language, and finally displays the key. The last two fallbacks log a warning. A key does not count as user-facing text.

## Plural forms

A `runtime` entry that accepts a count is an object of plural forms. `Intl.PluralRules` selects the category for the element’s language. For the English language file shown above, the resulting strings are:

| Count | Category | Display text |
|:---|:---|:---|
| 1 | `one` | 1 record |
| 3 | `other` | 3 records |
| 25 | `other` | 25 records |
| 1.5 | `other` | 1.5 records |

## Shipping strings with a component

- The build ships each component’s `lang/<language>.json` files and uses them to register strings for the set. Every string belongs to a component.
- The build generates static markup for each shipped language at `static/<template>/<example>.<language>.html`.
- At build time, each language file is checked for labels for the entire interface and every key owned by `logic`, all `runtime` strings from the source language, a message for every constant code in a rule, and a label for every fixed list entry.

## See also

- [Accessibility](/en/guide/smart-components/accessibility/) covers the strings announced by screen readers.
- [Windows and panels](/en/guide/smart-components/layers/) explains language handling for a layer rendered through a portal.
- [Names and shared vocabulary](/en/guide/smart-components/names/) contains the glossary of data terms.
