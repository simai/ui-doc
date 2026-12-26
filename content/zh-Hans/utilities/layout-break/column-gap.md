---
title: "栏间距"
description: "根据间距等级设置相邻栏之间的距离。"
---

# 栏间距

`col-gap-*` 使用间距等级（`--sf-space-*`）设置 `column-gap`。可用于多栏区块（[`layout-col-*`](/zh-hans/utilities/layout-break/column/)），也可调整网格或弹性容器的列间距。

## 示例

### 间距等级

示例使用三栏和不同的间距。栏间虚线仅用于演示，标题标出间距类。

:::example {id="utilities/layout-break/column-gap" label="栏间距等级"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:col-gap-0`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; 从视口宽度 lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 从视口宽度 lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; 从视口宽度 lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); 从视口宽度 lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); 从视口宽度 lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); 从视口宽度 lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); 从视口宽度 lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); 从视口宽度 lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); 从视口宽度 lg: var(--sf-e0)` |

在 CSS 中，名称中的斜杠需要转义：`var(--sf-space-1\/4)`。

## 用法

### 多栏文本

```html
<div class="layout-col-2 col-gap-4">
  <!-- 段落 -->
</div>
```

### 网格与弹性布局

`col-gap-*` 仅更改列间距。行间距由 `row-gap-*` 或通用的 `gap-*` 设置。在相同条件下，`col-gap-*` 可覆盖 `gap-*` 的列间距。例如 `gap-8 col-gap-2` 的行间距为等级 `8`，列间距为等级 `2`。

```html
<div class="grid grid-col-3 gap-8 col-gap-2">
  <!-- 网格项 -->
</div>
```

### 视口宽度

宽度前缀从指定视口宽度起生效。

```html
<div class="layout-col-2 col-gap-2 md:col-gap-6">
  <!-- 段落 -->
</div>
```

## 限制

- 工具类不会绘制栏间分隔线。
- 此系列没有状态前缀。

## 相关内容

- [分栏](/zh-hans/utilities/layout-break/column/)
- [网格列模板](/zh-hans/utilities/grid/grid-template-columns/)
