---
title: "文字装饰线"
description: "添加下划线、上划线、删除线，或移除链接等文本上的装饰线。"
---

# 文字装饰线

这些类指定文字的下划线、上划线、删除线，或移除装饰线。可用于移除链接下划线、仅在悬停时显示下划线，或标记已失效的值。

## 示例

### 装饰线类型

示例上方标出所用的类。

:::example {id="utilities/text-formatting/text-decoration" label="underline, overline, line-through, decoration-none"}
:::

### 状态

状态前缀仅在相应状态下显示装饰线。将指针移到第一个链接上，按 Tab 聚焦第二个，再按住第三个。

:::example {id="utilities/text-formatting/text-decoration-states" label="hover:, focus: 和 active:"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `underline` | `text-decoration-line: underline` | — |
| `overline` | `text-decoration-line: overline` | — |
| `line-through` | `text-decoration-line: line-through` | — |
| `decoration-none` | `text-decoration-line: none` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度前缀；状态前缀为 `active:`、`focus:`、`hover:`。例如 `active:underline`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

此类仅指定装饰线类型。可在已有装饰线的元素上添加其他类，分别调整颜色、线型、粗细和偏移：

```html
<a class="decoration-none hover:underline" href="/ru/">文档</a>
<p class="underline decoration-wavy decoration-error decoration-2">有拼写错误的词</p>
<span class="line-through color-on-surface-variant">1 990 ₽</span>
```

`decoration-none` 会移除元素自身的装饰线。对于祖先元素绘制的装饰线，需要在祖先上移除；在后代上应用此类无效。

## 限制

- `underline`、`overline` 和 `line-through` 均设置完整的 `text-decoration-line` 属性，不能叠加，只会应用层叠顺序中的最后一条规则。
- 下划线是常见的链接提示。移除正文链接的下划线时，请保留醒目的颜色，并在悬停和聚焦时显示下划线。

## 相关内容

- [装饰线颜色](/zh-hans/utilities/text-formatting/text-decoration-color/)
- [装饰线样式](/zh-hans/utilities/text-formatting/text-decoration-style/)
- [装饰线粗细](/zh-hans/utilities/text-formatting/text-formatting-thickness/)
- [下划线偏移](/zh-hans/utilities/text-formatting/text-decoration-offset/)
- [链接](/zh-hans/utilities/links/links-formatting/)
