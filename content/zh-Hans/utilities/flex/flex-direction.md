---
title: "弹性布局方向"
description: "让弹性项按行或列排列，并选择正向或反向顺序。"
---

# 弹性布局方向

`flex-row` 和 `flex-col` 设置 `flex-direction`，决定弹性容器的主轴是行还是列。带 `-reverse` 的变体反向排列。将它们与 [`flex`](/zh-hans/utilities/layout/display/) 配合，即可设置排列方向或按视口宽度切换方向。

## 示例

### 行与列

三个项目的标记顺序始终相同。示例上方标出容器所用的类。

:::example {id="utilities/flex/flex-direction" label="flex-row, flex-row-reverse, flex-col, flex-col-reverse"}
:::

### 视口宽度

视口宽度前缀从指定断点起生效。调整视口：窄屏时项目纵向排列，从 `md` 起改为横向排列。

:::example {id="utilities/flex/flex-direction-responsive" label="flex-col md:flex-row"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `flex-row` | `flex-direction: row` | — |
| `flex-col` | `flex-direction: column` | — |
| `flex-row-reverse` | `flex-direction: row-reverse` | — |
| `flex-col-reverse` | `flex-direction: column-reverse` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:flex-row`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

- `flex-row` 是弹性容器的默认方向，也可在某个视口宽度下覆盖 `flex-col`，恢复横向排列。
- `flex-col` 使项目上下排列，适用于表单、菜单及手机上的卡片列表。
- `flex-row-reverse` 和 `flex-col-reverse` 只改变视觉顺序，标记顺序保持不变。

### 手机上纵向排列，宽屏上横向排列

```html
<div class="flex flex-col md:flex-row gap-2">
  <aside class="md:basis-1/4">筛选条件</aside>
  <main class="md:basis-3/4">列表</main>
</div>
```

排列方向也会改变对齐轴。使用 `flex-col` 时，[`justify-*`](/zh-hans/utilities/grid-and-flexbox-utilities/justify-content/) 控制垂直对齐，[`items-cross-*`](/zh-hans/utilities/grid-and-flexbox-utilities/align-items/) 控制水平对齐。

## 限制

- `flex-row` 遵循书写方向：在 `dir="rtl"` 时从右到左排列，`flex-row-reverse` 则从左到右。
- `-reverse` 会使视觉顺序与键盘焦点及屏幕阅读器使用的标记顺序不同。如果顺序影响含义，请调整标记顺序。

## 相关内容

- [显示方式](/zh-hans/utilities/layout/display/)
- [弹性项换行](/zh-hans/utilities/flex/flex-wrap/)
- [视觉顺序](/zh-hans/utilities/grid-and-flexbox-utilities/order/)
- [沿主轴对齐内容](/zh-hans/utilities/grid-and-flexbox-utilities/justify-content/)
