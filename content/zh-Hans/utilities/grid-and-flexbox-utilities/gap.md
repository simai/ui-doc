---
title: "项目间隙"
description: "按框架的间距等级设置网格或弹性布局中项目之间的空隙。"
---

# 项目间隙

`gap-*`、`col-gap-*` 和 `row-gap-*` 按间距等级设置网格或弹性容器的项目间隙，可同时设置两轴，也可单独设置某一轴。相比在每项上设置外边距，间隙只出现在相邻项目之间，不会在容器边缘增加留白。

## 示例

### 间距等级

示例是四列两行的网格。上方标签显示容器所用的类。

:::example {id="utilities/grid-and-flexbox-utilities/gap" label="gap-0 … gap-8"}
:::

### 行与列

`col-gap-*` 设置列间隙，`row-gap-*` 设置行间隙。与 `gap-*` 搭配时，单轴类可单独覆盖该轴。允许换行的弹性容器也支持这些间隙。

:::example {id="utilities/grid-and-flexbox-utilities/gap-axes" label="col-gap-4、row-gap-4、gap-1 col-gap-6 和弹性容器"}
:::

### 视口宽度

宽度前缀从指定断点起生效。调整视口：间隙从 `md` 起增大，从 `lg` 起再次增大。

:::example {id="utilities/grid-and-flexbox-utilities/gap-responsive" label="gap-1/4 md:gap-2 lg:gap-6"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `gap-{value}` | `gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-x-{value}` | `column-gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-y-{value}` | `row-gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:gap-0`。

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

在 CSS 变量名中需转义斜杠，如 `var(--sf-space-1\/4)`。

## 用法

### 间距等级

各等级取自令牌 `--sf-space-*`。大多数等级从 `lg` 起增大。

| 类 | 小于 `lg` | 从 `lg` 起 |
| :--- | ---: | ---: |
| `gap-0` | 0 | 0 |
| `gap-1/4` | 4px | 4px |
| `gap-1/3` | 8px | 8px |
| `gap-1/2` | 8px | 12px |
| `gap-1` | 12px | 16px |
| `gap-2` | 16px | 20px |
| `gap-3` | 16px | 24px |
| `gap-4` | 24px | 32px |
| `gap-5` | 32px | 40px |
| `gap-6` | 32px | 48px |
| `gap-7` | 40px | 64px |
| `gap-8` | 48px | 80px |

数值按 `1rem = 16px` 计算。小于 `lg` 时，`1/3` 与 `1/2`、`2` 与 `3`、`5` 与 `6` 分别相同。

### 通用间隙与单轴间隙

条件相同的情况下，单轴类优先于通用类。因此无论类的书写顺序如何，`gap-1 col-gap-6` 都会将行间隙设为 `1` 级、列间隙设为 `6` 级。避免同时设置两个不同值的同轴类，如 `col-gap-2 col-gap-6`。

```html
<div class="grid grid-col-3 gap-2 row-gap-4">
  <!-- 列间隙使用 2 级，行间隙使用 4 级 -->
</div>
```

### 别名

- `g-*` 等同于 `gap-*`。
- `gap-x-*` 和 `g-x-*` 等同于 `col-gap-*`。
- `gap-y-*` 和 `g-y-*` 等同于 `row-gap-*`。

在标记中建议使用 `gap-*`、`col-gap-*` 和 `row-gap-*`。

## 限制

- 间隙只出现在项目之间。容器边缘留白应通过内边距类 `p-*` 设置。
- 不支持负值。间隙不依赖书写方向，`dir="rtl"` 下数值相同。
- `col-gap-*` 设置 `column-gap`，也适用于多栏文本中的栏间距。

## 相关内容

- [网格列模板](/zh-hans/utilities/grid/grid-template-columns/)
- [弹性项换行](/zh-hans/utilities/flex/flex-wrap/)
- [间距](/zh-hans/guide/size-and-type/spacing/)
