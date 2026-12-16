---
title: "First paint"
description: "Show the page layout immediately with a server-rendered menu, skeletons for lists and tiles, and loading feedback on the button that started the work."
---

# First paint

An admin, mail, or chat page can open in a fraction of a second or take several seconds, depending on the network and data volume. Show users where the content will appear from the start and keep it stable as data arrives. Render the menu on the server for the first paint. Reserve the exact positions of lists and tiles with skeletons. Show refresh progress on the button that triggered it.

## Example

Choose a network speed to reload the News section. Its menu appears immediately. Data replaces the list and tile skeletons without moving the layout. Refresh shows progress on the button itself.

:::example {id="recipes/first-paint/overview" label="News" preview=sandbox log="sf-menu-navigate sf-empty-state-action" log_console=true log_open=false}
:::

## When to use it

| Scenario | Use |
|:---|:---|
| The shape of the incoming data is known, such as rows, tiles, or cards | Place a skeleton in the space the data will occupy. |
| Loading sometimes takes longer than 0.3 seconds | Include a skeleton in the first paint. |
| Data arrives in parts | Replace each part’s skeleton when that part is ready. |
| The server renders the menu and header | Show them in the first paint without skeletons. |
| A button started the action | Show `loading` on the button. |
| A small area has no predictable content shape, such as a file icon or “Preparing file…” line | Use a labeled spinner. |

Avoid a spinner that fills the page or section. It hides the layout, leaves users unsure how long to wait, and allows the whole screen to shift when the data arrives.

## States

:::example {id="recipes/first-paint/states" label="States" preview=sandbox}
:::

If loading takes over 10 seconds, add a line below the skeleton explaining the work, such as “Loading 12,400 records. This will take about a minute.”

## On phones

Collapse the menu into a button and give the list the full width. Keep the same skeleton. Open the example full screen and select a phone viewport.

:::example {id="recipes/first-paint/phone" label="Phone" preview=sandbox}
:::

## Density

In a compact admin list, give skeleton rows the same height as data rows and reduce both together.

:::example {id="recipes/first-paint/density" label="Density" preview=sandbox}
:::

## Messages

- A skeleton conveys loading through its shape. Omit the “Loading…” text.
- For a standalone spinner, add a small label in the supporting text color, such as “Preparing file…”.
- After 10 seconds, provide a status line beneath the skeleton, such as “Loading 12,400 records. This will take about a minute.”

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Menu | [Menu](/en/smart/navigation/menu/) | Server-rendered on first paint. No skeleton needed. |
| List skeleton using the list’s own loading state | [List](/en/smart/content/list/) | Set `loading`, provide the data in `items`, then clear `loading`. |
| Tile skeleton with the same dimensions as the tile | [Skeleton](/en/smart/feedback/skeleton/) | `kind="rounded"`, `width="100%"`, and `height` matching the tile (`var(--sf-e1)`) |
| Pulse | [Skeleton](/en/smart/feedback/skeleton/) | `animation="pulse"` (default) |
| Busy button | [Button](/en/smart/actions/buttons/) | `loading` |
| Spinner in a small area | [Spinner](/en/smart/feedback/spinner/) | `size="1/2"`, `label`, and adjacent text |
| Empty and error states | [Empty state](/en/smart/feedback/empty-state/) | `kind="first-use"`, `kind="error"` |

## Accessibility

- Mark the loading region as busy and hide the skeleton from screen readers.
- When data arrives, keep focus in place without making an announcement.
- A busy button announces that work is in progress. A spinner is a labeled status region.
- Stop the pulse when the system requests reduced motion.

## Guidelines

:::example {id="recipes/first-paint/do-dont" label="Guidelines" preview=sandbox}
:::

- **Match the skeleton to the data.** Reserve the expected number of rows at their final heights.
- **Render the menu on the server.** Use a row skeleton only for a menu fetched in a separate request.
- **Show button activity on the button.** Avoid a separate “Refreshing…” toast or adjacent spinner.

## Copy for AI

```html
<!-- SIMAI Framework recipe: First paint, release ui-1ed6b6c9a040.
Rules:
1. Render the menu and header on the server for the first paint. Do not use a skeleton for a server-rendered menu.
2. Start with sf-list loading. Assign items when the data arrives, then clear loading.
3. For tiles and cards, place sf-skeleton kind="rounded" width="100%" height="var(--sf-e1)" where each tile will appear. Set aria-busy="true" on the region and aria-hidden on the skeleton.
4. Use sf-button loading for work started by a button. Reserve a labeled sf-spinner for small areas with no predictable content shape. Avoid full-page and full-section spinners.
5. After 10 seconds, add a line beneath the skeleton describing the work and expected wait. -->
<sf-menu label="Admin sections" appearance="navigation" current="news"></sf-menu>
<div id="tiles" aria-busy="true">
  <div class="news-tile" aria-hidden="true">
    <sf-skeleton kind="text" size="2" width="40%"></sf-skeleton>
    <sf-skeleton kind="text" size="1/2" width="70%"></sf-skeleton>
  </div>
</div>
<sf-list id="news" loading label="News"></sf-list>
<script type="module">
  const news = document.querySelector('#news');
  const answer = await fetch('/api/news').then((response) => response.json());
  news.items = answer.items;
  news.removeAttribute('loading');
</script>
```

## Where it is used

- Larena admin sections, lists, and overview.
- Message lists and conversations in SIMAI Pro mail and chat.

## Implementation notes

The current list skeleton omits the icon space and second line, so a loading row is slightly shorter than a populated row.

## See also

- [Skeleton](/en/smart/feedback/skeleton/) and [Spinner](/en/smart/feedback/spinner/)
- [Empty state](/en/recipes/progress/empty-state/)
- [File uploads with progress](/en/recipes/progress/file-upload-progress/)