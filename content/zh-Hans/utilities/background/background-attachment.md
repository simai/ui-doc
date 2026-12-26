---
title: "背景附着方式"
description: "控制滚动页面或元素自身内容时背景图像的移动方式。"
---

# 背景附着方式

`bg-scroll`、`bg-local` 和 `bg-fixed` 通过 `background-attachment` 将背景分别固定到元素的边框、可滚动内容或浏览器视口。可用于具有背景图像和内部滚动区的区块，或在页面滚动时保持背景静止。

## 示例

用滚轮或手势滚动各个面板，也可按 Tab 聚焦后使用键盘滚动。`bg-scroll` 让背景在面板内保持原位，`bg-local` 让背景随内容滚动，`bg-fixed` 将背景固定到浏览器视口。

:::example {id="utilities/background/background-attachment" label="bg-scroll, bg-local 和 bg-fixed"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `bg-fixed` | `background-attachment: fixed` | — |
| `bg-local` | `background-attachment: local` | — |
| `bg-scroll` | `background-attachment: scroll` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:bg-fixed`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

| 类 | 滚动元素内容时 | 滚动页面时 |
| :--- | :--- | :--- |
| `bg-scroll` | 保持原位 | 随元素移动 |
| `bg-local` | 随内容移动 | 随元素移动 |
| `bg-fixed` | 保持原位 | 相对视口保持原位 |

浏览器默认采用 `bg-scroll`。在较宽屏幕上需要恢复此行为时，可以显式添加带宽度前缀的类。

### 与尺寸和位置搭配使用

附着类只控制背景固定到哪里。使用相应的工具类设置尺寸、位置和重复方式；在项目 CSS 或 `style` 属性中通过 `background-image` 指定图像。

```html
<section class="bg-fixed bg-cover bg-center"
         style="background-image: url(/images/hero.jpg)">
  …
</section>
```

### 视口宽度

宽度前缀从指定视口宽度起生效。例如，`md:bg-fixed` 仅在较宽屏幕上启用固定背景。

```html
<section class="bg-scroll md:bg-fixed bg-cover">…</section>
```

## 限制

- 移动浏览器经常忽略 `bg-fixed`，按 `bg-scroll` 绘制背景。可用宽度前缀限定效果。
- 使用 `bg-fixed` 会在每次滚动时重绘背景，长页面可能因此变慢。
- 此系列没有状态前缀。

## 相关内容

- [背景尺寸](/zh-hans/utilities/background/background-size/)
- [背景位置](/zh-hans/utilities/background/background-position/)
- [溢出](/zh-hans/utilities/layout/overflow/)
