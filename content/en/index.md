:::hero {layout=stage effect=registry-graph effect_theme=dark effect_settings='{"source": "registry-graph", "hrefPattern": "{path}"}' effect_data="data/registry-graph.json"}
# What can you build with SIMAI Framework?

Load design tokens, utilities, components, and smart components from a CDN. You can get started without npm or a build step.

[Get started in 5 minutes](/en/guide/introduction/quick-start/)

[Browse components](/en/components/)
:::

## Explore the demos

Try the admin interface, chat, and editor. You can click controls and enter text in each demo. Each tab loads when you open it.

:::internal_preview {size=tall title="Admin interface, chat, and editor"}
[Open the demo](/demos/home/showcase/)
:::

[Open the admin demo in its own page](/demos/home/admin/). The admin, chat, and editor component sets use the Pro license. SIMAI Framework uses the Apache-2.0 license.

## Get started in three steps

1. Load the stylesheet and script from the CDN.
2. Add component classes or a custom element to your HTML.
3. Open the page. The loader fetches the components it finds.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.min.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.min.js"></script>

<sf-button text="Save"></sf-button>
```

[Quick start: try a complete page and check your setup](/en/guide/introduction/quick-start/)

## Find a guide

:::features
- **[Project setup](/en/guide/connection/project-setup/)** Load the framework from a CDN or host the files yourself.
- **[Components](/en/components/)** Build buttons, form fields, and cards with CSS classes.
- **[Smart components](/en/smart/)** Add interactive tables, menus, and forms with custom elements.
- **[Layouts](/en/guide/layouts/)** Arrange sections and blocks on a page.
:::

:::features
- **[Themes](/en/guide/colour/themes/)** Use a light or dark theme, or create one from a single color.
- **[Updates](/en/guide/connection/updating/)** Pin a release and review the changelog.
- **[Component sets](/en/sets/)** Explore the sets, installation instructions, versions, and licenses.
- **[Using AI tools](/en/guide/standards/ai/)** Use the `ai.json` index and the plain-text version of each page.
:::

## Component sets

Each set brings together smart components for a specific task. Browse [Component sets](/en/sets/) for the full list, release information, and the components in each set.

:::features
- **[Admin interface — admin](/en/sets/admin/)** Admin menu, page shell, and notifications. Pro. [admin.simai.io](https://admin.simai.io/)
- **[Data views — view](/en/sets/view/)** Table, record detail, board, card, and calendar views. Pro.
- **[Chat — chat](/en/sets/chat/)** Chat window, message, input field, and conversation list. Pro.
:::

:::features
- **[Page editor — editor](/en/sets/editor/)** Edit page blocks in a single editor. Pro.
- **[Email — mail](/en/sets/mail/)** Message list, blocks, document structure, canvas, and properties panel. Pro.
- **[Charts — chart](/en/sets/chart/)** Charts and diagrams. Pro.
- **[Effects — effects](/en/sets/effects/)** Animated backgrounds. Free. [effects.simai.io](https://effects.simai.io/)
:::

The legacy `pro` package remains available until March 1, 2027, for projects pinned to that release. See [Pro](/en/pro/).

---

**SIMAI Framework** · release `ui-87018fb0417e` ·
[GitHub](https://github.com/simai/ui-source) ·
[Report an issue](https://github.com/simai/ui-source/issues) ·
[Versions](/en/guide/connection/versions/) ·
[Apache-2.0](https://github.com/simai/ui-source/blob/main/LICENSE)
