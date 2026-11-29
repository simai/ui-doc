:::hero {layout=stage effect=registry-graph effect_theme=dark effect_settings='{"source": "registry-graph", "hrefPattern": "{path}"}' effect_data="data/registry-graph.json"}
# Your universe of possibilities

Ready parts of SIMAI Framework — from tokens to Smart Components. Straight from a CDN, no npm, no build step.

[Start in 5 minutes](/ru/guide/introduction/quick-start/)

[Components](/ru/components/)
:::

The full documentation is written in Russian; the guide and catalogue links
on this page open the Russian pages. Components follow the page language:
their own words (calendar months, button labels, hints) appear in English on
an English page.

## What you can build

The admin, the chat and the editor are live: click and type in them. A tab
loads when you open it.

:::internal_preview {size=tall title="Admin, chat and editor"}
[Open the demo](/demos/home/showcase/)
:::

[The admin on its own page](/demos/home/admin/). The admin, the chat and
the editor are component sets under the Pro licence, listed below; SIMAI
Framework is open under Apache-2.0.

## Three steps

1. Connect the stylesheet and the script from the CDN.
2. Write the classes or the component's tag.
3. Open the page — the loader fetches what the page uses.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/css/core.min.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/js/core.min.js"></script>

<sf-button text="Save"></sf-button>
```

[Quick start: a full page and checking the connection](/ru/guide/introduction/quick-start/) (in Russian)

## Find your task

:::features
- **[Connecting](/ru/guide/connection/project-setup/)** From the CDN or from your own files.
- **[Components](/ru/components/)** Buttons, fields, cards made of classes.
- **[Smart Components](/ru/smart/)** Tags with behaviour: a table, a menu, forms.
- **[Layouts](/ru/guide/layouts/)** A page made of sections and blocks.
:::

:::features
- **[Themes](/ru/guide/colour/themes/)** Light, dark and your own theme from one colour.
- **[Updating](/ru/guide/connection/updating/)** A pinned release and the change journal.
- **[Component sets](/ru/sets/)** What a set is, connecting, versions and the licence.
- **[Working with AI](/ru/guide/standards/ai/)** The `ai.json` index and a text version of every page.
:::

## Component sets

A set is ready Smart Components for one task on top of SIMAI Framework. All
sets, their releases and contents are in the [Sets](/ru/sets/) section (in
Russian).

:::features
- **[Admin — admin](/ru/sets/admin/)** Admin menu, page frame, notifications. Pro · site [admin.simai.io](https://admin.simai.io/).
- **[Data — view](/ru/sets/view/)** Table, record card, board, cards, calendar. Pro.
- **[Chat — chat](/ru/sets/chat/)** Chat window, message, composer, thread list. Pro.
:::

:::features
- **[Editor — editor](/ru/sets/editor/)** The one page block editor. Pro.
- **[Mail — mail](/ru/sets/mail/)** Letter list, blocks, structure, canvas and properties panel. Pro.
- **[Charts — chart](/ru/sets/chart/)** Charts and diagrams. Pro.
- **[Effects — effects](/ru/sets/effects/)** Animated backgrounds. Free · site [effects.simai.io](https://effects.simai.io/).
:::

The earlier package `pro` stays for projects pinned to its release until
2027-03-01, see the [Pro](/ru/pro/) section.

---

**SIMAI Framework** · release `ui-da57c86bfa12` ·
[GitHub](https://github.com/simai/ui-source) ·
[Report a problem](https://github.com/simai/ui-source/issues) ·
[Versions](/ru/guide/connection/versions/) ·
[Apache-2.0](https://github.com/simai/ui-source/blob/main/LICENSE)
