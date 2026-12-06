---
title: "确认操作"
description: "在原处提出确认问题，说明操作后果并提供两种回应，同时显示等待状态、结果和答复期限。"
---

# 确认操作

:badge[sf-confirm]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

确认组件在用户操作的位置直接提问，例如在文件行内确认删除、移除成员或恢复分区视图。它说明操作后果，提供两个回复按钮，并显示等待状态和结果。点击只会报告用户的答复，实际操作由页面执行。

## 示例

点击文件行中的垃圾桶图标，文件行会切换为确认问题。点击“删除”后，组件等待页面删除文件，显示结果，然后移除该行；点击“取消”可返回文件行。点击“恢复文件”可重新开始示例，下方日志显示用户的答复。

:::example {id="smart-components/confirm/overview" label="删除" preview=sandbox log_console=true log_open=false}
:::

在页面的内容流中放置确认问题：

```html
<sf-confirm question="删除“预算表.xlsx”？所有参与者都将无法访问此文件。"
            confirm-id="f-18" accept-text="删除" status="danger"></sf-confirm>
```

`question` 是用完整句子写成的问题。`confirm-id` 是页面为该问题指定的标识，每个事件都会带回它。

## 适用场景

- **问题针对当前行或附近的对象。** 在页面内容流中直接确认，无须另开对话框。
- **操作无法撤销。** 例如为所有参与者删除文件、发送消息或撤销访问权限。
- **回答应描述操作行为。** “删除”、“移除”，而不是“是”。

## 不适用的场景

- **操作可以撤销**时，直接执行并在[通知](/zh-hans/smart/feedback/toast/)中提供“撤销”。多余的确认会拖慢操作，并让用户习惯不读提示就点击。
- **需要暂停整个页面的交互**时，使用[模态窗口](/zh-hans/smart/overlays/modal/)。
- **需要逐项展示更改后的值**时，使用[确认更改](/zh-hans/smart/actions/confirm-change/)。

## 常见用法

### 带服务器响应的删除

点击回复后，组件进入等待状态。页面设置最终结果；如果执行失败，则重新打开问题并说明原因。试着分别点击两个问题中的“删除”。

:::example {id="smart-components/confirm/server" label="操作被拒绝" preview=sandbox log_console=true log_open=false}
:::

```js
confirm.addEventListener('sf-confirm-answer', (event) => {
  if (!event.detail.accepted) {
    confirm.state = 'declined';
    return;
  }
  removeFile(event.detail.id)
    .then(() => { confirm.state = 'accepted'; })
    .catch(() => {
      confirm.state = 'open';
      status.textContent = '删除失败，请重试。';
    });
});
```

被取消的事件 `sf-confirm-answer` 仍保持问题未解决。

## 外观设置

### 外观

`appearance` · 默认值 `inline` · [属性参考](#属性)

问题位于行内、带有边框的卡片中，或在问题窗口中。

| 值 | 适用场景 |
|:---|:---|
| `inline` | 在表格或列表行内展开，位于行分隔线上方，使用低对比度背景，不单独绘制边框 |
| `card` | 问题作为独立卡片显示，说明文字放在 `description` 插槽中 |
| `window` | 确认窗口 `sf-modal size="question"` 的内容，包括后果说明、关键提示、可选项和回复按钮 |

行内问题使用低对比度色块，背景取自当前位置的 `surface-container`，圆角为 `--sf-radius-2`，上下内边距为 `--sf-space-1/2`，左右为 `--sf-space-1`（手机上四边均为 `--sf-space-1/2`）。仅保留问题下方原有的行分隔线。危险操作通过问题措辞和红色按钮表达，色块保持原色。拒绝后问题和背景一起消失，焦点回到打开问题的行内按钮。可通过 `--sf-confirm-inset`、`--sf-confirm-radius` 和 `--sf-confirm-background-color` 调整内边距、圆角和填充色。

:::example {id="smart-components/confirm/card" label="在卡片中，带有说明" preview=inline}
:::

### 确认对话框

确认危险操作时，可在 `size="question"` 的[模态窗口](/zh-hans/smart/overlays/modal/)中放置 `sf-confirm appearance="window"`。窗口标题就是问题；在 `sf-confirm` 内，问题文字只用作分组名称。后果说明（`description` 插槽）和关键提示（`consequence`）放在低对比度背景上，需一并提交的选项放在 `options` 插槽。回复按钮位于行首，红色实心按钮在前，弱化的“取消”在后。窗口打开时焦点在“取消”上。点击“取消”、叉号或背景，或按 `Escape`，都会拒绝并关闭窗口。

设置 `require` 后，色块下方会显示“如要确认，请输入……”、需要输入的名称和输入框。红色按钮保持实心且可点击。过早点击时，焦点移到输入框，并在下方提示需输入的内容。

```html
<sf-modal modal-id="site" heading="删除网站 shop-example？" size="question">
  <sf-confirm slot="content" appearance="window" status="danger"
      question="删除网站 shop-example？" accept-text="删除网站"
      consequence="删除后无法恢复网站。" require="shop-example">
    <p slot="description">删除网站也将删除 1,240 个页面、3,200 个文件以及相关订单。</p>
  </sf-confirm>
</sf-modal>
```

:::example {id="smart-components/confirm/window" label="在确认对话框中" preview=sandbox log_console=true log_open=false}
:::

### 危险操作

`status` · [属性参考](#属性)

接受操作始终使用实心主按钮，“取消”使用无填充的弱化按钮。常规问题、危险操作和窗口模式均遵循此规则。对删除或其他不可撤销的操作，设置 `status="danger"` 会将接受按钮显示为红色实心按钮；常规问题使用主色。

:::example {id="smart-components/confirm/destructive" label="普通和危险" preview=inline}
:::

通过 `accept-text` 和 `decline-text` 设置两种回复的文字，默认值分别为页面语言中的“确认”和“取消”。

## 状态

### 等待与结果

`state` · 默认值 `open` · [属性参考](#属性)

状态表明当前是等待用户答复、正在执行已确认的操作，还是仅显示最终结果。

:::example {id="smart-components/confirm/states" label="状态" preview=sandbox}
:::

| 值 | 可以看到什么 |
|:---|:---|
| `open` | 问答 |
| `pending` | 正在处理答复：被点击的按钮显示加载指示器，另一个按钮禁用 |
| `accepted`, `declined`, `expired` | 仅结果 |

### 禁用

`disabled` · [属性参考](#属性)

显示按钮但不允许点击，例如页面正在提交另一个请求时。

:::example {id="smart-components/confirm/disabled" label="可以回答并禁用" preview=inline}
:::

### 期限

`expires-at` · [属性参考](#属性)

到期后，仍打开的问题视为已过期。示例的答复期限为十秒，点击“重新开始”会以新的期限再次提问。

:::example {id="smart-components/confirm/expiry" label="响应时间" preview=sandbox log_console=true log_open=false}
:::

答复期限使用 ISO 8601 格式。到期时组件发送一次 `sf-confirm-expired` 事件。

## 无障碍

问题在无障碍树中是一个以问题文字命名的组。状态行使用礼貌播报，在消息产生前就已存在于页面上。

点击后若回复按钮被隐藏，焦点移到状态行。如果页面重新打开问题，焦点回到第一个回复按钮。

按 Tab 聚焦回复按钮，按 Enter 或空格答复。在打开的问题内按 Escape 等同于点击“取消”。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `question` | 字符串 | 空 | — | 用一句话说明将要执行的操作，例如“删除文件‘报表.pdf’？”。如果省略，读屏软件将其称为“确认”。 |
| `state` | 字符串 | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | `open` 显示可选回复。触发回复按钮后进入 `pending`，表示正在发送。`waiting` 表示回复已发送，正在等待其他人确认。此时隐藏回复按钮，在时钟图标下显示 `waiting-text`。应用设置 `waiting`，随后由应用将其转为 `accepted`、`declined` 或 `expired`。这三种状态只显示结果。在此处拒绝时，组件会隐藏（`hidden`），焦点及可见的焦点环返回触发问题的控件。如果无法返回，则跳到附近可聚焦的元素或页面中的下一个元素。如果应用直接设置 `declined`，而用户未在组件中作答，则组件仍然可见。 |
| `expires-at` | 字符串 | 空 | — | ISO 8601 格式的答复期限，例如 `2026-12-01T18:00`。到期后问题视为已过期，并发送一次 `sf-confirm-expired` 事件。 |
| `confirm-id` | 字符串 | 空 | — | 应用中的问题标识，例如行或记录的标识，每个事件都会返回。 |
| `disabled` | 是/否 | 否 | — | 确认按钮可见但不可点击（例如另一项答复正在提交）。拒绝按钮、Escape 和关闭窗口仍可用，用户始终可以退出。 |
| `status` | 字符串 | 空 | 空，`danger` | 接受操作的性质（C13）。danger 表示删除或其他不可撤销的操作。接受按钮使用红色实心样式，拒绝按钮保持弱化（C25）。 |
| `appearance` | 字符串 | `inline` | `inline`, `card`, `window` | `inline` 在当前行的分隔线上方显示问题和回复，使用低对比度背景，无独立边框。背景为当前位置的 `surface-container`，圆角为 `--sf-radius-2`，上下内边距为 `--sf-space-1/2`，左右为 `--sf-space-1`；手机上四边均为 `--sf-space-1/2`。`card` 使用带边框和内边距的卡片。`window` 是确认对话框（`sf-modal size="question"`）的内容：窗口有标题栏时，由窗口标题提出问题，组件不重复显示问题文字。单独放在页面上时，问题位于背景上方 `--sf-space-1` 处，使用确认对话框标题样式（四级标题，粗体）。后果说明放在弱化背景内，关键提示（`consequence`）单列一行，随后是页面选项、需输入的名称（`require`）和位于行首的回复按钮，危险操作的实心按钮在前。 |
| `consequence` | 字符串 | 空 | — | 窗口模式的关键提示，例如“删除后无法恢复网站”或“菜单会在回收站中保留 30 天”，以中等字重单列在后果说明的末尾。提示文字和实心按钮传达危险程度，背景颜色保持不变。 |
| `require` | 字符串 | 空 | — | 窗口模式下，用户须先输入指定名称才能确认。组件显示“如要确认，请输入〈名称〉”、以代码样式展示的名称（点击可完整复制，也允许粘贴）和输入框。确认按钮保持实心且可点击。过早点击或在字段中按 `Enter` 时，焦点回到输入框，并在下方提示应输入的值。 |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 两个回复按钮使用的控件尺寸档位。页面未指定其他值时使用 1，与常规输入框和按钮一致。紧凑区域（data-sf-density="compact"）内的按钮会自动缩小一档。 |
| `accept-text` | 字符串 | — | — | 接受按钮的标签；为空时使用页面语言中的“确认”。 |
| `decline-text` | 字符串 | — | — | 拒绝按钮的标签；空值时——页面语言中的“取消”。 |
| `waiting-text` | 字符串 | — | — | `waiting` 状态下，问题等待其他人确认时显示的状态文字。为空时按页面语言显示“等待确认”。 |

#### 所有组件共用的属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `open()` | 对象 | 重新提问，回复按钮重新可用。从组合中提问时，用户答复或期限届满后，组合会收到 `{accepted, reason, value}`。 |
| `answer(args: object)` | 对象 | 通过代码答复。`answer({accepted: true})` 表示同意，`answer({accepted: false})` 表示拒绝。如果问题不存在、已关闭、已禁用或答复被取消，调用不会生效。 |
| `confirm()` | 对象 | 相当于点击接受按钮并答复“是”。在标记中可使用 `data-sf-action="<id>.confirm"`。 |
| `cancel()` | 对象 | 等同于点击拒绝按钮。在标记中可使用 `data-sf-action="<id>.cancel"`。在打开的问题内按 Escape 也表示拒绝。 |

### 事件

事件在元素自身触发并冒泡。事件名中的动词遵循[公共词汇表](/zh-hans/guide/smart-components/names/)。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-confirm-answer` | `{ id: any, accepted: boolean }` | 用户已答复。取消事件可使问题保持打开。 |
| `sf-confirm-expired` | `{ id: any }` | 期限已到 `expires-at`；每个期限仅触发一次。 |

### 插槽

使用带有 `slot` 属性的元素填充插槽，例如 `<p slot="description">…</p>`。

| 位置 | 内容 |
|:---|:---|
| `description` | 问题本身不足以说明后果时，在下方描述哪些内容会保留，哪些会移除。 |
| `options` | 窗口模式下与答复一并提交的选项，例如“立即删除，跳过回收站”复选框。与上方后果说明的间距为 `--sf-space-2`。 |

### CSS 变量

公开变量名称保持稳定，可在组件元素或任意祖先元素上赋值。

| 变量 | 含义 |
|:---|:---|
| `--sf-confirm-gap` | 问题、说明与答案之间的间距。 |
| `--sf-confirm-inset` | 卡片内部边距 (`appearance="card"`). |
| `--sf-confirm-radius` | 卡片圆角。 |
| `--sf-confirm-background-color` | 卡片背景填充色。 |
| `--sf-confirm-border-color` | 卡片边框颜色。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-confirm>`，契约 `smart.confirm`，版本 `1.6.0` |
| 发行版本 | Framework 发行版 `ui-22467e65a6a9` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性。需要通过端口连接宿主应用，后续发行版可能会发生变化。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 读屏软件将其识别为组，名称由组件提供。支持 `Tab`、`Enter`、空格和 `Esc`。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm` |

## 另请参阅

- [确认更改](/zh-hans/smart/actions/confirm-change/)：逐项对比更改前后的值。
- [模态窗口](/zh-hans/smart/overlays/modal/)：需要暂停整个页面交互时使用。
- 界面配方：[选择记录并执行批量操作](/zh-hans/recipes/remove/bulk-actions/)、[删除](/zh-hans/recipes/remove/delete/)
