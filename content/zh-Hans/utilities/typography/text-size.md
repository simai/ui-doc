---
title: "字号"
description: "按文本等级同时设置字号和行高。"
---

# 字号

`text-*` 类按 `text-1/4` … `text-12` 的等级同时设置字号和行高。`text-1` 对应常规正文字号。

## 示例

### 文本等级

示例左侧标出所用的类。

:::example {id="utilities/typography/text-size" label="text-1/4 … text-12"}
:::

### 标题

`heading` 与 `text-1` … `text-12` 配合使用时，将行高切换为同级标题的紧凑行高。

:::example {id="utilities/typography/text-size-heading" label="text-6 和 text-6 heading"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `text-1/4` | `font-size: var(--sf-text--size-1/4); line-height: var(--sf-text--height-1/4)` | — |
| `text-1/3` | `font-size: var(--sf-text--size-1/3); line-height: var(--sf-text--height-1/3)` | — |
| `text-1/2` | `font-size: var(--sf-text--size-1/2); line-height: var(--sf-text--height-1/2)` | — |
| `text-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-text--height-1); .text-1.heading { line-height: var(--sf-title--height-1) }` | — |
| `text-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-text--height-2); .text-2.heading { line-height: var(--sf-title--height-2) }` | — |
| `text-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-text--height-3); .text-3.heading { line-height: var(--sf-title--height-3) }` | — |
| `text-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-text--height-4); .text-4.heading { line-height: var(--sf-title--height-4) }` | — |
| `text-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-text--height-5); .text-5.heading { line-height: var(--sf-title--height-5) }` | — |
| `text-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-text--height-6); .text-6.heading { line-height: var(--sf-title--height-6) }` | — |
| `text-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-text--height-7); .text-7.heading { line-height: var(--sf-title--height-7) }` | — |
| `text-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-text--height-8); .text-8.heading { line-height: var(--sf-title--height-8) }` | — |
| `text-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-text--height-9); .text-9.heading { line-height: var(--sf-title--height-9) }` | — |
| `text-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-text--height-10); .text-10.heading { line-height: var(--sf-title--height-10) }` | — |
| `text-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-text--height-11); .text-11.heading { line-height: var(--sf-title--height-11) }` | — |
| `text-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-text--height-12); .text-12.heading { line-height: var(--sf-title--height-12) }` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-text--size-1/4` | `0.625rem; 从视口宽度 lg: var(--sf-b0)` |
| `--sf-text--height-1/4` | `0.75rem; 从视口宽度 lg: var(--sf-b2)` |
| `--sf-text--size-1/3` | `0.75rem; 从视口宽度 lg: var(--sf-b2)` |
| `--sf-text--height-1/3` | `1rem; 从视口宽度 lg: var(--sf-b6)` |
| `--sf-text--size-1/2` | `0.75rem; 从视口宽度 lg: 0.875rem` |
| `--sf-text--height-1/2` | `1rem; 从视口宽度 lg: 1.25rem` |
| `--sf-text--size-1` | `var(--sf-b4); 从视口宽度 lg: var(--sf-b6)` |
| `--sf-text--height-1` | `var(--sf-c0); 从视口宽度 lg: var(--sf-c2)` |
| `--sf-text--size-2` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c0)` |
| `--sf-text--height-2` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c4)` |
| `--sf-text--size-3` | `var(--sf-b8); 从视口宽度 lg: var(--sf-c2)` |
| `--sf-text--height-3` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c8)` |
| `--sf-text--size-4` | `var(--sf-c0); 从视口宽度 lg: var(--sf-c4)` |
| `--sf-text--height-4` | `var(--sf-c4); 从视口宽度 lg: var(--sf-d0)` |
| `--sf-text--size-5` | `var(--sf-c1); 从视口宽度 lg: var(--sf-c6)` |
| `--sf-text--height-5` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d2)` |
| `--sf-text--size-6` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c8)` |
| `--sf-text--height-6` | `var(--sf-c8); 从视口宽度 lg: var(--sf-d3)` |
| `--sf-text--size-7` | `var(--sf-c4); 从视口宽度 lg: var(--sf-d0)` |
| `--sf-text--height-7` | `var(--sf-d0); 从视口宽度 lg: var(--sf-d5)` |
| `--sf-text--size-8` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d2)` |
| `--sf-text--height-8` | `var(--sf-d2); 从视口宽度 lg: var(--sf-d8)` |
| `--sf-text--size-9` | `var(--sf-c8); 从视口宽度 lg: var(--sf-d4)` |
| `--sf-text--height-9` | `var(--sf-d3); 从视口宽度 lg: var(--sf-e0)` |
| `--sf-text--size-10` | `var(--sf-d0); 从视口宽度 lg: var(--sf-d6)` |
| `--sf-text--height-10` | `var(--sf-d5); 从视口宽度 lg: var(--sf-e2)` |
| `--sf-text--size-11` | `var(--sf-d1); 从视口宽度 lg: var(--sf-d8)` |
| `--sf-text--height-11` | `var(--sf-d6); 从视口宽度 lg: var(--sf-e3)` |
| `--sf-text--size-12` | `var(--sf-d2); 从视口宽度 lg: var(--sf-e0)` |
| `--sf-text--height-12` | `var(--sf-d8); 从视口宽度 lg: var(--sf-e5)` |
| `--sf-title--height-1` | `var(--sf-b6); 从视口宽度 lg: var(--sf-b8)` |
| `--sf-title--height-2` | `var(--sf-b8); 从视口宽度 lg: var(--sf-c2)` |
| `--sf-title--height-3` | `var(--sf-c0); 从视口宽度 lg: var(--sf-c4)` |
| `--sf-title--height-4` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c6)` |
| `--sf-title--height-5` | `var(--sf-c3); 从视口宽度 lg: var(--sf-c8)` |
| `--sf-title--height-6` | `var(--sf-c4); 从视口宽度 lg: var(--sf-d0)` |
| `--sf-title--height-7` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d2)` |
| `--sf-title--height-8` | `var(--sf-c8); 从视口宽度 lg: var(--sf-d4)` |
| `--sf-title--height-9` | `var(--sf-d0); 从视口宽度 lg: var(--sf-d6)` |
| `--sf-title--height-10` | `var(--sf-d2); 从视口宽度 lg: var(--sf-d9)` |
| `--sf-title--height-11` | `var(--sf-d3); 从视口宽度 lg: var(--sf-e0)` |
| `--sf-title--height-12` | `var(--sf-d4); 从视口宽度 lg: var(--sf-e2)` |

在 CSS 变量名中需转义斜杠，如 `var(--sf-text--size-1\/4)`。

## 用法

各文本等级的典型用途：

| 类 | 用途 |
|:---|:---|
| `text-1/4` … `text-1/2` | 小标签、计数器、脚注 |
| `text-1` | 常规正文 |
| `text-2` … `text-4` | 大号正文、副标题 |
| `text-5` … `text-8` | 标题 |
| `text-9` … `text-12` | 展示页上的大标题和数字 |

对于标题，通常可以将字号、行高和字重一起设置：

```html
<h2 class="text-6 heading weight-bold">章节标题</h2>
<p class="text-1">普通段落文本。</p>
<span class="text-1/2 color-on-surface-variant">说明</span>
```

如需在整个项目中调整等级，请在主题中覆盖 `--sf-text--size-*` 和 `--sf-text--height-*` 令牌。

## 限制

- `text-*` 没有视口宽度前缀，不提供 `md:text-6`。
- `text-1/3` 和 `text-1/2` 在相应等级重合时具有相同的字号和行高。
- `text-*` 和 `line-*` 在同一层叠层中设置 `line-height`，组合使用时，后加载的规则生效。

## 相关内容

- [标题尺寸](/zh-hans/utilities/typography/title-size/)
- [行高](/zh-hans/utilities/typography/line-height/)
- [排版](/zh-hans/guide/size-and-type/typography/)
- [尺寸等级](/zh-hans/guide/size-and-type/scales/#基本单位与基础值等级)
