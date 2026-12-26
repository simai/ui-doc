---
title: "Component interaction rules"
description: "The simai.interaction-rules standard defines how smart components load, communicate, and render so new components can follow the same conventions."
---

# Component interaction rules

The **component interaction rules** (`simai.interaction-rules`) define how simple and composite smart components load, communicate, and render. They cover interactions between a composite component and its parts (vertical) and between components next to each other on a page (horizontal). Following these rules lets a new component fit into the page: one user action triggers one render, loading looks consistent, and a component failure stays local.

This standard stands on its own and applies to components and composite components in SIMAI Framework and its packages. Product pages, such as admin screens, build on it and follow the product’s own standard.

## Actions and rendering

| Requirement | Level | Behavior |
|:---|:---|:---|
| `one-action-one-render` | Required | A user action sends at most one intent to the host and triggers one render of what it changes. Subsequent renders reflect request state transitions, such as loading and receiving a response. A post-render measurement writes styles directly without requesting another render. |
| `updates-coalesce` | Required | The component batches updates into one frame. Property changes within a single task trigger one render. |
| `stale-answers-dropped` | Required | The latest request wins. Use a sequence number or epoch to identify and discard responses to superseded requests before rendering. |

See [Component model](/en/guide/smart-components/model/) for render scheduling and [Skeleton](/en/guide/smart-components/first-paint/#skeleton) for the latest-response rule.

## States

| Requirement | Level | Behavior |
|:---|:---|:---|
| `five-states` | Required | Every component request has five states: loading, data available, empty, access denied, and error. Use the same terms across components and ports. |
| `loading-is-a-skeleton` | Required | During loading, show a skeleton shaped like the final component. The component starts in the loading state, so the skeleton appears in the first frame. Neither text nor an empty response represents loading. |
| `empty-states-by-one-component` | Required | Use `sf-empty-state` for empty results, access denial, and errors. Render it inline in lists and menus and as a block on a page. Offer a retry action for errors. |
| `pending-not-unavailable` | Required | A host that is still starting keeps the request pending. Returning `unavailable` indicates failure and displays an error to the user. |
| `no-flash-of-wrong-state` | Required | Show only the actual state. Avoid flashing an empty result before the first response, an unavailable state before a record is identified, or unstyled content before styles load. |

See [Server data](/en/guide/smart-components/data/) for data states, placeholders before code loads, and empty states. The same page explains how components [wait for the host](/en/guide/smart-components/data/).

## Communication between components

| Requirement | Level | Behavior |
|:---|:---|:---|
| `vertical-props-events-port` | Required | A composite component passes data to its parts through properties and attributes and listens to their events. A part does not reach up to the parent or across to a sibling. Only the outer composite component communicates with the host, through its declared port. |
| `horizontal-through-routes` | Required | Neighboring components communicate through declared composition ports and routes (`simai.interface-fragment`). They do not search the DOM for one another. |
| `page-state-through-preferences` | Required | Use `SF.Preferences` for user-owned view settings shared by multiple components. Components share no other state through global objects. |

For parent–child communication, see [Assemblies](/en/guide/smart-components/assemblies/) and [Server data](/en/guide/smart-components/data/). For communication between peers, see [Roles and connections](/en/guide/smart-components/assemblies/#roles-and-connections) and [Interface fragments](/en/guide/layouts/building/interface-fragments/). For shared user settings, see [View preferences](/en/guide/smart-components/view-preferences/).

## Markup, assets, and geometry

| Requirement | Level | Behavior |
|:---|:---|:---|
| `repeats-are-light-markup` | Required | Render repeated content such as cells, list rows, and tags inside cells with framework component classes. Reserve smart elements for interactive content and items with their own state. |
| `assets-asked-together` | Required | Request the styles and scripts a page needs together, once. A component must not discover its parts one at a time while rendering or request an asset already on the page. |
| `stable-geometry` | Required | Keep targets stable under the pointer. A panel retains its width as content changes, a list preserves row height during loading, and the skeleton’s bounding box matches the loaded component to within one size step. |
| `motion-respects-the-person` | Required | With `prefers-reduced-motion`, stop animations and pulsing. Keep skeletons still and skip transitions. |

See [Components and their smart counterparts](/en/guide/components/smart-twin/) for class-based and smart components, [How Loader works](/en/guide/connection/loader/) for asset loading, [Geometry standards and checks](/en/guide/size-and-type/geometry/) for measurements, and [Motion](/en/guide/size-and-type/motion/) for motion preferences.

## Failures and checks

| Requirement | Level | Behavior |
|:---|:---|:---|
| `failure-is-contained` | Required | When rendering fails, the component emits `sf-component-error`. Its boundary shows an error with a retry action. The rest of the page remains usable. |
| `work-runs-without-a-frame` | Required | Work scheduled by a component or Loader must also run when animation frames are unavailable, such as in an offscreen frame or a hidden tab. Use a short fallback timer. |
| `enforced-by-checks` | Required | Build checks cover each rule, including renders per action, the five states, cross-component DOM lookups, skeleton geometry, element count per cell, and reduced motion. A component that fails a check cannot pass the gate. |

See [Error handling](/en/guide/smart-components/quality/#error-handling) and [Fragment boundary](/en/guide/layouts/building/interface-fragments/#fragment-boundary) for failure behavior. [Browser probes](/en/guide/standards/framework-checks/#browser-probes) describes how the framework measures these rules.

Verification is manual: the component author identifies how each requirement is met. Framework browser probes supply measurements where possible, including renders per action, unstyled frames at startup, the size of a table row, and whether panel width stays constant.

## See also

- [Standards map](/en/guide/standards/map/) places these rules in the framework’s standards hierarchy.
- [Server data](/en/guide/smart-components/data/) covers data states, skeletons, and empty states.
- [Assemblies](/en/guide/smart-components/assemblies/) explains vertical and horizontal connections.
- [Checks](/en/guide/smart-components/quality/) covers error handling and smart component checks.
