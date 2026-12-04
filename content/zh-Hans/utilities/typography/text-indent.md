---
title: "首行缩进"
description: "按间距等级设置段落第一行的缩进。"
---

# 首行缩进

`indent-*` 设置段落首行的缩进。适用于文章、合同或图书等连续文本，通过缩进区分段落。

## 示例

上方标签显示各示例所用的类。

:::example {id="utilities/typography/text-indent" label="indent-0 … indent-5"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `indent-0` | `text-indent: var(--sf-0)` | — |
| `indent-1` | `text-indent: var(--sf-space-1)` | — |
| `indent-2` | `text-indent: var(--sf-space-2)` | — |
| `indent-3` | `text-indent: var(--sf-space-3)` | — |
| `indent-4` | `text-indent: var(--sf-space-4)` | — |
| `indent-5` | `text-indent: var(--sf-space-5)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-0` | `0` |
| `--sf-space-1` | `var(--sf-b2); 从视口宽度 lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d0)` |

## 用法

缩进与内外边距共用 `--sf-space-*` 等级。`indent-0` 可取消缩进，例如用于标题后的第一段。

```html
<article>
  <p class="indent-0">首段不缩进。</p>
  <p class="indent-3">下一段的第一行缩进。</p>
</article>
```

## 限制

- `indent-2` 和 `indent-3` 的缩进相同，因为令牌 `--sf-space-2` 和 `--sf-space-3` 在对应设置下取值相同。
- 缩进从行首计算。在从右到左的文档中，首行从右侧缩进。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [外边距](/zh-hans/utilities/indents/margin/)
