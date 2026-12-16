---
title: "隐式行高"
description: "设置网格在行模板之外自动创建的行高。"
---

# 隐式行高

`auto-rows-*` 设置 `grid-auto-rows`，即网格随项目增加而创建的隐式行的高度。可让各行等高，或防止行被拉伸以填满容器。

## 示例

### 行高

示例是高度固定的三列网格，第二项包含两行文字。上方标签显示容器所用的类。

:::example {id="utilities/grid/grid-auto-rows" label="auto-rows, auto-rows-min, auto-rows-max, auto-rows-fr"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `auto-rows` | `grid-auto-rows: auto` | — |
| `auto-rows-min` | `grid-auto-rows: -webkit-min-content; grid-auto-rows: min-content` | — |
| `auto-rows-max` | `grid-auto-rows: -webkit-max-content; grid-auto-rows: max-content` | — |
| `auto-rows-fr` | `grid-auto-rows: minmax(0, 1fr)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:auto-rows`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `auto-rows` 根据内容确定行高，并在各行之间均分剩余高度。这是默认值。
- `auto-rows-min` 和 `auto-rows-max` 按内容设置高度，不额外拉伸，剩余空间留在底部。
- `auto-rows-fr` 让各行等高，最高的内容决定各行的高度。

### 等高卡片

```html
<div class="grid grid-col-1 md:grid-col-3 auto-rows-fr gap-2">
  <article>简短卡片</article>
  <article>包含多行详细说明的卡片</article>
  <article>卡片</article>
</div>
```

## 限制

- 这些类只对 [`grid-row-*`](/zh-hans/utilities/grid/grid-template-rows/) 模板之外的隐式行生效。

## 相关内容

- [隐式列宽](/zh-hans/utilities/grid/grid-auto-columns/)
- [网格行模板](/zh-hans/utilities/grid/grid-template-rows/)
- [网格自动放置](/zh-hans/utilities/grid/grid-auto-flow/)
