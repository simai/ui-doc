---
title: "层叠上下文"
description: "为元素建立独立的层叠上下文，使内部的颜色混合不会影响外部背景。"
---

# 层叠上下文

`isolate` 设置 `isolation: isolate`，让元素建立自己的层叠上下文。后代的颜色混合与 `z` 轴排序被限制在其中。如需将 [`mix-blend-*`](/zh-hans/utilities/filters/mix-blend-mode/) 的效果限制在组内，或防止后代的 `z-index` 与页面的其他图层竞争，可使用该类。

## 示例

两个示例都将带 `mix-blend-multiply` 的块放在彩色背景上的分组内。上方标出组所用的类。没有独立上下文时，块与组外背景混合；使用 `isolate` 则仅在组内混合。

:::example {id="utilities/layout/isolation" label="isolation-auto 和 isolate"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `isolate` | `isolation: isolate` | — |
| `isolation-auto` | `isolation: auto` | — |
| `auto` | `isolation: auto` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:isolate`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 限定颜色混合范围

将 `isolate` 放在参与混合的图层最近的共同父元素上。图层在组内互相混合，组外背景不受影响。

```html
<div class="bg-primary color-on-primary p-3">
  <div class="isolate">
    <div class="mix-blend-multiply bg-tertiary p-2">仅在组内混合</div>
  </div>
</div>
```

### 限定 z-index 范围

在带有 `isolate` 的元素内，后代的 [`z-index`](/zh-hans/utilities/layout/z-index/) 只在该上下文中相互比较。例如，卡片内图层即使 `z-index` 更高，也不能超越位于卡片之上的定位页头。

### 恢复默认行为

`isolation-auto` 可恢复默认值，例如仅在部分视口宽度下恢复：

```html
<div class="isolate md:isolation-auto"></div>
```

## 限制

- 其他属性也会建立层叠上下文，例如小于 1 的 `opacity`、`transform`、`filter`，以及搭配 `z-index` 的 `position`。`isolation-auto` 不会移除由这些属性创建的上下文。
- `auto` 是 `isolation-auto` 的别名。建议使用 `isolation-auto`，名称更能说明所设置的属性。
- 此系列没有状态前缀。

## 相关内容

- [颜色混合](/zh-hans/utilities/filters/mix-blend-mode/)
- [层叠顺序](/zh-hans/utilities/layout/z-index/)
