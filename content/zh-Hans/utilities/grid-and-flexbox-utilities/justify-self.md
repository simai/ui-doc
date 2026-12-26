---
title: "沿行轴对齐单个网格项"
description: "单独控制一个网格项在单元格内的水平对齐方式。"
---

# 沿行轴对齐单个网格项

`self-main-*` 设置 `justify-self`，独立于容器的 [`items-main-*`](/zh-hans/utilities/grid-and-flexbox-utilities/justify-items/) 控制一个网格项的水平位置。适用于某一项需要与邻项采用不同对齐方式的情况。

## 示例

### 取值

示例为单列网格，项目的宽度取决于文字。上方标签标出项目所用的类。

:::example {id="utilities/grid-and-flexbox-utilities/justify-self" label="self-main-auto … self-main-stretch"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `self-main-auto` | `justify-self: auto` | — |
| `self-main-start` | `justify-self: start` | — |
| `self-main-end` | `justify-self: end` | — |
| `self-main-center` | `justify-self: center` | — |
| `self-main-stretch` | `justify-self: stretch` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:self-main-auto`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `self-main-auto` 使该项跟随容器设置，是默认值。可在其他断点取消 `self-main-*`。
- `self-main-start`、`self-main-center`、`self-main-end` 保留项目宽度，并将其置于单元格的行首、中央或行尾。
- `self-main-stretch` 让项目占满单元格宽度。

### 表单行尾的按钮

```html
<form class="grid gap-2">
  <label>姓名 <input type="text"></label>
  <button class="self-main-end" type="submit">提交</button>
</form>
```

## 限制

- 这些类仅适用于网格。`justify-self` 对弹性容器无效。要将单个弹性项推到行尾，可使用 `m-inline-start-auto`。
- 单元格行首遵循书写方向。设置 `dir="rtl"` 时，`self-main-start` 靠右边缘对齐。

## 相关内容

- [沿行轴对齐各网格项](/zh-hans/utilities/grid-and-flexbox-utilities/justify-items/)
- [沿交叉轴对齐单项](/zh-hans/utilities/grid-and-flexbox-utilities/align-self/)
- [双轴对齐单项](/zh-hans/utilities/grid-and-flexbox-utilities/place-self/)
