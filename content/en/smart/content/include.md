---
title: "Page fragment from a URL"
description: "Load a page fragment immediately or as it approaches the viewport, with a placeholder and a retry action."
---

# Page fragment from a URL

:badge[sf-include]{variant=outline scheme=on-surface size=1/2} :badge[1.2.4]{variant=outline scheme=on-surface size=1/2}

Load content that the site server delivers separately, such as a news block, a server-rendered list, or a footer that should load when a user scrolls near it.

## Example

:::example {id="smart-components/include/overview" label="News"}
:::

The top block loads news from a URL. The lower block loads a fragment containing components, which initialize automatically.

## Markup

A fragment only needs a URL:

```html
<sf-include src="/parts/news/"></sf-include>
```

`src` supplies the fragment URL and resolves relative to the page like a link. Changing `src` loads a new fragment in place. An empty `src` leaves the placeholder in place without making a request. Put a custom loading placeholder in the `placeholder` slot:

```html
<sf-include src="/parts/news/">
  <div slot="placeholder"><p>Loading news…</p></div>
</sf-include>
```

## States

### Loading

`lines` • default `3` • [reference](#attributes)

While loading, the component displays a [skeleton](/en/smart/feedback/skeleton/) with `lines` rows, from 1 to 20 (default 3), with a shorter last row. Without a URL it keeps the placeholder. Content in the `placeholder` slot replaces the skeleton.

The placeholder also appears during a reload. If the fragment height is known, set `--sf-include-min-block-size` to avoid a layout shift when it arrives.

:::example {id="smart-components/include/state-loading" label="Four-line placeholder"}
:::

### Error

A network failure, CORS refusal, or response outside the 200–299 range displays an icon, the message “Could not load this part of the page,” and a “Retry” button that calls `refresh()`.

:::example {id="smart-components/include/state-error" label="URL failed to load"}
:::

## Behavior

### When to load

Use `load` to choose when to request the fragment:

- `now` (default) requests it as soon as the element enters the page.
- `view` requests it once when the block comes within 200 px of the viewport. Browsers without visibility tracking load it immediately.

```html
<sf-include src="/parts/news/"></sf-include>
<sf-include src="/parts/reviews/" load="view"></sf-include>
```

### Inserted content

The response is read as text and inserted as HTML. For a complete HTML document, the component uses the `<body>`.

- **Scripts do not run.** The component removes `<script>` code, handlers such as `onclick`, and `javascript:` URLs. It preserves only settings JSON (`<script type="application/json" data-sf-settings>`), which the fragment’s components can read. Implement behavior in components.
- **Components initialize automatically.** Smart components, class-based components, and utilities load and render as they do elsewhere on the page.
- **HTML still needs a trusted source.** This component expects the site’s own markup. Sanitize HTML from untrusted sources with [`SF.sanitizeHtml`](/en/guide/functions/text/sanitize-html/).

### Request

The component calls `fetch(src)` with `credentials: 'same-origin'` and `Accept: text/html`. Same-origin requests include page cookies. Cross-origin requests omit cookies and require the server to allow CORS. Only one request runs at a time. A new `src`, `refresh()`, or removal of the element cancels the previous request. The server enforces access by returning the markup or denying the request with an HTTP status.

### Retry

`refresh()` reloads the fragment and returns a promise resolving to `{outcome: 'applied'}`, `{outcome: 'refused', reason}` with `no-src`, `network`, or `http`, or `{outcome: 'cancelled'}` if another load superseded it or the element was removed. A page button can call it declaratively with `data-sf-action="<id>.refresh"`.

### Events

- `sf-include-loaded` carries `{src, status}`. The fragment is already present inside the element when listeners run.
- `sf-include-load-failed` carries `{src, status, reason}`. For `network`, `status` is `null`. For `http`, it is the server response status.

```js
document.querySelector('#news').addEventListener('sf-include-load-failed', (event) => {
  console.warn('Could not load news', event.detail.status);
});
```

## Accessibility

- While loading, the region has `aria-busy="true"`.
- The error message appears in a polite status region for screen readers.
- If focus was on “Retry,” reloading keeps focus within the component.
- Fragment headings and landmarks should fit the surrounding document structure because the fragment becomes regular page markup.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `src` | string | empty | — | The address of the part: a page of the site's own server that answers with HTML. Same origin by default; another origin only when its server allows it by CORS. Changing it loads the new part; empty, nothing is fetched and the placeholder stays |
| `load` | string | `now` | `now`, `view` | When the part is fetched: now, as soon as the element is on the page; view, once, when it comes within 200 px of the viewport (an IntersectionObserver; where there is none, at once) |
| `lines` | integer | `3` | 1 to 20 | How many text lines the placeholder skeleton draws while the part loads, when the page gives no placeholder of its own |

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
| `refresh()` | object | Reloads `src` immediately regardless of `load`. Returns `applied` on success, `refused {reason: no-src \| network \| http}` for a missing URL or failed request, or `cancelled` when superseded by another `src` or `refresh` or when the element is removed. The “Retry” button calls this method. |

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-include-loaded` | `{ src: string, status: number }` | The part arrived and is on the page: src is the address as given, status the HTTP status. Sent after the markup is inserted, so a listener finds it in the element |
| `sf-include-load-failed` | `{ src: string, status: number\|null, reason: "network" \| "http" }` | The part did not arrive: reason network (the request failed, or another origin refused it by CORS; status null) or http (the server answered outside 200-299; status is its code). The element shows the error state with Retry |

### About this component

| | |
|:---|:---|
| Tag | `<sf-include>`, contract `smart.include`, version `1.2.4` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product verification is pending, and future releases may change the component. |
| Before the code loads | While the code loads, a block skeleton occupies the component’s space. The server sets `data-sf-skeleton="block"`. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | No explicit screen reader role. The component sets its own name. When an error is visible, `Tab` reaches “Retry” and `Enter` or `Space` activates it. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/include` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-include` |

## See also

- [Skeleton](/en/smart/feedback/skeleton/) — the default placeholder.
- [Animation type](/en/utilities/animation/animation-type/) — reveal a block when it enters the viewport.
