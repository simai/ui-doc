---
title: "Mail"
description: "The mail set provides the email list, block library, structure, canvas, and inspector for an email editor. The application supplies and saves the emails."
---

# Mail

Use the `mail` set to build an email editor. Place the [email list](/en/sets/mail/mail-letters/) on the left alongside the block library and email structure, the canvas with the rendered email in the center, and the selected block’s inspector on the right. The application owns and updates the emails. The components display the data they receive and emit events when the user makes a choice.

## Setup

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="mail"></script>
```

## Pages

- [Email list](/en/sets/mail/mail-letters/) — search the user’s emails by title, sort them, and open, copy, rename, or delete an email from its row.
- [Email block library](/en/sets/mail/mail-library/) — browse blocks by group, filter by category, search, and choose header and footer variants.
- [Email structure](/en/sets/mail/mail-structure/) — show email settings, list blocks in their email order, and request a new block. The application updates the email.
- [Email canvas](/en/sets/mail/mail-canvas/) — display the rendered email in a frame with scripting disabled, switch preview widths, show notices, and select blocks through an overlay.
- [Email inspector](/en/sets/mail/mail-inspector/) — render the editor heading, actions, breadcrumb trail, tabs, sections, and fields from application data.

## Set release

Release details come from the `@simai-studio/sets` release catalog and the set’s metadata.

- Version **1.0.2**, release `mail-2cc3c5454ba2`, November 27, 2026. Built against SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.69.0`).
- Components: `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5.
- npm package: `@simai-studio/mail`. Use `data-sf-sets="mail"` on the page.
- Pro license: free for small businesses and nonprofit use. Other users need a commercial SIMAI license.
