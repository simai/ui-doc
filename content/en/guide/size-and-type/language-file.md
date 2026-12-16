---
title: "Language file standard"
description: "Create a component language pack, register a single translation, and check for missing messages that fall back to English."
---

# Language file standard

A language file contains translations for component messages. A product team, framework maintainer, or independent developer can supply one without editing any components. This page explains the file format, how components look up messages, and how to register a language or override a single string.

For language selection from page markup, see [Interface language](/en/guide/size-and-type/language/).

## Overview

- **English is built in.** Every build includes the English messages. They require no network request and provide the fallback.
- **Each distribution has one pack per language.** The framework, the `pro` package, and a custom product can each supply their own pack. Messages belong to individual components, so two components need not share a dictionary.
- **Partial packs work.** Missing translations fall back to English. The coverage check lists the missing keys.
- **Register an entire language or one message in a single call.** Project code uses the same registration mechanism as the framework.

## Example

The example registers German messages from a file. The pack intentionally omits the pagination message for “of 12,” so that message stays in English. Select the checkbox to override just the accessible name of the next-page button.

:::example {id="guide/language-file" label="Custom language pack"}
:::

```js
SF.language.registerAll(pack.lang, pack.words);                       // entire file
SF.language.register('sf-pagination', 'de', {'next-label': 'Weiter'}); // one word
```

Pass the pack's `words` object directly to `registerAll(code, words)`. It groups messages by component and then by key. Registrations merge with existing entries, so changing one message does not require repeating the rest.

## File format

A language file is a JSON document in the `simai.language-pack` format:

```json
{
  "schema": "simai.language-pack",
  "schema_version": 1,
  "delivery": "my-shop",
  "lang": "de",
  "name": "Deutsch",
  "dir": "ltr",
  "status": "draft",
  "review": "Draft, pending review by a native speaker.",
  "words": {
    "sf-pagination": {
      "next-label": "Nächste Seite",
      "page-label": "Seite",
      "title-page": "Seite {page}",
      "shown": "{shown} von {total} angezeigt"
    },
    "sf-empty-state": {
      "nothing-found-title": "Nichts gefunden"
    }
  }
}
```

| Field | Required | Meaning |
|:---|:---|:---|
| `schema` | Yes | Always `simai.language-pack`. |
| `schema_version` | Yes | `1`. Components skip versions they do not recognize. |
| `lang` | Yes | Lowercase language code, such as `de`, `es`, or `pt-br`. Lookups check the regional pack before the base language pack. |
| `words` | Yes | Messages grouped first by component, then by key. |
| `delivery` | No | Distribution supplying the messages: `framework` (default), `pro`, `chart`, or your product name. Other distributions take precedence over the framework. |
| `name` | No | Language name in that language, such as `Deutsch` or `Español`. |
| `dir` | No | Writing direction: `ltr` (default) or `rtl`. |
| `status` | No | Use `draft` until a native speaker reviews the entire file, then `reviewed`. |
| `review` | No | Who reviewed the file or what still needs review. |
| `coverage` | No | Number of messages in the distribution translated by this pack. Written by the build. |

These are the only top-level fields. For dates, month names, number formats, and plural rules, see [Numbers and dates](#numbers-and-dates).

### Components and keys

Within `words`, use the name under which the component registers its messages. For a smart component, use the tag, such as `sf-pagination` or `sf-input-date`. For a class-based component, use its documented name, such as `sf-modal` or `sf-toast`. Message keys match the hyphenated keys in the `runtime` section of the component's English `lang/en.json`, such as `next-label` and `nothing-found-title`.

- A key absent from the English source is a pack error.
- A missing translation is valid. The component displays the English message.
- Studio and documentation entries such as `title`, `events`, and `settings` are outside the runtime pack.

### Placeholders and punctuation

A simple message is a string. The component fills placeholders in braces:

- `{n}` is a number formatted with the digits and separators of the page language.
- `{name}`, `{count}`, `{page}`, `{total}`, and other placeholders receive text supplied by the component.

Keep exactly the placeholders from the source message. Reorder them as the language requires: “Loading {name}” becomes “{name} wird geladen” in German. Use local conventions for quotation marks, decimal separators, and spacing before `%`.

### Plural forms

For messages that depend on a count, supply an object with a form for each category returned by `Intl.PluralRules` for that language. Always include `other`.

| Language | Categories | Example |
|:---|:---|:---|
| English `en`, German `de` | `one`, `other` | `{"one": "{n} Ergebnis", "other": "{n} Ergebnisse"}` |
| Spanish `es`, French `fr`, Italian `it`, Portuguese `pt-BR` | `one`, `many`, `other` | `{"one": "{n} resultado", "many": "{n} de resultados", "other": "{n} resultados"}`. The `many` form applies to exact multiples of a million in this example. |
| Polish `pl` | `one`, `few`, `many`, `other` | `{"one": "{n} wynik", "few": "{n} wyniki", "many": "{n} wyników", "other": "{n} wyniku"}` |
| Arabic `ar` | `zero`, `one`, `two`, `few`, `many`, `other` | |
| Chinese `zh-Hans`, Japanese `ja`, Korean `ko` | `other` | `{"other": "{n} 个结果"}` |

Ask the browser for any language's categories with `new Intl.PluralRules('de').resolvedOptions().pluralCategories`.

### Numbers and dates

Packs do not contain formatting data. Components use `Intl` in the page language for numbers, dates, month and weekday names, relative times such as “5 minutes ago,” and language and country names. A message receives a date or time already formatted, for example `"saved": "Projekt um {time} gespeichert"`.

Locale data varies between browsers. A browser without the relevant data may display a month as `M01`. Check date output in the browsers your audience uses.

## Message lookup order

On a page using `de`, the component uses the first available message:

1. An attribute supplied on that instance, such as `next-label="…"`.
2. A product translation registered through a pack or an individual override.
3. A translation from the framework language pack.
4. A built-in component message for the language. Only English is built in.
5. For a regional locale such as `de-AT`, repeat the lookup for the base language (`de`).
6. Fall back to English. The coverage check marks the translation as missing.
7. Display the key itself so the missing message is visible.

## How a page loads its language pack

Core automatically loads messages when a framework pack is available for the page language. It fetches core messages from `core/lang/<code>/core.json` and the files for component families on the page from `core/lang/<code>/<family>.json`. The index is `core/lang/index.json`. A region with its own `[lang]` loads that language when a component first requests a message. An English page needs no language requests.

| Call or setting | Action |
|:---|:---|
| `SF.language.load(code)` | Load all parts of the language at once. |
| `SF.language.addPack(code, url)` | Register a product pack from a single file. |
| `SF_BOOT_CONFIG.languages = {code: url}` | Configure a product pack before Core starts. |

### Load a bundled pack before Core

```html
<html lang="ru">
<head>
  <script src="/assets/simai/distr/core/lang/ru.js"></script>
  <script src="/assets/simai/distr/core/js/core.min.js"></script>
  <link rel="stylesheet" href="/assets/simai/distr/core/css/core.css">
</head>
```

The bundled `core/lang/ru.js` is a plain script containing a complete pack. Loading it before Core registers all messages before any component renders, so the first render uses the selected language without additional language requests. The script works offline, from a page opened directly from disk, or in a single-file build with its contents in the same `<script>` before Core. Loading it after Core also works and triggers one update.

If you omit this script, Core loads the required parts on demand, just as it does for other languages with packs.

### Wait for the page language

While language files load, the Loader preloads the component scripts it manages and delays their execution. This lets the downloads proceed in parallel. The default maximum wait is 800 ms. After that, components render in English and update when the messages arrive. The same behavior applies to framework packs and product packs configured through `SF_BOOT_CONFIG.languages`.

```html
<script>window.SF_BOOT_CONFIG = {languageWait: 400};</script>  <!-- ms; 0 skips the wait -->
```

A pack registered by `ru.js` before Core needs no wait.

## Register a language in one call

If a language file is already in memory, whether bundled with product code or supplied by the server, register it as follows:

```js
import de from './lang/de.json';
SF.language.registerAll(de.lang, de.words);
```

Set `delivery` in the pack to your product name so product messages take precedence over framework messages in the same language.

## Override one message

```js
SF.language.register('sf-pagination', 'de', {'next-label': 'Weiter'});
SF.language.register('sf-pagination', 'de', null);   // remove custom entries for this component
```

The same API can override built-in messages. To change only one instance, set its attribute, for example `<sf-pagination next-label="Weiter">`.

## Missing messages

When a pack omits a key, the component uses English. Partial packs can therefore ship without breaking the page.

## Translation guidelines

Write for people who use software in the target language every day.

- **Form of address.** Use the form appropriate for addressing an unfamiliar user, such as German `Sie` (`Wählen Sie eine Datei`), French `vous`, or the polite form in Japanese.
- **Direct wording.** Use short, idiomatic verbs for buttons, such as German infinitives `Schließen` and `Speichern`. An error message should tell the user what to do next.
- **Familiar terms.** Follow terminology used by operating systems and widely used services in that language.
- **Word order and numbers.** Place each placeholder where it belongs in the sentence. Follow local conventions for ordinals and page numbers, such as `3. Schritt` and `Seite {page}`.
- **Complete messages.** A phrase assembled from fragments may be impossible to translate. If a component concatenates a word and a number or name, change the component to use one message with a placeholder.
- **Review status.** Use `"status": "draft"` for machine translations and unreviewed translations. Only a native speaker who has read every message should set `reviewed` and identify themselves in `review`.

## See also

- [Interface language](/en/guide/size-and-type/language/) — how components choose a language and which messages they provide.
- [Text direction](/en/guide/size-and-type/directions/) — right-to-left writing.
