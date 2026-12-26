---
title: "Language selector"
description: "Switch site languages with a button that shows the current code and opens a language menu. Search appears for eight or more languages."
---

# Language selector

:badge[sf-language]{value=1.10.4 variant=outline scheme=on-surface size=1/2}

The language selector lets visitors switch the site language. In a header, one button with an icon and the current code (“EN ▾”) opens a menu. Search appears at eight languages. On a settings page, show languages inline. In a form, use a field. Common placements include site headers and profile settings.

## Example

:::example {id="smart-components/language/overview" label="Number of languages" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Supply the languages as space- or comma-separated BCP 47 codes.

```html
<sf-language languages="ru en"></sf-language>
```

Each language appears in its own language, such as English, Deutsch, or العربية. The menu also shows its name in the page language (“Deutsch German”), omitting duplicates. Common names ship with the component. The browser supplies the rest. For custom names, supply `items` as a property or JSON block. This overrides `languages`.

```html
<sf-language>
  <script type="application/json" data-sf-settings>
    {"items": [{"code": "de", "label": "Deutsch"}, {"code": "ru"}]}
  </script>
</sf-language>
```

| Field | Required | Value |
|:---|:---|:---|
| `code` | Yes | BCP 47 language code. |
| `label` | | Name to use in place of the browser’s label. |
| `short` | | Short label to use instead of the uppercase code for `labels="code"`. |
| `href` | | Site URL in this language. |
| `missing` | | Set to `true` if the page has no translation in this language. See [Language without a translation](#language-without-a-translation). |

Without `value`, the selector matches `<html lang>` to a listed code or primary language. If none matches, it selects the first item.

The selector uses a [Button](/en/smart/actions/buttons/) with the `translate` icon, a searchable [Context menu](/en/smart/navigation/context-menu/), and a [Segmented control](/en/smart/actions/segmented/) for the inline list. Languages are identified by name and code rather than national flags.

## Variants

### Appearance

`mode` • default `auto` • [attribute reference](#attributes)

The default `mode="auto"` uses the same button regardless of how many languages are available.

- With one language, nothing is displayed.
- With two or more, the button shows an icon, the current code, and an arrow (“EN ▾”). Its width stays constant across selections. It opens a menu as wide as the settings panel. A soft fill marks the selected language.
- With eight or more languages (`search-from`), the menu includes search. Search matches native names, localized names, and codes. For example, “German,” “Deutsch,” and “de” find German. On a phone it opens a bottom sheet with search at the top and leaves the keyboard closed.

Use `mode="inline"` on a settings page to show all languages. Arrow keys move focus, and `Enter` or Space selects. Use `mode="field"` for a labeled form field (see [Form field](#form-field)). Force a menu without or with search using `mode="menu"` or `"search"`. Read the rendered style through the `look` property or the host’s `data-look` attribute.

:::example {id="smart-components/language/looks" label="Menu, searchable menu, and inline list" preview=inline}
:::

### Menu button

`trigger` • default `code` • [attribute reference](#attributes)

In `mode="auto"`, `"menu"`, and `"search"`, three triggers open the same menu.

- `code` (default) shows the translation icon, current code, and arrow (“文A EN ▾”), making the current language visible.
- `icon` shows just the translation icon on a square button. Its tooltip names the current language, such as “Language: English.” Use it in a crowded header.
- `name` shows the icon and the current language’s native name as a link as wide as the name. Use it in a footer or anywhere the language should be spelled out.

:::example {id="smart-components/language/triggers" label="Code, icon, and name" preview=sandbox log="change" log_console=true log_open=false}
:::

### Codes in an inline list

`labels` • default `name` • [attribute reference](#attributes)

With `mode="inline"`, `labels="code"` shows codes such as EN · DE · AR. Each segment’s accessible name remains the full language name. Supply a custom short label through `short` in `items`. The standard menu button displays a code, and menu items display names.

:::example {id="smart-components/language/compact" label="Names and codes in an inline list" preview=inline}
:::

### Size

Choose `size` from the shared scale: `1/3`, `1/2`, `1` (default), `2`, or `3`. The button and inline list match a [Button](/en/smart/actions/buttons/) of the same size. Menus use compact rows up to `1/2` and taller rows from `1`. In a site header, `1/2` matches the neighboring theme switch.

:::example {id="smart-components/language/sizes" label="Sizes from 1/3 to 3" preview=inline}
:::

### Density

`data-sf-density` • [density](/en/guide/size-and-type/density/)

In compact density (`data-sf-density="compact"` on the root of a screen or
panel), the language switcher moves down one step together with buttons and fields. There is no separate
density attribute; an explicit `size` takes precedence over density. On phones both
samples look the same: density does not apply there.

:::example {id="smart-components/language/density" label="Regular and compact" preview=inline}
:::

## States

### Language without a translation

`missing`, `home` • [attribute reference](#attributes)

If a translation is missing, keep the language in the menu and explain beneath its name that selecting it opens the home page. The `home` URL template uses `{code}` for the language. In the example, German and French translations are unavailable.

:::example {id="smart-components/language/missing" label="German and French without translations" preview=sandbox log="change" log_console=true log_open=false}
:::

### Disabled

Set `disabled` to keep the current language visible while preventing changes. A disabled form field is excluded from submission.

:::example {id="smart-components/language/state-disabled" label="Disabled" preview=inline}
:::

## Behavior

### What selection does

Selection first emits a cancelable `change` event with `{value, previous, href, dir, reason}`. The `reason` is `press` for user input or `api` for `select()`. Canceling preserves the previous language. Otherwise, the following steps apply.

1. `value` becomes the selected code, and `remember` saves it when enabled.
2. If the language has `href`, the browser opens it with `location.assign(href)`.
3. Without a URL, the default `apply="page"` calls `SF.language.use(code)` to localize component strings and set `lang` on `<html>`. The `dir` on `<html>` becomes `rtl` for right-to-left languages or `ltr` otherwise.

Use `apply="none"` for a settings form where the server applies the language. Only the value changes.

The example applies the language within its frame. Pagination beneath the selector responds in the chosen language.

:::example {id="smart-components/language/apply" label="Language" preview=sandbox log="change" log_console=true log_open=false}
:::

### URL for each language

For language-specific URLs such as `/de/` and `/en/`, supply an `href` template containing `{code}`. An individual item’s `href` in `items` overrides the template.

```html
<sf-language languages="ru en" href="/{code}/"></sf-language>
```

If the site preserves the rest of the path (for example, `/de/docs/install/` → `/en/docs/install/` on a Docara site) or uses a router, cancel `change` and navigate in the handler.

```js
picker.addEventListener('change', (event) => {
  event.preventDefault();
  const rest = location.pathname.replace(/^\/[^/]+\//u, '/');
  location.assign(`/${event.detail.value}${rest}`);
});
```

:::example {id="smart-components/language/url" label="URL template" preview=sandbox log="change" log_console=true log_open=false}
:::

### Remember the selection

Use `remember="site"` to save the code under `sf-language/site` in `SF.Preferences`. The browser stores it in `localStorage` under `sf-pref:sf-language/site` as JSON, for example `"en"`. A preference host registered with `SF.Preferences.useHost` also receives it.

Restore the language before first paint to avoid switching languages after rendering. Place this script at the beginning of `<head>`, before the core.

```html
<script>
  try {
    const code = JSON.parse(localStorage.getItem('sf-pref:sf-language/site'));
    if (code) {
      document.documentElement.lang = code;
      document.documentElement.dir = /^(ar|he|fa|ur|ps|sd|ug|yi|dv|ckb|syr)(-|$)/.test(code) ? 'rtl' : 'ltr';
    }
  } catch (error) {}
</script>
```

The selector reads `<html lang>` and shows that language as selected. Sites with a URL per language redirect on the server instead.

### Form field

`mode="field"`, `name`, `label` • [attribute reference](#attributes)

Use `mode="field"` to show a dropdown with a label above it, matching other settings fields.

:::example {id="smart-components/language/field" label="Interface language in a form" preview=sandbox log="change" log_console=true log_open=false}
:::

### In a form

With `name`, the component submits the selected language code. Resetting the form restores its original value. A disabled field is excluded. No separate input is needed.

:::example {id="smart-components/language/form" label="In a form" preview=sandbox log="change" log_console=true log_open=false}
:::

### From JavaScript

`select({value})` selects as if pressed, with `reason: "api"`. It returns `{outcome: 'applied', value}` or `{outcome: 'refused', reason}`. Reasons are `unknown` for an unlisted code, `unchanged` for the current language, `disabled` for a disabled component, or `prevented` for a canceled `change`. Use `toggleMenu()` to open or close the `menu` or `search` layout.

:::example {id="smart-components/language/api" label="From JavaScript" preview=sandbox log="change" log_console=true log_open=false}
:::

## Usage

### In a site header

Use `size="1/2"` in the `tools` slot of a [Site header](/en/smart/composite/site-header/) beside a theme switch of the same height.

```html
<sf-header-site>
  <sf-language slot="tools" languages="ru en" size="1/2"></sf-language>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2"></sf-segmented>
</sf-header-site>
```

### In a settings menu

In a crowded header, place Language alongside theme and text size in a [Settings](/en/smart/navigation/settings/) menu with `look="drill"`. The row shows the current language and opens a language list in place. Listen for `sf-settings-changed` with `id: "language"` and navigate to the selected page. Use each language’s native name, as in `sf-language`.

:::example {id="smart-components/language/settings-menu" label="Language in a settings menu" preview=sandbox log="sf-settings-changed" log_console=true log_open=false}
:::

### In a footer

In a footer, the language sits next to other links: `trigger="name"` shows
the current language name as a link in the color and size of its place, so the small
footer text also sets its size. It opens the same menu as the header button.

:::example {id="smart-components/language/footer" label="Language in a footer" preview=sandbox log="change" log_console=true log_open=false}
:::

### Right-to-left languages

Arabic, Hebrew, Persian, Urdu, and other right-to-left languages set `dir="rtl"`. The layout mirrors, moving inline start to the right. A site handling navigation can read the direction in advance from `detail.dir` on `change`.

:::example {id="smart-components/language/rtl" label="Arabic" preview=sandbox log="change" log_console=true log_open=false}
:::

## Accessibility

- The button is named with the label and native language name, such as “Language: English.” The visible code is excluded from the accessible name. The button announces that it opens a menu and whether it is expanded.
- The inline list is a radio group named by `label`, localized as “Language.” Each radio has its language’s `lang` so a screen reader pronounces “Deutsch” in German. `Tab` reaches the selected language. Arrows, `Home`, and `End` move focus. `Enter` or Space selects.
- The menu uses `label` as its name. Each row is a radio menu item in its own language. Arrows move, typing a letter jumps, `Enter` selects, and `Escape` closes and restores focus to the trigger. With search, the field receives focus and Down moves to the rows.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `languages` | string | empty | — | Languages as BCP 47 codes separated by spaces or commas: “ru en de ar”, “pt-BR”. Each is named in its own language and in English: names of the 56 supported languages ship with the component (`data/names.json`, CLDR), and the browser names any other (`Intl.DisplayNames`). A set `published` takes its place, and a set `items` takes the place of both. |
| `published` | string | empty | — | The site's published languages as codes (“en ru ar”; each a locale, slug, or alias of the SIMAI language registry): the switcher of §6 of the localization standard (1.10.0). The list comes from the registry (`SF.locales`, core): published languages in registry order, each under its registry name in its own language, with the registry slug as the URL segment (zh-Hans becomes zh-hans) and the writing direction from the registry; a code not in the registry is skipped (owner decision C278). Takes the place of `languages`; a set `items` takes the place of both. With a core that does not publish the registry, the codes are read as `languages`. |
| `href` | string | empty | — | The site URL in each language as a pattern: `{code}` is the BCP 47 language code, `{slug}` is its URL segment (the registry slug, `zh-hans`; otherwise the lowercase code), and `{path}` is the rest of this page's path. “/{code}/” gives /ru/ and /en/; “/{slug}/{path}” is the rule of §6 of the localization standard (1.10.0): on /ru/framework/button/?tab=api#props the English row leads to /en/framework/button/?tab=api#props, with the language segment replaced and the rest of the path, query, and anchor kept (if the page path does not start with a language, nothing is kept). A language with its own `href` keeps it. A language with a URL is navigated to rather than applied on the page, and its menu row is a real link: an anchor with this `href`, `hreflang`, and `aria-current="page"` on the language the page is open in. |
| `missing` | string | empty | — | List codes whose translations are missing, such as `de fr`. They stay in the menu with a note that selecting one opens its language’s home page. |
| `home` | string | empty | — | The URL of the site's home page in each language, as a pattern with `{code}` or `{slug}` (“/{slug}/”): where a language from `missing` leads. If not set, a missing language leads to its own `href`. |
| `mode` | string | `auto` | `auto`, `inline`, `menu`, `search`, `field` | The look. auto: two languages and more are a button with the current code (“RU ▾”) and a menu (menu), eight and more the menu with search (search), on a phone a sheet at the bottom -- one button for every count. inline is the segmented switch, for a settings page where every language is in sight (the arrows move, Enter or Space chooses); field is a form field (sf-dropdown with its label above, C142 (8)); menu and search fix those looks. One language draws nothing in every mode |
| `inline-max` | integer | `1` | 1 or greater | In auto mode, the most languages drawn as a segmented switch; 1, the default since 1.4.0, never: auto draws the button and menu from two languages. A settings page writes mode="inline" for the switch |
| `search-from` | integer | `8` | 2 or greater | In auto mode, the number of languages from which the menu has a search field |
| `labels` | string | `name` | `name`, `code` | Inline segments show native names or uppercase codes while keeping the full accessible name. Does not change the menu or its trigger. The legacy boolean compact is a dated alias for `labels="code"`. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | The ladder rung: the trigger is a button of that size, the switch a segmented control of that size; the menu's rows are 32 px up to 1/2 and 40 px from 1. 1/2 fits the tools slot of sf-header-site |
| `trigger` | string | `code` | `code`, `icon`, `name` | For menu and search layouts, code displays the translate icon, code, and arrow. Icon uses a square ghost button with the localized accessible name and tooltip. Name uses a link-style trigger as wide as the native name, inheriting local text color and size, with no fill and an underline on hover, press, keyboard focus, and while open. It uses the link focus ring, omits the tooltip, and retains the accessible name. All open the same menu. The core reserves trigger space via `--sf-language--trigger` before JavaScript loads. |
| `shrink` | string | `none` | `none`, `code` | With code, the code trigger can shed its translate icon when asked by the enclosing bar. The code and arrow remain, with the same accessible name and tooltip. None disables shrinking. An `sf-header-site` with automatic collapse, or a collapse step with fit, sets `data-shrunk` before collapsing navigation. Icon, name, inline, and field layouts do not shrink. |
| `apply` | string | `page` | `page`, `none` | What a choice of a language without an href does after its change event: page sets it for the page (SF.language.use(code), lang and dir on &lt;html>); none only changes the value, for a settings form the server applies |
| `remember` | string | empty | — | A name to keep the choice under: the chosen code is a preference of the person (SF.Preferences key sf-language/&lt;name>; in the browser localStorage sf-pref:sf-language/&lt;name>, and a host that keeps preferences for its user gets it). Reading it back before the first paint is the site's (docs.md); the element shows the language of &lt;html lang> |
| `label` | string | — | — | Names the group and menu. The trigger combines it with the current language’s native name, such as “Language: English.” Defaults to the page language’s word for “Language.” |
| `name` | string | empty | — | Native form field name: the element submits the chosen code with its form, a form reset restores the value it was written with, and a disabled element is left out |
| `disabled` | boolean | false | — | Disables the trigger or the switch |
| `value` | string | empty | — | The chosen language's code. Not set, the element shows the language of &lt;html lang> when it is one of the list (the same code, else the same primary language), else the first |
| `items` | array | `[]` | — | The languages as a list, each {code, label?, short?, href?, missing?}: label replaces the shipped or browser name (“Deutsch” written otherwise), short the code the trigger and labels="code" show, href the address of the site in that language, missing true for a language this page has no translation of (as missing). A property, or the JSON island a server prints; when it holds a language it is the list, and languages is not read |

#### Shared by all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Template variant name. |
| `root-class` | string | empty | — | Classes added to the root element the component draws. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` becomes `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `select(args: object\|string)` | object | Chooses a language by its code as a press would, sending change with reason api: refused {reason: unknown} for a code not in the list, {reason: unchanged} for the shown one, {reason: disabled}, {reason: prevented} when a page cancels change |

### Events

Events fire on the element and bubble. Event names use the [shared vocabulary](/en/guide/smart-components/names/). For base element events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `change` | `{ value: string, previous: string, href: string, dir: "ltr" \| "rtl", reason: "press" \| "api" }` | A language was chosen: the request, sent before anything changes. If canceled, nothing changes (the switcher reverts); a site that navigates itself (a router, a Docara page that keeps its path) cancels it and navigates. If not canceled, the value becomes the code, `remember` stores it, and the element navigates to `href` (a menu link row opened in a new tab does not send change) or, with `apply page`, applies the language to the page. The name to bind to. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-language>`, contract `smart.language` version `1.10.4` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. May change in future releases. Documented and tested in its own scenario, with product verification pending. |
| Before the code loads | The server reserves space with a block skeleton (`data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Named radio group. In inline mode Tab reaches the selection, arrows and Home/End move focus, and Enter or Space selects. In menu mode Tab reaches the trigger. Enter or Space opens, arrows move, typing jumps to a language, Enter selects, and Escape restores focus to the trigger. The selected row is kept visible and receives focus without search. With search, the field receives focus and Down reaches the rows. A searchable phone sheet initially focuses the selected row to keep the keyboard closed. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/language` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-language` |

## See also

- [Site header](/en/smart/composite/site-header/) provides a place for language selection.
- [Segmented control](/en/smart/actions/segmented/) supplies the inline layout for two or three languages.
- [Context menu](/en/smart/navigation/context-menu/) supplies the `menu` and `search` layouts.
- Recipe: [Site header](/en/recipes/navigate/site-header/)
