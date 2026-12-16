---
title: "Server data"
description: "Connect smart components to a host port, request data early, read page data through data-sf-source, handle host responses and conflicts, and display data states, streams, and approximate record counts."
---

# Server data

Data comes from the host application that contains the component, such as Larena, a Bitrix solution, or a chat application. A component requests operations using verbs from the framework vocabulary. A generated adapter translates those operations into requests to the host port.

## Port

A component that communicates with a host declares its port:

```json
"port": {"id": "simai.dataview-port", "version": "1.14",
         "contract": "contracts/ports/simai.dataview-port/1.14.0/port.json"}
```

- Actions use vocabulary verbs such as `refresh`, `save`, `delete`, and `load-more`.
- **The build generates one adapter per port.** The adapter translates verbs and their payloads into port intents, supplying `sequence`, the `query` object, `revisions` by record ID, and `action_id`. It translates port responses back into vocabulary responses.
- The adapter handles all port request construction for the component.
- The page passes the port through the base action `connect-port {port}`. Every smart element exposes it through `connectPort(port)` and stores the port on the instance.

```js
const orders = document.querySelector('#orders');
orders.connectPort({ port: window.app.dataViewPort });
```

### Ports inside assemblies

The runtime handles `connect-port` on an assembly. The assembly stores the port and passes it to every descendant part whose manifest declares the same port `id`, at any depth. Parts added later also receive it, including per-record roles, parts restored by `if`, and parts started when a container opens.

- The page passes each port once, to the top-level assembly.
- A part that never receives its port returns `unavailable` with reason `port-not-connected`.
- Rule reads operate on data. Port propagation takes place outside the rules.

The admin screen test has four parts with ports nested one or two levels inside assemblies. Without propagation, the page would need to connect each part individually.

Port intent names remain part of the versioned contract with the server. Renaming one to match a vocabulary verb would require a new major port version.

### Port declared on an element

A list normally waits for its code to load before requesting host data. On a cold page this can take several seconds, with the port response arriving later still. If the page knows the list’s initial request, declare the port directly inside the element using a JSON island:

```html
<sf-view id="list" aria-label="Catalog">
  <script type="application/json" data-sf-port>{
    "port": "simai.dataview-port",
    "version": "1.12.0",
    "url": "/admin/catalog/port",
    "capabilities": ["row-actions", "count-on-request"],
    "first": {"intent": "query.change",
              "payload": {"query": {"filters": {}, "search": "", "sort": [], "page": 1, "per_page": 20}}}
  }</script>
  …initial state of the element…
</sf-view>
```

| Field | Purpose |
|:---|:---|
| `port` | Required port ID. |
| `version` | Port version. The element rejects versions it does not support. |
| `url` | Port URL for the standard transport: a same-origin `POST {intent, payload, page}` with cookies and a JSON response. Without `url`, the page’s port registry supplies the port. |
| `capabilities` | Features the port supports. The element can render them before receiving a response, so its first render already has the final controls. |
| `first` | The element’s first call as `{intent, payload}`, omitting `sequence` and `reason`. For a product-specific transport, `body` supplies the request body as-is. |
| `connect` | Set to `false` to have Core start the call and let the page’s own adapter connect the port. |
| `csrf` | With `"meta:<name>"`, sends the content of `<meta name="<name>">` in the `X-CSRF-TOKEN` header. |

Core uses `SF.EarlyPort` to handle the declaration:

1. **Send the first call as soon as Core runs.** For elements in the initial page, the call starts by DOMContentLoaded, before any component code. Loader reads elements added later when it finds them.
2. **Connect the port.** Once the element is defined, Core passes the port through `connect-port` in the same task. This requires no page code. Core leaves an existing page-supplied connection in place.
3. **Deliver the early response once.** The element’s first call with that intent receives the early result only if the port ID, version, intent, and payload match, the call started less than 10 seconds ago, and the page was not restored from the back/forward cache. Payload comparison sorts keys and ignores `sequence` and `reason`. Otherwise, the element makes its normal request and aborts any early call still in flight. A failed early call is retried and never counts as an element failure.
4. **Load this element first.** Loader prioritizes its rule, its nested parts, and their dependencies. The base defines them in a separate batch.

The island stays in the DOM so the element can read the capabilities and initial request. Invalid JSON, a missing `port`, or a non-string `url` produces a console warning. The element then waits for the page to connect a port.

**Declare only a request the page knows.** Match the page size displayed by pagination and the sort and filters the server stores for the user. If a preference exists only in the browser, such as a page size in `localStorage`, omit `first`. A mismatch costs one extra request but never displays rows from a different query. In the test environment, rows appeared 0.3–0.7 seconds earlier on fast-4G with 4× CPU throttling, using a single host request.

A product with its own transport keeps its adapter. Set `"connect": false` in the island and supply `first.body` and `"csrf"` as needed. Core starts the call. Before sending a request, the adapter checks for an early response:

```js
SF.EarlyPort.register('simai.dataview-port', adapter); // an island without a URL uses this port

const early = SF.EarlyPort.take({port, version, url, intent, payload});
const answer = (early && await early) || await post(intent, payload);
```

For implementation details, see `docs/developer/early-port.md` in simai/ui-source.

### First response and background revalidation

The page can include the list’s first response in the HTML as a `first-answer` island on `sf-view`, using the port’s response format. The list then works even before the port connects.

- **Capabilities are available before the response** through the port declaration or `capabilities` alongside `first-answer`. The first render has the final layout, so revalidation does not rebuild the toolbar or rows.
- **Revalidation repeats the request embedded by the page.** It uses the original query rather than reconstructing it from the response.
- **An unchanged response leaves the DOM intact.** The component compares versions, or compares records, count, and columns when versions are absent.
- **A different response updates only changed records**, matching by `id` in one frame. The block stays mounted, with no intermediate skeleton.
- **Searches and filters preserve the record block’s height** while waiting. The previous records are dimmed and marked `aria-busy`. The content then changes in one frame.

Embedding the first response increases time to first byte if the server must fetch it. A 400 ms request adds 0.4 seconds. When the server does not already have the response, declaring the port can deliver the same rows sooner. On Larena’s storage page, rerendering during revalidation raised layout shift from 0.13 to 0.32. Background revalidation eliminates that additional shift.

**Unsolicited data.** A port can push a response chunk, a new message, or progress on a long-running task. The adapter delivers it to the component that holds the port. The component writes its values and reports the update through the stream events described below. The `change` event is reserved for user actions. Each push starts a turn with an empty chain of causes.

## Data source

In an assembly, the part assigned to the `source` role supplies data. The examples use the illustrative name `sf-source`. This tag is not shipped. The part takes `collection`, `query`, `filters`, `sort`, `page`, and `page-size`, queries the host through the port, applies only the newest response (`concurrency: latest` for reads), and computes the data state. It emits events for unsolicited data and stream activity.

| Source value | Assembly key | Meaning |
|:---|:---|:---|
| `items` | `items` | Records. |
| `total` | `total` | Record count. A value of `null` means it has not been counted yet. |
| `total-exact` | `total-exact` | `false` if `total` is approximate. |
| `has-more` | `has-more` | Whether more records are available. The source computes this value. |
| `state` | `state` | Data state. |
| `message`, `reason` | `message`, `reason` | Host message and reason code for any response other than `applied`. |

- `page` is a one-based page number and `page-size` is the number of records per page. Both are numbers, as supplied by `sf-pagination`. Cursor-based pagination reads the record key `cursor`.
- `sort` is a list of `[{key, direction}]`, with the primary column first, as returned by the data view port.
- A new query keeps the current page unless a rule returns the list to page one.

A component without the `network` side effect makes no network calls. It receives data through a source or host port.

## Page data: `data-sf-source`

Lists and search can fetch data on their own, without page code: the
`data-sf-source` attribute names a source on the server, and the component reads it in
the SIMAI Framework data format (`sf.data` 1.0). This works for
[`sf-list`](/en/smart/content/list/), [`sf-list-feed`](/en/smart/content/list-feed/),
[`sf-pagination`](/en/smart/navigation/pagination/), [`sf-tree`](/en/smart/navigation/tree/),
[`sf-menu`](/en/smart/navigation/menu/), [`sf-gallery`](/en/smart/content/gallery/),
and [`sf-search`](/en/smart/composite/search/).

```html
<meta name="sf-data-endpoint" content="/data">

<sf-list id="orders" label="Orders" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

- **Server URL**: the element's `data-sf-endpoint` attribute, otherwise the
  page's `<meta name="sf-data-endpoint">`. Requests are sent as `POST` to this
  URL.
- **The data code loads only with the attribute.** A page without `data-sf-source`
  does not download it and renders as before; data passed through properties and
  methods works as before.

### First batch in the page

The server can print the first response directly inside the element as an
island: `<script type="application/json" data-sf-data>`. It contains the request, its
`request_key`, the response, and the source description. The component uses the island once,
in place of the first request with the same key, and sends nothing. The island is only
read as JSON and is never executed; a component reads only its own
island, either inside itself or the one whose id its `data-sf-data` names.

```html
<sf-list label="Messages" data-sf-source="letters" data-sf-endpoint="/data">
  <script type="application/json" data-sf-data>
    {"request_key": "sq1:…", "request": {"format": "sf.data/1.0", "op": "read", "source": "letters"},
     "response": {"format": "sf.data/1.0", "answer": "applied", "locale": "ru",
       "records": [{"id": "m1", "subject": "December invoice", "from": "Accounting"}],
       "schema": {"revision": "s1", "fields": {"subject": {"type": "string"}, "from": {"type": "string"}}},
       "view": {"title_field": "subject", "columns": [{"field": "from", "role": "caption"}]},
       "page": {"size": 20, "has_more": false}, "echo": {"page": {"size": 20}},
       "cache": {"key": "sd1:…", "tags": ["src:letters"], "scope": "public"}}}
  </script>
</sf-list>
```

The server computes `request_key` according to the format rules; a list whose
first-read key differs ignores the island and asks the server.

### Which field shows what

A source record becomes a row, a menu item, a tree node, or a tile
by role: `title` is the name, `link` is the URL, `image` is the picture, plus `caption`,
`icon`, `badge`, and `description`.

- The source sets the roles in its own view (`view.title_field`,
  `view.columns[].role`).
- Without a view, the first `url` field becomes the URL, the first
  `file` field becomes the picture, and the first `string` field becomes the name.
- The page overrides any role with the attribute
  `data-sf-fields="title:name link:url image:photo"`. A role mapped to a field
  that is not in the schema is skipped.

### Pagination next to a list

`sf-pagination` with `data-sf-for="<id>"` follows the source of the element with that
id: it shows its pages, and navigation, “Show more”, and page size changes
read the same source. The first read of such a list is the pagination's
page: its `page-size` and its current page. A new query returns the
pagination to the first page. An element with its own `data-sf-source` ignores
the `data-sf-for` attribute.

### First read states

| Source state | What is shown |
|:---|:---|
| first page on its way | a loading indicator in place of the empty state: skeleton rows in `sf-list`, a row with a spinner in the feed, menu, tree, and gallery; `aria-busy` on the component |
| response without records | the regular [empty state](#empty-state), not an error |
| source unavailable (`unavailable`, network failure) | the error “Couldn't load …” with a “Retry” button |
| no access (`forbidden`) | “No access”, without retry |
| other refusal | the server's message, without retry |
| failure after records are already shown | the records stay; nothing new is shown |

“Retry” shows loading again and reads the same request. The component
reports the click with a `<tag>-retry` event; a `data-sf-source` source
retries the read itself, and without one the host repeats the request. Canceling the event
keeps the error.

The same states are available without a source: the host turns on loading
with the `loading` setting and the error with the `loadFailed({kind, text})` method, where
`kind` is `error` (with “Retry”), `no-access`, or `refused` (the `text` message).
The next data (`setItems`, `items`) clears the error.

`sf-pagination` without page data renders no pages: it does not know them, and a guess
would show a page that does not exist. If it follows another element, that element
shows the error and “Retry”.

### Search from a source

`sf-search` with `data-sf-source` answers itself from the source if the page
has not connected its own port:

- typed words are sent as `query.search`, and a late response is discarded;
- a record becomes a result by the same roles: `title`, `link`, `image`,
  `caption` (the path), `description` (a text snippet), `icon`, `badge`;
- the result kind comes from the `kind` role field (`data-sf-fields="kind:type"` or a role in
  the source view), otherwise from a `kind` field of type `string` or `enum`;
- if the source reports more records, an “All results” row leads to the
  `data-sf-more` URL with a `q=` query;
- filter groups appear only when the source supports `aggregate` and the
  page names the group field with the `data-sf-scope-field` attribute;
- recent queries are stored in the source's personal settings (`search_recent`)
  if the source supports `settings`; otherwise, in the same place as for the built-in
  search sources.

Search from a source has no popular queries, typo correction, preview, or
commands: those need your own search port
([Custom result source](/en/smart/composite/search/#custom-results-source)).

## Host responses

The host returns one of four responses to each request.

| Response | Meaning | Larena HTTP status |
|:---|:---|:---|
| `applied` | The operation succeeded. | 200 |
| `conflict` | The record has changed. The response supplies its current version. | 409 |
| `refused` | Permission denied or invalid data. The response gives a reason. | 422 |
| `unavailable` | The host did not respond or the capability is unavailable. | Other statuses, such as 503 |

The source translates host responses into data states. Reason comparisons treat hyphens and underscores as equivalent. For example, `access-denied` and `access_denied` represent the same reason because the reference host and Larena use different separators.

The waiting side records a fifth outcome locally:

- **`cancelled`** means the user stopped waiting, a newer run replaced the current run, or the instance was removed from the page. Cancellation skips `otherwise` and leaves the list state unchanged.
- The waiting side also supplies two reason codes: `busy` with `refused` when `drop` discards a request during an earlier run, and `timeout` with `unavailable` when the wait exceeds its `timeout`.

## Seven data states

The data state is always one of `idle`, `loading`, `ready`, `empty`, `error`, `refused`, or `unavailable`. The component displays each state itself.

| Host response | State |
|:---|:---|
| `applied` with records | `ready` |
| `applied` without records | `empty` |
| `refused` with no reason or an access reason (`forbidden`, `access_denied`, `scope_denied`, `*_access_denied`, `*_scope_denied`) | `refused` |
| `refused` with another reason, such as `query_invalid`, `sort_invalid`, `settings_invalid`, or `view_unknown` | `error` with the host’s `message`. The toolbar and query remain available. |
| `unavailable` (`collection_unavailable`, `capability-not-provided`) | `unavailable` |
| Network failure or HTTP 5xx | `error` |

:::diagram {engine=mermaid title="A request enters loading, then the host response selects one of five states. A new request or retry returns to loading."}
flowchart LR
    idle(["idle"]) -- "request" --> loading(["loading"])
    loading --> ready(["ready — records available"])
    loading --> empty(["empty — no records"])
    loading --> refused(["refused — access denied"])
    loading --> error(["error — invalid request or failure"])
    loading --> unavailable(["unavailable — host did not respond"])
:::

- `idle` means no request has been made. `loading` means the component is waiting for a response.
- “Loading more” combines `has-more` with a `load-more` operation in progress.
- If access to an open conversation is revoked, `refused` also clears the draft and unsent entries in the feed and message composer.

### Empty state

When a response arrives with nothing to display, data components use the same [empty state](/en/smart/feedback/empty-state/) block, `<sf-empty-state>`. A skeleton appears while the request is pending. Once the response arrives, records or an empty state replace it. The component selects the reason from the host response and the current search and filters. The application needs no extra configuration.

| Data state | Reason (`kind`) | Action |
|:---|:---|:---|
| `refused` | `no-access` | None |
| `error`, `unavailable` | `error` | “Retry” repeats the request. |
| `empty` with an active search or filters | `nothing-found` | “Clear search,” “Reset filters,” or “Clear search and filters,” depending on what is active. |
| `empty` without a search or filters | `no-data` | “Create” if the application allows creation. |

- **Full layout.** Tables, panels, and full pages use an icon, heading, explanation, and actions. The size follows the host. The heading is a semantic level-three heading by default. Set `heading-level` to change it.
- **Compact layout.** Menus, dropdowns, and search results use `layout="inline"` or `size="1/3"`. The layout takes one line at the height of a size-1/2 control, with no heading and at most one action link. For a `listbox` or `menu`, place it outside the list element so arrow-key navigation skips it.
- The default strings follow the page language, for example “Nothing here yet,” “Nothing found,” “Access denied,” and “Couldn’t load.”
- Screen readers announce “Nothing found” and errors politely. An error following a user action is announced immediately (`role="alert"`). Components that handle their own announcements set `live="off"` on the empty state.

## Changes and conflicts

Mutations receive the same four responses: `applied`, `conflict`, `refused`, or `unavailable`.

**Mutations** are verbs that change host data: `save`, `delete`, `create`, `rename`, `archive`, `restore`, `move`, `apply`, `submit`, `retry`, `attach`, `detach`, `answer`, `rate`, and `read`. Other verbs retrieve data or act locally. Never use `concurrency: latest` for a mutation. The host may already have applied the change when the request is aborted.

- Each mutation includes the record’s `revision` for compare-and-swap. Retries keep the **original** revision. Bulk mutations send `revisions` by record ID.
- `client-key` is the mutation’s stable identifier. Retrying with the same key identifies the same mutation. The source generates the key.
- **One revision per record.** Sections share the record revision. `group.load` returns the entire record’s revision, and `group.save` compares against it. Saving against an older revision returns `conflict` with the current one. The `simai.property-view-port` port and the `view` set’s `sf-view-properties` follow this contract. For a host without `group-load`, the component uses `record.load` once per revision. See [One record section](/en/guide/smart-components/first-paint/#one-record-section).
- A `conflict` response includes the current revision. If the port omits it, as data view port 1.12 does, the source reloads the list.
- A bulk conflict includes `conflicts [{id, current-revision}]`. A changed count is reported in `current-total`. Larena sends `conflicts` as an `{id: revision}` object. The source accepts either form.
- A `refused` response with `confirm_required` includes `confirm {summary, digest}`. After the `confirm` role responds, retry the mutation with `confirm: <digest>`. This also applies to bulk `apply`.

## Two response formats

The source accepts both response formats used by the ports:

```json
{"answer": "applied", "reason": null, "message": null,
 "data": {"records": [], "total": 1240, "total_exact": false, "has_next": true, "next_cursor": null}}
```

```json
{"answer": "conflict", "record": {"id": "42"}, "revision": "7", "errors": [], "reason": "stale", "message": "Record changed"}
```

The data view port uses the first format. The property view port uses the second, flat format. Data view requests include `sequence` and a `query` object, both filled in by the adapter.

## Streams

Streaming AI responses, file uploads, and long-running tasks share a lifecycle. The component holding the port emits the following events. Each carries the record’s `id`.

| Event | Label | Meaning |
|:---|:---|:---|
| `begun {id}` | Started | The stream started. The record’s `growing` flag is true. |
| `chunk {id, …}` | Chunk | More text arrived, or an upload or task reported `done` and `total`. |
| `completed {id}` | Completed | The entire stream finished successfully. |
| `failed {id, reason, message}` | Failed | The stream ended with an error. |
| `cancelled {id}` | Canceled | The user stopped the stream or the instance scope ended. |

:::diagram {engine=mermaid title="A stream starts, receives chunks, and ends exactly once with completed, failed, or cancelled"}
flowchart LR
    start(["begun"]) --> growing["Receiving chunks, growing is true"]
    growing -- "completed" --> done["Completed"]
    growing -- "failed" --> failed["Failed"]
    growing -- "cancelled" --> cancelled["Canceled"]
:::

- The start event is `begun`. The base element already uses `started` to mean the assembly has started that element.
- Exactly one of `completed`, `failed`, or `cancelled` ends the stream and sets `growing` to false. The list stays `ready` throughout. The growing record is marked `aria-busy`.
- An action such as `submit` or `attach` responds when the stream starts. Rules that depend on its end listen for `completed`, `failed`, or `cancelled`.
- `cancel {id}` asks the host to stop producing data. If the host lacks this capability, the component stops waiting, ignores subsequent chunks, and ends the stream locally with `cancelled`.
- Each chunk patches a record by ID. The record revision increases with every chunk, or the list declares `changes: content`. See [Large record sets](/en/guide/smart-components/entries/#large-record-sets).
- Each incoming chunk starts its own turn.

**Chat.** Chat distinguishes waiting for an assistant response from generating it. `stop {conversation, id?}` means “stop waiting.” After `applied`, the source stops displaying new chunks, the record receives `wait: stopped`, and the stream ends locally with `cancelled`. The server can still finish generating the reply. To stop generation itself, request `cancel {id}` through the `reply-cancel` port capability. The `wait` field accepts `delayed`, `stopped`, `network`, or `none`. A `null` value is treated as `none`.

## Approximate counts (“~N”)

When `total-exact: false`, display the host’s approximate count with a leading tilde, as in “~1,240 records.” An action on all records matching a filter requires a confirmed count, applied filters, and the `bulk-under-filter` capability. It cannot run while the count is approximate.

## See also

- [Assemblies](/en/guide/smart-components/assemblies/) explains how keys connect the source to the list.
- [Rules](/en/guide/smart-components/rules/) covers waiting for the host, branching on a response, and handling concurrent runs.
- [Names and vocabulary](/en/guide/smart-components/names/) describes verbs and their corresponding port intents.
