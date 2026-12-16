---
title: "Rules"
description: "Define assembly behavior with ordered rules. Learn how triggers, steps, reads, and conditions work, how rules handle host responses and concurrent runs, and how the runtime prevents loops."
---

# Rules

An assembly describes its logic as an **ordered list of rules**. Each rule listens for an event, tests an optional condition, and runs its steps in order. In Studio, the editor presents these as “When → Only if → Do.” Bindings keep state in sync. Rules respond to events.

## Anatomy of a rule

```json
{"id": "r-delete", "on": "trash.press", "concurrency": "drop",
 "if": {"left": {"key": "chosen"}, "op": "filled"},
 "steps": [
   {"do": "source.delete", "with": {"ids": {"key": "chosen"}}},
   {"add": "removed", "by": {"value": 1}},
   {"reset": "chosen"}
 ],
 "otherwise": [{"do": "toast.show", "with": {"code": {"value": "delete-failed"}}}]}
```

| Field | Studio label | Meaning |
|:---|:---|:---|
| `id` | — | Required rule identifier, unique within the manifest. The log, loop detection, and Studio’s save operation use it. |
| `on` | When | The event that triggers the rule. |
| `if` | Only if | A condition that must hold for the rule to run. |
| `steps` | Do | Steps to execute in order. |
| `otherwise` | Otherwise | Steps to run if the host responds with `conflict`, `refused`, or `unavailable`. |
| `concurrency`, `timeout`, `retry` | — | How to handle overlapping runs, how long to wait, and when to retry. |

## Triggers

| `on` expression | When it fires |
|:---|:---|
| `<role>.<event>` | A part emits an event, such as `list.open` or `trash.press`. |
| `outside.<action>` | A caller requests an assembly action. |
| `outside.<setting>` | An assembly setting changes. |
| `data.<key>` | A key changes. For a key owned by `parent`, listen for `outside.<setting>` instead. |

Both `outside.<setting>` and `data.<key>` carry `{value, previous}`. Use `{"from": "value"}` to read the new value.

**Multiple triggers.** Use a list such as `"on": ["list.apply", "pagination.apply"]` to run the same rule for either event. Rule-list order still determines when it runs. A `from` read can access only fields that every trigger carries with the same type. An `{"entry": …}` read requires every trigger to come from a per-record role. Check 5 enforces both requirements. List each trigger once. For example, if two events require the same confirmation, one rule lets you maintain that behavior in one place.

## Steps

| Step | Behavior |
|:---|:---|
| `{"do": "<role>.<action>", "with": {…}}` | Requests an action from a part. |
| `{"set": "<key>", "to": read}` | Writes a rule-owned key. |
| `{"add": "<key>", "by": read}` | Increments a numeric key. |
| `{"reset": "<key>"}` | Restores a key’s initial value. |
| `{"emit": "<event>", "with": {…}}` | Emits an assembly event to the outside. |
| `{"check": condition}` | Continues if the condition holds. Otherwise, ends the rule. |
| `{"refuse": {"reason": …}}` | Rejects the cancelable request that triggered the rule. A rule with this step runs immediately without waiting. |
| `{"ask": "<role>.open", "with": {…}, "answer": "<key>"}` | Opens a dialog, waits for the user’s response, and writes `{accepted, reason, value}` to the key. |
| `{"append": "<list-key>", "item": read}` | Appends a record with an `id` to a rule-owned list. |
| `{"remove": "<list-key>", "id": read}` | Removes the record with this ID from a rule-owned list. |

**Targeting a record.** If `do` or `ask` targets a role repeated for each record, the step addresses the record whose part emitted the event. Only an event from that role identifies the record. A rule that needs one record must listen to that role. With any other trigger, the rule stops and the log reports a manifest error.

**Step failures.** Requesting an action the part has not declared returns `refused` with reason `no-action` and logs an error. Three other cases return `unavailable`: `part-refused` means the assembly rejected the role’s part, `not-present` means the role is absent, and `port-not-connected` means the part has no connected port.

**Starting a part.** If a step targets a part that has not started, it starts the part before requesting the action. A part value with no declared default initially supplies `null` to its key.

**Supported steps.** Check 5 rejects any step outside the table. Adding a step requires a new standard version and a test case demonstrating why a part, derived key, or read cannot express the behavior. Implement other logic, such as loops, calculations, and service calls, in the part’s `behaviour.js` and expose it to rules through an action.

## When otherwise runs

The `otherwise` branch runs only when a waiting step receives `conflict`, `refused`, or `unavailable`. A false `if` skips the rule, and a failed `check` ends it without running further steps. An `ask` step returns `applied` regardless of the user’s choice. Read `answer.accepted` to determine what they chose.

## What otherwise reads

In `otherwise`, `from` still reads the triggering event. To read the host outcome that ended the rule, use `{"outcome": …}`.

| Read | Result |
|:---|:---|
| `{"outcome": "answer"}` | Response to the waiting step: `conflict`, `refused`, or `unavailable`. |
| `{"outcome": "reason"}` | The host’s reason code, `timeout` after a timeout, or `busy` after a dropped run. Returns `""` if the host supplied no code. |
| `{"outcome": "message"}` | The host’s message, or `""` if none was supplied. |

```json
"otherwise": [
  {"do": "toast.show", "with": {"code": {"outcome": "reason"}, "text": {"outcome": "message"}, "tone": {"value": "error"}}},
  {"check": {"left": {"outcome": "answer"}, "op": "eq", "right": {"value": "conflict"}}},
  {"do": "source.refresh"}
]
```

- Outside `otherwise`, no outcome is available. Check 5 rejects an outcome read there.
- A `cancelled` response skips `otherwise`, so the branch never reads that outcome. To respond to cancellation, listen for the part’s `cancelled` event.
- Before the outcome read was available, AI tools in the test environment tried to read the host’s `reason` and `message` through `from` on `trash.press`, an event with no payload.

## Reads and their sources

| Read | Source |
|:---|:---|
| `{"from": "<field>"}` | A field in the event payload. |
| `{"key": "<key>"}` | An assembly key. A dotted path such as `answer.accepted` reads a field of an object-valued key. |
| `{"value": …}` | A constant that retains its type. |
| `{"entry": "<field>"}` | A field of the record whose part emitted the event, for a per-record role. |
| `{"new": "id"}` | A new page-unique ID for a new record, generated without a counter. Once written, it stays the same. |
| `{"object": {"<field>": read, …}}` | An object built from reads, for a request payload, an emitted event, or a derived key. |
| `{"sum": [read, …]}`, `{"difference": [read, read]}`, `{"product": [read, …]}` | Sum, difference, or product. A missing or `null` operand yields `null`. |
| `{"count": read}` | Number of records in a list. |
| `{"choose": condition, "then": read, "else": read}` | One of two reads selected by the condition. |
| `{"outcome": "<field>"}` | The waiting step’s `answer`, `reason`, or `message` when it ended the rule. Available only in `otherwise`. |

A condition can appear anywhere a boolean read is allowed.

## Conditions

Write a condition as `{"left": read, "op": operator, "right": read}`.

| Operator | Meaning | Requires `right` |
|:---|:---|:---|
| `eq`, `ne` | Equal, not equal | Yes |
| `gt`, `lt` | Greater than, less than | Yes |
| `has` | Contains | Yes |
| `filled`, `empty` | Filled, empty | No |
| `yes`, `no` | True, false | No |

`{"all": [condition, …]}` succeeds if every condition holds. `{"any": [condition, …]}` succeeds if at least one holds. Use `if` to gate the whole rule or `check` to stop partway through.

Like steps, reads and conditions come from closed lists. They support no arbitrary expressions, string concatenation, or functions. User-facing strings come from language files.

## Rules pass codes

When a part needs to describe an action for confirmation, a count, or a failure, the rule sends a code and a number. For example, `{"code": {"from": "reason"}, "count": {"key": "total"}}`. The part looks up the code in its assembly’s language file and uses the count to choose a plural form. See [Messages selected by rule codes](/en/guide/smart-components/language/#messages-selected-by-rule-codes). Use a kebab-case identifier such as `delete-failed` or `count-changed`. Validation flags hard-coded user-facing text in rules. The assembly’s localized string takes precedence. The part displays the host’s `message` only if the code has no matching string.

## How rules run

1. **Turn.** A turn consists of one event and all rules listening for it, in list order. Each rule executes its steps in order.
2. **Pending writes.** Key writes accumulate during a turn and apply together at the end. Bindings then propagate new values to parts and expose them through `values`. A step reads its own turn’s pending writes before previously applied values.
   - Before a step waits, it applies all earlier writes from its turn and bindings propagate them immediately. Later writes apply at the end of the turn. This lets a chat show its Stop button while waiting for a response.
   - `add` increments the key when the write is applied. Two `parallel` runs retain both increments, and an `add` within a turn builds on that turn’s earlier writes.
3. **Waiting.** A step that contacts the host, such as a source request or save, waits for its response.
   - The rule continues only after `applied`.
   - A `conflict`, `refused`, or `unavailable` response ends the regular steps, runs `otherwise`, and is logged with the host’s `message`.
   - A `cancelled` response ends the steps without running `otherwise`. The user may have stopped the run, a newer run may have replaced it, or the instance scope may have ended. The log records a cancellation.
   - An action that starts a stream responds as soon as the stream starts.
   - A source event reporting a completed operation, such as `saved` or `deleted`, starts a new turn.
4. **Pessimistic updates by default.** Data changes after `applied`.
   - If a rule ends without applying a write, it returns the outcome that ended it.
5. **Loop prevention.** A rule never runs twice for the same cause. Each turn carries the chain of rules that led to it. The chain stops at depth 32 and logs an error. Each `emit` that forwards a part event out of an assembly adds a link, so an event can cross at most 32 boundaries. If it reaches the limit, the log identifies the deepest instance. Writing the same value again has no effect. The build rejects binding cycles across levels.
6. **Asynchronous responses retain their cause.** A source response starts its turn with the requesting turn’s chain, preserving loop protection across a wait. Unsolicited data from a port starts a turn with an empty chain.

:::diagram {engine=mermaid title="A host response determines whether the rule continues, runs otherwise, or ends on cancellation"}
sequenceDiagram
    participant trash as Delete button
    participant asm as Assembly
    participant src as Source
    participant host as Host
    trash->>asm: trash.press event
    asm->>src: do source.delete
    src->>host: request
    host-->>src: response
    alt applied
        src-->>asm: applied
        asm->>asm: run the next steps
    else conflict, refused, or unavailable
        src-->>asm: failure with a reason
        asm->>asm: run otherwise and log the result
    else cancelled
        src-->>asm: cancelled
        asm->>asm: end steps without running otherwise
    end
:::

## Concurrent runs

While one turn waits, new events start new turns. For example, a second message might be sent while the first is still sending. A rule or a part action can specify how overlapping runs behave. Both use the same settings.

```json
{"id": "r-send", "on": "composer.submit", "concurrency": "drop", "timeout": 30000,
 "steps": [{"do": "source.submit", "with": {"values": {"key": "draft"}}}]}
```

| `concurrency` | What happens if a previous run is waiting |
|:---|:---|
| `parallel` (default) | The new run starts immediately alongside the previous one. |
| `queue` | The new run waits for the previous one to finish. Runs retain their order. |
| `drop` | The new run is discarded. A cancelable request receives a refusal with reason `busy`. |
| `latest` | The new run replaces the previous one. The previous run’s waiting step returns `cancelled` and its request is aborted. |

- **Mutations cannot use `latest`.** The host may already have applied a mutation when its request is aborted. A mutation action, or a rule that waits for a mutation such as `save`, `delete`, or `submit`, must use `parallel`, `queue`, or `drop`. Check 5 rejects `latest` for these vocabulary verbs.
- **Identify each mutation** with the record’s `revision` and a `client-key`. The source generates the key. Retrying with the same key identifies the same mutation.
- **`timeout`** is in milliseconds. A step that exceeds it returns `unavailable` with reason `timeout`, and its request is aborted.
- **`retry`** takes `{"times": n, "delay": ms}`. Reads retry on `unavailable`. Mutations retry only with a `client-key` and the original revision. Neither `refused` nor `conflict` triggers a retry.
- Each request, stream, and wait belongs to the instance scope. Replacing a run with `latest`, exceeding `timeout`, and removing the instance all use the same cancellation mechanism.
- The log records each turn that started while another turn on the same bus was waiting, along with the concurrency policy’s decision.

The source uses `latest` for reads and applies only the newest response.

## Events that wait

An event with `"waits": true` uses the same waiting contract from the part’s side. The part emits the event, marks the record’s named fields `write: pending`, and waits for the outcome through its `settle {id, answer, record}` action. For any response other than `applied`, the part displays the host’s version of the record and marks it `write: failed`. Table cell editing uses this mechanism. See [Entries, rows, and nodes](/en/guide/smart-components/entries/). Waiting for the user’s response to `ask` works the same way and preserves the chain of causes.

## Optimistic keys and atomic changes

- A key with `"optimistic": true` displays the change immediately and keeps a snapshot. If the host refuses the change, the runtime restores the snapshot and marks the record `write: failed`.
- To make several changes atomic, submit them in **one** host save. The interface does not combine separate requests into a transaction.

## Worked examples

**Open a record and notify the parent.**

```json
{"id": "r-open", "on": "list.open",
 "steps": [{"set": "chosen", "to": {"from": "id"}},
           {"emit": "open", "with": {"id": {"from": "id"}}}]}
```

When the list emits `open {id}`, the rule writes the ID to `chosen` and emits the assembly’s own `open` event with the same ID. The assembly’s `selected` value, bound to `chosen`, updates at the end of the turn.

**Delete after confirmation.**

```json
{"id": "r-trash", "on": "trash.press", "concurrency": "drop",
 "if": {"left": {"key": "chosen"}, "op": "filled"},
 "steps": [
   {"ask": "confirm.open", "answer": "answer"},
   {"check": {"left": {"key": "answer.accepted"}, "op": "yes"}},
   {"do": "source.delete", "with": {"ids": {"key": "chosen"}}},
   {"reset": "chosen"}
 ],
 "otherwise": [{"do": "toast.show", "with": {"code": {"outcome": "reason"}}}]}
```

If nothing is selected, the rule is skipped. Otherwise, it opens the confirmation dialog. If the user declines, `check` ends the rule without running `otherwise`. If the host returns `conflict`, `refused`, or `unavailable`, the rule skips `reset` and runs `otherwise`. The notification displays the localized string for the host’s reason code. A second press during deletion is discarded.

**Keep a panel with unsaved changes open.**

```json
{"id": "r-keep-open", "on": "panel.close",
 "if": {"left": {"from": "unsaved"}, "op": "yes"},
 "steps": [{"refuse": {"reason": {"value": "unsaved"}}}]}
```

The panel sends a cancelable `close` request. The rule with `refuse` runs immediately, and the panel action returns `refused`.

**Add and remove contacts in a form.**

```json
[{"id": "r-add-contact", "on": "add.press",
  "steps": [{"append": "contacts", "item": {"object": {"id": {"new": "id"}, "name": {"value": ""}}}}]},
 {"id": "r-drop-contact", "on": "contact.detach",
  "steps": [{"remove": "contacts", "id": {"entry": "id"}}]}]
```

The first rule appends an empty contact with a new ID. The `contact` role uses `each` to add its row immediately. The second rule listens for `detach` from any row and removes the record whose row sent it.

**Refresh on an external request and count refreshes.**

```json
{"id": "r-refresh", "on": "outside.refresh",
 "steps": [{"do": "source.refresh"}, {"add": "refreshed", "by": {"value": 1}}]}
```

**Return to the first page when the query changes.**

```json
{"id": "r-first-page", "on": "data.query", "steps": [{"do": "pagination.go-to-page", "with": {"page": {"value": 1}}}]}
```

A new query does not change the page on its own. The rule instructs pagination to return to page one.

## Rules in Studio

Studio displays each rule as two points joined by a wire. The output point belongs to the part that emits the triggering event. The input point belongs to the part targeted by the first step. Editing one rule leaves other rules intact. Points and wires visualize the rule. Studio saves the ordered list, and rules listening for the same event execute in that order.

## See also

- [Assemblies](/en/guide/smart-components/assemblies/) explains the keys, derived keys, roles, and bindings that rules work with.
- [Server data](/en/guide/smart-components/data/) describes host responses and the stream lifecycle.
- [Windows and panels](/en/guide/smart-components/layers/) covers the `ask` step and the user’s response.
- [Checks](/en/guide/smart-components/quality/) explains how to read turns in the debug log.
