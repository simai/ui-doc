---
title: "Names and shared vocabulary"
description: "Smart component tag names, families, and the name registry. The simai.smart-vocabulary vocabulary defines record screen roles, keys, verbs and labels, data terms, event naming patterns, and dated aliases."
---

# Names and shared vocabulary

Components and events follow shared naming rules. Verbs, keys, and data terms come from `simai.smart-vocabulary` 1.1.5. The same action has the same name across components, so Studio and host ports can use the same vocabulary.

## What a tag name tells you

- A tag goes from general to specific: `sf-[set]-<family>[-<variant>]`. **Put the family before the variant**, as in `sf-button-icon`, `sf-input-date`, `sf-menu-context`, `sf-header-page`, and `sf-view-table`.
- The **family** identifies the kind of part, such as `button`, `input`, `menu`, `header`, `view`, or `slider`. The main member takes the family name alone, as in `sf-button`, `sf-input`, `sf-menu`, and `sf-view`. Other members add a variant. For example, the button family includes `sf-button`, `sf-button-icon`, `sf-button-copy`, and `sf-button-close`.
- Add the **set** before the family only when the component belongs exclusively to that set, as in `sf-admin-menu`, `sf-chat-threads`, and `sf-chat-composer`. Shared parts omit the set name.
- A standalone part can form a one-word family of its own, such as `sf-modal` or `sf-tabs`. Parts with a similar role, such as breadcrumbs, steps, and pagination, can belong to different families.
- Use settings to change a part’s appearance. A table with a different appearance is still `sf-view-table`.
- Use at most three words after the prefix.

## What to leave out of a tag name

| Omit | Reason | Use instead |
|:---|:---|:---|
| Appearance or layout terms such as compact, horizontal, dark, or big | Settings and templates control these features. | Use `sf-admin-menu` with `compact` instead of `sf-admin-menu-compact`. |
| Location or product names such as `larena`, `bitrix`, `simai`, or screen names | A component can move between screens and products. | Name the component for its purpose. |
| `--`, `__`, or `.` | Class-based markup uses these forms for modifiers and elements, as in `.sf-menu--compact`. | Separate words with single hyphens. |
| Version numbers | The manifest records the version. | Use the `version` field. |

## Families, prefixes, and the registry

- The manifest names the component family, for example `"family": "menu"`. The catalog, documentation, and Studio group components by family so all menus appear together regardless of their tag names.
- **SIMAI Framework and all SIMAI [component sets](/en/sets/) share the `sf-` prefix.**
- **Each family has one owner.** A set declares its families, such as `admin`, `chat`, `mail`, or `view`, in its set descriptor. The shared registry rejects duplicate family claims and names that are already taken. See [Names in component sets](/en/sets/names/).
- **Shared parts belong in SIMAI Framework.** A part needed by more than one set moves into the Framework as a shared smart component. Sets can then use it to build their screens.
- A component first developed for a product can move into a set or SIMAI Framework under an `sf-` name, with its old name retained as a dated alias. For example, `sf-chat-composer` originated in UI Chat and moved into the `chat` set.
- A [partner or project package](/en/guide/smart-components/packages/) uses its own prefix. The `sf-` prefix is reserved.
- The name check uses `naming-words.json`, distributed with the standard, to identify prohibited product, location, and appearance terms.
- Within an assembly, parts are identified by **roles**, such as `search`, `list`, and `source`. Role names are local to the assembly and independent of tag names.

## Roles on a record screen

A record screen can be a Larena admin section, a chat window, or a mailbox. Each product uses the roles it needs.

| Role | Responsibility | Current examples |
|:---|:---|:---|
| `source` | Requests host data through a port using `collection`, `query`, `filters`, `sort`, and `page`. Applies only the newest response (`concurrency: latest`), computes the data state, and emits events for unsolicited updates and streams. | Data view, property view, and chat ports |
| `search` | Supplies the text query. | Table and admin menu search |
| `filter` | Sets conditions on records. | Table filters |
| `list` | Displays records, opens a single record, and selects multiple records. | `sf-view-table`, `sf-view`, `sf-chat-threads` |
| `pagination` | Provides the page, page size, and bulk action bar. | `sf-pagination` |
| `feed` | Displays new items at the bottom and loads earlier ones on request. | `sf-list-feed` |
| `record` | Displays and edits one record. | `sf-view-properties` |
| `actions` | Provides commands for selected items or an individual record. | Toolbar and row actions |
| `composer` | Creates a new record. | UI Chat input |
| `confirm` | Requests confirmation before a change and responds with a digest. | `sf-confirm-change` |
| `navigation` | Shows the current location and lets the user switch sections. | `sf-admin-menu` |

## Screen data keys

| Key | Type | Label | Usual owner |
|:---|:---|:---|:---|
| `query` | string | Search text | search |
| `filters` | object | Filter | filter |
| `sort` | List of `[{key, direction}]`. Direction is `asc` or `desc`, with the primary column first. | Sort order | list. A user change is a request. The host writes the order. |
| `sort-hint` | object | Sort hint | source |
| `page` | number, starting at 1 | Page | pagination. A new query preserves the page unless a rule on `data.query` resets it to the first page. Cursor-based navigation reads the record’s `cursor` key. |
| `page-size` | number | Records per page | pagination |
| `items` | list | Records | source |
| `total` | number or null | Record count | source |
| `total-exact` | boolean | Exact count | source |
| `has-more` | boolean | More available | source |
| `state` | state | State | source |
| `capabilities` | list | Capabilities | source. A control appears only when the host declares the capability. |
| `selected` | string | Record ID | list |
| `selection` | list of strings | Record IDs | list |
| `record` | object | Record | source |
| `address` | string | Address | source |
| `saved-view` | `{id, layer, target}` | Saved view | list. Layers are `package`, `shared`, and `personal`. The standard reserves the name `view`. |
| `settings` | `{layer, …}` | Settings | list |
| `draft` | object | Draft | composer or record |
| `unread` | number | Unread | source |
| `caption` | string | Caption | source |
| `message` | string | Server message | source |
| `reason` | string | Reason | source |

For keys on an individual record, see [Entries: Rows and nodes](/en/guide/smart-components/entries/).

## Event names

- Requests use `<tag>-<verb>`. Events reporting a completed action use `<tag>-<verb>ed`. Include the **component tag**, as in `sf-view-properties-close`, `sf-view-table-apply`, `sf-chat-threads-open`, and `sf-view-properties-saved`. When a tag changes, its events are renamed with it. The component also dispatches the old names after the new ones until the old tag’s expiration date. Partner components use their own tags, as in `acme-map-pick`.
- Declare the verb in the manifest, for example `close` or `saved`. The build derives the DOM name.
- Stream events retain their names. For example, `chunk` reports something that has happened even though the verb is not in the past tense (`sf-message-log-chunk`).
- Role names such as `list` and `record` are local to the manifest and Studio. DOM event names use tags so the host developer can find the component by searching the code.
- Omit colons and the `-intent` suffix.
- Events supplied by a shared trait take the trait name, as in `sf-field-reset` with `tag` in `detail`.
- Components that use a host port receive results in the host response. Dispatch an additional event reporting the result only when a page script needs it.

## Verbs

A request uses a verb such as “delete.” A completed event reports something that has already happened. The shared vocabulary defines the following names:

| Verb | Payload | Label | Port intent |
|:---|:---|:---|:---|
| `open` | `{id}` | Open | `record.open`, `conversation.open`, `view.open` |
| `open-full` | `{id}` | Open full view | `list.open`; without a port — using `address` |
| `close` | `{reason, unsaved}`, cancelable | Close | — |
| `cancel` | — or `{id}` for a stream | Cancel | —. In a panel, use `close {reason: cancelled}`; for a stream, ask the host to stop writing (`reply-cancel` on the chat port) |
| `toggle` | `{id?}` | Toggle | — |
| `expand` | `{id}` | Expand | `tree.expand` |
| `select` | `{ids}` | Select | — |
| `refresh` | — | Refresh | `query.change` |
| `count` | — | Count | `query.count` |
| `load-more` | `{direction: after or before, parent?}` | Show more | `query.change`, `tree.expand {cursor}`, `history.older` |
| `save` | `{id?, values, revision}` | Save | `record.mutate {action_id: edit}`, `group.save`, `record.save` and others |
| `delete` | `{ids, revisions}` | Delete | `record.mutate {action_id: delete}`, `record.delete` and others |
| `targets` | `{id}` | Get move targets | `node.targets` |
| `create` | `{kind?, parent?}` | Create | `view.create_record`, `record.create`, `conversation.create` |
| `rename` | `{id, title}` | Rename | `conversation.rename` |
| `archive` | `{ids}` | Archive | `conversation.archive` |
| `restore` | `{ids}` | Restore | `conversation.archive` (turn off) |
| `move` | `{ids, parent, before, revisions}` | Move | `tree.move_targets` |
| `apply` | `{action, scope: entry, selection or filter, ids?, revisions?}` | Apply | `bulk.apply_selected`, `bulk.apply_under_filter` |
| `reset` | — | Reset | — |
| `query` | `{query}` — the entire query: filters, search, sort order, and page | Change query | `query.change` |
| `navigate` | `{id, href}` | Navigate | navigation via `admin-navigation-port` |
| `download` | `{id}` | Download | file download |
| `rejected` (completed event) | `{files, reason}` | Rejected | —. The component rejected the file before writing it. |
| `submit` | `{values, client-key}` | Submit | `message.send` |
| `retry` | `{key}` | Retry | `message.retry`, `file.retry` |
| `read` | `{id}` | Mark as read | `message.read` |
| `rate` | `{id, value, reason?}` | Rate | `message.rate` |
| `attach` | `{files}` | Attach | file upload |
| `detach` | `{id or key}` | Detach | file removal |
| `answer` | `{accepted, digest?}` | Answer | `proposal.decide` |
| `settle` | `{id, answer, record?}` | Settle record | —. The host’s response to a record change. |
| `minimize` | — | Minimize | — |
| `reset` on a field | `{tag, value, inherited-value, name}`, event `sf-field-reset`, cancelable | Reset to inherited value | — |

`refresh` rereads data. `retry` repeats a single change with the same key. See [Changes and conflicts](/en/guide/smart-components/data/#changes-and-conflicts) for verbs that change host data and the payload each change carries.

AI responses, file uploads, and long-running tasks share the stream events `begun`, `chunk`, `completed`, `failed`, and `cancelled`. See [Streams](/en/guide/smart-components/data/#streams) for their order.

## Component-specific verbs

A component can declare its own event verb when the shared vocabulary lacks one with the required meaning. Declare the verb in the manifest and supply its label. Validation rejects synonyms of existing verbs. Use the past tense (`-ed`) for completed events and the base verb for requests. Render lifecycle notifications such as `ready` and `update` are outside the component interface.

| Previous name | New name |
|:---|:---|
| `sf-table-query-intent` | `sf-view-table-query` |
| `sf-table-tree-toggle`, `sf-table-tree-more` | `sf-view-table-expand`, `sf-view-table-load-more` |
| `sf-table-tree-intent` | `sf-view-tree` |
| `sf-table:column-settings-change` | `sf-view-table-save {kind: columns}` |
| `sf-sortable-intent` | `sf-sortable-move` |
| `sf-tree:activate`, `sf-tree:selection-change` | `sf-tree-open`, `sf-tree-select` |
| `sf-menu:navigate` | `sf-menu-navigate` |
| `sf-download-file:click` | `sf-file-download-download` |
| `sf-file-upload:select`, `:remove`, `:reject` | `sf-file-upload-attach`, `-detach`, `-rejected` |
| `sf-file-upload:file-complete`, `:file-error`, `:complete` | `sf-file-upload-completed {id}` (end of stream), `-failed {id, reason}`, `-finished` |
| `sf-image-field:reject`, `:remove` | `sf-input-image-rejected`, `-detach` |
| `sf-code-input:complete` | `sf-input-code-completed` |
| `sf-hide-show:change`, `sf-theme-change` | `change` |
| `drawer:snap` | `sf-drawer-snapped {point}` |
| `drawer:ready`, `drawer:update` | removed without replacement |
| `sf-admin-menu-intent` | `sf-admin-menu-<verb>` based on `detail.intent` |
| `sf-chat-send`, `sf-chat-stop` | `sf-chat-composer-submit`, `sf-chat-composer-stop` — named after the composer tag |

Chat uses the additional verbs `check` and `stop`, and the record field `wait`. These follow `simai.chat-port` 1.0.0. The request `stop {conversation, id?}` means “stop waiting.” The allowed values of `wait` are `delayed`, `stopped`, `network`, and `none`.

## Data terms

Event payload fields and action parameters use shared glossary terms as labels. Studio uses these terms to match fields to parameters:

Text, search text, number, record count, exact count, yes/no, date, value, record ID, record IDs, record, records, state, page, sort order, sort hint, filter, view, settings, capabilities, address, message, messages, server message, reason, conversation, conversations, file, files, user, draft, record key, version, submission, deleted, unread, caption, parent, position, has children, expanded, more available, checked, form name, inherited value, inherited, change source, disabled, read-only, field error, current record, selected items, allowed actions, editable, level, path, cursor, settle record, close reason, unsaved changes, user response, saved view, message code, direction, records per page.

## Aliases for previous names

**Tags.** The [update guide](/en/guide/connection/updating/) lists the November 2026 tag renames, including `sf-table` to `sf-view-table` and `sf-datepicker` to `sf-input-date`. A previous tag works until **2027-01-01** and logs its replacement in the console.

**Language keys.** Use hyphenated keys such as `pages-label` and `show-more-text` in language files and in `SF.language.register()`. Until **2026-12-01**, `sf-pagination` also accepts previous camelCase keys such as `pagesLabel`. On other components, a previous key has no effect on the text.

**Shadows.** Shadow names describe elevation, as in `shadow-raised` and `--sf-shadow-overlay`. The previous numbered names work until **2027-01-01**. See [New shadow names](/en/guide/connection/updating/#new-shadow-names) for the mapping.

**Events and keys in the first migration (October 2026).** When a component family adopts the new names, the compatibility layer dispatches the new event first, followed by its dated aliases. They share one `detail` object and a single cancellation. Each alias has a `since` and a `remove_after` date. After the latter date, the alias is considered `expired`.

| Item | Details |
|:---|:---|
| Total renames | 72: 52 resolved, 10 already in SIMAI Framework, 8 outside the original plans and resolved through the vocabulary, and 2 removed without replacement |
| Same `detail` | 61 retain the payload. Another 8 add fields, and 3 split one previous name into multiple events. |
| Cancelable | 12. Canceling either name cancels both. |
| `since` | 2026-10-26 |
| `remove_after` | 2026-12-01. Allow at least 30 days and remove aliases on the first day of the month. |

The ui-admin, bx-simai.main, bx-simai.property, and Larena hosts listen for 16 previous names in total. Notify the hosts before the aliases expire. `populated` remains an alias for `ready`.

Keys and stream events also have dated aliases (`since` 2026-10-27, `remove_after` 2026-12-01). The source and table read either form. Use the new form in manifests.

| Previous form | New form |
|:---|:---|
| `view` key | `saved-view` |
| Sort entry `{field, dir}` | `{key, direction}` |
| `page` object `{number, size}` | Numeric `page` and `page-size` |
| `page` object `{cursor}` | Record key `cursor` |
| Stream event `started` | `begun` |

Names outside the record screen vocabulary include `sf-updated`, `sf-after-render`, `sf-region-load`, `sf-props-change`, and `sf-notification`. Typing indicators, presence, read receipts, and reactions are reserved. A long-running task reports progress through its stream as `chunk {id, done, total}`. There is no `progress` event.

**Spinner dimensions in pixels.** Until 2026-12-01, `<sf-spinner>` reads `width`, `height`, `stroke-width`, and `dot-radius`. The class-based spinner reads `data-width`, `data-height`, `data-stroke-width`, and `data-dot-radius`. The corresponding constructor parameters are `width`, `height`, `strokeWidth`, and `dotRadius`. A spinner using any of these renders in pixels and appears in `SF.deprecations.list()`. Use a size step with `size` or the class `sf-loader--size-…`.

**Names outside manifests.** On `<sf-admin-menu>`, `setHostPort` is an alias for `connectPort`. The previous `sf-host-port-request` event, to which the page responded with a port, and the `base_revision` field for `baseRevision` in menu settings events remain available until 2026-12-01. Until the same date, `data-sf-drawer-container` is read as `data-sf-overlay-container` (change log entry `attribute-overlay-container`).

**Retiring component.** `<sf-theme-generator>` works until **2027-01-01**. Use the [color input](/en/smart/forms/color/#brand-color) with `<sf-input-color variant="brand">` on the Appearance screen or `variant="theme"` in the site header. Its `change` event carries the same `theme`, `variables`, and `css` as the generator events. On the generator itself, `sf-theme-generator-change` and `sf-theme-change` are previous names for `change`. The names `sf-theme-generator-apply` and `sf-theme-apply` identify `sf-theme-generator-committed`. These event aliases remain available until 2026-12-01.

### Message feed: `sf-message-log`

The `pro` package’s `<sf-message-log>` is the previous name of the [feed](/en/smart/content/list-feed/), `<sf-list-feed>`. The following aliases work until 2027-01-01 and are recorded in `SF.deprecations`. The console reports the first `<sf-message-log>` on the page once.

| Previous name | Feed name |
|:---|:---|
| `<sf-message-log>` | `<sf-list-feed>` |
| `messages` | `items` |
| `setMessages(messages, {hasMore})` | `setItems(items, {hasMore})` |
| `prependMessages(messages, {hasMore})` | `prependItems(items, {hasMore})` |
| `renderMessage(message, context)` | `renderItem(entry, context)`; in `context`, use `feed` in place of `log` |
| `announceMessage(message, context)` | `announceItem(entry, context)` |
| `sf-message-log-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` | `sf-list-feed-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` |
| `setHasMore(value)` | setting `has-more` (`hasMore`) |
| `isNearBottom()` | `isAtLatest()` |
| `cl-message-log` | `cl-list-feed` |
| `--sf-message-log-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` | `--sf-list-feed-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` |

The feed also dispatches each event under its previous name with the same `detail`. One call to `preventDefault()` cancels both. Earlier aliases remain available until 2026-12-01: `sf-message-log-load-earlier` maps to `-load-more`, message fields `pending` and `author_name` map to `growing` and `author-name`, and `remove(id)` maps to `detach(id)`. Update page styles targeting `.sf-message-log`, `.sf-message-log__*`, and `--sf-message-log--*` to use `.sf-list-feed`, `.sf-list-feed__*`, and `--sf-list-feed--*`.

### Previous names by component

The tables below come from the manifests for release `ui-22467e65a6a9` and its packages and are updated with those manifests. The last column gives the cutoff date for the previous name, where specified. The status column describes compatibility and deprecation reporting. Use the first column in new markup.

#### `<sf-accordion>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-accordion-toggle` | `sf-accordion:toggle` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-admin-menu>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-admin-menu-refresh` | `sf-admin-menu-intent` | Supported as an alias | — |

#### `<sf-alert>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `appearance` | `variant` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status` | `type` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="clear"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `sf-alert--error` | `sf-alert--danger` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `sf-alert--neutral` | `sf-alert--clear` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| method `dismiss()` | `close()` | Supported as an alias | — |

#### `<sf-alert-bar>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `items.level="error"` | `items.level="danger"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `sf-alert-bar--error` | `sf-alert-bar--danger` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `--sf-alert-bar-error-background-color` | `--sf-alert-bar-danger-background` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-avatar>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `hue` | `tone` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `tone="pink"` | `tone="rose"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `hue="pink"` | `hue="rose"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `tone="purple"` | `tone="violet"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `--sf-avatar-offline-background-color="var(--sf-on-surface-variant)"` | `--sf-avatar-offline-background-color="var(--sf-surface-place)"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `--sf-avatar-offline-overlay="none"` | `--sf-avatar-offline-overlay="linear-gradient(var(--sf-on-surface-disabled) 0 0)"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `heading` | `title` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-avatar-group>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `sf-avatar-group--size-1/4` | `sf-avatar-group--size-xs` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `sf-avatar-group--size-1/3` | `sf-avatar-group--size-sm` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `sf-avatar-group--size-1/2` | `sf-avatar-group--size-md` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `fields` | `data` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-badge>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `appearance` | `type` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status` | `scheme` — only the values `info`, `success`, `warning`, `error` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `icon-start` | `icon-left` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `icon-end` | `icon-right` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `sf-badge--error` | `sf-badge--danger` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `icon-only` | `compact` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `sf-badge--icon-only` | `sf-badge--compact` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `appearance="tonal" (or no appearance: tonal is the default)` | `appearance="main" (with a colour other than error)` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-breadcrumbs>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-breadcrumbs-press` | `sf-breadcrumb-click` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-button>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `appearance` | `type` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `icon-start` | `icon-left` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `icon-end` | `icon-right` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `sf-button--link` | `sf-button--ghost` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `appearance="link"` | `appearance="ghost"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="danger"` | `status="error"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `status="danger"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `height` | `spacing` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface"` | `scheme="on-surface-variant"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `sf-button--danger` | `sf-button--error` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `sf-button--ghost` | `sf-button--link` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface"` | `scheme="secondary"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `sf-button--on-surface` | `sf-button--secondary` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `sf-button--tonal sf-button--on-surface` | `sf-button--surface` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-button-copy>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `appearance="ghost"` | `appearance="link"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-button-copy-copied` | `sf-copy` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-button-copy-copy-failed` | `sf-copy-error` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-button-copy-copied` | `sf-copy-button-copied` | Supported as an alias | — |
| event `sf-button-copy-copy-failed` | `sf-copy-button-copy-failed` | Supported as an alias | — |

#### `<sf-button-icon>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `appearance` | `type` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `kind` | `variant` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="danger"` | `status="error"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface-variant"` | `scheme="secondary"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-chat-composer>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-chat-composer-submit` | `sf-chat-send` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-composer-stop` | `sf-chat-stop` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-composer-attach` | `sf-chat-files` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-composer-detach` | `sf-chat-action` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-chat-interlocutor>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-chat-interlocutor-select` | `sf-chat-interlocutor` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-chat-message>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-chat-message-retry` | `sf-chat-action` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `display` | `view` | Supported as an alias | 2026-12-01 |

#### `<sf-chat-threads>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-threads-open` | `sf-thread-list-select` | Supported as an alias | — |
| event `sf-chat-threads-restore` | `sf-thread-list-unarchive` | Supported as an alias | — |
| event `sf-chat-threads-apply` | `sf-thread-list-action` | Supported as an alias | — |
| event `sf-chat-threads-toggle` | `sf-thread-list-view` | Supported as an alias | — |
| event `sf-chat-threads-create` | `sf-thread-list-create` | Supported as an alias | — |
| event `sf-chat-threads-open` | `sf-thread-list-open` | Supported as an alias | — |
| event `sf-chat-threads-rename` | `sf-thread-list-rename` | Supported as an alias | — |
| event `sf-chat-threads-archive` | `sf-thread-list-archive` | Supported as an alias | — |
| event `sf-chat-threads-restore` | `sf-thread-list-restore` | Supported as an alias | — |
| event `sf-chat-threads-apply` | `sf-thread-list-apply` | Supported as an alias | — |
| event `sf-chat-threads-load-more` | `sf-thread-list-load-more` | Supported as an alias | — |
| event `sf-chat-threads-toggle` | `sf-thread-list-toggle` | Supported as an alias | — |

#### `<sf-chat-window>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-chat-window-open` | `chat-port:open` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-load-more` | `chat-port:older` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-submit` | `chat-port:send` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-retry` | `chat-port:retry` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-save` | `chat-port:edit` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-delete` | `chat-port:delete` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-read` | `chat-port:read` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-rate` | `chat-port:rate` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-retry` | `chat-port:file-retry` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-answer` | `chat-port:decide` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-check` | `chat-port:check` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-stop` | `chat-port:stop` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-create` | `chat-port:create` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-rename` | `chat-port:rename` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-archive` | `chat-port:archive` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-select` | `chat-port:interlocutor` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-open` | `chat-window:view` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-load-more` | `chat-window:more` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-query` | `chat-window:search` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-pin` | `chat-window:pin` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-attach` | `chat-window:attach` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-detach` | `chat-window:detach` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-open` | `chat-window:files` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-chat-window-delete` | `chat-window:file-remove` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-checkbox>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `invalid` | `error` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-confirm>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status` | `destructive` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| Adds `state="waiting"` and the `waiting-text` attribute | Existing states: `open`, `pending`, `accepted`, `declined`, `expired` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-confirm-change>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| Adds `state="waiting"` and the `waiting-text` attribute | Existing states: `open`, `pending`, `accepted`, `declined`, `expired` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-confirm-change-answer` | `sf-change-confirm-accept` | Supported as an alias | — |
| event `sf-confirm-change-answer` | `sf-change-confirm-decline` | Supported as an alias | — |
| event `sf-confirm-change-expired` | `sf-change-confirm-expire` | Supported as an alias | — |
| event `sf-confirm-change-answer` | `sf-change-confirm-answer` | Supported as an alias | — |
| event `sf-confirm-change-expired` | `sf-change-confirm-expired` | Supported as an alias | — |

#### `<sf-contents>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `layout="sheet"` | `layout="compact"` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-drawer>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `size="1/2"` | `size="small"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `size="1"` | `size="medium"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="large"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `placement="inline-start"` | `placement="left"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `placement="inline-end"` | `placement="right"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-drawer-open` | `drawer:before-open` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-drawer-opened` | `drawer:after-open` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-drawer-close` | `drawer:before-close` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-drawer-closed` | `drawer:after-close` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-drawer-snapped` | `drawer:snap` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-dropdown>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `appearance` | `type` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `appearance="bordered"` | `appearance="outlined"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `appearance=band fill="--sf-surface-container-low (8)"` | `appearance=band fill="--sf-surface-container (12)"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `change` | `sf-dropdown:change` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-field-reset` | `sf-field:reset` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-editor-inline>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-editor-inline-input` | `sf-inline-edit-input` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-editor-inline-change` | `sf-inline-edit-commit` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-editor-inline-cancel` | `sf-inline-edit-cancel` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-editor-inline-input` | `sf-inline-editor-input` | Supported as an alias | — |
| event `sf-editor-inline-change` | `sf-inline-editor-change` | Supported as an alias | — |
| event `sf-editor-inline-cancel` | `sf-inline-editor-cancel` | Supported as an alias | — |

#### `<sf-editor-overlay>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-editor-overlay-apply` | `sf-composition-overlay-action` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-editor-overlay-change` | `sf-composition-overlay-edit` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-editor-overlay-select` | `sf-composition-overlay-select` | Supported as an alias | — |
| event `sf-editor-overlay-apply` | `sf-composition-overlay-apply` | Supported as an alias | — |
| event `sf-editor-overlay-insert` | `sf-composition-overlay-insert` | Supported as an alias | — |
| event `sf-editor-overlay-move` | `sf-composition-overlay-move` | Supported as an alias | — |
| event `sf-editor-overlay-change` | `sf-composition-overlay-change` | Supported as an alias | — |
| event `sf-editor-overlay-open` | `sf-composition-overlay-open` | Supported as an alias | — |

#### `<sf-empty-state>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `heading` | `title` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-file-download>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `file-type` | `icon` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-file-download-request` | `sf-download-file:click` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-file-download-request` | `sf-download-file-download` | Supported as an alias | — |
| event `sf-file-download-retry` | `sf-download-file-retry` | Supported as an alias | — |
| event `sf-file-download-request` | `sf-file-download-download` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-file-download-request` | `sf-download-file-request` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-file-download-cancel` | `sf-download-file-cancel` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-file-preview>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `kind` | `type` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `file-size` | `size` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `kind="auto"` | `kind="default"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `target=""" (default, same tab)"` | `target="_blank (default)"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-file-preview-download` | `sf-file-preview:download` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-file-preview-detach` | `sf-file-preview:remove` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `file-name` | `name` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-file-upload>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `size="1/2"` | `size="1/3"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-file-upload-finished` | `sf-file-upload:complete` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-file-upload-attached` | `sf-file-upload:file-add` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-file-upload-completed` | `sf-file-upload:file-complete` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-file-upload-failed` | `sf-file-upload:file-error` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-file-upload-rejected` | `sf-file-upload:reject` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-file-upload-detach` | `sf-file-upload:remove` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-file-upload-retry` | `sf-file-upload:retry` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-file-upload-attach` | `sf-file-upload:select` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-form>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `fields[].width="short"` | `fields[].width="s"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `fields[].width="medium"` | `fields[].width="m"` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-gallery>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `lightbox-class` | `root-class` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `dots-type="primary-container"` | `dots-type="primary-dark"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `change` | `sf-change` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-gallery-closed` | `sf-close` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-gallery-opened` | `sf-open` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `backdrop-blur` | `blur` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| — | `modal-id` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `text` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `arrows` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `dots` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `thumbs` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `space-between` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `speed` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `button-type` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `button-size` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `dots-type` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `dots-size` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `thumbs-class` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `thumb-class` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `slide-class` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `inline-class` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `overlay` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `show-header` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `show-close` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `close-on-esc` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `close-on-overlay` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `preserve-scroll-gap` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `position` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `fullscreen` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `width` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `height` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `blur-type` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `overlay-class` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `close-class` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `surface-class` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `surface-padding` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `panel-class` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `header-class` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `body-class` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `content-class` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `footer-class` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |
| — | `getModal()` | Retired: has no effect, logged in `SF.deprecations` | 2026-12-01 |
| — | `getInlineSlider()` | Retired: has no effect, logged in `SF.deprecations` | 2026-12-01 |
| — | `getLightboxSlider()` | Retired: has no effect, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-header-page>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-header-page-toggle` | `sf-page-header-star` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-header-page-toggle` | `sf-page-header-toggle` | Supported as an alias | — |

#### `<sf-header-site>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `collapse <step> fit: from the step up the bar fits its row in the C372 order` | `collapse <step>: the nav's sf-menu moves sections into “More” by itself, the tools stay whole` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-header-site-open` | `sf-site-header-open` | Supported as an alias | — |
| event `sf-header-site-opened` | `sf-site-header-opened` | Supported as an alias | — |
| event `sf-header-site-close` | `sf-site-header-close` | Supported as an alias | — |
| event `sf-header-site-closed` | `sf-site-header-closed` | Supported as an alias | — |

#### `<sf-help-mark>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-help-mark-opened` | `sf-help-mark-open` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-help-mark-closed` | `sf-help-mark-close` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-icon>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `type="outlined"` | `type="rounded"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `type="outlined"` | `type="sharp"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `type="outlined"` | `type="shape"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3""` | `size="1"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/2""` | `size="2"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1""` | `size="3"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (14 has no ladder step; 16 is the smallest)"` | `size="1/2"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (12 has no ladder step; 16 is the smallest)"` | `size="1/3"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/4" (12, kept)"` | `size="1/4"` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-input>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `appearance` | `type` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-field-reset` | `sf-field:reset` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `invalid` | `error` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `icon-start` | `left-icon` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `text-end` | `right-text` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-input-code>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-input-code-completed` | `sf-code-input:complete` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-input-code-completed` | `sf-code-input-completed` | Supported as an alias | — |
| `invalid` | `error` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-input-color>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-field-reset` | `sf-field:reset` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-input-country>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `fixed-country` | `multi-country="false"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `fixed-mask` | `use-country-masks="false"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `hide-code` | `show-code="false"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `eager-flags` | `lazy-flags="false"` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-input-date>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `icon-start` | `left-icon` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `size` | `input-size` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `appearance` | `input-type` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `change` | `sf-datepicker-change` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `change` | `sf-change` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-input-image>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-input-image-attach` | `sf-image-field:select` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-input-image-detach` | `sf-image-field:remove` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-input-image-rejected` | `sf-image-field:reject` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-input-image-attach` | `sf-image-field-attach` | Supported as an alias | — |
| event `sf-input-image-detach` | `sf-image-field-detach` | Supported as an alias | — |
| event `sf-input-image-library` | `sf-image-field-library` | Supported as an alias | — |
| event `sf-input-image-rejected` | `sf-image-field-rejected` | Supported as an alias | — |
| `invalid` | `error` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-input-lookup>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-input-lookup-create` | `sf-lookup-create` | Supported as an alias | — |

#### `<sf-input-quantity>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-field-reset` | `sf-field:reset` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-input-quantity-remove` | `sf-quantity-remove` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `invalid` | `error` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-input-textarea>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `appearance` | `type` | Accepted for compatibility | — |
| event `sf-field-reset` | `sf-field:reset` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `spell-check` | `spellcheck` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `invalid` | `error` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-language>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `labels="code"` | `compact` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `shrink="code": code and arrow while data-shrunk` | `the code trigger never shrinks` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-list>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `sf-pagination appearance="more"` | `has-more` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| — | `requestMore()` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `moreFailed()` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `sf-list-load-more` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-list-attention>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `data-sf-density` | `size` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-list-description>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `.sf-list-description-empty in --sf-on-surface-not-set` | `.sf-list-description-empty in the label's colour` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-list-item>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `kind` | `type` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-list-item-open` | `sf-list-item-activate` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-list-timeline>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `data-sf-density` | `density` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-mail-library>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-menu>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `appearance="rail"` | `appearance="compact"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `sf-menu--rail` | `sf-menu--compact` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `first-level="rail"` | `appearance="rail"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-menu-navigate` | `sf-menu:navigate` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-menu-toggle` | `sf-menu:toggle` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-menu-context>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `entries.status="danger"` | `entries.status="error"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-menu-context-select` | `sf-context-menu-select` | Supported as an alias | — |
| event `sf-menu-context-change` | `sf-context-menu-change` | Supported as an alias | — |
| event `sf-menu-context-changed` | `sf-context-menu-changed` | Supported as an alias | — |
| event `sf-menu-context-reset` | `sf-context-menu-reset` | Supported as an alias | — |
| event `sf-menu-context-open` | `sf-context-menu-open` | Supported as an alias | — |
| event `sf-menu-context-opened` | `sf-context-menu-opened` | Supported as an alias | — |
| event `sf-menu-context-close` | `sf-context-menu-close` | Supported as an alias | — |
| event `sf-menu-context-closed` | `sf-context-menu-closed` | Supported as an alias | — |
| event `sf-menu-context-search` | `sf-context-menu-search` | Supported as an alias | — |
| event `sf-menu-context-tab` | `sf-context-menu-tab` | Supported as an alias | — |
| — | `position` | Legacy: read for compatibility, logged in `SF.deprecations` | — |
| — | `tooltip` | Legacy: read for compatibility, logged in `SF.deprecations` | — |
| — | `tabs` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-modal>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `sf-modal--position-center` | `sf-modal--positon-center` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-left` | `sf-modal--positon-left` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-right` | `sf-modal--positon-right` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-inline-start` | `sf-modal--positon-inline-start` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-inline-end` | `sf-modal--positon-inline-end` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-top` | `sf-modal--positon-top` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-bottom` | `sf-modal--positon-bottom` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-modal-closed` | `modal:after-close` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-modal-minimized` | `modal:after-hide` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-modal-opened` | `modal:after-open` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-modal-expanded` | `modal:after-show` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-modal-close` | `modal:before-close` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-modal-minimize` | `modal:before-hide` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-modal-open` | `modal:before-open` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-modal-expand` | `modal:before-show` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-modal-content-upload` | `modal:before-content-upload` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-modal-content-uploaded` | `modal:after-content-upload` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `backdrop-blur` | `blur` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `minimizable` | `hide` | Supported as an alias | 2026-12-01 |
| `dismissible` | `unclose` | Supported as an alias | 2026-12-01 |

#### `<sf-pager>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `appearance="sf-wizard"` | `appearance="steps"` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-pagination>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `appearance="field"` | `appearance="(none)"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `appearance="more"` | `top` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-pagination-apply` | `sf-action-apply` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-pagination-action-change` | `sf-action-change` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-pagination-action-for-all-change` | `sf-action-for-all-change` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-pagination-count` | `sf-count-request` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-pagination-change` | `sf-page-change` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-pagination-size-change` | `sf-page-size-change` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-pagination-selection-clear` | `sf-selection-clear` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-pagination-load-more` | `sf-show-more` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| — | `bottom` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `top-class` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `bottom-class` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `pages-label` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `total-label` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `selected-label` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `selected-count` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `page-sizes` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `show-page-size` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `show-actions` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `actions` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `action` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `action-apply-text` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `show-action-for-all` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `action-for-all` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `action-for-all-label` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `actions-label` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `action-choose-label` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `actions-region-label` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `clear-selection-label` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-size-change` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-selection-clear` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-action-change` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-action-for-all-change` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-apply` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-popover>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `surface-role` | `role` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-profile-picker>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-profile-picker-select` | `sf-profile-select` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-profile-picker-create` | `sf-profile-create` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-profile-picker-rename` | `sf-profile-rename` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-profile-picker-delete` | `sf-profile-delete` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-profile-picker-reset` | `sf-profile-reset` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-progress-bar>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `status` | `tone` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="primary"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `text-position="top"` | `text-position="bottom"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `text-position="inline-end"` | `text-position="right"` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-ring>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="(no status)"` | `status="primary"` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-run>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `look="row"` | `look="compact"` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-scale>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `status` | `tone` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="primary"` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-radio>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `invalid` | `error` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-resizer>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-resizer-resize` | `sf-resize` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-segmented>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `appearance="track"` | `appearance="segmented"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `appearance="buttons"` | `appearance="default"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `height` | `spacing` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `change` | `sf-button-group-change` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Supported as an alias | — |

#### `<sf-settings>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `head = search (48 / 40 / 40), close in the checks' column` | `head 45 / 41 / 37, close 8 px past the checks` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-skeleton>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `kind` | `variant` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-slider>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `dots-type="primary-container"` | `dots-type="primary-dark"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `change` | `sf-slide-change` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-slider-range>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `value-display` | `label="none\|text\|tooltip"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `precision` | `decimals` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `change` | `sf-range-slider-change` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `change` | `onSliderChange` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `prefix-text` | `prefix` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| — | `text-position` | Legacy: read for compatibility, logged in `SF.deprecations` | — |

#### `<sf-sortable>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-sortable-move` | `sf-sortable-intent` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-spinner>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `kind` | `variant` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `size` | `width` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `size` | `height` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `size` | `stroke-width` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `size` | `dot-radius` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `kind="arc"` | `kind="breathing"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `kind="arc"` | `kind="comet"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `kind="arc"` | `kind="dots"` | Supported, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-steps>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `items.state="done"` | `items.state="completed"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `items.state="ahead"` | `items.state="default"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `items="items as JSON [{label, state}]"` | `items="label::flag\|label"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `items[i].state = "error"` | `error-step` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-steps-change` | `sf-step-change` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| — | `separator-icon` | Legacy: read for compatibility, logged in `SF.deprecations` | — |

#### `<sf-switch>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-field-reset` | `sf-field:reset` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-tabs>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `type="underline"` | `type="full"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `scheme="(none)"` | `scheme="outline"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `scheme="(none)"` | `scheme="link"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-tabs-change` | `sf-tab-change` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| — | `scheme` | Retired: has no effect, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-tag>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `kind` | `type` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status` | `type` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `kind="default"` | `kind="quantity"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `height` | `spacing` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `sf-tag--appearance-outline` | `sf-tag--appearance-surface` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| `kind="checkbox"` | `kind="(none) as a toggle"` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-tag-close` | `close` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-tile-metric>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-toast>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `status` | `type` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="default"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `status="info"` | `status="primary"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `sf-toast--neutral` | `sf-toast--default` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `sf-toast--info` | `sf-toast--primary` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-tooltip>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `appearance` | `type` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-tree>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `selection="one"` | `selection="single"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `selection="many"` | `selection="multiple"` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-tree-select` | `sf-tree-selection-change` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-tree-move` | `sf-tree-records-drop` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-tree-attach` | `sf-tree-files-drop` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-tree-open` | `sf-tree-item-click` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-tree-toggle` | `sf-tree-item-toggle` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-tree-item>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `kind` | `type` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| event `sf-tree-item-open` | `sf-tree-item-click` | Supported, logged in `SF.deprecations` | 2026-12-01 |
| `label` | `text` | Supported, logged in `SF.deprecations` | 2026-12-01 |

#### `<sf-view>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| `columns[].list` | `list-roles` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-view-tree` | `sf-table-tree-intent` | Supported as an alias | — |
| event `sf-view-open` | `sf-data-view-open` | Supported as an alias | — |
| event `sf-view-deleted` | `sf-data-view-deleted` | Supported as an alias | — |
| event `sf-view-answer` | `sf-data-view-answer` | Supported as an alias | — |
| event `sf-view-state` | `sf-data-view-state` | Supported as an alias | — |
| event `sf-view-tree` | `sf-data-view-tree` | Supported as an alias | — |
| event `sf-view-files-drop` | `sf-data-view-files-drop` | Supported as an alias | — |
| event `sf-view-save` | `sf-data-view-saved-view-intent` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-view-save` | `sf-view-saved-view-intent` | Supported, logged in `SF.deprecations` | 2027-01-01 |
| event `sf-view-list-open` | `sf-data-view-list-open` | Supported as an alias | — |

#### `<sf-view-properties>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-view-properties-delete` | `sf-property-view-delete-record` | Supported as an alias | — |
| event `sf-view-properties-open` | `sf-property-view-open-record` | Supported as an alias | — |
| event `sf-view-properties-close` | `sf-property-view-close` | Supported as an alias | — |
| event `sf-view-properties-open-full` | `sf-property-view-open-full` | Supported as an alias | — |
| event `sf-view-properties-saved` | `sf-property-view-saved` | Supported as an alias | — |
| event `sf-view-properties-failed` | `sf-property-view-failed` | Supported as an alias | — |
| event `sf-view-properties-open` | `sf-property-view-open` | Supported as an alias | — |
| event `sf-view-properties-delete` | `sf-property-view-delete` | Supported as an alias | — |
| event `sf-view-properties-created` | `sf-property-view-created` | Supported as an alias | — |
| event `sf-view-properties-cancel` | `sf-property-view-cancel` | Supported as an alias | — |
| event `sf-view-properties-state` | `sf-property-view-state` | Supported as an alias | — |
| event `sf-view-properties-address-copy` | `sf-property-view-address-copy` | Supported as an alias | — |
| event `sf-view-properties-favourite` | `sf-property-view-favourite` | Supported as an alias | — |
| — | `unplaced-hint-text` | Retired: has no effect, logged in `SF.deprecations` | — |
| — | `panel-width` | Legacy: read for compatibility, logged in `SF.deprecations` | 2027-01-01 |

#### `<sf-view-table>`

| Name | Previous name | Status | Remove after |
|:---|:---|:---|:---|
| event `sf-view-table-select` | `sf-port-output` | Supported as an alias | — |
| event `sf-view-table-apply` | `sf-table-action-intent` | Supported as an alias | — |
| event `sf-view-table-save` | `sf-table-column-settings-change` | Supported as an alias | — |
| event `sf-view-table-create` | `sf-table-create-intent` | Supported as an alias | — |
| event `sf-view-table-query` | `sf-table-query-intent` | Supported as an alias | — |
| event `sf-view-table-refresh` | `sf-table-retry` | Supported as an alias | — |
| event `sf-view-table-expand` | `sf-table-tree-toggle` | Supported as an alias | — |
| event `sf-view-table-load-more` | `sf-table-tree-more` | Supported as an alias | — |
| event `sf-view-table-move` | `sf-table-rows-reorder` | Supported as an alias | — |
| event `sf-view-table-save` | `sf-table:column-settings-change` | Supported as an alias | — |
| event `sf-view-table-save` | `onColumnSettingsChange` | Supported as an alias | — |
| event `sf-view-table-search-change` | `onSearchEnd` | Supported as an alias | — |
| event `sf-view-table-template-save` | `onTemplateSave` | Supported as an alias | — |
| event `sf-view-table-filter-change` | `onFilterUpdate` | Supported as an alias | — |
| event `sf-view-table-select` | `sf-table-select` | Supported as an alias | — |
| event `sf-view-table-apply` | `sf-table-apply` | Supported as an alias | — |
| event `sf-view-table-save` | `sf-table-save` | Supported as an alias | — |
| event `sf-view-table-column-settings-reset` | `sf-table-column-settings-reset` | Supported as an alias | — |
| event `sf-view-table-create` | `sf-table-create` | Supported as an alias | — |
| event `sf-view-table-filter-change` | `sf-table-filter-change` | Supported as an alias | — |
| event `sf-view-table-query` | `sf-table-query` | Supported as an alias | — |
| event `sf-view-table-refresh` | `sf-table-refresh` | Supported as an alias | — |
| event `sf-view-table-search-change` | `sf-table-search-change` | Supported as an alias | — |
| event `sf-view-table-sort-change` | `sf-table-sort-change` | Supported as an alias | — |
| event `sf-view-table-template-delete` | `sf-table-template-delete` | Supported as an alias | — |
| event `sf-view-table-template-save` | `sf-table-template-save` | Supported as an alias | — |
| event `sf-view-table-template-select` | `sf-table-template-select` | Supported as an alias | — |
| event `sf-view-table-toolbar-action` | `sf-table-toolbar-action` | Supported as an alias | — |
| event `sf-view-table-reference-open` | `sf-table-reference-open` | Supported as an alias | — |
| event `sf-view-table-expand` | `sf-table-expand` | Supported as an alias | — |
| event `sf-view-table-load-more` | `sf-table-load-more` | Supported as an alias | — |
| event `sf-view-table-rows-drag` | `sf-table-rows-drag` | Supported as an alias | — |
| event `sf-view-table-move` | `sf-table-move` | Supported as an alias | — |
| event `sf-view-table-cell-set` | `sf-table-cell-set` | Supported as an alias | — |
| event `sf-view-table-view-change` | `sf-table-view-change` | Supported as an alias | — |
| event `sf-view-table-window` | `sf-table-window` | Supported as an alias | — |

## See also

- [On the page](/en/guide/smart-components/page/) explains how to listen for events on the element.
- [Server data](/en/guide/smart-components/data/) describes host responses and data states.
- [Checks](/en/guide/smart-components/quality/) covers name validation.
