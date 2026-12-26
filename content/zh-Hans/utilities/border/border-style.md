---
title: "边框样式"
description: "为整个元素、某一轴或某一边设置实线、虚线、点线或双线等边框样式。"
---

# 边框样式

`border-{style}` 设置 `border-style`，可以为所有边、一个轴或单边指定实线、虚线、点线、双线或内凹效果。拖放区、草稿或插入位置等需要区别于普通实线时，可使用此类。

## 示例

### 样式

每个示例下方标出样式类，宽度和颜色分别由 `border-4` 和 `border-outline` 设置。

:::example {id="utilities/border/border-style" label="线条样式"}
:::

### 单边和单轴

单边类只改变指定边的样式，其余边仍为实线。

:::example {id="utilities/border/border-style-sides" label="单边和单轴的样式"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `border-{value}` | `border-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-start-{value}` | `border-inline-start-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-end-{value}` | `border-inline-end-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-top-{value}` | `border-top-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-bottom-{value}` | `border-bottom-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-x-{value}` | `border-inline-start-style: {value}; border-inline-end-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-y-{value}` | `border-top-style: {value}; border-bottom-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

| 类 | 效果 |
| :--- | :--- |
| `border-solid` | 实线，所有元素的默认边框样式 |
| `border-dashed` | 虚线 |
| `border-dotted` | 点线 |
| `border-double` | 双线，从 `border-3` 起可明显辨认 |
| `border-inset` | 内凹边框，上边和左边较暗 |
| `border-hidden`, `border-none` | 不显示边框 |

核心为所有元素设置 `border-style: solid`，因此只需指定宽度就能生成实线边框。需要其他线型或恢复实线时再设置样式类。

```html
<div class="border-2 border-dashed border-outline radius-surface p-4">
  将文件拖到这里
</div>
```

### 各边

| 模式 | 设置范围 |
| :--- | :--- |
| `border-top-{style}`、`border-bottom-{style}` | 上边或下边 |
| `border-inline-start-{style}`、`border-inline-end-{style}` | 行首边或行尾边 |
| `border-x-{style}` | 水平方向的两边 |
| `border-y-{style}` | 上、下两边 |

## 限制

- 水平边使用逻辑方向。从右到左书写时，`inline-start` 和 `inline-end` 交换位置。
- `border-hidden` 和 `border-none` 的区别出现在折叠边框表格中：`hidden` 也会压制相邻单元格的边框。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [边框宽度](/zh-hans/utilities/border/border-width/)
- [边框颜色](/zh-hans/utilities/border/border-color/)
- [分隔线样式](/zh-hans/utilities/divider/divider-style/)
