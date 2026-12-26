---
title: "行长"
description: "以标称字符数限制文本块宽度，使每行保持适宜的阅读长度。"
---

# 行长

`measure-*` 类按 52、80 或 96 个字符单位限制块的最大宽度。适用于文章段落、说明和表单，可避免宽屏上的文字横跨整个视口。

## 示例

### 取值

背景标出内容块的宽度。

:::example {id="utilities/typography/text-max-width" label="measure-narrow, measure, measure-wide"}
:::

### 视口宽度

调整视口宽度：从 `lg` 起，每行可容纳更多文字。

:::example {id="utilities/typography/text-max-width-responsive" label="measure-narrow lg:measure-wide"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `measure` | `max-width: var(--sf-measure-80)` | — |
| `measure-wide` | `max-width: var(--sf-measure-96)` | — |
| `measure-narrow` | `max-width: var(--sf-measure-52)` | — |
| `measure-20` | `max-width: var(--sf-measure-20)` | — |
| `measure-28` | `max-width: var(--sf-measure-28)` | — |
| `measure-36` | `max-width: var(--sf-measure-36)` | — |
| `measure-44` | `max-width: var(--sf-measure-44)` | — |
| `measure-52` | `max-width: var(--sf-measure-52)` | — |
| `measure-64` | `max-width: var(--sf-measure-64)` | — |
| `measure-80` | `max-width: var(--sf-measure-80)` | — |
| `measure-96` | `max-width: var(--sf-measure-96)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:measure`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |

## 用法

宽度来自 `--sf-measure-*` 等级。一个字符单位等于正文字号的一半（`--sf-measure--char`），每个等级包含 N 个单位。因此宽度会随文本大小、密度和浏览器字号同步变化，保持相同的标称字符数。

| 类 | 宽度 | 16 px 正文字号时 | 场景 |
|:---|:---|:---|:---|
| `measure-narrow` | `--sf-measure-52` | 416 px | 窄栏、说明、图片旁的文字 |
| `measure` | `--sf-measure-80` | 640 px | 正文 |
| `measure-wide` | `--sf-measure-96` | 768 px | 参考资料、正文中的表格 |

其他等级（20、28、36、44、64 个字符单位）可使用 [`w-measure-*`、`max-w-measure-*` 和 `min-w-measure-*`](/zh-hans/utilities/sizes/width/) 来设置。

```html
<article class="measure">
  <p>文章段落…</p>
</article>
```

## 限制

- 这些类只设置 `max-width`。如需居中，可添加 `m-inline-auto`，或使用父级布局控制对齐。
- 使用较宽字形或等宽字体时，一行实际容纳的字符数可能与标称值不同。

## 相关内容

- [字号](/zh-hans/utilities/typography/text-size/)
- [最大宽度](/zh-hans/utilities/sizes/max-width/)
