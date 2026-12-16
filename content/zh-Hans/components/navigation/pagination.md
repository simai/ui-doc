---
title: "分页"
description: "将长列表拆分为多页，支持跳转到相邻页或指定页。"
profile: reference
---

# 分页

:badge[sf-pagination]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

分页将较长的结果列表拆分成多页，指明当前页，并允许跳至相邻页或指定页。将分页控件放在它所控制的列表之后。

使用 CSS 类可绘制页码行和页码输入框。若要使用完整的预设外观，请参见[智能分页](/zh-hans/smart/navigation/pagination/)的 `appearance` 属性：

| 外观 | 看起来是这样 | 哪里 |
| :--- | :--- | :--- |
| `field` | `⇤ ‹ [3] 从 12 › ⇥` | 致密表格 |
| `numbers` | `‹ 1 … 4 [5] 6 … 12 ›` | 网站，目录，搜索结果 |
| `arrows` | `‹ 返回 · 页面 3 · 接下来 ›` | 页面数量未知或大约为 |
| `cursor` | `回到顶部 · 接下来 ›` | 无编号，无最后一页的列表 |
| `more` | `显示更多 20` | 横幅，窗口中的选择 |

同一处还显示“第 41–60 项，共 240 项”的计数，以及“每页 20 项 ▾”选择器。

## 示例

:::example {id="components/pagination/overview" label="列表下方的页面和范围旁"}
:::

## 标记结构

最简标记见上方示例：`<nav class="sf-pagination">` → 列表 `sf-pagination-list` → 条目 `sf-pagination-item`。

- 根元素使用带 `aria-label` 的 `<nav>`。分页本身只负责页面跳转。结果范围（如“第 41–60 项，共 96 项”）和“每页 20 项 ▾”属于列表，应放在旁边的普通行中，不能放在 `<nav>` 内。
- 列表使用 `<ol class="sf-pagination-list">` 和工具类 `list-none m-0 p-0`。每个条目代表一个页码或箭头。行内元素间距为 8 像素，紧凑密度下为 4 像素。
- 页码是带 `flex items-cross-center content-main-center` 工具类的 `sf-page-number`。单个页码与 1 级控件一样大，通常为正方形；数字较多时可加宽。
- 上一页和下一页箭头使用 `sf-icon-button` 图标按钮，外观为 `sf-icon-button--ghost`，配色为 `sf-icon-button--on-surface`，并添加 `sf-pagination-direction` 类。书写方向从右向左时，此类会镜像箭头。
- 该组件无脚本：编号、地址和跳转由应用程序或智能组件指定。
- 其他表格类组件——行数选择（`sf-pagination-count`）、选中行标记、范围——整合了智能分页功能。

在窄列中——在手机或侧边栏中——号码缩小为数字，而行数保持为一行。

列表直接显示在页面上时，分页行下方的线条用作列表底边。在卡片、灰色背景、`bg-surface-*` 区块、固定面板或浮窗等独立区域中，区域自身的背景或边缘已经勾勒出列表边界，因此这条线会设为透明，避免紧贴外框重复绘制一条线。该像素仍保留，分页行高度不变。公共变量 `--sf-pagination-divider-color` 同时控制此线和“显示更多”行的线条颜色。对于自行绘制边框、未使用这些区域样式的页面，可将其设置为 `transparent`：

```css
.list-box { border: var(--sf-px) solid var(--sf-outline-variant); --sf-pagination-divider-color: transparent; }
```

## 变体

### 尺寸

`sf-pagination--size-1/2` · [参考](#类名)

默认采用 1 级控件尺寸（40 像素）。`sf-pagination--size-1/2` 将整行缩小为 1/2 级（32 像素，图标 20 像素），适合紧凑表格下方。箭头使用 `sf-icon-button--size-1`，行的修饰类会同时调整箭头大小。

:::example {id="components/pagination/sizes" label="尺寸 1 和 1/2"}
:::

### 页面链接

如果每页均有独立地址，页码和箭头应使用 `<a href>` 链接。这样用户就能在新标签页打开某页、复制其地址，即使未启用 JavaScript 也能跳转。箭头仍使用图标按钮样式，但以带 `rel="prev"` 和 `rel="next"` 的链接实现。首页和末页中不可用的箭头不提供地址，并应设置 `aria-disabled="true"`。如果通过脚本更新列表而地址不变，则使用按钮。本页示例不会离开文档页面，示例脚本只会更新当前页。

:::example {id="components/pagination/links" label="可点击的编号链接"}
:::

### 长范围

`sf-page-number--ellipsis` · [参考](#类名)

页数较多时，显示首页、末页、当前页及其相邻页，其余部分用省略号 `sf-page-number--ellipsis` 代替。省略号是文字，不接收焦点，通过 `aria-hidden="true"` 将该条目对辅助技术隐藏。

:::example {id="components/pagination/long-range" label="带空缺的页面"}
:::

### 页码字段

对于表格等长列表，可在两个箭头之间提供页码输入框。用户既能查看当前页，也能输入页码直接跳转。使用 `sf-pagination-page-field` 包裹输入元素 `sf-input` 并设置 `sf-pagination-page-input` 类。如果总页数确定，可在字段后通过 `sf-pagination-of` 显示“共 12 页”等次要文字。首页、上一页、下一页和末页箭头均使用带 `sf-pagination-direction` 类的图标按钮。输入页码后的跳转由项目实现。[`<sf-pagination>`](/zh-hans/smart/navigation/pagination/) 智能组件可自动生成该布局，根据 `total` 和 `page-size` 计算页数，使用 `Enter` 跳转，并通过 `sf-page-change` 事件报告页码变化。

:::example {id="components/pagination/page-field" label="页码字段"}
:::

## 状态

页码具有透明按钮的外观。默认不显示背景，悬停和按下时使用对应的按钮填充色。这些状态由组件自动呈现。

### 当前

`selected` 类（或 `aria-current="page"`）为当前页添加柔和的主色背景 `--sf-primary-container`，不显示边框。请同时设置 `aria-current="page"`。

:::example {id="components/pagination/state-current" label="普通和当前页面"}
:::

### 禁用

`disabled` 类使页码变淡。若使用按钮，还应添加 `disabled` 属性，使其退出焦点顺序。对于首页和末页不可用的箭头，请与主要示例一样，使用 `disabled` 属性禁用。

:::example {id="components/pagination/state-disabled" label="无效的号码"}
:::

### 焦点

页码获得焦点时，`:focus-visible` 会绘制焦点环。示例通过 `focus-visible` 类模拟焦点，组件 CSS 对它与相应的伪类同等处理。

:::example {id="components/pagination/state-focus" label="获得焦点的编号"}
:::

## 用法

### 以前的名称

`sf-page-number--circle` 是旧名称；圆形样式已移除，该类在 2027-01-01 前会绘制方形并记入 `SF.deprecations`。由于方形是唯一形状，`sf-page-number--square` 类可保留或删除。请将 `<nav>` 内“找到：…”形式的计数（`sf-pagination-total`）替换成分页行旁的范围说明。

## 无障碍

- 根元素使用带 `aria-label` 的 `<nav>`，名称可为“结果分页”。页码使用列表标记。
- 当前页面为`selected` 和 `aria-current="page"`。
- 为页码设置“第 4 页”等 `aria-label`，为箭头提供“上一页”和“下一页”的名称；图标设置 `aria-hidden="true"`。
- 省略号对屏幕阅读器隐藏，也不进入 Tab 顺序。
- 编号和箭头键通过按 Enter 触发，按钮则通过按空格触发；焦点环会绘制组件。

## 类名

**`sf-pagination`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-pagination` |
| 组成部分 | `sf-pagination-actions`, `sf-pagination-actions-count`, `sf-pagination-actions-separator`, `sf-pagination-bottom`, `sf-pagination-container`, `sf-pagination-count`, `sf-pagination-gap`, `sf-pagination-item`, `sf-pagination-item-field`, `sf-pagination-left`, `sf-pagination-link`, `sf-pagination-list`, `sf-pagination-main`, `sf-pagination-marked`, `sf-pagination-marked-text`, `sf-pagination-more`, `sf-pagination-of`, `sf-pagination-page`, `sf-pagination-page-field`, `sf-pagination-page-input`, `sf-pagination-pages-label`, `sf-pagination-place`, `sf-pagination-progress`, `sf-pagination-range`, `sf-pagination-shown`, `sf-pagination-slot`, `sf-pagination-top`, `sf-pagination-total` |
| 修饰类 | `sf-pagination--footer`, `sf-pagination--more` |
| 尺寸 | `sf-pagination--size-1/2` |

**`sf-page-number`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-page-number` |
| 修饰类 | `sf-page-number--ellipsis`, `sf-page-number--square` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件读取由修饰类赋值的变量，下表说明其外观如何构成。这些变量供内部使用，名称和结构可能变动。项目应通过共用令牌调整外观；需要深度定制智能组件时应修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-pagination`、`.sf-page-number`）；没有默认值的变量只由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-pagination--block-size` | `calc(2 * var(--sf-pagination--padding-block) + var(--sf-pagination--control-height) + var(--sf-px))` | `min-height`, `min-block-size` |
| `--sf-pagination--control-height` | `var(--sf-ui-1--control-height)` | `--sf-pagination--block-size`, `flex`, `min-width`, `min-inline-size`, `--sf-page-number--width`, `height`, `block-size` |
| `--sf-pagination--padding-block` | `var(--sf-space-1)` | `--sf-pagination--block-size`, `--sf-pagination-main--padding-bottom`, `--sf-pagination-main--padding-top` |
| `--sf-pagination--place-x` | `var(--sf-ui-1--text-space-x)` | `min-width`, `min-inline-size`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `--sf-page-number--space-x` |
| `--sf-pagination--space-x` | `var(--sf-ui-1--space-x)` | `flex` |
| `--sf-pagination--text-height` | `var(--sf-text-height-1)` | `line-height` |
| `--sf-pagination--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-pagination-actions--background-color` | 未指定，由修饰类设置，例如 `.sf-pagination-actions`：`var(--sf-surface-raised)` | `background-color` |
| `--sf-pagination-actions--border-color` | 未指定，由修饰类设置，例如 `.sf-pagination-actions`：`var(--sf-outline-variant)` | `border-top-color`, `border-block-start-color` |
| `--sf-pagination-actions--gap` | 未指定，由修饰类设置，例如 `.sf-pagination-actions`：`var(--sf-gap--groups)` | `gap` |
| `--sf-pagination-actions--padding-block` | 未指定，由修饰类设置，例如 `.sf-pagination-actions`：`var(--sf-space-1)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-pagination-actions--padding-inline` | 未指定，由修饰类设置，例如 `.sf-pagination-actions`：`var(--sf-space-2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-pagination-actions--radius` | 未指定，由修饰类设置，例如 `.sf-pagination-actions`：`var(--sf-radius--surface)` | `border-radius` |
| `--sf-pagination-block-size-1` | 未指定，由修饰类设置，例如 `:root`：`calc(2 * var(--sf-space-1) + var(--sf-ui-1--control-height) + var(--sf-px))` | — |
| `--sf-pagination-bottom--background-color` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-bottom`：`transparent` | `background-color` |
| `--sf-pagination-bottom--gap` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-bottom`：`var(--sf-space-1/2)` | `gap` |
| `--sf-pagination-bottom--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-bottom`：`var(--sf-space-1)` | `padding-bottom` |
| `--sf-pagination-bottom--padding-top` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-bottom`：`var(--sf-space-1)` | `padding-top` |
| `--sf-pagination-container--background-color` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-container`：`transparent` | `background-color` |
| `--sf-pagination-container--font-size` | 未指定，由修饰类设置，例如 `.sf-pagination.sf-pagination--size-1/2`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-container--gap` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-container`：`var(--sf-pagination-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-pagination-container--line-height` | 未指定，由修饰类设置，例如 `.sf-pagination.sf-pagination--size-1/2`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-count--background-color` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-count`：`transparent` | `background-color` |
| `--sf-pagination-count--font-size` | 未指定，由修饰类设置，例如 `.sf-pagination.sf-pagination--size-1/2`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-count--gap` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-count`：`var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-count--line-height` | 未指定，由修饰类设置，例如 `.sf-pagination.sf-pagination--size-1/2`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-left--background-color` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-left`：`transparent` | `background-color` |
| `--sf-pagination-left--gap` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-left`：`var(--sf-space-1)` | `gap` |
| `--sf-pagination-main--background-color` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-main`：`transparent` | `background-color` |
| `--sf-pagination-main--border-bottom-width` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-main`：`var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-main--border-color` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-main`：`var(--sf-pagination-divider-color, var(--sf-pagination-main--line-on-place, var(--sf-outline-variant)))` | `border-color` |
| `--sf-pagination-main--border-style` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-main`：`solid` | `border-style` |
| `--sf-pagination-main--line-on-place` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-main`：`color-mix(in srgb, transparent, var(--sf-place--ink-variant) 0%)` | `--sf-pagination-main--border-color` |
| `--sf-pagination-main--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-main`：`var(--sf-pagination--padding-block)` | `padding-bottom` |
| `--sf-pagination-main--padding-top` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-main`：`var(--sf-pagination--padding-block)` | `padding-top` |
| `--sf-pagination-marked--background-color` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-marked`：`transparent` | `background-color` |
| `--sf-pagination-marked--gap` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-marked`：`var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-marked-text--color` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-marked-text:nth-child(1)`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-pagination-marked-text--font-family` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-marked-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-pagination-marked-text--font-size` | 未指定，由修饰类设置，例如 `.sf-pagination.sf-pagination--size-1/2`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-marked-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-marked-text:nth-child(1)`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-pagination-marked-text--line-height` | 未指定，由修饰类设置，例如 `.sf-pagination.sf-pagination--size-1/2`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-page-input--digits` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-page-field`：`1` | `width`, `inline-size` |
| `--sf-pagination-top--background-color` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-top`：`transparent` | `background-color` |
| `--sf-pagination-top--border-bottom-width` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-top`：`var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-top--border-color` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-top`：`var(--sf-pagination-divider-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-pagination-top--border-style` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-top`：`solid` | `border-style` |
| `--sf-pagination-top--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-top`：`calc(var(--sf-space-3) - var(--sf-space-1))` | `padding-bottom` |
| `--sf-pagination-total--background-color` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-total`：`transparent` | `background-color` |
| `--sf-pagination-total--font-size` | 未指定，由修饰类设置，例如 `.sf-pagination.sf-pagination--size-1/2`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-total--gap` | 未指定，由修饰类设置，例如 `.sf-pagination .sf-pagination-total`：`var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-total--line-height` | 未指定，由修饰类设置，例如 `.sf-pagination.sf-pagination--size-1/2`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--background-color` | `var(--sf-pagination-page-background-color, transparent)` | `background-color` |
| `--sf-page-number--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-page-number--square`：`var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-page-number--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-page-number--square`：`var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-page-number--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-page-number--square`：`var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-page-number--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-page-number--square`：`var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-page-number--border-width` | 未指定，由修饰类设置，例如 `.sf-page-number--ellipsis`：`0` | `border-width` |
| `--sf-page-number--color` | `var(--sf-pagination-page-color, var(--sf-on-surface))` | `color` |
| `--sf-page-number--font-size` | 未指定，由修饰类设置，例如 `.sf-pagination.sf-pagination--size-1/2`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-page-number--font-weight` | 未指定，由修饰类设置，例如 `.sf-page-number--ellipsis`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-page-number--height` | 未指定，由修饰类设置，例如 `.sf-pagination.sf-pagination--size-1/2`：`var(--sf-ui-1/2--control-height)` | `height`, `block-size` |
| `--sf-page-number--line-height` | 未指定，由修饰类设置，例如 `.sf-pagination.sf-pagination--size-1/2`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--space-x` | 未指定，由修饰类设置，例如 `.sf-pagination.sf-pagination--size-1/2`：`var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline`, `min-width`, `min-inline-size` |
| `--sf-page-number--width` | 未指定，由修饰类设置，例如 `.sf-pagination.sf-pagination--size-1/2`：`var(--sf-ui-1/2--control-height)` | `min-width`, `min-inline-size` |

## 另请参阅

- [分页为智能组件](/zh-hans/smart/navigation/pagination/)
- [图标按钮](/zh-hans/components/actions/icon-buttons/)
