---
title: "沿主轴对齐内容"
description: "让弹性项或网格列靠起点、居中或靠终点，并在它们之间分配剩余空间。"
---

# 沿主轴对齐内容

`justify-*` 设置 `justify-content`，控制弹性项沿主轴的位置和剩余空间的分配。在网格中，如果列的总宽度小于容器，也可用它排列各列。适用于按钮栏、页头和导航。

## 示例

### 取值

示例中的弹性容器包含三项，上方标签标出容器所用的类。

:::example {id="utilities/grid-and-flexbox-utilities/justify-content" label="justify-start … justify-evenly"}
:::

### 视口宽度

宽度前缀从指定断点起生效。调整视口：窄屏时各项居中，从 `md` 起分布到两端。

:::example {id="utilities/grid-and-flexbox-utilities/justify-content-responsive" label="justify-center md:justify-between"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `content-main-start` | `justify-content: flex-start` | — |
| `content-main-end` | `justify-content: flex-end` | — |
| `content-main-center` | `justify-content: center` | — |
| `content-main-between` | `justify-content: space-between` | — |
| `content-main-around` | `justify-content: space-around` | — |
| `content-main-evenly` | `justify-content: space-evenly` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:justify-start`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `justify-start`、`justify-center`、`justify-end` 让各项紧靠在一起，对齐到起点、中央或终点。
- `justify-between` 将首尾项贴近两端，其余空间在各项之间均分。
- `justify-around` 为每项两侧分配相同的留白，因此两端的距离等于项间距离的一半。
- `justify-evenly` 使各项之间及容器两端的间距相等。

### 页头：左侧标志与右侧菜单

```html
<header class="flex justify-between items-cross-center">
  <a href="/">标志</a>
  <nav>菜单</nav>
</header>
```

主轴取决于排列方向。使用 [`flex-col`](/zh-hans/utilities/flex/flex-direction/) 时，对齐变为垂直方向。另一轴使用 [`items-cross-*`](/zh-hans/utilities/grid-and-flexbox-utilities/align-items/)，旧式双轴类见 [`start-start` … `end-end`](/zh-hans/utilities/grid-and-flexbox-utilities/flex-align/)。

### 别名

各类还有等效名称：`content-main-start`、`content-main-center`、`content-main-end`、`content-main-between`、`content-main-around`、`content-main-evenly`。标记中建议使用 `justify-*`。

## 限制

- 这些类仅分配剩余空间。如果 `grow` 或 `flex-1` 使项目占满空间，就没有可分配的余量。
- `justify-start` 和 `justify-end` 遵循书写方向，`dir="rtl"` 时行首位于右侧。

## 相关内容

- [沿交叉轴对齐各项](/zh-hans/utilities/grid-and-flexbox-utilities/align-items/)
- [弹性布局双轴对齐](/zh-hans/utilities/grid-and-flexbox-utilities/flex-align/)
- [双轴对齐内容](/zh-hans/utilities/grid-and-flexbox-utilities/place-content/)
- [弹性布局方向](/zh-hans/utilities/flex/flex-direction/)
