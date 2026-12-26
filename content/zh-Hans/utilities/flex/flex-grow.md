---
title: "弹性项的增长"
description: "控制弹性项能否占用容器中的剩余空间。"
---

# 弹性项的增长

`grow` 和 `grow-none` 设置 `flex-grow`，决定弹性项能否沿主轴扩展。需要让某一项填满一行中其余空间时，可使用 `grow`。

## 示例

### grow 和 grow-none

上方标签指出类应用在哪些项目上。

:::example {id="utilities/flex/flex-grow" label="grow 和 grow-none"}
:::

### 视口宽度

宽度前缀从指定断点起生效。调整视口：从 `md` 起，中间的项目会扩展。

:::example {id="utilities/flex/flex-grow-responsive" label="grow-none md:grow"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `grow` | `flex-grow: 1` | — |
| `grow-none` | `flex-grow: 0` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:grow`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `grow` 允许项目占用剩余空间。如果多项都使用 `grow`，它们在各自原有内容宽度的基础上均分剩余空间。
- `grow-none` 使项目保持原有尺寸。这是默认值，也可用于覆盖其他断点设置的 `grow`。

### 同一行中的输入框和按钮

```html
<div class="flex gap-1">
  <input class="grow" type="search" aria-label="搜索">
  <button type="button">查找</button>
</div>
```

需要忽略内容宽度、让各项等宽时，请使用 [`flex-1`](/zh-hans/utilities/flex/flexibility/)。它同时设置增长系数和零基准尺寸。

## 限制

- 仅对弹性容器的直接子项生效。
- `grow` 没有最大宽度限制。若需限制增长，请添加 `max-w-*`。

## 相关内容

- [弹性项的伸缩](/zh-hans/utilities/flex/flexibility/)
- [弹性项的收缩](/zh-hans/utilities/flex/flex-shrink/)
- [弹性基准尺寸](/zh-hans/utilities/flex/flex-basis/)
