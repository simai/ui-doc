---
title: "步骤"
description: "显示线性流程中的各个阶段和用户的当前位置。"
profile: reference
---

# 步骤

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

步骤组件显示用户在结账、发布或配置等流程中所处的位置，并标明已完成、当前和待执行的阶段。适合包含至少三个阶段且顺序固定的流程。若各部分没有先后顺序，请使用[选项卡](/zh-hans/components/navigation/tabs/)。若要编写“1. 打开设置，2. 点击……”这样的说明，请使用[操作步骤](/zh-hans/components/content/procedure/)。它的编号与流程步骤标记外观相近，无需用 `sf-steps` 拼装。

## 示例

:::example {id="components/step/overview" label="结账流程的步骤"}
:::

## 标记结构

可通过[`sf-steps`](/zh-hans/smart/navigation/steps/)智能组件生成步骤，也可在服务端使用 CSS 类输出相同的标记。嵌套关系为：`sf-steps` → 列表 `ol.sf-steps-container` → 步骤 `li.sf-step` → `sf-step-body` → 标记 `sf-step-marker` 和包含标签 `sf-step-container` 的 `sf-step-content`。

- 根元素 `sf-steps` 决定标记外观（`sf-steps--marker-number` 或 `sf-steps--marker-dot`）和布局（`sf-steps--layout-row`、`-column` 或 `-count`）。
- 使用 `ol` 创建列表，设置 `role="list"`，再通过 `aria-label` 提供流程名称。
- 在每个步骤上设置状态 `sf-step--state-<文字>`。当前步骤之前的步骤还应设置 `sf-step--passed`，使其末尾的连线使用进度色。当前步骤使用 `aria-current="step"`。
- 步骤自身负责绘制连接线，无需单独的分隔元素。
- 标记是装饰元素（`aria-hidden="true"`），请在标签内的 `sr-only` 中使用文字说明状态。

## 变体

### 步骤状态

`sf-step--state-done`、`-current`、`-ahead`、`-error`、`-skipped`、`-running` · [参考](#类名)

步骤状态由形状和颜色共同表示：已完成为带对勾的实心标记，当前步骤为实心标记加外圈，中间留有间隙；后续步骤为无填充轮廓，错误步骤使用错误色和“!”，跳过的步骤使用虚线。智能组件会为正在执行的步骤在标记内绘制加载指示器。当前步骤之前的连线宽 2 像素，采用主色；其后的连线较细。

:::example {id="components/step/stages" label="已完成、已跳过、错误、当前与待执行"}
:::

### 步骤标记

`sf-steps--marker-number`、`sf-steps--marker-dot` · [参考](#类名)

步骤默认显示编号。若需简洁的状态提示或在紧凑卡片中展示，可使用圆点。圆点同样区分实心、带外圈的实心和空心三种形状。

:::example {id="components/step/markers" label="编号与圆点"}
:::

### 布局

`sf-steps--layout-row`、`sf-steps--layout-column`、`sf-steps--layout-count` · [参考](#类名)

三到六个简短步骤适合水平排列。垂直布局可在标签下方通过 `sf-step-text` 添加日期、时间或错误原因。“计数”布局适合较窄的区域，在进度条上方显示“第 2 步，共 5 步 · 配送”等文字。智能组件可按宽度自动选择布局（`layout="auto"`）。

:::example {id="components/step/state-current" label="带第二行说明的垂直布局"}
:::

在“计数”布局中，根元素在列表上方放置 `sf-steps-count`。其中的 `sf-steps-count-line` 行显示“第 2 步，共 4 步 · ”和当前步骤的名称，下方显示 1/3 级[进度条](/zh-hans/components/feedback/progress-bar/)。此布局会隐藏步骤列表。

:::example {id="components/step/count" label="第 2 步，共 4 步"}
:::

### 尺寸

`sf-steps--size-1/2`、`sf-step--size-1/2` · [参考](#类名)

默认尺寸为 1，标记为 24 像素。`1/2` 适合窄面板或紧凑界面，使用 20 像素标记和较小文字。标记的尺寸等于对应文字的行高，因此在紧凑布局和手机上，1 级标记也为 20 像素。请将尺寸类同时添加到根元素和每个步骤上。

:::example {id="components/step/sizes" label="尺寸 1/2 和 1"}
:::

## 状态

### 禁用

`sf-step--disabled` 使步骤呈现禁用外观，还应添加 `aria-disabled="true"`。

:::example {id="components/step/state-disabled" label="禁用的步骤"}
:::

### 跳转至步骤

可返回的步骤使用原生按钮 `button.sf-step-body.sf-step-control`，悬停时高亮，通过键盘访问时显示焦点环。当前步骤不应设置为按钮。

:::example {id="components/step/state-focus" label="可点击的已完成步骤"}
:::

## 无障碍

- 步骤使用带 `aria-label` 的有序列表 `ol`，当前步骤设置 `aria-current="step"`。
- 在标签内的 `sr-only` 中用文字说明步骤状态，因为标记的形状无法单独向屏幕阅读器传达状态。
- 步骤组件应与页面标题、“上一步”和“下一步”按钮配合使用。
- `sf-steps` 智能组件提供键盘选择步骤的功能，并派发 `sf-steps-change` 事件。

## 类名

**`sf-steps`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-steps` |
| 组成部分 | `sf-steps-container`, `sf-steps-count`, `sf-steps-count-label`, `sf-steps-count-line`, `sf-steps-count-position` |
| 修饰类 | `sf-steps--auto`, `sf-steps--layout-column`, `sf-steps--layout-count`, `sf-steps--layout-row`, `sf-steps--marker-dot`, `sf-steps--marker-number` |
| 尺寸 | `sf-steps--size-1`, `sf-steps--size-1/2` |

**`sf-step`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-step` |
| 组成部分 | `sf-step-body`, `sf-step-container`, `sf-step-content`, `sf-step-control`, `sf-step-marker`, `sf-step-text` |
| 修饰类 | `sf-step--disabled`, `sf-step--passed`, `sf-step--state-ahead`, `sf-step--state-current`, `sf-step--state-done`, `sf-step--state-error`, `sf-step--state-running`, `sf-step--state-skipped` |
| 尺寸 | `sf-step--size-1`, `sf-step--size-1/2` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-steps`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-steps-gap` | 同一行中两个步骤之间的距离。连线在下一个标记之前留下相同的距离，与步骤标签之后的间距一致。 | `var(--sf-space-1\/3)` |
| `--sf-steps-separator-color` | 当前步骤之后相邻步骤之间的连线。 | `var(--sf-outline-variant)` |
| `--sf-steps-step-color` | 待执行或已跳过步骤的标签和编号。 | `var(--sf-on-surface-variant)` |
| `--sf-steps-step-border-color` | 空心标记的轮廓，用于待执行或已跳过的步骤。 | `var(--sf-outline)` |
| `--sf-steps-step-radius` | 步骤标记的圆角。 | `var(--sf-radius-circle)` |
| `--sf-steps-current-border-color` | 当前步骤标记的外圈，宽 2 像素，与标记间距 2 像素。 | `var(--sf-steps-completed-icon-color, var(--sf-primary))` |
| `--sf-steps-completed-icon-color` | 进度色，用于已完成和当前步骤的标记，以及当前步骤之前的连线。 | `var(--sf-primary)` |

```css
.sf-steps {
  --sf-steps-step-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类设置、由组件各部分读取。变量名称和结构可能随版本变化，项目不应直接赋值。默认值来自区块的基础规则（`.sf-steps`、`.sf-step`），没有默认值的变量只由修饰类设置。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-step--dot` | `var(--sf-a8)` | `width`, `inline-size`, `height`, `block-size`, `--sf-step--marker-reach` |
| `--sf-step--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-step--icon` | `var(--sf-text-height-1/2)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-step--line-height` | `var(--sf-text-height-1)` | `line-height`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--marker` | `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `grid-template-columns`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-start`, `--sf-step--marker-reach` |
| `--sf-step--marker-reach` | 未指定，由修饰类设置，例如 `.sf-steps--marker-number .sf-step`：`var(--sf-step--marker)` | `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--progress` | `var(--sf-steps-completed-icon-color, var(--sf-primary))` | `outline`, `border-color`, `background-color`, `color`, `--sf-icon--color` |
| `--sf-step--ring` | `calc(var(--sf-px) * 2)` | `gap`, `outline`, `outline-offset`, `border-width`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-step--marker-reach` |
| `--sf-step--small-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-step--small-size` | `var(--sf-text-size-1/2)` | `font-size` |

## 另请参阅

- [选项卡](/zh-hans/components/navigation/tabs/)
- [步骤智能组件](/zh-hans/smart/navigation/steps/)
