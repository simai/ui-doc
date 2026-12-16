---
title: "Pro"
description: "Find the sets that replace the legacy SIMAI Pro package. Its original address remains available to projects with a pinned release until 2027-03-01."
---

# Pro

> The legacy `pro` package adds SIMAI Pro components to SIMAI Framework in a single package. Projects that have already pinned a release can use it until 2027-03-01. New pages use [component sets](/en/sets/). All live examples on this site use components from sets.

## Where to find the Pro components

| Former `pro` component | Current location |
|:---|:---|
| `sf-view`, `sf-view-table`, `sf-view-properties` | [Data views](/en/sets/view/) set (`view`) |
| `sf-chat-window`, `sf-chat-message`, `sf-chat-composer`, `sf-chat-interlocutor`, `sf-chat-threads` | [Chat](/en/sets/chat/) set (`chat`) |
| `sf-mail-letters`, `sf-mail-library`, `sf-mail-structure`, `sf-mail-canvas`, `sf-mail-inspector` | [Mail](/en/sets/mail/) set (`mail`) |
| `sf-editor-content` | The [page editor](/en/sets/editor/editor/) (`sf-editor`) in the `editor` set also opens documents from the previous editor. See [Content editor](/en/pro/editor/editor-content/). |
| `sf-message-log` | The SIMAI Framework [feed](/en/smart/content/list-feed/) (`sf-list-feed`). See [Message feed](/en/pro/chat/message-log/). |

Choose either the `pro` package or the sets that supply the same components. Loading both on one page causes the Loader to report a console error. For migration instructions, see [Connect a set](/en/sets/connect/).

## Chat

The page below describes the message feed’s former name. The chat components are in the [Chat](/en/sets/chat/) set.

- [Message feed](/en/pro/chat/message-log/)

## Page editor

The page below describes the legacy content editor. The unified block editor, `<sf-editor>`, is in the [Page editor](/en/sets/editor/) set.

- [Content editor](/en/pro/editor/editor-content/)

## License

SIMAI Framework is distributed under Apache-2.0. Pro components are free for small businesses under PolyForm Small Business 1.0.0 and for noncommercial use under PolyForm Noncommercial 1.0.0. Other users need a commercial SIMAI license, available on request. When used as part of Larena, the components are covered by the Larena license. The same terms apply to Pro sets. See [Set licenses](/en/sets/licence/).

## Load the package in projects with a pinned release

The `pro` package is built from the `simai/ui-pro` repository against one SIMAI Framework release. The repository publishes the package and its checksum together as a release. If your project already pins a package release, declare the package before loading Core:

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {pro: {base: '/assets/pro/<package-commit>/smart'}}};
</script>
```

See [Add a component to a page](/en/guide/smart-components/page/#add-a-component-to-a-page) for details.
