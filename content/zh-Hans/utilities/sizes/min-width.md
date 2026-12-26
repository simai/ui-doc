---
title: "最小宽度"
description: "按父元素或内容设置最小宽度，也可取消弹性项自动计算的最小宽度。"
---

# 最小宽度

最小宽度类设置 `min-width`。元素可以比指定值更宽。常用的 `min-w-0` 允许弹性项收缩，使长文本能够用省略号截断。

## 示例

### 在弹性行中截断文字

弹性项默认不会收缩到小于其内容，因此过长的文件名可能把标签推出边缘。加上 `min-w-0` 后，项目可以收缩并显示省略号。

:::example {id="utilities/sizes/min-width" label="弹性行中的 min-w-0"}
:::

### 内容宽度与父元素宽度

虚线框表示父元素。所有示例都使用 `w-0`，实际宽度由最小值决定：`min-w-min` 取最长单词的宽度，`min-w-max` 取整行宽度（可能超过父元素），`min-w-fit` 取不超过可用空间的文本宽度，`min-w-full` 取父元素宽度。

:::example {id="utilities/sizes/min-width-content" label="min-w-min, min-w-max, min-w-fit 和 min-w-full"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `min-w-min` | `min-width: -webkit-min-content; min-width: -moz-min-content; min-width: min-content` | — |
| `min-w-max` | `min-width: -webkit-max-content; min-width: -moz-max-content; min-width: max-content` | — |
| `min-w-fit` | `min-width: -webkit-fit-content; min-width: -moz-fit-content; min-width: fit-content` | — |
| `min-w-full` | `min-width: 100%` | — |
| `min-w-0` | `min-width: 0` | — |
| `min-w-measure-20` | `min-width: var(--sf-measure-20)` | — |
| `min-w-measure-28` | `min-width: var(--sf-measure-28)` | — |
| `min-w-measure-36` | `min-width: var(--sf-measure-36)` | — |
| `min-w-measure-44` | `min-width: var(--sf-measure-44)` | — |
| `min-w-measure-52` | `min-width: var(--sf-measure-52)` | — |
| `min-w-measure-64` | `min-width: var(--sf-measure-64)` | — |
| `min-w-measure-80` | `min-width: var(--sf-measure-80)` | — |
| `min-w-measure-96` | `min-width: var(--sf-measure-96)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:min-w-min`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |

## 用法

### 选择取值

- 弹性或网格项中的文本需要截断或换行：使用 `min-w-0`。
- 按钮或标签中的文本应保持单行：使用 `min-w-max`。
- 元素不能窄于父元素，例如滚动容器中的表格：使用 `min-w-full`。

```html
<div class="flex items-center gap-2">
  <img class="w-c0 h-c0" src="file.svg" alt="">
  <div class="flex-1 min-w-0">
    <p class="truncate">非常长的文件名称.pdf</p>
  </div>
  <span>PDF</span>
</div>

<div class="overflow-x-auto">
  <table class="min-w-full">…</table>
</div>
```

### 按视口宽度切换最小宽度

带宽度前缀的类从指定断点起生效。

```html
<div class="min-w-0 md:min-w-max">…</div>
```

## 限制

- 此系列不提供基础尺寸等级。需要精确宽度时，请使用[宽度工具类](/zh-hans/utilities/sizes/width/)。
- 最小宽度优先于宽度和最大宽度。
- `min-w-max` 和 `min-w-full` 可能使元素超出父容器，在窄屏上出现水平滚动。
- 此系列没有状态前缀。

## 相关内容

- [宽度](/zh-hans/utilities/sizes/width/)
- [最大宽度](/zh-hans/utilities/sizes/max-width/)
- [最小高度](/zh-hans/utilities/sizes/min-height/)
- [文本溢出](/zh-hans/utilities/typography/text-overflow/)
- [弹性项的伸缩](/zh-hans/utilities/flex/flexibility/)
