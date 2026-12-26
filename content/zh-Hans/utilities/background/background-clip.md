---
title: "背景裁剪"
description: "将背景绘制区域限制在边框、内边距、内容或文字字形内。"
---

# 背景裁剪

`bg-clip-*` 通过 `background-clip` 指定背景的绘制范围，包括边框下方、内边距范围、仅内容区域或文字内部。可用来避免背景透过半透明或虚线边框，也可制作渐变文字。

## 示例

### 边框、内边距和内容

三个示例都具有虚线边框和内边距。仅 `bg-clip-border` 会在边框的间隙中显示背景色；`bg-clip-content` 会让内边距区域保持空白。

:::example {id="utilities/background/background-clip" label="bg-clip-border, bg-clip-padding 和 bg-clip-content"}
:::

### 字形内的背景

`bg-clip-text` 只保留字形内的背景。将文字颜色设为透明即可看到该背景。

:::example {id="utilities/background/background-clip-text" label="bg-clip-text 配合渐变"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `bg-clip-border` | `background-clip: border-box` | — |
| `bg-clip-padding` | `background-clip: padding-box` | — |
| `bg-clip-content` | `background-clip: content-box` | — |
| `bg-clip-text` | `background-clip: text` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:bg-clip-border`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

| 类 | 可见背景的范围 |
| :--- | :--- |
| `bg-clip-border` | 到边框外边缘，浏览器默认值 |
| `bg-clip-padding` | 到边框内边缘，边框下方没有背景 |
| `bg-clip-content` | 仅限内容区域，不包括内边距 |
| `bg-clip-text` | 仅限文字字形内 |

### 渐变文字

将 `bg-clip-text` 与透明文字颜色和背景图像（渐变或图片）配合使用。

```html
<h2 class="bg-clip-text color-transparent gr-line-2 gr1-primary gr2-tertiary">
  渐变标题
</h2>
```

### 视口宽度

宽度前缀从指定视口宽度起生效，例如 `md:bg-clip-padding`。

## 限制

- 同时使用 `bg-clip-text` 和 `color-transparent` 时，如果没有背景图像，文字将不可见。请在浅色和深色主题中检查渐变与页面背景的对比度。
- 此系列没有状态前缀。

## 相关内容

- [背景定位区域](/zh-hans/utilities/background/background-origin/)
- [渐变类型](/zh-hans/utilities/background/background-gradient-type/)
- [文字颜色](/zh-hans/utilities/text-formatting/text-color/)
