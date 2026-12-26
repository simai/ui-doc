---
title: "Admin"
description: "The admin set adds an admin menu, page shell, notifications, and a background task indicator to SIMAI Framework."
---

# Admin

The `admin` set provides the shell for an administrative interface. The admin menu (`<sf-admin-menu>`) uses responses from the application’s navigation port to display a section rail, a section column, search, favorites, notifications, and a user profile. The set’s documentation covers the page shell (`<sf-admin-shell>`), notification list (`<sf-admin-notifications>`), and background task indicator (`<sf-admin-activity>`). See [admin.simai.io](https://admin.simai.io/).

## Setup

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

The `view` set renders tables and record cards in the admin interface. Declare both sets on pages that use them: `data-sf-sets="admin view"`.

## Pages

- [Admin menu](/en/sets/admin/admin-menu/) — Navigation driven by application responses, including the section rail, section column, search, favorites, notifications, and profile.

## Set release

Release information comes from the `@simai-studio/sets` release catalog and the set’s manifest.

- Version: **1.3.0**, release `admin-5e9efe2d552a`, November 30, 2026. Built on SIMAI Framework `ui-23a7f858ed53` (core `>=1.67.0`).
- Components: `sf-admin-menu` 1.18.0, `sf-admin-shell` 1.1.0 (preliminary), `sf-admin-notifications` 1.0.0 (preliminary), and `sf-admin-activity` 1.0.0 (preliminary).
- npm package: `@simai-studio/admin`. Declare it on the page with `data-sf-sets="admin"`.
- License: Pro. Free for small businesses and noncommercial use. Other uses require a commercial SIMAI license.
- [Admin set website](https://admin.simai.io/)