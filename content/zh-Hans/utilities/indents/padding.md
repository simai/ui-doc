---
title: "内边距"
description: "设置内容与元素边缘之间的距离，可应用于全部边、一边或一个轴。"
---

# 内边距

`p-*` 设置 `padding`，即内容和元素边缘之间的空间。这部分位于边框内并覆盖背景。卡片、按钮、单元格等需要留出内部空间时可使用。

## 示例

### 间距等级

虚线框是应用工具类的元素，深色块是其内容，两者之间的浅色带为内边距。

:::example {id="utilities/indents/padding" label="p-0 … p-4"}
:::

### 单边和单轴

`p-top-*`、`p-bottom-*` 设置上、下内边距；`p-inline-start-*`、`p-inline-end-*` 设置行首、行尾内边距；`p-x-*` 和 `p-y-*` 同时设置行轴或块轴的两侧。

:::example {id="utilities/indents/padding-sides" label="单边和单轴"}
:::

### 行首与行尾

`inline-start` 和 `inline-end` 遵循书写方向。在 `dir="rtl"` 下行首位于右侧，行首内边距也随之移到右侧。

:::example {id="utilities/indents/padding-direction" label="LTR 和 RTL 中的 p-inline-start"}
:::

### 固定尺寸等级

`p-a4` 和 `p-c4` 等类从 `--sf-a0` … `--sf-i9` 取值，不随视口宽度变化。

:::example {id="utilities/indents/padding-ext" label="p-a4 … p-d0"}
:::

### 视口宽度

宽度前缀从指定断点起生效。调整视口：从 `md` 起，边框内的留白增大。

:::example {id="utilities/indents/padding-responsive" label="p-1 md:p-5"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `p-{value}` | `padding: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-top-{value}` | `padding-top: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-end-{value}` | `padding-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-bottom-{value}` | `padding-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-x-{value}` | `padding-inline-start: var(--sf-space-{value}); padding-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-y-{value}` | `padding-top: var(--sf-space-{value}); padding-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-start-{value}` | `padding-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:p-0`。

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
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

CSS 变量名中的斜杠需转义，如 `var(--sf-space-1\/4)`。

## 用法

### 选择等级

主要等级 `p-0` … `p-8` 读取 `--sf-space-*`，与 `m-*`、`gap-*` 和 `space-*` 共用间距体系。从 `lg` 起，多数值自动增大。窄屏上 `1/3` 与 `1/2`、`2` 与 `3`、`5` 与 `6` 分别取相同值。

当内边距需要匹配同一基础等级中的尺寸，且不随视口变化时，可选 `p-a0` … `p-i9`。它提供 `p-{size}` 和四个单边变体，没有 `p-x-*` 或 `p-y-*` 轴向类。

### 各边

水平内边距使用 `inline-start`、`inline-end` 或 `p-x-*`，使同一标记也能适应从右到左的语言。

```html
<div class="p-2">卡片</div>
<button type="button" class="p-x-3 p-y-1">按钮</button>
<div class="p-top-4 p-inline-end-1/2">各边使用不同的值</div>
<div class="p-e2">固定刻度的间距</div>
```

### 按视口宽度切换内边距

```html
<section class="p-2 md:p-4">
  窄屏间距较小，从 md 宽度起增大
</section>
```

## 限制

- `padding` 不能小于零，因此没有负内边距类。
- 这些系列没有状态前缀，不提供 `hover:p-1` 等类。

## 相关内容

- [外边距](/zh-hans/utilities/indents/margin/)
- [相邻子项间距](/zh-hans/utilities/indents/space/)
