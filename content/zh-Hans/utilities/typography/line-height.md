---
title: "行高"
description: "按字号的倍数或文本尺寸等级指定行高。"
---

# 行高

`line-*` 设置行高。命名值（如 `line-tight`、`line-relaxed`）按字号倍数计算，数字值（如 `line-1` … `line-12`）取自文本等级。标题可以用较紧的行高，长段落可增加行间空间。

## 示例

### 倍数

按倍数设置的行高随字号变化。背景显示各行的高度。

:::example {id="utilities/typography/line-height" label="line-none … line-loose"}
:::

### 尺寸等级

按等级设置的行高独立于当前元素的字号。

:::example {id="utilities/typography/line-height-scale" label="line-1/2 … line-8"}
:::

### 视口宽度

调整视口宽度：从 `md` 起，行距会增大。

:::example {id="utilities/typography/line-height-responsive" label="line-tight md:line-loose"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `line-1/4` | `line-height: var(--sf-text--height-1/4)` | — |
| `line-1/3` | `line-height: var(--sf-text--height-1/3)` | — |
| `line-1/2` | `line-height: var(--sf-text--height-1/2)` | — |
| `line-1` | `line-height: var(--sf-text--height-1)` | — |
| `line-2` | `line-height: var(--sf-text--height-2)` | — |
| `line-3` | `line-height: var(--sf-text--height-3)` | — |
| `line-4` | `line-height: var(--sf-text--height-4)` | — |
| `line-5` | `line-height: var(--sf-text--height-5)` | — |
| `line-6` | `line-height: var(--sf-text--height-6)` | — |
| `line-7` | `line-height: var(--sf-text--height-7)` | — |
| `line-8` | `line-height: var(--sf-text--height-8)` | — |
| `line-9` | `line-height: var(--sf-text--height-9)` | — |
| `line-10` | `line-height: var(--sf-text--height-10)` | — |
| `line-11` | `line-height: var(--sf-text--height-11)` | — |
| `line-12` | `line-height: var(--sf-text--height-12)` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:line-1/4`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-text--height-1/4` | `0.75rem; 从视口宽度 lg: var(--sf-b2)` |
| `--sf-text--height-1/3` | `1rem; 从视口宽度 lg: var(--sf-b6)` |
| `--sf-text--height-1/2` | `1rem; 从视口宽度 lg: 1.25rem` |
| `--sf-text--height-1` | `var(--sf-c0); 从视口宽度 lg: var(--sf-c2)` |
| `--sf-text--height-2` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c4)` |
| `--sf-text--height-3` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c8)` |
| `--sf-text--height-4` | `var(--sf-c4); 从视口宽度 lg: var(--sf-d0)` |
| `--sf-text--height-5` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d2)` |
| `--sf-text--height-6` | `var(--sf-c8); 从视口宽度 lg: var(--sf-d3)` |
| `--sf-text--height-7` | `var(--sf-d0); 从视口宽度 lg: var(--sf-d5)` |
| `--sf-text--height-8` | `var(--sf-d2); 从视口宽度 lg: var(--sf-d8)` |
| `--sf-text--height-9` | `var(--sf-d3); 从视口宽度 lg: var(--sf-e0)` |
| `--sf-text--height-10` | `var(--sf-d5); 从视口宽度 lg: var(--sf-e2)` |
| `--sf-text--height-11` | `var(--sf-d6); 从视口宽度 lg: var(--sf-e3)` |
| `--sf-text--height-12` | `var(--sf-d8); 从视口宽度 lg: var(--sf-e5)` |
| `--sf-text-height-1/4` | `var(--sf-text--height-1\/4)` |
| `--sf-text-height-1/3` | `var(--sf-text--height-1\/3)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-text-height-2` | `var(--sf-text--height-2)` |
| `--sf-text-height-3` | `var(--sf-text--height-3)` |
| `--sf-text-height-4` | `var(--sf-text--height-4)` |
| `--sf-text-height-5` | `var(--sf-text--height-5)` |
| `--sf-text-height-6` | `var(--sf-text--height-6)` |
| `--sf-text-height-7` | `var(--sf-text--height-7)` |
| `--sf-text-height-8` | `var(--sf-text--height-8)` |
| `--sf-text-height-9` | `var(--sf-text--height-9)` |
| `--sf-text-height-10` | `var(--sf-text--height-10)` |
| `--sf-text-height-11` | `var(--sf-text--height-11)` |
| `--sf-text-height-12` | `var(--sf-text--height-12)` |

在 CSS 变量名中需转义斜杠，如 `var(--sf-text--height-1\/4)`。

## 用法

| 类 | 倍数 | 适用场景 |
|:---|:---|:---|
| `line-none` | 1 | 图标、数字和按钮等单行内容 |
| `line-tight` | 1.25 | 大标题 |
| `line-snug` | 1.375 | 副标题 |
| `line-normal` | 1.5 | 常规正文 |
| `line-relaxed` | 1.625 | 长段落 |
| `line-loose` | 2 | 宽松文本和需要更多留白的说明 |

`text-*` 在设置字号时也会设置行高。相同编号的 `line-*` 与 `text-*` 给出的行高一致。

```html
<h1 class="text-10 line-tight">跨行的标题</h1>
<p class="line-relaxed measure">文章中的长段落…</p>
```

## 限制

- `text-*` 和 `line-*` 在同一层叠层中设置 `line-height`。优先级相同时，后加载的规则生效。需要紧凑行高的标题可使用 `title-*` 或 `text-* heading`。
- 部分等级的行高相同：`line-1/3` 与 `line-1/2` 相同，`line-2` 与 `line-3` 相同。

## 相关内容

- [字号](/zh-hans/utilities/typography/text-size/)
- [标题尺寸](/zh-hans/utilities/typography/title-size/)
- [排版](/zh-hans/guide/size-and-type/typography/)
