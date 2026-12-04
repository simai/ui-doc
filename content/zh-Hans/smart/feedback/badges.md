---
title: "徽标"
description: "在对象旁显示简短的非交互式标记，用于表示状态、类别、版本或数量。"
---

# 徽标

:badge[sf-badge]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

徽标在对象旁显示简短信息，例如记录状态、类别、版本或新事件数。徽标不可点击。需要选择或移除的标记请使用[标签](/zh-hans/smart/content/tags/)。

此元素基于[徽标的 CSS 类](/zh-hans/components/feedback/badges/)构建。不使用 JavaScript 的静态页面也可以直接使用这些类。

## 示例

:::example {id="smart-components/badges/overview" label="状态和计数"}
:::

## 标记

为徽标提供文字。

```html
<sf-badge text="草稿"></sf-badge>
```

通过 `text` 属性设置文字。使用 `text`、`icon-start` 和 `icon-end` 插槽可用自己的标记替换对应内容。

## 变体

徽标可分别设置醒目程度（`appearance`）、颜色角色（`scheme`）、语义状态（`status`）、尺寸、行高、图标和运行状态。

### 外观

`appearance` • 默认值 `tonal` • [参考](#属性)

`appearance` 控制醒目程度。`tonal` 是默认的柔和填充，`outline` 只绘制轮廓，`main` 使用浓色填充。只有需要用户注意的计数才使用浓色填充，并配合 `status="error"`。

:::example {id="smart-components/badges/appearance" label="徽标外观"}
:::

根据徽标的用途选择外观。

| 用途 | 外观 |
| :--- | :--- |
| 显示状态或数值：分类、标签或表格单元格中的选项 | 使用 `tonal`，配合 `status` 或语义颜色 |
| 名称旁的版本或类型标记 | `outline` |
| 数量 | 灰色 `tonal` |
| 需要用户关注的计数 | 使用 `main`，配合 `status="error"` |
| 当前工作进展 | `activity` |

徽标的尺寸取决于其所在位置。以下是 Framework 组件的用法，自定义组件也可采用同样的设置。

| 放置位置 | 尺寸 | 显示方式 |
| :--- | :--- | :--- |
| 列表行、表格单元格或尺寸为 `1/2`、`1` 的字段行 | `1/3` | 使用相同档位的 `line`；列表和表格中同时使用 `tight` |
| 尺寸为 `2` 的行 | `1/2` | `line="2"` |
| 尺寸为 `3` 的分节标题 | `1` | `line="text"` |
| 页面标题旁 | `1/2` | 标记使用 `outline`，计数使用灰色 `tonal` |
| 目录项或选项卡 | — | `line="text"`：与文字行同高，单个数字呈圆形 |
| 指标卡中的变化量 | 比指标卡小一个档位 | 使用 `tonal`，并设置 `status` |

### 颜色

`scheme`, `status` • [参考](#属性)

`scheme` 选择颜色角色：`neutral`、`primary`、`secondary`、`tertiary` 或 `on-surface`。`status` 表示信息的含义：`info`、`success`、`warning` 或 `error`。设置 `status` 后，颜色优先取自状态，而非 `scheme`。分类使用颜色角色，对象的状态使用语义状态，并在徽标文字中明确说明，避免用户必须依靠颜色辨别。

:::example {id="smart-components/badges/color" label="语义颜色与状态"}
:::

### 尺寸

`size` • 默认值 `1/3` • [参考](#属性)

`size` 可取 `1/3`（默认）、`1/2` 或 `1`。

:::example {id="smart-components/badges/sizes" label="徽标尺寸"}
:::

文字与边沿的间距为 `--sf-space-1/2`，遵循统一间距标尺：桌面端 12 px，手机端 8 px。紧凑的 `sf-badge--tight` 使用对应档位的内边距。

:::example {id="smart-components/badges/tight" label="尺寸"}
:::

### 放在正文行内

`line` • [参考](#属性)

表格或字段行中的徽标可设置 `line`（`1/2`、`1`、`2`），与该表单尺寸的文本行等高，从而保持整行高度。

:::example {id="smart-components/badges/line" label="放在正文行内"}
:::

### 图标

`icon`, `icon-position`, `icon-start` • [参考](#属性)

`icon` 在文字前放置图标，`icon-position="end"` 将它移至文字后。同时显示两个图标时，使用 `icon-start` 和 `icon-end`。

:::example {id="smart-components/badges/icons" label="徽标中的图标"}
:::

### 运行状态

`activity`, `status`, `text` • [参考](#属性)

`activity` 表示当前运行状态：`running`、`waiting`、`done`、`stopped` 或 `failed`。每种状态有自己的图标和本地化文字；`running` 用加载指示器替代图标。`status` 表示最终结果。如果两者同时指定，`activity` 决定图标、文字和颜色；通过 `text` 和 `icon` 可覆盖默认文案和图标。

`icon-only` 仅显示图标，将文字用作无障碍名称，适合空间有限的列表行。列表行不是实时区域，所以徽标不会主动播报。禁用动画时，加载指示器保持静止。

:::example {id="smart-components/badges/activity" label="运行状态"}
:::

## 无障碍

- 徽标是文本，不获取焦点，也不响应键盘操作。
- 屏幕阅读器会读出可见文字。如果“3”或“β”等内容只有结合上下文才清楚，请用 `aria-label` 指明完整含义，例如“3 个错误”。此时屏幕阅读器会读取 `aria-label`，而非重复读取可见文字。
- 没有可见文字且未提供 `aria-label` 的徽标对屏幕阅读器隐藏，常见于圆点或纯图标。请在附近用文字传达相同信息。
- 图标仅用于装饰。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `size` | 字符串 | `1/3` | `1/3`, `1/2`, `1` | — |
| `line` | 字符串 | 空 | 空、`1/2`、`1`、`2`、`text` | 匹配所选表单尺寸的文本行高，使表格单元格或字段行保持原高。text 会继承周围文字的字号和行高，并移除垂直内边距。因此目录项、选项卡或列表行中的计数与正文等高，单个数字会呈圆形。 |
| `appearance` | 字符串 | `tonal` | `main`, `tonal`, `outline` | tonal 是默认的柔和填充；outline 适用于标题旁的版本或类型标记；main 为浓色填充，仅用于 status 为 error 的提醒计数。main 搭配其他颜色时按 tonal 绘制，且在 2027-01-01 之前会记入 SF.deprecations。 |
| `scheme` | 字符串 | `neutral` | `neutral`, `primary`, `secondary`, `tertiary`, `on-surface` | 徽标颜色，例如 `primary`。也接受状态值，例如 `error`。 |
| `status` | 字符串 | 空 | 空、`info`、`success`、`warning`、`error` | 语义颜色，例如 `success` 或 `error`。兼容值 `danger` 等同于 `error`。 |
| `hue` | 字符串 | 空 | 空、`red`、`orange`、`amber`、`yellow`、`lime`、`green`、`teal`、`cyan`、`sky`、`blue`、`indigo`、`violet`、`purple`、`pink`、`brown`、`gray` | 用于由数据决定颜色的徽标，例如分类、标签或表格单元格中的选项。`sf-badge--<hue>` 从静态调色板的 16 个色相中选取一个，使用该色相的 50 色调和 24 档填充，文字采用 `--sf-on-surface`，在浅色和深色主题下规则相同。留空时由颜色角色或状态决定。状态优先于色相，`outline` 保留自己的颜色。`--sf-badge-background-color` 和 `--sf-badge-color` 的优先级仍然最高。 |
| `activity` | 字符串 | 空 | 空、`running`、`waiting`、`done`、`stopped`、`failed`、`paused`、`queued` | 运行阶段。`running` 显示加载指示器；`waiting`（等待用户输入）、`done`、`stopped`、`failed`、`paused`（暂时停止，可继续）和 `queued`（排队中）各有对应的图标、文字和颜色。该字段优先于 `status` 和 `scheme`；`text` 和 `icon` 可覆盖默认文字和图标。 |
| `icon-only` | 布尔值 | 否 | — | 紧凑列表中可只显示图标。文字保留为无障碍名称，边框呈正方形；若无图标，则仍显示文字。外观模式不受影响。旧标志 compact 在 2027-01-01 之前显示相同效果，每次使用都会记入 SF.deprecations。 |
| `tight` | 布尔值 | 否 | — | 将两侧内边距缩小一个档位，从默认的 --sf-space-1/2 改为 --sf-space-1/3，适合表格、计数器或行内徽标。常规、紧凑和手机布局的间距分别为 8、4 和 8。 |
| `text` | 字符串 | 空 | — | — |
| `value` | 字符串 | 空 | — | 在同一徽标内，将第二段文字置于名称后的细分隔线之后，例如“sf-wizard \| 1.5.3”。键和值保持同一行，名称过长时截断，但值完整保留。未提供此属性时仅显示一段文字。`value` 插槽可在该处插入标记。元素的 `value` 属性仍是徽标状态对象，第二段文字保存在其中的 `value` 键里。 |
| `value-label` | 字符串 | — | — | 屏幕阅读器在数值前播报的词，可见界面中不显示。例如“sf-wizard，版本 1.5.3”。留空时，组件使用页面语言中的默认名称（英语为“value”）。 |
| `icon` | 字符串 | 空 | — | — |
| `icon-start` | 字符串 | 空 | — | — |
| `icon-end` | 字符串 | 空 | — | — |
| `icon-position` | 字符串 | `start` | `start`, `end` | — |
| `aria-label` | 字符串 | 空 | — | — |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称，`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。例外是 `template`，其元素属性名为 `templateName`。

### 方法

没有公开方法。

### 事件

没有专属事件。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-badge>`，契约 `smart.badge`，版本 `1.9.0` |
| 发行版本 | Framework 版本 `ui-da57c86bfa12` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段，后续版本可能调整。已按组件自身的使用场景编写文档并完成测试，尚未在产品中验证。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 未指定单独的屏幕阅读器角色。建议提供文字标签或 `aria-label`。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/badge` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-badge` |

## 另请参阅

- [徽标的 CSS 类](/zh-hans/components/feedback/badges/)：使用 CSS 类绘制标记。
- [标签](/zh-hans/smart/content/tags/)：用于可选择、可移除的标记。
