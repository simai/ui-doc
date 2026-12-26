---
title: "Icon selection"
description: "Use SF.icons.choices to offer icons for record sections, menu items, and dashboard tiles."
---

# Icon selection

When users choose an icon for a record section, menu item, or dashboard tile, a focused list is easier to browse than an entire icon font. `SF.icons.choices` provides a list shared by all component sets. Icons are grouped by meaning, such as what an item is, who owns it, when it occurs, what it costs, or what it contains. Display the choices in a dropdown grid.

## Usage

```js
SF.icons.choices;          // ['folder', 'folder_open', 'topic', 'home', 'dashboard', …]
SF.icons.choices.length;   // number of icons in the list
```

| Member | Purpose |
|:---|:---|
| `choices` | An immutable array of Material Symbols icon names. |

## Availability

Available from Core as soon as `core.js` runs.

## Example

The dropdown grid uses `SF.icons.choices`, with the `icon` appearance for each item. The log displays the selected icon.

:::example {id="guide/functions/icons" label="Icon selection" preview=sandbox log_console=true}
:::

## Special cases

- The array is frozen. To customize it, make a copy, as in `[...SF.icons.choices, 'rocket']`.
- The list supplies names only. The page provides accessible labels for screen readers.

## See also

- [Dropdown](/en/smart/navigation/dropdown/) shows the grid layout and icon items.
- [Icons](/en/components/content/icons/) describes the icon font and how Loader loads it.
