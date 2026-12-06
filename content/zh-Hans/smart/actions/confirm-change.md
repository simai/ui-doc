---
title: "确认更改"
description: "展示更改前后的值，等待用户确认，并显示答复期限和结果。主要操作为“确认”。"
---

# 确认更改

:badge[sf-confirm-change]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

确认更改卡片展示已准备好的更改，等待用户接受或拒绝。它逐项列出更改前后的值，提供实心的主按钮“确认”和弱化的“拒绝”按钮，在按钮下方显示答复期限；答复后只显示结果。它适合审阅助手的建议、同事的修改或即将写入的导入数据。卡片只发送事件，由应用执行更改。

如果无需比较更改前后的值，例如直接在列表行内确认删除，请使用[确认操作](/zh-hans/smart/actions/confirm/)。

## 示例

:::example {id="smart-components/change-confirm/overview" label="重命名分区：更改前后对比"}
:::

## 标记

- `heading` 指明要进行的更改，默认标题为“更改内容”。`heading-level` 指定卡片标题在页面中的层级。
- `changes` 是由 `{label, before, after}` 对象组成的列表。HTML 属性接收 JSON，元素属性接收数组，后者优先。每个值都是文本，空值读作“空”。
- `change-id` 是应用标识此更改的名称，每个事件都会返回此值。
- `description` 插槽在标题下显示一行说明，例如代码或提议者的姓名。

## 选项

### 省略更改前后的值

当更改无需前后对比（如删除操作）时，卡片只显示标题和回复按钮。使用 `accept-text` 和 `decline-text` 可以修改按钮文字。

:::example {id="smart-components/change-confirm/no-values" label="删除操作：标题与两种回应"}
:::

### 危险变更

`status` · [属性参考](#属性)

接受操作始终使用实心主按钮，拒绝操作的视觉强调较弱。对于删除或其他不可撤销的操作，设置 `status="danger"` 会将接受按钮显示为红色实心按钮。按钮下方显示答复期限，答复后显示结果。

:::example {id="smart-components/change-confirm/danger" label="常规更改与危险更改"}
:::

## 状态

### 正在提交与禁用状态

点击后卡片进入 `pending` 状态。为防止重复提交，回复按钮暂时隐藏，状态行会说明当前进度。`disabled` 则保留按钮并禁止提交，例如应用正在处理另一个请求时。

:::example {id="smart-components/change-confirm/state-pending" label="提交期间无法再次回应"}
:::

### 结果

应用收到答复后设置 `state`：`accepted` 表示已确认，`declined` 表示已拒绝。如果答复发送失败，恢复为 `open`。到达 `expires-at` 后，仍打开的卡片视为 `expired`，并发送一次 `sf-confirm-change-expired`。

:::example {id="smart-components/change-confirm/state-outcome" label="已确认、已拒绝与已过期"}
:::

## 用法

### 回应与事件

用户答复时触发 `sf-confirm-change-answer` 事件，携带 `{id, accepted}`。`id` 是 `change-id` 的值，`accepted` 为 `true` 表示同意，为 `false` 表示拒绝。应用执行或拒绝这项更改，然后设置结果状态。调用 `preventDefault()` 取消事件将使问题保持打开。通过 `answer({accepted: true})` 或 `answer({accepted: false})` 可以从代码模拟答复。

```js
const card = document.querySelector('sf-confirm-change');
card.addEventListener('sf-confirm-change-answer', async (event) => {
  const {id, accepted} = event.detail;
  try {
    await (accepted ? api.apply(id) : api.reject(id));
    card.state = accepted ? 'accepted' : 'declined';
  } catch {
    card.state = 'open';
  }
});
```

## 无障碍

- 卡片是一个以标题命名的页面区域。更改项使用描述列表，读屏软件会按“名称：原为新闻，将改为活动”的顺序播报。
- 两种回应都是原生按钮，支持 `Tab`、`Enter` 和 `Space`。
- 状态行是礼貌播报的实时区域。按钮因提交而隐藏时，焦点移到状态行。如果应用取消事件，焦点回到第一个回复按钮。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `heading` | 字符串 | 空 | — | 说明要进行的更改。省略时卡片标题为“更改内容”。 |
| `heading-level` | 字符串 | `3` | `2`, `3`, `4`, `5`, `6` | 卡片标题在页面中的层级。 |
| `state` | 字符串 | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | `open` 显示可选回复。触发回复按钮后进入 `pending`，表示正在发送。`waiting` 表示回复已发送，正在等待其他人确认。此时隐藏回复按钮，在时钟图标下显示 `waiting-text`。应用设置 `waiting`，随后由应用将其转为 `accepted`、`declined` 或 `expired`。这三种状态只显示结果。在此处拒绝时，组件会隐藏（`hidden`），焦点及可见的焦点环返回触发问题的控件。如果无法返回，则跳到附近可聚焦的元素或页面中的下一个元素。如果应用直接设置 `declined`，而用户未在组件中作答，则组件仍然可见。 |
| `expires-at` | 字符串 | 空 | — | ISO 8601 格式的截止时间。到期前，按钮下方的状态行使用 sf-time 显示期限，例如“可在 23:30 前确认”或“可在明天 10:00 前确认”。工具提示中显示准确的时间和时区。过期后，仍打开的卡片视为已过期，并发送一次 `sf-confirm-change-expired`。 |
| `change-id` | 字符串 | 空 | — | 应用用来标识更改的名称。每个事件都会返回此值。 |
| `disabled` | 是/否 | 否 | — | 确认按钮可见但不可点击（例如另一项答复正在提交）。拒绝按钮、Escape 和关闭窗口仍可用，用户始终可以退出。 |
| `status` | 字符串 | 空 | 空，`danger` | 接受操作的性质（C25，与 sf-confirm 的设置相同）。`danger` 表示删除或其他不可撤销的操作，将接受按钮显示为危险操作的实心按钮。省略时，接受按钮为 `primary` 实心主按钮（C183 (6)）。两种情况下拒绝按钮都保持较低的视觉强调。 |
| `accept-text` | 字符串 | — | — | 接受按钮的标签；为空时使用页面语言中的“确认”。 |
| `decline-text` | 字符串 | — | — | 拒绝按钮的文字；为空时使用页面语言中的“拒绝”。 |
| `waiting-text` | 字符串 | — | — | `waiting` 状态下，更改等待其他人确认时显示的状态文字。为空时按页面语言显示“等待确认”。 |
| `changes` | 列表：对象 | `[]` | — | 标记中以 JSON 列出的更改项，脚本设置的元素属性优先。 |

#### 所有组件共用的属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | `default` | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `open()` | 对象 | 重新提问，回复按钮重新可用。从组合中提问时，用户答复或期限届满后，组合会收到 `{accepted, reason, value}`。 |
| `answer(args: object)` | 对象 | 模拟用户答复。`accepted` 为 true 时确认，为 false 时拒绝。若卡片已关闭、已禁用或答复事件被取消，操作失败。 |
| `confirm()` | 对象 | 相当于点击接受按钮并答复“是”。在标记中可使用 `data-sf-action="<id>.confirm"`。 |
| `cancel()` | 对象 | 拒绝按钮。 |

### 事件

事件在元素自身触发并冒泡。事件名中的动词遵循[公共词汇表](/zh-hans/guide/smart-components/names/)。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-confirm-change-answer` | `{ id: any, accepted: boolean }` | 用户已答复。取消事件可使问题保持打开。 |
| `sf-confirm-change-expired` | `{ id: any }` | 打开的卡片超过了 `expires-at`。对每个设置的截止时间只报告一次。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-confirm-change>`，契约 `smart.confirm-change`，版本 `1.11.0` |
| 发行版本 | Framework 发行版 `ui-22467e65a6a9` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性。需要通过端口连接宿主应用，后续发行版可能会发生变化。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 读屏软件将其识别为页面区域，组件会自动命名。支持 `Tab`、`Enter` 和空格。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm-change` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm-change` |
