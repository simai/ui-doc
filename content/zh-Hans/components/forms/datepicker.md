---
title: "日期选择器"
description: "日历表面的类：日期、选定日期、时间段、月份和年份。"
profile: reference
---

# 日期选择器

:badge[sf-datepicker]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

日历显示月份的日期、选定日期或日期范围。类没有行为：翻页、选择日期和键盘操作由[智能组件 日历](/zh-hans/smart/forms/datepicker/)处理，它绘制相同的表面。类的作用是展示由自身代码或服务器收集的日历。

## 示例

:::example {id="components/datepicker/overview" label="选定日期的月份"}
:::

## 标记结构

上方示例展示了最小的布局。各部分嵌套关系如下：`sf-datepicker` → 标题 `sf-datepicker-top`，星期行 `sf-datepicker-row`，包含 `sf-datepicker-weekday` 和 `sf-datepicker-main`，与星期行 `sf-datepicker-row` 对应。

- `sf-datepicker`为日历表面：带有浮起背景、阴影、圆角以及七天的宽度。为其添加 `role="group"` 和 `aria-label` 以及月份。
- `sf-datepicker-top` 配合工具类 `grid items-cross-center` 将头部划为三列：上一月按钮、显示月份的 `sf-datepicker-period`、下一月按钮。箭头按钮采用与智能日历相同的 `sf-icon-button--size-1/2`，使头部和日期行等高。
- 星期为`sf-datepicker-weekday` 在 `grid grid-col-7` 行中；隐藏行内容以避免辅助技术读取：点击日期按钮可查看完整日期。
- 日为`<button type="button" class="sf-datepicker-day">` 有编号 `sf-datepicker-day-date` 和完整日期 `aria-label`。
- 选择月份或年份时，可在日期上方放置 `sf-datepicker-context` 并配以 `sf-datepicker-text` 按钮。

## 变体

### 日视图

`sf-datepicker-day-off` 为周末日期着色；周末仍可选择。`sf-datepicker-another-month` 在月初和月末的相邻月份中淡化显示。`sf-datepicker-day-info` 在数字下方显示该日的简短说明：可用场地数、活动数或价格。`sf-datepicker-day-special` 在数字下方加点——表示节日或有活动的日子。

:::example {id="components/datepicker/day-kinds" label="日视图"}
:::

### 月份和年份的单元格

`sf-datepicker-text`为选择月份或年份的单元格，不包含具体日期。单元格具有与日期相同的状态：`active`、`disabled` 和周期 `sf-datepicker-text-start`、`sf-datepicker-text-selected`、`sf-datepicker-text-end`。将周期单元格置于网格中且无间隔（`grid grid-col-3`，无 `gap-*` 类名）：间隔会中断周期条带。每个周期单元格（包括中间单元格）均获得 `aria-pressed="true"`。

:::example {id="components/datepicker/text-cells" label="月份和年份的单元格"}
:::

## 状态

日间状态通过类和原生 `disabled` 设置到按钮上。鼠标悬停和点击组件会自行展示。

### 选中

类 `active` 会用主要颜色填充全天，包括周末。请在 `aria-pressed="true"` 或 `aria-label` 中指定选择。

:::example {id="components/datepicker/state-active" label="所选日期"}
:::

### 周期

该时期标记三个类别：`sf-datepicker-day-start` 在第一天，`sf-datepicker-day-selected` 在中间日，`sf-datepicker-day-end` 在最后一天。起始和结束部分用主色调填充并外侧圆角处理，中间部分用浅色填充。

:::example {id="components/datepicker/state-range" label="9 月 14 日至 18 日的日期范围"}
:::

### 禁用

原生 `disabled` 在按钮或类 `disabled` 上会静音数字和标签；不可用的输出项将失去输出颜色。原生 `disabled` 同时还会从焦点顺序中移除日期。

:::example {id="components/datepicker/state-disabled" label="不可用日期"}
:::

### 焦点

按 Tab 键切换时，日期会获得焦点环，依据 `:focus-visible`。示例中焦点以 `focus-visible` 类显示，该类由 CSS 组件与 `:focus-visible` 一同读取。

:::example {id="components/datepicker/state-focus" label="焦点日"}
:::

## 无障碍

- 日期按钮应通过 `aria-label` 提供完整日期，例如“2026 年 9 月 15 日”。如果只有数字，屏幕阅读器就无法传达月份和年份。
- 选择、周期、周末和不可用性不仅应通过颜色传递：`aria-pressed`、`disabled`以及文本在`aria-label`中。在静态布局中，按天划分的类——按钮带有`aria-pressed`；[智能日历](/zh-hans/smart/forms/datepicker/)以表格形式绘制日期`role="grid"`：日期——`role="gridcell"`带`aria-selected`，今天——`aria-current="date"`。
- 今天请庆祝 `aria-current="date"`（或由班级 `sf-datepicker-day-today`）：日历会用边框标出它。
- 键盘按日期导航（箭头、Home、End、翻月）由类不提供：它由 Smart Datepicker 或您的代码提供。
- 在强制颜色模式下，所选及不可用日期将使用系统颜色绘制。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-datepicker` |
| 组成部分 | `sf-datepicker-another-month`, `sf-datepicker-choice`, `sf-datepicker-container`, `sf-datepicker-context`, `sf-datepicker-day`, `sf-datepicker-day-date`, `sf-datepicker-day-end`, `sf-datepicker-day-info`, `sf-datepicker-day-mark`, `sf-datepicker-day-mark--dot`, `sf-datepicker-day-mark--error`, `sf-datepicker-day-mark--neutral`, `sf-datepicker-day-mark--success`, `sf-datepicker-day-mark--tertiary`, `sf-datepicker-day-mark--warning`, `sf-datepicker-day-off`, `sf-datepicker-day-selected`, `sf-datepicker-day-special`, `sf-datepicker-day-start`, `sf-datepicker-day-today`, `sf-datepicker-dayline`, `sf-datepicker-dayline-date`, `sf-datepicker-grid`, `sf-datepicker-indicator`, `sf-datepicker-main`, `sf-datepicker-period`, `sf-datepicker-preset`, `sf-datepicker-presets`, `sf-datepicker-ribbon`, `sf-datepicker-ribbon-month`, `sf-datepicker-ribbon-title`, `sf-datepicker-row`, `sf-datepicker-sheet-close`, `sf-datepicker-sheet-foot`, `sf-datepicker-sheet-head`, `sf-datepicker-sheet-presets`, `sf-datepicker-sheet-summary`, `sf-datepicker-sheet-title`, `sf-datepicker-sheet-today`, `sf-datepicker-sheet-weekdays`, `sf-datepicker-text`, `sf-datepicker-text-end`, `sf-datepicker-text-selected`, `sf-datepicker-text-start`, `sf-datepicker-time`, `sf-datepicker-time-part`, `sf-datepicker-time-separator`, `sf-datepicker-time-step`, `sf-datepicker-time-value`, `sf-datepicker-top`, `sf-datepicker-top--years`, `sf-datepicker-week`, `sf-datepicker-weekday`, `sf-datepicker-weekday-off`, `sf-datepicker-weekdays`, `sf-datepicker-wrap` |
| 修饰类 | `sf-datepicker--inline`, `sf-datepicker--presets`, `sf-datepicker--range`, `sf-datepicker--sheet`, `sf-datepicker--time` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-datepicker`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-datepicker-background-color` | 日历的表面及其月份和年份列表。 | `var(--sf-surface-popup)` |
| `--sf-datepicker-day-color` | 休息日的天数；其他月份、休息日、关闭日及自定义日的天数。 | `var(--sf-on-surface)` |
| `--sf-datepicker-selected-background-color` | 所选日期及所选日期范围的起止日期。 | `var(--sf-primary)` |
| `--sf-datepicker-selected-color` | 所选日期的数字。 | `var(--sf-on-primary)` |
| `--sf-datepicker-range-background-color` | 所选范围内的天数。 | `var(--sf-primary-container)` |
| `--sf-datepicker-weekday-color` | 周日、周一、周二、周三、周四、周五、周六的网格名称。 | `var(--sf-on-surface-variant)` |
| `--sf-datepicker-day-off` | 日历中周末的角色：以红色调表示周末数字，而非错误角色。下个月或上个月的日期采用其 80%。 | `light-dark(var(--sf-red-40), var(--sf-red-80))` |

```css
.sf-datepicker {
  --sf-datepicker-background-color: var(--sf-surface-popup);
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-datepicker`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-datepicker--background-color` | 未指定，由修饰类设置，例如 `.sf-datepicker.sf-datepicker--sheet`：`var(--sf-surface-place, var(--sf-surface-popup))` | `--sf-datepicker-context--background-color`, `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-datepicker--border-bottom-left-radius` | 未指定，由修饰类设置，例如 `.sf-datepicker.sf-datepicker--sheet`：`var(--sf-0)` | `border-end-start-radius` |
| `--sf-datepicker--border-bottom-right-radius` | 未指定，由修饰类设置，例如 `.sf-datepicker.sf-datepicker--sheet`：`var(--sf-0)` | `border-end-end-radius` |
| `--sf-datepicker--border-top-left-radius` | 未指定，由修饰类设置，例如 `.sf-datepicker.sf-datepicker--sheet`：`var(--sf-0)` | `border-start-start-radius` |
| `--sf-datepicker--border-top-right-radius` | 未指定，由修饰类设置，例如 `.sf-datepicker.sf-datepicker--sheet`：`var(--sf-0)` | `border-start-end-radius` |
| `--sf-datepicker--box-shadow` | 未指定，由修饰类设置，例如 `.sf-datepicker.sf-datepicker--sheet`：`none` | `box-shadow` |
| `--sf-datepicker--day-off-color` | `var(--sf-datepicker-day-off, light-dark(var(--sf-red-40), var(--sf-red-80)))` | `--sf-datepicker-day-date--color`, `--sf-datepicker-day-info--color`, `--sf-datepicker-weekday--color` |
| `--sf-datepicker--inline-size` | `calc(var(--sf-datepicker-day--height, var(--sf-ui-1--control-height)) * 7 + var(--sf-datepicker--padding-left, var(--sf-space-1/3)) + var(--sf-datepicker--padding-right, var(--sf-space-1/3)))` | `width`, `inline-size` |
| `--sf-datepicker--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-datepicker.sf-datepicker--sheet`：`var(--sf-0)` | `padding-bottom` |
| `--sf-datepicker--padding-left` | 未指定，由修饰类设置，例如 `.sf-datepicker.sf-datepicker--sheet`：`var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-start` |
| `--sf-datepicker--padding-right` | 未指定，由修饰类设置，例如 `.sf-datepicker.sf-datepicker--sheet`：`var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-end` |
| `--sf-datepicker--padding-top` | 未指定，由修饰类设置，例如 `.sf-datepicker.sf-datepicker--sheet`：`var(--sf-0)` | `padding-top` |
| `--sf-datepicker-another-month--opacity` | 未指定，由修饰类设置，例如 `.sf-datepicker-day.sf-datepicker-another-month:not(:disabled):not(.active):not(.disabled):not(.sf-datepicker-day-selected):not(.sf-datepicker-day-start):not(.sf-datepicker-day-end)`：`1` | `opacity` |
| `--sf-datepicker-context--background-color` | 未指定，由修饰类设置，例如 `.sf-datepicker .sf-datepicker-context`：`var(--sf-datepicker--background-color, var(--sf-datepicker-background-color, var(--sf-surface-popup)))` | `background` |
| `--sf-datepicker-day--background-color` | 未指定，由修饰类设置，例如 `.sf-datepicker-day`：`var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-day--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`：`0` | `border-end-end-radius` |
| `--sf-datepicker-day--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`：`0` | `border-end-start-radius` |
| `--sf-datepicker-day--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`：`0` | `border-start-end-radius` |
| `--sf-datepicker-day--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`：`0` | `border-start-start-radius` |
| `--sf-datepicker-day--height` | 未指定，由修饰类设置，例如 `.sf-datepicker.sf-datepicker--sheet`：`var(--sf-ui-2--control-height)` | `height`, `block-size`, `--sf-datepicker--inline-size` |
| `--sf-datepicker-day-date--color` | 未指定，由修饰类设置，例如 `.sf-datepicker-day .sf-datepicker-day-date`：`var(--sf-datepicker-day-color, var(--sf-on-surface))` | `color` |
| `--sf-datepicker-day-date--font-family` | 未指定，由修饰类设置，例如 `.sf-datepicker-day .sf-datepicker-day-date`：`var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-date--font-size` | 未指定，由修饰类设置，例如 `.sf-datepicker-day .sf-datepicker-day-date`：`var(--sf-text--size)` | `font-size` |
| `--sf-datepicker-day-date--font-weight` | 未指定，由修饰类设置，例如 `.sf-datepicker-day .sf-datepicker-day-date`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-date--line-height` | 未指定，由修饰类设置，例如 `.sf-datepicker-day .sf-datepicker-day-date`：`var(--sf-text--height)` | `line-height`, `top`, `inset-block` |
| `--sf-datepicker-day-info--color` | 未指定，由修饰类设置，例如 `.sf-datepicker-day .sf-datepicker-day-info`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-datepicker-day-info--font-family` | 未指定，由修饰类设置，例如 `.sf-datepicker-day .sf-datepicker-day-info`：`var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-info--font-size` | 未指定，由修饰类设置，例如 `.sf-datepicker-day .sf-datepicker-day-info`：`var(--sf-text-size-1/4)` | `font-size` |
| `--sf-datepicker-day-info--font-weight` | 未指定，由修饰类设置，例如 `.sf-datepicker-day .sf-datepicker-day-info`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-info--line-height` | 未指定，由修饰类设置，例如 `.sf-datepicker-day .sf-datepicker-day-info`：`var(--sf-text-height-1/4)` | `line-height` |
| `--sf-datepicker-day-mark--color` | 未指定，由修饰类设置，例如 `.sf-datepicker-day > .sf-datepicker-day-mark`：`var(--sf-primary)` | `color` |
| `--sf-datepicker-day-mark--size` | 未指定，由修饰类设置，例如 `.sf-datepicker-day > .sf-datepicker-day-mark`：`var(--sf-a6)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-datepicker-day-special--size` | 未指定，由修饰类设置，例如 `.sf-datepicker-day.sf-datepicker-day-special .sf-datepicker-day-date::after`：`var(--sf-space-1/4)` | `width`, `inline-size`, `height`, `block-size`, `margin-inline-start` |
| `--sf-datepicker-main--background-color` | 未指定，由修饰类设置，例如 `.sf-datepicker .sf-datepicker-main`：`var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-presets--inline-size` | 未指定，由修饰类设置，例如 `.sf-datepicker.sf-datepicker--presets`：`calc(var(--sf-ui-1--control-height) * 5)` | `width`, `inline-size`, `flex` |
| `--sf-datepicker-row--background-color` | 未指定，由修饰类设置，例如 `.sf-datepicker .sf-datepicker-row`：`var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--background-color` | 未指定，由修饰类设置，例如 `.sf-datepicker-text`：`var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-datepicker-text.sf-datepicker-text-start`：`var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-datepicker-text--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-datepicker-text.sf-datepicker-text-end`：`var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-datepicker-text--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-datepicker-text.sf-datepicker-text-start`：`var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-datepicker-text--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-datepicker-text.sf-datepicker-text-end`：`var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-datepicker-text--color` | 未指定，由修饰类设置，例如 `.sf-datepicker-text`：`var(--sf-on-surface)` | `color` |
| `--sf-datepicker-top--background-color` | 未指定，由修饰类设置，例如 `.sf-datepicker .sf-datepicker-top`：`var(--sf-surface-popup)` | `background-color` |
| `--sf-datepicker-top--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-datepicker .sf-datepicker-top`：`var(--sf-space-1/4)` | `padding-bottom` |
| `--sf-datepicker-top--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-datepicker .sf-datepicker-top`：`var(--sf-space-1/3)` | `padding-inline-end` |
| `--sf-datepicker-top--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-datepicker .sf-datepicker-top`：`var(--sf-space-1/3)` | `padding-inline-start` |
| `--sf-datepicker-top--padding-top` | 未指定，由修饰类设置，例如 `.sf-datepicker .sf-datepicker-top`：`var(--sf-space-1/4)` | `padding-top` |
| `--sf-datepicker-weekday--color` | 未指定，由修饰类设置，例如 `.sf-datepicker .sf-datepicker-weekday.sf-datepicker-weekday-off`：`var(--sf-datepicker--day-off-color)` | `color` |

## 另请参阅

- [日历为智能组件](/zh-hans/smart/forms/datepicker/)
