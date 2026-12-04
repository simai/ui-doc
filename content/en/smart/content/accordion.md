---
title: "Accordion"
description: "Build collapsible sections from data or markup for field groups, settings panels, and FAQs."
---

# Accordion

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.6]{variant=outline scheme=on-surface size=1/2}

An accordion divides content into sections that open and close when their headings are activated. Use it for record fields, settings, or FAQs. Define sections with data or `<details>` elements. Sizes, variants, markers, and single-open behavior match the class-based accordion. To switch between views of the same object, use [tabs](/en/smart/navigation/tabs/).

For static markup without JavaScript, see the [class-based accordion](/en/components/content/accordion/).

## Example

:::example {id="smart-components/accordion/overview" label="Three sections, one expanded" preview=sandbox log="sf-accordion-toggle" log_console=true log_open=false}
:::

## Markup

Set `items` to an array of `{id, title, content, open, disabled, icon, badge}` objects. Assign the array to the property or pass the same array as JSON in the attribute.

```html
<sf-accordion items='[{"id":"main","title":"General","content":"Name and description."}]'></sf-accordion>
```

Methods and events identify a section by `id`. If omitted, its position determines the ID (`section-1`, `section-2`, and so on).

- `content` accepts plain text. For markup, declare a slot such as `{"id": "help", "title": "Help", "slot": "help"}` and provide a child with `slot="help"`.
- Without `items`, the component uses its child `<details>` elements and their `<summary>` headings and styles them like data-driven sections. Use this form for links, lists, or fields:

```html
<sf-accordion>
  <details open>
    <summary>Section from markup</summary>
    <p>Content with a <a href="#">link</a>.</p>
  </details>
</sf-accordion>
```

:::example {id="smart-components/accordion/markup" label="Sections from details elements"}
:::

## Variants

### Surface

`appearance` • default `flush` • [reference](#attributes)

Choose the surface with `appearance`. The default `flush` variant uses dividers without a fill or rounded corners. It fits directly into a page, card, or panel. Use `default` for filled sections or `outline` for a thin border without a fill. An accordion nested inside a section draws dividers in every variant.

:::example {id="smart-components/accordion/appearance" label="Flush, default, and outline variants"}
:::

### Size

`size` • [reference](#attributes)

Without `size`, the heading has generous spacing for a text page. Set `size` to match the height of an `sf-input` or `sf-button` at the same size, such as in a settings panel.

:::example {id="smart-components/accordion/sizes" label="Sizes 1/2, 1, and 2"}
:::

### Icon

`marker` • default `chevron` • [reference](#attributes)

Set `marker` to indicate expansion with a chevron (default) or plus and minus symbols (`plus-minus`).

:::example {id="smart-components/accordion/marker" label="Chevron and plus-minus markers"}
:::

### One expanded section at a time

`single` • [reference](#attributes)

With `single`, opening a section closes the previous one. This works well for FAQs.

:::example {id="smart-components/accordion/single" label="FAQ in single mode"}
:::

### A single section

`single-section` • default `static` • [reference](#attributes)

A lone section displays its content under a static heading. Use `single-section="toggle"` to keep it collapsible, for example when more sections will be added later.

:::example {id="smart-components/accordion/single-section" label="A single section"}
:::

## States

### Expanded

Set `open: true` to expand a section initially. Other sections stay closed until opened.

:::example {id="smart-components/accordion/state-open" label="Expanded and collapsed sections"}
:::

### Disabled

`disabled: true` disables the section heading. The section cannot open, and keyboard navigation skips it.

:::example {id="smart-components/accordion/state-disabled" label="Enabled and disabled sections"}
:::

## Behavior

### Methods and the toggle event

`open(id)`, `close(id)`, and `toggle(id)` change the section state and return whether it changed. `isOpen(id)` reports whether it is open. Each change dispatches `sf-accordion-toggle` with `id`, `open`, and `source`. A user action sets the source to `user` and a method call sets it to `method`. In `single` mode, the section that closes dispatches its own event afterward.

```js
const faq = document.querySelector('sf-accordion');
faq.addEventListener('sf-accordion-toggle', (event) => {
  if (event.detail.open) history.replaceState(null, '', `#${event.detail.id}`);
});
faq.open(location.hash.slice(1));
```

The example buttons call `open()` and `toggle()`. The line below the sections displays the open section’s URL because the example frame has no URL of its own and the browser disallows `replaceState` there. The log shows whether `user` or `method` opened the section.

:::example {id="smart-components/accordion/from-code" label="Control sections from code" preview=sandbox log="sf-accordion-toggle" log_open=true}
:::

## Accessibility

- Each section header contains a button with `aria-expanded` and `aria-controls` inside a heading at `heading-level` (default 3).
- `Enter` and `Space` toggle the section. `↓` and `↑` cycle through headings. `Home` and `End` move to the first and last. Disabled headings are skipped.
- With up to six sections, each section’s content is a region named by its heading.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `single` | boolean | no | — | One section open at a time: opening one closes the one that was open. |
| `size` | string | empty | empty, `1/3`, `1/2`, `1`, `2`, `3` | A step of the control ladder: the header is exactly the control height of the step, the height of an sf-input and an sf-button of the same size. Without it the roomy header of a content page. |
| `appearance` | string | `flush` | `default`, `outline`, `flush` | flush, the default (owner decision C154 (2)): no fill and no radius, sections divided by a line -- quiet on a page, in a card and in a panel; default: filled plates a step apart; outline: a hairline border, no fill. An accordion inside a section draws lines whatever its appearance (C154 (8)). |
| `marker` | string | `chevron` | `chevron`, `plus-minus` | What marks a section open or closed: the chevron, or plus and minus. |
| `single-section` | string | `static` | `static`, `toggle` | One section is a plain section -- its content shown, its heading not a toggle; toggle keeps it a disclosure, for a list that fills in later. |
| `heading-level` | integer | `3` | 2 to 6 | The level of each section's heading (role heading, aria-level). |
| `link` | boolean | no | — | A section's id is its address (owner decision C154 (5)): the section carries it as its element id, #id in the address opens the section and scrolls to it (on load and on hashchange), and opening a section by a press writes #id into the address with history.replaceState, without a new history entry. |
| `expand-all` | boolean | no | — | Expand all / Collapse all (C154 (7)). With five or more sections, a `ghost` button appears above them at the end of the row, except in `single` mode. It expands every available section, then reads “Collapse all” and closes them. Each changed section dispatches `sf-accordion-toggle` with `source` set to `user`. |
| `items` | list of objects | `[]` | for example `[{"id":"main","title":"General","content":"Name and description","open":true},{"id":"seo","title":"SEO","content":"Page heading","badge":"3"}]` | Sections as `[{id, title, content \| slot, open?, disabled?, icon?, badge?, summary?}]`. Assign an array to the property or JSON to the attribute. Without `items`, the element uses its child `<details>` elements (`data-id`, `data-icon`, `data-badge`, `data-summary`, `data-disabled`). |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding element property in camelCase. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
|:---|:---|:---|
| `open(args: object\|string)` | boolean | Open the section with this id; in single mode the open one closes. sf-accordion-toggle fires for each section that changed, source method. Returns whether anything changed. |
| `close(args: object\|string)` | boolean | Close the section with this id. Returns whether anything changed. |
| `toggle(args: object\|string)` | boolean | Open the section if it is closed, close it if it is open. Returns whether anything changed. |
| `isOpen(id: string)` | boolean | Whether the section with this id is open. The single section always is. |

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-accordion-toggle` | `{ id: any, open: boolean, source: "user" \| "method", section: object }` | — |

### About this component

| | |
|:---|:---|
| Tag | `<sf-accordion>`, contract `smart.accordion`, version `1.2.6` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Works in Studio and may change in future releases. Verification in products is pending. |
| Before the code loads | While the code loads, a block skeleton occupies the component’s space. The server sets `data-sf-skeleton="block"`. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | The component sets its own accessible name. Keyboard controls: `Tab`, `Enter`, `Space`, `↓`, `↑`, `Home`, `End`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/accordion` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-accordion` |

## See also

- [Class-based accordion](/en/components/content/accordion/) — the same accordion in static markup.
- [Tabs](/en/smart/navigation/tabs/) — switch between views of one object.
