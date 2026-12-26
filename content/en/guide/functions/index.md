---
title: "Functions"
description: "Use SIMAI Framework functions in page scripts to load components, format values, handle actions, manage the viewport, and remember preferences."
---

# Functions

A page script can wait for Loader, create an element, format a date in the page language, copy text, show a notification, or keep a reader’s place in a feed. Each function has a page with its purpose, calling convention, availability, and an interactive example. For the full list of `window.SF` members by layer, see the [JavaScript API](/en/guide/connection/js-api/).

## Loading and readiness

Wait for Loader, load a component, create an element, or write a smart component.

- [Loader readiness](/en/guide/functions/loading/ready/) — `SF.ready`
- [On-demand loading](/en/guide/functions/loading/loader/) — `SF.Loader`
- [Wait for an element](/en/guide/functions/loading/when-defined/) — `SF.whenDefined`
- [Create an element](/en/guide/functions/loading/create/) — `SF.create`, `SF.createAsync`
- [Load the smart component base](/en/guide/functions/loading/smart-base/) — `SF.loadSmartBase`, `SF.smartBaseReady`
- [Define a smart component](/en/guide/functions/loading/smart/) — `SF.smart`
- [Component set API](/en/guide/functions/loading/package/) — `SF.package`

## Text, language, and values

Display a value in the page language, look up a component string, insert external HTML, or apply an input mask.

- [Dates, numbers, and sizes](/en/guide/functions/text/format/) — `SF.format`
- [Page language](/en/guide/functions/text/language/) — `SF.language`
- [Component strings](/en/guide/functions/text/page-text/) — `SF.pageLanguage`, `SF.pageText`
- [External HTML](/en/guide/functions/text/sanitize-html/) — `SF.sanitizeHtml`, `SF.safeHref`
- [Input masks](/en/guide/functions/text/mask/) — `SF.Mask`

## Page actions

Copy text, report the result of an action, or switch themes.

- [Copy text](/en/guide/functions/actions/copy-text/) — `SF.copyText`
- [Copy inline code](/en/guide/functions/actions/code-copy/) — `SF.codeCopy`
- [Notifications](/en/guide/functions/actions/notify/) — `SF.notify`, `SF.notifications`
- [Theme](/en/guide/functions/actions/theme/) — `SF.Loader.setTheme`, `SF.Loader.changeTheme`

## Viewport and scrolling

Check the viewport width, preserve the reading position in a feed, or position a panel relative to an anchor.

- [Breakpoints](/en/guide/functions/screen/breakpoints/) — `SF.breakpoints`
- [Reading position](/en/guide/functions/screen/reading-position/) — `SF.readingPosition`
- [Anchor positioning](/en/guide/functions/screen/position/) — `SF.Position`
- [Device layout and pointer](/en/guide/functions/screen/device/) — `SF.device`
- [Long press](/en/guide/functions/screen/long-press/) — `SF.longPress`

## User preferences

Remember the user’s preferred view or let them pick an icon.

- [View preferences](/en/guide/functions/person/preferences/) — `SF.Preferences`
- [Icon selection](/en/guide/functions/person/icons/) — `SF.icons`

## Component set functions

Each component set (pro, view, chat, mail, editor, effects, or chart) exposes its functions through [`SF.package('<set>')`](/en/guide/functions/loading/package/). See the set’s documentation for its available functions.
