---
title: "焦点"
description: "焦点环标明键盘用户当前操作的元素。"
---

# 焦点

焦点环标明键盘用户当前操作的元素。整个框架共用一套焦点环设置，各组件中的指示清晰且一致，可以集中调整。

## 全系统共用的焦点环

通过键盘操作时，用户靠焦点指示判断当前位置。组件共用以下四个变量来绘制焦点环：

| 变量 | 值 | 原因 |
|:---|:---|:---|
| `--sf-focus--width` | 2 px | 满足 WCAG 2.2 对指示器面积的最低要求；1 px 的环达不到该面积 |
| `--sf-focus--style` | `solid` | 半透明环的对比度仅为 1.4:1，低于所需的 3:1 |
| `--sf-focus--offset` | 1 px | 留出空隙，使控件背后的表面衬托出焦点环 |
| `--sf-focus--color` | `--sf-focus` 角色（见[功能角色](/zh-hans/guide/colour/colour-roles/#辅助角色)） | 只需在项目中更改一次，即可在所有组件中生效 |

焦点环的宽度和偏移使用 `--sf-px` 以像素指定。在任何根字号下，它都是 2 px 的实线，与控件相距 1 px。

下面的示例展示焦点环的组成。核心的全局规则已为获得键盘焦点的元素绘制焦点环（见[特殊情况](#特殊情况)），项目仅在需要不同外观时才需编写控件规则：

```css
.project-control:focus-visible {
    outline: var(--sf-focus--width) var(--sf-focus--style) var(--sf-focus--color);
    outline-offset: var(--sf-focus--offset);
}
```

这些值来自实际测量。例如，焦点环贴着开关的蓝色轨道时，对比度为 1.0:1；留出一个像素即可解决。

## 键盘焦点

焦点环通过 `:focus-visible` 在键盘交互时出现。使用鼠标点击时，指针已标明目标，通常无需显示焦点环。

- 请保留 `:focus-visible`；改用 `:focus` 会让每次鼠标点击都出现焦点环。

## 用轮廓绘制焦点环

使用 `outline` 绘制焦点环。阴影与元素的层级效果共用一个属性，还可能覆盖相邻元素，并在高对比度模式下消失。

工具类也区分这两种效果：`focus-visible:outline-*` 绘制轮廓，`focus-visible:ring-*` 绘制阴影（见[环](/zh-hans/utilities/outline/ring/)）。焦点指示应使用轮廓，并采用 `focus-visible:` 前缀，因为 `focus:` 也会在鼠标点击后生效。在高对比度模式（`forced-colors`）下，浏览器会将轮廓替换为系统颜色，使用元素文本颜色或选中颜色 `Highlight`。自定义控件无需为此额外设置颜色。

## 特殊情况

- **紧邻其他元素的控件**，例如按钮组中的分段、选项卡、日历单元格和列表行。向外绘制的焦点环可能覆盖邻项，或被滚动容器裁切。使用 `outline-offset: calc(var(--sf-focus--width) * -1)` 将轮廓向内绘制。
- **有填充色的元素。** 填充色和焦点环可能取自同一调色板的相邻等级。例如，深色主题中主按钮的填充色与焦点环的对比度为 1.31:1。填充按钮会在内部以标签颜色再画一条线，因为标签与背景本身就有足够的对比度。这条线与按钮层级阴影叠加。
- **项目的自定义控件。** 核心的全局规则 `:focus-visible { outline: … var(--sf-focus--*) }` 位于 `sf.base` 层。它会为获得键盘焦点的任何元素绘制焦点环，包括设置了 `tabindex="0"` 或 `role="button"` 的项目元素。只有在需要改变焦点环（如向内绘制）时才需另写 `:focus-visible` 规则。`.focus-visible` 类也会绘制相同的环。
- **焦点环的归属。** 全局规则会为持有焦点的元素绘制轮廓。如果组件在可见的外层元素上绘制焦点环（如输入框边框、复选框方框或开关轨道），请移除内部原生元素的焦点环，否则会同时显示两个：

  ```css
  .project-field:has(input:focus-visible) .project-field-box {
      outline: var(--sf-focus--width) var(--sf-focus--style) var(--sf-focus--color);
      outline-offset: var(--sf-focus--offset);
  }

  .project-field input:focus-visible {
      outline: none;
  }
  ```

使用规则：

- 移除焦点环时必须提供等效指示。单独设置 `outline: none` 会让键盘用户看不出当前位置。
- 避免用阴影绘制焦点环，它会遮住邻项，并在高对比度模式下消失。
- 请复用颜色角色 `--sf-focus`，以便一次更改在整个项目中生效。

## 相关内容

- [功能角色](/zh-hans/guide/colour/colour-roles/#辅助角色)介绍 `--sf-focus` 颜色角色。
- [层级、表面与阴影](/zh-hans/guide/colour/elevation/)介绍表示层级的阴影。
- [链接](/zh-hans/guide/size-and-type/typography/#链接)说明链接的焦点行为。
