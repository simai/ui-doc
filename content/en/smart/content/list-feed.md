---
title: "Feed"
description: "Display a scrollable column of entries with the newest at the bottom for conversations, comments, activity history, or logs."
---

# Feed

:badge[sf-list-feed]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

A feed displays a scrollable column with recent entries at the bottom. Use it for conversations, task comments, activity history, logs, or task progress. It preserves the reading position when older entries arrive above. New entries scroll into view only if the reader was already at the bottom or the new entry is their own.

For rows users can open, rename, or act on, use a [list](/en/smart/content/list/). The feed sends requests as events. The host loads the data, defines each entry, and decides how to render it.

## Example

:::example {id="smart-components/list-feed/overview" label="Comments" preview=sandbox log="sf-list-feed-load-more sf-list-feed-completed sf-list-feed-failed sf-list-feed-cancelled" log_console=true log_open=false}
:::

## Markup

Give the element an accessible name and its container a height. The feed fills the container and scrolls within it:

```html
<div style="display: flex; flex-direction: column; block-size: 32rem">
  <sf-list-feed label="Comments">
    <div slot="empty">No comments yet</div>
  </sf-list-feed>
</div>
```

```js
const feed = document.querySelector('sf-list-feed');
feed.setItems({items: await api.comments(taskId), options: {hasMore: true}});
```

Entries are plain data. The feed reads `id` (required stable key), `author`, `own`, `growing`, `revision`, `wait` (`delayed`, `stopped`, `network`, `none`), and `error` (`{reason, message}`). The default renderer and announcements use `author-name` and `text`. Other fields are available to the host’s renderer.

The `empty` slot replaces the column when there are no entries.

## States

### Empty

Until entries arrive, the feed shows the `empty` slot in place of the column.

:::example {id="smart-components/list-feed/state-empty" label="Empty feed"}
:::

### Streaming entry

For a response arriving in chunks, set `growing: true` while the sender is writing and call `upsert()` with the longer text for each chunk. A growing entry has `aria-busy` and is not announced.

:::example {id="smart-components/list-feed/state-growing" label="Streaming entry"}
:::

## Behavior

### Data from a source

`data-sf-source` • `data-sf-fields`

With the `data-sf-source` attribute, the feed reads a source on the server itself. While the first page is on its way, a row with a spinner and “Loading entries” is shown instead of the empty state. If the read fails, it shows “Couldn't load entries” with “Retry” (the `sf-list-feed-retry` event), “No access”, or the server's message; a response without records shows the regular empty state. Without a source, the `loading` setting and the `loadFailed()` method turn on the same states. See [Page data](/en/guide/smart-components/data/#page-data-data-sf-source) for details.

```html
<sf-list-feed label="Order history" data-sf-source="order-events" data-sf-endpoint="/data"></sf-list-feed>
```

### Earlier entries

With `has-more`, a “Show previous” button appears at the top. Reaching the top requests earlier entries once through `sf-list-feed-load-more` with `{direction: 'before', before}`, where `before` is the `id` of the first visible entry. Pass the response to `prependItems({items, options: {hasMore}})` to insert older entries without shifting what the reader sees. On failure, call `earlierFailed()` to enable the button again.

```js
feed.addEventListener('sf-list-feed-load-more', async (event) => {
  const page = await api.comments(taskId, {before: event.detail.before});
  feed.prependItems({items: page.items, options: {hasMore: page.hasMore}});
});
```

### New and updated entries

`upsert({item})` appends an entry or updates it in place. The entry element stays the same, preserving focus on a button inside a growing entry. `upsert({item: saved, options: {replaces: localKey}})` replaces a local entry with the server response at the same position. Set `changes` to choose how entries with the same `id` are compared: `content` compares fields and `view` by default, while `revision` relies on the host incrementing the revision for every change.

The “Go to latest” button scrolls to the bottom and moves focus there. `scrollToLatest({options: {instant, focus}})` does the same. `isAtLatest()` reports whether the end is visible.

### Custom entry rendering

The `renderItem(entry, context)` property returns a node, a string rendered as text, or `null`. `context` contains `view`, `previous`, `next`, `first`, `last` (the first and last entries in a run by the same author), `own`, `growing`, `index`, `document`, and `feed`. Without a renderer the feed displays the author above the first entry in each run and renders plain text. Hosts that supply HTML handle their own rendering and sanitization.

:::example {id="smart-components/list-feed/custom-render" label="Entries"}
:::

The renderer can use `.sf-list-feed__item` with `--own`, `--first`, `--last` for author runs, and `--end` for the final entry.

### Stream events

A growing entry dispatches `sf-list-feed-begun` when it arrives and `sf-list-feed-chunk` on updates that rerender it. It ends with exactly one of `sf-list-feed-completed`, `sf-list-feed-failed` (`{id, reason, message}`), or `sf-list-feed-cancelled`. `cancel(id)` immediately stops rendering further growth. The host tells the sender to stop.

### Methods

Every method except `isAtLatest()` returns an outcome: `{outcome: 'applied'}` or `{outcome: 'refused', reason}`.

| Method | Behavior |
|:---|:---|
| `setItems({items, options: {hasMore}})` | Replace the feed and show its end without announcing its contents. |
| `prependItems({items, options: {hasMore}})` | Insert older entries at the top, preserve reading position, and complete the request. |
| `upsert({item, view?, options: {replaces?}})` | Append an entry or update it in place. |
| `setView({id, view})` | Add to the `view` of a displayed entry. |
| `detach(id)` | Remove one entry and end its stream as `cancelled`. |
| `cancel(id)` | Stop rendering a growing entry. |
| `redraw(id?)` | Rerender one entry or all entries. |
| `requestEarlier()` | Request older entries like the button. Refusal reasons: `loading`, `no-more`, `prevented`. |
| `earlierFailed()` | Report a failed load and reenable the button. |
| `scrollToLatest({options: {instant, focus}})` | Scroll to the latest entry. Set `focus` to focus it. |
| `announce(text)` | Announce once through the polite live region (up to 240 characters). |

## Accessibility

- The scrollable region is one `Tab` stop named by `label`, with a localized default (“Feed” in English).
- The internal log (`role="log"`) disables `aria-live`. A single polite live region announces updates. With `live="polite"` (default), each completed entry from another author is announced once. With `live="off"`, the host handles announcements using `announce()`. Set `announceItem(entry, context)` to customize the announcement.
- From a focused entry, `↑` and `↓` move between entries. `Home` and `End` move to the first and last loaded. `↑` on the first requests older entries. Controls within an entry keep their own keyboard behavior.
- Smooth scrolling respects `prefers-reduced-motion`.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `changes` | string | `content` | `content`, `revision` | How two writes of one entry compare (§18.4). |
| `has-more` | boolean | no | — | Earlier history exists: the earlier button shows, and reaching the top asks for it. |
| `loading` | boolean | false | — | First page on its way: instead of the empty state, sf-empty-state processing inline with a spinner and “Loading entries” (`loading-text`), and never “No entries yet”. `set-items` and `load-failed` end it. |
| `label` | string | — | — | The region's accessible name; empty is “Feed” in the page's language. |
| `live` | string | `polite` | `polite`, `off` | polite: a finished entry from someone else is announced once. off: the host announces through announce(), or nothing is. |
| `items` | list of objects | `[]` | — | The entries in display order, oldest first; plain data, each with an id. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | `default` | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding element property in camelCase. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
|:---|:---|:---|
| `setItems(args: object)` | object | Replace the whole feed and show its end. What it holds is not announced. |
| `prependItems(args: object)` | object | Earlier history above, without moving what is being read; ends the earlier request. |
| `upsert(args: object)` | object | Add an entry at the end or update it in place; drawn again only when something it shows changed. |
| `setView(args: object)` | object | Merge into the view of an entry already shown. |
| `detach(args: object\|string)` | object | Take one entry off; a stream it was ends cancelled. remove() stays the browser's own. |
| `cancel(args: object\|string)` | object | Stop drawing a growing entry now; the stream ends cancelled. |
| `redraw(args?: object\|string)` | object | Draw one entry again, or all of them, after the renderer's own inputs changed. |
| `requestEarlier()` | object | Ask for earlier history, as the button and reaching the top do; nothing while a request is out. |
| `earlierFailed()` | object | The host could not load earlier history: the button is pressable again. |
| `loadFailed(args: object)` | object | The first read failed and there is nothing to show: instead of the empty state, an error like in sf-search (sf-empty-state). `error`: the source is unavailable, “Retry” sends `retry`; `no-access`: no access; `refused`: the host's message (`text`), nothing to press. The next `set-items` clears it. An sf.data source (`data-sf-source`) calls it itself. |
| `scrollToLatest(args?: object)` | object | Scroll to the last entry; with focus, focus moves to it. |
| `announce(args: object\|string)` | object | Say something once through the feed's polite live region (cut at 240 characters). |
| `isAtLatest()` | boolean | Whether the end of the feed is in view. |

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-list-feed-load-more` | `{ direction?: any, before: any }` | Earlier history is asked for: {direction: before, before}. Cancelling it is earlierFailed(). |
| `sf-list-feed-retry` | empty object | “Retry” in the error (`load-failed error`; vocabulary §5, `retry`): the component shows a loading indicator, and the host repeats the same request (an sf.data source does this itself). Canceling the event keeps the error. |
| `sf-list-feed-begun` | `{ id: any }` | A growing entry arrived (vocabulary §5.2). |
| `sf-list-feed-chunk` | `{ id: any, revision?: string }` | A growing entry changed and was drawn again, in place. |
| `sf-list-feed-completed` | `{ id: any }` | It stopped growing whole. |
| `sf-list-feed-failed` | `{ id: any, reason: string, message: string }` | It stopped growing with an error: {id, reason, message}. |
| `sf-list-feed-cancelled` | `{ id: any }` | The stream was stopped: cancel, wait stopped, the entry taken off, the feed replaced. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-list-feed>`, contract `smart.list-feed`, version `1.6.0` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Requires a host application connected through a port and may change in future releases. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a page region. The component sets its own name. Keyboard: `Tab`, `Enter`, `Space`, `↑`, `↓`, `Home`, `End`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-feed` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-feed` |

## See also

- [List](/en/smart/content/list/) — a list of actionable rows.
- [Reading position](/en/guide/functions/screen/reading-position/) — `SF.readingPosition`, the behavior underlying the feed.
- Recipe: [Mail and conversation list](/en/recipes/find/mail-chat-list/).
