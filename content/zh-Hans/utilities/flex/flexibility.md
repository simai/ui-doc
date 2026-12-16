---
title: "弹性项的伸缩"
description: "用一个类设置弹性项能否增长、能否收缩，以及它的基准尺寸。"
---

# 弹性项的伸缩

`flex-*` 设置简写属性 `flex`，同时控制弹性项的增长、收缩和基准尺寸。使用常见组合时，可代替单独设置 `grow`、`shrink` 和 `basis-*`。

## 示例

### 增长

三个项目的文字长短不同，但每项都使用相同的类。`flex-1` 使项目等宽；`flex-auto` 让文字长的一项仍较宽；`flex-initial` 禁止增长，剩余空间留空。

:::example {id="utilities/flex/flexibility" label="flex-1, flex-auto 和 flex-initial"}
:::

### 收缩

容器宽度小于项目总宽度。`flex-none` 或 `flex-content` 使项目保留文本宽度，`flex-initial` 则允许收缩并换行。

:::example {id="utilities/flex/flexibility-none" label="窄容器中的 flex-none、flex-content 和 flex-initial"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `flex-1` | `flex: 1 1 0%` | — |
| `flex-auto` | `flex: 1 1 auto` | — |
| `flex-content` | `flex: 1 0 auto` | — |
| `flex-initial` | `flex: 0 1 auto` | — |
| `flex-none` | `flex: none` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:flex-1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

| 类 | 可增长 | 可收缩 | 基准尺寸 |
| :--- | :--- | :--- | :--- |
| `flex-1` | 是 | 是 | 零，项目均分空间 |
| `flex-auto` | 是 | 是 | 自身尺寸 |
| `flex-content` | 是 | 否 | 自身尺寸 |
| `flex-initial` | 否 | 是 | 自身尺寸 |
| `flex-none` | 否 | 否 | 自身尺寸 |

`flex-initial` 与弹性项的默认值相同，可以在另一个断点恢复默认行为。

### 等宽列

```html
<div class="flex gap-2">
  <div class="flex-1">列</div>
  <div class="flex-1">包含较长文字的列</div>
  <div class="flex-1">列</div>
</div>
```

### 侧栏与主内容区

```html
<div class="flex gap-2">
  <aside class="flex-none w-g0">固定宽度面板</aside>
  <main class="flex-1 min-w-0">主内容区</main>
</div>
```

## 限制

- 仅对弹性容器的直接子项生效。
- `flex-1` 不会让项目小于最长单词或图片。需要进一步收缩时，请添加 `min-w-0`。
- 此处的 `flex` 是作用于弹性项的 CSS 属性。让元素成为弹性容器的 `flex` 类见[显示方式](/zh-hans/utilities/layout/display/)。

## 相关内容

- [弹性项的增长](/zh-hans/utilities/flex/flex-grow/)
- [弹性项的收缩](/zh-hans/utilities/flex/flex-shrink/)
- [弹性基准尺寸](/zh-hans/utilities/flex/flex-basis/)
- [显示方式](/zh-hans/utilities/layout/display/)
