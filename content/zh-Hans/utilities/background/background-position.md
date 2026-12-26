---
title: "背景位置"
description: "将背景图像放在元素的角、边或中心。"
---

# 背景位置

位置类通过 `background-position` 将图像放在元素的角、边或中心。适用于不重复的图像或小于元素的图像，也可用来选择 `bg-cover` 裁剪时保留的区域。

## 示例

### 角、边和中心

不重复图像的九种位置，各示例下方标有对应的位置类。

:::example {id="utilities/background/background-position" label="九种位置"}
:::

### 其他名称

`bg-top` 和 `bg-bottom` 分别将图像放在顶边和底边的中心。带 `inline-start` 和 `inline-end` 的类分别对应 `left` 和 `right`。

:::example {id="utilities/background/background-position-names" label="bg-top、bg-bottom 和 inline-start、inline-end 类"}
:::

### 视口宽度

宽度前缀从指定视口宽度起生效。调整视口宽度：图像最初位于左上角，从 `md` 起居中，从 `xl` 起移到右下角。

:::example {id="utilities/background/background-position-responsive" label="根据视口宽度调整位置"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `bg-bottom` | `background-position: bottom` | — |
| `bg-center` | `background-position: center` | — |
| `bg-center-top` | `background-position: center top` | — |
| `bg-center-bottom` | `background-position: center bottom` | — |
| `bg-inline-start` | `background-position: left` | — |
| `bg-inline-start-bottom` | `background-position: left bottom` | — |
| `bg-inline-start-top` | `background-position: left top` | — |
| `bg-inline-start-center` | `background-position: left center` | — |
| `bg-inline-end` | `background-position: right` | — |
| `bg-inline-end-bottom` | `background-position: right bottom` | — |
| `bg-inline-end-top` | `background-position: right top` | — |
| `bg-inline-end-center` | `background-position: right center` | — |
| `bg-top` | `background-position: top` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:bg-bottom`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

| 类 | 图像位置 |
| :--- | :--- |
| `bg-left-top`, `bg-center-top`, `bg-right-top` | 顶部，从左到右分别为左侧、居中和右侧 |
| `bg-left`, `bg-center`, `bg-right` | 高度方向居中，分别位于左侧、中心和右侧 |
| `bg-left-bottom`, `bg-center-bottom`, `bg-right-bottom` | 底部，从左到右分别为左侧、居中和右侧 |
| `bg-top`, `bg-bottom` | 顶边或底边的中心 |
| `bg-inline-start…`, `bg-inline-end…` | 与 `bg-left…`、`bg-right…` 相同 |

### 在封面中保留图像主体

`bg-cover` 会裁剪图像边缘。可以通过定位选择保留的部分，例如人像保留顶部，地平线保留底部。

```html
<div class="bg-cover bg-center-top h-f0"
     style="background-image: url(/images/portrait.jpg)"></div>
```

### 输入框图标

将不重复的小图像放在输入框边缘：

```html
<input class="bg-repeat-none bg-right bg-size-b6 p-x-2"
       style="background-image: url(/icons/search.svg)">
```

## 限制

- `bg-inline-start…` 和 `bg-inline-end…` 指定的是物理方向 `left` 和 `right`，在从右向左书写时不会互换。
- 此系列没有状态前缀。

## 相关内容

- [背景尺寸](/zh-hans/utilities/background/background-size/)
- [背景重复](/zh-hans/utilities/background/background-repeat/)
- [背景定位区域](/zh-hans/utilities/background/background-origin/)
