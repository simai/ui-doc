---
title: "Site search"
description: "Open site search from a header button or keyboard shortcut. Filter results by group, preview matches, and run quick actions."
---

# Site search

:badge[sf-search]{value=1.14.0 variant=outline scheme=on-surface size=1/2}

Open site search from a header button, with `Command/Control+K`, or with `/`. A large rounded search field and a results card appear over a light backdrop. On phones, search fills the screen, with the field and a back arrow at the top. The site supplies results through a static JSON index, a function, or a connected source.

## Example

:::example {id="smart-components/search/overview" label="Search button"}
:::

## Markup

Place a trigger inside `<sf-search>` and supply results through `index` or `provider`:

```html
<sf-search index="/search-index.json">
  <sf-button icon-start="search" text="Search" appearance="tonal" scheme="on-surface" radius="rounded"></sf-button>
</sf-search>
```

- Children without a `slot` attribute serve as triggers (the `trigger` slot). The page renders the button itself, so the header looks the same before and after the component code loads.
- To use buttons elsewhere on the page, set `for` to a button’s `id` or to several space-separated IDs.
- `index` is the static index URL. `provider` is a function that answers queries. See [Data](#data).

A trigger elsewhere on the page:

```html
<sf-button-icon id="search-button" icon="search" aria-label="Search"></sf-button-icon>
<sf-search for="search-button" index="/search-index.json"></sf-search>
```

## Variants

### Field-style button

A [button](/en/smart/actions/buttons/) with the `on-surface-variant` scheme, leading text (`text-position="start"`), and a trailing keyboard shortcut (`shortcut="mod+k"`) looks like a search field.

:::example {id="smart-components/search/field" label="Field-style search button"}
:::

### Icon on narrow screens

An icon button takes up less space in a mobile header. Set `keys="false"` to hide the keyboard hints in the footer and `popular="false"` to hide popular searches.

:::example {id="smart-components/search/icon" label="Search icon"}
:::

### Results only

All sections of the dialog are enabled by default. For a small site, disable the sections you do not need. This example hides group filters (`scopes`), recent searches (`recent`), quick actions (`actions`), and result paths (`path`).

:::example {id="smart-components/search/quiet" label="Results-only dialog"}
:::

### Connected source

A connected source declares its own capabilities. This example adds a “Did you mean…?” suggestion and a preview pane. The pane responds to the width of the example window. Use the responsive preview control to resize it. See [Custom results source](#custom-results-source) for integration details.

:::example {id="smart-components/search/host" label="Connected search source"}
:::

## Behavior

### Inside the dialog

The dialog is a single rounded surface with a shadow over the shared backdrop. Its header contains a borderless field with a divider below it. Filters and result rows follow. Keyboard hints appear after the first arrow key press. Each row uses a 20 px icon or, for a person, a size 1/2 [avatar](/en/smart/content/avatars/). The type indicator and time appear at the end. Matching text uses bold type in the row’s text color, with no fill.

An empty field shows recent searches, popular search buttons, and quick actions. Entering a query shows filter buttons followed by results under group headings.

| Setting | Section |
|:---|:---|
| `scopes` | An All filter followed by one filter per result group, each with a count |
| `recent` | Recent searches, each with a remove button, and a Clear button |
| `popular` | Popular searches when the field is empty or a query has no results |
| `actions` | Results that run commands, with shortcut hints |
| `path` | A path below the result title |
| `keys` | Footer hints: ↑↓ to select, ↵ to open, Esc to clear or close |

While a request is pending, the existing rows remain visible at lower contrast. After one second, a “Searching…” row with a spinner appears above them. A quick response replaces the rows immediately. If no results match, the dialog shows “No results for ‘…’” followed by popular searches. An unavailable source shows an error with a Retry action. A denied request shows an access-denied state.

Open the search in the example and type a word: “slow” responds after three
seconds, “empty” finds nothing, “error” shows an unavailable source with
“Retry”, and “closed” shows the no-access state. The log shows each
request to the source and its response.

:::example {id="smart-components/search/states" label="Waiting, empty response, and error" preview=sandbox log="sf-search-intent" log_console=true log_open=false}
:::

Below 60rem, on a phone or in a narrow container, the dialog fills the screen and a Back button appears at the start of the field.

### Data

Set `index` to a JSON file URL. The built-in source reads the file once. A record matches if its title, path, or text contains every query word, ignoring case. Titles starting with the query come first, followed by titles containing it, then other matches.

```json
{
  "groups": [
    {"id": "pages", "label": "Pages"},
    {"id": "components", "label": "Components"},
    {"id": "actions", "label": "Actions"}
  ],
  "popular": ["table", "theme", "button"],
  "items": [
    {"group": "pages", "title": "Bordered table", "path": "Utilities › Tables", "href": "/utilities/table/", "icon": "table", "text": "border scroll"},
    {"group": "components", "title": "sf-button", "path": "Smart component", "href": "/smart/button/", "icon": "widgets"},
    {"group": "actions", "title": "Switch theme", "path": "Command", "action": "theme", "icon": "contrast", "shortcut": "⇧⌘L"}
  ]
}
```

The index can also be an array of records. The component treats `url` as `href`. If `path` is a list, its parts are joined with ›.

Alternatively, set the `provider` property to a function, usually asynchronous, that answers a query. The examples on this page use this approach.

```js
document.querySelector('sf-search').provider = async (query, {scope, signal}) => {
  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {signal});
  return response.json(); // {groups, items, popular}
};
```

- When the dialog opens, the function receives an empty query. Return quick actions (records with `action`) and `popular` suggestions.
- After the user stops typing, the function runs with a 120 ms delay. The previous call is canceled through `signal`.
- `scope` identifies the selected filter and serves as a hint. Return all groups so the counts remain accurate. The component filters the results locally.
- A record has `id`, `group`, `title`, `path`, `href` or `action`, `icon` (a Material Symbols name), `shortcut` (an action’s shortcut hint), and `text` (searchable by the static index, hidden in the dialog).

### Search from a data source

`data-sf-source` • `data-sf-fields` • `data-sf-scope-field` • `data-sf-more`

With the `data-sf-source` attribute, search queries the source on the server itself if the page has not connected its own port: words are sent as a search query, records become results by the source's roles, `data-sf-scope-field` names the filter group field (if the source supports `aggregate`), and `data-sf-more` is the URL of the all-results page. The source stores recent queries in personal settings if it supports `settings`. This search has no popular queries, typo correction, preview, or commands. See [Search from a source](/en/guide/smart-components/data/#search-from-a-source) for details.

```html
<sf-search data-sf-source="site-search" data-sf-endpoint="/data"
           data-sf-scope-field="section" data-sf-more="/search/"></sf-search>
```

### Custom results source

Search requests results through `simai.search-port` 1.0.0. Both `index` and `provider` are built-in sources for the same port. For server-side search, use `connectPort`. The connected source takes precedence over both built-in sources.

See the [connected source example](#connected-source).

```js
search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload, {signal} = {}) {
    if (intent === 'query.change') {
      const data = await askServer(payload, signal);
      return {answer: 'applied', sequence: payload.sequence, data};
    }
    return {answer: 'unavailable', reason: 'intent-unknown'};
  },
});
```

`raise` returns a single envelope: `{answer, reason?, text?, data?, sequence?}`. The `answer` is `applied`, `refused`, or `unavailable`. Read operations (`query.change`, `result.preview`) supply a `sequence` number. The component discards stale responses. Each request and its response are reported together in an `sf-search-intent` event.

| Intent | When it occurs | Required capability |
| --- | --- | --- |
| `query.change` | Typing, changing a filter, selecting a query or correction, or opening with an empty query | None |
| `result.open` | Selecting a page. If refused, the dialog stays open and explains why. | None |
| `action.run` | Selecting a command | `actions` |
| `recent.forget`, `recent.clear` | Removing a query or clearing the list | `recent` |
| `result.preview` | Highlighting a row when there is room for a preview pane | `preview` |

A capability describes what the source supports. A setting describes what the page wants to display. A section appears only if its capability is available and its setting is enabled.

The preview pane and spelling suggestions have no page settings. The source enables them by declaring `preview` and `spelling`. The preview requires a browser window at least 60rem wide and makes the search dialog wider. Users can select a suggested correction to run a new query. Search leaves the original query intact until they do.

| Source | Capabilities | Recent search storage |
| --- | --- | --- |
| `index` | `scopes`, `recent`, `popular`, `actions` | User preferences |
| `provider` | `scopes`, `recent`, `popular`, `actions` | User preferences |
| Neither | None. The field, results, and keyboard controls remain available. | None |
| Connected source | Declared by the source | Managed by the source. The component ignores `recent-key`. |

### Selecting a result

Press `Enter` to open the highlighted result or click a result directly. The dialog closes, records the query in recent searches, and emits `sf-search-navigate` with `{id, href, action, query, group}`. Unless the page cancels the event, the browser follows `href`. A command result supplies `action` without `href` and the page runs the action. The examples cancel navigation and display the selection below the trigger.

```js
search.addEventListener('sf-search-navigate', (event) => {
  if (event.detail.action === 'theme') {
    event.preventDefault();
    toggleTheme();
  }
});
```

### Keyboard shortcuts

`shortcut` accepts space-separated shortcuts. `mod` maps to Command on Mac and Control on other systems, and either modifier is accepted. A single printable key such as `/` works only outside a text field. The default is `mod+k /`. An empty value disables shortcuts. Give each search component its own shortcuts if the page has several. These examples disable theirs to avoid conflicting with the documentation site’s search.

### Recent searches

Opening a result adds the query to recent searches. The built-in sources store recent searches as a personal preference through `SF.Preferences` under `sf-search/<recent-key>`. The default `recent-key` is `site`, giving the browser `localStorage` key `sf-pref:sf-search/site`. A server that manages user preferences stores the history itself. Give each search on the site a distinct key. If `recent-key` is empty or the browser blocks storage, history lasts only for the lifetime of the page.

### Dialog and overlay stack

Search uses the shared SIMAI Framework overlay stack, like a [modal dialog](/en/smart/overlays/modal/) or a [drawer](/en/smart/overlays/drawer/). Only the top layer handles `Escape` and `Tab`. Page scrolling is locked while search is open. Inside `[data-sf-overlay-container]`, the dialog stays inside that container and leaves the page usable. The examples on this page use a container.

Use `open()`, `close({reason})`, and `toggle()` to control the dialog from code. The `sf-search-open` and `sf-search-close` events are cancelable. The `sf-search-opened` and `sf-search-closed` events report completion. Closing supplies a `detail.reason` such as `close`, `escape`, `outside`, or `api`.

### Appearance

| Variable | Controls |
|:---|:---|
| `--sf-search-inline-size` | Dialog width (36rem, or 48rem with a preview pane) |
| `--sf-search-inset-block-start` | Distance from the top of the browser window (4rem) |
| `--sf-search-background-color` | Dialog surface |
| `--sf-search-scrim-color` | Backdrop color (defaults to the shared dialog backdrop) |
| `--sf-search-mark-color` | Fill behind matching text (no fill by default, just bold text) |
| `--sf-search-radius` | Dialog corner radius |
| `--sf-search-list-max-block-size` | Maximum height of the results area |

SIMAI sites use the Framework defaults. These variables serve the Framework’s own theme and region layers.

## Accessibility

- The open search is a modal dialog named by `label`, which defaults to “Site search.”
- The field is a `combobox`. Arrow keys change the selected result while focus stays in the field. The results form a `listbox` with options under group headings. A polite live region announces the number of results.
- The trigger receives `aria-haspopup="dialog"`, `aria-expanded`, `aria-keyshortcuts`, and, while the dialog is open, `aria-controls`.
- The field’s clear button works like `Escape`: it clears a nonempty field and keeps focus, or closes the dialog when the field is empty. Clicking the backdrop also closes the dialog.

| Key | Behavior |
|:---|:---|
| `Command/Control+K`, `/` | Open the dialog or select the field text if it is already open |
| `↓` `↑` | Move the selection |
| `Enter` | Open the selected result or put a selected recent query in the field |
| `Escape` | Clear a nonempty field or close the empty dialog and restore focus |
| `Tab` | Cycle through the dialog’s buttons |

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `index` | String | Empty | — | URL of a static JSON index (an array of records or `{groups, items, popular}`). The built-in source reads it once, searches case-insensitively, and declares `scopes`, `recent`, `popular`, and `actions`. The component ignores it when a provider or connected port supplies results. |
| `for` | String | Empty | — | Space-separated IDs of page elements that open the dialog when activated. Alternatively, use the `trigger` slot. |
| `shortcut` | String | `mod+k /` | — | Space-separated shortcuts. `mod` accepts Command or Control. A single printable key such as `/` works outside text fields. An empty value disables shortcuts. |
| `label` | String | — | — | Accessible dialog name. Defaults to “Site search” in the page language. |
| `placeholder` | String | — | — | Field placeholder. Defaults to “Search the site” in the page language. |
| `scopes` | Boolean | True | — | Show a single-select `sf-tag-group` above results, with All and one counted filter per group. The group has one tab stop, Left/Right navigation, and a check mark on the selection. Requires the `scopes` capability. |
| `recent` | Boolean | True | — | When the field is empty, show up to five recent queries and three recently opened pages. Each has a remove button. Clear removes both lists (`recent.forget`, `recent.clear`). Requires the host’s `recent` capability. |
| `recent-key` | String | `site` | — | Key for history stored by the built-in sources in user preferences (`sf-search/<recent-key>`, browser key `sf-pref:sf-search/<recent-key>` in `localStorage`). Use a distinct key per search. An empty key limits history to the current page. Connected sources manage history themselves. |
| `popular` | Boolean | True | — | Show popular searches from `popular` as buttons when the query is empty or there are no results. Requires the `popular` capability. |
| `actions` | Boolean | True | — | Show results of kind `action` with optional shortcut hints. Quick actions appear for an empty query and in their own group among results. Selecting one dispatches `action.run`. Requires the `actions` capability. |
| `path` | Boolean | True | — | Show a result’s path below its title. This dialog setting uses the result’s own data and requires no source capability. |
| `keys` | Boolean | True | — | After the first ↑ or ↓ key press, show up to three hints for selection, Enter, and Escape. Hide the third on narrow screens and all hints on touchscreens. This dialog setting requires no host capability. |
| `provider` | Object | `null` | — | Property only. Supply an asynchronous function `(query, {scope, signal})` returning `{groups: [{id, label}], items: [{id, group, title, path, href \| action, icon, shortcut}], popular: [text]}`. It also handles empty queries for quick actions and popular searches. The built-in `simai.search-port` adapter declares `scopes`, `recent`, `popular`, and `actions`. A source connected through `connect-port` takes precedence. |

#### Shared component attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | String | `default` | — | Rendering template name. `default` selects the built-in template. |
| `root-class` | String | Empty | — | Additional CSS classes for the rendered element. |
| `root-style` | String | Empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding camelCase element property, such as `iconStart` for `icon-start`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `open()` | Object | Open with an empty field unless the page cancels `sf-search-open`. |
| `close(args: object)` | Object | Close unless already closed or the page cancels `sf-search-close`. |
| `toggle()` | Object | Open the closed dialog or close the open one. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for shared base element events.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-search-open` | Empty object | Cancelable request to open the dialog. |
| `sf-search-opened` | Empty object | The dialog opened and the field has focus. |
| `sf-search-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | The dialog is about to close. The reason identifies the close or back button (`close`), Escape in an empty field (`escape`), a backdrop click (`outside`), or a programmatic action or result selection (`api`). |
| `sf-search-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | The dialog closed, with the reason. |
| `sf-search-navigate` | `{ id: string, href: string, action: string, query: string, group: string }` | The user selected a result by pressing Enter or clicking. The dialog has closed and recorded the query. Cancel the event to handle navigation or execute an action yourself. Otherwise the browser follows `href`. Action results supply `action` without `href`. |
| `sf-search-intent` | `{ intent: "query.change" \| "result.open" \| "result.preview" \| "action.run" \| "recent.forget" \| "recent.clear", payload: object, answer: object }` | Reports every `simai.search-port` request and response, including `applied`, `refused`, `unavailable`, and responses supplied by the dialog. Observers can monitor the exchange without intervening. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-search>`, contract `smart.search` version `1.14.0` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Trial component. Documented and tested in its own scenario. It has yet to be tested in products and may change in future releases. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a dialog. The component supplies its own name. Use `Ctrl/Cmd+K` or `/` outside a text field to open it. Use ↑ and ↓ to select a result and Enter to open it. Esc clears the query or closes an empty dialog and restores focus. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/search` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-search` |

## See also

- [Site header](/en/smart/composite/site-header/) — place the search trigger in its `tools` slot.
- [Buttons](/en/smart/actions/buttons/) — create a trigger that displays its keyboard shortcut.
- Recipe: [Site header](/en/recipes/navigate/site-header/).
