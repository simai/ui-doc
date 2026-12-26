---
title: "Reading position"
description: "Use SF.readingPosition to keep the reader’s place in a feed, log, or conversation and detect when a scroll edge is near."
---

# Reading position

A feed, log, or conversation can load history above the reader and receive new entries below. `SF.readingPosition` keeps the content being read in place. It lets a column follow new entries when the reader was already at the bottom and request another batch near an edge. [Feed](/en/smart/content/list-feed/) and [List](/en/smart/content/list/) use this behavior.

## Usage

```js
const {create, watchEdge, scrollerOf} = SF.readingPosition;

const position = create(scroller, {onStart: () => loadEarlier()});
scroller.addEventListener('scroll', () => position.check());

position.keep(() => column.prepend(earlier));   // history above, current reading position preserved
const follow = position.atEnd();
column.append(entry);
if (follow) position.toEnd();                   // follow the new entry only if already at the bottom
```

| Member | Behavior |
|:---|:---|
| `create(scroller, {nearEnd, nearStart, onStart})` | Creates a controller for one scrolling region. `nearEnd` is the distance in pixels that still counts as being at the bottom (default 96). `nearStart` is the distance from the top (default 240) at which to call `onStart`. |
| `watchEdge(sentinel, callback, {root, margin})` | Watches a marker at the edge and calls `callback` when it comes within `margin` (default `200px`). Returns a function that stops observation. |
| `scrollerOf(node)` | Returns the nearest vertically scrolling ancestor, or `null` if the page itself scrolls. Pass the result as `root`. |
| `NEAR_END`, `NEAR_START`, `EDGE_MARGIN` | Defaults of 96, 240, and `'200px'`, respectively. |

On the controller, `atEnd()` and `atStart()` check proximity to the edges. Use `keep(mutate)` to change content while preserving the visible position. Call `toEnd({instant, settle, then})` to scroll to the end on the next frame, smoothly unless `instant` is set. Call `check()` on scroll. Use `hold()` and `release()` to suspend and resume start-of-list notifications. The `element` property holds the scrolling region and can be reassigned.

## Availability

Available from Core as soon as `core.js` runs.

## Example

In the message column, add a new entry at the bottom. If you have scrolled up, your reading position stays the same. Add history at the top to prepend entries while keeping the current content in view. Scroll near the top to see `onStart` in the log.

:::example {id="guide/functions/reading-position" label="Reading position" preview=sandbox log_console=true}
:::

## Special cases

- A column that has not rendered yet counts as being at the end.
- `toEnd` scrolls smoothly unless the user has enabled `prefers-reduced-motion: reduce`, in which case it jumps immediately.
- After replacing a column, `toEnd({settle: true})` holds `onStart` for one frame so a temporary position at the top does not request older history.
- Each call to `check()` near the start invokes `onStart`. The caller tracks whether a request is already in flight.
- Without `IntersectionObserver`, `watchEdge` does nothing. Keep a “Show more” button available.

## See also

- [Feed](/en/smart/content/list-feed/) provides a feed with incremental loading.
- [List](/en/smart/content/list/) preserves the reader’s place during updates.
