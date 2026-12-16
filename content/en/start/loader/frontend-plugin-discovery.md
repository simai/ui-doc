---
title: "1.1 Automatic plugin discovery"
description: "How the legacy SFLoaderPlugin discovers plugins from DOM attributes and loads plugins for dynamically added elements."
---

# 1.1 Automatic plugin discovery

The legacy `SFLoaderPlugin` scans the DOM to find the plugins a page needs. It reads a designated attribute and can also match element attributes against regular expressions.

## Discover a plugin by name

By default, the loader looks for `sf-asset` and adds the named plugin to its load queue:

```html
<div sf-asset="modal"></div>
```

This element queues the `modal` plugin. Set the loader's `attr` option to use a different attribute name.

## Discover a plugin by pattern

Use `findPlugins` in the loader configuration to match attributes against a regular expression. For example, this configuration entry identifies the `slider` plugin:

```js
findPlugins: {slider: {regex: /sf-slider/, type: 'component'}}
```

An element with `data-role="sf-slider"` matches the rule and queues `slider`. You can use both discovery methods on the same page:

```html
<!-- Load the tooltip plugin by name. -->
<div sf-asset="tooltip"></div>

<!-- Load the slider plugin if its discovery rule matches this attribute. -->
<div data-role="sf-slider"></div>
```

## Discover dynamically added components

After the initial scan, the loader starts a `MutationObserver` to track DOM changes, including elements inserted after an Ajax request. It checks new elements with the same rules as the initial scan and loads any newly discovered plugins. Multiple instances of the same component require only one plugin load.

| Internal method | Role |
| --- | --- |
| `search()` | Starts observing the DOM for changes. |
| `searchRegexp()` | Checks element attributes against the rules in `findPlugins`. |
| `getAttributes()` | Collects an element's attributes for inspection. |
