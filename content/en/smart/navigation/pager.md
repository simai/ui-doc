---
title: "Pager"
description: "Link to neighboring pages or steps using documentation cards, article links, wizard steps, course lessons, or a record counter."
---

# Pager

:badge[sf-pager]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

A pager takes users to a neighboring item in a sequence, such as a documentation page, blog post, product, or administrative record. For a numbered list (1, 2, 3…), use [Pagination](/en/smart/navigation/pagination/). For stages in a process, use [Steps](/en/smart/navigation/steps/). For sections of one page, use [Table of contents](/en/smart/navigation/contents/).

## Example

:::example {id="smart-components/pager/overview" label="Two cards below a page" preview=sandbox log="sf-pager-navigate sf-pager-change" log_console=true log_open=false}
:::

The cards on this page link to documentation. The examples cancel navigation to keep you on the page. The log shows the `sf-pager-navigate` request.

## Markup

Supply either of two inputs.

- **Previous and next destinations.** Use `prev-href`, `prev-title`, `next-href`, and `next-title` for `cards` and `row`. The server renders ordinary links that work without JavaScript.
- **A list and its current position.** Use `items` for a list of `{id, title, href?}` entries and `current` for the zero-based index. The `counter` uses this form. The `cards` and `row` styles also read their destinations from the list when the individual destination attributes are absent.

```html
<sf-pager prev-href="/docs/install/" prev-title="Installation"
  next-href="/docs/fields/" next-title="Input fields"></sf-pager>

<sf-pager appearance="counter" current="2" total="240" list-href="/orders/?page=1" keys>
  <script type="application/json" data-sf-settings>
    {"items": [{"id": "1040", "title": "Request #1040"}, {"id": "1041", "title": "Request #1041"},
               {"id": "1042", "title": "Request #1042"}, {"id": "1043", "title": "Request #1043"}]}
  </script>
</sf-pager>
```

Pass `items` as a property or in a JSON island inside the element, as in the second tag. It is not an attribute.

The pager renders links, buttons, and position text, handles keyboard input, and requests permission before navigating. The page loads the next batch of records and opens the selected record.

## Variants

Set `appearance` to choose the layout. The Back and Next labels and the position text follow the page language.

### Cards

`appearance` • default `cards` • [attribute reference](#attributes)

Use `appearance="cards"` (default) for two cards below a documentation page: “‹ Back / title” and “Next › / title.” A missing destination still reserves its space, so the Next card stays in the second column on the first page.

:::example {id="smart-components/pager/first-page" label="Cards"}
:::

### Row

`appearance` • default `cards` • [attribute reference](#attributes)

Use `appearance="row"` below a blog post, news item, or product. Titles appear at opposite ends of a row, each taking up to two lines. On phones they stack. The direction is announced to screen readers and hidden visually.

:::example {id="smart-components/pager/row" label="Row"}
:::

### Counter

`appearance`, `total`, `has-next`, `list-href`, `keys` • [attribute reference](#attributes)

Use `appearance="counter"` for a record view with a position such as “‹ 3 of 240 ›.” Someone who opened a request from a list can move between neighboring requests without reopening the list.

- **Count the entire list.** Set `total` to the full record count and `current` to the open record’s position in it. Keep only loaded records in `items`. At the edge of the loaded batch, the pager still requests navigation. The `sf-pager-navigate` event carries the next record’s `index` and an empty `id`. Load the next batch and append it to `items`.
- **Unknown count.** Without `total`, the position reads “3 of many.” Next stays available while `has-next` indicates another record.
- **Keyboard.** Enable `keys` to navigate with `←`, `→`, `[`, or `]` when focus is outside an input field.
- **Back to the list.** Set `list-href` to the original list URL, preserving filters and page number. A low-emphasis “Back to the list” icon link appears before the arrows.

The example list has 240 requests, with the first 20 loaded. Navigate to request 1060 to load the second page.

:::example {id="smart-components/pager/counter" label="Counter" log="sf-pager-navigate sf-pager-change" log_open=false}
:::

### Size

`size` • default `1` • [attribute reference](#attributes)

Use `size` to choose `1` (default) or `1/2` from the size scale. Buttons, text, images, and card padding scale together.

:::example {id="smart-components/pager/sizes" label="Two sizes"}
:::

## Behavior

### Cards or pagination

Use a pager to move to a related page or adjacent record. For numbered pages of a long list with a page size selector, use [Pagination](/en/smart/navigation/pagination/). For a process, use [Steps](/en/smart/navigation/steps/). For image counters and dots, see [Gallery](/en/smart/content/gallery/) and [Carousel](/en/smart/content/slider/).

### Allowing navigation

Before any user navigation, including following a link, the pager emits a cancelable `sf-pager-navigate` request with `{direction, index, id, href}`. The `direction` is `prev`, `next`, or `go-to`. The `index` is the destination’s list position or `null` for a destination supplied by `prev-href` or `next-href`. Call `preventDefault()` to stay on the current record when it has unsaved edits, or to let the page handle navigation.

:::example {id="smart-components/pager/validation" label="Allowing navigation"}
:::

```js
pager.addEventListener('sf-pager-navigate', (event) => {
  if (form.dataset.dirty === 'true') event.preventDefault();
});
```

In `counter` mode, an item with `href` opens when the request is allowed.

### After navigation

When a user navigates within `items`, `sf-pager-change` reports `{previous, current, complete, item}`. Browser navigation through a link does not emit this event. Programmatic actions and externally assigned values do not emit it either.

### Actions

Use `prev()`, `next()`, and `goTo({index})` to navigate after the same cancelable request as a user press. These methods omit `sf-pager-change`. Each returns `applied` or `refused`. Navigation is refused at a boundary, for the current item, or if the request is canceled.

### Labels

Set `label` to name the navigation landmark. Its default name is “Adjacent pages.” Use `prev-label` and `next-label` to replace Back and Next.

### Appearance

The pager uses theme roles: `--sf-primary` for links, `--sf-on-surface-variant` for notes, `--sf-surface-card` for cards, and `--sf-outline-variant` for card borders (`--sf-primary-outline` on hover).

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-pager-gap` | `var(--sf-ui-1--text-space-x)` | Space between parts |
| `--sf-pager-card-background-color` | `var(--sf-surface-card)` | Card fill |
| `--sf-pager-card-border-color` | `var(--sf-outline-variant)` | Card border |
| `--sf-pager-card-radius` | `var(--sf-radius--ui)` | Card corner radius |
| `--sf-pager-link-color` | `var(--sf-primary)` | Titles in cards and rows |
| `--sf-pager-meta-color` | `var(--sf-on-surface-variant)` | Direction labels and position text |

### First paint

Cards and rows are links defined by string settings. Their snapshot matches the server-rendered markup, works before JavaScript loads, and reserves the same space. The counter reserves space from its settings and truncates its single line of position text with an ellipsis.

## Accessibility

- The component renders a `<nav>` named by `label`.
- Links have `rel="prev"` and `rel="next"`. Their names include the direction and title.
- The position text is a polite live region. Screen readers announce the new position after navigation.
- Counter icon buttons are named “Previous record” and “Next record.” The icon link is named “Back to the list.”
- If a button becomes disabled at the end of the list, focus moves to the other button.
- `keys` leaves arrow keys in input fields alone and ignores keys already handled by another component. Arrows reverse on a right-to-left page.
- Transition animations stop when `prefers-reduced-motion` is enabled.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `appearance` | string | `cards` | `cards`, `row`, `steps`, `course`, `counter` | Cards show Back and Next titles on a documentation page. A row shows adjacent article titles up to two lines each, stacked on phones. A counter shows a record’s position across all pages, with `total`, `has-next`, keyboard shortcuts, and `list-href`. Two legacy modes remain available until 2027-01-01 (journal entry `value-pager-steps-course-retired`): `steps` shows Back, “Step 2 of 5,” and Next in a wizard (use `sf-wizard` for the wizard itself), and `course` shows lesson dots and the next lesson, with no product implementation. Image counters and dots belong to `sf-gallery` and `sf-slider`. |
| `size` | string | `1` | `1/2`, `1` | The ladder rung: the buttons take it, and the text lines, the pictures and the card insets follow it |
| `prev-href` | string | empty | — | The previous page's address (cards, row). With a title, the side is a plain link a server prints, which works without the script |
| `prev-title` | string | empty | — | The previous page's title (cards, row). Without prev-href and prev-title the side is taken from items, else it stays empty and keeps its place |
| `next-href` | string | empty | — | The next page's address (cards, row) |
| `next-title` | string | empty | — | The next page's title (cards, row) |
| `total` | integer | `0` | 0 or greater | Total records across all pages. The counter displays a position such as “3 of 240.” The zero-based `current` is relative to the entire list. When the user moves beyond the loaded `items`, the navigation request carries the index so the host can load that page. With 0, the count follows the length of `items`, or stays unknown with `has-next`. |
| `has-next` | boolean | false | — | Without `total`, indicate that another record follows. The counter displays “3 of many” and keeps Next enabled while true. |
| `list-href` | string | empty | — | Original list URL, including filters and page number supplied by the host. Adds a “Back to the list” icon link before the arrows. |
| `label` | string | empty | — | Navigation landmark name. Defaults to “Adjacent pages” in English. |
| `prev-label` | string | empty | — | Label for backward navigation. Defaults to “Back” in English. |
| `next-label` | string | empty | — | Label for forward navigation. Defaults to “Next” in English. |
| `done-label` | string | empty | — | Label for completing the final step or lesson. Defaults to “Done” in English. |
| `keys` | boolean | false | — | ArrowLeft and ArrowRight on the page move to the previous and the next item (mirrored on a right-to-left page), and for counter [ and ] as well, unless focus is in a field or a key was taken by another component. For the counter view |
| `current` | integer | `0` | 0 or greater | The place of the current item in items, from 0 |
| `complete` | boolean | false | — | The walk is finished: the last step was done or the course passed (steps, course) |
| `items` | array | `[]` | — | Ordered pages, steps, lessons, or records with `{id, title, href?, meta?}`. The `current` index identifies the position. Pass a property or server-rendered JSON island. Use `meta` for a lesson note such as “6 minutes.” |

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
| `prev()` | object | Moves to the previous item. It asks sf-pager-navigate first and is refused when a page cancels it; it sends no change, as a value set from outside is not reported (§8). Refused on the first item |
| `next()` | object | Moves to the next item; on the last step or lesson it finishes the walk (direction finish, complete true). It asks sf-pager-navigate first and sends no change (§8). Refused when there is nothing further or a page cancels the request |
| `goTo(args: object)` | object | Moves to the item at index (clamped to items) after the same request, without a change event; refused for the current item or when a page cancels |

### Events

Events fire on the element and bubble. Event names use the [shared vocabulary](/en/guide/smart-components/names/). For base element events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-pager-navigate` | `{ direction: "prev" \| "next" \| "finish" \| "restart" \| "go-to", index: number\|null, id: string\|null, href: string\|null }` | A person asked for another page, step or record: a request a page cancels to keep the current one (a step not valid yet) or to go there itself. index is the target's place in items (the current one for finish), null on a side given by prev-href/next-href; after a link's request the browser follows the link |
| `sf-pager-change` | `{ previous: number, current: number, complete: boolean, item: object\|null }` | The fact after a move in items that a person made (a press, a key, a side from items): the previous and the current place, whether the walk is finished, and the current item. The actions and a value set from outside send none (§8) |

### About the component

| | |
|:---|:---|
| Tag | `<sf-pager>`, contract `smart.pager` version `1.4.7` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. May change in future releases. Documented and tested in its own scenario, with product verification pending. |
| Before the code loads | The server reserves space with a block skeleton (`data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Named navigation landmark. `Tab` moves through links and buttons. `Enter` or `Space` activates a button. `Enter` follows a link. With `keys`, `←` and `→` navigate to adjacent records. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/pager` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-pager` |

## See also

- [Pagination](/en/smart/navigation/pagination/) navigates a list by page number.
- [Steps](/en/smart/navigation/steps/) shows process stages without navigation buttons.
- [Table of contents](/en/smart/navigation/contents/) links to sections on one page.
