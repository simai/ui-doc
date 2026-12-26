---
title: "沿交叉轴对齐各项"
description: "让弹性项或网格项沿交叉轴靠起点、居中、靠终点、基线对齐或拉伸。"
---

# 沿交叉轴对齐各项

`items-cross-*` 设置 `align-items`，决定各项在交叉轴上的位置。在横向弹性布局中，它控制垂直对齐；在网格中，它控制项在单元格中的垂直位置。可用于居中对齐图标和文字，或防止卡片被拉伸至相邻卡片的高度。

## 示例

### 取值

示例是高度固定的弹性容器，第二项有两行文本。上方标出容器所用的类。

:::example {id="utilities/grid-and-flexbox-utilities/align-items" label="items-cross-start, center, end, stretch"}
:::

### 基线

各项文字大小不同。居中对齐以元素中心为准，基线对齐则让文字的基线对齐。

:::example {id="utilities/grid-and-flexbox-utilities/align-items-baseline" label="items-cross-center 和 items-cross-baseline"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `items-cross-start` | `align-items: start` | — |
| `items-cross-end` | `align-items: end` | — |
| `items-cross-center` | `align-items: center` | — |
| `items-cross-baseline` | `align-items: baseline` | — |
| `items-cross-stretch` | `align-items: stretch` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:items-cross-start`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `items-cross-stretch` 使各项占满行高，是默认行为。可在其他视口宽度恢复此设置。
- `items-cross-start`、`items-cross-center`、`items-cross-end` 让各项保留自身高度，并在起点、中央或终点对齐。
- `items-cross-baseline` 将各项的文字基线对齐，适用于大数字旁的标签或标签字号不同的表单字段。

### 图标与标签

```html
<a class="flex items-cross-center gap-1" href="/profile">
  <img class="w-c0 h-c0" src="profile.svg" alt="">
  个人资料
</a>
```

单个项目可以使用 [`self-cross-*`](/zh-hans/utilities/grid-and-flexbox-utilities/align-self/) 覆盖对齐方式。设置双轴对齐可使用 [`items-*`](/zh-hans/utilities/grid-and-flexbox-utilities/place-items/)。

## 限制

- 使用 [`flex-col`](/zh-hans/utilities/flex/flex-direction/) 时，交叉轴为水平方向，对齐变为横向对齐。
- `items-cross-stretch` 不会拉伸已有显式高度的项目。

## 相关内容

- [沿交叉轴对齐单项](/zh-hans/utilities/grid-and-flexbox-utilities/align-self/)
- [沿主轴对齐内容](/zh-hans/utilities/grid-and-flexbox-utilities/justify-content/)
- [双轴对齐各项](/zh-hans/utilities/grid-and-flexbox-utilities/place-items/)
