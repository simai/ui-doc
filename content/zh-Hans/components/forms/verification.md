---
title: "验证码"
description: "在单个字段中接收一次性代码，并按单元格显示。"
profile: reference
---

# 验证码

:badge[sf-verification]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

确认码从消息或应用中获取一次性验证码，并以单独的单元格形式展示。单元格下方为一个原生字段，因此可实现插入、从消息中自动填充、密码管理器以及屏幕阅读器对整个验证码的完整操作。

## 示例

:::example {id="components/verification/overview" label="六位数代码" preview=sandbox log="verification:complete" log_console=true log_open=false}
:::

## 标记结构

上方示例展示了最小的布局。各部分嵌套关系如下：`div.sf-verification-form` → 标签文字 `label.sf-verification-form-label`，`sf-verification`，`input.sf-verification-input` 与提示 `sf-verification-form-hint`。

- 外壳 `sf-verification-form` 包含以下设置：`data-length`为字符数量（默认为 6，最多 12 个），`data-mode`为该字段可接受的字符类型。组件脚本根据 `.sf-verification-form` 查找代码。
- 同尺寸类——单元格边框。脚本会自动为其添加单元格 `sf-verification` 并隐藏于辅助技术之外。`sf-verification-cell`
- 一个 `input.sf-verification-input` 与 `type="text"` 存储完整代码。它具有透明性并位于单元格之上。脚本根据代码长度设置 `maxlength`，`autocomplete="one-time-code"`，而对于数字代码则设置 `inputmode="numeric"`，如果这些值不存在的话。
- 标签文字为`label` 与 `for`，指向 `id` 字段。提示位于标签文字旁边，而非标签文字内部，并通过 `aria-describedby` 与字段关联：播报员仅通过标签文字来标识字段，而提示则作为描述进行朗读。
- 标签文字和提示非必需，但没有标签文字时字段需满足 `aria-label`。
- `sf-verification-separator`为细线分隔单元格组，而 `sf-verification-form-wrap`为原有布局，每单元格单独占一字段；CSS 目前仍绘制该线，新布局中已无需此字段。

## 变体

### 外观

`sf-verification--filled` · [参考](#类名)

在没有修饰符的情况下，单元格间由边界分隔。`sf-verification--filled` 在 `sf-verification` 处通过色调填充进行分隔；当焦点位于单元格内时，单元格获得表面背景和边框。下一个字符所落入的单元格在两种模式下均以主色突出显示。

:::example {id="components/verification/styles" label="带边框和填充的单元格"}
:::

### 尺寸

`sf-verification--size-1/3`、`sf-verification--size-1/2`、`sf-verification--size-1`、`sf-verification--size-2`、`sf-verification--size-3` · [参考](#类名)

五级——在边框上从 `sf-verification--size-1/3` 到 `sf-verification--size-3`，外壳上同样为 `sf-verification-form--size-*`。单元格高度等于按钮和同级字段的高度：28、32、40、48 和 56 px，手机端为 24、28、36、44 和 52 px。该尺寸会改变单元格及其内部文本的大小；请采用相同形式字段的级。

:::example {id="components/verification/sizes" label="代码尺寸"}
:::

### 符号

`data-mode="numeric"`（默认）仅保留数字，`data-mode="alphanumeric"`为保留拉丁字母和数字，其他值为保留除空格外的所有符号。多余脚本在输入和粘贴时将被移除。

自带独特字母表（不含 0、O、1 和 I），支持字母转大写及分组“3+3”分隔的[智能码字段](/zh-hans/smart/forms/code-input/)：属性 `charset`、`uppercase` 和 `groups`。

:::example {id="components/verification/modes" label="符号"}
:::

### 长度

`data-length` 指定单元格数量和输入限制。若无此设置，则长度来自 `maxlength` 字段，若两者均无，则默认为六个字符。

:::example {id="components/verification/length" label="四字符代码和六字符代码"}
:::

## 状态

不无障碍和焦点设置原生字段，错误由外壳类处理。组件悬停显示自身。

### 错误

类 `error` 会为单元格和错误提示文本应用错误颜色。通过 `aria-describedby` 将错误文本提示与字段关联，字段将获得 `aria-invalid="true"`。一旦用户开始重新输入代码，脚本将移除该类并执行 `aria-invalid`。

:::example {id="components/verification/state-error" label="错误的代码"}
:::

### 禁用

原生 `disabled` 在字段上会抑制单元格；该字段不会获取焦点，也不会随表单提交。

:::example {id="components/verification/state-disabled" label="不可用的代码"}
:::

### 焦点

焦点会显示当前单元格——即下一个字符将落入的单元格。在鼠标点击或按 Tab 键后，其表现与文本输入框一致：单元格边框会变为焦点色，内部边框厚度为 2 px，外部无边框，单元格大小保持不变。请点击示例区域或使用 Tab 键切换至该区域。

:::example {id="components/verification/state-focus" label="焦点处的代码"}
:::

## 无障碍

- 输入代码时，屏幕阅读器会完整读出，而不是逐个单元格读出。单元格对辅助技术不可见。
- `autocomplete="one-time-code"` 允许手机从消息中插入代码；从缓冲区插入时也会完整地插入代码。
- 代码数字始终从左到右排列，包括在从右向左书写的场景中。
- 提示说明需输入多少字符以及从何处获取代码；请以文本形式报告错误。
- 在强制颜色模式下，单元格和焦点边框将使用系统颜色绘制。

## JavaScript

当输入最后一个字符时，界面上会触发一个冒泡事件 `verification:complete`；`detail.value`为已输入的代码。组件不会发送该内容：由应用程序决定。

:::example {id="components/verification/complete" label="代码检查" preview=sandbox log="verification:complete" log_open=true}
:::

`SF.Verification` 提供三个函数；`target`为外壳或其内部的任意元素：

| 函数 | 行为 |
| :--- | :--- |
| `SF.Verification.getValue(target)` | 返回根据 `data-mode` 清理后的输入代码 |
| `SF.Verification.setValue(target, value)` | 写入代码，重绘单元格并返回 `true`；生成完整代码创建 `verification:complete` |
| `SF.Verification.initAll(root)` | 在 `root` 中加载代码；新代码在页面上由脚本自行加载 |

## 类名

**`sf-verification`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-verification` |
| 组成部分 | `sf-verification-cell`, `sf-verification-cells`, `sf-verification-input`, `sf-verification-separator` |
| 修饰类 | `sf-verification--filled` |
| 尺寸 | `sf-verification--size-1`, `sf-verification--size-1/2`, `sf-verification--size-1/3`, `sf-verification--size-2`, `sf-verification--size-3` |

**`sf-verification-form`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-verification-form` |
| 组成部分 | `sf-verification-form-hint`, `sf-verification-form-label`, `sf-verification-form-wrap` |
| 修饰类 | `sf-verification-form--filled` |
| 尺寸 | `sf-verification-form--size-1`, `sf-verification-form--size-1/2`, `sf-verification-form--size-1/3`, `sf-verification-form--size-2`, `sf-verification-form--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-verification`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-verification-background-color` | 单元格在空闲状态的填充：边框样式为 bordered，填充样式为 filled；在 focus 状态下，filled 的代码具有特殊行为，错误和不可访问字段有独立处理。 | `var(--sf-transparent)`；取决于外观。 |
| `--sf-verification-border-color` | 空闲状态单元格边框；鼠标悬停、当前单元格、错误及不可用单元格的样式各不相同，而 filled 状态的单元格没有该样式。 | `var(--sf-outline)` |
| `--sf-verification-border-width` | 单元格边框的厚度。 | `var(--sf-px)` |
| `--sf-verification-radius` | 单元格及焦点环周围角的圆角。 | `var(--sf-radius--ui)` |
| `--sf-verification-color` | 单元格中符号的颜色；错误和不可用字段的属性。 | `var(--sf-on-surface)` |
| `--sf-verification-cell-size` | 单元格的宽度和高度；如果已指定，则在所有尺寸上保持一致。 | `var(--sf-ui-1--control-height)`；取决于尺寸。 |
| `--sf-verification-gap` | 单元格之间的间距。 | `var(--sf-space-1/3)` |
| `--sf-verification-invalid-border-color` | 错误代码时的单元格边框。 | `var(--sf-error)` |

```css
.sf-verification {
  --sf-verification-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类设置、由组件各部分读取。变量名称和结构可能随版本变化，项目不应直接赋值。默认值来自区块的基础规则（`.sf-verification`、`.sf-verification-form`），没有默认值的变量只由修饰类设置。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-verification--border-width` | `var(--sf-verification-border-width, var(--sf-px))` | `border-width` |
| `--sf-verification--cell-size` | `var(--sf-verification-cell-size, var(--sf-ui-1--control-height))` | `flex`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-verification--font-size` | 未指定，由修饰类设置，例如 `.sf-verification--size-1/2`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-verification--gap` | `var(--sf-verification-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-verification--line-height` | 未指定，由修饰类设置，例如 `.sf-verification--size-1/2`：`var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size` |
| `--sf-verification--radius` | `var(--sf-verification-radius, var(--sf-radius--ui))` | `border-radius` |

## 另请参阅

- [文本输入框](/zh-hans/components/forms/inputs/)
