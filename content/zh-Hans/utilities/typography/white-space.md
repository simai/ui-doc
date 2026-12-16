---
title: "空白处理"
description: "控制是否保留标记中的空格和换行，以及文本是否自动折行。"
---

# 空白处理

这些类设置 `white-space`，控制连续空格是否合并、源文本中的换行是否保留，以及文字是否随块的宽度自动折行。适用于地址、诗歌、代码和用户输入的文本。

## 示例

每个示例的源文本相同，包含连续空格、换行和第二行开头的缩进。

:::example {id="utilities/typography/white-space" label="whitespace-normal, wrap-none, pre, pre-line, pre-wrap"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `pre` | `white-space: pre` | — |
| `pre-line` | `white-space: pre-line` | — |
| `pre-wrap` | `white-space: pre-wrap` | — |
| `whitespace-normal` | `white-space: normal` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

| 类 | 连续空格 | 源文本换行 | 自动折行 |
|:---|:---|:---|:---|
| `whitespace-normal` | 合并 | 转为空格 | 是 |
| `wrap-none` | 合并 | 转为空格 | 否 |
| `pre` | 保留 | 保留 | 否 |
| `pre-line` | 合并 | 保留 | 是 |
| `pre-wrap` | 保留 | 保留 | 是 |

使用 `pre-line` 或 `pre-wrap` 显示用户输入的评论、地址等文本，可以保留其换行：

```html
<p class="pre-line">{{ comment }}</p>
```

## 限制

- `wrap-none` 和 `pre` 不会自动折行，过长的行会超出边缘。可添加 `overflow-auto` 滚动或 `truncate` 截断。
- `pre` 和 `pre-wrap` 也会保留标记中每行开头的空格。若不希望出现额外缩进，请让文本从行首开始。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [文本换行](/zh-hans/utilities/typography/text-wrap/)
- [单词断行](/zh-hans/utilities/typography/word-break/)
- [文本溢出](/zh-hans/utilities/typography/text-overflow/)
