---
title: "装饰线样式"
description: "将文字装饰线设为实线、双线、点线、虚线或波浪线。"
---

# 装饰线样式

这些类设置文字装饰线的线型。可用波浪下划线表示错误，用虚线标记带工具提示的术语。

## 示例

以下文字使用不同的下划线线型。每个示例上方标有对应的类。

:::example {id="utilities/text-formatting/text-decoration-style" label="装饰线线型"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `decoration-solid` | `text-decoration-style: solid` | — |
| `decoration-double` | `text-decoration-style: double` | — |
| `decoration-dotted` | `text-decoration-style: dotted` | — |
| `decoration-dashed` | `text-decoration-style: dashed` | — |
| `decoration-wavy` | `text-decoration-style: wavy` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

样式类本身不会绘制装饰线。将它应用于带 `underline`、`overline`、`line-through` 的元素或链接。装饰线默认为实线，可用 `decoration-solid` 恢复。

```html
<abbr class="underline decoration-dotted" title="Cascading Style Sheets">CSS</abbr>
<span class="underline decoration-wavy decoration-error">拼写错误</span>
```

## 限制

- 过细的点线和虚线不容易辨认。请使用 `decoration-2` 或更粗的装饰线。
- 请勿仅通过线型传达含义。

## 相关内容

- [文字装饰线](/zh-hans/utilities/text-formatting/text-decoration/)
- [装饰线粗细](/zh-hans/utilities/text-formatting/text-formatting-thickness/)
- [装饰线颜色](/zh-hans/utilities/text-formatting/text-decoration-color/)
