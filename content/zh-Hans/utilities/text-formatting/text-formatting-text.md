---
title: "文本格式"
description: "将文字显示为大写、小写或每个单词的首字母大写。"
---

# 文本格式

这些类可更改文字显示时的大小写，同时保留标记中的原文。适用于设计要求使用大写的标签、按钮和区段标题。

## 示例

示例上方标出所用的类。

:::example {id="utilities/text-formatting/text-formatting-text" label="uppercase, lowercase, capitalize, normalcase"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `lowercase` | `text-transform: lowercase` | — |
| `uppercase` | `text-transform: uppercase` | — |
| `capitalize` | `text-transform: capitalize` | — |
| `normalcase` | `text-transform: none` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

在标记中按通常的大小写书写，通过类显示大写，便于复制文字和使用屏幕阅读器。`normalcase` 可取消通过类设置或从父元素继承的大小写转换。

```html
<p class="uppercase tracking-wide text-1/2">区段</p>
<h2 class="uppercase">标题 <span class="normalcase">iOS</span></h2>
```

全大写文字显得较密，较短的标签可以添加 `tracking-wide` 增加字间距。

## 限制

- `capitalize` 将每个单词（包括介词）的首字母转为大写，其他字母保持原样。
- 转换结果取决于语言。请为文档或区块设置 `lang`，以便浏览器选择相应的大小写规则。
- 大段全大写文字较难阅读，建议仅用于标签和短标题。

## 相关内容

- [字距](/zh-hans/utilities/typography/letter-spacing/)
- [小型大写字母（font-variant）](/zh-hans/utilities/typography/font-variant/)
