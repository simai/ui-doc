---
title: "Composite components in a layout"
description: "A composite smart component exposes slots supported by its implementation and connects to its neighbors through layout.scope."
---

# Composite components in a layout

A composite smart component combines several smart components into one workflow. See [Assemblies](/en/guide/smart-components/assemblies/). In a layout, its type exposes the slots its implementation supports, such as a toolbar, content area, and pagination controls.

To **connect composite components without project code**, place them under a shared `layout.scope` parent. Its routes connect an output on one component to an input on another. For example, rows selected in one table can supply the context for a second table. The second table enters its loading state and emits an intent asking the application for data. See [Roles and connections](/en/guide/smart-components/assemblies/#roles-and-connections) and [Server data](/en/guide/smart-components/data/) for routes, typed ports, and application responses.

In the layout, a route specifies only **endpoints and published ports**. Document validation rejects a route to a nonexistent port or one with an incompatible [value type](/en/guide/layouts/reference/value-types/). A composite component placed alongside others in a named page region is called an [interface fragment](/en/guide/layouts/building/interface-fragments/).

A slot becomes part of the composite component's contract once the implementation supports it and a test confirms it. A slot missing from the manifest produces `slot_unknown`. See [Slot rules](/en/guide/layouts/building/slots/#slot-rules). Use a composite component for a repeatable workflow, such as a filterable table or a multistep wizard. For a one-off page whose parts do not form a reusable component, use built-in types and blocks.
