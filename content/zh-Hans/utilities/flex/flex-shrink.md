---
title: "弹性项的收缩"
description: "控制容器空间不足时弹性项能否收缩。"
---

# 弹性项的收缩

`shrink` 和 `shrink-none` 设置 `flex-shrink`，决定容器装不下所有子项时，项目能否小于基准尺寸。图标、头像、按钮等需要保持大小时可使用 `shrink-none`。

## 示例

### shrink 和 shrink-none

三个 `w-f0` 项的总宽度超过容器。使用 `shrink` 时它们等量收缩；若其中一项使用 `shrink-none`，该项保持宽度，只有其他项收缩。

:::example {id="utilities/flex/flex-shrink" label="shrink 和 shrink-none"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `shrink` | `flex-shrink: 1` | — |
| `shrink-none` | `flex-shrink: 0` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:shrink`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `shrink` 允许项目收缩，是弹性项的默认值。可以用它恢复在其他断点取消的收缩行为。
- `shrink-none` 使项目不会小于基准尺寸。

### 长文本旁的图标

```html
<div class="flex gap-1 items-cross-center">
  <img class="shrink-none w-d0 h-d0" src="avatar.png" alt="">
  <span class="min-w-0">需要换行显示的长用户名</span>
</div>
```

## 限制

- 弹性项默认不会缩小到小于最长单词或图片。如果需要比内容更窄，请添加 `min-w-0`（在 `flex-col` 中使用 `min-h-0`）。
- 仅对弹性容器的直接子项生效。

## 相关内容

- [弹性项的增长](/zh-hans/utilities/flex/flex-grow/)
- [弹性项的伸缩](/zh-hans/utilities/flex/flexibility/)
- [弹性基准尺寸](/zh-hans/utilities/flex/flex-basis/)
