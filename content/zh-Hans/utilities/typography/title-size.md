---
title: "标题尺寸"
description: "为任意元素设置标题字号及紧凑的标题行高。"
---

# 标题尺寸

`title-1` … `title-12` 与 `text-*` 使用相同的字号等级，行高更紧凑，适合跨行的大字。`title-7` … `title-12` 比 `h1` 更大，用于横幅和首屏展示。完整的标题外观（字号、字体、字重和间距）可通过 `sf-h-1` … `sf-h-6` 设置。

## 示例

### 尺寸等级

示例左侧标出所用的类。

:::example {id="utilities/typography/title-size" label="title-1 … title-12"}
:::

### 与正文字号比较

两个示例字号相同。`title-5` 的行间距更紧凑。

:::example {id="utilities/typography/title-size-compare" label="text-5 和 title-5"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `title-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-title--height-1)` | — |
| `title-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-title--height-2)` | — |
| `title-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-title--height-3)` | — |
| `title-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-title--height-4)` | — |
| `title-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-title--height-5)` | — |
| `title-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-title--height-6)` | — |
| `title-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-title--height-7)` | — |
| `title-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-title--height-8)` | — |
| `title-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-title--height-9)` | — |
| `title-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-title--height-10)` | — |
| `title-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-title--height-11)` | — |
| `title-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-title--height-12)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-text--size-1` | `var(--sf-b4); 从视口宽度 lg: var(--sf-b6)` |
| `--sf-title--height-1` | `var(--sf-b6); 从视口宽度 lg: var(--sf-b8)` |
| `--sf-text--size-2` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c0)` |
| `--sf-title--height-2` | `var(--sf-b8); 从视口宽度 lg: var(--sf-c2)` |
| `--sf-text--size-3` | `var(--sf-b8); 从视口宽度 lg: var(--sf-c2)` |
| `--sf-title--height-3` | `var(--sf-c0); 从视口宽度 lg: var(--sf-c4)` |
| `--sf-text--size-4` | `var(--sf-c0); 从视口宽度 lg: var(--sf-c4)` |
| `--sf-title--height-4` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c6)` |
| `--sf-text--size-5` | `var(--sf-c1); 从视口宽度 lg: var(--sf-c6)` |
| `--sf-title--height-5` | `var(--sf-c3); 从视口宽度 lg: var(--sf-c8)` |
| `--sf-text--size-6` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c8)` |
| `--sf-title--height-6` | `var(--sf-c4); 从视口宽度 lg: var(--sf-d0)` |
| `--sf-text--size-7` | `var(--sf-c4); 从视口宽度 lg: var(--sf-d0)` |
| `--sf-title--height-7` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d2)` |
| `--sf-text--size-8` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d2)` |
| `--sf-title--height-8` | `var(--sf-c8); 从视口宽度 lg: var(--sf-d4)` |
| `--sf-text--size-9` | `var(--sf-c8); 从视口宽度 lg: var(--sf-d4)` |
| `--sf-title--height-9` | `var(--sf-d0); 从视口宽度 lg: var(--sf-d6)` |
| `--sf-text--size-10` | `var(--sf-d0); 从视口宽度 lg: var(--sf-d6)` |
| `--sf-title--height-10` | `var(--sf-d2); 从视口宽度 lg: var(--sf-d9)` |
| `--sf-text--size-11` | `var(--sf-d1); 从视口宽度 lg: var(--sf-d8)` |
| `--sf-title--height-11` | `var(--sf-d3); 从视口宽度 lg: var(--sf-e0)` |
| `--sf-text--size-12` | `var(--sf-d2); 从视口宽度 lg: var(--sf-e0)` |
| `--sf-title--height-12` | `var(--sf-d4); 从视口宽度 lg: var(--sf-e2)` |

## 用法

`h1` … `h6` 已有默认尺寸：`h1` 对应 `title-6`，`h2` 对应 `title-5`，`h3` 对应 `title-3`，`h4` 对应 `title-2`，`h5` 和 `h6` 对应 `title-1`（见[标题等级](/zh-hans/guide/size-and-type/typography/#标题等级)）。按文档结构选择标题层级。需要完整采用另一层级的标题外观时，使用 `sf-h-1` … `sf-h-6`。如仅需更改字号与行高（例如横幅中的大标题），可使用 `title-*`：

```html
<h2 class="title-8 weight-bold">落地页的章节标题</h2>
<p class="sf-h-3">使用三级标题样式的标签</p>
```

`h1` … `h6` 的字号和行高由 `--sf-heading-{N}--size` 与 `--sf-heading-{N}--height` 决定，可在主题中覆盖以统一修改项目标题。基础样式中的 `sf-h-1` … `sf-h-6` 同时应用对应标题的字号、字体、字重和间距。

## 限制

- 工具类仅改变外观。屏幕阅读器依据 `h1` … `h6` 标签识别标题层级。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [字号](/zh-hans/utilities/typography/text-size/)
- [行高](/zh-hans/utilities/typography/line-height/)
- [排版](/zh-hans/guide/size-and-type/typography/)
