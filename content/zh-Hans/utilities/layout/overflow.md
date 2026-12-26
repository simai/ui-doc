---
title: "溢出"
description: "指定内容超出元素时是继续显示、裁切还是滚动。"
---

# 溢出

`overflow-*` 通过 `overflow` 设置两个轴的行为，也可通过 `overflow-x` 或 `overflow-y` 仅设置一个轴。适用于宽度或高度受限且可能装不下内容的列表、表格、面板和卡片。

## 示例

### 两个轴

所有示例的高度和文本相同。上方标签显示所用的类。

:::example {id="utilities/layout/overflow" label="overflow-visible、overflow-hidden、overflow-auto 和 overflow-scroll"}
:::

### 单个轴

含 `-x-` 或 `-y-` 的类只控制一个轴，分别适合宽行的水平滚动和列表的垂直滚动。

:::example {id="utilities/layout/overflow-axis" label="overflow-x-* 和 overflow-y-*"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `overflow-auto` | `overflow: auto` | — |
| `overflow-hidden` | `overflow: hidden` | — |
| `overflow-visible` | `overflow: visible` | — |
| `overflow-scroll` | `overflow: scroll` | — |
| `overflow-x-auto` | `overflow-x: auto` | — |
| `overflow-y-auto` | `overflow-y: auto` | — |
| `overflow-x-hidden` | `overflow-x: hidden` | — |
| `overflow-y-hidden` | `overflow-y: hidden` | — |
| `overflow-x-visible` | `overflow-x: visible` | — |
| `overflow-y-visible` | `overflow-y: visible` | — |
| `overflow-x-scroll` | `overflow-x: scroll` | — |
| `overflow-y-scroll` | `overflow-y: scroll` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:overflow-auto`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `overflow-visible` 是默认值。内容可以越过元素边界，甚至覆盖邻项。
- `overflow-hidden` 裁切超出边界的内容，不显示滚动条。适合带图片的圆角卡片和装饰图层。
- `overflow-auto` 仅在内容放不下时显示滚动条，适用于大多数滚动区域。
- `overflow-scroll` 即使内容未溢出也会保留滚动条空间，避免内容变化时布局移动。系统若使用覆盖式滚动条（如 macOS 的默认行为），滚动条仍仅在滚动时出现。

### 水平滚动的宽表格

```html
<div class="overflow-x-auto">
  <table class="w-full">…</table>
</div>
```

### 固定高度的可滚动面板

```html
<ul class="h-f4 overflow-y-auto">…</ul>
```

### 仅在部分视口宽度下滚动

使用视口宽度前缀后，类从指定宽度开始生效：

```html
<div class="overflow-x-auto md:overflow-visible"></div>
```

## 限制

- 如果一个轴的值不是 `visible`，另一个轴的 `visible` 会计算为 `auto`。因此 `overflow-x-hidden overflow-y-visible` 在垂直方向会滚动。
- 要看到裁切或滚动效果，需限制区域的宽度或高度。
- 滚动区域内没有可聚焦元素时，请添加 `tabindex="0"` 及无障碍名称，以支持键盘操作。
- 除 `overflow-visible` 外，其他值都会沿边界裁切后代的阴影和突出部分，包括绝对定位的提示框和菜单。
- 此系列没有状态前缀。

## 相关内容

- [滚动边界行为](/zh-hans/utilities/overscroll/overscroll-behavior/)
- [文本溢出](/zh-hans/utilities/typography/text-overflow/)
- [宽高比](/zh-hans/utilities/layout/aspect-ratio/)
