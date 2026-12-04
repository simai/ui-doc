---
title: "面包屑导航"
description: "显示当前页面在站点层级中的位置，并提供指向上级分区的链接。"
profile: reference
---

# 面包屑导航

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.3.7]{variant=outline scheme=on-surface size=1/2}

面包屑显示从首页到当前页面的路径，用户可以跳转至任意上级分区。它是对[菜单](/zh-hans/components/navigation/menu/)的补充，反映站点结构，而非用户的浏览历史。

## 示例

:::example {id="components/breadcrumbs/overview" label="通往当前页面的路径"}
:::

## 标记结构

最简标记见上方示例。列表形式见[列表](#列表)。其组成如下：

1. 根元素 `<nav class="sf-breadcrumbs flex items-cross-center">` 使用 `aria-label`。区块 CSS 不设置 `display`，布局由工具类 `flex` 提供，换行与间距由区块控制。
2. `sf-breadcrumbs-item` 条目应为根元素的直接子元素，脚本只会折叠这些条目。上级分区使用带 `sf-breadcrumbs-item--link` 修饰类的 `<a>` 链接。当前页面使用带 `aria-current="page"` 的 `<span>`。
3. 每个条目内的 `sf-breadcrumbs-item-container` 包含文字和图标，使用工具类 `flex items-cross-center` 将它们排成一行。
4. 条目之间使用 `sf-breadcrumbs-item--separator` 分隔，其中包含图标 `chevron_right` 并设置 `aria-hidden="true"`。

## 变体

### 列表

推荐以列表表示路径：使用 `nav.sf-breadcrumbs > ol > li`，每个层级对应一个 `li`。分隔符放在 `li` 内的条目文字之前，首项不放分隔符。屏幕阅读器会播报“列表，共 3 项”等信息。上方示例中的扁平形式同样可以读取，样式与脚本支持这两种写法。条目文字放在 `sf-breadcrumbs-item-container` 内的 `<span>` 中。如果直接写入文字，脚本会自动将其包裹起来。列表无需添加布局工具类。

:::example {id="components/breadcrumbs/list" label="列表形式的路径"}
:::

### 页面标题上方的路径

位于标题上方时，路径中只放上级分区。页面标题本身已经说明当前页面，无需重复。

:::example {id="components/breadcrumbs/above-heading" label="标题上方的上级路径"}
:::

### 条目外观

`sf-breadcrumbs-item--link` · [参考](#类名)

链接（`sf-breadcrumbs-item--link`）默认使用柔和的灰色文字，悬停时变为主要文字色。不带修饰类的条目使用同样的柔和文字色但不可点击，适用于没有独立页面的层级。当前页面使用 `aria-current="page"`，以主要文字色和中等字重显示。分隔符 `sf-breadcrumbs-item--separator` 置于相邻条目之间，绝不单独出现在行首，书写方向从右向左时会镜像。

:::example {id="components/breadcrumbs/items" label="条目外观"}
:::

### 图标

图标置于 `sf-breadcrumbs-item-container` 内的文字之前，与条目行高相同。首页常只显示 `home` 图标，此时链接必须具有 `aria-label`。

:::example {id="components/breadcrumbs/icon" label="图标"}
:::

### 长路径

在任何宽度下，只要空间不足，路径都会自动折叠。中间层级先收进“…”按钮，随后才收纳首项。通常保留上一级与当前页面，折叠菜单至少包含两项。如果此时显示的名称仍不足三个字符，则将上一级也收纳进去。空间足够时，即使在手机上也会显示完整路径。

`data-max-items="4"` 可额外限制条目数量，默认没有数量上限。`data-expand-label` 为“…”按钮设置无障碍名称（默认为“显示隐藏的路径”）。点击按钮会打开包含隐藏条目的菜单；首次折叠时，Framework 会加载[上下文菜单](/zh-hans/components/navigation/context-menu/)。若页面既无加载器也无上下文菜单，路径将在原位置展开，焦点移到第一个展开的条目。

:::example {id="components/breadcrumbs/long-path" label="折叠路径的中间部分"}
:::

### 较长的条目文字

当前页名称占据行内剩余空间，可按词换行。上级条目会收缩并显示省略号，完整名称可在工具提示中查看。在手机上（窄于 60rem），路径保持单行：折叠后仍放不下的名称会以省略号裁切，先裁切两者中较长的名称。

:::example {id="components/breadcrumbs/long-labels" label="较长的名称"}
:::

## 状态

悬停或按下时，组件会将链接和图标显示为主要文字色 `--sf-on-surface`。

### 焦点

按 Tab 键移至链接时，`:focus-visible` 会显示焦点环。示例使用 `focus-visible` 类模拟焦点，组件 CSS 对它与相应的伪类同等处理。

:::example {id="components/breadcrumbs/state-focus" label="获得焦点的链接"}
:::

## 无障碍

- 根元素应使用带本地化 `aria-label` 的 `<nav>`，例如“面包屑导航”，以便将该区域列入导航地标。
- 上级分区使用原生链接。当前页面使用带 `aria-current="page"` 的文字，不再链接到自身。
- 纯图标链接应提供 `aria-label`；分隔符和图标使用 `aria-hidden="true"`。
- 省略号按钮应使用带 `aria-expanded="false"` 的原生 `<button>`，通过 `data-expand-label` 提供当前页面语言的无障碍名称。
- 按 Tab 键按照路径顺序依次访问条目。焦点环由组件绘制。

## JavaScript

脚本会自动初始化页面上的所有 `.sf-breadcrumbs`，也会处理稍后插入的元素。它会折叠较长的路径，并在添加、删除条目或更改 `data-max-items` 与 `data-expand-label` 属性时重新计算布局。重新计算后，已展开的路径会再次折叠。

点击省略号按钮时，根元素派发可冒泡、可取消的 `sf-breadcrumb-click` 事件。`detail` 包含 `root`、`index`（`'ellipsis'`）、`items`（不含分隔符的路径条目）、`originalEvent` 以及表示隐藏条目的 `item`；各隐藏条目具有 `label`、`ellipsis: true`、`hiddenItems` 字段。调用 `preventDefault()` 可保持路径折叠，例如改用自定义菜单呈现隐藏层级。

:::example {id="components/breadcrumbs/hidden-items" label="隐藏的层级" preview=sandbox log="sf-breadcrumb-click" log_open=true}
:::

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-breadcrumbs` |
| 组成部分 | `sf-breadcrumbs-item`, `sf-breadcrumbs-item--link`, `sf-breadcrumbs-item--separator`, `sf-breadcrumbs-item-container` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-breadcrumbs`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-breadcrumbs-gap` | 路径条目与分隔符的间距。 | `var(--sf-space-1/3)` |
| `--sf-breadcrumbs-color` | 既非链接、也非当前页的条目。 | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-color` | 上级页面链接的默认颜色（灰色）。 | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-hover-color` | 路径链接悬停或按下时的颜色。 | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-current-color` | 当前页面的条目。 | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-separator-color` | 两个条目之间的分隔图标。 | `var(--sf-on-surface-variant)` |

```css
.sf-breadcrumbs {
  --sf-breadcrumbs-gap: var(--sf-space-1/3);
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-breadcrumbs`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-breadcrumbs--target` | `var(--sf-ui-1/3--control-height)` | `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-height` | `var(--sf-text-height-1)` | `--sf-breadcrumbs-item-container--line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-size` | `var(--sf-text-size-1)` | `--sf-breadcrumbs-item-container--font-size` |
| `--sf-breadcrumbs-item--background-color` | 未指定，由修饰类设置，例如 `.sf-breadcrumbs-item`：`transparent` | `background-color` |
| `--sf-breadcrumbs-item--box-shadow` | 未指定，由修饰类设置，例如 `.sf-breadcrumbs-item`：`none` | `box-shadow` |
| `--sf-breadcrumbs-item-container--background-color` | 未指定，由修饰类设置，例如 `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`：`transparent` | `background-color` |
| `--sf-breadcrumbs-item-container--color` | 未指定，由修饰类设置，例如 `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`：`var(--sf-breadcrumbs-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-breadcrumbs-item-container--font-family` | 未指定，由修饰类设置，例如 `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`：`var(--sf-text--family)` | `font-family` |
| `--sf-breadcrumbs-item-container--font-size` | 未指定，由修饰类设置，例如 `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`：`var(--sf-breadcrumbs--text-size, var(--sf-text-size-1/2))` | `font-size` |
| `--sf-breadcrumbs-item-container--font-weight` | 未指定，由修饰类设置，例如 `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-breadcrumbs-item-container--gap` | 未指定，由修饰类设置，例如 `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`：`var(--sf-space-1/4)` | `gap` |
| `--sf-breadcrumbs-item-container--line-height` | 未指定，由修饰类设置，例如 `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`：`var(--sf-breadcrumbs--text-height, var(--sf-text-height-1/2))` | `line-height` |

## 另请参阅

- [菜单](/zh-hans/components/navigation/menu/)
- [链接](/zh-hans/components/navigation/link/)
- [面包屑导航智能组件](/zh-hans/smart/navigation/breadcrumbs/)
