---
title: "沿交叉轴对齐单项"
description: "为单个弹性项或网格项设置独立的交叉轴对齐方式。"
---

# 沿交叉轴对齐单项

`self-cross-*` 设置 `align-self`，使单项沿交叉轴对齐时独立于容器的 [`items-cross-*`](/zh-hans/utilities/grid-and-flexbox-utilities/align-items/)。适用于一行中需采用不同位置的项目，例如贴在卡片底部的按钮或顶角的图标。

## 示例

### 取值

容器使用 `items-cross-stretch`，两端的项目被拉伸至整行高度，中间项目按自身的类对齐。

:::example {id="utilities/grid-and-flexbox-utilities/align-self" label="self-cross-auto … self-cross-baseline"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `self-cross-auto` | `align-self: auto` | — |
| `self-cross-start` | `align-self: start` | — |
| `self-cross-end` | `align-self: end` | — |
| `self-cross-center` | `align-self: center` | — |
| `self-cross-stretch` | `align-self: stretch` | — |
| `self-cross-baseline` | `align-self: baseline` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:self-cross-auto`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `self-cross-auto` 跟随容器设置，是默认值，也可在其他断点取消 `self-cross-*`。
- `self-cross-start`、`self-cross-center`、`self-cross-end` 保持项目自身高度，并对齐到起点、中央或终点。
- `self-cross-stretch` 让项目占满行高。
- `self-cross-baseline` 让文字与其他同样使用基线对齐的邻项对齐。

### 保持自身大小的按钮

```html
<div class="flex gap-2">
  <p>这里是一段较长的说明文字，会分成多行显示。</p>
  <button class="self-cross-start" type="button">查看详情</button>
</div>
```

## 限制

- 将类放在弹性容器或网格容器的直接子项上。
- 使用 [`flex-col`](/zh-hans/utilities/flex/flex-direction/) 时，交叉轴为水平方向，该类控制横向对齐。

## 相关内容

- [沿交叉轴对齐各项](/zh-hans/utilities/grid-and-flexbox-utilities/align-items/)
- [沿行轴对齐单个网格项](/zh-hans/utilities/grid-and-flexbox-utilities/justify-self/)
- [双轴对齐单项](/zh-hans/utilities/grid-and-flexbox-utilities/place-self/)
