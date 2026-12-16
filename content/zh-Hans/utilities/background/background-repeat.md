---
title: "背景重复"
description: "指定背景图像是否重复以及沿哪些轴重复。"
---

# 背景重复

`bg-repeat*` 通过 `background-repeat` 设置背景图像沿水平轴、垂直轴或双轴重复，也可让图像仅出现一次。适用于平铺图案和无需重复的单张图像。

## 示例

以下示例为同一图块应用不同的重复方式。示例宽度不是图块宽度的整数倍：`bg-repeat` 裁剪边缘图块，`bg-repeat-space` 在完整图块之间留出间隙，`bg-repeat-round` 则缩放图块。

:::example {id="utilities/background/background-repeat" label="背景重复类"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `bg-repeat` | `background-repeat: repeat` | — |
| `bg-repeat-none` | `background-repeat: no-repeat` | — |
| `bg-repeat-x` | `background-repeat: repeat-x` | — |
| `bg-repeat-y` | `background-repeat: repeat-y` | — |
| `bg-repeat-round` | `background-repeat: round` | — |
| `bg-repeat-space` | `background-repeat: space` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:bg-repeat`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

| 类 | 图像排列方式 |
| :--- | :--- |
| `bg-repeat` | 沿双轴重复，裁剪边缘图块；浏览器默认值 |
| `bg-repeat-x` | 沿水平方向重复一行 |
| `bg-repeat-y` | 沿垂直方向重复一列 |
| `bg-repeat-none` | 仅显示一张图像 |
| `bg-repeat-space` | 仅显示完整图块，图块间均匀留白 |
| `bg-repeat-round` | 缩小或拉伸图块，使完整图块恰好填满元素 |

### 单张图像

对于插画或图标，可将 `bg-repeat-none` 与位置和尺寸类配合使用：

```html
<div class="bg-repeat-none bg-center bg-contain h-f0"
     style="background-image: url(/images/empty-state.svg)"></div>
```

宽度前缀从指定视口宽度起生效，例如 `md:bg-repeat-none`。

## 限制

- 图像大于元素时，`bg-repeat` 和 `bg-repeat-space` 都只会显示一个被裁剪的图块。
- 此系列没有状态前缀。

## 相关内容

- [背景尺寸](/zh-hans/utilities/background/background-size/)
- [背景位置](/zh-hans/utilities/background/background-position/)
- [背景图案](/zh-hans/utilities/background/background-pattern/)
