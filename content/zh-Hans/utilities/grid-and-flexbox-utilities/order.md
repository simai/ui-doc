---
title: "视觉顺序"
description: "调整弹性项或网格项的显示顺序，同时保留原标记顺序。"
---

# 视觉顺序

`order-*` 设置 `order`，决定弹性项或网格项在相邻项目间的显示位置。数值越小越靠前。适合在不同视口宽度下调整块的位置，同时保留标记顺序。

## 示例

### 排列顺序

示例按标记顺序为项目编号，编号旁标出所用的类。未设置类的项目排序值为 `0`。

:::example {id="utilities/grid-and-flexbox-utilities/order" label="order-1 … order-last 和 order-none"}
:::

### 视口宽度

宽度前缀从指定断点起生效。调整视口：在窄屏上，第 1 项显示在最后，从 `md` 起显示在最前。

:::example {id="utilities/grid-and-flexbox-utilities/order-responsive" label="order-last md:order-first"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `order-1` | `order: 1` | — |
| `order-2` | `order: 2` | — |
| `order-3` | `order: 3` | — |
| `order-4` | `order: 4` | — |
| `order-5` | `order: 5` | — |
| `order-6` | `order: 6` | — |
| `order-7` | `order: 7` | — |
| `order-8` | `order: 8` | — |
| `order-9` | `order: 9` | — |
| `order-10` | `order: 10` | — |
| `order-11` | `order: 11` | — |
| `order-12` | `order: 12` | — |
| `order-first` | `order: -9999` | — |
| `order-last` | `order: 9999` | — |
| `order-none` | `order: 0` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:order-1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `order-1` … `order-12` 指定相对于邻项的顺序。相同数值的项目按标记顺序显示。
- `order-first` 让项目排在最前，`order-last` 让项目排在最后。
- `order-none` 恢复默认顺序（`0`），可在其他视口宽度下取消 `order-*`。

### 在手机上将图片放在文字下方

```html
<div class="flex flex-col md:flex-row gap-2">
  <img class="order-last md:order-first" src="photo.jpg" alt="照片">
  <p>手机上优先显示的文字</p>
</div>
```

## 限制

- 这些类只改变显示顺序。键盘焦点和屏幕阅读器遵循标记顺序，因此链接和表单字段应直接在标记中调整顺序。
- 只对弹性容器或网格的直接子项生效。

## 相关内容

- [弹性布局方向](/zh-hans/utilities/flex/flex-direction/)
- [网格自动放置](/zh-hans/utilities/grid/grid-auto-flow/)
