---
title: "Publication and rollback"
description: "Publish a complete page and restore a previous result using immutable snapshots."
---

# Publication and rollback

The product publishes pages. The framework defines the rules that keep visitors from seeing an incomplete build.

**Output snapshot.** After building the entire page, the product stores the resolved Document, HTML, and dependency list together as an immutable **output snapshot**. A separate record points to the active snapshot.

| Item | Contents |
|:---|:---|
| Input snapshot | Settings and content used to start the build |
| Output snapshot | Resolved Document, HTML, and dependencies |
| Active record | Reference to one complete result to display |

Apply these rules when publishing:

- **Switching snapshots.** Before switching, check that the active record still matches the one at the start of the build. If another process has published a newer version, stop without overwriting it. An older job that finishes later cannot replace a newer version.
- **Rollback is a new switch.** Activate a previous complete snapshot under a **new** revision number. A stale request cannot then revert the page to an even older state.
- **A failed build does not activate a snapshot.** Visitors continue to see the previous page while access remains authorized. If access is revoked, stop serving the previous snapshot.
- **A page is the unit of publication.** A queue can update pages incrementally. The standard requires atomic publication of each page and allows site-wide updates to proceed in stages.

## Example: switch and roll back

Suppose the published article has a compact header. The active record has revision `7` and points to the compact-header snapshot:

```json
{
  "schema": "product.composition_recipe_activation.v1",
  "activation_revision": 7,
  "snapshot_digest": "sha256:compact…"
}
```

The product defines this record format and chooses its `schema` name.

1. The product builds the article with the expanded header and saves a new snapshot.
2. Before switching, it verifies that the active revision is still `7`. If another process has already published revision `8`, it stops without changing the active record.
3. After a successful switch, the active revision is `8`.
4. To roll back, the product selects the previously verified snapshot and sets revision `9`. An old request expecting revision `7` or `8` cannot restore stale state.

Read from the cache using the active snapshot's fingerprint. When a dependency changes, build a new snapshot and preserve the stored result.

## Implementation options

Two common approaches are:

- A database-backed application stores several complete snapshots and a separate active record. It checks permissions again before reading, switching, or rolling back.
- A static site can treat the entire build as the active snapshot. Build in a temporary directory, validate the complete site, and then replace the previous build in one operation.
