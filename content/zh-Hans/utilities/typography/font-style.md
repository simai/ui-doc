---
title: "字体样式"
description: "将文本设为斜体或恢复正体，例如取消 em 标签的默认斜体。"
---

# 字体样式

`italic` 设置斜体，`italic-none` 恢复正体。需要改变外观而无须表达语义上的强调时，可使用这些类。

## 示例

`italic-none` 可以覆盖浏览器为 `em` 标签提供的默认斜体。

:::example {id="utilities/typography/font-style" label="italic 和 italic-none"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `italic` | `font-style: italic` | — |
| `italic-none` | `font-style: normal` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

表达语义上的强调时请使用 `<em>`，浏览器会默认以斜体显示，屏幕阅读器也能识别其含义。仅改变外观时使用工具类：

```html
<p class="italic color-on-surface-variant">插图说明</p>
<em class="italic-none weight-bold">用粗体取代斜体强调</em>
```

## 限制

- 字体缺少斜体字形时，浏览器会将正体字形倾斜来模拟斜体。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [字重](/zh-hans/utilities/typography/font-weight/)
- [字体族](/zh-hans/utilities/typography/font-family/)
