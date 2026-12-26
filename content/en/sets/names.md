---
title: "Component names"
description: "All sets use the sf- prefix. A shared registry assigns each component family to one owner and keeps names unique across sets."
---

# Component names

Components from sets use the same `sf-` prefix as SIMAI Framework components. Each component name starts with a family, and each family has a single owner. This keeps names unique across sets.

## How names are formed

The pattern is `sf-<family>-<part>-<variant>`. The part and variant are optional. The family is the first word after `sf-`:

| Component | Family | Owner |
|:---|:---|:---|
| `sf-effect` | `effect` | `effects` set |
| `sf-chat-composer` | `chat` | `chat` set |
| `sf-chat-window` | `chat` | `chat` set |
| `sf-view-table` | `view` | `view` set |
| `sf-button` | `button` | SIMAI Framework |

Use the tag name to identify the owning set and the `data-sf-sets` declaration the page needs.

## Shared name registry

- SIMAI Framework records all families in a shared registry. Each family belongs to the Framework or to exactly one set.
- A set can own several families. The released sets listed here each own one: `admin`, `chart`, `chat`, `editor`, `effect`, or `view`.
- A set can add components to a family it already owns without changing the registry. To use a new family, the set first registers it.
- Release checks reject a set that claims a family already owned by another set or by the Framework.

This lets sets coexist on the same page without declaring duplicate component names.

## Former names

When a component is renamed, its former name continues to work for a transition period and logs the replacement name in the console, as it does for Framework components. Each set specifies how long the former name remains available. See [Change lifecycle](/en/guide/connection/change-lifecycle/) for the policy and [Updating](/en/guide/connection/updating/) for the November 2026 migration table.
