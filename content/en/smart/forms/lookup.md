---
title: "Lookup"
description: "Search for people or items by name using results supplied by the site. Selected items appear as chips."
---

# Lookup

:badge[sf-input-lookup]{variant=outline scheme=on-surface size=1/2} :badge[1.19.2]{variant=outline scheme=on-surface size=1/2}

A lookup lets users type a name, browse results with an avatar, name, and caption, and select one or more values. Each selected value appears as a removable chip. The site handles search, so the underlying list can be any length.

## Example

Add group members by typing a letter, selecting a person, or removing a chip. The limit is three people. The example log shows events.

:::example {id="smart-components/lookup/overview" label="Members" preview=sandbox log_console=true log_open=false}
:::

Give the field a label and a form name. The site supplies the options.

```html
<sf-input-lookup label="Participants" name="members" multiple></sf-input-lookup>
```

## When to use it

- **Search a long list of people or items**, such as members, assignees, customers, or products that are easier to find by name than by scrolling.
- **Server-side options.** The site handles each search request when the page does not have the whole list.

## When to use another component

- **Up to seven known options.** Show them without search using [radio buttons](/en/smart/forms/radio/) or a [dropdown](/en/smart/navigation/dropdown/).
- **Free-form text.** Use a [text field](/en/smart/forms/inputs/) when users enter their own values.
- **Independent choices.** Use a [checkbox](/en/smart/forms/checkbox/).

## Common tasks

### Label help

`help` • [Reference](#attributes)

`help` adds a help button after the label without increasing its height. Clicking it opens optional guidance. Its accessible name includes the label, for example “More about observers.” Use `hint` for persistent help below the field.

:::example {id="smart-components/lookup/help" label="Help button beside the label"}
:::

### Single or multiple values

`multiple`, `max-items` • [Reference](#attributes)

Without `multiple`, selecting a row immediately sets the value and closes the list. The field shows the selected name and a clear button. Select an assignee in the example.

:::example {id="smart-components/lookup/single" label="Assignee"}
:::

With `multiple`, selected values appear as chips in selection order and the list stays open, as in the [example](#example). `max-items` limits the count. An extra selection is rejected and a message such as “Maximum 3” appears below the list.

### Server-side search

`provider`, `min-length`, `max-results`, `exclude` • default `min-length="2"` • [Reference](#attributes)

The site handles search through `provider`. The example delays responses like a server. Use the sample queries shown in the demo to see a list with more than five matches and a Show more row, an empty list, an error with Retry, or an unavailable search. To prevent self-invitation, the example excludes Anna Petrova using `exclude`.

:::example {id="smart-components/lookup/provider" label="Search the site" preview=sandbox log_console=true log_open=false}
:::

```js
const lookup = document.querySelector('sf-input-lookup[name="invitees"]');
lookup.provider = async (query, {cursor, limit, signal}) => {
  const response = await fetch(`/api/people?q=${encodeURIComponent(query)}&cursor=${cursor ?? ''}&limit=${limit}`, {signal});
  return response.json(); // {items, nextCursor} or {status: 'unavailable'}
};
```

| `provider` response | What the user sees |
| :--- | :--- |
| `{items}` | Matching rows, or “No results” for an empty list |
| `{items, nextCursor}` | Rows and Show more. The next call receives `cursor`. |
| `{status: 'unavailable'}` | A neutral “Search unavailable” message |
| error | An error message and a Retry button |

- Below `min-length` characters, the list shows how many to enter and sends no request.
- After the `debounce` delay (120 ms), the component calls `provider`. It cancels the previous call using `signal` and discards late responses.
- `max-results` specifies the requested page size. Receiving that many rows does not guarantee another page. Use `nextCursor` to indicate more results.
- `exclude` removes values from every response, such as the current user or existing members. The component applies the filter.

For a short fixed list, supply all options in `options`. The component searches locally without `provider`, as in the other examples on this page. Set `options` and `exclude` as properties or as JSON inside a child `<script type="application/json" data-sf-settings>`. Set `provider` as a property only.

### Recent choices on focus

`suggest` • [Reference](#attributes)

With `suggest`, focusing an empty field sends an empty query and displays the site’s response, such as recent choices or frequent options. Without `suggest`, an empty field prompts the user to type the minimum number of characters.

While search is pending, previous rows stay visible with less emphasis. If the response takes longer than one second, a “Searching…” indicator appears below them. Matching parts of names and captions use medium font weight.

:::example {id="smart-components/lookup/suggest" label="Recent choices on focus" preview=sandbox log_console=true log_open=false}
:::

### Create a record

`create` • [Reference](#attributes)

With `create`, a final “Create …” row appears when neither the results nor the selection exactly matches the query. Selecting it dispatches `sf-input-lookup-create` with the text. The application creates the record and responds through `detail.respond()` with either a new item, which the field selects like any other row, or an error shown below the list. `create="email"` offers “Add address …” only for an email address.

In the example, type “urgent” and select the create row. The application rejects “u” because it is shorter than two letters.

:::example {id="smart-components/lookup/create" label="Tags with creation" preview=sandbox log="input change sf-input-lookup-create" log_console=true log_open=false}
:::

```js
tags.addEventListener('sf-input-lookup-create', (event) => {
  event.detail.respond(api.createTag(event.detail.text)); // {value, label} or {error}
});
```

### On phones

Below the `lg` breakpoint, the list opens in a sheet above the page, with search at the top, results below, and a Done button to close it. Use the [example](#example) frame’s preview control to try a phone width.

## Appearance

### Appearance

`appearance` • default `bordered` • [Reference](#attributes)

The appearance adapts the field to its surface, as for a [text field](/en/smart/forms/inputs/#appearance).

:::example {id="smart-components/lookup/appearance" label="Appearances"}
:::

### Size

`size` • default `1` • [Reference](#attributes)

Match the size to the other form fields. Each size has the same height as the corresponding text field and button.

:::example {id="smart-components/lookup/sizes" label="Sizes"}
:::

## States

### Error

`required`, `invalid`, `error-message` • [Reference](#attributes)

`required` prevents submission without a selection. The error below the field explains what to choose.

:::example {id="smart-components/lookup/state-error" label="Field with an error"}
:::

### Read-only

`readonly` • [Reference](#attributes)

Read-only selections remain visible and are submitted, but search and remove buttons are unavailable.

:::example {id="smart-components/lookup/state-readonly" label="Read-only"}
:::

### Disabled

`disabled` • [Reference](#attributes)

A disabled field cannot search or change and is omitted from form submission.

:::example {id="smart-components/lookup/state-disabled" label="Disabled field"}
:::

## Working with code

### Value and events

`value` • [Class reference](#events)

- A single value is `{value, label}` or `null`.
- Multiple selection (`multiple`) returns a list of `{value, label}` in selection order, or an empty list when nothing is selected.
- An item can include `caption` (caption) and `avatar` (`{src}` or `{initials}`). The selected item retains them, so rendering a chip requires no additional request.
- The form submits values only, either once or as one entry per selection. Labels are omitted.

This is the same value shape used by a lookup field in the [properties panel](/en/sets/view/properties/).

| Event | When it fires |
| :--- | :--- |
| `input`, then `change` | The user changes the value by selecting, removing a chip, or pressing `Backspace` in an empty search field. |
| `sf-input-lookup-create` | The user selects the Create row. Respond through `detail.respond()`. |

`detail` contains `{value, item, action}`, where `action` is `added`, `removed`, or `replaced`. Typing a query does not count as changing the value. Programmatic value changes, form resets, and browser restoration do not dispatch events. The log below the [example](#example) shows these events.

```js
const members = document.querySelector('sf-input-lookup[name="members"]');
members.addEventListener('change', (event) => {
  console.log(event.detail.action, event.detail.value);
});
```

## Accessibility

- The search field is a `combobox` with `aria-expanded`, `aria-controls`, and `aria-activedescendant`. The list is a `listbox`, with `option` rows that use `aria-selected`.
- Arrow keys navigate results. `Home` and `End` move to the first and last rows, and `Enter` selects. The first `Escape` closes the list, the second clears the query, and `Backspace` in an empty field removes the last chip.
- The field is one `Tab` stop. `←` and `→` navigate chips. `Delete` and `Backspace` remove a chip. A screen reader announces the chip name, position, and action, for example “Anna Petrova, 1 of 3, Delete to remove.”
- A polite live region (`role="status"`) announces search status, no matches, errors, and limits.
- The border, height, and text match a [text field](/en/smart/forms/inputs/) of the same size.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | The field ladder, as sf-input's (1/3, 1/2, 1, 2, 3): the frame, the padding and the text of the same size; the chips stand on the field's text line, the rows' pictures a rung below. |
| `width` | string | empty | empty, `short`, `medium`, `long` | Width for the expected value: `short` for 20 characters (`--sf-field--width-short`, dates, numbers, codes), `medium` for 28 (names, phone numbers), or `long` for 44 (paths, emails, addresses). Width is capped by the container and scales with text size and density: 160/224/352 px with 16 px text or 140/196/308 px in compact layouts and on phones. Empty uses the full container width. |
| `appearance` | string | `bordered` | `bordered`, `filled` | How the field looks: a bordered box or a filled one, sf-input's two boxes. |
| `label` | string | empty | — | The visible name of the field; it names the search box and the list. Without it the host's aria-label does. |
| `placeholder` | string | empty | — | Shown in the search box while it is empty. |
| `hint` | string | empty | — | The line under the field; it describes the search box. |
| `help` | string | empty | — | Help text behind the sf-help-mark button after the label. The mark uses the label’s size, one step below the value, without increasing the label row height. Its name includes the subject (“More about &lt;label>”). Empty omits the mark. |
| `name` | string | empty | — | The form name: one entry with the chosen value, or one entry per chosen value when multiple. Only the values are sent, never the labels. |
| `multiple` | boolean | false | — | Several items, shown as removable chips in the order chosen; the list stays open after a choice. Without it a choice is the value and closes the list. |
| `chips` | string | `wrap` | `wrap`, `row` | Multiple selection only. `wrap` displays all chips on as many lines as needed for forms. `row` keeps one line and a “+N” chip for overflow, suitable for filters, tables, and record panels. Activating “+N” or focusing the field expands all chips. Leaving the field collapses them. |
| `max-items` | number | `0` | — | Multiple only: the most items that may be chosen. A choice past it is refused with a visible line; 0 is no cap. |
| `min-length` | number | `2` | — | The fewest characters the provider is asked with; below it the list shows the hint and nothing is asked. Inline options are searched at any length. |
| `suggest` | boolean | false | — | Allow an empty search query on focus. The field immediately calls provider with '' and displays the result, such as recent or frequent choices. min-length 0 has the same effect. Without either, an empty provider-backed field shows the minimum-length hint. |
| `max-results` | number | `20` | — | The limit the provider is asked for, and the most items one answer shows. |
| `debounce` | number | `120` | — | Milliseconds the field waits after the last key before it asks the provider. |
| `maxlength` | number | `0` | — | The most characters the search box takes; 0 is no limit. |
| `create` | string | empty | — | Provisional value names. Offer to create the typed value. A bare attribute or "item" adds a Create row when no result or selection exactly matches the query. "email" offers Add address only for an email address. Choosing the row dispatches sf-input-lookup-create with the text. The application responds using detail.respond() with a new item to select or an error announced in a polite live region. An absent attribute or "false" omits the row. |
| `required` | boolean | false | — | The form is not sent while nothing is chosen (value-missing). |
| `disabled` | boolean | false | — | Not searched, not changed, not focusable and not sent with the form; a disabled fieldset does the same. |
| `readonly` | boolean | false | — | The chosen items are shown and sent, but not changed: no search, no remove buttons. |
| `invalid` | boolean | false | — | The page's verdict: the error look and aria-invalid, with error-message under the field. |
| `error-message` | string | empty | — | Shown in place of the hint while invalid. |
| `aria-label` | string | empty | — | The field's accessible name when it has no visible label; it names the search box and the list. |
| `options` | list | `[]` | — | A complete short list, `[{value, label, caption?, avatar?, icon?}]`. The component searches it locally without calling provider. Set as a property or via data-sf-settings JSON. Matching text in the name or caption uses medium weight. |
| `exclude` | list | `[]` | — | Values left out of every answer and of the inline options (the reader, the current members); the component filters them. A property, or the data-sf-settings island. |
| `provider` | object | `null` | — | Search function, set as a property only. The async function (query, {cursor, limit, signal}) returns {items: [{value, label, caption?, avatar?: {src} \| {initials}, icon?, match?: {label?, caption?: [[start, end]]}}], nextCursor?, notice?} or {status: 'unavailable'}. Use notice for an application message below results, such as “Showing the first 20. Refine your search.” A thrown error or rejected promise shows an error. The component aborts the previous request via signal and discards late results. Returned match ranges highlight matching parts of names and captions in medium weight. For local options, the field finds the matches itself. |
| `value` | object | `null` | — | Single: {value, label} or null. Multiple: a list of {value, label} in the order chosen, [] when nothing is. A chosen item keeps its caption and avatar. Set from code (or the value attribute as JSON; a bare value is read against the options) it says nothing. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `template` | string | `default` | — | Template variant name. |
| `root-class` | string | empty | — | Classes added to the root element the component draws. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
| :--- | :--- | :--- |
| `search(query: string)` | boolean | Puts a query in the search box and searches it as typing does, at once (no debounce), opening the list. Returns false while disabled or read-only. |
| `retry()` | boolean | Repeats the last call to the provider, with its query and cursor, as the Retry button does. Returns false when there is nothing to repeat. |
| `close()` | boolean | Closes the list and drops a search still running; the query stays. |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `input` | `{ value: object, item: object, action: string }` | The value changed: a choice, a chip removed, Backspace in the empty search box. Sent before change, with the same detail; the search box's own input does not leave the host. |
| `change` | `{ value: object, item: object, action: string }` | The value changed by the person, once per choice or removal, as a select's: detail.value is the new value, detail.item the item chosen or removed, detail.action added, removed or replaced. A value set from code, a form reset and a restore say nothing. A created item says created: true beside the action. |
| `sf-input-lookup-create` | `{ text: string, kind: "item" \| "email", respond: string }` | The user chose the create row. detail.text contains the trimmed input and detail.kind is item or email. Call detail.respond(answer) immediately or later, passing a result or promise. A new item {value, label, caption?, avatar?, icon?} is selected like a row and dispatches input and change with action added or replaced and created true. Return {error: message}, an Error, or a message to announce an error politely, defaulting to “Could not create.” While awaiting the response, the row prevents duplicate creation. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-input-lookup>`, contract `smart.input-lookup` version `1.19.2` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | A block skeleton reserves the component’s space while its code loads. The server writes `data-sf-skeleton="block"`. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a combobox. Supply a label or `aria-label`. Typing searches. `↓` opens the list and moves down, `↑` moves up, and `Home` and `End` move to the beginning and end of the open list. `Enter` selects a row and closes the list in single-selection mode. `Esc` closes the list, and a second `Esc` clears the query. `Backspace` in an empty search field removes the last chip. `Tab` moves through chip removal buttons and out of the field. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-lookup` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-lookup` |

## See also

- [Dropdown](/en/smart/navigation/dropdown/) for a short fixed list without search.
- [Text field](/en/smart/forms/inputs/) for an input of the same size and appearance.
