---
title: "进度条"
description: "用连续的横条显示已知进度，范围从 0% 到 100%。"
---

# 进度条

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.7]{variant=outline scheme=on-surface size=1/2}

进度条适合已知完成比例的操作，例如文件上传、导入或检查。比例未知时使用[加载指示器](/zh-hans/smart/feedback/spinner/)；更适合按大致阶段展示时使用[刻度进度条](/zh-hans/smart/feedback/progress-scale/)。

此元素基于[进度条的 CSS 类](/zh-hans/components/feedback/progress-bar/)构建，不使用 JavaScript 的静态页面也可以直接使用这些类。

## 示例

:::example {id="smart-components/progress-bar/overview" label="加载与完成"}
:::

## 标记

为进度条指定数值和无障碍名称。

```html
<sf-progress-bar label="正在上传文件" value="40"></sf-progress-bar>
```

`value` 是从 `0` 至 `100` 的完成百分比，越界时取最近的边界值。`label` 说明正在执行的操作；`value-text` 可将播报的数值替换为文字。

## 变体

### 状态

`status` • 默认为空 • [参考](#属性)

未设置 `status` 时使用主题主色。语义状态沿用统一词汇：`neutral` 为灰色，与状态点和徽标一致；其他状态为 `info`、`success`、`warning` 和 `error`。组件不会仅根据百分比判断失败或完成，应由应用明确指定。要对限定范围内的数值设置阈值，请使用 `warning-at` 和 `error-at`，详见[容量](#容量)。

:::example {id="smart-components/progress-bar/status" label="进度条状态"}
:::

### 尺寸

`size` • 默认值 `1` • [参考](#属性)

`size` 决定厚度：`1/3` 和 `1/2` 为 4 px，`1`（默认）和 `2` 为 8 px，`3` 为 12 px。进度条两端为圆形，手机上的厚度不变。

:::example {id="smart-components/progress-bar/sizes" label="进度条厚度"}
:::

### 数值位置

`text-position` • 默认值 `none` • [参考](#属性)

`text-position` 决定数值在进度条旁的位置。`top` 在上方一行显示标签和数值，标签居首，数值居末；`inline-end` 在进度条所在行末显示数值；`none`（默认）隐藏数值。

:::example {id="smart-components/progress-bar/text-position" label="进度条旁的数值"}
:::

### 容量

`meter`, `warning-at`, `error-at` • [参考](#属性)

`meter` 用于有限范围内的用量，例如磁盘或配额的使用量。外观相同，但屏幕阅读器按计量值而非任务进度播报。`warning-at` 和 `error-at` 可指定百分比阈值，例如达到 80% 时变为警告，达到 95% 时变为错误。如果同时设置 `status`，使用两者中较严重的状态。

:::example {id="smart-components/progress-bar/meter" label="已用空间"}
:::

## 状态

### 总工作量未知

`indeterminate` • [参考](#属性)

`indeterminate` 用于任务已开始但总量未知的情况：填充段沿轨道移动，不播报数值。总量确定后由页面移除此属性，原进度条随即按实际数值填充。

:::example {id="smart-components/progress-bar/indeterminate" label="总工作量未知"}
:::

### 暂停

`paused` • [参考](#属性)

`paused` 表示任务暂停，进度条显示为警告色，屏幕阅读器会播报“35%，已暂停”。

:::example {id="smart-components/progress-bar/states" label="暂停"}
:::

## 行为

### 通过脚本更新进度

随任务进展更新 `value`，组件会更新进度条和 `aria-valuenow`，无须重新渲染。已知完成量和总量时，可调用 `chunk({done, total})`，以百分比显示 `done` 占 `total` 的比例（`total` 默认为 100）。从 `value` 读取当前值。

```js
const progress = document.querySelector('sf-progress-bar');
upload.addEventListener('progress', (event) => {
  progress.chunk({done: event.loaded, total: event.total});
});
upload.addEventListener('load', () => {
  progress.setAttribute('status', 'success');
  progress.setAttribute('value-text', '文件已上传');
});
```

示例使用模拟上传，但同样发出 `progress` 和 `load`。进度条通过 `chunk()` 接收更新。

:::example {id="smart-components/progress-bar/upload" label="上传进度" preview=sandbox}
:::

## 无障碍

- 设置 `meter` 后，进度条使用 `role="meter"`，屏幕阅读器按计量值播报。
- 进度条使用 `role="progressbar"`、`aria-valuemin="0"`、`aria-valuemax="100"` 和当前的 `aria-valuenow`。使用 `label` 指明具体任务；否则屏幕阅读器只能读出数字。
- `value-text` 可将数值替换为说明，例如“5 个文件中已上传 3 个”或“检查已完成”。
- 进度条不获取焦点。屏幕阅读器不会逐次播报数值变动。完成或失败时，请使用带 `role="status"` 的独立文字或[提示框](/zh-hans/smart/feedback/alert/)通知用户。
- 等待结果的区域应保持 `aria-busy="true"`，直到任务结束。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `value` | 数值 | `0` | 0 至 100；匹配模式为 `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `text-position` | 字符串 | `none` | `none`, `top`, `inline-end` | 百分比的位置。top 在轨道上方另起一行，标签位于行首，数值位于行末；inline-end 在轨道所在行的末尾显示数值；none 隐藏数值。旧值 bottom 和 right 在 2027-01-01 之前分别按 top 和 inline-end 处理。 |
| `status` | 字符串 | 空 | 空、`neutral`、`info`、`success`、`warning`、`error` | 用统一状态值表示数值的含义。空值（默认）使用主题 primary 色，neutral 为灰色，与 sf-dot、sf-badge 一致；info、success、warning 和 error 使用各自的语义颜色。仍兼容旧值 primary，效果与默认值相同。设置 warning-at 或 error-at 后，显式状态和已达到阈值的状态取较严重者。 |
| `warning-at` | 数值 | — | 0 至 100 | 警告阈值，以百分比计。例如设置 `warning-at="80"` 后，磁盘使用率为 83% 时进度条显示警告。未设置该属性即不设警告阈值。 |
| `error-at` | 数值 | — | 0 至 100 | 错误阈值，以百分比计。若同时设置两个阈值，错误阈值应高于 `warning-at`。未设置该属性即不设错误阈值。 |
| `indeterminate` | 布尔值 | 否 | — | 任务已开始但总量未知。填充段沿轨道移动且不播报数值（不设置 `aria-valuenow`）。总量确定后由页面移除该属性，同一条进度条按数值填充一次。系统要求减少动画时，填充段保持静止。 |
| `paused` | 布尔值 | 否 | — | 任务暂停时使用警告色，但已有错误状态或已达到错误阈值时仍使用错误色。未提供 `value-text` 时，屏幕阅读器会播报“35%，已暂停”（C34）。只有任务确实暂停时才设置此属性。 |
| `meter` | 布尔值 | 否 | — | 表示有限范围内的用量（如配额或磁盘），使用 meter 而非 progressbar 角色。计量值必须确定，因此无法使用不定进度模式；外观保持不变。 |
| `inline` | 布尔值 | 否 | — | 行末的用量指示器（C203，2026-11-15），可用于设置行、表格单元格和列表行末。轨道独占 64 px 宽度（可由 `--sf-progress-bar-track-size` 调整），数值不占用轨道空间。无论尺寸、密度或屏宽如何，厚度均为 4 px。数值始终显示在轨道前，如“72%”，达到阈值时采用状态颜色。`text-position` 在此模式下无效。请与 `meter` 配合使用；通栏进度条继续遵循 C131。 |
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
| `getProgress()` | 数值 | 将 value 属性作为数字返回；未设置时返回 0。此读取操作不限制数值范围。 |
| `setProgress(nextValue: number\|string)` | 对象 | 设置 value 属性；传入 null 或 undefined 将移除它。 |
| `setTextPosition(nextValue: string)` | 对象 | 设置 text-position；传入 null 或 undefined 将移除它。 |

### 事件

没有专属事件。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-progress-bar>`，契约 `smart.progress-bar`，版本 `1.5.7` |
| 发行版本 | Framework 版本 `ui-da57c86bfa12` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段，后续版本可能调整。已按组件自身的使用场景编写文档并完成测试，尚未在产品中验证。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为进度指示器。须提供标签或 `aria-label`。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-bar` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-bar` |

## 另请参阅

- [进度条的 CSS 类](/zh-hans/components/feedback/progress-bar/)：用 CSS 类绘制进度条。
- [刻度进度条](/zh-hans/smart/feedback/progress-scale/)：分十段展示进度。
- [加载指示器](/zh-hans/smart/feedback/spinner/)：用于完成比例未知的等待状态。
- 界面配方：[入门清单](/zh-hans/recipes/progress/onboarding-checklist/)。
