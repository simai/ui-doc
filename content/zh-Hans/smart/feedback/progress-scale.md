---
title: "刻度进度条"
description: "用分段刻度显示已知进度：百分比使用十段，等级使用 2 至 10 段。"
---

# 刻度进度条

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

刻度进度条默认用十格表示已知完成比例，设置 `steps` 后可按 2 至 10 个等级显示。适合无需精确到百分比的情形，例如个人资料完成度、准备阶段或空间占用。要连续显示上传进度，请使用[进度条](/zh-hans/smart/feedback/progress-bar/)。

此元素基于[刻度进度条的 CSS 类](/zh-hans/components/feedback/progress-scale/)构建。没有 JavaScript 的静态页面也可直接使用这些类。

## 示例

:::example {id="smart-components/progress-scale/overview" label="个人资料完成度与磁盘使用量"}
:::

## 标记

为刻度进度条指定数值和无障碍名称。

```html
<sf-progress-scale label="个人资料完成度" value="40"></sf-progress-scale>
```

`value` 是从 `0` 到 `100` 的完成百分比，越界值会限制到范围内。刻度按十位向下取整：数值为 `41` 时填满十格中的四格，到 `50` 才填第五格。标签和 `aria-valuenow` 仍保留精确值。

## 变体

### 数值标签

`show-text` • [参考](#属性)

`show-text` 默认显示百分比。使用 `show-text="false"` 时只显示刻度。

:::example {id="smart-components/progress-scale/show-text" label="显示与隐藏标签"}
:::

### 状态

`status` • [参考](#属性)

`status` 使用统一语义值：`neutral`（灰色）、`info`、`success`、`warning` 或 `error`。未指定时使用主题主色。百分比达到 `warning-at` 或 `error-at` 时，刻度变为警告或错误色。例如磁盘已用 83%，且 `warning-at="80"`，就显示警告。应用负责指定阈值，组件只进行比较。

:::example {id="smart-components/progress-scale/status" label="刻度进度条状态"}
:::

### 尺寸

`size` • 默认值 `1` • [参考](#属性)

`size` 的尺寸档位为 `1/3`、`1/2`、`1`、`2` 和 `3`。

:::example {id="smart-components/progress-scale/sizes" label="刻度进度条尺寸"}
:::

### 放在正文行内

`line` • [参考](#属性)

表格单元格或字段行中可设置 `line`（`1/2`、`1`、`2`），使刻度与数值一起占用对应表单尺寸的一行文字高度。

:::example {id="smart-components/progress-scale/line" label="放在正文行内"}
:::

### 级别

`steps` • [参考](#属性)

将 `steps` 设为 2 至 10，可用刻度表示等级而非百分比。例如 `steps="5"`、`value="80"` 时点亮四格，行末和屏幕阅读器均报告“五格中的四格”。已填充格数向下取整。`value-text` 可以提供等级名称，例如以“良好”表示密码强度。

:::example {id="smart-components/progress-scale/level" label="五段等级刻度"}
:::

## 行为

### 通过脚本更新进度

更新 `value` 时，刻度会立即更新，无须重新渲染。从 `value` 读取当前值。

:::example {id="smart-components/progress-scale/steps" label="个人资料填写步骤" preview=sandbox}
:::

## 无障碍

- 刻度条使用 `role="progressbar"`，数值范围为 `0` 至 `100`。请用 `label` 为其提供无障碍名称，说明测量对象。
- 单有百分比不足以说明情况时，可用 `value-text` 替代数值，例如“已用 90%，剩余 2 GB”。
- 不要仅凭颜色传达状态。请在 `value-text` 或旁边的文字中写明警告。
- 刻度条不获取焦点，也不会主动播报数值变化。达到重要节点（例如已全部完成）时，另用带 `role="status"` 的文字播报。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `line` | 字符串 | 空 | 空，`1/2`，`1`，`2` | 匹配对应尺寸的一行文字高度，适用于表格单元格或字段行，避免撑高整行。 |
| `value` | 数值 | `0` | 0 至 100；匹配模式为 `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `steps` | 数值 | — | 2 至 10 | N 级刻度（C185 (5)）。可设置 2 至 10 段，已达到的段数向下取整，例如五段中的 80% 会点亮四段。省略时绘制十段，在轨道下方显示百分比。设置后，行末显示“五格中的四格”或 `value-text` 提供的等级名称，`aria-valuemax` 和 `aria-valuenow` 也以段数计。 |
| `show-text` | 布尔值 | 是 | — | — |
| `status` | 字符串 | 空 | 空、`neutral`、`info`、`success`、`warning`、`error` | 使用统一的状态值表达含义。空值（默认）采用主题 primary 色；neutral 与 sf-dot、sf-badge 一样为灰色；info、success、warning、error 各用对应的语义色。旧值 primary 仍被接受，等同于默认值。设置 warning-at 或 error-at 后，显式状态和已达到阈值的状态取较严重者。 |
| `warning-at` | 数值 | — | 0 至 100 | 达到此百分比后，组件自动显示警告。例如磁盘占用 83%，warning-at 为 80 时显示警告。页面设置阈值，组件只负责比较；省略表示不设置阈值。 |
| `error-at` | 数值 | — | 0 至 100 | 达到此百分比后，组件自动显示错误。例如磁盘占用 83%，error-at 为 80 时显示错误。页面设置阈值，组件只负责比较；省略表示不设置阈值。若两个阈值均存在，此值须高于 warning-at。 |
| `meter` | 布尔值 | 否 | — | 表示有限范围内的用量（如配额或磁盘），使用 meter 而非 progressbar 角色。计量值必须确定，因此无法使用不定进度模式；外观保持不变。 |
| `label` | 字符串 | 空 | — | — |
| `value-text` | 字符串 | 空 | — | — |
| `aria-label` | 字符串 | 空 | — | — |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称，`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。例外是 `template`，其元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
| :--- | :--- | :--- |
| `chunk(args: object)` | 对象 | 执行 chunk 操作。 |
| `getProgress()` | 数值 | 返回限制在 0 至 100 之间的数值。非数字按 0 处理。 |
| `setProgress(nextValue: number\|string)` | 对象 | 设置 value 属性；传入 null 或 undefined 将移除它。 |

### 事件

没有专属事件。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-progress-scale>`，契约 `smart.progress-scale`，版本 `1.5.1` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段，后续版本可能调整。已按组件自身的使用场景编写文档并完成测试，尚未在产品中验证。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为进度指示器。须提供标签或 `aria-label`。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-scale` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-scale` |

## 另请参阅

- [刻度进度条的 CSS 类](/zh-hans/components/feedback/progress-scale/)：用 CSS 类绘制刻度条。
- [进度条](/zh-hans/smart/feedback/progress-bar/)：连续填充的进度条。
