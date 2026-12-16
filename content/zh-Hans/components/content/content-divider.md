---
title: "分隔线"
description: "通过分隔线区分内容或操作，按需在线上添加标签或按钮。"
profile: reference
---

# 分隔线

:badge[sf-divider]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

分隔线用于区分相邻的内容区域或操作组。只需在章节之间添加普通边界时，可直接使用 `<hr>`。要在线上显示标签（如“或”或章节名称）、放置按钮或使用垂直分隔线，请使用此组件。

## 示例

:::example {id="components/content-divider/overview" label="水平分隔线"}
:::

## 标记结构

最简标记见上方示例：`<hr class="sf-divider sf-divider-horizontal">`。

- `sf-divider` 决定线条颜色和粗细，方向类（`sf-divider-horizontal` 或 `sf-divider-vertical`）决定线条方向。
- 空的水平分隔线是一条连续的实线。如包含标签或按钮，线条显示在其两侧。
- 组件无需 JavaScript。

## 变体

### 方向

`sf-divider-horizontal` 在区块之间绘制占满宽度的水平线。`sf-divider-vertical` 用于分隔同一行中的元素，并延伸至整行高度。垂直分隔线应设置 `role="separator"` 和 `aria-orientation="vertical"`。

:::example {id="components/content-divider/orientation" label="方向"}
:::

### 标签文字

`sf-divider-content--bold`、`sf-divider-content--small` · [参考](#类名)

`sf-divider-content` 在线条中央显示字号较小、颜色柔和的无边框文字。字号／行高为 14/20，在手机和紧凑区域中为 12/16。`sf-divider-content--bold` 将文字加粗，适合章节名称。旧名称 `sf-divider-content--small` 和 `sf-divider-content-border` 如今均显示普通的无边框标签，可使用至 2027-01-01，使用情况记入 `SF.deprecations`。

:::example {id="components/content-divider/content" label="线上的标签"}
:::

### 线上的按钮

`sf-divider-buttons` · [参考](#类名)

`sf-divider-buttons` 可在线条上放置普通[按钮](/zh-hans/components/actions/buttons/) `sf-button` 和[图标按钮](/zh-hans/components/actions/icon-buttons/) `sf-icon-button`。按钮尺寸为 1/2，外观为 `outline`，间距为 8 像素（紧凑区域为 4 像素）。旧版按钮 `sf-divider-button`（含 `--left`、`--right` 和 `--solo`）可使用至 2027-01-01，使用情况记入 `SF.deprecations`。新标记请使用 `sf-button`。编辑器常用这种方式插入区块或调整区块顺序。

:::example {id="components/content-divider/buttons" label="线上的按钮"}
:::

### 区块的上下边框

`sf-divider sf-divider-borders` 在区块内容上方叠加上下两条边线，突出一个区域而不改变其尺寸。

:::example {id="components/content-divider/borders" label="上下均带线条的区块"}
:::

## 状态

### 焦点

使用 Tab 键移至线上的按钮时，`:focus-visible` 会将焦点环显示在相邻按钮上方。示例中用 `focus-visible` 类模拟焦点，CSS 对其与 `:focus-visible` 的处理方式相同。

:::example {id="components/content-divider/state-focus" label="线上的按钮获得焦点"}
:::

## 无障碍

- `<hr>` 自带表示主题转换的语义。使用其他元素时，若分隔线表达含义，应赋予 `role="separator"`；装饰性分隔线无需角色。
- 如果标签内容显而易见（如“或”），可用 `aria-hidden="true"` 隐藏它，并用 `aria-label` 为分隔线提供名称。
- 线上的无文字按钮需要 `aria-label`。成对出现的按钮应置于有名称的组中。
- 在高对比度模式下，线条和边框使用系统文字颜色，焦点环使用系统高亮色。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-divider` |
| 组成部分 | `sf-divider-borders`, `sf-divider-button--left`, `sf-divider-button--right`, `sf-divider-button--solo`, `sf-divider-button-square--left`, `sf-divider-button-square--right`, `sf-divider-buttons`, `sf-divider-content`, `sf-divider-content--bold`, `sf-divider-horizontal`, `sf-divider-vertical` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件会读取由修饰类赋值的变量。下表说明外观的组成。这些变量供内部使用，名称和实现可能变化。项目应通过共用令牌调整外观；若需深度定制智能组件，请修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-divider`）；无默认值时仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-divider--background-color` | `var(--sf-outline-variant)` | `background-color` |
| `--sf-divider--border-color` | `var(
      --sf-divider-borders--border-color,
      var(--sf-outline-variant)
    )` | `border-top-color`, `border-bottom-color`, `border-block-color` |
| `--sf-divider--gap` | `var(--sf-space-1/2)` | `gap` |
| `--sf-divider--length` | `var(--sf-text-height-1)` | `min-height`, `min-block-size` |
| `--sf-divider--thickness` | `var(--sf-px)` | `height`, `block-size`, `width`, `inline-size`, `border-top-width`, `border-bottom-width`, `border-block-width`, `border-width`, `border-inline-end-width` |
| `--sf-divider-buttons--gap` | 未指定，由修饰类设置，例如 `.sf-divider-buttons`：`var(--sf-gap--actions)` | `gap` |
| `--sf-divider-content--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-divider-content--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-divider-content--font-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-divider-content--line-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-divider-content--padding` | `var(--sf-0)` | `padding` |

## 另请参阅

- [手风琴](/zh-hans/components/content/accordion/)
